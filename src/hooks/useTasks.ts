import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/src/stores/authStore';
import { useToastStore } from '@/src/stores/toastStore';
import * as taskService from '@/src/services/taskService';
import { logger } from '@/src/utils/logger';
import {
  useCreateTask,
  useToggleComplete,
  useUpdateTask,
  useRemoveTask,
  useRemoveSimilarTasks,
  useReorderTasks,
} from './useTaskMutations';
import type { Task } from '@/src/types';

/**
 * Provides task CRUD operations with real-time Firestore sync.
 *
 * Uses TanStack Query for caching and optimistic updates.
 * Automatically creates next recurrence when a recurring task is completed.
 *
 * @returns `tasks` — cached task list, `isLoading`, `isMutating`, and CRUD mutations
 */
export function useTasks() {
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const { couple } = useAuthStore();
  const showToast = useToastStore((s) => s.show);
  const coupleId = couple?.id;

  // Use onSnapshot as the sole data source to avoid double-fetch.
  // TanStack Query is used only for caching/optimistic updates; the subscription populates data.
  const tasksQuery = useQuery<Task[]>({
    queryKey: ['tasks', coupleId],
    queryFn: () => Promise.resolve(queryClient.getQueryData<Task[]>(['tasks', coupleId]) ?? []),
    enabled: !!coupleId,
    initialData: [],
    staleTime: Infinity,
  });

  useEffect(() => {
    if (!coupleId) return;
    const unsubscribe = taskService.subscribeTasks(
      coupleId,
      (tasks) => queryClient.setQueryData(['tasks', coupleId], tasks),
      (error) => {
        logger.error('Tasks real-time subscription failed', error, { coupleId });
        showToast(t('errors.generic'));
      },
    );
    return unsubscribe;
  }, [coupleId, queryClient, showToast, t]);

  const createTask = useCreateTask();
  const toggleComplete = useToggleComplete();
  const updateTask = useUpdateTask();
  const removeTask = useRemoveTask();
  const removeSimilarTasks = useRemoveSimilarTasks();
  const reorderTasks = useReorderTasks();

  return {
    tasks: tasksQuery.data ?? [],
    isLoading: !coupleId || tasksQuery.isLoading,
    isMutating:
      createTask.isPending ||
      toggleComplete.isPending ||
      updateTask.isPending ||
      removeTask.isPending,
    createTask,
    toggleComplete,
    updateTask,
    removeTask,
    removeSimilarTasks,
    reorderTasks,
  };
}
