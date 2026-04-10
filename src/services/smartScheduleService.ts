import type { Task } from '@/src/types';

export interface ScheduleSuggestion {
  taskId: string;
  suggestedDate: Date;
  suggestedTime?: string;
  reason: string;
}

/**
 * Analyzes pending tasks and suggests optimal scheduling based on:
 * - Current workload distribution per day
 * - Task priority (urgent/high tasks go sooner)
 * - Existing due dates to avoid overloading a single day
 */
export function suggestSchedule(
  tasks: Task[],
  t: (key: string, opts?: Record<string, unknown>) => string,
): ScheduleSuggestion[] {
  const unscheduled = tasks.filter((tk) => tk.status === 'pending' && !tk.dueDate);
  if (unscheduled.length === 0) return [];

  // Count tasks per day for the next 7 days
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  /** Returns YYYY-MM-DD in local timezone. */
  const toLocalDateStr = (d: Date): string =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  const dayLoads = new Map<string, number>();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    const key = toLocalDateStr(d);
    dayLoads.set(key, 0);
  }

  // Count existing tasks per day
  for (const tk of tasks) {
    if (tk.dueDate && tk.status === 'pending') {
      const key = toLocalDateStr(new Date(tk.dueDate));
      if (dayLoads.has(key)) {
        dayLoads.set(key, (dayLoads.get(key) ?? 0) + 1);
      }
    }
  }

  const priorityOrder: Record<string, number> = {
    urgent: 0,
    high: 1,
    medium: 2,
    low: 3,
    none: 4,
  };

  // Sort unscheduled by priority
  const sorted = [...unscheduled].sort(
    (a, b) => (priorityOrder[a.priority] ?? 4) - (priorityOrder[b.priority] ?? 4),
  );

  const suggestions: ScheduleSuggestion[] = [];

  for (const task of sorted.slice(0, 5)) {
    // Find the day with least load
    let bestDay = '';
    let minLoad = Infinity;
    for (const [day, load] of dayLoads) {
      if (load < minLoad) {
        minLoad = load;
        bestDay = day;
      }
    }

    if (!bestDay) break;

    const suggestedDate = new Date(bestDay);
    const isToday = bestDay === toLocalDateStr(today);
    const isTomorrow = (() => {
      const tmr = new Date(today);
      tmr.setDate(tmr.getDate() + 1);
      return bestDay === toLocalDateStr(tmr);
    })();

    let reason: string;
    if (task.priority === 'urgent' || task.priority === 'high') {
      reason = isToday ? t('schedule.highPriorityToday') : t('schedule.highPrioritySoon');
    } else {
      reason = isTomorrow ? t('schedule.lightDay') : t('schedule.balancedLoad');
    }

    suggestions.push({
      taskId: task.id,
      suggestedDate,
      reason,
    });

    // Update load for next iteration
    dayLoads.set(bestDay, (dayLoads.get(bestDay) ?? 0) + 1);
  }

  return suggestions;
}
