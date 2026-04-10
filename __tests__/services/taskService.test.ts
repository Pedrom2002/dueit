/**
 * Tests for taskService: CRUD operations, batch operations, sort order updates,
 * toggleTaskComplete, pagination, subscriptions, and input validation.
 */

import {
  createTask,
  updateTask,
  deleteTask,
  fetchTasks,
  fetchAllTasks,
  subscribeTasks,
  batchUpdateSortOrder,
  batchDeleteByTitle,
  toggleTaskComplete,
} from '@/src/services/taskService';

const mockAddDoc = jest.fn().mockResolvedValue({ id: 'new-id' });
const mockUpdateDoc = jest.fn().mockResolvedValue(undefined);
const mockDeleteDoc = jest.fn().mockResolvedValue(undefined);
const mockGetDocs = jest.fn().mockResolvedValue({ docs: [], empty: true });
const mockOnSnapshot = jest.fn().mockReturnValue(jest.fn());
const mockBatchUpdate = jest.fn();
const mockBatchDelete = jest.fn();
const mockBatchCommit = jest.fn().mockResolvedValue(undefined);
const mockWriteBatch = jest.fn(() => ({
  update: mockBatchUpdate,
  delete: mockBatchDelete,
  commit: mockBatchCommit,
}));
const mockDeleteField = jest.fn().mockReturnValue({ _type: 'deleteField' });

jest.mock('firebase/firestore', () => {
  class Timestamp {
    date: Date;
    constructor(d: Date) {
      this.date = d;
    }
    static fromDate(d: Date) {
      return new Timestamp(d);
    }
  }
  return {
    collection: jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') })),
    doc: jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') })),
    addDoc: (...args: any[]) => mockAddDoc(...args),
    updateDoc: (...args: any[]) => mockUpdateDoc(...args),
    deleteDoc: (...args: any[]) => mockDeleteDoc(...args),
    getDocs: (...args: any[]) => mockGetDocs(...args),
    query: jest.fn((...args: unknown[]) => args),
    where: jest.fn((...args: unknown[]) => args),
    orderBy: jest.fn(),
    limit: jest.fn(),
    startAfter: jest.fn(),
    onSnapshot: (...args: any[]) => mockOnSnapshot(...args),
    serverTimestamp: () => ({ _type: 'serverTimestamp' }),
    Timestamp,
    writeBatch: () => mockWriteBatch(),
    deleteField: () => mockDeleteField(),
  };
});

jest.mock('@/src/services/firebase', () => ({
  db: { _type: 'mockDb' },
}));

describe('taskService', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('createTask', () => {
    const validTask = {
      coupleId: 'couple-1',
      categoryId: 'cat-1',
      title: 'Test Task',
      status: 'pending' as const,
      priority: 'none' as const,
      createdBy: 'user-1',
      sortOrder: 0,
      isRecurring: false,
      subtasks: [],
    };

    it('creates a task and returns the new ID', async () => {
      const id = await createTask('couple-1', validTask);
      expect(id).toBe('new-id');
      expect(mockAddDoc).toHaveBeenCalledTimes(1);
    });

    it('converts dueDate to Timestamp', async () => {
      const dueDate = new Date('2025-06-15');
      await createTask('couple-1', { ...validTask, dueDate });

      const payload = mockAddDoc.mock.calls[0][1];
      expect(payload.dueDate).toEqual(expect.objectContaining({ date: dueDate }));
    });

    it('converts completedAt to Timestamp', async () => {
      const completedAt = new Date('2025-06-10');
      await createTask('couple-1', { ...validTask, completedAt });

      const payload = mockAddDoc.mock.calls[0][1];
      expect(payload.completedAt).toEqual(expect.objectContaining({ date: completedAt }));
    });

    it('sets dueDate to null when not provided', async () => {
      await createTask('couple-1', validTask);
      const payload = mockAddDoc.mock.calls[0][1];
      expect(payload.dueDate).toBeNull();
      expect(payload.completedAt).toBeNull();
    });

    it('strips undefined values from task payload', async () => {
      await createTask('couple-1', {
        ...validTask,
        description: undefined,
        subcategoryId: undefined,
      });

      const payload = mockAddDoc.mock.calls[0][1];
      expect('description' in payload).toBe(false);
      expect('subcategoryId' in payload).toBe(false);
      expect(payload.title).toBe('Test Task');
    });

    it('includes createdAt and updatedAt as server timestamps', async () => {
      await createTask('couple-1', validTask);
      const payload = mockAddDoc.mock.calls[0][1];
      expect(payload.createdAt).toEqual({ _type: 'serverTimestamp' });
      expect(payload.updatedAt).toEqual({ _type: 'serverTimestamp' });
    });

    it('throws when coupleId is empty', async () => {
      await expect(createTask('', validTask)).rejects.toThrow('coupleId and title are required');
    });

    it('throws when title is empty', async () => {
      await expect(createTask('couple-1', { ...validTask, title: '' })).rejects.toThrow(
        'coupleId and title are required',
      );
    });

    it('throws when title is only whitespace', async () => {
      await expect(createTask('couple-1', { ...validTask, title: '   ' })).rejects.toThrow(
        'coupleId and title are required',
      );
    });

    it('throws when title exceeds 200 characters', async () => {
      const longTitle = 'x'.repeat(201);
      await expect(createTask('couple-1', { ...validTask, title: longTitle })).rejects.toThrow(
        'Title must not exceed 200 characters',
      );
    });

    it('accepts title of exactly 200 characters', async () => {
      const title200 = 'x'.repeat(200);
      await createTask('couple-1', { ...validTask, title: title200 });
      expect(mockAddDoc).toHaveBeenCalledTimes(1);
    });
  });

  describe('updateTask', () => {
    it('updates a task with the provided fields', async () => {
      await updateTask('couple-1', 'task-1', { title: 'Updated' });

      expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.title).toBe('Updated');
      expect(payload.updatedAt).toEqual({ _type: 'serverTimestamp' });
    });

    it('strips id from the update payload', async () => {
      await updateTask('couple-1', 'task-1', { id: 'task-1', title: 'No ID' } as any);

      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.id).toBeUndefined();
    });

    it('converts dueDate to Timestamp when provided', async () => {
      const dueDate = new Date('2025-07-01');
      await updateTask('couple-1', 'task-1', { dueDate });

      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.dueDate).toEqual(expect.objectContaining({ date: dueDate }));
    });

    it('converts completedAt to Timestamp when provided', async () => {
      const completedAt = new Date('2025-07-01');
      await updateTask('couple-1', 'task-1', { completedAt });

      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.completedAt).toEqual(expect.objectContaining({ date: completedAt }));
    });
  });

  describe('deleteTask', () => {
    it('deletes a task document', async () => {
      await deleteTask('couple-1', 'task-1');
      expect(mockDeleteDoc).toHaveBeenCalledTimes(1);
    });
  });

  describe('fetchTasks', () => {
    it('returns tasks with pagination metadata', async () => {
      const mockDate = { toDate: () => new Date('2025-01-01') };
      mockGetDocs.mockResolvedValue({
        docs: [
          {
            id: 'task-1',
            data: () => ({
              coupleId: 'couple-1',
              title: 'First Task',
              status: 'pending',
              priority: 'none',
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

      const result = await fetchTasks('couple-1');
      expect(result.tasks).toHaveLength(1);
      expect(result.tasks[0].title).toBe('First Task');
      expect(result.hasMore).toBe(false);
      expect(result.lastDoc).toBeDefined();
    });

    it('returns hasMore=true when page is full (50 docs)', async () => {
      const mockDate = { toDate: () => new Date() };
      const docs = Array.from({ length: 50 }, (_, i) => ({
        id: `task-${i}`,
        data: () => ({
          title: `Task ${i}`,
          status: 'pending',
          createdAt: mockDate,
          updatedAt: mockDate,
          subtasks: [],
        }),
      }));
      mockGetDocs.mockResolvedValue({ docs });

      const result = await fetchTasks('couple-1');
      expect(result.hasMore).toBe(true);
      expect(result.tasks).toHaveLength(50);
    });

    it('returns empty result when no tasks exist', async () => {
      mockGetDocs.mockResolvedValue({ docs: [] });

      const result = await fetchTasks('couple-1');
      expect(result.tasks).toEqual([]);
      expect(result.lastDoc).toBeNull();
      expect(result.hasMore).toBe(false);
    });

    it('handles missing fields with safe defaults', async () => {
      mockGetDocs.mockResolvedValue({
        docs: [{ id: 'sparse', data: () => ({}) }],
      });

      const result = await fetchTasks('couple-1');
      const task = result.tasks[0];
      expect(task.title).toBe('');
      expect(task.status).toBe('pending');
      expect(task.priority).toBe('none');
      expect(task.createdBy).toBe('');
      expect(task.sortOrder).toBe(0);
      expect(task.isRecurring).toBe(false);
      expect(task.subtasks).toEqual([]);
      expect(task.coupleId).toBe('');
      expect(task.categoryId).toBe('');
    });
  });

  describe('fetchAllTasks', () => {
    it('returns all tasks without pagination', async () => {
      const mockDate = { toDate: () => new Date() };
      mockGetDocs.mockResolvedValue({
        docs: [
          {
            id: 't-1',
            data: () => ({ title: 'A', createdAt: mockDate, updatedAt: mockDate, subtasks: [] }),
          },
          {
            id: 't-2',
            data: () => ({ title: 'B', createdAt: mockDate, updatedAt: mockDate, subtasks: [] }),
          },
        ],
      });

      const tasks = await fetchAllTasks('couple-1');
      expect(tasks).toHaveLength(2);
      expect(tasks[0].title).toBe('A');
      expect(tasks[1].title).toBe('B');
    });
  });

  describe('subscribeTasks', () => {
    it('returns an unsubscribe function', () => {
      const unsub = jest.fn();
      mockOnSnapshot.mockReturnValue(unsub);

      const result = subscribeTasks('couple-1', jest.fn(), jest.fn());
      expect(result).toBe(unsub);
    });

    it('maps snapshot docs to Task objects in onData callback', () => {
      mockOnSnapshot.mockImplementation((_q: unknown, onData: (snap: unknown) => void) => {
        const mockDate = { toDate: () => new Date('2025-02-01') };
        onData({
          docs: [
            {
              id: 'rt-1',
              data: () => ({
                title: 'Realtime',
                status: 'pending',
                createdAt: mockDate,
                updatedAt: mockDate,
                subtasks: [],
              }),
            },
          ],
        });
        return jest.fn();
      });

      const onData = jest.fn();
      subscribeTasks('couple-1', onData, jest.fn());

      expect(onData).toHaveBeenCalledWith([
        expect.objectContaining({ id: 'rt-1', title: 'Realtime' }),
      ]);
    });

    it('passes onError callback to onSnapshot', () => {
      const onError = jest.fn();
      subscribeTasks('couple-1', jest.fn(), onError);

      expect(mockOnSnapshot).toHaveBeenCalledWith(expect.anything(), expect.any(Function), onError);
    });
  });

  describe('batchUpdateSortOrder', () => {
    it('updates sort order for multiple tasks in a single batch', async () => {
      const updates = [
        { taskId: 'task-1', sortOrder: 0 },
        { taskId: 'task-2', sortOrder: 1 },
        { taskId: 'task-3', sortOrder: 2 },
      ];

      await batchUpdateSortOrder('couple-1', updates);

      expect(mockWriteBatch).toHaveBeenCalledTimes(1);
      expect(mockBatchUpdate).toHaveBeenCalledTimes(3);
      expect(mockBatchCommit).toHaveBeenCalledTimes(1);

      // Verify sortOrder and updatedAt in each update call
      for (let i = 0; i < 3; i++) {
        const payload = mockBatchUpdate.mock.calls[i][1];
        expect(payload.sortOrder).toBe(i);
        expect(payload.updatedAt).toEqual({ _type: 'serverTimestamp' });
      }
    });

    it('handles empty updates array', async () => {
      await batchUpdateSortOrder('couple-1', []);
      expect(mockWriteBatch).not.toHaveBeenCalled();
    });

    it('splits into chunks of 450 for large batches', async () => {
      const updates = Array.from({ length: 500 }, (_, i) => ({
        taskId: `task-${i}`,
        sortOrder: i,
      }));

      await batchUpdateSortOrder('couple-1', updates);

      // Should create 2 batches: 450 + 50
      expect(mockWriteBatch).toHaveBeenCalledTimes(2);
      expect(mockBatchCommit).toHaveBeenCalledTimes(2);
      expect(mockBatchUpdate).toHaveBeenCalledTimes(500);
    });

    it('creates exactly one batch for 450 items', async () => {
      const updates = Array.from({ length: 450 }, (_, i) => ({
        taskId: `task-${i}`,
        sortOrder: i,
      }));

      await batchUpdateSortOrder('couple-1', updates);

      expect(mockWriteBatch).toHaveBeenCalledTimes(1);
      expect(mockBatchCommit).toHaveBeenCalledTimes(1);
    });
  });

  describe('batchDeleteByTitle', () => {
    it('returns 0 for empty coupleId', async () => {
      expect(await batchDeleteByTitle('', 'task')).toBe(0);
      expect(mockGetDocs).not.toHaveBeenCalled();
    });

    it('returns 0 for empty title', async () => {
      expect(await batchDeleteByTitle('couple-1', '')).toBe(0);
      expect(mockGetDocs).not.toHaveBeenCalled();
    });

    it('returns 0 for title exceeding 200 chars', async () => {
      const longTitle = 'x'.repeat(201);
      expect(await batchDeleteByTitle('couple-1', longTitle)).toBe(0);
      expect(mockGetDocs).not.toHaveBeenCalled();
    });

    it('returns 0 when no matching tasks', async () => {
      mockGetDocs.mockResolvedValue({ docs: [], empty: true });
      expect(await batchDeleteByTitle('couple-1', 'No match')).toBe(0);
    });

    it('deletes matching tasks and returns count', async () => {
      const mockRef1 = { path: 'task-1' };
      const mockRef2 = { path: 'task-2' };
      mockGetDocs.mockResolvedValue({
        docs: [{ ref: mockRef1 }, { ref: mockRef2 }],
        empty: false,
      });

      const count = await batchDeleteByTitle('couple-1', 'Duplicate Task');

      expect(count).toBe(2);
      expect(mockBatchDelete).toHaveBeenCalledTimes(2);
      expect(mockBatchDelete).toHaveBeenCalledWith(mockRef1);
      expect(mockBatchDelete).toHaveBeenCalledWith(mockRef2);
      expect(mockBatchCommit).toHaveBeenCalledTimes(1);
    });

    it('chunks deletes for large result sets', async () => {
      const docs = Array.from({ length: 500 }, (_, i) => ({
        ref: { path: `task-${i}` },
      }));
      mockGetDocs.mockResolvedValue({ docs, empty: false });

      const count = await batchDeleteByTitle('couple-1', 'Mass Delete');

      expect(count).toBe(500);
      // 450 + 50 = 2 batches
      expect(mockWriteBatch).toHaveBeenCalledTimes(2);
      expect(mockBatchCommit).toHaveBeenCalledTimes(2);
    });
  });

  describe('toggleTaskComplete', () => {
    it('marks a pending task as completed', async () => {
      await toggleTaskComplete('couple-1', 'task-1', 'user-1', 'pending');

      expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.status).toBe('completed');
      expect(payload.completedBy).toBe('user-1');
      expect(payload.completedAt).toBeDefined();
      expect(payload.completedAt.date).toBeInstanceOf(Date);
    });

    it('marks an in_progress task as completed', async () => {
      await toggleTaskComplete('couple-1', 'task-1', 'user-1', 'in_progress');

      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.status).toBe('completed');
      expect(payload.completedBy).toBe('user-1');
    });

    it('marks a completed task as pending and clears completedBy/completedAt', async () => {
      await toggleTaskComplete('couple-1', 'task-1', 'user-1', 'completed');

      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.status).toBe('pending');
      expect(payload.completedBy).toEqual({ _type: 'deleteField' });
      expect(payload.completedAt).toEqual({ _type: 'deleteField' });
    });
  });
});
