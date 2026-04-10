import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { logger } from '@/src/utils/logger';
import { createSafeStorage } from '@/src/utils/storage';
import { isQuietHoursActive } from '@/src/utils/quietHours';
import type { Task } from '@/src/types';

// ── Notification aggregation ────────────────────────────────────────

export interface PendingNotification {
  id: string;
  title: string;
  body: string;
  scheduledFor: Date;
  taskId?: string;
}

/** Notifications scheduled within this window are merged into one summary. */
export const AGGREGATION_WINDOW_MS = 5 * 60 * 1000; // 5 minutes

/**
 * Groups notifications that fall within `AGGREGATION_WINDOW_MS` of each other
 * and merges each group into a single summary notification.
 *
 * Uses a greedy sliding-window approach: the first notification in each group
 * anchors the window and every subsequent notification whose `scheduledFor` is
 * within the window of the *previous* notification joins the same group.
 */
export function aggregateNotifications(
  notifications: PendingNotification[],
  t?: (key: string, opts?: Record<string, unknown>) => string,
): PendingNotification[] {
  if (notifications.length <= 1) return notifications;

  // Sort by scheduled time
  const sorted = [...notifications].sort(
    (a, b) => a.scheduledFor.getTime() - b.scheduledFor.getTime(),
  );

  const groups: PendingNotification[][] = [];
  let currentGroup: PendingNotification[] = [sorted[0]];

  for (let i = 1; i < sorted.length; i++) {
    const prev = currentGroup[currentGroup.length - 1];
    if (sorted[i].scheduledFor.getTime() - prev.scheduledFor.getTime() <= AGGREGATION_WINDOW_MS) {
      currentGroup.push(sorted[i]);
    } else {
      groups.push(currentGroup);
      currentGroup = [sorted[i]];
    }
  }
  groups.push(currentGroup);

  // Merge groups with more than one notification into a summary
  return groups.map((group) => {
    if (group.length === 1) return group[0];

    const title = t
      ? t('notifications.aggregatedTitle', { count: group.length })
      : `${group.length} tasks need attention`;

    const body = t
      ? t('notifications.aggregatedBody', {
          tasks: group.map((n) => n.title).join(', '),
        })
      : group.map((n) => n.title).join(', ');

    return {
      id: group[0].id,
      title,
      body,
      scheduledFor: group[0].scheduledFor,
    };
  });
}

// Persist scheduled notification IDs so they survive app restarts
const storage = createSafeStorage({ id: 'dueit-notification-ids' });
const PREFIX = 'notif:';

function getScheduledId(taskId: string): string | undefined {
  return storage.getString(`${PREFIX}${taskId}`) || undefined;
}

function setScheduledId(taskId: string, notifId: string): void {
  storage.set(`${PREFIX}${taskId}`, notifId);
}

function removeScheduledId(taskId: string): void {
  storage.delete(`${PREFIX}${taskId}`);
}

/**
 * Computes the trigger date for a task reminder.
 * Returns null if the task has no dueDate, dueTime, or reminderMinutesBefore.
 */
function computeTriggerDate(task: Task): Date | null {
  if (!task.dueDate || task.dueTime == null || task.reminderMinutesBefore == null) return null;

  const [hours, minutes] = task.dueTime.split(':').map(Number);
  const trigger = new Date(task.dueDate);
  trigger.setHours(hours, minutes, 0, 0);

  // Subtract reminder offset
  trigger.setMinutes(trigger.getMinutes() - task.reminderMinutesBefore);

  // Don't schedule if the trigger is in the past
  if (trigger.getTime() <= Date.now()) return null;

  return trigger;
}

/**
 * Schedules a local notification reminder for a task.
 * Cancels any existing reminder for this task first.
 */
export async function scheduleTaskReminder(
  task: Task,
  t: (key: string, opts?: Record<string, string>) => string,
): Promise<void> {
  if (Platform.OS === 'web') return;

  // Cancel existing reminder for this task
  await cancelTaskReminder(task.id);

  const triggerDate = computeTriggerDate(task);
  if (!triggerDate) return;

  // Respect quiet hours
  if (isQuietHoursActive(triggerDate)) return;

  try {
    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: t('notifications.taskDueTitle'),
        body: t('notifications.taskDueBody', { task: task.title, time: task.dueTime! }),
        data: { taskId: task.id },
        sound: true,
        categoryIdentifier: 'TASK_REMINDER',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: triggerDate,
        channelId: 'task-reminders',
      },
    });
    setScheduledId(task.id, id);
  } catch (err) {
    logger.warn('Failed to schedule notification', err);
  }
}

/**
 * Cancels a scheduled reminder for a task.
 */
export async function cancelTaskReminder(taskId: string): Promise<void> {
  if (Platform.OS === 'web') return;

  const notificationId = getScheduledId(taskId);
  if (notificationId) {
    try {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
    } catch {
      // Notification may already have fired
    }
    removeScheduledId(taskId);
  }
}
