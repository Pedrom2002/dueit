import { onSchedule } from 'firebase-functions/v2/scheduler';
import { logger } from 'firebase-functions/v2';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';

/**
 * Sends the morning briefing push at 08:00 in the user's own timezone.
 *
 * Runs every 15 min and picks users whose local hour window just crossed 08:00.
 * Why server-side: the in-app scheduler only fires when the user opens the
 * app — so if they don't, they never see it.
 */
export const sendDailyBriefing = onSchedule(
  {
    schedule: 'every 15 minutes',
    region: 'europe-west1',
    retryCount: 0,
  },
  async () => {
    const db = getFirestore();
    const now = new Date();

    // Find users whose local time is in [08:00, 08:14].
    // Users doc has `timezone: 'Europe/Lisbon'` and `fcmToken`.
    const usersSnap = await db
      .collection('users')
      .where('fcmToken', '!=', null)
      .select('fcmToken', 'timezone', 'coupleId', 'displayName')
      .get();

    const messages: { token: string; data: Record<string, string> }[] = [];

    for (const doc of usersSnap.docs) {
      const user = doc.data() as {
        fcmToken?: string;
        timezone?: string;
        coupleId?: string;
        displayName?: string;
      };
      if (!user.fcmToken || !user.timezone || !user.coupleId) continue;

      const localHour = getLocalHour(now, user.timezone);
      const localMinute = getLocalMinute(now, user.timezone);
      if (localHour !== 8 || localMinute >= 15) continue;

      const counts = await getTodayCounts(db, user.coupleId, doc.id);

      messages.push({
        token: user.fcmToken,
        // Data-only: the app localizes and fills counts on receipt.
        data: {
          type: 'daily_briefing',
          total: String(counts.total),
          overdue: String(counts.overdue),
        },
      });
    }

    if (messages.length === 0) {
      logger.info('sendDailyBriefing: no users in window');
      return;
    }

    const res = await getMessaging().sendEach(messages);
    logger.info('sendDailyBriefing: sent', {
      success: res.successCount,
      failure: res.failureCount,
    });
  },
);

function getLocalHour(date: Date, timezone: string): number {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    hour12: false,
    timeZone: timezone,
  });
  return parseInt(fmt.format(date), 10);
}

function getLocalMinute(date: Date, timezone: string): number {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    minute: '2-digit',
    timeZone: timezone,
  });
  return parseInt(fmt.format(date), 10);
}

async function getTodayCounts(
  db: FirebaseFirestore.Firestore,
  coupleId: string,
  userId: string,
): Promise<{ total: number; overdue: number }> {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);

  const tasks = await db
    .collection('couples')
    .doc(coupleId)
    .collection('tasks')
    .where('status', 'in', ['pending', 'in_progress'])
    .where('dueDate', '<', Timestamp.fromDate(end))
    .get();

  let total = 0;
  let overdue = 0;
  for (const doc of tasks.docs) {
    const t = doc.data();
    if (t.assignedTo && t.assignedTo !== userId) continue;
    total += 1;
    if (t.dueDate && t.dueDate.toDate() < start) overdue += 1;
  }
  return { total, overdue };
}
