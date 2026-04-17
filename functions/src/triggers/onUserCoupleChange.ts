import { onDocumentWritten } from 'firebase-functions/v2/firestore';
import { logger } from 'firebase-functions/v2';
import { getAuth } from 'firebase-admin/auth';

interface UserDoc {
  coupleId?: string | null;
}

/**
 * Mirrors users/{userId}.coupleId into the user's auth custom claims so
 * Firebase Storage rules (which cannot get() Firestore) can gate access
 * with `request.auth.token.coupleId == coupleId`.
 *
 * Clients MUST refresh their ID token after pairing / unpairing:
 *   await auth.currentUser?.getIdToken(true);
 */
export const syncCoupleClaim = onDocumentWritten(
  {
    document: 'users/{userId}',
    region: 'europe-west1',
  },
  async (event) => {
    const before = event.data?.before.data() as UserDoc | undefined;
    const after = event.data?.after.data() as UserDoc | undefined;

    const prev = before?.coupleId ?? null;
    const next = after?.coupleId ?? null;
    if (prev === next) return;

    try {
      await getAuth().setCustomUserClaims(event.params.userId, {
        coupleId: next ?? null,
      });
      logger.info('syncCoupleClaim: updated', {
        userId: event.params.userId,
        from: prev,
        to: next,
      });
    } catch (err) {
      logger.error('syncCoupleClaim failed', { error: String(err) });
    }
  },
);
