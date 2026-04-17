import { onSchedule } from 'firebase-functions/v2/scheduler';
import { logger } from 'firebase-functions/v2';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';

/**
 * Deletes expired invite codes (older than 7 days).
 * The Firestore rules already refuse reads after 7 days, but the docs keep
 * piling up. Runs daily at 03:00 UTC.
 */
export const cleanupInviteCodes = onSchedule(
  {
    schedule: 'every day 03:00',
    timeZone: 'UTC',
    region: 'europe-west1',
    retryCount: 1,
  },
  async () => {
    const db = getFirestore();
    const cutoff = Timestamp.fromMillis(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const snap = await db
      .collection('inviteCodes')
      .where('createdAt', '<', cutoff)
      .limit(500)
      .get();

    if (snap.empty) {
      logger.info('cleanupInviteCodes: nothing to delete');
      return;
    }

    const batch = db.batch();
    snap.docs.forEach((doc) => batch.delete(doc.ref));
    await batch.commit();

    logger.info('cleanupInviteCodes: deleted', { count: snap.size });
  },
);

/**
 * Deletes nudges older than 30 days. They are informational and shouldn't
 * live forever.
 */
export const cleanupOldNudges = onSchedule(
  {
    schedule: 'every day 03:15',
    timeZone: 'UTC',
    region: 'europe-west1',
    retryCount: 1,
  },
  async () => {
    const db = getFirestore();
    const cutoff = Timestamp.fromMillis(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const snap = await db.collection('nudges').where('createdAt', '<', cutoff).limit(500).get();

    if (snap.empty) {
      logger.info('cleanupOldNudges: nothing to delete');
      return;
    }

    const batch = db.batch();
    snap.docs.forEach((doc) => batch.delete(doc.ref));
    await batch.commit();

    logger.info('cleanupOldNudges: deleted', { count: snap.size });
  },
);
