import type { RecurrenceRule, Task } from '@/src/types';

/**
 * Calculates the next due date based on a recurrence rule.
 *
 * Handles daily, weekly, monthly, and yearly frequencies with configurable intervals.
 * Respects end conditions: 'on_date' stops when next date exceeds endDate,
 * 'never' continues indefinitely.
 *
 * @param currentDueDate - The current due date to calculate from
 * @param rule - The recurrence rule defining frequency, interval, and end conditions
 * @returns The next due date, or null if recurrence has ended
 */
export function computeNextDueDate(currentDueDate: Date, rule: RecurrenceRule): Date | null {
  // DST-safe: operate on year/month/day components instead of raw timestamps
  // to avoid ±1 hour shifts around DST boundaries.
  const srcHours = currentDueDate.getHours();
  const srcMinutes = currentDueDate.getMinutes();
  const srcSeconds = currentDueDate.getSeconds();

  // Custom days of week: find the next matching day
  if (rule.daysOfWeek && rule.daysOfWeek.length > 0) {
    const days = rule.daysOfWeek.filter((d) => d >= 0 && d <= 6);
    for (let i = 1; i <= 7; i++) {
      const candidate = new Date(
        currentDueDate.getFullYear(),
        currentDueDate.getMonth(),
        currentDueDate.getDate() + i,
        srcHours,
        srcMinutes,
        srcSeconds,
      );
      if (days.includes(candidate.getDay())) {
        if (rule.endType === 'on_date' && rule.endDate && candidate > rule.endDate) return null;
        return candidate;
      }
    }
    return null;
  }

  let nextYear = currentDueDate.getFullYear();
  let nextMonth = currentDueDate.getMonth();
  let nextDay = currentDueDate.getDate();

  switch (rule.frequency) {
    case 'daily':
      nextDay += rule.interval;
      break;
    case 'weekly':
      nextDay += 7 * rule.interval;
      break;
    case 'monthly': {
      nextMonth += rule.interval;
      // Clamp day to last day of target month (e.g. Jan 31 + 1 month = Feb 28)
      const maxDay = new Date(nextYear, nextMonth + 1, 0).getDate();
      if (nextDay > maxDay) nextDay = maxDay;
      break;
    }
    case 'yearly':
      nextYear += rule.interval;
      // Handle Feb 29 → Feb 28 in non-leap years
      const maxDay = new Date(nextYear, nextMonth + 1, 0).getDate();
      if (nextDay > maxDay) nextDay = maxDay;
      break;
  }

  const next = new Date(nextYear, nextMonth, nextDay, srcHours, srcMinutes, srcSeconds);

  // Check end conditions
  if (rule.endType === 'on_date' && rule.endDate && next > rule.endDate) return null;

  return next;
}

/**
 * Creates the next recurring task instance from a completed task.
 *
 * Copies all task fields (title, priority, assignee, subtasks) to a new pending task
 * with the next due date. Subtasks are reset to uncompleted. Returns null if the task
 * is not recurring, has no due date, or the recurrence has ended.
 *
 * @param completedTask - The task that was just completed
 * @returns A new task object (without id/timestamps) ready to be saved, or null
 */
export function createNextRecurrence(
  completedTask: Task,
): Omit<Task, 'id' | 'createdAt' | 'updatedAt'> | null {
  if (!completedTask.isRecurring || !completedTask.recurrenceRule || !completedTask.dueDate) {
    return null;
  }

  const nextDate = computeNextDueDate(completedTask.dueDate, completedTask.recurrenceRule);
  if (!nextDate) return null;

  return {
    coupleId: completedTask.coupleId,
    categoryId: completedTask.categoryId,
    subcategoryId: completedTask.subcategoryId,
    title: completedTask.title,
    description: completedTask.description,
    status: 'pending',
    priority: completedTask.priority,
    dueDate: nextDate,
    dueTime: completedTask.dueTime,
    createdBy: completedTask.createdBy,
    assignedTo: completedTask.assignedTo,
    completedBy: undefined,
    completedAt: undefined,
    sortOrder: completedTask.sortOrder,
    isRecurring: true,
    recurrenceRule: completedTask.recurrenceRule,
    subtasks: completedTask.subtasks.map((s) => ({ ...s, completed: false })),
  };
}
