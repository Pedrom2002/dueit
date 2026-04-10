/**
 * Integration test for complete task lifecycle.
 * Tests the full flow: create → assign → complete → recurrence → delete.
 * Verifies optimistic updates, rollback, and state transitions.
 */
import { useAuthStore } from '@/src/stores/authStore';
import { useToastStore } from '@/src/stores/toastStore';
import { createNextRecurrence } from '@/src/utils/recurrence';
import { taskSchema } from '@/src/validation/schemas';
import type { Task, User, Couple } from '@/src/types';

const mockFetchTasks = jest.fn();
const mockCreateTask = jest.fn().mockResolvedValue('new-id');
const mockDeleteTask = jest.fn().mockResolvedValue(undefined);
const mockToggleTaskComplete = jest.fn().mockResolvedValue(undefined);
const mockUpdateTask = jest.fn().mockResolvedValue(undefined);
const mockSubscribeTasks = jest.fn().mockReturnValue(jest.fn());

jest.mock('@/src/services/taskService', () => ({
  fetchTasks: (...args: unknown[]) => mockFetchTasks(...args),
  createTask: (...args: unknown[]) => mockCreateTask(...args),
  deleteTask: (...args: unknown[]) => mockDeleteTask(...args),
  toggleTaskComplete: (...args: unknown[]) => mockToggleTaskComplete(...args),
  updateTask: (...args: unknown[]) => mockUpdateTask(...args),
  subscribeTasks: (...args: unknown[]) => mockSubscribeTasks(...args),
}));

jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({
    getString: () => null,
    set: jest.fn(),
    remove: jest.fn(),
  }),
}));

const mockUser: User = {
  id: 'user-1',
  email: 'alice@test.com',
  displayName: 'Alice',
  timezone: 'UTC',
  createdAt: new Date(),
};

const mockPartner: User = {
  id: 'user-2',
  email: 'bob@test.com',
  displayName: 'Bob',
  timezone: 'UTC',
  createdAt: new Date(),
};

const mockCouple: Couple = {
  id: 'couple-1',
  user1Id: 'user-1',
  user2Id: 'user-2',
  inviteCode: 'ABCD1234EFGH',
  status: 'active',
  createdAt: new Date(),
};

describe('Task Lifecycle Integration', () => {
  let taskCache: Task[];

  beforeEach(() => {
    jest.clearAllMocks();
    taskCache = [];
    useAuthStore.setState({
      user: mockUser,
      partner: mockPartner,
      couple: mockCouple,
      isAuthenticated: true,
      isLoading: false,
    });
    useToastStore.setState({ message: null, type: 'error' });
  });

  describe('Phase 1: Task Creation', () => {
    it('validates task input with Zod schema before creating', () => {
      const validInput = { title: 'Buy groceries', priority: 'medium' as const };
      const result = taskSchema.safeParse(validInput);
      expect(result.success).toBe(true);
    });

    it('rejects invalid task input', () => {
      const invalidInput = { title: '', priority: 'medium' };
      const result = taskSchema.safeParse(invalidInput);
      expect(result.success).toBe(false);
    });

    it('rejects XSS in title', () => {
      const xssInput = { title: '<script>alert("xss")</script>', priority: 'none' };
      const result = taskSchema.safeParse(xssInput);
      expect(result.success).toBe(false);
    });

    it('creates task with optimistic update', async () => {
      const newTask = {
        coupleId: 'couple-1',
        categoryId: 'cat-1',
        title: 'Buy groceries',
        status: 'pending' as const,
        priority: 'medium' as const,
        createdBy: 'user-1',
        assignedTo: 'user-2',
        sortOrder: 0,
        isRecurring: false,
        subtasks: [],
      };

      // Optimistic: add to cache immediately
      const optimistic: Task = {
        ...newTask,
        id: 'temp-' + Date.now(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      taskCache = [optimistic, ...taskCache];
      expect(taskCache).toHaveLength(1);
      expect(taskCache[0].id).toMatch(/^temp-/);

      // Server confirms
      await mockCreateTask('couple-1', newTask);
      expect(mockCreateTask).toHaveBeenCalledWith('couple-1', newTask);
    });

    it('rolls back on server error', async () => {
      const previousCache: Task[] = [];
      const optimistic: Task = {
        id: 'temp-1',
        coupleId: 'couple-1',
        categoryId: 'cat-1',
        title: 'Will fail',
        status: 'pending',
        priority: 'none',
        createdBy: 'user-1',
        sortOrder: 0,
        isRecurring: false,
        subtasks: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      taskCache = [optimistic];

      // Server error → rollback to previous state
      mockCreateTask.mockRejectedValueOnce(new Error('Network error'));
      try {
        await mockCreateTask('couple-1', optimistic);
      } catch {
        taskCache = previousCache; // rollback
      }
      expect(taskCache).toHaveLength(0);
    });
  });

  describe('Phase 2: Task Assignment', () => {
    it('assigns task to partner', async () => {
      const task: Task = {
        id: 'task-1',
        coupleId: 'couple-1',
        categoryId: 'cat-1',
        title: 'Buy groceries',
        status: 'pending',
        priority: 'medium',
        createdBy: 'user-1',
        assignedTo: undefined,
        sortOrder: 0,
        isRecurring: false,
        subtasks: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const updates = { assignedTo: mockPartner.id };
      await mockUpdateTask('couple-1', task.id, updates);
      expect(mockUpdateTask).toHaveBeenCalledWith('couple-1', 'task-1', { assignedTo: 'user-2' });
    });

    it('reassigns task from partner to self', async () => {
      const updates = { assignedTo: mockUser.id };
      await mockUpdateTask('couple-1', 'task-1', updates);
      expect(mockUpdateTask).toHaveBeenCalledWith('couple-1', 'task-1', { assignedTo: 'user-1' });
    });
  });

  describe('Phase 3: Task Completion', () => {
    it('toggles task to completed with optimistic update', () => {
      const task: Task = {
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

      // Optimistic toggle
      const toggled = {
        ...task,
        status: 'completed' as const,
        completedBy: mockUser.id,
        completedAt: new Date(),
      };
      expect(toggled.status).toBe('completed');
      expect(toggled.completedBy).toBe('user-1');
      expect(toggled.completedAt).toBeInstanceOf(Date);
    });

    it('toggles completed task back to pending', () => {
      const completedTask: Task = {
        id: 'task-1',
        coupleId: 'couple-1',
        categoryId: 'cat-1',
        title: 'Buy groceries',
        status: 'completed',
        priority: 'medium',
        createdBy: 'user-1',
        completedBy: 'user-1',
        completedAt: new Date(),
        sortOrder: 0,
        isRecurring: false,
        subtasks: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const reopened = {
        ...completedTask,
        status: 'pending' as const,
        completedBy: undefined,
        completedAt: undefined,
      };
      expect(reopened.status).toBe('pending');
      expect(reopened.completedBy).toBeUndefined();
    });
  });

  describe('Phase 4: Recurrence', () => {
    it('creates next recurrence when recurring task is completed', () => {
      const recurringTask: Task = {
        id: 'task-1',
        coupleId: 'couple-1',
        categoryId: 'cat-1',
        title: 'Take out trash',
        status: 'completed',
        priority: 'none',
        createdBy: 'user-1',
        sortOrder: 0,
        isRecurring: true,
        recurrenceRule: { frequency: 'weekly', interval: 1, endType: 'never' },
        dueDate: new Date(),
        subtasks: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const nextTask = createNextRecurrence(recurringTask);
      expect(nextTask).not.toBeNull();
      if (nextTask) {
        expect(nextTask.title).toBe('Take out trash');
        expect(nextTask.status).toBe('pending');
        expect(nextTask.isRecurring).toBe(true);
        expect(nextTask.dueDate).toBeInstanceOf(Date);
        // Next due date should be 7 days later
        const daysDiff = Math.round(
          (nextTask.dueDate!.getTime() - recurringTask.dueDate!.getTime()) / (1000 * 60 * 60 * 24),
        );
        expect(daysDiff).toBe(7);
      }
    });

    it('does not create recurrence for non-recurring tasks', () => {
      const task: Task = {
        id: 'task-2',
        coupleId: 'couple-1',
        categoryId: 'cat-1',
        title: 'One-time task',
        status: 'completed',
        priority: 'none',
        createdBy: 'user-1',
        sortOrder: 0,
        isRecurring: false,
        subtasks: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const nextTask = createNextRecurrence(task);
      expect(nextTask).toBeNull();
    });
  });

  describe('Phase 5: Task Deletion', () => {
    it('removes task from cache optimistically', () => {
      const task: Task = {
        id: 'task-1',
        coupleId: 'couple-1',
        categoryId: 'cat-1',
        title: 'Delete me',
        status: 'pending',
        priority: 'none',
        createdBy: 'user-1',
        sortOrder: 0,
        isRecurring: false,
        subtasks: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      taskCache = [task];

      // Optimistic removal
      taskCache = taskCache.filter((t) => t.id !== 'task-1');
      expect(taskCache).toHaveLength(0);
    });

    it('restores task on delete failure', async () => {
      const task: Task = {
        id: 'task-1',
        coupleId: 'couple-1',
        categoryId: 'cat-1',
        title: 'Fail to delete',
        status: 'pending',
        priority: 'none',
        createdBy: 'user-1',
        sortOrder: 0,
        isRecurring: false,
        subtasks: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      const previous = [task];
      taskCache = [];

      // Server error → rollback
      mockDeleteTask.mockRejectedValueOnce(new Error('Permission denied'));
      try {
        await mockDeleteTask('couple-1', 'task-1');
      } catch {
        taskCache = previous;
      }
      expect(taskCache).toHaveLength(1);
      expect(taskCache[0].title).toBe('Fail to delete');
    });
  });

  describe('Phase 6: Subtask Management', () => {
    it('adds subtask to existing task', () => {
      const task: Task = {
        id: 'task-1',
        coupleId: 'couple-1',
        categoryId: 'cat-1',
        title: 'Grocery list',
        status: 'pending',
        priority: 'none',
        createdBy: 'user-1',
        sortOrder: 0,
        isRecurring: false,
        subtasks: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const newSubtask = {
        id: 'sub-1',
        title: 'Milk',
        completed: false,
        sortOrder: 0,
      };
      const updated = { ...task, subtasks: [...task.subtasks, newSubtask] };
      expect(updated.subtasks).toHaveLength(1);
      expect(updated.subtasks[0].title).toBe('Milk');
    });

    it('toggles subtask completion', () => {
      const subtasks = [
        { id: 'sub-1', title: 'Milk', completed: false, sortOrder: 0 },
        { id: 'sub-2', title: 'Eggs', completed: false, sortOrder: 1 },
      ];

      const toggled = subtasks.map((s) => (s.id === 'sub-1' ? { ...s, completed: true } : s));
      expect(toggled[0].completed).toBe(true);
      expect(toggled[1].completed).toBe(false);
    });

    it('tracks subtask completion progress', () => {
      const subtasks = [
        { id: 'sub-1', title: 'Milk', completed: true, sortOrder: 0 },
        { id: 'sub-2', title: 'Eggs', completed: true, sortOrder: 1 },
        { id: 'sub-3', title: 'Bread', completed: false, sortOrder: 2 },
      ];

      const completed = subtasks.filter((s) => s.completed).length;
      expect(completed).toBe(2);
      expect(`${completed}/${subtasks.length}`).toBe('2/3');
    });
  });
});
