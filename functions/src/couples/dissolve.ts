import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { logger } from 'firebase-functions/v2';
import { getFirestore, FieldValue, Timestamp } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

const DISSOLUTION_GRACE_DAYS = 30;

/**
 * Callable function a member invokes to dissolve the couple.
 *
 * Effects:
 *   1. Sets `couples/{id}.status = 'dissolved'` and stamps `dissolvedAt`.
 *   2. Clears `coupleId` from both users' profile docs — this also triggers
 *      `syncCoupleClaim` to revoke their storage access via custom claim.
 *   3. A scheduled purge job (`purgeDissolvedCouples`) deletes all couple
 *      subcollections after the grace period so either partner has time to
 *      export their data via GDPR flow.
 */
export const dissolveCouple = onCall({ region: 'europe-west1' }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) {
    throw new HttpsError('unauthenticated', 'Sign-in required.');
  }
  const coupleId = req.data?.coupleId;
  if (typeof coupleId !== 'string' || coupleId.length === 0) {
    throw new HttpsError('invalid-argument', 'coupleId is required.');
  }

  const db = getFirestore();
  const coupleRef = db.doc(`couples/${coupleId}`);
  const coupleSnap = await coupleRef.get();
  if (!coupleSnap.exists) {
    throw new HttpsError('not-found', 'Couple not found.');
  }
  const couple = coupleSnap.data() as { user1Id: string; user2Id?: string };
  if (couple.user1Id !== uid && couple.user2Id !== uid) {
    throw new HttpsError('permission-denied', 'Not a member of this couple.');
  }

  const memberIds = [couple.user1Id, couple.user2Id].filter(
    (id): id is string => typeof id === 'string',
  );

  const batch = db.batch();
  batch.update(coupleRef, {
    status: 'dissolved',
    dissolvedAt: FieldValue.serverTimestamp(),
    dissolvedBy: uid,
  });
  for (const memberId of memberIds) {
    batch.update(db.doc(`users/${memberId}`), { coupleId: FieldValue.delete() });
  }
  await batch.commit();

  // Best-effort: force the users' ID tokens to refresh so the stale
  // custom claim is no longer usable.
  await Promise.all(
    memberIds.map((id) =>
      getAuth()
        .revokeRefreshTokens(id)
        .catch((err) => logger.warn('revokeRefreshTokens failed', { error: String(err), id })),
    ),
  );

  logger.info('dissolveCouple: done', { coupleId, members: memberIds.length });
  return { status: 'dissolved', purgeAfterDays: DISSOLUTION_GRACE_DAYS };
});

/**
 * Scheduled cleanup: purges couples that have been in `dissolved` state
 * for longer than the grace period. Intentionally destructive — only runs
 * on dissolved couples, never on active/pending ones.
 */
export const purgeDissolvedCouples = onSchedule(
  {
    schedule: 'every day 04:00',
    timeZone: 'UTC',
    region: 'europe-west1',
    retryCount: 1,
  },
  async () => {
    const db = getFirestore();
    const cutoff = Timestamp.fromMillis(Date.now() - DISSOLUTION_GRACE_DAYS * 24 * 60 * 60 * 1000);

    const snap = await db
      .collection('couples')
      .where('status', '==', 'dissolved')
      .where('dissolvedAt', '<', cutoff)
      .limit(20)
      .get();

    if (snap.empty) {
      logger.info('purgeDissolvedCouples: nothing to purge');
      return;
    }

    for (const doc of snap.docs) {
      try {
        await db.recursiveDelete(doc.ref);
        logger.info('purgeDissolvedCouples: deleted', { coupleId: doc.id });
      } catch (err) {
        logger.error('purgeDissolvedCouples: delete failed', {
          coupleId: doc.id,
          error: String(err),
        });
      }
    }
  },
);
