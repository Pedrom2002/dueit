/**
 * Hook for syncing tasks with the device's native calendar.
 * Uses expo-calendar for read/write access.
 */
import { useCallback, useState } from 'react';
import { Platform } from 'react-native';
import * as Calendar from 'expo-calendar';
import { logger } from '@/src/utils/logger';
import { createSafeStorage } from '@/src/utils/storage';
import type { Task } from '@/src/types';

const storage = createSafeStorage({ id: 'dueit-calendar-sync' });
const CALENDAR_ID_KEY = 'dueit_calendar_id';
const SYNC_MAP_PREFIX = 'cal_event:';

export function useCalendarSync() {
  const [isSyncing, setIsSyncing] = useState(false);

  /**
   * Request calendar permissions.
   */
  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (Platform.OS === 'web') return false;
    const { status } = await Calendar.requestCalendarPermissionsAsync();
    return status === 'granted';
  }, []);

  /**
   * Get or create the Dueit calendar on the device.
   */
  const getOrCreateCalendar = useCallback(async (): Promise<string | null> => {
    const cached = storage.getString(CALENDAR_ID_KEY);
    if (cached) {
      // Verify it still exists
      try {
        const calendars = await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);
        if (calendars.some((c) => c.id === cached)) return cached;
      } catch {
        /* calendar was deleted */
      }
    }

    try {
      const defaultCalendarSource =
        Platform.OS === 'ios'
          ? (await Calendar.getDefaultCalendarAsync())?.source
          : { isLocalAccount: true, name: 'Dueit', type: Calendar.CalendarType.LOCAL };

      if (!defaultCalendarSource) return null;

      const calendarId = await Calendar.createCalendarAsync({
        title: 'Dueit Tasks',
        color: '#FF6B6B',
        entityType: Calendar.EntityTypes.EVENT,
        sourceId: (defaultCalendarSource as any).id,
        source: defaultCalendarSource as any,
        name: 'dueit-tasks',
        ownerAccount: 'personal',
        accessLevel: Calendar.CalendarAccessLevel.OWNER,
      });

      storage.set(CALENDAR_ID_KEY, calendarId);
      return calendarId;
    } catch (err) {
      logger.warn('Failed to create calendar', { error: String(err) });
      return null;
    }
  }, []);

  /**
   * Sync a single task to the device calendar.
   */
  const syncTask = useCallback(
    async (task: Task): Promise<void> => {
      if (!task.dueDate) return;

      const calendarId = await getOrCreateCalendar();
      if (!calendarId) return;

      const [hours, minutes] = task.dueTime ? task.dueTime.split(':').map(Number) : [9, 0];

      const startDate = new Date(task.dueDate);
      startDate.setHours(hours, minutes, 0, 0);
      const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // 1 hour duration

      const existingEventId = storage.getString(`${SYNC_MAP_PREFIX}${task.id}`);

      try {
        if (existingEventId) {
          await Calendar.updateEventAsync(existingEventId, {
            title: task.title,
            startDate,
            endDate,
            notes: task.description,
          });
        } else {
          const eventId = await Calendar.createEventAsync(calendarId, {
            title: task.title,
            startDate,
            endDate,
            notes: task.description,
            alarms:
              task.reminderMinutesBefore != null
                ? [{ relativeOffset: -task.reminderMinutesBefore }]
                : [],
          });
          storage.set(`${SYNC_MAP_PREFIX}${task.id}`, eventId);
        }
      } catch (err) {
        logger.warn('Failed to sync task to calendar', { error: String(err), taskId: task.id });
      }
    },
    [getOrCreateCalendar],
  );

  /**
   * Remove a task from the device calendar.
   */
  const unsyncTask = useCallback(async (taskId: string): Promise<void> => {
    const eventId = storage.getString(`${SYNC_MAP_PREFIX}${taskId}`);
    if (!eventId) return;

    try {
      await Calendar.deleteEventAsync(eventId);
      storage.delete(`${SYNC_MAP_PREFIX}${taskId}`);
    } catch {
      // Event may already be deleted
      storage.delete(`${SYNC_MAP_PREFIX}${taskId}`);
    }
  }, []);

  /**
   * Sync all tasks with due dates to the device calendar.
   */
  const syncAllTasks = useCallback(
    async (tasks: Task[]): Promise<number> => {
      const hasPermission = await requestPermission();
      if (!hasPermission) return 0;

      setIsSyncing(true);
      let synced = 0;

      try {
        for (const task of tasks) {
          if (task.dueDate && task.status !== 'completed') {
            await syncTask(task);
            synced++;
          }
        }
      } finally {
        setIsSyncing(false);
      }

      return synced;
    },
    [requestPermission, syncTask],
  );

  return {
    isSyncing,
    requestPermission,
    syncTask,
    unsyncTask,
    syncAllTasks,
  };
}
