/**
 * Processes the offline mutation queue when connectivity returns.
 * Replays mutations in order and removes them after success.
 * Supports tasks, shopping, notes, and events.
 */
import { useEffect } from 'react';
import { useNetworkStore } from './useNetworkState';
import {
  getQueue,
  removeMutation,
  tryAcquireProcessing,
  setProcessing,
  shouldSkipForBackoff,
  recordMutationFailure,
  compressQueue,
  type PendingMutation,
} from '@/src/utils/offlineMutationQueue';
import * as taskService from '@/src/services/taskService';
import * as shoppingService from '@/src/services/shoppingService';
import * as noteService from '@/src/services/noteService';
import * as eventService from '@/src/services/eventService';
import { logger } from '@/src/utils/logger';
import { trackEvent } from '@/src/utils/analytics';
import type { Task, ShoppingItem, SharedNote, CalendarEvent } from '@/src/types';

async function executeMutation(mutation: PendingMutation): Promise<void> {
  switch (mutation.collection) {
    case 'tasks':
      return executeTaskMutation(mutation);
    case 'shopping':
      return executeShoppingMutation(mutation);
    case 'notes':
      return executeNoteMutation(mutation);
    case 'events':
      return executeEventMutation(mutation);
  }
}

async function executeTaskMutation(mutation: PendingMutation): Promise<void> {
  const payload = mutation.payload as Partial<Task>;
  switch (mutation.type) {
    case 'create':
      await taskService.createTask(
        mutation.coupleId,
        payload as Parameters<typeof taskService.createTask>[1],
      );
      break;
    case 'update':
      if (mutation.taskId)
        await taskService.updateTask(mutation.coupleId, mutation.taskId, payload);
      break;
    case 'delete':
      if (mutation.taskId) await taskService.deleteTask(mutation.coupleId, mutation.taskId);
      break;
    case 'toggle':
      if (mutation.taskId) {
        await taskService.toggleTaskComplete(
          mutation.coupleId,
          mutation.taskId,
          payload.completedBy ?? '',
          payload.status ?? 'pending',
        );
      }
      break;
  }
}

async function executeShoppingMutation(mutation: PendingMutation): Promise<void> {
  const payload = mutation.payload as Partial<ShoppingItem>;
  switch (mutation.type) {
    case 'create':
      await shoppingService.createShoppingItem(
        mutation.coupleId,
        payload as Parameters<typeof shoppingService.createShoppingItem>[1],
      );
      break;
    case 'delete':
      if (mutation.taskId)
        await shoppingService.deleteShoppingItem(mutation.coupleId, mutation.taskId);
      break;
    case 'toggle':
      if (mutation.taskId)
        await shoppingService.toggleItemCheck(
          mutation.coupleId,
          mutation.taskId,
          payload.checked ?? false,
          payload.checkedBy ?? '',
        );
      break;
  }
}

async function executeNoteMutation(mutation: PendingMutation): Promise<void> {
  const payload = mutation.payload as Partial<SharedNote>;
  switch (mutation.type) {
    case 'create':
      await noteService.createNote(
        mutation.coupleId,
        payload as Parameters<typeof noteService.createNote>[1],
      );
      break;
    case 'update':
      if (mutation.taskId)
        await noteService.updateNote(mutation.coupleId, mutation.taskId, payload);
      break;
    case 'delete':
      if (mutation.taskId) await noteService.deleteNote(mutation.coupleId, mutation.taskId);
      break;
  }
}

async function executeEventMutation(mutation: PendingMutation): Promise<void> {
  const payload = mutation.payload as Partial<CalendarEvent>;
  switch (mutation.type) {
    case 'create':
      await eventService.createEvent(
        mutation.coupleId,
        payload as Parameters<typeof eventService.createEvent>[1],
      );
      break;
    case 'update':
      if (mutation.taskId)
        await eventService.updateEvent(mutation.coupleId, mutation.taskId, payload);
      break;
    case 'delete':
      if (mutation.taskId) await eventService.deleteEvent(mutation.coupleId, mutation.taskId);
      break;
  }
}

export function useOfflineSync() {
  const isConnected = useNetworkStore((s) => s.isConnected);

  useEffect(() => {
    if (!isConnected) return;

    async function processQueue() {
      // Mutex: atomic check-and-set prevents concurrent queue processing
      if (!tryAcquireProcessing()) return;

      try {
        const rawQueue = getQueue();
        if (rawQueue.length === 0) return;

        // Compress queue: merge multiple updates for the same document
        const queue = compressQueue(rawQueue);

        logger.info('Processing offline mutation queue', {
          count: queue.length,
          compressed: rawQueue.length - queue.length,
        });

        let synced = 0;
        let consecutiveFailures = 0;
        const MAX_CONSECUTIVE_FAILURES = 3;
        const STALE_THRESHOLD_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

        for (const mutation of queue) {
          // Discard stale mutations older than 7 days
          if (Date.now() - mutation.timestamp > STALE_THRESHOLD_MS) {
            logger.warn('Discarding stale offline mutation', { mutationId: mutation.id });
            removeMutation(mutation.id);
            continue;
          }

          // Skip mutations still in backoff period
          if (shouldSkipForBackoff(mutation)) {
            continue;
          }

          try {
            await executeMutation(mutation);
            removeMutation(mutation.id);
            synced++;
            consecutiveFailures = 0;
          } catch (err) {
            consecutiveFailures++;
            recordMutationFailure(mutation.id);
            logger.error('Failed to sync offline mutation', err, {
              mutationId: mutation.id,
              collection: mutation.collection,
              attempt: consecutiveFailures,
              retryCount: mutation.retryCount + 1,
            });

            if (consecutiveFailures >= MAX_CONSECUTIVE_FAILURES) {
              logger.warn('Too many consecutive failures, will retry on next connectivity change');
              break;
            }
          }
        }
        if (synced > 0) {
          trackEvent('offline_sync_completed', { count: synced });
        }
      } finally {
        setProcessing(false);
      }
    }

    processQueue();
  }, [isConnected]);
}
