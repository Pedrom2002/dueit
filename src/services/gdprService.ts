/**
 * GDPR compliance service — export and delete user data.
 */
import {
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
  getDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  deleteUser as deleteAuthUser,
  EmailAuthProvider,
  reauthenticateWithCredential,
} from 'firebase/auth';
import { db, auth } from './firebase';
import { logger } from '@/src/utils/logger';
import { decryptField, hasKey } from './cryptoService';

interface ExportedData {
  user: Record<string, unknown>;
  tasks: Record<string, unknown>[];
  events: Record<string, unknown>[];
  shoppingItems: Record<string, unknown>[];
  notes: Record<string, unknown>[];
  nudges: Record<string, unknown>[];
  comments: Record<string, unknown>[];
}

/** Returns a subcollection reference under /couples/{coupleId}/{sub}. */
function coupleSubcollection(coupleId: string, sub: string) {
  return collection(db, 'couples', coupleId, sub);
}

/**
 * Export all user data as a JSON-serializable object.
 */
export async function exportUserData(
  userId: string,
  coupleId: string | undefined,
): Promise<ExportedData> {
  // Authorization check: only allow exporting own data
  const currentUser = auth.currentUser;
  if (!currentUser || currentUser.uid !== userId) {
    throw new Error('UNAUTHORIZED');
  }

  const result: ExportedData = {
    user: {},
    tasks: [],
    events: [],
    shoppingItems: [],
    notes: [],
    nudges: [],
    comments: [],
  };

  // Helper: attempt to decrypt a field for GDPR export.
  // If decryption fails, include the encrypted value with a note.
  const tryDecrypt = (value: string | undefined, fieldName: string): string | undefined => {
    if (value === undefined) return undefined;
    if (!coupleId || !hasKey(coupleId)) return value;
    try {
      return decryptField(value, coupleId);
    } catch {
      logger.warn(`[GDPR] Could not decrypt ${fieldName} — including encrypted version`);
      return `${value} [decryption failed]`;
    }
  };

  // Helper: decrypt known encrypted fields on a document record.
  const decryptRecord = (record: Record<string, unknown>): Record<string, unknown> => {
    const decryptableFields = ['description', 'completionNote', 'content', 'body'];
    const out = { ...record };
    for (const field of decryptableFields) {
      if (typeof out[field] === 'string') {
        out[field] = tryDecrypt(out[field] as string, field);
      }
    }
    return out;
  };

  try {
    // User profile — lives at /users/{userId}
    const userSnap = await getDoc(doc(db, 'users', userId));
    if (userSnap.exists()) {
      result.user = { id: userSnap.id, ...userSnap.data() };
    }

    if (!coupleId) return result;

    // Tasks — /couples/{coupleId}/tasks (only user's own)
    const tasksSnap = await getDocs(
      query(coupleSubcollection(coupleId, 'tasks'), where('createdBy', '==', userId)),
    );
    tasksSnap.forEach((d) => {
      result.tasks.push(decryptRecord({ id: d.id, ...d.data() }));
    });

    // Events — /couples/{coupleId}/events (only user's own)
    const eventsSnap = await getDocs(
      query(coupleSubcollection(coupleId, 'events'), where('createdBy', '==', userId)),
    );
    eventsSnap.forEach((d) => {
      result.events.push(decryptRecord({ id: d.id, ...d.data() }));
    });

    // Shopping items — /couples/{coupleId}/shoppingItems (only user's own)
    const shoppingSnap = await getDocs(
      query(coupleSubcollection(coupleId, 'shoppingItems'), where('addedBy', '==', userId)),
    );
    shoppingSnap.forEach((d) => {
      result.shoppingItems.push(decryptRecord({ id: d.id, ...d.data() }));
    });

    // Notes — /couples/{coupleId}/notes (only user's own)
    const notesSnap = await getDocs(
      query(coupleSubcollection(coupleId, 'notes'), where('createdBy', '==', userId)),
    );
    notesSnap.forEach((d) => {
      result.notes.push(decryptRecord({ id: d.id, ...d.data() }));
    });

    // Nudges — top-level /nudges, filtered by fromUserId
    const nudgesSnap = await getDocs(
      query(collection(db, 'nudges'), where('fromUserId', '==', userId)),
    );
    nudgesSnap.forEach((d) => {
      result.nudges.push({ id: d.id, ...d.data() });
    });

    // Comments — nested at /couples/{coupleId}/tasks/{taskId}/comments
    // Iterate over ALL tasks (not just user's own) to collect all comments by this user
    const allTasksSnap = await getDocs(coupleSubcollection(coupleId, 'tasks'));
    for (const taskDoc of allTasksSnap.docs) {
      const commentsSnap = await getDocs(
        query(
          collection(db, 'couples', coupleId, 'tasks', taskDoc.id, 'comments'),
          where('userId', '==', userId),
        ),
      );
      commentsSnap.forEach((d) => {
        result.comments.push(decryptRecord({ id: d.id, taskId: taskDoc.id, ...d.data() }));
      });
    }
  } catch (err) {
    logger.warn('Failed to export user data', { error: String(err) });
    throw new Error('EXPORT_FAILED');
  }

  return result;
}

/**
 * Re-authenticates the current user before destructive operations.
 * Must be called before deleteAllUserData to satisfy Firebase's recent-login requirement.
 */
export async function reauthenticateBeforeDelete(password: string): Promise<void> {
  const currentUser = auth.currentUser;
  if (!currentUser || !currentUser.email) {
    throw new Error('REAUTH_FAILED');
  }
  try {
    const credential = EmailAuthProvider.credential(currentUser.email, password);
    await reauthenticateWithCredential(currentUser, credential);
  } catch {
    throw new Error('REAUTH_FAILED');
  }
}

/**
 * Delete all user data and the Firebase Auth account.
 * This is irreversible. Caller should call reauthenticateBeforeDelete first.
 */
export async function deleteAllUserData(
  userId: string,
  coupleId: string | undefined,
): Promise<void> {
  // Authorization check: only allow deleting own data
  const currentUser = auth.currentUser;
  if (!currentUser || currentUser.uid !== userId) {
    throw new Error('UNAUTHORIZED');
  }

  try {
    // Delete FCM token — /fcmTokens/{userId}
    try {
      await deleteDoc(doc(db, 'fcmTokens', userId));
    } catch {
      // May not exist — non-critical
    }

    if (coupleId) {
      // Delete nudges sent by this user — top-level /nudges
      await deleteMatchingDocs(collection(db, 'nudges'), 'fromUserId', userId);

      // Delete nudges received by this user — top-level /nudges
      await deleteMatchingDocs(collection(db, 'nudges'), 'toUserId', userId);

      // Delete tasks created by this user — /couples/{coupleId}/tasks
      await deleteMatchingDocs(coupleSubcollection(coupleId, 'tasks'), 'createdBy', userId);

      // Delete comments by this user — nested under remaining tasks
      const tasksSnap = await getDocs(query(coupleSubcollection(coupleId, 'tasks')));
      for (const taskDoc of tasksSnap.docs) {
        await deleteMatchingDocs(
          collection(db, 'couples', coupleId, 'tasks', taskDoc.id, 'comments'),
          'userId',
          userId,
        );
      }

      // Delete events created by this user — /couples/{coupleId}/events
      await deleteMatchingDocs(coupleSubcollection(coupleId, 'events'), 'createdBy', userId);

      // Delete notes created by this user — /couples/{coupleId}/notes
      await deleteMatchingDocs(coupleSubcollection(coupleId, 'notes'), 'createdBy', userId);

      // Delete shopping items added by this user — /couples/{coupleId}/shoppingItems
      await deleteMatchingDocs(coupleSubcollection(coupleId, 'shoppingItems'), 'addedBy', userId);

      // Delete streak data — /couples/{coupleId}/streaks/{userId}
      try {
        await deleteDoc(doc(db, 'couples', coupleId, 'streaks', userId));
      } catch {
        // May not exist
      }

      // Delete badge data — /couples/{coupleId}/badges/{userId}
      try {
        await deleteDoc(doc(db, 'couples', coupleId, 'badges', userId));
      } catch {
        // May not exist
      }
    }

    // Delete user document — /users/{userId}
    await deleteDoc(doc(db, 'users', userId));

    // Delete Firebase Auth account
    const currentUser = auth.currentUser;
    if (currentUser && currentUser.uid === userId) {
      await deleteAuthUser(currentUser);
    }
  } catch (err) {
    logger.warn('Failed to delete user data', { error: String(err) });
    throw new Error('DELETE_FAILED');
  }
}

/**
 * Delete all documents in a collection reference matching a field value, in batches.
 */
async function deleteMatchingDocs(
  collectionRef: ReturnType<typeof collection>,
  field: string,
  value: string,
): Promise<void> {
  const snap = await getDocs(query(collectionRef, where(field, '==', value)));

  if (snap.empty) return;

  // Firestore batch limit is 500
  const batchSize = 450;
  const docs = snap.docs;

  for (let i = 0; i < docs.length; i += batchSize) {
    const batch = writeBatch(db);
    const chunk = docs.slice(i, i + batchSize);
    chunk.forEach((d) => batch.delete(d.ref));
    await batch.commit();
  }
}
