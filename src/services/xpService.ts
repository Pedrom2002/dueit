import { doc, getDoc } from 'firebase/firestore';
import { db } from './firebase';
import { createSafeStorage } from '@/src/utils/storage';
import { logger } from '@/src/utils/logger';

const storage = createSafeStorage({ id: 'dueit-xp' });

export interface XPData {
  totalXP: number;
  level: number;
}

// XP rewards per action
const XP_REWARDS = {
  taskComplete: 10,
  taskCompletePriority: { none: 10, low: 12, medium: 15, high: 20, urgent: 25 },
  streakBonus: 5, // per streak day multiplier
  allDailyComplete: 50,
  badgeUnlock: 30,
  reactionGiven: 2,
} as const;

/** Calculate level from total XP. Each level requires more XP. */
export function calculateLevel(totalXP: number): {
  level: number;
  currentXP: number;
  neededXP: number;
} {
  // Level curve: level N requires N * 100 XP
  let level = 1;
  let xpConsumed = 0;
  while (true) {
    const needed = level * 100;
    if (xpConsumed + needed > totalXP) {
      return { level, currentXP: totalXP - xpConsumed, neededXP: needed };
    }
    xpConsumed += needed;
    level++;
  }
}

function getLocalXP(coupleId: string): XPData {
  const raw = storage.getString(`xp:${coupleId}`);
  if (!raw) return { totalXP: 0, level: 1 };
  try {
    return JSON.parse(raw);
  } catch {
    logger.warn('Corrupted XP data in storage, resetting', { coupleId });
    storage.delete(`xp:${coupleId}`);
    return { totalXP: 0, level: 1 };
  }
}

function saveLocalXP(coupleId: string, data: XPData): void {
  storage.set(`xp:${coupleId}`, JSON.stringify(data));
}

export interface XPGainResult {
  xpGained: number;
  newTotal: number;
  oldLevel: number;
  newLevel: number;
  leveledUp: boolean;
}

/** Award XP for completing a task. Uses couple-level XP (cooperative, not competitive). */
export function awardTaskXP(
  coupleId: string,
  priority: string = 'none',
  streakDays: number = 0,
): XPGainResult {
  const data = getLocalXP(coupleId);
  const oldLevel = calculateLevel(data.totalXP).level;

  const baseXP =
    XP_REWARDS.taskCompletePriority[priority as keyof typeof XP_REWARDS.taskCompletePriority] ??
    XP_REWARDS.taskComplete;
  const streakMultiplier = streakDays >= 7 ? 2 : streakDays >= 3 ? 1.5 : 1;
  const xpGained = Math.round(baseXP * streakMultiplier);

  data.totalXP += xpGained;
  data.level = calculateLevel(data.totalXP).level;
  saveLocalXP(coupleId, data);

  // Canonical XP is written by the `awardXp` Cloud Function when the task
  // document transitions to status=completed. The local value here is a
  // short-lived optimistic mirror for the celebration overlay; it is
  // reconciled with the server value by the onSnapshot in useCoupleXP.

  return {
    xpGained,
    newTotal: data.totalXP,
    oldLevel,
    newLevel: data.level,
    leveledUp: data.level > oldLevel,
  };
}

/** Award bonus XP for special events. */
export function awardBonusXP(
  coupleId: string,
  type: 'allDailyComplete' | 'badgeUnlock' | 'reactionGiven',
): XPGainResult {
  const data = getLocalXP(coupleId);
  const oldLevel = calculateLevel(data.totalXP).level;

  const xpGained = XP_REWARDS[type];
  data.totalXP += xpGained;
  data.level = calculateLevel(data.totalXP).level;
  saveLocalXP(coupleId, data);

  // Optimistic only; the Cloud Function rewrites the canonical value.

  return {
    xpGained,
    newTotal: data.totalXP,
    oldLevel,
    newLevel: data.level,
    leveledUp: data.level > oldLevel,
  };
}

/** Get current XP data for a couple. */
export function getCoupleXP(coupleId: string): XPData & ReturnType<typeof calculateLevel> {
  const data = getLocalXP(coupleId);
  return { ...data, ...calculateLevel(data.totalXP) };
}

/** Revert XP previously awarded (for undo completion). Local only — the
 *  Cloud Function that deducts on the server side runs on task re-open. */
export function revertTaskXP(coupleId: string, xpAmount: number): XPData {
  const data = getLocalXP(coupleId);
  data.totalXP = Math.max(0, data.totalXP - xpAmount);
  data.level = calculateLevel(data.totalXP).level;
  saveLocalXP(coupleId, data);
  return data;
}

/** Load XP from Firestore (initial sync). */
export async function loadXP(coupleId: string): Promise<XPData> {
  try {
    if (!db) return getLocalXP(coupleId);
    const snap = await getDoc(doc(db, 'couples', coupleId, 'meta', 'xp'));
    if (snap.exists()) {
      const data = snap.data() as XPData;
      saveLocalXP(coupleId, data);
      return data;
    }
  } catch (err) {
    logger.warn('Failed to load XP from Firestore', err);
  }
  return getLocalXP(coupleId);
}
