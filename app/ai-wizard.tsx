import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import {
  Text,
  Button,
  TextInput,
  useTheme,
  ActivityIndicator,
  IconButton,
} from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuthStore, selectUser, selectPartner, selectCouple } from '@/src/stores/authStore';
import { useTasks } from '@/src/hooks/useTasks';
import { useCategories } from '@/src/hooks/useCategories';
import { useAITaskGeneration } from '@/src/hooks/useAITaskGeneration';
import { AIQuestionnaire } from '@/src/components/AIQuestionnaire';
import { AITaskCard } from '@/src/components/AITaskCard';
import {
  DEFAULT_QUESTIONNAIRE,
  type QuestionnaireAnswers,
  type AITaskSuggestion,
} from '@/src/validation/aiSchemas';
import { colors, spacing } from '@/src/theme';
import type { Subtask, RecurrenceRule, Category } from '@/src/types';

type RecurrencePreset =
  | 'none'
  | 'daily'
  | 'every2days'
  | 'every3days'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'custom';
type CustomFrequency = 'daily' | 'weekly' | 'monthly';
type WizardStep = 'mode' | 'input' | 'review';
type InputMode = 'questionnaire' | 'freetext';

function presetToRule(
  preset: RecurrencePreset,
  customDays: number[],
  customFrequency: CustomFrequency = 'daily',
): RecurrenceRule | undefined {
  if (preset === 'none') return undefined;
  const base = { endType: 'never' as const };
  switch (preset) {
    case 'daily':
      return { ...base, frequency: 'daily', interval: 1 };
    case 'every2days':
      return { ...base, frequency: 'daily', interval: 2 };
    case 'every3days':
      return { ...base, frequency: 'daily', interval: 3 };
    case 'weekly':
      return { ...base, frequency: 'weekly', interval: 1 };
    case 'monthly':
      return { ...base, frequency: 'monthly', interval: 1 };
    case 'yearly':
      return { ...base, frequency: 'yearly', interval: 1 };
    case 'custom':
      return { ...base, frequency: customFrequency, interval: 1, daysOfWeek: customDays };
    default:
      return undefined;
  }
}

/** Calculate the next occurrence date for a given day of week (0=Sun..6=Sat). */
function getNextDayOfWeek(dayOfWeek: number): Date {
  const today = new Date();
  const currentDay = today.getDay();
  let daysUntil = dayOfWeek - currentDay;
  if (daysUntil <= 0) daysUntil += 7;
  const next = new Date(today);
  next.setDate(today.getDate() + daysUntil);
  next.setHours(0, 0, 0, 0);
  return next;
}

/** Calculate dueDate from recurrence rule. */
function calcDueDate(task: AITaskSuggestion): Date | undefined {
  if (!task.isRecurring) return undefined;
  const preset = task.recurrencePreset;
  if (preset === 'daily' || preset === 'every2days' || preset === 'every3days') {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }
  if (preset === 'weekly' || preset === 'custom') {
    const days = task.recurrenceDaysOfWeek;
    if (days && days.length > 0) {
      const today = new Date();
      const currentDay = today.getDay();
      let minDays = 8;
      for (const d of days) {
        let diff = d - currentDay;
        if (diff <= 0) diff += 7;
        if (diff < minDays) minDays = diff;
      }
      const next = new Date(today);
      next.setDate(today.getDate() + minDays);
      next.setHours(0, 0, 0, 0);
      return next;
    }
    return getNextDayOfWeek(1); // Monday
  }
  if (preset === 'monthly') {
    const d = new Date();
    d.setMonth(d.getMonth() + 1, 1);
    d.setHours(0, 0, 0, 0);
    return d;
  }
  return undefined;
}

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];
type ModeOption = { key: InputMode; icon: IconName; labelKey: string; descKey: string };

const MODE_OPTIONS: ModeOption[] = [
  {
    key: 'questionnaire',
    icon: 'clipboard-list-outline',
    labelKey: 'ai.modeQuestionnaire',
    descKey: 'ai.fillQuestionnaire',
  },
  {
    key: 'freetext',
    icon: 'text-box-outline',
    labelKey: 'ai.modeFreeText',
    descKey: 'ai.describeRoutine',
  },
];

export default function AIWizardScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const user = useAuthStore(selectUser);
  const partner = useAuthStore(selectPartner);
  const couple = useAuthStore(selectCouple);
  const { createTask } = useTasks();
  const { categories } = useCategories();
  const ai = useAITaskGeneration();

  const [step, setStep] = useState<WizardStep>('mode');
  const [inputMode, setInputMode] = useState<InputMode>('questionnaire');
  const [freeText, setFreeText] = useState('');
  const [questionnaire, setQuestionnaire] = useState<QuestionnaireAnswers>(DEFAULT_QUESTIONNAIRE);
  const [selectedTasks, setSelectedTasks] = useState<Set<number>>(new Set());
  // Local edits to AI suggestions (user can tap a card to edit)
  const [editedTasks, setEditedTasks] = useState<Map<number, AITaskSuggestion>>(new Map());
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const goBack = useCallback(() => {
    ai.reset();
    router.back();
  }, [ai, router]);

  const handleGenerate = useCallback(async () => {
    setSelectedTasks(new Set());
    setEditedTasks(new Map());
    setEditingIndex(null);
    await ai.generate({
      freeText: freeText.trim() || undefined,
      questionnaire: inputMode === 'questionnaire' ? questionnaire : undefined,
    });
  }, [ai, freeText, inputMode, questionnaire]);

  const suggestionsReady = ai.status === 'success' && ai.suggestions.length > 0;

  useEffect(() => {
    if (suggestionsReady && selectedTasks.size === 0 && step === 'input') {
      setSelectedTasks(new Set(ai.suggestions.map((_, i) => i)));
      setStep('review');
    }
  }, [suggestionsReady, ai.suggestions, selectedTasks.size, step]);

  /** Get the (possibly edited) task at an index. */
  const getTask = useCallback(
    (index: number): AITaskSuggestion => {
      return editedTasks.get(index) ?? ai.suggestions[index];
    },
    [editedTasks, ai.suggestions],
  );

  const handleSaveTasks = useCallback(() => {
    if (!couple) return;

    ai.suggestions.forEach((_task: AITaskSuggestion, index: number) => {
      if (!selectedTasks.has(index)) return;

      const task = getTask(index);
      let assignedTo: string | undefined;
      if (task.assignedTo === 'me') assignedTo = user?.id;
      else if (task.assignedTo === 'partner') assignedTo = partner?.id;

      const preset = (
        task.isRecurring ? (task.recurrencePreset ?? 'daily') : 'none'
      ) as RecurrencePreset;
      const recurrenceRule = presetToRule(
        preset,
        task.recurrenceDaysOfWeek ?? [],
        (task.customFrequency ?? 'daily') as CustomFrequency,
      );

      const dueDate = calcDueDate(task);

      const taskTs = Date.now() + index;
      const subtasks: Subtask[] = task.subtasks.map((st, i) => ({
        id: `ai-sub-${taskTs}-${i}`,
        title: st.title,
        completed: false,
        sortOrder: i,
        subtaskType: st.subtaskType,
        description: st.description,
      }));

      createTask.mutate({
        title: task.title,
        coupleId: couple.id,
        categoryId: task.categoryId ?? '',
        createdBy: user?.id ?? '',
        assignedTo,
        status: 'pending',
        priority: task.priority,
        dueDate,
        dueTime: task.dueTime,
        isRecurring: task.isRecurring,
        recurrenceRule,
        subtasks,
        sortOrder: 0,
      });
    });

    router.back();
  }, [ai.suggestions, selectedTasks, couple, user, partner, createTask, router, getTask]);

  const toggleTask = useCallback((index: number) => {
    setSelectedTasks((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }, []);

  const handleEditTask = useCallback((index: number, updated: AITaskSuggestion) => {
    setEditedTasks((prev) => {
      const next = new Map(prev);
      next.set(index, updated);
      return next;
    });
    setEditingIndex(null);
  }, []);

  const selectedCount = selectedTasks.size;

  const subtitle =
    step === 'mode'
      ? t('ai.chooseMode')
      : step === 'input'
        ? inputMode === 'questionnaire'
          ? t('ai.fillQuestionnaire')
          : t('ai.describeRoutine')
        : t('ai.reviewTasks', { count: ai.suggestions.length });

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background, paddingTop: insets.top },
      ]}
    >
      <KeyboardAvoidingView
        style={styles.flex1}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 24}
      >
        {/* Header */}
        <View style={styles.header}>
          <IconButton icon="arrow-left" onPress={goBack} size={24} />
          <View style={styles.headerText}>
            <Text variant="titleLarge" style={{ color: theme.colors.onSurface }}>
              {t('ai.title')}
            </Text>
            <Text
              variant="bodySmall"
              style={{ color: theme.colors.onSurfaceVariant, marginTop: 2 }}
            >
              {subtitle}
            </Text>
          </View>
        </View>

        {/* Step: Choose mode */}
        {step === 'mode' && (
          <View style={styles.modeContainer}>
            {MODE_OPTIONS.map((opt) => (
              <Pressable
                key={opt.key}
                style={[styles.modeCard, { backgroundColor: theme.colors.surfaceVariant }]}
                onPress={() => {
                  setInputMode(opt.key);
                  setStep('input');
                }}
              >
                <View style={[styles.modeIcon, { backgroundColor: colors.primary + '15' }]}>
                  <MaterialCommunityIcons name={opt.icon} size={24} color={colors.primary} />
                </View>
                <View style={styles.modeTextWrap}>
                  <Text variant="titleSmall" style={{ color: theme.colors.onSurface }}>
                    {t(opt.labelKey)}
                  </Text>
                  <Text
                    variant="bodySmall"
                    style={{ color: theme.colors.onSurfaceVariant }}
                    numberOfLines={2}
                  >
                    {t(opt.descKey)}
                  </Text>
                </View>
                <MaterialCommunityIcons
                  name="chevron-right"
                  size={20}
                  color={theme.colors.onSurfaceVariant}
                />
              </Pressable>
            ))}
          </View>
        )}

        {/* Step: Input */}
        {step === 'input' && (
          <View style={styles.inputContainer}>
            {inputMode === 'questionnaire' ? (
              <View style={styles.flex1}>
                <AIQuestionnaire answers={questionnaire} onChange={setQuestionnaire} />

                {ai.status === 'error' && (
                  <Text
                    variant="bodySmall"
                    style={{
                      color: colors.error,
                      marginHorizontal: spacing.lg,
                      marginBottom: spacing.sm,
                    }}
                  >
                    {t('ai.error')}: {ai.error}
                  </Text>
                )}

                <View style={[styles.inputActions, { paddingBottom: insets.bottom + spacing.sm }]}>
                  <Button
                    mode="text"
                    onPress={() => setStep('mode')}
                    textColor={theme.colors.onSurfaceVariant}
                  >
                    {t('common.back')}
                  </Button>
                  <Button
                    mode="contained"
                    onPress={handleGenerate}
                    loading={ai.status === 'loading'}
                    disabled={ai.status === 'loading'}
                    icon="auto-fix"
                    buttonColor={colors.primary}
                  >
                    {t('ai.generate')}
                  </Button>
                </View>
              </View>
            ) : (
              <View style={styles.flex1}>
                <ScrollView
                  style={styles.flex1}
                  contentContainerStyle={styles.freeTextScroll}
                  keyboardShouldPersistTaps="handled"
                  keyboardDismissMode="interactive"
                >
                  <TextInput
                    value={freeText}
                    onChangeText={setFreeText}
                    placeholder={t('ai.freeTextPlaceholder')}
                    mode="outlined"
                    multiline
                    numberOfLines={6}
                    style={{ backgroundColor: 'transparent', minHeight: 150 }}
                    outlineColor={theme.colors.outline}
                    activeOutlineColor={colors.primary}
                  />

                  {ai.status === 'error' && (
                    <Text
                      variant="bodySmall"
                      style={{ color: colors.error, marginTop: spacing.sm }}
                    >
                      {t('ai.error')}: {ai.error}
                    </Text>
                  )}
                </ScrollView>

                <View style={[styles.inputActions, { paddingBottom: insets.bottom + spacing.sm }]}>
                  <Button
                    mode="text"
                    onPress={() => setStep('mode')}
                    textColor={theme.colors.onSurfaceVariant}
                  >
                    {t('common.back')}
                  </Button>
                  <Button
                    mode="contained"
                    onPress={handleGenerate}
                    loading={ai.status === 'loading'}
                    disabled={ai.status === 'loading' || !freeText.trim()}
                    icon="auto-fix"
                    buttonColor={colors.primary}
                  >
                    {t('ai.generate')}
                  </Button>
                </View>
              </View>
            )}
          </View>
        )}

        {/* Step: Review */}
        {step === 'review' && (
          <View style={styles.reviewContainer}>
            {ai.status === 'loading' ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
                <Text
                  variant="bodyMedium"
                  style={{ color: theme.colors.onSurfaceVariant, marginTop: spacing.md }}
                >
                  {t('ai.generating')}
                </Text>
              </View>
            ) : editingIndex !== null ? (
              <AITaskEditInline
                task={getTask(editingIndex)}
                categories={categories}
                onSave={(updated) => handleEditTask(editingIndex, updated)}
                onCancel={() => setEditingIndex(null)}
              />
            ) : (
              <>
                <ScrollView style={styles.taskList} showsVerticalScrollIndicator={false}>
                  {ai.suggestions.map((_, index) => (
                    <AITaskCard
                      key={index}
                      task={getTask(index)}
                      selected={selectedTasks.has(index)}
                      onToggle={() => toggleTask(index)}
                      onEdit={() => setEditingIndex(index)}
                      categories={categories}
                    />
                  ))}
                </ScrollView>

                <View style={[styles.reviewActions, { paddingBottom: insets.bottom + spacing.sm }]}>
                  <Button
                    mode="text"
                    onPress={() => {
                      setStep('input');
                      ai.reset();
                      setSelectedTasks(new Set());
                      setEditedTasks(new Map());
                    }}
                    textColor={theme.colors.onSurfaceVariant}
                  >
                    {t('common.back')}
                  </Button>
                  <Button
                    mode="contained"
                    onPress={handleSaveTasks}
                    disabled={selectedCount === 0}
                    icon="check-all"
                    buttonColor={colors.primary}
                  >
                    {t('ai.createTasks', { count: selectedCount })}
                  </Button>
                </View>
              </>
            )}
          </View>
        )}
      </KeyboardAvoidingView>
    </View>
  );
}

const DAY_LABELS_SHORT = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const PRIORITY_OPTIONS = ['none', 'low', 'medium', 'high', 'urgent'] as const;
const RECURRENCE_OPTIONS = [
  'none',
  'daily',
  'every2days',
  'every3days',
  'weekly',
  'monthly',
  'yearly',
  'custom',
] as const;

function AITaskEditInline({
  task,
  categories,
  onSave,
  onCancel,
}: {
  task: AITaskSuggestion;
  categories: Category[];
  onSave: (t: AITaskSuggestion) => void;
  onCancel: () => void;
}) {
  const theme = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();

  const [title, setTitle] = useState(task.title);
  const [priority, setPriority] = useState(task.priority);
  const [assignedTo, setAssignedTo] = useState(task.assignedTo);
  const [isRecurring, setIsRecurring] = useState(task.isRecurring);
  const [recurrencePreset, setRecurrencePreset] = useState<(typeof RECURRENCE_OPTIONS)[number]>(
    (task.recurrencePreset ?? 'none') as (typeof RECURRENCE_OPTIONS)[number],
  );
  const [daysOfWeek, setDaysOfWeek] = useState<number[]>(task.recurrenceDaysOfWeek ?? []);
  const [dueTime, setDueTime] = useState(task.dueTime ?? '');
  const [categoryId, setCategoryId] = useState(task.categoryId);

  const handleSave = () => {
    onSave({
      ...task,
      title,
      priority,
      assignedTo,
      isRecurring,
      recurrencePreset: recurrencePreset === 'none' ? undefined : recurrencePreset,
      recurrenceDaysOfWeek: daysOfWeek.length > 0 ? daysOfWeek : undefined,
      customFrequency: recurrencePreset === 'custom' ? 'weekly' : undefined,
      dueTime: dueTime || undefined,
      categoryId,
    });
  };

  const toggleDay = (day: number) => {
    setDaysOfWeek((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort(),
    );
  };

  return (
    <ScrollView
      style={styles.flex1}
      contentContainerStyle={{ padding: spacing.lg, paddingBottom: insets.bottom + 80 }}
      keyboardShouldPersistTaps="handled"
    >
      {/* Title */}
      <Text
        variant="labelLarge"
        style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.xs }}
      >
        {t('taskForm.title')}
      </Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        mode="outlined"
        style={{ backgroundColor: 'transparent', marginBottom: spacing.md }}
        outlineColor={theme.colors.outline}
        activeOutlineColor={colors.primary}
      />

      {/* Category */}
      <Text
        variant="labelLarge"
        style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.xs }}
      >
        {t('taskForm.category')}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: spacing.md }}
      >
        <View style={styles.chipsRow}>
          {categories.map((cat) => (
            <Pressable
              key={cat.id}
              onPress={() => setCategoryId(cat.id)}
              style={[
                styles.editChip,
                {
                  backgroundColor:
                    categoryId === cat.id ? colors.primary + '20' : theme.colors.surfaceVariant,
                },
              ]}
            >
              <Text
                style={{
                  color: categoryId === cat.id ? colors.primary : theme.colors.onSurfaceVariant,
                  fontSize: 13,
                }}
              >
                {cat.icon} {cat.name}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {/* Priority */}
      <Text
        variant="labelLarge"
        style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.xs }}
      >
        {t('taskForm.priority')}
      </Text>
      <View style={[styles.chipsRow, { marginBottom: spacing.md }]}>
        {PRIORITY_OPTIONS.map((p) => (
          <Pressable
            key={p}
            onPress={() => setPriority(p)}
            style={[
              styles.editChip,
              {
                backgroundColor:
                  priority === p ? colors.primary + '20' : theme.colors.surfaceVariant,
              },
            ]}
          >
            <Text
              style={{
                color: priority === p ? colors.primary : theme.colors.onSurfaceVariant,
                fontSize: 13,
              }}
            >
              {t(`priority.${p}`)}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Assigned to */}
      <Text
        variant="labelLarge"
        style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.xs }}
      >
        {t('taskForm.assignedTo')}
      </Text>
      <View style={[styles.chipsRow, { marginBottom: spacing.md }]}>
        {([undefined, 'me', 'partner'] as const).map((a) => (
          <Pressable
            key={a ?? 'any'}
            onPress={() => setAssignedTo(a)}
            style={[
              styles.editChip,
              {
                backgroundColor:
                  assignedTo === a ? colors.primary + '20' : theme.colors.surfaceVariant,
              },
            ]}
          >
            <Text
              style={{
                color: assignedTo === a ? colors.primary : theme.colors.onSurfaceVariant,
                fontSize: 13,
              }}
            >
              {a === 'me'
                ? t('assignment.me')
                : a === 'partner'
                  ? t('assignment.partner')
                  : t('assignment.anyone')}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Recurrence */}
      <Text
        variant="labelLarge"
        style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.xs }}
      >
        {t('taskForm.recurrence')}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: spacing.sm }}
      >
        <View style={styles.chipsRow}>
          {RECURRENCE_OPTIONS.map((r) => (
            <Pressable
              key={r}
              onPress={() => {
                setRecurrencePreset(r);
                setIsRecurring(r !== 'none');
              }}
              style={[
                styles.editChip,
                {
                  backgroundColor:
                    recurrencePreset === r ? colors.primary + '20' : theme.colors.surfaceVariant,
                },
              ]}
            >
              <Text
                style={{
                  color: recurrencePreset === r ? colors.primary : theme.colors.onSurfaceVariant,
                  fontSize: 13,
                }}
              >
                {r === 'none' ? t('recurrence.none') : t(`recurrence.${r}`)}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {/* Days of week (for weekly/custom) */}
      {isRecurring &&
        (recurrencePreset === 'weekly' || recurrencePreset === 'custom' || !recurrencePreset) && (
          <View style={{ marginBottom: spacing.md }}>
            <Text
              variant="bodySmall"
              style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.xs }}
            >
              {t('ai.selectDays')}
            </Text>
            <View style={styles.daysRow}>
              {DAY_LABELS_SHORT.map((label, i) => (
                <Pressable
                  key={i}
                  onPress={() => toggleDay(i)}
                  style={[
                    styles.dayCircle,
                    {
                      backgroundColor: daysOfWeek.includes(i)
                        ? colors.primary
                        : theme.colors.surfaceVariant,
                    },
                  ]}
                >
                  <Text
                    style={{
                      color: daysOfWeek.includes(i) ? '#fff' : theme.colors.onSurfaceVariant,
                      fontSize: 13,
                      fontWeight: '600',
                    }}
                  >
                    {label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

      {/* Due time */}
      <Text
        variant="labelLarge"
        style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.xs }}
      >
        {t('taskForm.dueTime')}
      </Text>
      <TextInput
        value={dueTime}
        onChangeText={setDueTime}
        placeholder="HH:mm"
        mode="outlined"
        style={{ backgroundColor: 'transparent', marginBottom: spacing.md }}
        outlineColor={theme.colors.outline}
        activeOutlineColor={colors.primary}
        keyboardType="numbers-and-punctuation"
      />

      {/* Subtasks preview */}
      {task.subtasks.length > 0 && (
        <View style={{ marginBottom: spacing.md }}>
          <Text
            variant="labelLarge"
            style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.xs }}
          >
            {t('templates.subtasksIncluded', { count: task.subtasks.length })}
          </Text>
          {task.subtasks.map((st, i) => (
            <Text
              key={i}
              variant="bodySmall"
              style={{ color: theme.colors.onSurfaceVariant, marginLeft: spacing.sm }}
            >
              • {st.title}
            </Text>
          ))}
        </View>
      )}

      {/* Actions */}
      <View style={[styles.editActions, { paddingBottom: insets.bottom + spacing.sm }]}>
        <Button mode="text" onPress={onCancel} textColor={theme.colors.onSurfaceVariant}>
          {t('common.cancel')}
        </Button>
        <Button
          mode="contained"
          onPress={handleSave}
          buttonColor={colors.primary}
          disabled={!title.trim()}
        >
          {t('common.save')}
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex1: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: spacing.lg,
    paddingBottom: spacing.md,
  },
  headerText: {
    flex: 1,
  },
  modeContainer: {
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  modeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: 16,
    gap: spacing.md,
  },
  modeIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modeTextWrap: {
    flex: 1,
    gap: 2,
  },
  inputContainer: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  inputActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#00000015',
  },
  freeTextScroll: {
    flexGrow: 1,
    paddingBottom: spacing.md,
  },
  reviewContainer: {
    flex: 1,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl * 2,
  },
  taskList: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  reviewActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#00000015',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  editChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
  },
  daysRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
});
