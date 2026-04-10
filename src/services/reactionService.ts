import { doc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';
import { db } from '@/src/services/firebase';
import { logger } from '@/src/utils/logger';

import type { ReactionType } from '@/src/types';
export type { ReactionType };

export const REACTION_EMOJIS: Record<ReactionType, string> = {
  love: '❤️',
  star: '⭐',
  fire: '🔥',
  clap: '👏',
  laugh: '😄',
};

export interface Reaction {
  type: ReactionType;
  userId: string;
  timestamp: number;
}

/** Add a reaction to a completed task. */
export async function addReaction(
  coupleId: string,
  taskId: string,
  userId: string,
  type: ReactionType,
): Promise<void> {
  if (!db) return;
  if (!REACTION_EMOJIS[type]) {
    throw new Error(`Invalid reaction type: ${type}`);
  }
  try {
    const taskRef = doc(db, 'couples', coupleId, 'tasks', taskId);
    const reaction: Reaction = { type, userId, timestamp: Date.now() };
    await updateDoc(taskRef, {
      reactions: arrayUnion(reaction),
    });
  } catch (err) {
    logger.error('Failed to add reaction', err, { taskId, type });
    throw err;
  }
}

/** Remove a reaction from a task. */
export async function removeReaction(
  coupleId: string,
  taskId: string,
  reaction: Reaction,
): Promise<void> {
  if (!db) return;
  try {
    const taskRef = doc(db, 'couples', coupleId, 'tasks', taskId);
    await updateDoc(taskRef, {
      reactions: arrayRemove(reaction),
    });
  } catch (err) {
    logger.error('Failed to remove reaction', err, { taskId });
    throw err;
  }
}
