import { useMemo } from 'react';
import type { Task } from '@/src/types';

const MAX_SEGMENTS = 8;

/**
 * Filters unassigned pending tasks for the roulette wheel.
 * Returns at most MAX_SEGMENTS tasks (randomly sampled if more).
 */
export function useTaskRoulette(tasks: Task[]) {
  const unassignedTasks = useMemo(() => {
    const candidates = tasks.filter((tk) => tk.status !== 'completed' && !tk.assignedTo);
    if (candidates.length <= MAX_SEGMENTS) return candidates;
    // Shuffle and take MAX_SEGMENTS
    const shuffled = [...candidates].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, MAX_SEGMENTS);
  }, [tasks]);

  return { unassignedTasks };
}
