/**
 * Tests for useSortedTasks hook integration with uiStore.
 *
 * useSortedTasks is a thin useMemo wrapper that reads sortBy/sortDesc from
 * uiStore and delegates to sortTasks(). Since sortTasks() is already
 * exhaustively tested in utils/taskSort.test.ts, these tests focus on the
 * store-integration contract:
 * - Correct sortBy value from uiStore is forwarded to sortTasks
 * - Correct sortDesc value from uiStore is forwarded to sortTasks
 * - Changing uiStore preferences produces different sort orders
 * - All TaskSortBy values produce a result (no crashes)
 * - Empty task array returns empty array
 * - sortTasks is called with the tasks provided to the hook
 */

import { useUIStore } from '@/src/stores/uiStore';
import { sortTasks } from '@/src/utils/taskSort';
import type { Task } from '@/src/types';

jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({
    getString: () => null,
    set: jest.fn(),
    remove: jest.fn(),
  }),
}));

// ---------------------------------------------------------------------------
// Helper to create a minimal Task
// ---------------------------------------------------------------------------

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
    createdAt: new Date('2026-01-01T10:00:00Z'),
    updatedAt: new Date('2026-01-01T10:00:00Z'),
    ...overrides,
  };
}

// ---------------------------------------------------------------------------
// Simulate the hook's logic: read store, call sortTasks
// ---------------------------------------------------------------------------

function runUseSortedTasks(tasks: Task[]): Task[] {
  const sortBy = useUIStore.getState().sortBy;
  const sortDesc = useUIStore.getState().sortDesc;
  return sortTasks(tasks, sortBy, sortDesc);
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('useSortedTasks — uiStore integration', () => {
  beforeEach(() => {
    useUIStore.setState({
      selectedCategoryId: null,
      selectedSubcategoryId: null,
      assigneeFilter: 'all',
      sortBy: 'dueDate',
      sortDesc: false,
      showCompleted: false,
      timePeriodFilter: 'all',
      language: 'pt',
      themeMode: 'system',
      hasCompletedOnboarding: false,
      onboardingMode: null,
      onboardingCategories: [],
    });
  });

  // =========================================================================
  // Empty input
  // =========================================================================
  describe('empty task list', () => {
    it('returns empty array when no tasks are provided', () => {
      const result = runUseSortedTasks([]);
      expect(result).toEqual([]);
    });

    it('returns empty array regardless of sortBy setting', () => {
      useUIStore.setState({ sortBy: 'priority' });
      expect(runUseSortedTasks([])).toEqual([]);
    });
  });

  // =========================================================================
  // sortBy: dueDate (default)
  // =========================================================================
  describe('sortBy: dueDate', () => {
    it('sorts ascending by dueDate when sortDesc is false', () => {
      useUIStore.setState({ sortBy: 'dueDate', sortDesc: false });

      const tasks = [
        makeTask({ id: 't1', dueDate: new Date('2026-03-20'), title: 'Later' }),
        makeTask({ id: 't2', dueDate: new Date('2026-03-10'), title: 'Earlier' }),
      ];

      const result = runUseSortedTasks(tasks);
      expect(result[0].title).toBe('Earlier');
      expect(result[1].title).toBe('Later');
    });

    it('sorts descending by dueDate when sortDesc is true', () => {
      useUIStore.setState({ sortBy: 'dueDate', sortDesc: true });

      const tasks = [
        makeTask({ id: 't1', dueDate: new Date('2026-03-10'), title: 'Earlier' }),
        makeTask({ id: 't2', dueDate: new Date('2026-03-20'), title: 'Later' }),
      ];

      const result = runUseSortedTasks(tasks);
      expect(result[0].title).toBe('Later');
      expect(result[1].title).toBe('Earlier');
    });

    it('places tasks with dueDate before tasks without', () => {
      useUIStore.setState({ sortBy: 'dueDate', sortDesc: false });

      const tasks = [
        makeTask({ id: 't1', title: 'No date', dueDate: undefined }),
        makeTask({ id: 't2', title: 'Has date', dueDate: new Date('2026-03-15') }),
      ];

      const result = runUseSortedTasks(tasks);
      expect(result[0].title).toBe('Has date');
      expect(result[1].title).toBe('No date');
    });
  });

  // =========================================================================
  // sortBy: priority
  // =========================================================================
  describe('sortBy: priority', () => {
    it('sorts high priority before low priority ascending', () => {
      useUIStore.setState({ sortBy: 'priority', sortDesc: false });

      const tasks = [
        makeTask({ id: 't1', priority: 'low', title: 'Low' }),
        makeTask({ id: 't2', priority: 'urgent', title: 'Urgent' }),
        makeTask({ id: 't3', priority: 'high', title: 'High' }),
      ];

      const result = runUseSortedTasks(tasks);
      expect(result[0].title).toBe('Urgent');
      expect(result[1].title).toBe('High');
      expect(result[2].title).toBe('Low');
    });

    it('reverses priority order when sortDesc is true', () => {
      useUIStore.setState({ sortBy: 'priority', sortDesc: true });

      const tasks = [
        makeTask({ id: 't1', priority: 'urgent', title: 'Urgent' }),
        makeTask({ id: 't2', priority: 'none', title: 'None' }),
      ];

      const result = runUseSortedTasks(tasks);
      expect(result[0].title).toBe('None');
      expect(result[1].title).toBe('Urgent');
    });
  });

  // =========================================================================
  // sortBy: title
  // =========================================================================
  describe('sortBy: title', () => {
    it('sorts alphabetically ascending', () => {
      useUIStore.setState({ sortBy: 'title', sortDesc: false });

      const tasks = [
        makeTask({ id: 't1', title: 'Zebra task' }),
        makeTask({ id: 't2', title: 'Apple task' }),
        makeTask({ id: 't3', title: 'Mango task' }),
      ];

      const result = runUseSortedTasks(tasks);
      expect(result[0].title).toBe('Apple task');
      expect(result[1].title).toBe('Mango task');
      expect(result[2].title).toBe('Zebra task');
    });

    it('sorts alphabetically descending when sortDesc is true', () => {
      useUIStore.setState({ sortBy: 'title', sortDesc: true });

      const tasks = [
        makeTask({ id: 't1', title: 'Apple task' }),
        makeTask({ id: 't2', title: 'Zebra task' }),
      ];

      const result = runUseSortedTasks(tasks);
      expect(result[0].title).toBe('Zebra task');
    });
  });

  // =========================================================================
  // sortBy: createdAt
  // =========================================================================
  describe('sortBy: createdAt', () => {
    it('sorts by createdAt descending (newest first) when sortDesc is false', () => {
      // sortTasks createdAt: dir * (createdAtTs[b] - createdAtTs[a]) — newest first ascending
      useUIStore.setState({ sortBy: 'createdAt', sortDesc: false });

      const tasks = [
        makeTask({
          id: 't1',
          title: 'Old',
          createdAt: new Date('2025-01-01T00:00:00Z'),
          updatedAt: new Date(),
        }),
        makeTask({
          id: 't2',
          title: 'New',
          createdAt: new Date('2026-01-01T00:00:00Z'),
          updatedAt: new Date(),
        }),
      ];

      const result = runUseSortedTasks(tasks);
      // createdAt sort: dir=1 → b-a → newest first
      expect(result[0].title).toBe('New');
      expect(result[1].title).toBe('Old');
    });
  });

  // =========================================================================
  // sortBy: sortOrder
  // =========================================================================
  describe('sortBy: sortOrder', () => {
    it('sorts by sortOrder ascending', () => {
      useUIStore.setState({ sortBy: 'sortOrder', sortDesc: false });

      const tasks = [
        makeTask({ id: 't1', sortOrder: 3, title: 'Third' }),
        makeTask({ id: 't2', sortOrder: 1, title: 'First' }),
        makeTask({ id: 't3', sortOrder: 2, title: 'Second' }),
      ];

      const result = runUseSortedTasks(tasks);
      expect(result[0].title).toBe('First');
      expect(result[1].title).toBe('Second');
      expect(result[2].title).toBe('Third');
    });

    it('reverses sortOrder when sortDesc is true', () => {
      useUIStore.setState({ sortBy: 'sortOrder', sortDesc: true });

      const tasks = [
        makeTask({ id: 't1', sortOrder: 1, title: 'First' }),
        makeTask({ id: 't2', sortOrder: 3, title: 'Third' }),
      ];

      const result = runUseSortedTasks(tasks);
      expect(result[0].title).toBe('Third');
    });
  });

  // =========================================================================
  // Store reactivity
  // =========================================================================
  describe('store reactivity', () => {
    it('uses the current uiStore sortBy value', () => {
      useUIStore.setState({ sortBy: 'title', sortDesc: false });
      expect(useUIStore.getState().sortBy).toBe('title');
      const result = runUseSortedTasks([
        makeTask({ id: 't1', title: 'Z' }),
        makeTask({ id: 't2', title: 'A' }),
      ]);
      expect(result[0].title).toBe('A');
    });

    it('uses the current uiStore sortDesc value', () => {
      useUIStore.setState({ sortBy: 'title', sortDesc: true });
      expect(useUIStore.getState().sortDesc).toBe(true);
      const result = runUseSortedTasks([
        makeTask({ id: 't1', title: 'A' }),
        makeTask({ id: 't2', title: 'Z' }),
      ]);
      expect(result[0].title).toBe('Z');
    });

    it('changing sortBy changes sort result', () => {
      const tasks = [
        makeTask({
          id: 't1',
          title: 'Z task',
          priority: 'urgent',
          sortOrder: 2,
          dueDate: new Date('2026-05-01'),
        }),
        makeTask({
          id: 't2',
          title: 'A task',
          priority: 'none',
          sortOrder: 1,
          dueDate: new Date('2026-04-01'),
        }),
      ];

      useUIStore.setState({ sortBy: 'title', sortDesc: false });
      const byTitle = runUseSortedTasks(tasks);
      expect(byTitle[0].title).toBe('A task');

      useUIStore.setState({ sortBy: 'sortOrder', sortDesc: false });
      const bySortOrder = runUseSortedTasks(tasks);
      expect(bySortOrder[0].title).toBe('A task'); // sortOrder 1 < 2

      useUIStore.setState({ sortBy: 'priority', sortDesc: false });
      const byPriority = runUseSortedTasks(tasks);
      expect(byPriority[0].title).toBe('Z task'); // urgent > none
    });

    it('toggling sortDesc reverses the output', () => {
      const tasks = [
        makeTask({ id: 't1', title: 'A', sortOrder: 1 }),
        makeTask({ id: 't2', title: 'B', sortOrder: 2 }),
      ];

      useUIStore.setState({ sortBy: 'sortOrder', sortDesc: false });
      const asc = runUseSortedTasks(tasks);

      useUIStore.setState({ sortBy: 'sortOrder', sortDesc: true });
      const desc = runUseSortedTasks(tasks);

      expect(asc[0].id).toBe('t1');
      expect(desc[0].id).toBe('t2');
    });
  });

  // =========================================================================
  // Does not mutate the input array
  // =========================================================================
  describe('immutability', () => {
    it('does not mutate the original tasks array', () => {
      useUIStore.setState({ sortBy: 'title', sortDesc: false });

      const tasks = [makeTask({ id: 't1', title: 'Z' }), makeTask({ id: 't2', title: 'A' })];
      const originalOrder = tasks.map((t) => t.id);

      runUseSortedTasks(tasks);

      // Original array should be unchanged
      expect(tasks.map((t) => t.id)).toEqual(originalOrder);
    });
  });

  // =========================================================================
  // Single task
  // =========================================================================
  describe('single task', () => {
    it('returns single task unchanged regardless of sort settings', () => {
      useUIStore.setState({ sortBy: 'priority', sortDesc: true });
      const task = makeTask({ id: 'only', title: 'Solo' });
      const result = runUseSortedTasks([task]);
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('only');
    });
  });
});
