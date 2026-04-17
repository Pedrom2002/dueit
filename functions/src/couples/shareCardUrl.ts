import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { getStorage } from 'firebase-admin/storage';
import { getFirestore } from 'firebase-admin/firestore';

const SIGNED_URL_EXPIRY_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

/**
 * Generates a time-limited signed URL for a stats share card.
 *
 * The client calls this after uploading a share card to
 * `couples/{coupleId}/shares/{filename}`. The URL it receives can then be
 * pasted into WhatsApp / iMessage / email; after 7 days the URL 404s and
 * the recipient must ask for a fresh link. This replaces the previously
 * permanent public-read on the shares path.
 */
export const getShareCardUrl = onCall({ region: 'europe-west1' }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError('unauthenticated', 'Sign-in required.');

  const coupleId = req.data?.coupleId;
  const filename = req.data?.filename;
  if (typeof coupleId !== 'string' || typeof filename !== 'string') {
    throw new HttpsError('invalid-argument', 'coupleId and filename are required.');
  }
  if (!/^[\w.-]+\.(png|jpg|jpeg|webp)$/i.test(filename)) {
    throw new HttpsError('invalid-argument', 'Invalid filename.');
  }

  // Verify the caller is a member of the couple.
  const db = getFirestore();
  const couple = await db.doc(`couples/${coupleId}`).get();
  if (!couple.exists) throw new HttpsError('not-found', 'Couple not found.');
  const { user1Id, user2Id } = couple.data() as { user1Id: string; user2Id?: string };
  if (user1Id !== uid && user2Id !== uid) {
    throw new HttpsError('permission-denied', 'Not a member of this couple.');
  }

  const [url] = await getStorage()
    .bucket()
    .file(`couples/${coupleId}/shares/${filename}`)
    .getSignedUrl({
      version: 'v4',
      action: 'read',
      expires: Date.now() + SIGNED_URL_EXPIRY_MS,
    });

  return { url, expiresAt: Date.now() + SIGNED_URL_EXPIRY_MS };
});
