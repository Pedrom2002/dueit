/**
 * Comprehensive tests for useOfflineSync hook.
 * Covers: queue processing on reconnect, all collection types,
 * stale mutation purging, mutex pattern, consecutive failure bail-out,
 * and edge cases (missing taskId, empty queue, offline state).
 */

import { renderHook, act } from '@testing-library/react-native';
import { useOfflineSync } from '@/src/hooks/useOfflineSync';
import type { PendingMutation } from '@/src/utils/offlineMutationQueue';

const mockGetQueue = jest.fn().mockReturnValue([]);
const mockRemoveMutation = jest.fn();
const mockTryAcquireProcessing = jest.fn().mockReturnValue(true);
const mockSetProcessing = jest.fn();

const mockCreateTask = jest.fn().mockResolvedValue(undefined);
const mockUpdateTask = jest.fn().mockResolvedValue(undefined);
const mockDeleteTask = jest.fn().mockResolvedValue(undefined);
const mockToggleTaskComplete = jest.fn().mockResolvedValue(undefined);

const mockCreateShoppingItem = jest.fn().mockResolvedValue(undefined);
const mockDeleteShoppingItem = jest.fn().mockResolvedValue(undefined);
const mockToggleItemCheck = jest.fn().mockResolvedValue(undefined);

const mockCreateNote = jest.fn().mockResolvedValue(undefined);
const mockUpdateNote = jest.fn().mockResolvedValue(undefined);
const mockDeleteNote = jest.fn().mockResolvedValue(undefined);

const mockCreateEvent = jest.fn().mockResolvedValue(undefined);
const mockUpdateEvent = jest.fn().mockResolvedValue(undefined);
const mockDeleteEvent = jest.fn().mockResolvedValue(undefined);

const mockLoggerInfo = jest.fn();
const mockLoggerWarn = jest.fn();
const mockLoggerError = jest.fn();

const mockShouldSkipForBackoff = jest.fn().mockReturnValue(false);
const mockRecordMutationFailure = jest.fn();
const mockCompressQueue = jest.fn().mockImplementation((q: unknown[]) => q);

jest.mock('@/src/utils/offlineMutationQueue', () => ({
  getQueue: (...args: unknown[]) => mockGetQueue(...args),
  removeMutation: (...args: unknown[]) => mockRemoveMutation(...args),
  tryAcquireProcessing: (...args: unknown[]) => mockTryAcquireProcessing(...args),
  setProcessing: (...args: unknown[]) => mockSetProcessing(...args),
  shouldSkipForBackoff: (...args: unknown[]) => mockShouldSkipForBackoff(...args),
  recordMutationFailure: (...args: unknown[]) => mockRecordMutationFailure(...args),
  compressQueue: (...args: unknown[]) => mockCompressQueue(...args),
}));

jest.mock('@/src/services/taskService', () => ({
  createTask: (...args: unknown[]) => mockCreateTask(...args),
  updateTask: (...args: unknown[]) => mockUpdateTask(...args),
  deleteTask: (...args: unknown[]) => mockDeleteTask(...args),
  toggleTaskComplete: (...args: unknown[]) => mockToggleTaskComplete(...args),
}));

jest.mock('@/src/services/shoppingService', () => ({
  createShoppingItem: (...args: unknown[]) => mockCreateShoppingItem(...args),
  deleteShoppingItem: (...args: unknown[]) => mockDeleteShoppingItem(...args),
  toggleItemCheck: (...args: unknown[]) => mockToggleItemCheck(...args),
}));

jest.mock('@/src/services/noteService', () => ({
  createNote: (...args: unknown[]) => mockCreateNote(...args),
  updateNote: (...args: unknown[]) => mockUpdateNote(...args),
  deleteNote: (...args: unknown[]) => mockDeleteNote(...args),
}));

jest.mock('@/src/services/eventService', () => ({
  createEvent: (...args: unknown[]) => mockCreateEvent(...args),
  updateEvent: (...args: unknown[]) => mockUpdateEvent(...args),
  deleteEvent: (...args: unknown[]) => mockDeleteEvent(...args),
}));

jest.mock('@/src/utils/logger', () => ({
  logger: {
    info: (...args: unknown[]) => mockLoggerInfo(...args),
    warn: (...args: unknown[]) => mockLoggerWarn(...args),
    error: (...args: unknown[]) => mockLoggerError(...args),
  },
}));

jest.mock('react-native', () => ({
  Platform: { OS: 'android' },
}));

jest.mock('@/src/utils/storage', () => ({
  createSafeStorage: () => {
    const store = new Map<string, string | boolean | number>();
    return {
      getString: (key: string) => store.get(key) as string | undefined,
      getBoolean: (key: string) => store.get(key) as boolean | undefined,
      getNumber: (key: string) => store.get(key) as number | undefined,
      set: (key: string, value: string | boolean | number) => store.set(key, value),
      delete: (key: string) => store.delete(key),
      contains: (key: string) => store.has(key),
      getAllKeys: () => Array.from(store.keys()),
      remove: (key: string) => store.delete(key),
    };
  },
}));

let mockIsConnected = true;
jest.mock('@/src/hooks/useNetworkState', () => ({
  useNetworkStore: (selector?: (s: { isConnected: boolean }) => unknown) => {
    const state = { isConnected: mockIsConnected };
    return selector ? selector(state) : state;
  },
}));

// Helper to build a PendingMutation with defaults
function makeMutation(overrides: Partial<PendingMutation> = {}): PendingMutation {
  return {
    id: `mut-${Math.random().toString(36).slice(2)}`,
    type: 'create',
    collection: 'tasks',
    coupleId: 'couple-1',
    payload: { title: 'Test task' },
    timestamp: Date.now(),
    retryCount: 0,
    lastAttempt: 0,
    ...overrides,
  };
}

// Helper to flush all microtasks so the async processQueue() finishes
async function flushQueue() {
  await act(async () => {
    await new Promise((r) => setTimeout(r, 0));
  });
}

describe('useOfflineSync', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockGetQueue.mockReturnValue([]);
    mockTryAcquireProcessing.mockReturnValue(true);
    mockIsConnected = true;
    // Reset service mocks to resolve successfully (clearAllMocks does not reset implementations)
    mockCreateTask.mockResolvedValue(undefined);
    mockUpdateTask.mockResolvedValue(undefined);
    mockDeleteTask.mockResolvedValue(undefined);
    mockToggleTaskComplete.mockResolvedValue(undefined);
    mockCreateShoppingItem.mockResolvedValue(undefined);
    mockDeleteShoppingItem.mockResolvedValue(undefined);
    mockToggleItemCheck.mockResolvedValue(undefined);
    mockCreateNote.mockResolvedValue(undefined);
    mockUpdateNote.mockResolvedValue(undefined);
    mockDeleteNote.mockResolvedValue(undefined);
    mockCreateEvent.mockResolvedValue(undefined);
    mockUpdateEvent.mockResolvedValue(undefined);
    mockDeleteEvent.mockResolvedValue(undefined);
    mockShouldSkipForBackoff.mockReturnValue(false);
    mockCompressQueue.mockImplementation((q: unknown[]) => q);
  });

  // ─── Basic lifecycle ────────────────────────────────────────────────

  it('renders without crashing', () => {
    const { result } = renderHook(() => useOfflineSync());
    expect(result.current).toBeUndefined();
  });

  it('does not process queue when offline', async () => {
    mockIsConnected = false;
    renderHook(() => useOfflineSync());
    await flushQueue();
    expect(mockGetQueue).not.toHaveBeenCalled();
    expect(mockTryAcquireProcessing).not.toHaveBeenCalled();
  });

  it('reads queue when online', async () => {
    mockIsConnected = true;
    renderHook(() => useOfflineSync());
    await flushQueue();
    expect(mockGetQueue).toHaveBeenCalled();
  });

  it('does not call any service when queue is empty', async () => {
    mockGetQueue.mockReturnValue([]);
    renderHook(() => useOfflineSync());
    await flushQueue();
    expect(mockCreateTask).not.toHaveBeenCalled();
    expect(mockCreateShoppingItem).not.toHaveBeenCalled();
    expect(mockCreateNote).not.toHaveBeenCalled();
    expect(mockCreateEvent).not.toHaveBeenCalled();
  });

  // ─── Mutex pattern ─────────────────────────────────────────────────

  it('acquires processing lock atomically and releases after', async () => {
    mockGetQueue.mockReturnValue([]);
    renderHook(() => useOfflineSync());
    await flushQueue();

    // tryAcquireProcessing atomically checks and acquires the lock
    expect(mockTryAcquireProcessing).toHaveBeenCalled();
    // setProcessing(false) is called in the finally block to release the lock
    expect(mockSetProcessing).toHaveBeenCalledWith(false);
  });

  it('skips processing when mutex is already held', async () => {
    mockTryAcquireProcessing.mockReturnValue(false);
    const mutation = makeMutation();
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    // getQueue should NOT be called because tryAcquireProcessing returned false
    expect(mockGetQueue).not.toHaveBeenCalled();
    expect(mockCreateTask).not.toHaveBeenCalled();
  });

  it('releases mutex even when individual mutations fail', async () => {
    // Verify the finally block runs even when all mutations fail
    const mutation = makeMutation({ id: 'err-all', type: 'create', collection: 'tasks' });
    mockGetQueue.mockReturnValue([mutation]);
    mockCreateTask.mockRejectedValue(new Error('Service down'));

    renderHook(() => useOfflineSync());
    await flushQueue();

    // tryAcquireProcessing acquires the lock, setProcessing(false) releases in finally
    expect(mockTryAcquireProcessing).toHaveBeenCalled();
    expect(mockSetProcessing).toHaveBeenCalledWith(false);
  });

  // ─── Task mutations ────────────────────────────────────────────────

  it('processes task create mutation', async () => {
    const mutation = makeMutation({
      type: 'create',
      collection: 'tasks',
      payload: { title: 'New' },
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockCreateTask).toHaveBeenCalledWith('couple-1', { title: 'New' });
    expect(mockRemoveMutation).toHaveBeenCalledWith(mutation.id);
  });

  it('processes task update mutation', async () => {
    const mutation = makeMutation({
      type: 'update',
      collection: 'tasks',
      taskId: 'task-1',
      payload: { title: 'Updated' },
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockUpdateTask).toHaveBeenCalledWith('couple-1', 'task-1', { title: 'Updated' });
    expect(mockRemoveMutation).toHaveBeenCalledWith(mutation.id);
  });

  it('processes task delete mutation', async () => {
    const mutation = makeMutation({
      type: 'delete',
      collection: 'tasks',
      taskId: 'task-1',
      payload: {},
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockDeleteTask).toHaveBeenCalledWith('couple-1', 'task-1');
    expect(mockRemoveMutation).toHaveBeenCalledWith(mutation.id);
  });

  it('processes task toggle mutation', async () => {
    const mutation = makeMutation({
      type: 'toggle',
      collection: 'tasks',
      taskId: 'task-1',
      payload: { completedBy: 'user-1', status: 'completed' },
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockToggleTaskComplete).toHaveBeenCalledWith(
      'couple-1',
      'task-1',
      'user-1',
      'completed',
    );
    expect(mockRemoveMutation).toHaveBeenCalledWith(mutation.id);
  });

  it('skips task update if taskId is missing', async () => {
    const mutation = makeMutation({
      type: 'update',
      collection: 'tasks',
      taskId: undefined,
      payload: { title: 'No id' },
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockUpdateTask).not.toHaveBeenCalled();
    // Mutation is still removed (executeMutation completes without error)
    expect(mockRemoveMutation).toHaveBeenCalledWith(mutation.id);
  });

  it('skips task delete if taskId is missing', async () => {
    const mutation = makeMutation({
      type: 'delete',
      collection: 'tasks',
      taskId: undefined,
      payload: {},
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockDeleteTask).not.toHaveBeenCalled();
    expect(mockRemoveMutation).toHaveBeenCalledWith(mutation.id);
  });

  it('skips task toggle if taskId is missing', async () => {
    const mutation = makeMutation({
      type: 'toggle',
      collection: 'tasks',
      taskId: undefined,
      payload: {},
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockToggleTaskComplete).not.toHaveBeenCalled();
    expect(mockRemoveMutation).toHaveBeenCalledWith(mutation.id);
  });

  it('uses empty string defaults for toggle payload fields', async () => {
    const mutation = makeMutation({
      type: 'toggle',
      collection: 'tasks',
      taskId: 'task-1',
      payload: {}, // no completedBy, no status
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockToggleTaskComplete).toHaveBeenCalledWith('couple-1', 'task-1', '', 'pending');
  });

  // ─── Shopping mutations ─────────────────────────────────────────────

  it('processes shopping create mutation', async () => {
    const mutation = makeMutation({
      type: 'create',
      collection: 'shopping',
      payload: { name: 'Milk' },
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockCreateShoppingItem).toHaveBeenCalledWith('couple-1', { name: 'Milk' });
    expect(mockRemoveMutation).toHaveBeenCalledWith(mutation.id);
  });

  it('processes shopping delete mutation', async () => {
    const mutation = makeMutation({
      type: 'delete',
      collection: 'shopping',
      taskId: 'item-1',
      payload: {},
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockDeleteShoppingItem).toHaveBeenCalledWith('couple-1', 'item-1');
    expect(mockRemoveMutation).toHaveBeenCalledWith(mutation.id);
  });

  it('processes shopping toggle mutation', async () => {
    const mutation = makeMutation({
      type: 'toggle',
      collection: 'shopping',
      taskId: 'item-1',
      payload: { checked: true, checkedBy: 'user-1' },
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockToggleItemCheck).toHaveBeenCalledWith('couple-1', 'item-1', true, 'user-1');
    expect(mockRemoveMutation).toHaveBeenCalledWith(mutation.id);
  });

  it('uses default false/empty for shopping toggle missing fields', async () => {
    const mutation = makeMutation({
      type: 'toggle',
      collection: 'shopping',
      taskId: 'item-1',
      payload: {},
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockToggleItemCheck).toHaveBeenCalledWith('couple-1', 'item-1', false, '');
  });

  it('skips shopping delete if taskId is missing', async () => {
    const mutation = makeMutation({
      type: 'delete',
      collection: 'shopping',
      taskId: undefined,
      payload: {},
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockDeleteShoppingItem).not.toHaveBeenCalled();
  });

  it('skips shopping toggle if taskId is missing', async () => {
    const mutation = makeMutation({
      type: 'toggle',
      collection: 'shopping',
      taskId: undefined,
      payload: {},
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockToggleItemCheck).not.toHaveBeenCalled();
  });

  // ─── Note mutations ─────────────────────────────────────────────────

  it('processes note create mutation', async () => {
    const mutation = makeMutation({
      type: 'create',
      collection: 'notes',
      payload: { title: 'My note' },
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockCreateNote).toHaveBeenCalledWith('couple-1', { title: 'My note' });
    expect(mockRemoveMutation).toHaveBeenCalledWith(mutation.id);
  });

  it('processes note update mutation', async () => {
    const mutation = makeMutation({
      type: 'update',
      collection: 'notes',
      taskId: 'note-1',
      payload: { title: 'Updated note' },
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockUpdateNote).toHaveBeenCalledWith('couple-1', 'note-1', { title: 'Updated note' });
  });

  it('processes note delete mutation', async () => {
    const mutation = makeMutation({
      type: 'delete',
      collection: 'notes',
      taskId: 'note-1',
      payload: {},
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockDeleteNote).toHaveBeenCalledWith('couple-1', 'note-1');
  });

  it('skips note update if taskId is missing', async () => {
    const mutation = makeMutation({
      type: 'update',
      collection: 'notes',
      taskId: undefined,
      payload: {},
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockUpdateNote).not.toHaveBeenCalled();
  });

  it('skips note delete if taskId is missing', async () => {
    const mutation = makeMutation({
      type: 'delete',
      collection: 'notes',
      taskId: undefined,
      payload: {},
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockDeleteNote).not.toHaveBeenCalled();
  });

  // ─── Event mutations ────────────────────────────────────────────────

  it('processes event create mutation', async () => {
    const mutation = makeMutation({
      type: 'create',
      collection: 'events',
      payload: { title: 'Dinner' },
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockCreateEvent).toHaveBeenCalledWith('couple-1', { title: 'Dinner' });
    expect(mockRemoveMutation).toHaveBeenCalledWith(mutation.id);
  });

  it('processes event update mutation', async () => {
    const mutation = makeMutation({
      type: 'update',
      collection: 'events',
      taskId: 'event-1',
      payload: { title: 'Updated dinner' },
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockUpdateEvent).toHaveBeenCalledWith('couple-1', 'event-1', {
      title: 'Updated dinner',
    });
  });

  it('processes event delete mutation', async () => {
    const mutation = makeMutation({
      type: 'delete',
      collection: 'events',
      taskId: 'event-1',
      payload: {},
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockDeleteEvent).toHaveBeenCalledWith('couple-1', 'event-1');
  });

  it('skips event update if taskId is missing', async () => {
    const mutation = makeMutation({
      type: 'update',
      collection: 'events',
      taskId: undefined,
      payload: {},
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockUpdateEvent).not.toHaveBeenCalled();
  });

  it('skips event delete if taskId is missing', async () => {
    const mutation = makeMutation({
      type: 'delete',
      collection: 'events',
      taskId: undefined,
      payload: {},
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockDeleteEvent).not.toHaveBeenCalled();
  });

  // ─── Stale mutation purging ─────────────────────────────────────────

  it('discards mutations older than 7 days', async () => {
    const eightDaysAgo = Date.now() - 8 * 24 * 60 * 60 * 1000;
    const staleMutation = makeMutation({ id: 'stale-1', timestamp: eightDaysAgo });
    mockGetQueue.mockReturnValue([staleMutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    // Stale mutation should be removed but service should NOT be called
    expect(mockRemoveMutation).toHaveBeenCalledWith('stale-1');
    expect(mockCreateTask).not.toHaveBeenCalled();
    expect(mockLoggerWarn).toHaveBeenCalledWith('Discarding stale offline mutation', {
      mutationId: 'stale-1',
    });
  });

  it('processes fresh mutations and skips stale ones in mixed queue', async () => {
    const eightDaysAgo = Date.now() - 8 * 24 * 60 * 60 * 1000;
    const staleMutation = makeMutation({
      id: 'stale-1',
      timestamp: eightDaysAgo,
      collection: 'tasks',
    });
    const freshMutation = makeMutation({
      id: 'fresh-1',
      timestamp: Date.now(),
      type: 'create',
      collection: 'tasks',
      payload: { title: 'Fresh' },
    });
    mockGetQueue.mockReturnValue([staleMutation, freshMutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockRemoveMutation).toHaveBeenCalledWith('stale-1');
    expect(mockRemoveMutation).toHaveBeenCalledWith('fresh-1');
    expect(mockCreateTask).toHaveBeenCalledTimes(1);
    expect(mockCreateTask).toHaveBeenCalledWith('couple-1', { title: 'Fresh' });
  });

  it('does not discard a mutation that is exactly 7 days old (boundary)', async () => {
    // Freeze Date.now so the timestamp comparison is deterministic
    const frozenNow = 1700000000000;
    const dateNowSpy = jest.spyOn(Date, 'now').mockReturnValue(frozenNow);

    const exactlySevenDays = frozenNow - 7 * 24 * 60 * 60 * 1000;
    const mutation = makeMutation({
      id: 'boundary-1',
      timestamp: exactlySevenDays,
      type: 'create',
      collection: 'tasks',
    });
    mockGetQueue.mockReturnValue([mutation]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    // The condition is > STALE_THRESHOLD, so exactly 7 days should NOT be discarded
    expect(mockCreateTask).toHaveBeenCalledTimes(1);
    dateNowSpy.mockRestore();
  });

  // ─── Consecutive failure bail-out ───────────────────────────────────

  it('stops processing after 3 consecutive failures', async () => {
    const mutations = [
      makeMutation({ id: 'fail-1', type: 'create', collection: 'tasks' }),
      makeMutation({ id: 'fail-2', type: 'create', collection: 'tasks' }),
      makeMutation({ id: 'fail-3', type: 'create', collection: 'tasks' }),
      makeMutation({ id: 'should-not-run', type: 'create', collection: 'tasks' }),
    ];
    mockGetQueue.mockReturnValue(mutations);
    mockCreateTask.mockRejectedValue(new Error('Network error'));

    renderHook(() => useOfflineSync());
    await flushQueue();

    // Should attempt exactly 3 times then bail out
    expect(mockCreateTask).toHaveBeenCalledTimes(3);
    expect(mockLoggerError).toHaveBeenCalledTimes(3);
    expect(mockLoggerWarn).toHaveBeenCalledWith(
      'Too many consecutive failures, will retry on next connectivity change',
    );
    // The 4th mutation should NOT be attempted
    expect(mockRemoveMutation).not.toHaveBeenCalled();
  });

  it('resets consecutive failure counter on success', async () => {
    const mutations = [
      makeMutation({ id: 'fail-1', type: 'create', collection: 'tasks' }),
      makeMutation({ id: 'fail-2', type: 'create', collection: 'tasks' }),
      makeMutation({
        id: 'success-1',
        type: 'create',
        collection: 'notes',
        payload: { title: 'ok' },
      }),
      makeMutation({ id: 'fail-3', type: 'create', collection: 'tasks' }),
      makeMutation({ id: 'fail-4', type: 'create', collection: 'tasks' }),
    ];
    mockGetQueue.mockReturnValue(mutations);
    mockCreateTask.mockRejectedValue(new Error('Network error'));
    mockCreateNote.mockResolvedValue(undefined);

    renderHook(() => useOfflineSync());
    await flushQueue();

    // 2 task failures, 1 note success (resets counter), 2 more task failures
    // Total: 4 task attempts (not bailed because counter reset), 1 note
    expect(mockCreateTask).toHaveBeenCalledTimes(4);
    expect(mockCreateNote).toHaveBeenCalledTimes(1);
    expect(mockRemoveMutation).toHaveBeenCalledWith('success-1');
  });

  it('logs error details for failed mutations', async () => {
    const mutation = makeMutation({ id: 'err-1', type: 'create', collection: 'tasks' });
    const error = new Error('Firestore unavailable');
    mockGetQueue.mockReturnValue([mutation]);
    mockCreateTask.mockRejectedValue(error);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockLoggerError).toHaveBeenCalledWith('Failed to sync offline mutation', error, {
      mutationId: 'err-1',
      collection: 'tasks',
      attempt: 1,
      retryCount: 1,
    });
  });

  // ─── Multiple mutations in sequence ─────────────────────────────────

  it('processes multiple mutations across different collections in order', async () => {
    const callOrder: string[] = [];
    mockCreateTask.mockImplementation(async () => {
      callOrder.push('task-create');
    });
    mockCreateShoppingItem.mockImplementation(async () => {
      callOrder.push('shopping-create');
    });
    mockCreateNote.mockImplementation(async () => {
      callOrder.push('note-create');
    });
    mockCreateEvent.mockImplementation(async () => {
      callOrder.push('event-create');
    });

    const mutations = [
      makeMutation({ id: 'm1', type: 'create', collection: 'tasks', payload: { title: 'T1' } }),
      makeMutation({ id: 'm2', type: 'create', collection: 'shopping', payload: { name: 'S1' } }),
      makeMutation({ id: 'm3', type: 'create', collection: 'notes', payload: { title: 'N1' } }),
      makeMutation({ id: 'm4', type: 'create', collection: 'events', payload: { title: 'E1' } }),
    ];
    mockGetQueue.mockReturnValue(mutations);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(callOrder).toEqual(['task-create', 'shopping-create', 'note-create', 'event-create']);
    expect(mockRemoveMutation).toHaveBeenCalledTimes(4);
  });

  // ─── Logging ────────────────────────────────────────────────────────

  it('logs info when queue has items to process', async () => {
    const mutations = [makeMutation()];
    mockGetQueue.mockReturnValue(mutations);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockLoggerInfo).toHaveBeenCalledWith('Processing offline mutation queue', {
      count: 1,
      compressed: 0,
    });
  });

  it('does not log info when queue is empty', async () => {
    mockGetQueue.mockReturnValue([]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    expect(mockLoggerInfo).not.toHaveBeenCalled();
  });

  // ─── Processing lock released on empty queue ────────────────────────

  it('releases processing lock even when queue is empty (finally block)', async () => {
    mockGetQueue.mockReturnValue([]);

    renderHook(() => useOfflineSync());
    await flushQueue();

    // tryAcquireProcessing atomically acquires lock, setProcessing(false) releases in finally
    expect(mockTryAcquireProcessing).toHaveBeenCalled();
    expect(mockSetProcessing).toHaveBeenCalledWith(false);
  });
});
