import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  Modal,
  Pressable,
} from 'react-native';
import {
  Text,
  Button,
  TextInput,
  useTheme,
  ActivityIndicator,
  IconButton,
  Chip,
} from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuthStore, selectUser, selectPartner, selectCouple } from '@/src/stores/authStore';
import { useTasks } from '@/src/hooks/useTasks';
import { useCategories } from '@/src/hooks/useCategories';
import { useAITaskGeneration } from '@/src/hooks/useAITaskGeneration';
import { AIQuestionnaire } from './AIQuestionnaire';
import { AIChatInterface } from './AIChatInterface';
import { AITaskCard } from './AITaskCard';
import {
  DEFAULT_QUESTIONNAIRE,
  type QuestionnaireAnswers,
  type AITaskSuggestion,
} from '@/src/validation/aiSchemas';
import { colors, spacing } from '@/src/theme';
import { DatePickerField } from './DatePickerField';
import type { Subtask, RecurrenceRule } from '@/src/types';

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
type WizardStep = 'mode' | 'input' | 'review' | 'dates';
type InputMode = 'questionnaire' | 'freetext' | 'chat';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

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
  { key: 'chat', icon: 'chat-outline', labelKey: 'ai.modeChat', descKey: 'ai.chatDesc' },
];

interface Props {
  visible: boolean;
  onDismiss: () => void;
}

export function AITaskWizard({ visible, onDismiss }: Props) {
  const theme = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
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
  const [taskDueDates, setTaskDueDates] = useState<Record<number, Date | null>>({});

  /** Returns indices of selected recurring (non-daily) tasks that need a due date. */
  const tasksNeedingDates = useCallback(() => {
    return ai.suggestions
      .map((task, index) => ({ task, index }))
      .filter(({ task, index }) => {
        if (!selectedTasks.has(index)) return false;
        if (!task.isRecurring) return false;
        const preset = task.recurrencePreset ?? 'daily';
        return preset !== 'daily';
      })
      .map(({ index }) => index);
  }, [ai.suggestions, selectedTasks]);

  const resetWizard = useCallback(() => {
    setStep('mode');
    setInputMode('questionnaire');
    setFreeText('');
    setQuestionnaire(DEFAULT_QUESTIONNAIRE);
    setSelectedTasks(new Set());
    setTaskDueDates({});
    ai.reset();
  }, [ai]);

  const handleDismiss = useCallback(() => {
    resetWizard();
    onDismiss();
  }, [resetWizard, onDismiss]);

  const handleGenerate = useCallback(async () => {
    await ai.generate({
      freeText: freeText.trim() || undefined,
      questionnaire: inputMode === 'questionnaire' ? questionnaire : undefined,
    });
    setSelectedTasks(new Set(ai.suggestions.map((_, i) => i)));
  }, [ai, freeText, inputMode, questionnaire]);

  const suggestionsReady = ai.status === 'success' && ai.suggestions.length > 0;

  useEffect(() => {
    if (suggestionsReady && selectedTasks.size === 0 && step === 'input') {
      setSelectedTasks(new Set(ai.suggestions.map((_, i) => i)));
      setStep('review');
    }
  }, [suggestionsReady, ai.suggestions, selectedTasks.size, step]);

  const handleSaveTasksInternal = useCallback(() => {
    if (!couple) return;

    ai.suggestions.forEach((task: AITaskSuggestion, index: number) => {
      if (!selectedTasks.has(index)) return;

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

      const dueDate = taskDueDates[index] ?? undefined;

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

    handleDismiss();
  }, [
    ai.suggestions,
    selectedTasks,
    taskDueDates,
    couple,
    user,
    partner,
    createTask,
    handleDismiss,
  ]);

  /** When user taps "Create tasks" on the review step, check if dates are needed first. */
  const handleReviewConfirm = useCallback(() => {
    const needDates = tasksNeedingDates();
    if (needDates.length > 0) {
      setStep('dates');
    } else {
      handleSaveTasksInternal();
    }
  }, [tasksNeedingDates, handleSaveTasksInternal]);

  const toggleTask = useCallback((index: number) => {
    setSelectedTasks((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }, []);

  const selectedCount = selectedTasks.size;

  const subtitle =
    step === 'mode'
      ? t('ai.chooseMode')
      : step === 'input'
        ? inputMode === 'questionnaire'
          ? t('ai.fillQuestionnaire')
          : t('ai.describeRoutine')
        : step === 'dates'
          ? t('ai.dateRequired')
          : t('ai.reviewTasks', { count: ai.suggestions.length });

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={handleDismiss}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        {/* Backdrop */}
        <Pressable style={StyleSheet.absoluteFill} onPress={handleDismiss} />

        {/* Sheet */}
        <View
          style={[
            styles.sheet,
            {
              backgroundColor: theme.colors.background,
              paddingBottom: insets.bottom + spacing.lg,
              maxHeight: SCREEN_HEIGHT * 0.88,
            },
          ]}
        >
          <KeyboardAvoidingView
            style={styles.sheetInner}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          >
            {/* Handle */}
            <View style={styles.handleRow}>
              <View style={[styles.handle, { backgroundColor: theme.colors.outlineVariant }]} />
            </View>

            {/* Header */}
            <View style={styles.header}>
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
              <IconButton icon="close" onPress={handleDismiss} size={22} />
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
                {inputMode === 'chat' ? (
                  <AIChatInterface
                    onComplete={(answers, extra) => {
                      setQuestionnaire(answers);
                      if (extra) setFreeText(extra);
                      handleGenerate();
                    }}
                    onBack={() => setStep('mode')}
                  />
                ) : inputMode === 'questionnaire' ? (
                  <>
                    <AIQuestionnaire answers={questionnaire} onChange={setQuestionnaire} />
                    <View style={styles.inputActions}>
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
                  </>
                ) : (
                  <>
                    <TextInput
                      value={freeText}
                      onChangeText={setFreeText}
                      placeholder={t('ai.freeTextPlaceholder')}
                      mode="outlined"
                      multiline
                      numberOfLines={6}
                      style={{ backgroundColor: 'transparent', flex: 1, minHeight: 150 }}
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

                    <View style={styles.inputActions}>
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
                  </>
                )}
              </View>
            )}

            {/* Step: Set dates for recurring tasks */}
            {step === 'dates' && (
              <View style={styles.reviewContainer}>
                <ScrollView style={styles.taskList} showsVerticalScrollIndicator={false}>
                  {tasksNeedingDates().map((index) => {
                    const task = ai.suggestions[index];
                    const recLabel = task.recurrencePreset
                      ? t(`recurrence.${task.recurrencePreset}`)
                      : t('recurrence.weekly');
                    return (
                      <View
                        key={index}
                        style={[styles.dateCard, { backgroundColor: theme.colors.surfaceVariant }]}
                      >
                        <View style={styles.dateCardHeader}>
                          <MaterialCommunityIcons
                            name="calendar-clock"
                            size={18}
                            color={colors.primary}
                          />
                          <Text
                            variant="titleSmall"
                            style={{ color: theme.colors.onSurface, flex: 1 }}
                            numberOfLines={1}
                          >
                            {task.title}
                          </Text>
                          <Chip
                            compact
                            style={{ height: 26 }}
                            textStyle={{ fontSize: 11, lineHeight: 14 }}
                          >
                            {recLabel}
                          </Chip>
                        </View>
                        <DatePickerField
                          value={taskDueDates[index] ?? null}
                          onChange={(date) =>
                            setTaskDueDates((prev) => ({ ...prev, [index]: date }))
                          }
                          placeholder={t('ai.setStartDate')}
                        />
                      </View>
                    );
                  })}
                </ScrollView>

                <View style={styles.reviewActions}>
                  <Button
                    mode="text"
                    onPress={() => setStep('review')}
                    textColor={theme.colors.onSurfaceVariant}
                  >
                    {t('common.back')}
                  </Button>
                  <Button
                    mode="contained"
                    onPress={handleSaveTasksInternal}
                    disabled={tasksNeedingDates().some((i) => !taskDueDates[i])}
                    icon="check-all"
                    buttonColor={colors.primary}
                  >
                    {t('ai.createTasks', { count: selectedCount })}
                  </Button>
                </View>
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
                ) : (
                  <>
                    <ScrollView style={styles.taskList} showsVerticalScrollIndicator={false}>
                      {ai.suggestions.map((task, index) => (
                        <AITaskCard
                          key={index}
                          task={task}
                          selected={selectedTasks.has(index)}
                          onToggle={() => toggleTask(index)}
                          categories={categories}
                        />
                      ))}
                    </ScrollView>

                    <View style={styles.reviewActions}>
                      <Button
                        mode="text"
                        onPress={() => {
                          setStep('input');
                          ai.reset();
                          setSelectedTasks(new Set());
                        }}
                        textColor={theme.colors.onSurfaceVariant}
                      >
                        {t('common.back')}
                      </Button>
                      <Button
                        mode="contained"
                        onPress={handleReviewConfirm}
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
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: spacing.xl,
  },
  sheetInner: {
    flex: 1,
  },
  handleRow: {
    alignItems: 'center',
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
  },
  headerText: {
    flex: 1,
  },
  modeContainer: {
    gap: spacing.md,
    paddingBottom: spacing.lg,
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
  },
  inputActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingTop: spacing.sm,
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
  },
  reviewActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#00000015',
  },
  dateCard: {
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  dateCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
});
