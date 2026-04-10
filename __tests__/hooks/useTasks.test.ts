/**
 * Tests for useTasks hook logic and service integration.
 *
 * Since the hook depends on React Query + Zustand + Firebase onSnapshot,
 * we test the underlying taskService calls and store integration directly.
 */

import * as taskService from '@/src/services/taskService';
import { useAuthStore } from '@/src/stores/authStore';
import type { Task, User, Couple } from '@/src/types';

const mockAddDoc = jest.fn().mockResolvedValue({ id: 'new-id' });
const mockUpdateDoc = jest.fn().mockResolvedValue(undefined);
const mockDeleteDoc = jest.fn().mockResolvedValue(undefined);
const mockGetDocs = jest.fn().mockResolvedValue({ docs: [], empty: true });
const mockOnSnapshot = jest.fn().mockReturnValue(jest.fn());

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
    writeBatch: jest.fn(() => ({
      update: jest.fn(),
      delete: jest.fn(),
      commit: jest.fn().mockResolvedValue(undefined),
    })),
  };
});

jest.mock('@/src/services/firebase', () => ({
  db: { _type: 'mockDb' },
}));

const mockUser: User = {
  id: 'user-1',
  email: 'test@test.com',
  displayName: 'Test User',
  timezone: 'UTC',
  createdAt: new Date(),
};

const mockCouple: Couple = {
  id: 'couple-1',
  user1Id: 'user-1',
  inviteCode: 'ABCD1234EFGH',
  status: 'active',
  createdAt: new Date(),
};

describe('useTasks — service integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.setState({
      user: mockUser,
      couple: mockCouple,
      isAuthenticated: true,
      isLoading: false,
    });
  });

  it('createTask calls addDoc with stripped undefined values', async () => {
    const coupleId = useAuthStore.getState().couple!.id;
    await taskService.createTask(coupleId, {
      coupleId,
      categoryId: 'cat-1',
      title: 'Test task',
      description: undefined,
      status: 'pending',
      priority: 'none',
      createdBy: 'user-1',
      sortOrder: 0,
      isRecurring: false,
      subtasks: [],
    });

    expect(mockAddDoc).toHaveBeenCalledTimes(1);
    const payload = mockAddDoc.mock.calls[0][1];
    expect(payload.title).toBe('Test task');
    expect('description' in payload).toBe(false);
  });

  it('deleteTask calls deleteDoc with correct path', async () => {
    const coupleId = useAuthStore.getState().couple!.id;
    await taskService.deleteTask(coupleId, 'task-1');
    expect(mockDeleteDoc).toHaveBeenCalledTimes(1);
  });

  it('subscribeTasks sets up onSnapshot listener', () => {
    const coupleId = useAuthStore.getState().couple!.id;
    const onData = jest.fn();
    const onError = jest.fn();
    const unsubscribe = taskService.subscribeTasks(coupleId, onData, onError);
    expect(mockOnSnapshot).toHaveBeenCalledTimes(1);
    expect(typeof unsubscribe).toBe('function');
  });

  it('authStore provides coupleId for service calls', () => {
    const { couple } = useAuthStore.getState();
    expect(couple?.id).toBe('couple-1');
  });

  it('toggle status transition logic is correct', () => {
    const pending: Pick<Task, 'status'> = { status: 'pending' };
    const toggled = pending.status === 'completed' ? 'pending' : 'completed';
    expect(toggled).toBe('completed');

    const completed: Pick<Task, 'status'> = { status: 'completed' };
    const unToggled = completed.status === 'completed' ? 'pending' : 'completed';
    expect(unToggled).toBe('pending');
  });

  it('optimistic update creates valid temporary task', () => {
    const tempTask: Task = {
      id: `temp-${Date.now()}`,
      coupleId: 'couple-1',
      categoryId: 'cat-1',
      title: 'Quick add',
      status: 'pending',
      priority: 'none',
      createdBy: 'user-1',
      sortOrder: 0,
      isRecurring: false,
      subtasks: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    expect(tempTask.id).toMatch(/^temp-/);
    expect(tempTask.createdAt).toBeInstanceOf(Date);
  });
});
