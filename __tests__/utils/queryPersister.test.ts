import { mmkvPersister } from '@/src/utils/queryPersister';
import { logger } from '@/src/utils/logger';
import type { PersistedClient } from '@tanstack/react-query-persist-client';

const mockStore = new Map<string, string | boolean | number>();

jest.mock('@/src/utils/storage', () => ({
  createSafeStorage: () => ({
    getString: (key: string) => mockStore.get(key) as string | undefined,
    set: (key: string, value: string | boolean | number) => mockStore.set(key, value),
    delete: (key: string) => mockStore.delete(key),
    getBoolean: (key: string) => mockStore.get(key) as boolean | undefined,
    getNumber: (key: string) => mockStore.get(key) as number | undefined,
    contains: (key: string) => mockStore.has(key),
    getAllKeys: () => Array.from(mockStore.keys()),
    remove: (key: string) => mockStore.delete(key),
  }),
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { info: jest.fn(), warn: jest.fn(), error: jest.fn() },
}));

const CACHE_KEY = 'REACT_QUERY_OFFLINE_CACHE';

/** Create a minimal PersistedClient for testing. */
function makeClient(overrides: Partial<PersistedClient> = {}): PersistedClient {
  return {
    timestamp: Date.now(),
    buster: '',
    clientState: {
      queries: [],
      mutations: [],
    },
    ...overrides,
  };
}

/** Create a PersistedClient with N queries of roughly the given total size. */
function makeLargeClient(queryCount: number, payloadSize: number): PersistedClient {
  const queries = Array.from({ length: queryCount }, (_, i) => ({
    queryKey: [`query-${i}`],
    queryHash: `query-${i}`,
    state: {
      data: 'x'.repeat(Math.floor(payloadSize / queryCount)),
      dataUpdatedAt: Date.now() - i * 1000, // newer queries first
      status: 'success' as const,
      fetchStatus: 'idle' as const,
      error: null,
      errorUpdateCount: 0,
      errorUpdatedAt: 0,
      fetchFailureCount: 0,
      fetchFailureReason: null,
      fetchMeta: null,
      isInvalidated: false,
      dataUpdateCount: 1,
    },
  }));
  return {
    timestamp: Date.now(),
    buster: '',
    clientState: { queries, mutations: [] },
  };
}

describe('mmkvPersister', () => {
  beforeEach(() => {
    mockStore.clear();
    jest.clearAllMocks();
  });

  // -------------------------------------------------------------------------
  // persistClient
  // -------------------------------------------------------------------------
  describe('persistClient', () => {
    it('saves a client to storage', () => {
      const client = makeClient();
      mmkvPersister.persistClient(client);
      const stored = mockStore.get(CACHE_KEY) as string;
      expect(stored).toBeDefined();
      expect(JSON.parse(stored)).toEqual(expect.objectContaining({ timestamp: client.timestamp }));
    });

    it('overwrites previous cache on subsequent persist calls', () => {
      const client1 = makeClient({ buster: 'v1' });
      const client2 = makeClient({ buster: 'v2' });
      mmkvPersister.persistClient(client1);
      mmkvPersister.persistClient(client2);
      const stored = JSON.parse(mockStore.get(CACHE_KEY) as string);
      expect(stored.buster).toBe('v2');
    });

    it('logs a warning when cache exceeds 5 MB limit', () => {
      const large = makeLargeClient(10, 6 * 1024 * 1024);
      mmkvPersister.persistClient(large);
      expect(logger.warn).toHaveBeenCalledWith(
        'Query cache exceeds size limit, pruning oldest queries',
        expect.objectContaining({ size: expect.any(Number), limit: 5 * 1024 * 1024 }),
      );
    });

    it('prunes oldest queries to fit within size limit', () => {
      // Create a client where total > 5 MB but a subset fits
      const large = makeLargeClient(20, 6 * 1024 * 1024);
      mmkvPersister.persistClient(large);

      const stored = mockStore.get(CACHE_KEY) as string | undefined;
      if (stored) {
        expect(stored.length).toBeLessThanOrEqual(5 * 1024 * 1024);
        const parsed = JSON.parse(stored);
        // Should have fewer queries than the original 20
        expect(parsed.clientState.queries.length).toBeLessThan(20);
        expect(parsed.clientState.queries.length).toBeGreaterThan(0);
      }
    });

    it('skips persisting entirely if even a single query exceeds limit', () => {
      // One massive query that alone exceeds 5 MB
      const huge = makeLargeClient(1, 6 * 1024 * 1024);
      mmkvPersister.persistClient(huge);
      // The pruning loop requires sorted.length > 1 to pop, so with 1 query it exits
      // and does not persist
      expect(mockStore.has(CACHE_KEY)).toBe(false);
    });

    it('catches and logs errors during persist', () => {
      // Cause JSON.stringify to throw by creating a circular reference
      const client = makeClient();
      const circular: Record<string, unknown> = {};
      circular.self = circular;
      (client as unknown as Record<string, unknown>).clientState = circular;

      mmkvPersister.persistClient(client);
      expect(logger.warn).toHaveBeenCalledWith(
        'Failed to persist query cache',
        expect.objectContaining({ error: expect.any(String) }),
      );
    });
  });

  // -------------------------------------------------------------------------
  // restoreClient
  // -------------------------------------------------------------------------
  describe('restoreClient', () => {
    it('returns undefined when no cache exists', () => {
      const result = mmkvPersister.restoreClient();
      expect(result).toBeUndefined();
    });

    it('restores a previously persisted client', () => {
      const client = makeClient({ buster: 'test-buster' });
      mmkvPersister.persistClient(client);

      const restored = mmkvPersister.restoreClient() as PersistedClient;
      expect(restored).toBeDefined();
      expect(restored.buster).toBe('test-buster');
      expect(restored.timestamp).toBe(client.timestamp);
    });

    it('revives ISO date strings back into Date objects', () => {
      const dateStr = '2025-06-15T12:00:00.000Z';
      const client = makeClient();
      // Manually store JSON with a date string embedded in query data
      const raw = JSON.stringify({
        ...client,
        clientState: {
          queries: [
            {
              queryKey: ['test'],
              queryHash: 'test',
              state: { data: { created: dateStr }, dataUpdatedAt: 0 },
            },
          ],
          mutations: [],
        },
      });
      mockStore.set(CACHE_KEY, raw);

      const restored = mmkvPersister.restoreClient() as PersistedClient;
      const data = (restored.clientState.queries[0] as any).state.data;
      expect(data.created).toBeInstanceOf(Date);
      expect(data.created.toISOString()).toBe(dateStr);
    });

    it('does not convert non-ISO strings to dates', () => {
      const client = makeClient();
      const raw = JSON.stringify({
        ...client,
        clientState: {
          queries: [
            {
              queryKey: ['test'],
              queryHash: 'test',
              state: { data: { name: 'not-a-date' }, dataUpdatedAt: 0 },
            },
          ],
          mutations: [],
        },
      });
      mockStore.set(CACHE_KEY, raw);

      const restored = mmkvPersister.restoreClient() as PersistedClient;
      const data = (restored.clientState.queries[0] as any).state.data;
      expect(typeof data.name).toBe('string');
      expect(data.name).toBe('not-a-date');
    });

    it('catches errors, cleans up bad cache, and returns undefined', () => {
      mockStore.set(CACHE_KEY, 'not valid json {{{');
      const result = mmkvPersister.restoreClient();
      expect(result).toBeUndefined();
      expect(logger.warn).toHaveBeenCalledWith(
        'Failed to restore query cache',
        expect.objectContaining({ error: expect.any(String) }),
      );
      // Bad cache entry should be deleted
      expect(mockStore.has(CACHE_KEY)).toBe(false);
    });
  });

  // -------------------------------------------------------------------------
  // removeClient
  // -------------------------------------------------------------------------
  describe('removeClient', () => {
    it('removes the cache from storage', () => {
      mmkvPersister.persistClient(makeClient());
      expect(mockStore.has(CACHE_KEY)).toBe(true);

      mmkvPersister.removeClient();
      expect(mockStore.has(CACHE_KEY)).toBe(false);
    });

    it('does not throw when no cache exists', () => {
      expect(() => mmkvPersister.removeClient()).not.toThrow();
    });
  });

  // -------------------------------------------------------------------------
  // Buster / version invalidation
  // -------------------------------------------------------------------------
  describe('buster / version invalidation', () => {
    it('persists and restores the buster field for version tracking', () => {
      const client = makeClient({ buster: 'v3.2.1' });
      mmkvPersister.persistClient(client);

      const restored = mmkvPersister.restoreClient() as PersistedClient;
      expect(restored.buster).toBe('v3.2.1');
    });

    it('different buster values are faithfully stored', () => {
      mmkvPersister.persistClient(makeClient({ buster: 'old' }));
      let restored = mmkvPersister.restoreClient() as PersistedClient;
      expect(restored.buster).toBe('old');

      mmkvPersister.persistClient(makeClient({ buster: 'new' }));
      restored = mmkvPersister.restoreClient() as PersistedClient;
      expect(restored.buster).toBe('new');
    });
  });
});
