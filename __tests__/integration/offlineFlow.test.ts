/**
 * Integration test for offline mutation queue and network state.
 * Tests MMKV-backed queue persistence, ordering, and Zustand network store.
 */

// Must use 'mock' prefix for jest.mock scope access
// eslint-disable-next-line import/first -- must import after jest.mock
import {
  enqueueMutation,
  getQueue,
  removeMutation,
  clearQueue,
} from '@/src/utils/offlineMutationQueue';
import { useNetworkStore } from '@/src/hooks/useNetworkState';

const mockMemoryStorage = new Map<string, string>();

jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({
    getString: (key: string) => mockMemoryStorage.get(key) ?? undefined,
    getBoolean: () => undefined,
    getNumber: () => undefined,
    set: (key: string, value: string | boolean | number) =>
      mockMemoryStorage.set(key, String(value)),
    delete: (key: string) => mockMemoryStorage.delete(key),
    remove: (key: string) => mockMemoryStorage.delete(key),
    contains: (key: string) => mockMemoryStorage.has(key),
    getAllKeys: () => Array.from(mockMemoryStorage.keys()),
  }),
}));

jest.mock('@react-native-community/netinfo', () => ({
  addEventListener: jest.fn().mockReturnValue(jest.fn()),
}));

jest.mock('@tanstack/react-query', () => ({
  onlineManager: { setOnline: jest.fn() },
}));

describe('Offline Mutation Queue', () => {
  beforeEach(() => {
    mockMemoryStorage.clear();
    clearQueue(); // Also clear through the API in case storage instance differs
  });

  it('returns empty array when queue is empty', () => {
    expect(getQueue()).toEqual([]);
  });

  it('enqueues mutation with auto-generated id and timestamp', () => {
    enqueueMutation({
      type: 'create',
      collection: 'tasks',
      coupleId: 'couple-1',
      payload: { title: 'New task' },
    });

    const queue = getQueue();
    expect(queue).toHaveLength(1);
    expect(queue[0].id).toMatch(/^mut-/);
    expect(typeof queue[0].timestamp).toBe('number');
    expect(queue[0].type).toBe('create');
    expect(queue[0].coupleId).toBe('couple-1');
    expect(queue[0].payload).toEqual({ title: 'New task' });
  });

  it('maintains order when multiple mutations are enqueued', () => {
    enqueueMutation({
      type: 'create',
      collection: 'tasks',
      coupleId: 'couple-1',
      payload: { title: 'First' },
    });
    enqueueMutation({
      type: 'update',
      collection: 'tasks',
      coupleId: 'couple-1',
      taskId: 'task-1',
      payload: { title: 'Second' },
    });
    enqueueMutation({
      type: 'delete',
      collection: 'tasks',
      coupleId: 'couple-1',
      taskId: 'task-2',
      payload: {},
    });

    const queue = getQueue();
    expect(queue).toHaveLength(3);
    expect((queue[0].payload as any).title).toBe('First');
    expect((queue[1].payload as any).title).toBe('Second');
    expect(queue[2].type).toBe('delete');
  });

  it('removeMutation removes only the specified entry', () => {
    enqueueMutation({
      type: 'create',
      collection: 'tasks',
      coupleId: 'couple-1',
      payload: { title: 'Keep' },
    });
    enqueueMutation({
      type: 'update',
      collection: 'tasks',
      coupleId: 'couple-1',
      taskId: 'task-1',
      payload: { title: 'Remove' },
    });

    const queue = getQueue();
    const idToRemove = queue[1].id;
    removeMutation(idToRemove);

    const updated = getQueue();
    expect(updated).toHaveLength(1);
    expect((updated[0].payload as any).title).toBe('Keep');
  });

  it('clearQueue empties everything', () => {
    enqueueMutation({
      type: 'create',
      collection: 'tasks',
      coupleId: 'couple-1',
      payload: { title: 'One' },
    });
    enqueueMutation({
      type: 'update',
      collection: 'tasks',
      coupleId: 'couple-1',
      taskId: 'task-1',
      payload: { title: 'Two' },
    });

    expect(getQueue()).toHaveLength(2);

    clearQueue();
    expect(getQueue()).toEqual([]);
  });

  it('queue persists across getQueue() calls via MMKV storage', () => {
    enqueueMutation({
      type: 'toggle',
      collection: 'tasks',
      coupleId: 'couple-1',
      taskId: 'task-1',
      payload: { status: 'completed' },
    });

    const first = getQueue();
    const second = getQueue();
    expect(first).toEqual(second);
    expect(first).toHaveLength(1);
    expect(first[0].taskId).toBe('task-1');
  });

  it('each mutation gets a unique id', () => {
    enqueueMutation({
      type: 'create',
      collection: 'tasks',
      coupleId: 'couple-1',
      payload: { title: 'A' },
    });
    enqueueMutation({
      type: 'create',
      collection: 'tasks',
      coupleId: 'couple-1',
      payload: { title: 'B' },
    });

    const queue = getQueue();
    expect(queue[0].id).not.toBe(queue[1].id);
  });
});

describe('Network Store', () => {
  beforeEach(() => {
    useNetworkStore.setState({ isConnected: true });
  });

  it('starts with isConnected true', () => {
    const state = useNetworkStore.getState();
    expect(state.isConnected).toBe(true);
  });

  it('setConnected(false) updates state to offline', () => {
    useNetworkStore.getState().setConnected(false);
    expect(useNetworkStore.getState().isConnected).toBe(false);
  });

  it('setConnected(true) restores online state', () => {
    useNetworkStore.getState().setConnected(false);
    expect(useNetworkStore.getState().isConnected).toBe(false);

    useNetworkStore.getState().setConnected(true);
    expect(useNetworkStore.getState().isConnected).toBe(true);
  });

  it('state changes are reflected immediately', () => {
    useNetworkStore.getState().setConnected(false);
    const offline = useNetworkStore.getState().isConnected;

    useNetworkStore.getState().setConnected(true);
    const online = useNetworkStore.getState().isConnected;

    expect(offline).toBe(false);
    expect(online).toBe(true);
  });
});
