import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Text, Chip, Divider, Button, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { AssigneeAvatar } from '@/src/components/AssigneeAvatar';
import { ReactionBar } from '@/src/components/ReactionBar';
import { PRIORITY_COLORS, ruleToPreset } from '@/src/utils/taskFormHelpers';
import { formatDate as formatDateLocalized } from '@/src/utils/dateFormat';
import type { Task, Category } from '@/src/types';
import type { Reaction, ReactionType } from '@/src/services/reactionService';
import { colors, spacing } from '@/src/theme';

interface TaskDetailMetaProps {
  task: Task;
  category?: Category;
  assigneeName?: string;
  isAssigneeMe: boolean;
  coupleId?: string;
  userId?: string;
  partnerId?: string;
  partnerName: string;
  onAddReaction: (type: ReactionType) => void;
  onRemoveReaction: (reaction: Reaction) => void;
  onNudge: () => void;
}

export function TaskDetailMeta({
  task,
  category,
  assigneeName,
  isAssigneeMe,
  coupleId,
  userId,
  partnerId,
  partnerName,
  onAddReaction,
  onRemoveReaction,
  onNudge,
}: TaskDetailMetaProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  const priorityColor = PRIORITY_COLORS[task.priority] || '';

  const formatDate = (date?: Date) => {
    if (!date) return t('tasks.noDueDate');
    return formatDateLocalized(date);
  };

  return (
    <>
      <View style={styles.metaRow}>
        <Text
          variant="bodyMedium"
          style={[styles.metaLabel, { color: theme.colors.onSurfaceVariant }]}
        >
          {t('tasks.dueDate')}
        </Text>
        <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
          {formatDate(task.dueDate)}
          {task.dueTime ? ` · ${task.dueTime}` : ''}
        </Text>
      </View>

      {task.reminderMinutesBefore != null ? (
        <View style={styles.metaRow}>
          <Text
            variant="bodyMedium"
            style={[styles.metaLabel, { color: theme.colors.onSurfaceVariant }]}
          >
            {t('tasks.reminder')}
          </Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
            {task.reminderMinutesBefore === 0
              ? t('tasks.atDueTime')
              : task.reminderMinutesBefore === 60
                ? t('tasks.hourBefore')
                : task.reminderMinutesBefore === 1440
                  ? t('tasks.dayBefore')
                  : t('tasks.minutesBefore', { count: task.reminderMinutesBefore })}
          </Text>
        </View>
      ) : null}

      {category && (
        <View style={styles.metaRow}>
          <Text
            variant="bodyMedium"
            style={[styles.metaLabel, { color: theme.colors.onSurfaceVariant }]}
          >
            {t('categories.title')}
          </Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
            {category.icon} {category.name}
          </Text>
        </View>
      )}

      {task.priority !== 'none' && (
        <View style={styles.metaRow}>
          <Text
            variant="bodyMedium"
            style={[styles.metaLabel, { color: theme.colors.onSurfaceVariant }]}
          >
            {t('priority.title')}
          </Text>
          <Chip compact textStyle={{ fontSize: 12, color: priorityColor }}>
            {t(`priority.${task.priority}`)}
          </Chip>
        </View>
      )}

      {task.isRecurring && task.recurrenceRule ? (
        <View style={styles.metaRow}>
          <Text
            variant="bodyMedium"
            style={[styles.metaLabel, { color: theme.colors.onSurfaceVariant }]}
          >
            {t('recurrence.title')}
          </Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
            {t(
              `recurrence.${ruleToPreset(task.recurrenceRule) === 'custom' ? 'custom' : ruleToPreset(task.recurrenceRule)}`,
            )}
          </Text>
        </View>
      ) : null}

      {assigneeName ? (
        <View style={styles.metaRow}>
          <Text
            variant="bodyMedium"
            style={[styles.metaLabel, { color: theme.colors.onSurfaceVariant }]}
          >
            {t('assignment.assignedTo')}
          </Text>
          <AssigneeAvatar name={assigneeName} isPartnerA={isAssigneeMe} size={24} showName />
        </View>
      ) : null}

      {/* Task completion note */}
      {task.completionNote || task.completionPhotoUrl ? (
        <>
          <Divider style={{ marginVertical: spacing.xl }} />
          <Text
            variant="titleSmall"
            style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.sm }}
          >
            {t('completion.resultLabel')}
          </Text>
          {task.completionNote ? (
            <View
              style={[styles.completionNoteBox, { backgroundColor: theme.colors.surfaceVariant }]}
            >
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                {task.completionNote}
              </Text>
            </View>
          ) : null}
          {task.completionPhotoUrl ? (
            <Image
              source={task.completionPhotoUrl}
              style={styles.completionPhoto}
              contentFit="cover"
              transition={200}
              accessibilityLabel={t('completion.photoProof')}
            />
          ) : null}
        </>
      ) : null}

      {/* Reactions (for completed tasks) */}
      {task.status === 'completed' && coupleId && userId && (
        <>
          <Divider style={{ marginVertical: spacing.md }} />
          <Text
            variant="titleSmall"
            style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.xs }}
          >
            {t('reactions.title')}
          </Text>
          <ReactionBar
            reactions={(task.reactions ?? []) as Reaction[]}
            currentUserId={userId}
            onAddReaction={onAddReaction}
            onRemoveReaction={onRemoveReaction}
          />
        </>
      )}

      {/* Nudge button (for pending tasks assigned to partner) */}
      {task.status !== 'completed' && partnerId && task.assignedTo === partnerId && (
        <>
          <Divider style={{ marginVertical: spacing.md }} />
          <Button
            mode="outlined"
            icon="bell-ring-outline"
            onPress={onNudge}
            textColor={colors.primary}
            compact
          >
            {t('nudge.send', { name: partnerName })}
          </Button>
        </>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  metaLabel: {
    width: 120,
  },
  completionNoteBox: {
    padding: spacing.md,
    borderRadius: 8,
    marginTop: spacing.xs,
  },
  completionPhoto: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginTop: spacing.md,
    resizeMode: 'cover',
  },
});
