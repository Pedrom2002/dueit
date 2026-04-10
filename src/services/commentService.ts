import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from './firebase';
import { encryptField, decryptField } from './cryptoService';
import { safeTextRegex } from '@/src/validation/schemas';

export interface TaskComment {
  id: string;
  taskId: string;
  userId: string;
  userName: string;
  text: string;
  createdAt: Date;
}

function commentsRef(coupleId: string, taskId: string) {
  return collection(db, 'couples', coupleId, 'tasks', taskId, 'comments');
}

/** Add a comment to a task. Validates input before writing. */
export async function addComment(
  coupleId: string,
  taskId: string,
  userId: string,
  userName: string,
  text: string,
): Promise<string> {
  // Validate IDs to prevent path injection
  const safeIdPattern = /^[a-zA-Z0-9_-]{1,128}$/;
  if (!safeIdPattern.test(coupleId) || !safeIdPattern.test(taskId) || !safeIdPattern.test(userId)) {
    throw new Error('Invalid ID format');
  }

  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.length > 2000) {
    throw new Error('Comment text must be between 1 and 2000 characters');
  }
  if (!safeTextRegex.test(trimmed)) {
    throw new Error('Comment contains invalid characters');
  }

  const encryptedText = encryptField(trimmed, coupleId) ?? trimmed;
  const safeUserName = userName.replace(/[<>]/g, '').slice(0, 100);
  const docRef = await addDoc(commentsRef(coupleId, taskId), {
    userId,
    userName: safeUserName,
    text: encryptedText,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

/** Subscribe to real-time comment updates for a task. */
export function subscribeComments(
  coupleId: string,
  taskId: string,
  onData: (comments: TaskComment[]) => void,
  onError: (error: Error) => void,
): Unsubscribe {
  const q = query(commentsRef(coupleId, taskId), orderBy('createdAt', 'asc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const comments: TaskComment[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          taskId,
          userId: data.userId ?? '',
          userName: data.userName ?? '',
          text: decryptField(data.text, coupleId) ?? '',
          createdAt: data.createdAt?.toDate() ?? new Date(),
        };
      });
      onData(comments);
    },
    onError,
  );
}
