/**
 * Integration tests for useTasks hook using renderHook.
 *
 * Tests the actual hook with React Query, Zustand store, and mocked Firebase services.
 * Covers: empty state, Firestore subscription, optimistic updates, mutation args, rollback on error.
 */
import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, act, waitFor } from '@testing-library/react-native';
import { useAuthStore } from '@/src/stores/authStore';
import { useToastStore } from '@/src/stores/toastStore';
import type { Task, User, Couple } from '@/src/types';

// Import hook under test after mocks are set up
import { useTasks } from '@/src/hooks/useTasks';

// ── Mock setup (must be before imports that use them) ──

const mockSubscribeTasks = jest.fn().mockReturnValue(jest.fn());
const mockCreateTask = jest.fn().mockResolvedValue('new-task-id');
const mockToggleTaskComplete = jest.fn().mockResolvedValue(undefined);
const mockDeleteTask = jest.fn().mockResolvedValue(undefined);
const mockUpdateTask = jest.fn().mockResolvedValue(undefined);
const mockBatchDeleteByTitle = jest.fn().mockResolvedValue(2);
const mockBatchUpdateSortOrder = jest.fn().mockResolvedValue(undefined);

jest.mock('@/src/services/taskService', () => ({
  subscribeTasks: (...args: unknown[]) => mockSubscribeTasks(...args),
  createTask: (...args: unknown[]) => mockCreateTask(...args),
  toggleTaskComplete: (...args: unknown[]) => mockToggleTaskComplete(...args),
  deleteTask: (...args: unknown[]) => mockDeleteTask(...args),
  updateTask: (...args: unknown[]) => mockUpdateTask(...args),
  batchDeleteByTitle: (...args: unknown[]) => mockBatchDeleteByTitle(...args),
  batchUpdateSortOrder: (...args: unknown[]) => mockBatchUpdateSortOrder(...args),
}));

jest.mock('@/src/services/notificationScheduler', () => ({
  scheduleTaskReminder: jest.fn().mockResolvedValue(undefined),
  cancelTaskReminder: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('@/src/services/streakService', () => ({
  recordCompletion: jest
    .fn()
    .mockResolvedValue({ currentStreak: 1, longestStreak: 1, lastDate: new Date().toISOString() }),
  checkMilestone: jest.fn().mockReturnValue(null),
  getLocalStreak: jest.fn().mockReturnValue({ currentStreak: 0, longestStreak: 0, lastDate: '' }),
}));

jest.mock('@/src/services/badgeService', () => ({
  onTaskCompleted: jest.fn().mockResolvedValue({ newBadges: [] }),
  onPerfectWeek: jest.fn(),
  getLocalBadges: jest.fn().mockReturnValue({ earned: [] }),
}));

jest.mock('@/src/services/xpService', () => ({
  awardTaskXP: jest.fn().mockReturnValue({ xpGained: 10, leveledUp: false, newLevel: 1 }),
}));

jest.mock('@/src/utils/recurrence', () => ({
  createNextRecurrence: jest.fn().mockReturnValue(null),
}));

jest.mock('@/src/hooks/useNotifications', () => ({
  requestNotificationPermission: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { error: jest.fn(), warn: jest.fn(), info: jest.fn() },
}));

jest.mock('@/src/utils/storage', () => ({
  createSafeStorage: () => ({
    getBoolean: jest.fn().mockReturnValue(false),
    set: jest.fn(),
    getString: jest.fn().mockReturnValue(null),
    remove: jest.fn(),
  }),
}));

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

// ── Test fixtures ──

const mockUser: User = {
  id: 'user-1',
  email: 'test@test.com',
  displayName: 'Test User',
  timezone: 'UTC',
  createdAt: new Date('2025-01-01'),
};

const mockCouple: Couple = {
  id: 'couple-1',
  user1Id: 'user-1',
  inviteCode: 'ABCD1234EFGH',
  status: 'active',
  createdAt: new Date('2025-01-01'),
};

const makeMockTask = (overrides: Partial<Task> = {}): Task => ({
  id: 'task-1',
  coupleId: 'couple-1',
  categoryId: 'cat-1',
  title: 'Clean kitchen',
  status: 'pending',
  priority: 'medium',
  createdBy: 'user-1',
  sortOrder: 0,
  isRecurring: false,
  subtasks: [],
  createdAt: new Date('2025-01-01'),
  updatedAt: new Date('2025-01-01'),
  ...overrides,
});

// ── Helpers ──

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  return ({ children }: { children: React.ReactNode }) =>
    React.createElement(QueryClientProvider, { client: queryClient }, children);
};

// ── Tests ──

describe('useTasks — renderHook integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Restore default mock implementations after clearAllMocks
    mockSubscribeTasks.mockReturnValue(jest.fn());
    mockCreateTask.mockResolvedValue('new-task-id');
    mockToggleTaskComplete.mockResolvedValue(undefined);
    mockDeleteTask.mockResolvedValue(undefined);
    mockUpdateTask.mockResolvedValue(undefined);
    mockBatchDeleteByTitle.mockResolvedValue(2);
    mockBatchUpdateSortOrder.mockResolvedValue(undefined);
    useToastStore.setState({ message: null, type: 'error', queue: [] });
  });

  describe('when no coupleId is available', () => {
    beforeEach(() => {
      useAuthStore.setState({
        user: mockUser,
        couple: null,
        isAuthenticated: true,
        isLoading: false,
      });
    });

    it('returns empty tasks array', () => {
      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });
      expect(result.current.tasks).toEqual([]);
    });

    it('reports isLoading as true', () => {
      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });
      expect(result.current.isLoading).toBe(true);
    });

    it('does not subscribe to Firestore', () => {
      renderHook(() => useTasks(), { wrapper: createWrapper() });
      expect(mockSubscribeTasks).not.toHaveBeenCalled();
    });
  });

  describe('when coupleId is available', () => {
    beforeEach(() => {
      useAuthStore.setState({
        user: mockUser,
        couple: mockCouple,
        isAuthenticated: true,
        isLoading: false,
      });
    });

    it('subscribes to Firestore onSnapshot', () => {
      renderHook(() => useTasks(), { wrapper: createWrapper() });
      expect(mockSubscribeTasks).toHaveBeenCalledTimes(1);
      expect(mockSubscribeTasks).toHaveBeenCalledWith(
        'couple-1',
        expect.any(Function),
        expect.any(Function),
      );
    });

    it('unsubscribes on unmount', () => {
      const mockUnsubscribe = jest.fn();
      mockSubscribeTasks.mockReturnValue(mockUnsubscribe);

      const { unmount } = renderHook(() => useTasks(), { wrapper: createWrapper() });
      unmount();

      expect(mockUnsubscribe).toHaveBeenCalledTimes(1);
    });

    it('updates tasks when onSnapshot fires', async () => {
      const tasks = [makeMockTask(), makeMockTask({ id: 'task-2', title: 'Wash dishes' })];

      mockSubscribeTasks.mockImplementation((_coupleId: string, onData: (t: Task[]) => void) => {
        // Simulate Firestore pushing data
        setTimeout(() => onData(tasks), 0);
        return jest.fn();
      });

      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });

      await waitFor(() => {
        expect(result.current.tasks).toHaveLength(2);
      });
      expect(result.current.tasks[0].title).toBe('Clean kitchen');
      expect(result.current.tasks[1].title).toBe('Wash dishes');
    });

    it('shows toast on subscription error', async () => {
      mockSubscribeTasks.mockImplementation(
        (_coupleId: string, _onData: unknown, onError: (e: Error) => void) => {
          setTimeout(() => onError(new Error('Network error')), 0);
          return jest.fn();
        },
      );

      renderHook(() => useTasks(), { wrapper: createWrapper() });

      await waitFor(() => {
        expect(useToastStore.getState().message).toBe('errors.generic');
      });
    });
  });

  describe('createTask mutation', () => {
    beforeEach(() => {
      useAuthStore.setState({
        user: mockUser,
        couple: mockCouple,
        isAuthenticated: true,
        isLoading: false,
      });
    });

    it('calls taskService.createTask with coupleId and task data', async () => {
      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });

      const newTask = {
        coupleId: 'couple-1',
        categoryId: 'cat-1',
        title: 'New task',
        status: 'pending' as const,
        priority: 'low' as const,
        createdBy: 'user-1',
        sortOrder: 0,
        isRecurring: false,
        subtasks: [],
      };

      await act(async () => {
        result.current.createTask.mutate(newTask);
      });

      await waitFor(() => {
        expect(mockCreateTask).toHaveBeenCalledWith('couple-1', newTask);
      });
    });

    it('adds optimistic task with temp id before server confirms', async () => {
      // Make createTask hang so we can observe the optimistic state
      mockCreateTask.mockReturnValue(new Promise(() => {}));

      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });

      const newTask = {
        coupleId: 'couple-1',
        categoryId: 'cat-1',
        title: 'Optimistic task',
        status: 'pending' as const,
        priority: 'none' as const,
        createdBy: 'user-1',
        sortOrder: 0,
        isRecurring: false,
        subtasks: [],
      };

      act(() => {
        result.current.createTask.mutate(newTask);
      });

      await waitFor(() => {
        expect(result.current.tasks.length).toBeGreaterThan(0);
        expect(result.current.tasks[0].id).toMatch(/^temp-/);
        expect(result.current.tasks[0].title).toBe('Optimistic task');
      });
    });

    it('reverts optimistic update on error', async () => {
      mockCreateTask.mockRejectedValue(new Error('Server error'));

      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });

      const newTask = {
        coupleId: 'couple-1',
        categoryId: 'cat-1',
        title: 'Will fail',
        status: 'pending' as const,
        priority: 'none' as const,
        createdBy: 'user-1',
        sortOrder: 0,
        isRecurring: false,
        subtasks: [],
      };

      await act(async () => {
        result.current.createTask.mutate(newTask);
      });

      await waitFor(() => {
        expect(result.current.createTask.isError).toBe(true);
      });

      // After error, the optimistic task should be removed (reverted to previous state)
      expect(result.current.tasks).toEqual([]);
    });

    it('shows success toast on create', async () => {
      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });

      await act(async () => {
        result.current.createTask.mutate({
          coupleId: 'couple-1',
          categoryId: 'cat-1',
          title: 'Toast test',
          status: 'pending' as const,
          priority: 'none' as const,
          createdBy: 'user-1',
          sortOrder: 0,
          isRecurring: false,
          subtasks: [],
        });
      });

      await waitFor(() => {
        expect(result.current.createTask.isSuccess).toBe(true);
      });

      expect(useToastStore.getState().message).toBe('tasks.taskCreated');
    });
  });

  describe('toggleComplete mutation', () => {
    beforeEach(() => {
      useAuthStore.setState({
        user: mockUser,
        couple: mockCouple,
        isAuthenticated: true,
        isLoading: false,
      });
    });

    it('calls toggleTaskComplete with correct arguments', async () => {
      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });

      await act(async () => {
        result.current.toggleComplete.mutate({ taskId: 'task-1', currentStatus: 'pending' });
      });

      await waitFor(() => {
        expect(mockToggleTaskComplete).toHaveBeenCalledWith(
          'couple-1',
          'task-1',
          'user-1',
          'pending',
        );
      });
    });

    it('optimistically updates task status to completed', async () => {
      // Seed the query cache with a task via subscription — use captured callback pattern
      // so the subscription data arrives once, then no further onData calls interfere with mutations.
      let capturedOnData: ((tasks: Task[]) => void) | null = null;
      mockSubscribeTasks.mockImplementation((_id: string, onData: (t: Task[]) => void) => {
        capturedOnData = onData;
        return jest.fn();
      });
      // Make toggle hang to observe optimistic state
      mockToggleTaskComplete.mockReturnValue(new Promise(() => {}));

      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });

      // Push initial data through the subscription
      await act(async () => {
        capturedOnData!([makeMockTask({ id: 'task-1', status: 'pending' })]);
      });

      await waitFor(() => {
        expect(result.current.tasks).toHaveLength(1);
      });

      act(() => {
        result.current.toggleComplete.mutate({ taskId: 'task-1', currentStatus: 'pending' });
      });

      await waitFor(() => {
        const task = result.current.tasks.find((t) => t.id === 'task-1');
        expect(task?.status).toBe('completed');
        expect(task?.completedBy).toBe('user-1');
        expect(task?.completedAt).toBeInstanceOf(Date);
      });
    });

    it('reverts optimistic toggle on error', async () => {
      let capturedOnData: ((tasks: Task[]) => void) | null = null;
      mockSubscribeTasks.mockImplementation((_id: string, onData: (t: Task[]) => void) => {
        capturedOnData = onData;
        return jest.fn();
      });
      mockToggleTaskComplete.mockRejectedValue(new Error('Network error'));

      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });

      await act(async () => {
        capturedOnData!([makeMockTask({ id: 'task-1', status: 'pending' })]);
      });

      await waitFor(() => {
        expect(result.current.tasks).toHaveLength(1);
      });

      await act(async () => {
        result.current.toggleComplete.mutate({ taskId: 'task-1', currentStatus: 'pending' });
      });

      await waitFor(() => {
        expect(result.current.toggleComplete.isError).toBe(true);
      });

      // Should revert back to pending
      const task = result.current.tasks.find((t) => t.id === 'task-1');
      expect(task?.status).toBe('pending');
    });
  });

  describe('removeTask mutation', () => {
    beforeEach(() => {
      useAuthStore.setState({
        user: mockUser,
        couple: mockCouple,
        isAuthenticated: true,
        isLoading: false,
      });
    });

    it('calls deleteTask with correct arguments', async () => {
      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });

      await act(async () => {
        result.current.removeTask.mutate('task-1');
      });

      await waitFor(() => {
        expect(mockDeleteTask).toHaveBeenCalledWith('couple-1', 'task-1');
      });
    });

    it('optimistically removes task from the list', async () => {
      let capturedOnData: ((tasks: Task[]) => void) | null = null;
      mockSubscribeTasks.mockImplementation((_id: string, onData: (t: Task[]) => void) => {
        capturedOnData = onData;
        return jest.fn();
      });
      // Hang so we can observe optimistic state
      mockDeleteTask.mockReturnValue(new Promise(() => {}));

      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });

      await act(async () => {
        capturedOnData!([
          makeMockTask({ id: 'task-1' }),
          makeMockTask({ id: 'task-2', title: 'Second task' }),
        ]);
      });

      await waitFor(() => {
        expect(result.current.tasks).toHaveLength(2);
      });

      act(() => {
        result.current.removeTask.mutate('task-1');
      });

      await waitFor(() => {
        expect(result.current.tasks).toHaveLength(1);
        expect(result.current.tasks[0].id).toBe('task-2');
      });
    });

    it('reverts optimistic delete on error', async () => {
      let capturedOnData: ((tasks: Task[]) => void) | null = null;
      mockSubscribeTasks.mockImplementation((_id: string, onData: (t: Task[]) => void) => {
        capturedOnData = onData;
        return jest.fn();
      });
      mockDeleteTask.mockRejectedValue(new Error('Delete failed'));

      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });

      await act(async () => {
        capturedOnData!([makeMockTask({ id: 'task-1' })]);
      });

      await waitFor(() => {
        expect(result.current.tasks).toHaveLength(1);
      });

      await act(async () => {
        result.current.removeTask.mutate('task-1');
      });

      await waitFor(() => {
        expect(result.current.removeTask.isError).toBe(true);
      });

      // Should be restored
      expect(result.current.tasks).toHaveLength(1);
      expect(result.current.tasks[0].id).toBe('task-1');
    });

    it('shows success toast on delete', async () => {
      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });

      await act(async () => {
        result.current.removeTask.mutate('task-1');
      });

      await waitFor(() => {
        expect(result.current.removeTask.isSuccess).toBe(true);
      });

      expect(useToastStore.getState().message).toBe('tasks.taskDeleted');
    });
  });

  describe('updateTask mutation', () => {
    beforeEach(() => {
      useAuthStore.setState({
        user: mockUser,
        couple: mockCouple,
        isAuthenticated: true,
        isLoading: false,
      });
    });

    it('calls updateTask service with correct arguments', async () => {
      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });

      await act(async () => {
        result.current.updateTask.mutate({
          taskId: 'task-1',
          updates: { title: 'Updated title' },
        });
      });

      await waitFor(() => {
        expect(mockUpdateTask).toHaveBeenCalledWith('couple-1', 'task-1', {
          title: 'Updated title',
        });
      });
    });

    it('optimistically applies update to cached task', async () => {
      let capturedOnData: ((tasks: Task[]) => void) | null = null;
      mockSubscribeTasks.mockImplementation((_id: string, onData: (t: Task[]) => void) => {
        capturedOnData = onData;
        return jest.fn();
      });
      mockUpdateTask.mockReturnValue(new Promise(() => {}));

      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });

      await act(async () => {
        capturedOnData!([makeMockTask({ id: 'task-1', title: 'Old title' })]);
      });

      await waitFor(() => {
        expect(result.current.tasks).toHaveLength(1);
      });

      act(() => {
        result.current.updateTask.mutate({
          taskId: 'task-1',
          updates: { title: 'New title' },
        });
      });

      await waitFor(() => {
        expect(result.current.tasks[0].title).toBe('New title');
      });
    });
  });

  describe('isMutating flag', () => {
    beforeEach(() => {
      useAuthStore.setState({
        user: mockUser,
        couple: mockCouple,
        isAuthenticated: true,
        isLoading: false,
      });
    });

    it('is true while a mutation is in flight', async () => {
      mockCreateTask.mockReturnValue(new Promise(() => {}));

      const { result } = renderHook(() => useTasks(), { wrapper: createWrapper() });

      expect(result.current.isMutating).toBe(false);

      act(() => {
        result.current.createTask.mutate({
          coupleId: 'couple-1',
          categoryId: 'cat-1',
          title: 'In flight',
          status: 'pending' as const,
          priority: 'none' as const,
          createdBy: 'user-1',
          sortOrder: 0,
          isRecurring: false,
          subtasks: [],
        });
      });

      await waitFor(() => {
        expect(result.current.isMutating).toBe(true);
      });
    });
  });
});
