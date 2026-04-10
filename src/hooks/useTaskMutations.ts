import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/src/stores/authStore';
import { useToastStore } from '@/src/stores/toastStore';
import * as taskService from '@/src/services/taskService';
import { scheduleTaskReminder, cancelTaskReminder } from '@/src/services/notificationScheduler';
import { recordCompletion, checkMilestone, getLocalStreak } from '@/src/services/streakService';
import {
  onTaskCompleted,
  onPerfectWeek,
  getLocalBadges,
  type BadgeId,
} from '@/src/services/badgeService';
import { awardTaskXP } from '@/src/services/xpService';
import { createNextRecurrence } from '@/src/utils/recurrence';
import { useUndoStore } from '@/src/stores/undoStore';
import { logger } from '@/src/utils/logger';
import { trackEvent } from '@/src/utils/analytics';
import { createSafeStorage } from '@/src/utils/storage';
import { requestNotificationPermission } from '@/src/hooks/useNotifications';
import type { Task, TaskStatus } from '@/src/types';

const taskStorage = createSafeStorage({ id: 'task-notif-prompt' });
const NOTIF_PROMPTED_KEY = 'notif_prompted_after_task';

/** Shared context for all task mutations. */
function useTaskMutationContext() {
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const { user, couple } = useAuthStore();
  const showToast = useToastStore((s) => s.show);
  const coupleId = couple?.id;
  return { queryClient, t, user, coupleId, showToast };
}

export function useCreateTask() {
  const { queryClient, t, coupleId, showToast } = useTaskMutationContext();

  return useMutation({
    mutationFn: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) =>
      taskService.createTask(coupleId!, task),
    onMutate: async (newTask) => {
      await queryClient.cancelQueries({ queryKey: ['tasks', coupleId] });
      const previous = queryClient.getQueryData<Task[]>(['tasks', coupleId]);
      const optimistic: Task = {
        ...newTask,
        id: `temp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        subtasks: newTask.subtasks ?? [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      queryClient.setQueryData<Task[]>(['tasks', coupleId], (old) => [optimistic, ...(old ?? [])]);
      return { previous };
    },
    onSuccess: (_id, newTask) => {
      trackEvent('task_created', { hasReminder: newTask.reminderMinutesBefore != null });
      showToast(t('tasks.taskCreated'), 'success');
      if (newTask.reminderMinutesBefore != null && newTask.dueDate && newTask.dueTime) {
        const taskForScheduling = { ...newTask, id: _id ?? 'temp' } as Task;
        scheduleTaskReminder(taskForScheduling, t).catch(() => {});
      }
      if (!taskStorage.getBoolean(NOTIF_PROMPTED_KEY)) {
        taskStorage.set(NOTIF_PROMPTED_KEY, true);
        requestNotificationPermission().catch(() => {});
      }
    },
    onError: (err, _vars, context) => {
      logger.error('createTask mutation failed', err as Error, { coupleId, title: _vars.title });
      if (context?.previous) queryClient.setQueryData(['tasks', coupleId], context.previous);
      showToast(t('errors.createTask'));
    },
  });
}

export function useToggleComplete() {
  const { queryClient, t, user, coupleId, showToast } = useTaskMutationContext();

  return useMutation({
    mutationFn: ({ taskId, currentStatus }: { taskId: string; currentStatus: TaskStatus }) => {
      if (!user) throw new Error('User is required to toggle task');
      return taskService.toggleTaskComplete(coupleId!, taskId, user.id, currentStatus);
    },
    onMutate: async ({ taskId, currentStatus }) => {
      await queryClient.cancelQueries({ queryKey: ['tasks', coupleId] });
      const previous = queryClient.getQueryData<Task[]>(['tasks', coupleId]);
      const userId = user?.id;
      queryClient.setQueryData<Task[]>(['tasks', coupleId], (old) =>
        old?.map((tk) =>
          tk.id === taskId
            ? {
                ...tk,
                status: (currentStatus === 'completed' ? 'pending' : 'completed') as TaskStatus,
                completedBy: currentStatus === 'completed' ? undefined : userId,
                completedAt: currentStatus === 'completed' ? undefined : new Date(),
              }
            : tk,
        ),
      );
      return { previous };
    },
    onSuccess: async (_data, { taskId, currentStatus }) => {
      if (currentStatus === 'completed') return;

      trackEvent('task_completed', { taskId });
      cancelTaskReminder(taskId).catch(() => {});

      const tasks = queryClient.getQueryData<Task[]>(['tasks', coupleId]) ?? [];
      const completedTask = tasks.find((tk) => tk.id === taskId);
      if (!completedTask) return;

      let xpGained = 0;
      let badgesUnlocked: string[] = [];
      let previousStreak = getLocalStreak(user?.id ?? '');
      let previousBadges = getLocalBadges(user?.id ?? '');
      let recurrenceTaskId: string | undefined;

      if (coupleId && user) {
        previousStreak = { ...getLocalStreak(user.id) };
        previousBadges = JSON.parse(JSON.stringify(getLocalBadges(user.id)));

        try {
          const streak = await recordCompletion(coupleId, user.id);
          const milestone = checkMilestone(streak);
          if (milestone === 7) onPerfectWeek(user.id, coupleId);

          const badgeResult = await onTaskCompleted(user.id, coupleId, completedTask.categoryId);
          badgesUnlocked = badgeResult.newBadges;

          const xpResult = awardTaskXP(coupleId, completedTask.priority, streak.currentStreak);
          xpGained = xpResult.xpGained;
          if (xpResult.leveledUp) {
            showToast(
              t('xp.levelUp') + ' ' + t('xp.levelUpMessage', { level: xpResult.newLevel }),
              'success',
            );
          }
        } catch (err) {
          logger.warn('Gamification update failed', { error: String(err) });
        }
      }

      const nextTask = createNextRecurrence(completedTask);
      if (nextTask && coupleId) {
        try {
          recurrenceTaskId = await taskService.createTask(coupleId, nextTask);
        } catch (err) {
          logger.error('Failed to create next recurrence', err as Error, {
            taskId: completedTask.id,
          });
          showToast(t('errors.createTask'));
        }
      }

      useUndoStore.getState().push(
        {
          taskId,
          taskTitle: completedTask.title,
          timestamp: Date.now(),
          xpGained,
          previousStreak,
          previousBadges: previousBadges,
          badgesUnlocked: badgesUnlocked as BadgeId[],
          recurrenceTaskId,
        },
        () => {},
      );
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(['tasks', coupleId], context.previous);
      showToast(t('errors.toggleTask'));
    },
  });
}

export function useUpdateTask() {
  const { queryClient, t, coupleId, showToast } = useTaskMutationContext();

  return useMutation({
    mutationFn: ({ taskId, updates }: { taskId: string; updates: Partial<Task> }) =>
      taskService.updateTask(coupleId!, taskId, updates),
    onMutate: async ({ taskId, updates }) => {
      await queryClient.cancelQueries({ queryKey: ['tasks', coupleId] });
      const previous = queryClient.getQueryData<Task[]>(['tasks', coupleId]);
      queryClient.setQueryData<Task[]>(['tasks', coupleId], (old) =>
        old?.map((tk) => (tk.id === taskId ? { ...tk, ...updates, updatedAt: new Date() } : tk)),
      );
      return { previous };
    },
    onSuccess: (_data, { taskId, updates }) => {
      showToast(t('tasks.taskUpdated'), 'success');
      if ('dueTime' in updates || 'dueDate' in updates || 'reminderMinutesBefore' in updates) {
        const tasks = queryClient.getQueryData<Task[]>(['tasks', coupleId]) ?? [];
        const updated = tasks.find((tk) => tk.id === taskId);
        if (
          updated &&
          updated.reminderMinutesBefore != null &&
          updated.dueDate &&
          updated.dueTime
        ) {
          scheduleTaskReminder(updated, t).catch(() => {});
        } else {
          cancelTaskReminder(taskId).catch(() => {});
        }
      }
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(['tasks', coupleId], context.previous);
      showToast(t('errors.updateTask'));
    },
  });
}

export function useRemoveTask() {
  const { queryClient, t, coupleId, showToast } = useTaskMutationContext();

  return useMutation({
    mutationFn: async (taskId: string) => {
      cancelTaskReminder(taskId).catch(() => {});
      return taskService.deleteTask(coupleId!, taskId);
    },
    onMutate: async (taskId) => {
      await queryClient.cancelQueries({ queryKey: ['tasks', coupleId] });
      const previous = queryClient.getQueryData<Task[]>(['tasks', coupleId]);
      queryClient.setQueryData<Task[]>(['tasks', coupleId], (old) =>
        old?.filter((tk) => tk.id !== taskId),
      );
      return { previous };
    },
    onSuccess: () => {
      trackEvent('task_deleted');
      showToast(t('tasks.taskDeleted'), 'success');
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(['tasks', coupleId], context.previous);
      showToast(t('errors.deleteTask'));
    },
  });
}

export function useRemoveSimilarTasks() {
  const { queryClient, t, coupleId, showToast } = useTaskMutationContext();

  return useMutation({
    mutationFn: async (title: string) => {
      return taskService.batchDeleteByTitle(coupleId!, title);
    },
    onMutate: async (title) => {
      await queryClient.cancelQueries({ queryKey: ['tasks', coupleId] });
      const previous = queryClient.getQueryData<Task[]>(['tasks', coupleId]);
      queryClient.setQueryData<Task[]>(['tasks', coupleId], (old) =>
        old?.filter((tk) => tk.title !== title),
      );
      return { previous };
    },
    onSuccess: (count) => {
      showToast(t('tasks.tasksDeleted', { count }), 'success');
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(['tasks', coupleId], context.previous);
      showToast(t('errors.deleteTask'));
    },
  });
}

export function useReorderTasks() {
  const { queryClient, t, coupleId, showToast } = useTaskMutationContext();

  return useMutation({
    mutationFn: (orderedTasks: { taskId: string; sortOrder: number }[]) =>
      taskService.batchUpdateSortOrder(coupleId!, orderedTasks),
    onMutate: async (orderedTasks) => {
      await queryClient.cancelQueries({ queryKey: ['tasks', coupleId] });
      const previous = queryClient.getQueryData<Task[]>(['tasks', coupleId]);
      const orderMap = new Map(orderedTasks.map((o) => [o.taskId, o.sortOrder]));
      queryClient.setQueryData<Task[]>(['tasks', coupleId], (old) =>
        old?.map((tk) => (orderMap.has(tk.id) ? { ...tk, sortOrder: orderMap.get(tk.id)! } : tk)),
      );
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(['tasks', coupleId], context.previous);
      showToast(t('errors.updateTask'));
    },
  });
}
