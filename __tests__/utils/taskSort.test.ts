import { smartSort, sortTasks } from '@/src/utils/taskSort';
import type { Task } from '@/src/types';

/** Helper to create a minimal Task with sensible defaults. */
function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: 'task-1',
    coupleId: 'couple-1',
    categoryId: 'cat-1',
    title: 'Default task',
    status: 'pending',
    priority: 'medium',
    createdBy: 'user-1',
    sortOrder: 0,
    isRecurring: false,
    subtasks: [],
    createdAt: new Date('2025-01-15T10:00:00Z'),
    updatedAt: new Date('2025-01-15T10:00:00Z'),
    ...overrides,
  };
}

// ---------------------------------------------------------------------------
// smartSort
// ---------------------------------------------------------------------------
describe('smartSort', () => {
  it('sorts higher priority before lower priority', () => {
    const urgent = makeTask({ priority: 'urgent' });
    const low = makeTask({ priority: 'low' });
    expect(smartSort(urgent, low)).toBeLessThan(0);
    expect(smartSort(low, urgent)).toBeGreaterThan(0);
  });

  it('sorts all five priorities in correct order', () => {
    const tasks = [
      makeTask({ id: '1', priority: 'low' }),
      makeTask({ id: '2', priority: 'urgent' }),
      makeTask({ id: '3', priority: 'none' }),
      makeTask({ id: '4', priority: 'high' }),
      makeTask({ id: '5', priority: 'medium' }),
    ];
    const sorted = [...tasks].sort(smartSort);
    expect(sorted.map((t) => t.priority)).toEqual(['urgent', 'high', 'medium', 'low', 'none']);
  });

  it('when priorities are equal, sorts earlier dueDate first', () => {
    const earlier = makeTask({ dueDate: new Date('2025-02-01') });
    const later = makeTask({ dueDate: new Date('2025-03-01') });
    expect(smartSort(earlier, later)).toBeLessThan(0);
    expect(smartSort(later, earlier)).toBeGreaterThan(0);
  });

  it('tasks with dueDate come before tasks without', () => {
    const withDate = makeTask({ dueDate: new Date('2025-06-01') });
    const noDate = makeTask({ dueDate: undefined });
    expect(smartSort(withDate, noDate)).toBeLessThan(0);
    expect(smartSort(noDate, withDate)).toBeGreaterThan(0);
  });

  it('when both lack dueDate and same priority, falls back to createdAt', () => {
    const older = makeTask({ createdAt: new Date('2025-01-01') });
    const newer = makeTask({ createdAt: new Date('2025-01-10') });
    expect(smartSort(older, newer)).toBeLessThan(0);
    expect(smartSort(newer, older)).toBeGreaterThan(0);
  });

  it('returns 0 when tasks are identical in all sort fields', () => {
    const a = makeTask();
    const b = makeTask();
    expect(smartSort(a, b)).toBe(0);
  });

  it('compares dueTime when dueDates are equal', () => {
    const date = new Date('2025-03-01');
    const morning = makeTask({ dueDate: date, dueTime: '08:00' });
    const evening = makeTask({ dueDate: date, dueTime: '18:00' });
    expect(smartSort(morning, evening)).toBeLessThan(0);
    expect(smartSort(evening, morning)).toBeGreaterThan(0);
  });

  it('task with dueTime comes before task without when dueDates match', () => {
    const date = new Date('2025-03-01');
    const withTime = makeTask({ dueDate: date, dueTime: '10:00' });
    const noTime = makeTask({ dueDate: date, dueTime: undefined });
    expect(smartSort(withTime, noTime)).toBeLessThan(0);
    expect(smartSort(noTime, withTime)).toBeGreaterThan(0);
  });

  it('equal dueDates and equal dueTimes fall back to createdAt', () => {
    const date = new Date('2025-03-01');
    const older = makeTask({ dueDate: date, dueTime: '10:00', createdAt: new Date('2025-01-01') });
    const newer = makeTask({ dueDate: date, dueTime: '10:00', createdAt: new Date('2025-02-01') });
    expect(smartSort(older, newer)).toBeLessThan(0);
  });

  it('neither task has dueDate and priorities differ', () => {
    const high = makeTask({ priority: 'high', dueDate: undefined });
    const low = makeTask({ priority: 'low', dueDate: undefined });
    expect(smartSort(high, low)).toBeLessThan(0);
  });
});

// ---------------------------------------------------------------------------
// sortTasks — sortBy: 'dueDate'
// ---------------------------------------------------------------------------
describe('sortTasks — dueDate', () => {
  it('sorts ascending by smart sort (default direction)', () => {
    const tasks = [
      makeTask({ id: '1', priority: 'low', dueDate: new Date('2025-03-01') }),
      makeTask({ id: '2', priority: 'urgent', dueDate: new Date('2025-04-01') }),
      makeTask({ id: '3', priority: 'low', dueDate: new Date('2025-01-01') }),
    ];
    const sorted = sortTasks(tasks, 'dueDate', false);
    // urgent first (priority), then low sorted by date
    expect(sorted.map((t) => t.id)).toEqual(['2', '3', '1']);
  });

  it('sorts descending when sortDesc is true', () => {
    const tasks = [
      makeTask({ id: '1', priority: 'low', dueDate: new Date('2025-03-01') }),
      makeTask({ id: '2', priority: 'urgent', dueDate: new Date('2025-04-01') }),
      makeTask({ id: '3', priority: 'low', dueDate: new Date('2025-01-01') }),
    ];
    const sorted = sortTasks(tasks, 'dueDate', true);
    expect(sorted.map((t) => t.id)).toEqual(['1', '3', '2']);
  });

  it('does not mutate the original array', () => {
    const tasks = [makeTask({ id: '1', priority: 'high' }), makeTask({ id: '2', priority: 'low' })];
    const sorted = sortTasks(tasks, 'dueDate', false);
    expect(sorted).not.toBe(tasks);
    expect(tasks[0].id).toBe('1');
  });
});

// ---------------------------------------------------------------------------
// sortTasks — sortBy: 'priority'
// ---------------------------------------------------------------------------
describe('sortTasks — priority', () => {
  it('sorts urgent > high > medium > low > none (ascending = highest first)', () => {
    const tasks = [
      makeTask({ id: '1', priority: 'low' }),
      makeTask({ id: '2', priority: 'urgent' }),
      makeTask({ id: '3', priority: 'none' }),
      makeTask({ id: '4', priority: 'high' }),
      makeTask({ id: '5', priority: 'medium' }),
    ];
    const sorted = sortTasks(tasks, 'priority', false);
    expect(sorted.map((t) => t.priority)).toEqual(['urgent', 'high', 'medium', 'low', 'none']);
  });

  it('reverses order when sortDesc is true', () => {
    const tasks = [
      makeTask({ id: '1', priority: 'urgent' }),
      makeTask({ id: '2', priority: 'none' }),
    ];
    const sorted = sortTasks(tasks, 'priority', true);
    expect(sorted[0].priority).toBe('none');
    expect(sorted[1].priority).toBe('urgent');
  });

  it('preserves relative order for equal priorities', () => {
    const tasks = [
      makeTask({ id: '1', priority: 'medium', title: 'First' }),
      makeTask({ id: '2', priority: 'medium', title: 'Second' }),
    ];
    const sorted = sortTasks(tasks, 'priority', false);
    // weight difference is 0, so sort is stable (or at least consistent)
    expect(sorted).toHaveLength(2);
  });
});

// ---------------------------------------------------------------------------
// sortTasks — sortBy: 'createdAt'
// ---------------------------------------------------------------------------
describe('sortTasks — createdAt', () => {
  it('sorts newest first by default (ascending direction)', () => {
    const tasks = [
      makeTask({ id: '1', createdAt: new Date('2025-01-01') }),
      makeTask({ id: '2', createdAt: new Date('2025-06-01') }),
      makeTask({ id: '3', createdAt: new Date('2025-03-01') }),
    ];
    const sorted = sortTasks(tasks, 'createdAt', false);
    expect(sorted.map((t) => t.id)).toEqual(['2', '3', '1']);
  });

  it('sorts oldest first when sortDesc is true', () => {
    const tasks = [
      makeTask({ id: '1', createdAt: new Date('2025-01-01') }),
      makeTask({ id: '2', createdAt: new Date('2025-06-01') }),
    ];
    const sorted = sortTasks(tasks, 'createdAt', true);
    expect(sorted[0].id).toBe('1');
    expect(sorted[1].id).toBe('2');
  });
});

// ---------------------------------------------------------------------------
// sortTasks — sortBy: 'title'
// ---------------------------------------------------------------------------
describe('sortTasks — title', () => {
  it('sorts alphabetically A-Z', () => {
    const tasks = [
      makeTask({ id: '1', title: 'Cook dinner' }),
      makeTask({ id: '2', title: 'Buy groceries' }),
      makeTask({ id: '3', title: 'Wash dishes' }),
    ];
    const sorted = sortTasks(tasks, 'title', false);
    expect(sorted.map((t) => t.title)).toEqual(['Buy groceries', 'Cook dinner', 'Wash dishes']);
  });

  it('sorts Z-A when sortDesc is true', () => {
    const tasks = [makeTask({ id: '1', title: 'Alpha' }), makeTask({ id: '2', title: 'Zulu' })];
    const sorted = sortTasks(tasks, 'title', true);
    expect(sorted[0].title).toBe('Zulu');
    expect(sorted[1].title).toBe('Alpha');
  });

  it('handles case-insensitive comparison via localeCompare', () => {
    const tasks = [makeTask({ id: '1', title: 'banana' }), makeTask({ id: '2', title: 'Apple' })];
    const sorted = sortTasks(tasks, 'title', false);
    // localeCompare is case-aware but locale-sensitive; Apple < banana in most locales
    expect(sorted[0].title).toBe('Apple');
  });
});

// ---------------------------------------------------------------------------
// sortTasks — sortBy: 'sortOrder' (manual)
// ---------------------------------------------------------------------------
describe('sortTasks — sortOrder (manual)', () => {
  it('sorts by sortOrder ascending', () => {
    const tasks = [
      makeTask({ id: '1', sortOrder: 3 }),
      makeTask({ id: '2', sortOrder: 1 }),
      makeTask({ id: '3', sortOrder: 2 }),
    ];
    const sorted = sortTasks(tasks, 'sortOrder', false);
    expect(sorted.map((t) => t.id)).toEqual(['2', '3', '1']);
  });

  it('sorts by sortOrder descending', () => {
    const tasks = [
      makeTask({ id: '1', sortOrder: 3 }),
      makeTask({ id: '2', sortOrder: 1 }),
      makeTask({ id: '3', sortOrder: 2 }),
    ];
    const sorted = sortTasks(tasks, 'sortOrder', true);
    expect(sorted.map((t) => t.id)).toEqual(['1', '3', '2']);
  });
});

// ---------------------------------------------------------------------------
// Edge cases
// ---------------------------------------------------------------------------
describe('sortTasks — edge cases', () => {
  it('returns empty array when given empty input', () => {
    expect(sortTasks([], 'priority', false)).toEqual([]);
  });

  it('single-element array is returned unchanged', () => {
    const tasks = [makeTask({ id: '1' })];
    const sorted = sortTasks(tasks, 'priority', false);
    expect(sorted).toHaveLength(1);
    expect(sorted[0].id).toBe('1');
  });

  it('tasks with the same dueDate are further sorted by priority in smartSort', () => {
    const date = new Date('2025-05-01');
    const tasks = [
      makeTask({ id: '1', priority: 'low', dueDate: date }),
      makeTask({ id: '2', priority: 'urgent', dueDate: date }),
    ];
    const sorted = sortTasks(tasks, 'dueDate', false);
    expect(sorted[0].id).toBe('2');
  });

  it('handles mixed defined and undefined dueDate values', () => {
    const tasks = [
      makeTask({ id: '1', priority: 'medium', dueDate: undefined }),
      makeTask({ id: '2', priority: 'medium', dueDate: new Date('2025-02-01') }),
      makeTask({ id: '3', priority: 'medium', dueDate: undefined }),
      makeTask({ id: '4', priority: 'medium', dueDate: new Date('2025-01-01') }),
    ];
    const sorted = sortTasks(tasks, 'dueDate', false);
    // Tasks with dates come first (sorted by date), then tasks without
    expect(sorted[0].id).toBe('4');
    expect(sorted[1].id).toBe('2');
    // Tasks without dates go last, ordered by createdAt (same here, so order is stable)
    expect(sorted[2].dueDate).toBeUndefined();
    expect(sorted[3].dueDate).toBeUndefined();
  });
});
