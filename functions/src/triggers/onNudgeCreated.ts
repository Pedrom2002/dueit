import { onDocumentCreated } from 'firebase-functions/v2/firestore';
import { logger } from 'firebase-functions/v2';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';

interface NudgeDoc {
  fromUserId: string;
  toUserId: string;
  taskTitle?: string;
  coupleId?: string;
}

const NUDGES_PER_RECIPIENT_PER_DAY = 10;

/**
 * Deliver nudges as push. The client creates nudges doc; this function
 * relays it to FCM so the partner gets a notification even if the nudger
 * isn't online.
 */
export const onNudgeCreatedPush = onDocumentCreated(
  {
    document: 'nudges/{nudgeId}',
    region: 'europe-west1',
  },
  async (event) => {
    const nudge = event.data?.data() as NudgeDoc | undefined;
    if (!nudge) return;

    const db = getFirestore();
    const [fromUser, toUser] = await Promise.all([
      db.collection('users').doc(nudge.fromUserId).get(),
      db.collection('users').doc(nudge.toUserId).get(),
    ]);

    const fcmToken = toUser.data()?.fcmToken;
    if (!fcmToken) return;

    // Per-recipient cap: count nudges the recipient has received in the last
    // 24 h. If they're at the limit, swallow silently (the nudge doc already
    // exists so the sender sees it in-app — no push goes out).
    const since = Timestamp.fromMillis(Date.now() - 24 * 60 * 60 * 1000);
    const recent = await db
      .collection('nudges')
      .where('toUserId', '==', nudge.toUserId)
      .where('createdAt', '>', since)
      .count()
      .get();
    if (recent.data().count > NUDGES_PER_RECIPIENT_PER_DAY) {
      logger.info('onNudgeCreatedPush: recipient cap reached, dropping push', {
        toUserId: nudge.toUserId,
        recentCount: recent.data().count,
      });
      return;
    }

    const fromName = (fromUser.data()?.displayName as string | undefined) ?? '';

    try {
      // Data-only payload — no task title on the lock screen. App resolves
      // a localized "Your partner nudged you" string and loads the title
      // after biometric unlock.
      await getMessaging().send({
        token: fcmToken,
        data: {
          type: 'nudge',
          nudgeId: event.params.nudgeId,
          coupleId: nudge.coupleId ?? '',
          fromName,
        },
        android: { priority: 'high' },
        apns: {
          headers: { 'apns-priority': '5' },
          payload: { aps: { 'content-available': 1 } },
        },
      });
    } catch (err) {
      logger.warn('onNudgeCreatedPush: send failed', { error: String(err) });
    }
  },
);
