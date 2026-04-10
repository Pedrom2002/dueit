/**
 * Tests for taskService business logic with mocked Firestore.
 * Verifies CRUD operations call Firestore correctly.
 */

// Mock firebase/firestore
const mockAddDoc = jest.fn().mockResolvedValue({ id: 'new-task-id' });
const mockUpdateDoc = jest.fn().mockResolvedValue(undefined);
const mockDeleteDoc = jest.fn().mockResolvedValue(undefined);
const mockGetDocs = jest.fn();
const mockOnSnapshot = jest.fn().mockReturnValue(jest.fn());
const mockServerTimestamp = jest.fn().mockReturnValue({ _type: 'serverTimestamp' });
const mockTimestampFromDate = jest.fn((date: Date) => ({ _type: 'timestamp', date }));

jest.mock('firebase/firestore', () => {
  class Timestamp {
    _type = 'timestamp';
    date: Date;
    constructor(d: Date) {
      this.date = d;
    }
    static fromDate(d: Date) {
      mockTimestampFromDate(d);
      return new Timestamp(d);
    }
  }
  return {
    collection: jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') })),
    doc: jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') })),
    addDoc: (...args: unknown[]) => mockAddDoc(...args),
    updateDoc: (...args: unknown[]) => mockUpdateDoc(...args),
    deleteDoc: (...args: unknown[]) => mockDeleteDoc(...args),
    getDocs: (...args: unknown[]) => mockGetDocs(...args),
    query: jest.fn((...args: unknown[]) => args),
    orderBy: jest.fn((field: string, dir: string) => ({ field, dir })),
    limit: jest.fn((n: number) => ({ _limit: n })),
    startAfter: jest.fn((cursor: unknown) => ({ _startAfter: cursor })),
    onSnapshot: (...args: unknown[]) => mockOnSnapshot(...args),
    serverTimestamp: () => mockServerTimestamp(),
    deleteField: jest.fn(() => ({ _type: 'deleteField' })),
    Timestamp,
  };
});

jest.mock('@/src/services/firebase', () => ({
  db: { _type: 'mockDb' },
}));

// eslint-disable-next-line import/first -- must import after jest.mock
import * as taskService from '@/src/services/taskService';

describe('taskService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createTask', () => {
    it('calls addDoc with correct data', async () => {
      const task = {
        coupleId: 'couple-1',
        categoryId: 'cat-1',
        title: 'Test task',
        status: 'pending' as const,
        priority: 'medium' as const,
        createdBy: 'user-1',
        sortOrder: 0,
        isRecurring: false,
        subtasks: [],
      };

      const id = await taskService.createTask('couple-1', task);

      expect(id).toBe('new-task-id');
      expect(mockAddDoc).toHaveBeenCalledTimes(1);
      const payload = mockAddDoc.mock.calls[0][1];
      expect(payload.title).toBe('Test task');
      expect(payload.status).toBe('pending');
      expect(payload.priority).toBe('medium');
      expect(payload.createdAt).toEqual({ _type: 'serverTimestamp' });
      expect(payload.updatedAt).toEqual({ _type: 'serverTimestamp' });
    });

    it('converts dueDate to Timestamp', async () => {
      const dueDate = new Date(2025, 5, 15);
      const task = {
        coupleId: 'couple-1',
        categoryId: 'cat-1',
        title: 'With date',
        status: 'pending' as const,
        priority: 'none' as const,
        createdBy: 'user-1',
        dueDate,
        sortOrder: 0,
        isRecurring: false,
        subtasks: [],
      };

      await taskService.createTask('couple-1', task);

      const payload = mockAddDoc.mock.calls[0][1];
      expect(mockTimestampFromDate).toHaveBeenCalledWith(dueDate);
      expect(payload.dueDate).toEqual({ _type: 'timestamp', date: dueDate });
    });
  });

  describe('deleteTask', () => {
    it('calls deleteDoc with correct path', async () => {
      await taskService.deleteTask('couple-1', 'task-123');
      expect(mockDeleteDoc).toHaveBeenCalledTimes(1);
    });
  });

  describe('toggleTaskComplete', () => {
    it('completes a pending task', async () => {
      await taskService.toggleTaskComplete('couple-1', 'task-1', 'user-1', 'pending');

      expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.status).toBe('completed');
      expect(payload.completedBy).toBe('user-1');
    });

    it('reopens a completed task', async () => {
      await taskService.toggleTaskComplete('couple-1', 'task-1', 'user-1', 'completed');

      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.status).toBe('pending');
      // completedBy should be a deleteField sentinel (removes field from Firestore)
      expect(payload.completedBy).toEqual({ _type: 'deleteField' });
    });
  });

  describe('fetchTasks', () => {
    it('maps Firestore documents to Task objects', async () => {
      const mockDate = { toDate: () => new Date('2025-06-01') };
      mockGetDocs.mockResolvedValue({
        docs: [
          {
            id: 'task-1',
            data: () => ({
              coupleId: 'couple-1',
              categoryId: 'cat-1',
              title: 'Fetched task',
              status: 'pending',
              priority: 'high',
              createdBy: 'user-1',
              sortOrder: 0,
              isRecurring: false,
              subtasks: [],
              createdAt: mockDate,
              updatedAt: mockDate,
            }),
          },
        ],
      });

      const result = await taskService.fetchTasks('couple-1');

      expect(result.tasks).toHaveLength(1);
      expect(result.tasks[0].id).toBe('task-1');
      expect(result.tasks[0].title).toBe('Fetched task');
      expect(result.tasks[0].priority).toBe('high');
      expect(result.tasks[0].createdAt).toEqual(new Date('2025-06-01'));
      expect(result.hasMore).toBe(false);
    });

    it('handles missing fields with defaults', async () => {
      mockGetDocs.mockResolvedValue({
        docs: [
          {
            id: 'task-sparse',
            data: () => ({ title: 'Sparse' }),
          },
        ],
      });

      const result = await taskService.fetchTasks('couple-1');

      expect(result.tasks[0].coupleId).toBe('');
      expect(result.tasks[0].status).toBe('pending');
      expect(result.tasks[0].priority).toBe('none');
      expect(result.tasks[0].subtasks).toEqual([]);
      expect(result.tasks[0].isRecurring).toBe(false);
    });
  });

  describe('subscribeTasks', () => {
    it('returns an unsubscribe function', () => {
      const unsub = jest.fn();
      mockOnSnapshot.mockReturnValue(unsub);

      const result = taskService.subscribeTasks('couple-1', jest.fn(), jest.fn());
      expect(result).toBe(unsub);
    });
  });
});
