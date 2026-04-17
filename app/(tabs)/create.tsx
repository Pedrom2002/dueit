import React, { useState, useCallback, useEffect } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import {
  Text,
  TextInput,
  Button,
  useTheme,
  Chip,
  SegmentedButtons,
  IconButton,
} from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { useAuthStore, selectUser, selectPartner, selectCouple } from '@/src/stores/authStore';
import { useTasks } from '@/src/hooks/useTasks';
import { useCategories } from '@/src/hooks/useCategories';
import { taskSchema, type TaskInput } from '@/src/validation/schemas';
import { DatePickerField } from '@/src/components/DatePickerField';
import { TimePickerField } from '@/src/components/TimePickerField';
import { TaskTemplatePicker } from '@/src/components/TaskTemplatePicker';
import { SubtaskEditModal } from '@/src/components/SubtaskEditModal';
import { CreateTaskSubtasks } from '@/src/components/CreateTaskSubtasks';
import { RecurrenceSelector } from '@/src/components/RecurrenceSelector';
import { colors, spacing } from '@/src/theme';
import {
  PRIORITY_OPTIONS,
  presetToRule,
  type RecurrencePreset,
  type CustomFrequency,
} from '@/src/utils/taskFormHelpers';
import type { Subtask, SubtaskType } from '@/src/types';
import type { TaskTemplate } from '@/src/data/householdTemplates';
import {
  TASK_NAMES_PT,
  SUBTASK_TITLES_PT,
  SUBTASK_DESCRIPTIONS_PT,
} from '@/src/data/householdTemplatesPt';
import { useCreateFormStore } from '@/src/stores/createFormStore';

interface ScheduleState {
  dueDate: Date | null;
  dueTime: string | null;
  reminderMinutesBefore: number | null;
}

interface RecurrenceState {
  preset: RecurrencePreset;
  customDays: number[];
  customFrequency: CustomFrequency;
}

interface NewSubtaskInput {
  title: string;
  type: SubtaskType;
  assignee: string;
}

const INITIAL_SCHEDULE: ScheduleState = {
  dueDate: null,
  dueTime: null,
  reminderMinutesBefore: null,
};
const INITIAL_RECURRENCE: RecurrenceState = {
  preset: 'none',
  customDays: [],
  customFrequency: 'daily',
};
const INITIAL_NEW_SUBTASK: NewSubtaskInput = { title: '', type: 'physical', assignee: 'anyone' };

export default function CreateScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t, i18n } = useTranslation();
  const user = useAuthStore(selectUser);
  const partner = useAuthStore(selectPartner);
  const couple = useAuthStore(selectCouple);
  const { createTask } = useTasks();
  const { categories } = useCategories();
  const userName = user?.displayName ?? t('assignment.me');
  const partnerName = partner?.displayName ?? t('assignment.partner');

  const [schedule, setSchedule] = useState<ScheduleState>(INITIAL_SCHEDULE);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');
  const [subtasks, setSubtasks] = useState<Subtask[]>([]);
  const [newSubtaskInput, setNewSubtaskInput] = useState<NewSubtaskInput>(INITIAL_NEW_SUBTASK);
  const [recurrence, setRecurrence] = useState<RecurrenceState>(INITIAL_RECURRENCE);
  const [templatePickerVisible, setTemplatePickerVisible] = useState(false);
  const [appliedTemplateName, setAppliedTemplateName] = useState<string | null>(null);
  const [expandedSubtaskId, setExpandedSubtaskId] = useState<string | null>(null);
  const [editingSubtask, setEditingSubtask] = useState<{
    id: string;
    title: string;
    description: string;
  } | null>(null);

  const prefillTemplate = useCreateFormStore((s) => s.prefillTemplate);
  const clearPrefill = useCreateFormStore((s) => s.clear);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskInput>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: '',
      description: '',
      priority: 'none',
      assignedTo: undefined,
    },
  });

  const handleTemplateSelect = useCallback(
    (template: TaskTemplate, _clusterName: string) => {
      const isPt = i18n.language.startsWith('pt');
      const taskName = isPt ? (TASK_NAMES_PT[template.id] ?? template.name) : template.name;

      // Set title
      reset({
        title: taskName,
        description: '',
        priority: template.suggestedPriority,
        assignedTo: undefined,
      });

      // Set recurrence from template
      if (template.suggestedRecurrence) {
        const recMap: Record<string, RecurrencePreset> = {
          daily: 'daily',
          weekly: 'weekly',
          monthly: 'monthly',
          yearly: 'yearly',
        };
        setRecurrence((prev) => ({
          ...prev,
          preset: recMap[template.suggestedRecurrence!] ?? 'none',
        }));
      } else {
        setRecurrence((prev) => ({ ...prev, preset: 'none' }));
      }

      // Set subtasks from template (translated if Portuguese)
      const templateSubtasks: Subtask[] = template.subtasks.map((st, i) => ({
        id: `tpl-sub-${Date.now()}-${i}`,
        title: isPt ? (SUBTASK_TITLES_PT[st.title] ?? st.title) : st.title,
        completed: false,
        sortOrder: i,
        subtaskType: st.type,
        assignedTo: undefined,
        description: isPt
          ? (SUBTASK_DESCRIPTIONS_PT[st.description] ?? st.description)
          : st.description,
      }));
      setSubtasks(templateSubtasks);
      setAppliedTemplateName(taskName);
      setTemplatePickerVisible(false);
    },
    [reset, i18n.language],
  );

  useEffect(() => {
    if (prefillTemplate) {
      handleTemplateSelect(prefillTemplate, '');
      clearPrefill();
    }
  }, [prefillTemplate, handleTemplateSelect, clearPrefill]);

  const onSubmit = handleSubmit((data) => {
    if (!couple) return;
    if (recurrence.preset === 'custom' && recurrence.customDays.length === 0) return;

    let assignedTo: string | undefined;
    if (data.assignedTo === 'me') assignedTo = user?.id;
    else if (data.assignedTo === 'partner') assignedTo = partner?.id;

    const recurrenceRule = presetToRule(
      recurrence.preset,
      recurrence.customDays,
      recurrence.customFrequency,
    );
    const isRecurring = recurrence.preset !== 'none';

    createTask.mutate({
      ...data,
      coupleId: couple.id,
      categoryId: selectedCategoryId,
      createdBy: user?.id ?? '',
      assignedTo,
      status: 'pending',
      dueDate: schedule.dueDate ?? undefined,
      dueTime: schedule.dueTime ?? undefined,
      reminderMinutesBefore: schedule.reminderMinutesBefore ?? undefined,
      isRecurring,
      recurrenceRule,
      subtasks,
      sortOrder: 0,
    });

    reset();
    setSchedule(INITIAL_SCHEDULE);
    setSelectedCategoryId('');
    setSubtasks([]);
    setNewSubtaskInput(INITIAL_NEW_SUBTASK);
    setRecurrence(INITIAL_RECURRENCE);
    setAppliedTemplateName(null);
    router.back();
  });

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.screen, { backgroundColor: theme.colors.background, paddingTop: insets.top }]}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text
          variant="headlineLarge"
          style={{ color: theme.colors.onBackground, marginBottom: spacing.lg }}
          accessibilityRole="header"
        >
          {t('tasks.newTask')}
        </Text>

        {/* Template picker button */}
        {appliedTemplateName ? (
          <View style={[styles.templateBanner, { backgroundColor: colors.primary + '15' }]}>
            <View style={{ flex: 1 }}>
              <Text variant="labelSmall" style={{ color: colors.primary }}>
                {t('templates.title')}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurface }} numberOfLines={1}>
                {appliedTemplateName}
              </Text>
            </View>
            <IconButton
              icon="close"
              size={16}
              onPress={() => {
                reset({ title: '', description: '', priority: 'none', assignedTo: undefined });
                setSubtasks([]);
                setRecurrence(INITIAL_RECURRENCE);
                setAppliedTemplateName(null);
              }}
              accessibilityLabel={t('templates.clearTemplate')}
            />
          </View>
        ) : (
          <View style={{ flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.lg }}>
            <Button
              mode="outlined"
              icon="clipboard-text-outline"
              onPress={() => setTemplatePickerVisible(true)}
              style={[styles.templateButton, { flex: 1, marginBottom: 0 }]}
              contentStyle={styles.templateButtonContent}
              labelStyle={{ fontSize: 13 }}
              textColor={colors.primary}
            >
              {t('templates.title')}
            </Button>
            <Button
              mode="outlined"
              icon="auto-fix"
              onPress={() => router.push('/ai-wizard')}
              style={[styles.templateButton, { flex: 1, marginBottom: 0 }]}
              contentStyle={styles.templateButtonContent}
              labelStyle={{ fontSize: 13 }}
              textColor={colors.primary}
            >
              {t('ai.title')}
            </Button>
          </View>
        )}

        {/* Title */}
        <Controller
          control={control}
          name="title"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              label={t('tasks.whatToDo')}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              style={styles.input}
              outlineColor={theme.colors.outline}
              activeOutlineColor={colors.primary}
              error={!!errors.title}
              accessibilityLabel={t('tasks.whatToDo')}
              accessibilityHint={t('validation.titleRequired')}
            />
          )}
        />
        {errors.title ? (
          <Text
            variant="bodySmall"
            style={{ color: colors.error, marginTop: -spacing.md, marginBottom: spacing.sm }}
            accessibilityRole="alert"
            accessibilityLiveRegion="assertive"
          >
            {t(errors.title.message ?? 'common.error')}
          </Text>
        ) : null}

        {/* Description */}
        <Controller
          control={control}
          name="description"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              label={t('tasks.description')}
              value={value ?? ''}
              onChangeText={onChange}
              onBlur={onBlur}
              mode="outlined"
              style={[styles.input, styles.descInput]}
              outlineColor={theme.colors.outline}
              activeOutlineColor={colors.primary}
              multiline
              numberOfLines={3}
              placeholder={t('tasks.descriptionPlaceholder')}
              error={!!errors.description}
              accessibilityLabel={t('tasks.description')}
            />
          )}
        />
        {errors.description ? (
          <Text
            variant="bodySmall"
            style={{ color: colors.error, marginTop: -spacing.md, marginBottom: spacing.sm }}
            accessibilityRole="alert"
            accessibilityLiveRegion="assertive"
          >
            {t(errors.description.message ?? 'common.error')}
          </Text>
        ) : null}

        {/* Category */}
        {categories.length > 0 ? (
          <>
            <Text
              variant="titleSmall"
              style={[styles.sectionLabel, { color: theme.colors.onSurfaceVariant }]}
            >
              {t('categories.title')}
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
              {categories.map((cat) => (
                <Chip
                  key={cat.id}
                  selected={selectedCategoryId === cat.id}
                  onPress={() => setSelectedCategoryId(selectedCategoryId === cat.id ? '' : cat.id)}
                  style={[
                    styles.chip,
                    selectedCategoryId === cat.id ? { backgroundColor: cat.color + '20' } : {},
                  ]}
                  showSelectedCheck={false}
                  accessibilityRole="button"
                  accessibilityState={{ selected: selectedCategoryId === cat.id }}
                  accessibilityLabel={cat.name}
                >
                  {cat.icon} {cat.name}
                </Chip>
              ))}
            </ScrollView>
          </>
        ) : null}

        {/* Due Date */}
        <Text
          variant="titleSmall"
          style={[styles.sectionLabel, { color: theme.colors.onSurfaceVariant }]}
        >
          {t('tasks.dueDate')}
        </Text>
        <DatePickerField
          value={schedule.dueDate}
          onChange={(d) => {
            setSchedule((prev) => ({
              ...prev,
              dueDate: d,
              ...(d ? {} : { dueTime: null, reminderMinutesBefore: null }),
            }));
          }}
          placeholder={t('tasks.noDueDate')}
        />

        {/* Due Time — only shown when date is set */}
        {schedule.dueDate ? (
          <>
            <Text
              variant="titleSmall"
              style={[styles.sectionLabel, { color: theme.colors.onSurfaceVariant }]}
            >
              {t('tasks.dueTime')}
            </Text>
            <TimePickerField
              value={schedule.dueTime}
              onChange={(time) => setSchedule((prev) => ({ ...prev, dueTime: time }))}
              placeholder={t('tasks.noTime')}
            />
          </>
        ) : null}

        {/* Reminder — only shown when date and time are set */}
        {schedule.dueDate && schedule.dueTime ? (
          <>
            <Text
              variant="titleSmall"
              style={[styles.sectionLabel, { color: theme.colors.onSurfaceVariant }]}
            >
              {t('tasks.reminder')}
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
              {[
                { value: null, label: t('tasks.noReminder') },
                { value: 0, label: t('tasks.atDueTime') },
                { value: 15, label: t('tasks.minutesBefore', { count: 15 }) },
                { value: 30, label: t('tasks.minutesBefore', { count: 30 }) },
                { value: 60, label: t('tasks.hourBefore') },
                { value: 1440, label: t('tasks.dayBefore') },
              ].map((opt) => (
                <Chip
                  key={String(opt.value)}
                  selected={schedule.reminderMinutesBefore === opt.value}
                  onPress={() =>
                    setSchedule((prev) => ({ ...prev, reminderMinutesBefore: opt.value }))
                  }
                  style={[
                    styles.chip,
                    schedule.reminderMinutesBefore === opt.value
                      ? { backgroundColor: colors.primary + '20' }
                      : {},
                  ]}
                  textStyle={
                    schedule.reminderMinutesBefore === opt.value ? { color: colors.primary } : {}
                  }
                  showSelectedCheck={false}
                >
                  {opt.label}
                </Chip>
              ))}
            </ScrollView>
          </>
        ) : null}

        {/* Recurrence */}
        <RecurrenceSelector
          recurrencePreset={recurrence.preset}
          setRecurrencePreset={(val) => setRecurrence((prev) => ({ ...prev, preset: val }))}
          customDays={recurrence.customDays}
          setCustomDays={(val) =>
            setRecurrence((prev) => ({
              ...prev,
              customDays: typeof val === 'function' ? val(prev.customDays) : val,
            }))
          }
          customFrequency={recurrence.customFrequency}
          setCustomFrequency={(val) => setRecurrence((prev) => ({ ...prev, customFrequency: val }))}
        />

        {/* Priority */}
        <Controller
          control={control}
          name="priority"
          render={({ field: { onChange, value } }) => (
            <>
              <Text
                variant="titleSmall"
                style={[styles.sectionLabel, { color: theme.colors.onSurfaceVariant }]}
              >
                {t('priority.title')}
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
                {PRIORITY_OPTIONS.map((opt) => (
                  <Chip
                    key={opt.value}
                    selected={value === opt.value}
                    onPress={() => onChange(opt.value)}
                    style={[
                      styles.chip,
                      value === opt.value && opt.color ? { backgroundColor: opt.color + '20' } : {},
                    ]}
                    textStyle={value === opt.value && opt.color ? { color: opt.color } : {}}
                    showSelectedCheck={false}
                    accessibilityRole="button"
                    accessibilityState={{ selected: value === opt.value }}
                    accessibilityLabel={t(opt.label)}
                  >
                    {t(opt.label)}
                  </Chip>
                ))}
              </ScrollView>
            </>
          )}
        />

        {/* Assignee */}
        <Controller
          control={control}
          name="assignedTo"
          render={({ field: { onChange, value } }) => (
            <>
              <Text
                variant="titleSmall"
                style={[styles.sectionLabel, { color: theme.colors.onSurfaceVariant }]}
              >
                {t('assignment.whoDoesIt')}
              </Text>
              <SegmentedButtons
                value={value ?? 'anyone'}
                onValueChange={onChange}
                buttons={[
                  { value: 'me', label: t('assignment.me'), icon: 'account' },
                  { value: 'anyone', label: t('assignment.anyone'), icon: 'account-group' },
                  { value: 'partner', label: t('assignment.partner'), icon: 'account-heart' },
                ]}
                style={styles.segmented}
              />
            </>
          )}
        />

        {/* Subtasks */}
        <CreateTaskSubtasks
          subtasks={subtasks}
          setSubtasks={setSubtasks}
          newSubtaskTitle={newSubtaskInput.title}
          setNewSubtaskTitle={(val) => setNewSubtaskInput((prev) => ({ ...prev, title: val }))}
          newSubtaskType={newSubtaskInput.type}
          setNewSubtaskType={(val) => setNewSubtaskInput((prev) => ({ ...prev, type: val }))}
          newSubtaskAssignee={newSubtaskInput.assignee}
          setNewSubtaskAssignee={(val) =>
            setNewSubtaskInput((prev) => ({ ...prev, assignee: val }))
          }
          expandedSubtaskId={expandedSubtaskId}
          setExpandedSubtaskId={setExpandedSubtaskId}
          setEditingSubtask={setEditingSubtask}
          userName={userName}
          partnerName={partnerName}
          userId={user?.id}
          partnerId={partner?.id}
          hasPartner={!!partner}
        />

        <Button
          mode="contained"
          onPress={onSubmit}
          loading={createTask.isPending}
          style={styles.createButton}
          contentStyle={styles.createButtonContent}
          labelStyle={{ fontSize: 16, fontWeight: '600' }}
          accessibilityRole="button"
          accessibilityLabel={t('tasks.createTask')}
        >
          {t('tasks.createTask')}
        </Button>
      </ScrollView>

      <TaskTemplatePicker
        visible={templatePickerVisible}
        onDismiss={() => setTemplatePickerVisible(false)}
        onSelectTemplate={handleTemplateSelect}
      />

      <SubtaskEditModal
        visible={editingSubtask !== null}
        title={editingSubtask?.title ?? ''}
        description={editingSubtask?.description ?? ''}
        onChangeTitle={(text) =>
          setEditingSubtask((prev) => (prev ? { ...prev, title: text } : prev))
        }
        onChangeDescription={(text) =>
          setEditingSubtask((prev) => (prev ? { ...prev, description: text } : prev))
        }
        onSave={() => {
          if (!editingSubtask?.title.trim()) {
            setEditingSubtask(null);
            return;
          }
          setSubtasks((prev) =>
            prev.map((s) =>
              s.id === editingSubtask.id
                ? {
                    ...s,
                    title: editingSubtask.title.trim(),
                    description: editingSubtask.description.trim() || undefined,
                  }
                : s,
            ),
          );
          setEditingSubtask(null);
        }}
        onDismiss={() => setEditingSubtask(null)}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    padding: spacing.xl,
    paddingBottom: spacing.scrollBottom,
  },
  input: {
    marginBottom: spacing.lg,
    backgroundColor: 'transparent',
  },
  descInput: {
    minHeight: 80,
  },
  sectionLabel: {
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  chipsRow: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  chip: {
    marginRight: spacing.sm,
  },
  segmented: {
    marginBottom: spacing.lg,
  },
  templateButton: {
    borderColor: colors.primary + '60',
    borderRadius: 12,
    marginBottom: spacing.lg,
  },
  templateButtonContent: {
    paddingVertical: spacing.xs,
  },
  templateBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingLeft: spacing.lg,
    paddingVertical: spacing.xs,
    marginBottom: spacing.lg,
  },
  createButton: {
    borderRadius: 12,
    marginTop: spacing.lg,
  },
  createButtonContent: {
    paddingVertical: spacing.sm,
  },
});
