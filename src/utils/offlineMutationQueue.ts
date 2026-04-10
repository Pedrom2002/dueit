/**
 * MMKV-backed offline mutation queue.
 * Stores pending mutations when the device is offline
 * so they can be replayed when connectivity returns.
 * Supports tasks, shopping items, notes, and events.
 */
import { z } from 'zod';
import { createSafeStorage } from '@/src/utils/storage';
import { logger } from '@/src/utils/logger';
import type { Task, ShoppingItem, SharedNote, CalendarEvent } from '@/src/types';

const storage = createSafeStorage({ id: 'dueit-offline-mutations' });
const QUEUE_KEY = 'PENDING_MUTATIONS';

export type MutationCollection = 'tasks' | 'shopping' | 'notes' | 'events';

export interface PendingMutation {
  id: string;
  type: 'create' | 'update' | 'delete' | 'toggle';
  collection: MutationCollection;
  coupleId: string;
  taskId?: string; // Also used as itemId/noteId/eventId
  payload: Partial<Task> | Partial<ShoppingItem> | Partial<SharedNote> | Partial<CalendarEvent>;
  timestamp: number;
  retryCount: number;
  lastAttempt: number;
}

/** Runtime validation schema for queue entries loaded from MMKV. */
const pendingMutationSchema = z.object({
  id: z.string(),
  type: z.enum(['create', 'update', 'delete', 'toggle']),
  collection: z.enum(['tasks', 'shopping', 'notes', 'events']),
  coupleId: z.string(),
  taskId: z.string().optional(),
  payload: z.record(z.string(), z.unknown()),
  timestamp: z.number(),
  retryCount: z.number().default(0),
  lastAttempt: z.number().default(0),
});
const queueSchema = z.array(pendingMutationSchema);

/** Prevents concurrent queue processing. */
let _processing = false;
export function isProcessing(): boolean {
  return _processing;
}
export function setProcessing(value: boolean): void {
  _processing = value;
}

/**
 * Atomically checks if processing is idle and acquires the lock.
 * Prevents concurrent queue processing which could cause duplicate writes.
 * @returns true if the lock was acquired, false if already held.
 */
export function tryAcquireProcessing(): boolean {
  if (_processing) return false;
  _processing = true;
  return true;
}

/**
 * Adds a mutation to the offline queue with intelligent deduplication.
 *
 * Deduplication rules:
 * - update on a pending create → merges payload into the create entry
 * - update/toggle on same item → replaces the existing entry
 * - delete on any item → removes all pending mutations for that item
 *
 * @param mutation - The mutation to enqueue (id and timestamp auto-generated).
 */
export function enqueueMutation(
  mutation: Omit<PendingMutation, 'id' | 'timestamp' | 'retryCount' | 'lastAttempt'>,
): void {
  const queue = getQueue();

  // Deduplicate: for toggle/update on the same item, replace the existing entry
  if ((mutation.type === 'toggle' || mutation.type === 'update') && mutation.taskId) {
    // Merge update into pending create (create-then-update optimization)
    const createIdx = queue.findIndex(
      (m) =>
        m.type === 'create' && m.taskId === mutation.taskId && m.collection === mutation.collection,
    );
    if (createIdx !== -1 && mutation.type === 'update') {
      queue[createIdx] = {
        ...queue[createIdx],
        payload: { ...queue[createIdx].payload, ...mutation.payload },
        timestamp: Date.now(),
      };
      storage.set(QUEUE_KEY, JSON.stringify(queue));
      return;
    }

    const existingIdx = queue.findIndex(
      (m) =>
        m.type === mutation.type &&
        m.taskId === mutation.taskId &&
        m.collection === mutation.collection,
    );
    if (existingIdx !== -1) {
      queue[existingIdx] = {
        ...queue[existingIdx],
        payload: mutation.payload,
        timestamp: Date.now(),
      };
      storage.set(QUEUE_KEY, JSON.stringify(queue));
      return;
    }
  }

  // Guard: remove a pending update/toggle if the same item is being deleted
  if (mutation.type === 'delete' && mutation.taskId) {
    const filtered = queue.filter(
      (m) => !(m.taskId === mutation.taskId && m.collection === mutation.collection),
    );
    filtered.push({
      ...mutation,
      id: `mut-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      timestamp: Date.now(),
      retryCount: 0,
      lastAttempt: 0,
    });
    storage.set(QUEUE_KEY, JSON.stringify(filtered));
    return;
  }

  const entry: PendingMutation = {
    ...mutation,
    id: `mut-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    timestamp: Date.now(),
    retryCount: 0,
    lastAttempt: 0,
  };
  queue.push(entry);
  storage.set(QUEUE_KEY, JSON.stringify(queue));
}

export function getQueue(): PendingMutation[] {
  const raw = storage.getString(QUEUE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    const result = queueSchema.safeParse(parsed);
    if (!result.success) {
      // Queue data is corrupted — clear it and start fresh
      storage.delete(QUEUE_KEY);
      return [];
    }
    return result.data as PendingMutation[];
  } catch {
    storage.delete(QUEUE_KEY);
    return [];
  }
}

export function removeMutation(id: string): void {
  const queue = getQueue().filter((m) => m.id !== id);
  storage.set(QUEUE_KEY, JSON.stringify(queue));
}

export function clearQueue(): void {
  storage.delete(QUEUE_KEY);
}

/**
 * Computes the backoff delay for a mutation based on its retry count.
 * Uses exponential backoff: 1s, 2s, 4s, 8s, ... capped at 60s.
 */
export function getBackoffDelay(retryCount: number): number {
  return Math.min(1000 * Math.pow(2, retryCount), 60000);
}

/**
 * Returns true if the mutation's backoff delay has not yet elapsed
 * since its last attempt, meaning it should be skipped for now.
 */
export function shouldSkipForBackoff(mutation: PendingMutation): boolean {
  if (mutation.retryCount === 0 || mutation.lastAttempt === 0) return false;
  const delay = getBackoffDelay(mutation.retryCount);
  return Date.now() - mutation.lastAttempt < delay;
}

/**
 * Records a failed attempt for a mutation, incrementing its retry count
 * and updating its lastAttempt timestamp.
 */
export function recordMutationFailure(mutationId: string): void {
  const queue = getQueue();
  const idx = queue.findIndex((m) => m.id === mutationId);
  if (idx === -1) return;
  queue[idx] = {
    ...queue[idx],
    retryCount: queue[idx].retryCount + 1,
    lastAttempt: Date.now(),
  };
  storage.set(QUEUE_KEY, JSON.stringify(queue));
}

/**
 * Compresses the queue by merging multiple consecutive update mutations
 * for the same collection+document into a single update (keeping the latest).
 * Preserves ordering and does not touch create/delete/toggle mutations.
 * @returns A compressed copy of the queue (does NOT persist — caller decides).
 */
export function compressQueue(queue: PendingMutation[]): PendingMutation[] {
  // Track the last update index for each collection+taskId combo
  const lastUpdateIndex = new Map<string, number>();

  // First pass: find the last update for each document
  for (let i = 0; i < queue.length; i++) {
    const m = queue[i];
    if (m.type === 'update' && m.taskId) {
      const key = `${m.collection}:${m.taskId}`;
      lastUpdateIndex.set(key, i);
    }
  }

  // Second pass: merge earlier updates into the last one and skip them
  const mergedPayloads = new Map<string, Record<string, unknown>>();
  const skipIndices = new Set<number>();

  for (let i = 0; i < queue.length; i++) {
    const m = queue[i];
    if (m.type !== 'update' || !m.taskId) continue;

    const key = `${m.collection}:${m.taskId}`;
    const lastIdx = lastUpdateIndex.get(key);
    if (lastIdx === undefined || lastIdx === i) {
      // This is the only or last update — apply any accumulated merges
      const accumulated = mergedPayloads.get(key);
      if (accumulated) {
        queue[i] = {
          ...queue[i],
          payload: { ...accumulated, ...(queue[i].payload as Record<string, unknown>) },
        };
      }
      continue;
    }

    // Earlier update — accumulate its payload and mark for removal
    const existing = mergedPayloads.get(key) ?? {};
    mergedPayloads.set(key, { ...existing, ...(m.payload as Record<string, unknown>) });
    skipIndices.add(i);
  }

  return queue.filter((_, i) => !skipIndices.has(i));
}

/**
 * Removes mutations older than 7 days to prevent stale data accumulation.
 * Should be called periodically (e.g., on app foreground).
 * Logs purged mutations as warnings for dead-letter tracking in Sentry.
 * @returns The number of purged entries.
 */
const STALE_THRESHOLD_MS = 7 * 24 * 60 * 60 * 1000;

export function purgeStale(): number {
  const queue = getQueue();
  const now = Date.now();
  const fresh: PendingMutation[] = [];
  const stale: PendingMutation[] = [];

  for (const m of queue) {
    if (now - m.timestamp < STALE_THRESHOLD_MS) {
      fresh.push(m);
    } else {
      stale.push(m);
    }
  }

  if (stale.length > 0) {
    for (const m of stale) {
      logger.warn('Purging expired offline mutation', {
        type: m.type,
        collection: m.collection,
        id: m.id,
        taskId: m.taskId,
        age: Math.round((now - m.timestamp) / (1000 * 60 * 60)),
        retryCount: m.retryCount,
      });
    }
    storage.set(QUEUE_KEY, JSON.stringify(fresh));
  }
  return stale.length;
}
