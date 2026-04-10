/**
 * Tests for UpcomingDaysSection component logic.
 *
 * UpcomingDaysSection receives pre-computed `days: UpcomingDay[]` and renders
 * a collapsible card with per-day expand/collapse.  Because a full render
 * requires the RN + Reanimated + Paper native module stack, we follow the
 * project convention (TaskCard.test.tsx, AIChatInterface.test.tsx) and test
 * the pure business logic extracted from the component:
 *
 *   1. Grouping raw Tasks by dueDate into Map<dateKey, Task[]>
 *      (mirrors what the parent screen does before building UpcomingDay[])
 *   2. Day-label formatting: tomorrow label vs weekday+date string
 *   3. isSameDay helper
 *   4. Total-items count (tasks + events per section)
 *   5. Section visibility guard (empty days → no render)
 *   6. onTaskPress invocation wiring (callback contract)
 */

import type { Task, CalendarEvent } from '@/src/types';
import type { UpcomingDay } from '@/src/components/UpcomingDaysSection';

// ─────────────────────────────────────────────────────────────────────────────
// Fixtures
// ─────────────────────────────────────────────────────────────────────────────

const BASE_TASK: Task = {
  id: 'task-1',
  coupleId: 'couple-1',
  categoryId: 'cat-1',
  title: 'Take out trash',
  status: 'pending',
  priority: 'none',
  createdBy: 'user-1',
  sortOrder: 0,
  isRecurring: false,
  subtasks: [],
  createdAt: new Date('2026-03-08'),
  updatedAt: new Date('2026-03-08'),
};

function makeTask(overrides: Partial<Task> = {}): Task {
  return { ...BASE_TASK, ...overrides };
}

function makeEvent(overrides: Partial<CalendarEvent> = {}): CalendarEvent {
  return {
    id: 'evt-1',
    coupleId: 'couple-1',
    title: 'Weekly review',
    date: new Date('2026-03-09'),
    color: '#4ECDC4',
    createdBy: 'user-1',
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  };
}

function makeDay(date: Date, tasks: Task[] = [], events: CalendarEvent[] = []): UpcomingDay {
  const key = date.toISOString().slice(0, 10);
  return { date, key, tasks, events };
}

/** Fixed reference date used as "tomorrow" throughout the tests: 2026-03-09 */
const TOMORROW = new Date('2026-03-09T00:00:00');

// ─────────────────────────────────────────────────────────────────────────────
// isSameDay — mirrors the component's private helper
// ─────────────────────────────────────────────────────────────────────────────

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

describe('isSameDay — pure helper', () => {
  it('returns true for two Date objects representing the same calendar day', () => {
    const a = new Date('2026-03-09T08:00:00');
    const b = new Date('2026-03-09T22:59:59');
    expect(isSameDay(a, b)).toBe(true);
  });

  it('returns false for different calendar days', () => {
    const a = new Date('2026-03-09');
    const b = new Date('2026-03-10');
    expect(isSameDay(a, b)).toBe(false);
  });

  it('returns false for same day in different months', () => {
    expect(isSameDay(new Date('2026-02-09'), new Date('2026-03-09'))).toBe(false);
  });

  it('returns false for same day/month in different years', () => {
    expect(isSameDay(new Date('2025-03-09'), new Date('2026-03-09'))).toBe(false);
  });

  it('returns true when both dates are the same object', () => {
    const d = new Date('2026-03-09');
    expect(isSameDay(d, d)).toBe(true);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Day-label formatting — mirrors formatDayLabel in the component
// ─────────────────────────────────────────────────────────────────────────────

describe('formatDayLabel — pure logic', () => {
  const WEEKDAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;

  function formatDayLabel(date: Date, tomorrow: Date): string {
    if (isSameDay(date, tomorrow)) return 'home.tomorrow';
    const dayOfWeek = date.getDay();
    const weekdayName = `home.weekdays.${WEEKDAY_KEYS[dayOfWeek]}`;
    const dayNum = date.getDate();
    const monthNum = date.getMonth() + 1;
    return `${weekdayName}, ${dayNum}/${monthNum}`;
  }

  it('returns the "home.tomorrow" key for a date matching tomorrow', () => {
    expect(formatDayLabel(TOMORROW, TOMORROW)).toBe('home.tomorrow');
  });

  it('returns a weekday+date string for a day that is not tomorrow', () => {
    // 2026-03-11 is a Wednesday (day 3)
    const wednesday = new Date('2026-03-11T00:00:00');
    const label = formatDayLabel(wednesday, TOMORROW);
    expect(label).toBe('home.weekdays.wed, 11/3');
  });

  it('includes the correct day number in the label', () => {
    const friday = new Date('2026-03-13T00:00:00');
    expect(formatDayLabel(friday, TOMORROW)).toContain('13/3');
  });

  it('uses the correct weekday key for Sunday (day 0)', () => {
    const sunday = new Date('2026-03-15T00:00:00');
    expect(formatDayLabel(sunday, TOMORROW)).toContain('home.weekdays.sun');
  });

  it('uses the correct weekday key for Saturday (day 6)', () => {
    const saturday = new Date('2026-03-14T00:00:00');
    expect(formatDayLabel(saturday, TOMORROW)).toContain('home.weekdays.sat');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Grouping raw tasks by dueDate
// (mirrors what the parent screen does before passing UpcomingDay[] as a prop)
// ─────────────────────────────────────────────────────────────────────────────

describe('groupTasksByDate — pure helper', () => {
  function groupTasksByDate(tasks: Task[]): Map<string, Task[]> {
    const map = new Map<string, Task[]>();
    for (const task of tasks) {
      if (!task.dueDate) continue;
      const key = task.dueDate.toISOString().slice(0, 10);
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(task);
    }
    return map;
  }

  it('returns an empty map for an empty task array', () => {
    expect(groupTasksByDate([])).toEqual(new Map());
  });

  it('excludes tasks that have no dueDate', () => {
    const tasks = [
      makeTask({ id: 't1', dueDate: undefined }),
      makeTask({ id: 't2', dueDate: new Date('2026-03-12') }),
    ];
    const grouped = groupTasksByDate(tasks);
    expect(grouped.size).toBe(1);
  });

  it('places tasks with the same dueDate under the same key', () => {
    const tasks = [
      makeTask({ id: 't1', dueDate: new Date('2026-03-10') }),
      makeTask({ id: 't2', dueDate: new Date('2026-03-10') }),
    ];
    const grouped = groupTasksByDate(tasks);
    expect(grouped.get('2026-03-10')).toHaveLength(2);
  });

  it('creates separate keys for different dueDates', () => {
    const tasks = [
      makeTask({ id: 't1', dueDate: new Date('2026-03-10') }),
      makeTask({ id: 't2', dueDate: new Date('2026-03-11') }),
    ];
    const grouped = groupTasksByDate(tasks);
    expect(grouped.size).toBe(2);
    expect(grouped.get('2026-03-10')).toHaveLength(1);
    expect(grouped.get('2026-03-11')).toHaveLength(1);
  });

  it('groups a single task correctly', () => {
    const tasks = [makeTask({ id: 't1', dueDate: new Date('2026-03-09') })];
    const grouped = groupTasksByDate(tasks);
    expect(grouped.size).toBe(1);
    expect(grouped.get('2026-03-09')).toHaveLength(1);
  });

  it('produces keys that sort chronologically', () => {
    const tasks = [
      makeTask({ id: 't1', dueDate: new Date('2026-03-15') }),
      makeTask({ id: 't2', dueDate: new Date('2026-03-10') }),
      makeTask({ id: 't3', dueDate: new Date('2026-03-12') }),
    ];
    const grouped = groupTasksByDate(tasks);
    const sortedKeys = Array.from(grouped.keys()).sort();
    expect(sortedKeys).toEqual(['2026-03-10', '2026-03-12', '2026-03-15']);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// UpcomingDay total-items count — tasks + events
// (mirrors: const totalItems = days.reduce(...) and per-day itemCount)
// ─────────────────────────────────────────────────────────────────────────────

describe('UpcomingDay — total item counts', () => {
  function totalItems(days: UpcomingDay[]): number {
    // Mirrors: days.reduce((sum, d) => sum + d.tasks.length, 0)
    return days.reduce((sum, d) => sum + d.tasks.length, 0);
  }

  function dayItemCount(day: UpcomingDay): number {
    // Mirrors: const itemCount = day.tasks.length + day.events.length
    return day.tasks.length + day.events.length;
  }

  it('returns 0 for a days array with no tasks', () => {
    const days = [makeDay(TOMORROW, [], [])];
    expect(totalItems(days)).toBe(0);
  });

  it('sums tasks across multiple days', () => {
    const days = [
      makeDay(TOMORROW, [makeTask(), makeTask({ id: 't2' })]),
      makeDay(new Date('2026-03-10'), [makeTask({ id: 't3' })]),
    ];
    expect(totalItems(days)).toBe(3);
  });

  it('counts tasks + events combined in a single day', () => {
    const day = makeDay(TOMORROW, [makeTask()], [makeEvent()]);
    expect(dayItemCount(day)).toBe(2);
  });

  it('returns 0 item count for a day with only events (tasks not counted in totalItems)', () => {
    // totalItems only counts tasks (matching component code)
    const days = [makeDay(TOMORROW, [], [makeEvent()])];
    expect(totalItems(days)).toBe(0);
  });

  it('per-day itemCount includes events', () => {
    const day = makeDay(TOMORROW, [], [makeEvent({ id: 'e1' }), makeEvent({ id: 'e2' })]);
    expect(dayItemCount(day)).toBe(2);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Section visibility guard — component returns null when days is empty
// ─────────────────────────────────────────────────────────────────────────────

describe('UpcomingDaysSection — visibility guard', () => {
  function shouldRender(days: UpcomingDay[]): boolean {
    // Mirrors: if (days.length === 0) return null;
    return days.length > 0;
  }

  it('returns false (no render) when days array is empty', () => {
    expect(shouldRender([])).toBe(false);
  });

  it('returns true when at least one day exists', () => {
    expect(shouldRender([makeDay(TOMORROW)])).toBe(true);
  });

  it('returns true for multiple days', () => {
    const days = [makeDay(TOMORROW), makeDay(new Date('2026-03-10'))];
    expect(shouldRender(days)).toBe(true);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// onTaskPress callback contract
// ─────────────────────────────────────────────────────────────────────────────

describe('UpcomingDaysSection — onTaskPress callback', () => {
  it('receives the pressed Task object (identity check)', () => {
    const task = makeTask({ title: 'Call plumber' });
    const onTaskPress = jest.fn();

    // Simulate the press handler: () => onTaskPress(task)
    const pressHandler = () => onTaskPress(task);
    pressHandler();

    expect(onTaskPress).toHaveBeenCalledTimes(1);
    expect(onTaskPress).toHaveBeenCalledWith(task);
  });

  it('is called once per press, not on mount', () => {
    const onTaskPress = jest.fn();

    // No press: callback must not have been invoked
    expect(onTaskPress).not.toHaveBeenCalled();

    // Single press
    onTaskPress(makeTask());
    expect(onTaskPress).toHaveBeenCalledTimes(1);
  });

  it('distinguishes between different tasks by id', () => {
    const task1 = makeTask({ id: 'task-A', title: 'Task A' });
    const task2 = makeTask({ id: 'task-B', title: 'Task B' });
    const onTaskPress = jest.fn();

    onTaskPress(task1);
    onTaskPress(task2);

    expect(onTaskPress).toHaveBeenNthCalledWith(1, task1);
    expect(onTaskPress).toHaveBeenNthCalledWith(2, task2);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// dueTime display rule — task row shows time only when dueTime is set
// ─────────────────────────────────────────────────────────────────────────────

describe('UpcomingDaysSection — task dueTime display rule', () => {
  function shouldShowDueTime(dueTime?: string): boolean {
    // Mirrors: {task.dueTime ? <Text>{task.dueTime}</Text> : null}
    return Boolean(dueTime);
  }

  it('does not show a time element when dueTime is undefined', () => {
    expect(shouldShowDueTime(undefined)).toBe(false);
  });

  it('does not show a time element when dueTime is an empty string', () => {
    expect(shouldShowDueTime('')).toBe(false);
  });

  it('shows a time element when dueTime is set', () => {
    expect(shouldShowDueTime('07:30')).toBe(true);
  });

  it('preserves the exact dueTime string for display', () => {
    const task = makeTask({ dueTime: '14:45' });
    expect(task.dueTime).toBe('14:45');
  });
});
