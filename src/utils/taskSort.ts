import type { Task, TaskSortBy, TaskPriority } from '@/src/types';

const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  urgent: 4,
  high: 3,
  medium: 2,
  low: 1,
  none: 0,
};

/**
 * Smart default sort: priority DESC > dueDate ASC (nulls last) > dueTime ASC (nulls last) > createdAt ASC.
 */
export function smartSort(a: Task, b: Task): number {
  const pDiff = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
  if (pDiff !== 0) return pDiff;

  if (a.dueDate && b.dueDate) {
    const dDiff = a.dueDate.getTime() - b.dueDate.getTime();
    if (dDiff !== 0) return dDiff;
    // Same date: compare dueTime (HH:mm strings, lexicographic = chronological)
    if (a.dueTime && b.dueTime) {
      const tDiff = a.dueTime.localeCompare(b.dueTime);
      if (tDiff !== 0) return tDiff;
    } else if (a.dueTime && !b.dueTime) return -1;
    else if (!a.dueTime && b.dueTime) return 1;
  } else if (a.dueDate && !b.dueDate) return -1;
  else if (!a.dueDate && b.dueDate) return 1;

  return a.createdAt.getTime() - b.createdAt.getTime();
}

/** Pre-extract timestamp maps so .getTime() is called O(n) instead of O(n log n). */
function buildTimestampMaps(tasks: Task[]) {
  const dueDateTs = new Map<string, number>();
  const createdAtTs = new Map<string, number>();
  for (const t of tasks) {
    if (t.dueDate) dueDateTs.set(t.id, t.dueDate.getTime());
    createdAtTs.set(t.id, t.createdAt.getTime());
  }
  return { dueDateTs, createdAtTs };
}

/**
 * Smart default sort using pre-extracted timestamps:
 * priority DESC > dueDate ASC (nulls last) > dueTime ASC (nulls last) > createdAt ASC.
 */
function smartSortWithMaps(
  a: Task,
  b: Task,
  dueDateTs: Map<string, number>,
  createdAtTs: Map<string, number>,
): number {
  const pDiff = PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
  if (pDiff !== 0) return pDiff;

  const aDue = dueDateTs.get(a.id);
  const bDue = dueDateTs.get(b.id);

  if (aDue !== undefined && bDue !== undefined) {
    const dDiff = aDue - bDue;
    if (dDiff !== 0) return dDiff;
    // Same date: compare dueTime (HH:mm strings, lexicographic = chronological)
    if (a.dueTime && b.dueTime) {
      const tDiff = a.dueTime.localeCompare(b.dueTime);
      if (tDiff !== 0) return tDiff;
    } else if (a.dueTime && !b.dueTime) return -1;
    else if (!a.dueTime && b.dueTime) return 1;
  } else if (aDue !== undefined && bDue === undefined) return -1;
  else if (aDue === undefined && bDue !== undefined) return 1;

  return (createdAtTs.get(a.id) ?? 0) - (createdAtTs.get(b.id) ?? 0);
}

/**
 * Sort tasks by the given criteria. Returns a new sorted array.
 */
export function sortTasks(tasks: Task[], sortBy: TaskSortBy, sortDesc: boolean): Task[] {
  const sorted = [...tasks];
  const dir = sortDesc ? -1 : 1;
  const { dueDateTs, createdAtTs } = buildTimestampMaps(sorted);

  switch (sortBy) {
    case 'dueDate':
      sorted.sort((a, b) => dir * smartSortWithMaps(a, b, dueDateTs, createdAtTs));
      break;
    case 'priority':
      sorted.sort((a, b) => dir * (PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority]));
      break;
    case 'createdAt':
      sorted.sort((a, b) => dir * ((createdAtTs.get(b.id) ?? 0) - (createdAtTs.get(a.id) ?? 0)));
      break;
    case 'title':
      sorted.sort((a, b) => dir * a.title.localeCompare(b.title));
      break;
    case 'sortOrder':
      sorted.sort((a, b) => dir * (a.sortOrder - b.sortOrder));
      break;
  }
  return sorted;
}
