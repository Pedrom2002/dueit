import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { createSafeStorage } from '@/src/utils/storage';
import { isQuietHoursActive } from '@/src/utils/quietHours';
import { logger } from '@/src/utils/logger';

const storage = createSafeStorage({ id: 'dueit-daily-briefing' });
const LAST_BRIEFING_KEY = 'last_briefing_date';
const BRIEFING_HOUR = 8; // 8 AM

/** Schedule the daily morning briefing notification. */
export async function scheduleDailyBriefing(
  userName: string,
  todayTaskCount: number,
  partnerTaskCount: number,
  streakDays: number,
  t: (key: string, opts?: Record<string, unknown>) => string,
): Promise<void> {
  if (Platform.OS === 'web') return;

  // Check if already sent today
  const today = new Date().toISOString().split('T')[0];
  const lastBriefing = storage.getString(LAST_BRIEFING_KEY);
  if (lastBriefing === today) return;

  // Check quiet hours
  const briefingTime = new Date();
  briefingTime.setHours(BRIEFING_HOUR, 0, 0, 0);
  if (isQuietHoursActive(briefingTime)) return;

  try {
    const body = buildBriefingBody(userName, todayTaskCount, partnerTaskCount, streakDays, t);

    await Notifications.scheduleNotificationAsync({
      content: {
        title: t('notifications.dailyBriefingTitle'),
        body,
        data: { type: 'daily_briefing' },
        sound: true,
        categoryIdentifier: 'DAILY_BRIEFING',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: briefingTime.getTime() > Date.now() ? briefingTime : new Date(Date.now() + 1000),
        channelId: 'weekly-summary',
      },
    });

    storage.set(LAST_BRIEFING_KEY, today);
  } catch (err) {
    logger.warn('Failed to schedule daily briefing', err);
  }
}

function buildBriefingBody(
  userName: string,
  todayCount: number,
  partnerCount: number,
  streakDays: number,
  t: (key: string, opts?: Record<string, unknown>) => string,
): string {
  const parts: string[] = [];

  // Greeting
  const hour = new Date().getHours();
  const greetingKey =
    hour < 12 ? 'greeting.morning' : hour < 18 ? 'greeting.afternoon' : 'greeting.evening';
  parts.push(`${t(greetingKey)}, ${userName}!`);

  // Task counts
  if (todayCount === 0) {
    parts.push(t('notifications.noTasksToday'));
  } else {
    parts.push(t('notifications.tasksToday', { count: todayCount }));
  }

  if (partnerCount > 0) {
    parts.push(t('notifications.partnerTasks', { count: partnerCount }));
  }

  // Streak
  if (streakDays >= 3) {
    parts.push(`🔥 ${t('notifications.streakMessage', { days: streakDays })}`);
  }

  return parts.join(' ');
}

/** Schedule a weekly summary notification for Sunday evening. */
export async function scheduleWeeklySummary(
  completedThisWeek: number,
  userName: string,
  partnerName: string,
  userCompleted: number,
  partnerCompleted: number,
  t: (key: string, opts?: Record<string, unknown>) => string,
): Promise<void> {
  if (Platform.OS === 'web') return;

  const now = new Date();
  // Only schedule on Sunday after 6pm
  if (now.getDay() !== 0 || now.getHours() < 18) return;

  const weekKey = `weekly_${now.toISOString().split('T')[0]}`;
  if (storage.getString('last_weekly') === weekKey) return;

  try {
    const body = [
      `${t('notifications.weeklySummaryIntro', { count: completedThisWeek })}`,
      `${userName}: ${userCompleted} | ${partnerName}: ${partnerCompleted}`,
      completedThisWeek > 20 ? t('notifications.weeklyGreat') : t('notifications.weeklyKeepGoing'),
    ].join('\n');

    await Notifications.scheduleNotificationAsync({
      content: {
        title: t('notifications.weeklySummaryTitle'),
        body,
        data: { type: 'weekly_summary' },
        sound: true,
        categoryIdentifier: 'WEEKLY_SUMMARY',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: new Date(Date.now() + 1000),
        channelId: 'weekly-summary',
      },
    });

    storage.set('last_weekly', weekKey);
  } catch (err) {
    logger.warn('Failed to schedule weekly summary', err);
  }
}
