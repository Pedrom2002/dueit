import React, { useCallback, useMemo, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';
import {
  Text,
  useTheme,
  Button,
  Divider,
  ActivityIndicator,
  Dialog,
  Portal,
} from 'react-native-paper';
import { useLocalSearchParams, Redirect, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { CompleteTaskModal } from '@/src/components/CompleteTaskModal';
import { TaskComments } from '@/src/components/TaskComments';
import { TaskDetailMeta } from '@/src/components/TaskDetailMeta';
import { TaskDetailSubtasks } from '@/src/components/TaskDetailSubtasks';
import { TaskEditForm } from '@/src/components/TaskEditForm';
import { useAuthStore, selectUser, selectPartner, selectCouple } from '@/src/stores/authStore';
import { useTasks } from '@/src/hooks/useTasks';
import { useCategories } from '@/src/hooks/useCategories';
import { getAssigneeInfo } from '@/src/utils/assignee';
import { firestoreIdSchema } from '@/src/validation/schemas';
import {
  addReaction,
  removeReaction,
  type Reaction,
  type ReactionType,
} from '@/src/services/reactionService';
import { sendNudge } from '@/src/services/nudgeService';
import { useToastStore } from '@/src/stores/toastStore';
import { hapticLight, hapticWarning } from '@/src/utils/haptics';
import { DeleteTaskDialog } from '@/src/components/DeleteTaskDialog';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';
import type { Subtask } from '@/src/types';

export default function TaskDetailScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();
  const router = useRouter();
  const user = useAuthStore(selectUser);
  const partner = useAuthStore(selectPartner);
  const couple = useAuthStore(selectCouple);
  const { tasks, isLoading, toggleComplete, updateTask, removeTask, removeSimilarTasks } =
    useTasks();
  const { categories } = useCategories();
  const [isEditing, setIsEditing] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showNudgeConfirm, setShowNudgeConfirm] = useState(false);

  const task = tasks.find((tk) => tk.id === id);
  const userName = user?.displayName ?? t('assignment.me');
  const partnerName = partner?.displayName ?? t('assignment.partner');

  const handleToggleComplete = useCallback(() => {
    if (!task) return;
    if (task.status === 'completed') {
      toggleComplete.mutate({ taskId: task.id, currentStatus: task.status });
    } else {
      setShowCompleteModal(true);
    }
  }, [task, toggleComplete]);

  const handleConfirmComplete = useCallback(
    (completedBy: string, updatedSubtasks: Subtask[], taskNote?: string, photoUri?: string) => {
      if (!task) return;
      const subtasksChanged = JSON.stringify(task.subtasks) !== JSON.stringify(updatedSubtasks);
      const updates: Record<string, unknown> = {};
      if (subtasksChanged) updates.subtasks = updatedSubtasks;
      if (taskNote) updates.completionNote = taskNote;
      if (photoUri) updates.completionPhotoUrl = photoUri;
      if (Object.keys(updates).length > 0) {
        updateTask.mutate({ taskId: task.id, updates });
      }
      toggleComplete.mutate({ taskId: task.id, currentStatus: task.status });
      setShowCompleteModal(false);
    },
    [task, toggleComplete, updateTask],
  );

  const confirmDelete = useCallback(() => {
    if (!id) return;
    removeTask.mutate(id);
    setShowDeleteConfirm(false);
    router.back();
  }, [id, removeTask, router]);

  const similarTaskCount = useMemo(() => {
    if (!task) return 0;
    return tasks.filter((tk) => tk.title === task.title).length;
  }, [task, tasks]);

  const handleAddReaction = useCallback(
    (type: ReactionType) => {
      if (!couple?.id || !task?.id || !user?.id) return;
      hapticLight();
      addReaction(couple.id, task.id, user.id, type).catch(() => {
        useToastStore.getState().show(t('errors.generic'));
      });
    },
    [couple?.id, task?.id, user?.id, t],
  );

  const handleRemoveReaction = useCallback(
    (reaction: Reaction) => {
      if (!couple?.id || !task?.id) return;
      removeReaction(couple.id, task.id, reaction).catch(() => {
        useToastStore.getState().show(t('errors.generic'));
      });
    },
    [couple?.id, task?.id, t],
  );

  const handleNudge = useCallback(() => {
    setShowNudgeConfirm(true);
  }, []);

  const handleNudgeConfirm = useCallback(async () => {
    setShowNudgeConfirm(false);
    if (!couple?.id || !user?.id || !partner?.id || !task) return;
    try {
      await sendNudge(couple.id, user.id, partner.id, task.id, task.title);
      hapticLight();
      useToastStore.getState().show(t('nudge.sent'), 'success');
    } catch (err) {
      if (err instanceof Error && err.message === 'RATE_LIMITED') {
        hapticWarning();
        useToastStore.getState().show(t('nudge.limitReached'));
      }
    }
  }, [couple?.id, user?.id, partner?.id, task, t]);

  const handleUpdateSubtasks = useCallback(
    (subtasks: Subtask[]) => {
      if (!task) return;
      updateTask.mutate({ taskId: task.id, updates: { subtasks } });
    },
    [task, updateTask],
  );

  const handleSaveEdits = useCallback(
    (updates: Record<string, unknown>) => {
      if (!task) return;
      updateTask.mutate({ taskId: task.id, updates }, { onSuccess: () => setIsEditing(false) });
    },
    [task, updateTask],
  );

  if (!id || !firestoreIdSchema.safeParse(id).success) {
    return <Redirect href="/" />;
  }

  if (isLoading) {
    return (
      <View style={[styles.screen, styles.center, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text
          variant="bodySmall"
          style={{ color: theme.colors.onSurfaceVariant, marginTop: spacing.md }}
        >
          {t('common.loading')}
        </Text>
      </View>
    );
  }

  if (!task) {
    return (
      <View style={[styles.screen, styles.center, { backgroundColor: theme.colors.background }]}>
        <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>
          {t('tasks.noTasks')}
        </Text>
      </View>
    );
  }

  if (isEditing) {
    return (
      <TaskEditForm
        task={task}
        categories={categories}
        userName={userName}
        partnerName={partnerName}
        userId={user?.id}
        partnerId={partner?.id}
        isPending={updateTask.isPending}
        onSave={handleSaveEdits}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  const assigneeInfo = getAssigneeInfo(task, user?.id ?? '', userName, partnerName);

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Priority-tinted header area */}
      <Animated.View
        entering={FadeIn.duration(300)}
        style={[
          styles.headerArea,
          {
            backgroundColor:
              (task.priority === 'urgent'
                ? colors.priorityUrgent
                : task.priority === 'high'
                  ? colors.priorityHigh
                  : colors.primary) + '14',
          },
        ]}
      >
        <Text
          variant="headlineMedium"
          style={{ color: theme.colors.onBackground }}
          accessibilityRole="header"
        >
          {task.title}
        </Text>

        {task.description ? (
          <Text
            variant="bodyLarge"
            style={{ color: theme.colors.onSurfaceVariant, marginTop: spacing.md }}
          >
            {task.description}
          </Text>
        ) : null}
      </Animated.View>

      <Animated.View
        entering={SlideInUp.delay(100).duration(300).springify()}
        style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.lg }}
      >
        <Button
          mode={task.status === 'completed' ? 'outlined' : 'contained'}
          onPress={handleToggleComplete}
          icon={task.status === 'completed' ? 'undo' : 'check'}
          style={[
            { flex: 1, borderRadius: borderRadius.md },
            task.status !== 'completed' && { ...elevation.sm },
          ]}
          accessibilityLabel={
            task.status === 'completed' ? t('tasks.markUndone') : t('tasks.markDone')
          }
          accessibilityRole="button"
        >
          {task.status === 'completed' ? t('tasks.markUndone') : t('tasks.markDone')}
        </Button>
        <Button
          mode="outlined"
          onPress={() => setIsEditing(true)}
          icon="pencil"
          style={{ borderRadius: borderRadius.md }}
          accessibilityLabel={t('tasks.editTask')}
          accessibilityRole="button"
        >
          {t('common.edit')}
        </Button>
      </Animated.View>

      <Divider style={{ marginVertical: spacing.xl }} />

      <TaskDetailMeta
        task={task}
        category={categories.find((c) => c.id === task.categoryId)}
        assigneeName={assigneeInfo.name}
        isAssigneeMe={assigneeInfo.isMe}
        coupleId={couple?.id}
        userId={user?.id}
        partnerId={partner?.id}
        partnerName={partnerName}
        onAddReaction={handleAddReaction}
        onRemoveReaction={handleRemoveReaction}
        onNudge={handleNudge}
      />

      <Divider style={{ marginVertical: spacing.xl }} />

      <TaskDetailSubtasks
        task={task}
        userName={userName}
        partnerName={partnerName}
        userId={user?.id}
        partnerId={partner?.id}
        onUpdateSubtasks={handleUpdateSubtasks}
      />

      {/* Comments */}
      {couple?.id && task.id && !task.id.startsWith('temp-') && (
        <>
          <Divider style={{ marginVertical: spacing.xl }} />
          <TaskComments coupleId={couple.id} taskId={task.id} />
        </>
      )}

      <Divider style={{ marginVertical: spacing.xl }} />

      <Button
        mode="outlined"
        onPress={() => setShowDeleteConfirm(true)}
        textColor={colors.error}
        style={{
          borderColor: colors.error,
          borderRadius: borderRadius.md,
          backgroundColor: colors.error + '18',
        }}
        accessibilityLabel={t('tasks.deleteTask')}
        accessibilityRole="button"
      >
        {t('tasks.deleteTask')}
      </Button>

      <CompleteTaskModal
        visible={showCompleteModal}
        task={task}
        coupleId={couple?.id}
        userName={userName}
        partnerName={partnerName}
        userId={user?.id ?? ''}
        partnerId={partner?.id}
        onDismiss={() => setShowCompleteModal(false)}
        onConfirm={handleConfirmComplete}
      />

      <Portal>
        <Dialog visible={showNudgeConfirm} onDismiss={() => setShowNudgeConfirm(false)}>
          <Dialog.Title>{t('nudge.confirmTitle')}</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">{t('nudge.confirmMessage', { name: partnerName })}</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setShowNudgeConfirm(false)}>{t('common.cancel')}</Button>
            <Button onPress={handleNudgeConfirm} textColor={colors.primary}>
              {t('nudge.send', { name: partnerName })}
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

      <DeleteTaskDialog
        visible={showDeleteConfirm}
        taskTitle={task?.title ?? ''}
        similarCount={similarTaskCount}
        onDeleteOne={() => {
          confirmDelete();
        }}
        onDeleteAll={() => {
          if (task) removeSimilarTasks.mutate(task.title);
          setShowDeleteConfirm(false);
          router.back();
        }}
        onDismiss={() => setShowDeleteConfirm(false)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  center: { justifyContent: 'center', alignItems: 'center' },
  content: { padding: spacing.xl, paddingBottom: spacing.scrollBottom },
  headerArea: { padding: spacing.lg, borderRadius: borderRadius.md, marginBottom: spacing.sm },
});
