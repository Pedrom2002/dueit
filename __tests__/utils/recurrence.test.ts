import { computeNextDueDate, createNextRecurrence } from '@/src/utils/recurrence';
import type { RecurrenceRule, Task } from '@/src/types';

describe('computeNextDueDate', () => {
  const baseDate = new Date(2025, 0, 15); // Jan 15, 2025

  it('adds days for daily frequency', () => {
    const rule: RecurrenceRule = { frequency: 'daily', interval: 1, endType: 'never' };
    const next = computeNextDueDate(baseDate, rule);
    expect(next?.getDate()).toBe(16);
    expect(next?.getMonth()).toBe(0);
  });

  it('supports multi-day intervals', () => {
    const rule: RecurrenceRule = { frequency: 'daily', interval: 3, endType: 'never' };
    const next = computeNextDueDate(baseDate, rule);
    expect(next?.getDate()).toBe(18);
  });

  it('adds weeks for weekly frequency', () => {
    const rule: RecurrenceRule = { frequency: 'weekly', interval: 1, endType: 'never' };
    const next = computeNextDueDate(baseDate, rule);
    expect(next?.getDate()).toBe(22);
  });

  it('adds months for monthly frequency', () => {
    const rule: RecurrenceRule = { frequency: 'monthly', interval: 1, endType: 'never' };
    const next = computeNextDueDate(baseDate, rule);
    expect(next?.getMonth()).toBe(1);
    expect(next?.getDate()).toBe(15);
  });

  it('adds years for yearly frequency', () => {
    const rule: RecurrenceRule = { frequency: 'yearly', interval: 1, endType: 'never' };
    const next = computeNextDueDate(baseDate, rule);
    expect(next?.getFullYear()).toBe(2026);
  });

  it('returns null when next date exceeds endDate', () => {
    const rule: RecurrenceRule = {
      frequency: 'daily',
      interval: 1,
      endType: 'on_date',
      endDate: new Date(2025, 0, 15), // same day
    };
    const next = computeNextDueDate(baseDate, rule);
    expect(next).toBeNull();
  });

  it('returns date when before endDate', () => {
    const rule: RecurrenceRule = {
      frequency: 'daily',
      interval: 1,
      endType: 'on_date',
      endDate: new Date(2025, 0, 20),
    };
    const next = computeNextDueDate(baseDate, rule);
    expect(next).not.toBeNull();
    expect(next?.getDate()).toBe(16);
  });

  it('handles monthly end-of-month edge case (Jan 31 → Feb 28)', () => {
    const jan31 = new Date(2025, 0, 31);
    const rule: RecurrenceRule = { frequency: 'monthly', interval: 1, endType: 'never' };
    const next = computeNextDueDate(jan31, rule);
    expect(next).not.toBeNull();
    expect(next!.getMonth()).toBe(1); // February
    expect(next!.getDate()).toBe(28); // Clamped to last day of Feb
  });

  it('handles monthly end-of-month edge case (Mar 31 → Apr 30)', () => {
    const mar31 = new Date(2025, 2, 31);
    const rule: RecurrenceRule = { frequency: 'monthly', interval: 1, endType: 'never' };
    const next = computeNextDueDate(mar31, rule);
    expect(next).not.toBeNull();
    expect(next!.getMonth()).toBe(3); // April
    expect(next!.getDate()).toBe(30); // Clamped to last day of Apr
  });

  it('filters invalid daysOfWeek values', () => {
    const rule: RecurrenceRule = {
      frequency: 'weekly',
      interval: 1,
      endType: 'never',
      daysOfWeek: [1, 3, 99, -1], // 99 and -1 are invalid
    };
    // Monday Jan 13, 2025
    const monday = new Date(2025, 0, 13);
    const next = computeNextDueDate(monday, rule);
    expect(next).not.toBeNull();
    // Should skip to Wednesday (3) since Monday (1) is today
    expect(next!.getDay()).toBe(3);
  });

  it('handles multi-month intervals', () => {
    const rule: RecurrenceRule = { frequency: 'monthly', interval: 3, endType: 'never' };
    const next = computeNextDueDate(baseDate, rule);
    expect(next?.getMonth()).toBe(3);
  });

  it('handles multi-year intervals', () => {
    const rule: RecurrenceRule = { frequency: 'yearly', interval: 2, endType: 'never' };
    const next = computeNextDueDate(baseDate, rule);
    expect(next?.getFullYear()).toBe(2027);
  });

  it('endType never always returns a date', () => {
    const rule: RecurrenceRule = { frequency: 'daily', interval: 1, endType: 'never' };
    const next = computeNextDueDate(baseDate, rule);
    expect(next).not.toBeNull();
  });
});

describe('createNextRecurrence', () => {
  const baseTask: Task = {
    id: 'task-1',
    coupleId: 'couple-1',
    categoryId: 'cat-1',
    title: 'Clean kitchen',
    status: 'completed',
    priority: 'medium',
    dueDate: new Date(2025, 0, 15),
    createdBy: 'user-1',
    assignedTo: 'user-1',
    sortOrder: 0,
    isRecurring: true,
    recurrenceRule: { frequency: 'weekly', interval: 1, endType: 'never' },
    subtasks: [
      { id: 'st-1', title: 'Dishes', completed: true, sortOrder: 0 },
      { id: 'st-2', title: 'Counter', completed: true, sortOrder: 1 },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  it('creates next instance with correct due date', () => {
    const next = createNextRecurrence(baseTask);
    expect(next).not.toBeNull();
    expect(next?.dueDate?.getDate()).toBe(22);
    expect(next?.status).toBe('pending');
  });

  it('resets subtasks to uncompleted', () => {
    const next = createNextRecurrence(baseTask);
    expect(next?.subtasks.every((s) => !s.completed)).toBe(true);
  });

  it('clears completedBy and completedAt', () => {
    const next = createNextRecurrence(baseTask);
    expect(next?.completedBy).toBeUndefined();
    expect(next?.completedAt).toBeUndefined();
  });

  it('returns null for non-recurring tasks', () => {
    const next = createNextRecurrence({ ...baseTask, isRecurring: false });
    expect(next).toBeNull();
  });

  it('returns null for tasks without dueDate', () => {
    const next = createNextRecurrence({ ...baseTask, dueDate: undefined });
    expect(next).toBeNull();
  });

  it('preserves task metadata', () => {
    const next = createNextRecurrence(baseTask);
    expect(next?.coupleId).toBe('couple-1');
    expect(next?.categoryId).toBe('cat-1');
    expect(next?.title).toBe('Clean kitchen');
    expect(next?.priority).toBe('medium');
    expect(next?.isRecurring).toBe(true);
  });
});
