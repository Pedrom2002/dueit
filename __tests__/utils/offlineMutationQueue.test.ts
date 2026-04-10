import {
  enqueueMutation,
  getQueue,
  removeMutation,
  clearQueue,
  purgeStale,
} from '@/src/utils/offlineMutationQueue';

const mockStore = new Map<string, string>();

jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({
    getString: (key: string) => mockStore.get(key),
    getBoolean: () => undefined,
    getNumber: () => undefined,
    set: (key: string, value: string | boolean | number) => mockStore.set(key, String(value)),
    delete: (key: string) => mockStore.delete(key),
    remove: (key: string) => mockStore.delete(key),
    contains: (key: string) => mockStore.has(key),
    getAllKeys: () => Array.from(mockStore.keys()),
  }),
}));

describe('offlineMutationQueue', () => {
  beforeEach(() => {
    mockStore.clear();
    clearQueue();
  });

  it('starts with an empty queue', () => {
    expect(getQueue()).toEqual([]);
  });

  it('enqueues a mutation', () => {
    enqueueMutation({
      type: 'create',
      collection: 'tasks',
      coupleId: 'c1',
      payload: { title: 'Test' },
    });
    const queue = getQueue();
    expect(queue).toHaveLength(1);
    expect(queue[0].type).toBe('create');
    expect(queue[0].coupleId).toBe('c1');
    expect((queue[0].payload as Record<string, unknown>).title).toBe('Test');
  });

  it('deduplicates toggle mutations for the same taskId', () => {
    enqueueMutation({
      type: 'toggle',
      collection: 'tasks',
      coupleId: 'c1',
      taskId: 't1',
      payload: { status: 'completed' },
    });
    enqueueMutation({
      type: 'toggle',
      collection: 'tasks',
      coupleId: 'c1',
      taskId: 't1',
      payload: { status: 'pending' },
    });
    const queue = getQueue();
    expect(queue).toHaveLength(1);
    expect((queue[0].payload as Record<string, unknown>).status).toBe('pending');
  });

  it('deduplicates update mutations for the same taskId', () => {
    enqueueMutation({
      type: 'update',
      collection: 'tasks',
      coupleId: 'c1',
      taskId: 't1',
      payload: { title: 'Old' },
    });
    enqueueMutation({
      type: 'update',
      collection: 'tasks',
      coupleId: 'c1',
      taskId: 't1',
      payload: { title: 'New' },
    });
    const queue = getQueue();
    expect(queue).toHaveLength(1);
    expect((queue[0].payload as Record<string, unknown>).title).toBe('New');
  });

  it('does NOT dedup different task IDs', () => {
    enqueueMutation({
      type: 'toggle',
      collection: 'tasks',
      coupleId: 'c1',
      taskId: 't1',
      payload: {},
    });
    enqueueMutation({
      type: 'toggle',
      collection: 'tasks',
      coupleId: 'c1',
      taskId: 't2',
      payload: {},
    });
    expect(getQueue()).toHaveLength(2);
  });

  it('does NOT dedup create mutations', () => {
    enqueueMutation({
      type: 'create',
      collection: 'tasks',
      coupleId: 'c1',
      payload: { title: 'A' },
    });
    enqueueMutation({
      type: 'create',
      collection: 'tasks',
      coupleId: 'c1',
      payload: { title: 'B' },
    });
    expect(getQueue()).toHaveLength(2);
  });

  it('removes a mutation by id', () => {
    enqueueMutation({
      type: 'create',
      collection: 'tasks',
      coupleId: 'c1',
      payload: { title: 'Test' },
    });
    const queue = getQueue();
    expect(queue).toHaveLength(1);
    removeMutation(queue[0].id);
    expect(getQueue()).toHaveLength(0);
  });

  it('clears the entire queue', () => {
    enqueueMutation({
      type: 'create',
      collection: 'tasks',
      coupleId: 'c1',
      payload: { title: 'A' },
    });
    enqueueMutation({
      type: 'create',
      collection: 'tasks',
      coupleId: 'c1',
      payload: { title: 'B' },
    });
    expect(getQueue()).toHaveLength(2);
    clearQueue();
    expect(getQueue()).toHaveLength(0);
  });

  it('merges update into pending create for the same taskId', () => {
    enqueueMutation({
      type: 'create',
      collection: 'tasks',
      coupleId: 'c1',
      taskId: 't1',
      payload: { title: 'Original' },
    });
    enqueueMutation({
      type: 'update',
      collection: 'tasks',
      coupleId: 'c1',
      taskId: 't1',
      payload: { description: 'Added desc' },
    });
    const queue = getQueue();
    expect(queue).toHaveLength(1);
    expect(queue[0].type).toBe('create');
    const payload = queue[0].payload as Record<string, unknown>;
    expect(payload.title).toBe('Original');
    expect(payload.description).toBe('Added desc');
  });

  it('does NOT merge update into create for different collections', () => {
    enqueueMutation({
      type: 'create',
      collection: 'tasks',
      coupleId: 'c1',
      taskId: 't1',
      payload: { title: 'Task' },
    });
    enqueueMutation({
      type: 'update',
      collection: 'shopping',
      coupleId: 'c1',
      taskId: 't1',
      payload: { name: 'Item' },
    });
    expect(getQueue()).toHaveLength(2);
  });

  it('delete supersedes all pending mutations for the same item', () => {
    enqueueMutation({
      type: 'create',
      collection: 'tasks',
      coupleId: 'c1',
      taskId: 't1',
      payload: { title: 'A' },
    });
    enqueueMutation({
      type: 'update',
      collection: 'tasks',
      coupleId: 'c1',
      taskId: 't1',
      payload: { title: 'B' },
    });
    enqueueMutation({
      type: 'delete',
      collection: 'tasks',
      coupleId: 'c1',
      taskId: 't1',
      payload: {},
    });
    const queue = getQueue();
    expect(queue).toHaveLength(1);
    expect(queue[0].type).toBe('delete');
  });

  describe('purgeStale', () => {
    it('removes mutations older than 7 days', () => {
      const EIGHT_DAYS = 8 * 24 * 60 * 60 * 1000;
      const now = Date.now();

      // Enqueue at a time 8 days ago
      jest.spyOn(Date, 'now').mockReturnValue(now - EIGHT_DAYS);
      enqueueMutation({
        type: 'create',
        collection: 'tasks',
        coupleId: 'c1',
        payload: { title: 'Stale' },
      });

      // Enqueue a fresh one at current time
      jest.spyOn(Date, 'now').mockReturnValue(now);
      enqueueMutation({
        type: 'create',
        collection: 'tasks',
        coupleId: 'c1',
        payload: { title: 'Fresh' },
      });

      expect(getQueue()).toHaveLength(2);
      const purged = purgeStale();
      expect(purged).toBe(1);
      const queue = getQueue();
      expect(queue).toHaveLength(1);
      expect((queue[0].payload as Record<string, unknown>).title).toBe('Fresh');

      jest.restoreAllMocks();
    });

    it('returns 0 when no mutations are stale', () => {
      enqueueMutation({
        type: 'create',
        collection: 'tasks',
        coupleId: 'c1',
        payload: { title: 'New' },
      });
      expect(purgeStale()).toBe(0);
      expect(getQueue()).toHaveLength(1);
    });

    it('returns 0 on empty queue', () => {
      expect(purgeStale()).toBe(0);
    });
  });
});
