import { onDocumentUpdated } from 'firebase-functions/v2/firestore';
import { logger } from 'firebase-functions/v2';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

interface TaskDoc {
  status?: string;
  priority?: string;
  completedBy?: string;
}

const XP_BY_PRIORITY: Record<string, number> = {
  none: 10,
  low: 12,
  medium: 15,
  high: 20,
  urgent: 25,
};

// Hard aggregate caps (defence-in-depth against runaway writes).
const MAX_TOTAL_XP = 10_000_000;
const MAX_LEVEL = 100;

/**
 * Awards XP on the canonical `couples/{coupleId}/meta/xp` document when a
 * task transitions into `completed`. Reverts XP when a completed task is
 * re-opened. Runs server-side so clients cannot inflate their scores.
 *
 * Level curve: level N requires N * 100 XP (same as xpService.calculateLevel).
 */
export const onTaskCompletedAwardXp = onDocumentUpdated(
  {
    document: 'couples/{coupleId}/tasks/{taskId}',
    region: 'europe-west1',
  },
  async (event) => {
    const before = event.data?.before.data() as TaskDoc | undefined;
    const after = event.data?.after.data() as TaskDoc | undefined;
    if (!before || !after) return;

    const becameCompleted = before.status !== 'completed' && after.status === 'completed';
    const wasReopened = before.status === 'completed' && after.status !== 'completed';
    if (!becameCompleted && !wasReopened) return;

    const coupleId = event.params.coupleId;
    const xp = XP_BY_PRIORITY[after.priority ?? 'none'] ?? XP_BY_PRIORITY.none;
    const delta = becameCompleted ? xp : -xp;

    const db = getFirestore();
    const metaRef = db.doc(`couples/${coupleId}/meta/xp`);

    try {
      await db.runTransaction(async (tx) => {
        const snap = await tx.get(metaRef);
        const prevTotal = (snap.exists ? (snap.data()?.totalXP as number | undefined) : 0) ?? 0;
        const nextTotal = Math.max(0, Math.min(prevTotal + delta, MAX_TOTAL_XP));
        const nextLevel = Math.min(computeLevel(nextTotal), MAX_LEVEL);

        tx.set(
          metaRef,
          {
            totalXP: nextTotal,
            level: nextLevel,
            updatedAt: FieldValue.serverTimestamp(),
          },
          { merge: true },
        );
      });

      logger.info('awardXp: applied', { coupleId, delta });
    } catch (err) {
      logger.error('awardXp failed', { error: String(err), coupleId });
    }
  },
);

function computeLevel(totalXP: number): number {
  let level = 1;
  let consumed = 0;
  while (consumed + level * 100 <= totalXP) {
    consumed += level * 100;
    level += 1;
  }
  return level;
}
