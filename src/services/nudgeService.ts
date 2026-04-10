import {
  collection,
  addDoc,
  doc,
  setDoc,
  query,
  where,
  getDocs,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';

/** Sends a nudge reminder. Rate-limited to 1 per task per 24 hours. Throws RATE_LIMITED on violation. */
export async function sendNudge(
  coupleId: string,
  fromUserId: string,
  toUserId: string,
  taskId: string,
  taskTitle: string,
) {
  if (!coupleId || !fromUserId || !toUserId || !taskId) {
    throw new Error('Missing required fields for nudge');
  }
  if (fromUserId === toUserId) {
    throw new Error('Cannot nudge yourself');
  }
  // Check rate limit: 1 nudge per task per 24h
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const recentNudges = await getDocs(
    query(
      collection(db, 'nudges'),
      where('taskId', '==', taskId),
      where('fromUserId', '==', fromUserId),
      where('createdAt', '>=', Timestamp.fromDate(oneDayAgo)),
    ),
  );

  if (!recentNudges.empty) {
    throw new Error('RATE_LIMITED');
  }

  await addDoc(collection(db, 'nudges'), {
    coupleId,
    fromUserId,
    toUserId,
    taskId,
    taskTitle: taskTitle.slice(0, 200),
    status: 'pending',
    createdAt: serverTimestamp(),
  });

  // Update rate limit bucket so Firestore rules can enforce the 30s cooldown
  await setDoc(doc(db, 'rateLimits', fromUserId, 'buckets', 'nudge'), {
    lastWrite: serverTimestamp(),
  });
}
