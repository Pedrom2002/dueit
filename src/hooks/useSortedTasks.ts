import { useMemo } from 'react';
import { useUIStore } from '@/src/stores/uiStore';
import { sortTasks } from '@/src/utils/taskSort';
import type { Task } from '@/src/types';

/**
 * Returns tasks sorted according to the current UI store sort preferences.
 */
export function useSortedTasks(tasks: Task[]): Task[] {
  const sortBy = useUIStore((s) => s.sortBy);
  const sortDesc = useUIStore((s) => s.sortDesc);

  return useMemo(() => sortTasks(tasks, sortBy, sortDesc), [tasks, sortBy, sortDesc]);
}
