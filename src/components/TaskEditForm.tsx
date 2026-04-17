import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Chip,
  SegmentedButtons,
  useTheme,
  Dialog,
  Portal,
  Paragraph,
} from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { DatePickerField } from '@/src/components/DatePickerField';
import { TimePickerField } from '@/src/components/TimePickerField';
import { colors, spacing } from '@/src/theme';
import {
  PRIORITY_OPTIONS,
  RECURRENCE_PRESETS,
  DAY_KEYS,
  presetToRule,
  ruleToPreset,
  type RecurrencePreset,
  type CustomFrequency,
} from '@/src/utils/taskFormHelpers';
import type { Task, TaskPriority, Category } from '@/src/types';

interface TaskEditFormProps {
  task: Task;
  categories: Category[];
  userName: string;
  partnerName: string;
  userId?: string;
  partnerId?: string;
  isPending: boolean;
  onSave: (updates: Record<string, unknown>) => void;
  onCancel: () => void;
}

export function TaskEditForm({
  task,
  categories,
  userName: _userName,
  partnerName: _partnerName,
  userId,
  partnerId,
  isPending,
  onSave,
  onCancel,
}: TaskEditFormProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description ?? '');
  const [editPriority, setEditPriority] = useState<TaskPriority>(task.priority);
  const [editDueDate, setEditDueDate] = useState<Date | null>(task.dueDate ?? null);
  const [editDueTime, setEditDueTime] = useState<string | null>(task.dueTime ?? null);
  const [editReminderMinutesBefore, setEditReminderMinutesBefore] = useState<number | null>(
    task.reminderMinutesBefore ?? null,
  );
  const [editCategoryId, setEditCategoryId] = useState(task.categoryId);
  const [editRecurrencePreset, setEditRecurrencePreset] = useState<RecurrencePreset>(
    task.isRecurring ? ruleToPreset(task.recurrenceRule) : 'none',
  );
  const [editCustomDays, setEditCustomDays] = useState<number[]>(
    task.recurrenceRule?.daysOfWeek ?? [],
  );
  const [editCustomFrequency, setEditCustomFrequency] = useState<CustomFrequency>(
    (task.recurrenceRule?.frequency as CustomFrequency) ?? 'daily',
  );
  const [editAssignedTo, setEditAssignedTo] = useState<string | undefined>(() => {
    if (task.assignedTo === userId) return 'me';
    if (task.assignedTo === partnerId) return 'partner';
    return 'anyone';
  });
  const [showDiscardDialog, setShowDiscardDialog] = useState(false);

  const initialAssignedTo =
    task.assignedTo === userId ? 'me' : task.assignedTo === partnerId ? 'partner' : 'anyone';
  const initialRecurrencePreset = task.isRecurring ? ruleToPreset(task.recurrenceRule) : 'none';

  const isDirty = useMemo(() => {
    if (editTitle !== task.title) return true;
    if (editDescription !== (task.description ?? '')) return true;
    if (editPriority !== task.priority) return true;
    if (editCategoryId !== task.categoryId) return true;
    if (editAssignedTo !== initialAssignedTo) return true;
    if (editRecurrencePreset !== initialRecurrencePreset) return true;
    if (editDueDate?.getTime() !== (task.dueDate?.getTime() ?? undefined)) return true;
    if (editDueTime !== (task.dueTime ?? null)) return true;
    if (editReminderMinutesBefore !== (task.reminderMinutesBefore ?? null)) return true;
    return false;
  }, [
    editTitle,
    editDescription,
    editPriority,
    editCategoryId,
    editAssignedTo,
    editRecurrencePreset,
    editDueDate,
    editDueTime,
    editReminderMinutesBefore,
    task,
    initialAssignedTo,
    initialRecurrencePreset,
  ]);

  const handleCancel = useCallback(() => {
    if (isDirty) {
      setShowDiscardDialog(true);
    } else {
      onCancel();
    }
  }, [isDirty, onCancel]);

  const toggleEditCustomDay = useCallback((day: number) => {
    setEditCustomDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort(),
    );
  }, []);

  const handleSave = useCallback(() => {
    if (!editTitle.trim()) return;
    if (editRecurrencePreset === 'custom' && editCustomDays.length === 0) return;

    let assignedTo: string | undefined;
    if (editAssignedTo === 'me') assignedTo = userId;
    else if (editAssignedTo === 'partner') assignedTo = partnerId;

    const recurrenceRule = presetToRule(editRecurrencePreset, editCustomDays, editCustomFrequency);
    const isRecurring = editRecurrencePreset !== 'none';

    onSave({
      title: editTitle.trim(),
      description: editDescription.trim() || undefined,
      priority: editPriority,
      dueDate: editDueDate ?? undefined,
      dueTime: editDueTime ?? undefined,
      reminderMinutesBefore: editReminderMinutesBefore ?? undefined,
      assignedTo,
      categoryId: editCategoryId,
      isRecurring,
      recurrenceRule,
    });
  }, [
    editTitle,
    editDescription,
    editPriority,
    editDueDate,
    editDueTime,
    editReminderMinutesBefore,
    editAssignedTo,
    editCategoryId,
    editRecurrencePreset,
    editCustomDays,
    editCustomFrequency,
    userId,
    partnerId,
    onSave,
  ]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1 }}
    >
      <ScrollView
        style={[styles.screen, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text
          variant="headlineMedium"
          style={{ color: theme.colors.onBackground, marginBottom: spacing.lg }}
          accessibilityRole="header"
        >
          {t('tasks.editTask')}
        </Text>

        {/* Title */}
        <TextInput
          label={t('tasks.whatToDo')}
          value={editTitle}
          onChangeText={setEditTitle}
          mode="outlined"
          style={styles.input}
          outlineColor={theme.colors.outline}
          activeOutlineColor={colors.primary}
          autoFocus
          accessibilityLabel={t('tasks.whatToDo')}
          accessibilityHint={t('accessibility.formRequired')}
        />

        {/* Description */}
        <TextInput
          label={t('tasks.description')}
          value={editDescription}
          onChangeText={setEditDescription}
          mode="outlined"
          style={[styles.input, styles.descInput]}
          outlineColor={theme.colors.outline}
          activeOutlineColor={colors.primary}
          multiline
          numberOfLines={3}
          placeholder={t('tasks.descriptionPlaceholder')}
          accessibilityLabel={t('tasks.description')}
        />

        {/* Category */}
        {categories.length > 0 && (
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
                  selected={editCategoryId === cat.id}
                  onPress={() => setEditCategoryId(editCategoryId === cat.id ? '' : cat.id)}
                  style={[
                    styles.chip,
                    editCategoryId === cat.id ? { backgroundColor: cat.color + '20' } : {},
                  ]}
                  showSelectedCheck={false}
                  accessibilityRole="button"
                  accessibilityState={{ selected: editCategoryId === cat.id }}
                  accessibilityLabel={cat.name}
                >
                  {cat.icon} {cat.name}
                </Chip>
              ))}
            </ScrollView>
          </>
        )}

        {/* Due Date */}
        <Text
          variant="titleSmall"
          style={[styles.sectionLabel, { color: theme.colors.onSurfaceVariant }]}
        >
          {t('tasks.dueDate')}
        </Text>
        <DatePickerField
          value={editDueDate}
          onChange={(d) => {
            setEditDueDate(d);
            if (!d) {
              setEditDueTime(null);
              setEditReminderMinutesBefore(null);
            }
          }}
          placeholder={t('tasks.noDueDate')}
        />

        {/* Due Time */}
        {editDueDate ? (
          <>
            <Text
              variant="titleSmall"
              style={[styles.sectionLabel, { color: theme.colors.onSurfaceVariant }]}
            >
              {t('tasks.dueTime')}
            </Text>
            <TimePickerField
              value={editDueTime}
              onChange={setEditDueTime}
              placeholder={t('tasks.noTime')}
            />
          </>
        ) : null}

        {/* Reminder */}
        {editDueDate && editDueTime ? (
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
                  selected={editReminderMinutesBefore === opt.value}
                  onPress={() => setEditReminderMinutesBefore(opt.value)}
                  style={[
                    styles.chip,
                    editReminderMinutesBefore === opt.value
                      ? { backgroundColor: colors.primary + '20' }
                      : {},
                  ]}
                  textStyle={
                    editReminderMinutesBefore === opt.value ? { color: colors.primary } : {}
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
        <Text
          variant="titleSmall"
          style={[styles.sectionLabel, { color: theme.colors.onSurfaceVariant }]}
        >
          {t('recurrence.title')}
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsRow}>
          {RECURRENCE_PRESETS.map((preset) => (
            <Chip
              key={preset.value}
              selected={editRecurrencePreset === preset.value}
              onPress={() => setEditRecurrencePreset(preset.value)}
              icon={preset.icon}
              style={[
                styles.chip,
                editRecurrencePreset === preset.value
                  ? { backgroundColor: colors.primary + '20' }
                  : {},
              ]}
              textStyle={editRecurrencePreset === preset.value ? { color: colors.primary } : {}}
              showSelectedCheck={false}
              accessibilityRole="button"
              accessibilityState={{ selected: editRecurrencePreset === preset.value }}
            >
              {t(preset.label)}
            </Chip>
          ))}
        </ScrollView>

        {/* Custom days of week */}
        {editRecurrencePreset === 'custom' ? (
          <View style={styles.customDaysContainer}>
            <Text
              variant="bodySmall"
              style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.sm }}
            >
              {t('recurrence.selectDays')}
            </Text>
            <View style={styles.daysRow}>
              {DAY_KEYS.map((dayKey, index) => {
                const isSelected = editCustomDays.includes(index);
                return (
                  <Pressable
                    key={dayKey}
                    onPress={() => toggleEditCustomDay(index)}
                    style={[
                      styles.dayButton,
                      {
                        backgroundColor: isSelected ? colors.primary : theme.colors.surfaceVariant,
                        borderColor: isSelected ? colors.primary : theme.colors.outline,
                      },
                    ]}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    accessibilityLabel={t(`recurrence.days.${dayKey}`)}
                  >
                    <Text
                      variant="labelSmall"
                      style={{
                        color: isSelected ? '#FFFFFF' : theme.colors.onSurface,
                        fontWeight: '600',
                      }}
                    >
                      {t(`recurrence.days.${dayKey}`)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            {editCustomDays.length === 0 && (
              <Text variant="bodySmall" style={{ color: colors.warning, marginTop: spacing.xs }}>
                {t('recurrence.selectAtLeastOneDay')}
              </Text>
            )}
            <Text
              variant="bodySmall"
              style={{
                color: theme.colors.onSurfaceVariant,
                marginTop: spacing.md,
                marginBottom: spacing.sm,
              }}
            >
              {t('recurrence.selectFrequency')}
            </Text>
            <View style={styles.daysRow}>
              {(['daily', 'weekly', 'monthly'] as const).map((freq) => (
                <Chip
                  key={freq}
                  selected={editCustomFrequency === freq}
                  onPress={() => setEditCustomFrequency(freq)}
                  style={[
                    styles.chip,
                    editCustomFrequency === freq ? { backgroundColor: colors.primary + '20' } : {},
                  ]}
                  textStyle={editCustomFrequency === freq ? { color: colors.primary } : {}}
                  showSelectedCheck={false}
                >
                  {t(`recurrence.${freq}`)}
                </Chip>
              ))}
            </View>
          </View>
        ) : null}

        {/* Priority */}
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
              selected={editPriority === opt.value}
              onPress={() => setEditPriority(opt.value)}
              style={[
                styles.chip,
                editPriority === opt.value && opt.color
                  ? { backgroundColor: opt.color + '20' }
                  : {},
              ]}
              textStyle={editPriority === opt.value && opt.color ? { color: opt.color } : {}}
              showSelectedCheck={false}
              accessibilityRole="button"
              accessibilityState={{ selected: editPriority === opt.value }}
              accessibilityLabel={t(opt.label)}
            >
              {t(opt.label)}
            </Chip>
          ))}
        </ScrollView>

        {/* Assignee */}
        <Text
          variant="titleSmall"
          style={[styles.sectionLabel, { color: theme.colors.onSurfaceVariant }]}
        >
          {t('assignment.whoDoesIt')}
        </Text>
        <SegmentedButtons
          value={editAssignedTo ?? 'anyone'}
          onValueChange={setEditAssignedTo}
          buttons={[
            { value: 'me', label: t('assignment.me'), icon: 'account' },
            { value: 'anyone', label: t('assignment.anyone'), icon: 'account-group' },
            { value: 'partner', label: t('assignment.partner'), icon: 'account-heart' },
          ]}
          style={{ marginBottom: spacing.xxl }}
        />

        {/* Save / Cancel */}
        <View style={{ flexDirection: 'row', gap: spacing.md }}>
          <Button
            mode="outlined"
            onPress={handleCancel}
            style={{ flex: 1 }}
            accessibilityRole="button"
            accessibilityLabel={t('common.cancel')}
          >
            {t('common.cancel')}
          </Button>
          <Button
            mode="contained"
            onPress={handleSave}
            style={{ flex: 1 }}
            disabled={!editTitle.trim() || isPending}
            loading={isPending}
            accessibilityRole="button"
            accessibilityLabel={t('common.save')}
          >
            {t('common.save')}
          </Button>
        </View>

        <Portal>
          <Dialog visible={showDiscardDialog} onDismiss={() => setShowDiscardDialog(false)}>
            <Dialog.Title>{t('tasks.unsavedChanges')}</Dialog.Title>
            <Dialog.Content>
              <Paragraph>{t('tasks.discardChanges')}</Paragraph>
            </Dialog.Content>
            <Dialog.Actions>
              <Button onPress={() => setShowDiscardDialog(false)}>{t('common.cancel')}</Button>
              <Button textColor={colors.error} onPress={onCancel}>
                {t('common.confirm')}
              </Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: spacing.xl, paddingBottom: spacing.scrollBottom },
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
  customDaysContainer: {
    marginBottom: spacing.lg,
  },
  daysRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  dayButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
});
