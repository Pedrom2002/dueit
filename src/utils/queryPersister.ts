/**
 * MMKV-backed persister for TanStack Query cache.
 * Persists task and category data locally so the app can serve
 * cached content when offline. Enforces a 5 MB size limit.
 */
import { createSafeStorage } from '@/src/utils/storage';
import { logger } from '@/src/utils/logger';
import type { PersistedClient, Persister } from '@tanstack/react-query-persist-client';

const queryStorage = createSafeStorage({ id: 'dueit-query-cache' });
const CACHE_KEY = 'REACT_QUERY_OFFLINE_CACHE';
const MAX_CACHE_SIZE = 5 * 1024 * 1024; // 5 MB

// Matches ISO 8601 date strings produced by Date.toJSON()
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;

function dateReviver(_key: string, value: unknown): unknown {
  if (typeof value === 'string' && ISO_DATE_RE.test(value)) {
    return new Date(value);
  }
  return value;
}

export const mmkvPersister: Persister = {
  persistClient: (client: PersistedClient) => {
    try {
      const serialized = JSON.stringify(client);
      if (serialized.length > MAX_CACHE_SIZE) {
        logger.warn('Query cache exceeds size limit, pruning oldest queries', {
          size: serialized.length,
          limit: MAX_CACHE_SIZE,
        });
        // Prune: keep only the most recent queries that fit within limit
        const pruned = { ...client };
        if (pruned.clientState?.queries) {
          const sorted = [...pruned.clientState.queries].sort(
            (a, b) => (b.state.dataUpdatedAt ?? 0) - (a.state.dataUpdatedAt ?? 0),
          );
          // Remove queries from the end until under limit
          while (sorted.length > 1) {
            const attempt = JSON.stringify({
              ...pruned,
              clientState: { ...pruned.clientState, queries: sorted },
            });
            if (attempt.length <= MAX_CACHE_SIZE) {
              queryStorage.set(CACHE_KEY, attempt);
              return;
            }
            sorted.pop();
          }
        }
        // If still too large, skip persisting
        return;
      }
      queryStorage.set(CACHE_KEY, serialized);
    } catch (err) {
      logger.warn('Failed to persist query cache', { error: String(err) });
    }
  },
  restoreClient: (): PersistedClient | undefined => {
    try {
      const raw = queryStorage.getString(CACHE_KEY);
      return raw ? JSON.parse(raw, dateReviver) : undefined;
    } catch (err) {
      logger.warn('Failed to restore query cache', { error: String(err) });
      queryStorage.delete(CACHE_KEY);
      return undefined;
    }
  },
  removeClient: () => {
    queryStorage.delete(CACHE_KEY);
  },
};
