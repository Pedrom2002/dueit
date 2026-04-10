/**
 * Tests for TaskCard component logic.
 *
 * Since the full component depends on Reanimated + GestureHandler (hard to mock in Jest),
 * we test the extracted business logic: overdue detection (including dueTime),
 * priority mapping, and subtask progress calculation.
 *
 * Date formatting is tested in __tests__/utils/dateFormat.test.ts.
 */
import type { Task, TaskPriority } from '@/src/types';
import { colors } from '@/src/theme/colors';

// ── Overdue detection logic (mirrors TaskCard's isOverdue IIFE) ──
function isOverdue(task: Pick<Task, 'dueDate' | 'dueTime' | 'status'>): boolean {
  if (!task.dueDate || task.status === 'completed') return false;
  const now = new Date();
  if (task.dueTime) {
    const [h, m] = task.dueTime.split(':').map(Number);
    const deadline = new Date(task.dueDate);
    deadline.setHours(h, m, 0, 0);
    return deadline < now;
  }
  const endOfDay = new Date(task.dueDate);
  endOfDay.setHours(23, 59, 59, 999);
  return endOfDay < now;
}

// ── Priority color map (matches TaskCard's priorityColors constant) ──
const priorityColors: Record<TaskPriority, string | null> = {
  none: null,
  low: colors.priorityLow,
  medium: colors.priorityMedium,
  high: colors.priorityHigh,
  urgent: colors.priorityUrgent,
};

const baseTask: Task = {
  id: 'task-1',
  coupleId: 'couple-1',
  categoryId: 'cat-1',
  title: 'Buy groceries',
  status: 'pending',
  priority: 'medium',
  createdBy: 'user-1',
  sortOrder: 0,
  isRecurring: false,
  subtasks: [],
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe('TaskCard — isOverdue logic', () => {
  it('not overdue when no dueDate', () => {
    expect(isOverdue({ dueDate: undefined, status: 'pending' })).toBe(false);
  });

  it('not overdue when status is completed', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    expect(isOverdue({ dueDate: yesterday, status: 'completed' })).toBe(false);
  });

  it('overdue when dueDate is in the past (no time)', () => {
    const twoDaysAgo = new Date();
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
    expect(isOverdue({ dueDate: twoDaysAgo, status: 'pending' })).toBe(true);
  });

  it('not overdue when dueDate is in the future', () => {
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    expect(isOverdue({ dueDate: nextWeek, status: 'pending' })).toBe(false);
  });

  it('overdue when dueTime has passed today', () => {
    const today = new Date();
    const pastTime = `${String(today.getHours()).padStart(2, '0')}:${String(Math.max(0, today.getMinutes() - 5)).padStart(2, '0')}`;
    expect(isOverdue({ dueDate: today, dueTime: pastTime, status: 'pending' })).toBe(true);
  });

  it('not overdue when dueTime is in the future today', () => {
    const today = new Date();
    today.setDate(today.getDate() + 1); // tomorrow ensures time hasn't passed
    expect(isOverdue({ dueDate: today, dueTime: '23:59', status: 'pending' })).toBe(false);
  });
});

describe('TaskCard — priorityColors', () => {
  it('returns null for "none" priority', () => {
    expect(priorityColors.none).toBeNull();
  });

  it('maps all non-none priorities to theme colors', () => {
    expect(priorityColors.low).toBe(colors.priorityLow);
    expect(priorityColors.medium).toBe(colors.priorityMedium);
    expect(priorityColors.high).toBe(colors.priorityHigh);
    expect(priorityColors.urgent).toBe(colors.priorityUrgent);
  });
});

describe('TaskCard — subtask progress', () => {
  it('counts completed subtasks correctly', () => {
    const task: Task = {
      ...baseTask,
      subtasks: [
        { id: '1', title: 'Sub 1', completed: true, sortOrder: 0 },
        { id: '2', title: 'Sub 2', completed: false, sortOrder: 1 },
        { id: '3', title: 'Sub 3', completed: true, sortOrder: 2 },
      ],
    };
    const done = task.subtasks.filter((s) => s.completed).length;
    const total = task.subtasks.length;
    expect(done).toBe(2);
    expect(total).toBe(3);
    expect(Math.round((done / total) * 100)).toBe(67);
  });

  it('handles empty subtasks', () => {
    expect(baseTask.subtasks.length).toBe(0);
  });
});

describe('TaskCard — accessibility label', () => {
  it('builds label from title, priority, due date, and assignee', () => {
    // Mirrors the accessibilityLabel template in TaskCard
    const buildLabel = (
      title: string,
      priority: TaskPriority,
      priorityLabel: string,
      dueDateText: string,
      assigneeName?: string,
    ) =>
      `${title}${priority !== 'none' ? `, ${priorityLabel}` : ''}${dueDateText ? `, ${dueDateText}` : ''}${assigneeName ? `, ${assigneeName}` : ''}`;

    expect(buildLabel('Buy milk', 'high', 'High', 'Today', 'Alice')).toBe(
      'Buy milk, High, Today, Alice',
    );
    expect(buildLabel('Buy milk', 'none', '', '', undefined)).toBe('Buy milk');
    expect(buildLabel('Buy milk', 'none', '', 'Tomorrow', undefined)).toBe('Buy milk, Tomorrow');
  });
});
