import { getFunctions, httpsCallable } from 'firebase/functions';
import firebaseApp from './firebase';

const FUNCTIONS_REGION = 'europe-west1';

/**
 * Invokes the `dissolveCouple` Cloud Function. On success, the server:
 *  - sets `couples/{id}.status = 'dissolved'` + `dissolvedAt`
 *  - clears `coupleId` on both user docs (which syncs custom claim)
 *  - revokes refresh tokens so the old claim is not reused
 *
 * The purge of couple data runs 30 days later via `purgeDissolvedCouples`,
 * giving both partners time to export their data.
 */
export async function dissolveCouple(coupleId: string): Promise<{ purgeAfterDays: number }> {
  if (!firebaseApp) {
    throw new Error('Firebase not configured');
  }
  const functions = getFunctions(firebaseApp, FUNCTIONS_REGION);
  const callable = httpsCallable<{ coupleId: string }, { status: string; purgeAfterDays: number }>(
    functions,
    'dissolveCouple',
  );
  const result = await callable({ coupleId });
  return { purgeAfterDays: result.data.purgeAfterDays };
}
