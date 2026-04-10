import { suggestSchedule } from '@/src/services/smartScheduleService';
import type { Task } from '@/src/types';

const t = (key: string) => key;

function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: `task-${Math.random().toString(36).slice(2, 6)}`,
    coupleId: 'couple-1',
    categoryId: '',
    title: 'Test task',
    status: 'pending',
    priority: 'medium',
    isRecurring: false,
    sortOrder: 0,
    assignedTo: 'user1',
    createdBy: 'user1',
    subtasks: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  };
}

describe('suggestSchedule', () => {
  it('returns empty for no unscheduled tasks', () => {
    const tasks = [makeTask({ dueDate: new Date() })];
    expect(suggestSchedule(tasks, t)).toEqual([]);
  });

  it('returns empty when all tasks are completed', () => {
    const tasks = [makeTask({ status: 'completed' })];
    expect(suggestSchedule(tasks, t)).toEqual([]);
  });

  it('suggests dates for unscheduled pending tasks', () => {
    const tasks = [makeTask({ id: 'a', priority: 'high' }), makeTask({ id: 'b', priority: 'low' })];
    const suggestions = suggestSchedule(tasks, t);
    expect(suggestions.length).toBeGreaterThanOrEqual(2);
    expect(suggestions[0].taskId).toBe('a'); // high priority first
  });

  it('limits suggestions to 5 tasks', () => {
    const tasks = Array.from({ length: 10 }, (_, i) => makeTask({ id: `t-${i}` }));
    const suggestions = suggestSchedule(tasks, t);
    expect(suggestions.length).toBeLessThanOrEqual(5);
  });

  it('distributes across days with least load', () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    // Create 5 tasks due today to load up today
    const scheduled = Array.from({ length: 5 }, (_, i) =>
      makeTask({ id: `s-${i}`, dueDate: today }),
    );
    const unscheduled = [makeTask({ id: 'new', priority: 'low' })];
    const suggestions = suggestSchedule([...scheduled, ...unscheduled], t);
    expect(suggestions.length).toBe(1);
    // Should NOT suggest today since it's loaded
    const suggestedKey = suggestions[0].suggestedDate.toISOString().split('T')[0];
    const todayKey = today.toISOString().split('T')[0];
    expect(suggestedKey).not.toBe(todayKey);
  });
});
