import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/src/services/firebase';
import { createSafeStorage } from '@/src/utils/storage';
import { logger } from '@/src/utils/logger';
import { withRetry } from '@/src/utils/withRetry';

const storage = createSafeStorage({ id: 'dueit-badges' });

export type BadgeId =
  | 'first_step'
  | 'together'
  | 'clean_sweep'
  | 'perfect_week'
  | 'balanced'
  | 'early_bird'
  | 'home_master'
  | 'chef'
  | 'organizer'
  | 'grateful';

export interface Badge {
  id: BadgeId;
  emoji: string;
  nameKey: string;
  descriptionKey: string;
  unlockedAt?: number;
}

export const BADGE_DEFINITIONS: Record<BadgeId, Omit<Badge, 'unlockedAt'>> = {
  first_step: {
    id: 'first_step',
    emoji: '🎯',
    nameKey: 'badges.first_step',
    descriptionKey: 'badges.first_step_desc',
  },
  together: {
    id: 'together',
    emoji: '💑',
    nameKey: 'badges.together',
    descriptionKey: 'badges.together_desc',
  },
  clean_sweep: {
    id: 'clean_sweep',
    emoji: '🧹',
    nameKey: 'badges.clean_sweep',
    descriptionKey: 'badges.clean_sweep_desc',
  },
  perfect_week: {
    id: 'perfect_week',
    emoji: '🌟',
    nameKey: 'badges.perfect_week',
    descriptionKey: 'badges.perfect_week_desc',
  },
  balanced: {
    id: 'balanced',
    emoji: '⚖️',
    nameKey: 'badges.balanced',
    descriptionKey: 'badges.balanced_desc',
  },
  early_bird: {
    id: 'early_bird',
    emoji: '🌅',
    nameKey: 'badges.early_bird',
    descriptionKey: 'badges.early_bird_desc',
  },
  home_master: {
    id: 'home_master',
    emoji: '🏠',
    nameKey: 'badges.home_master',
    descriptionKey: 'badges.home_master_desc',
  },
  chef: { id: 'chef', emoji: '👨‍🍳', nameKey: 'badges.chef', descriptionKey: 'badges.chef_desc' },
  organizer: {
    id: 'organizer',
    emoji: '📋',
    nameKey: 'badges.organizer',
    descriptionKey: 'badges.organizer_desc',
  },
  grateful: {
    id: 'grateful',
    emoji: '🙏',
    nameKey: 'badges.grateful',
    descriptionKey: 'badges.grateful_desc',
  },
};

export interface UserBadges {
  unlocked: Partial<Record<BadgeId, number>>; // badgeId → timestamp
  stats: {
    totalCompleted: number;
    earlyCompletions: number; // before 8am
    recurringCreated: number;
    thanksGiven: number;
    categoryCompletions: Record<string, number>; // categoryId → count
  };
}

const DEFAULT_BADGES: UserBadges = {
  unlocked: {},
  stats: {
    totalCompleted: 0,
    earlyCompletions: 0,
    recurringCreated: 0,
    thanksGiven: 0,
    categoryCompletions: {},
  },
};

export function getLocalBadges(userId: string): UserBadges {
  const raw = storage.getString(`badges:${userId}`);
  if (!raw)
    return {
      ...DEFAULT_BADGES,
      unlocked: {},
      stats: { ...DEFAULT_BADGES.stats, categoryCompletions: {} },
    };
  try {
    return JSON.parse(raw);
  } catch {
    logger.warn('Corrupted badge data in storage, resetting', { userId });
    storage.delete(`badges:${userId}`);
    return {
      ...DEFAULT_BADGES,
      unlocked: {},
      stats: { ...DEFAULT_BADGES.stats, categoryCompletions: {} },
    };
  }
}

function saveLocalBadges(userId: string, data: UserBadges): void {
  storage.set(`badges:${userId}`, JSON.stringify(data));
}

/** Check and unlock badges based on current stats. Returns newly unlocked badge IDs. */
function checkBadgeUnlocks(badges: UserBadges, hasCoupleId: boolean): BadgeId[] {
  const newBadges: BadgeId[] = [];
  const now = Date.now();

  const tryUnlock = (id: BadgeId, condition: boolean) => {
    if (condition && !badges.unlocked[id]) {
      badges.unlocked[id] = now;
      newBadges.push(id);
    }
  };

  tryUnlock('first_step', badges.stats.totalCompleted >= 1);
  tryUnlock('together', hasCoupleId);
  // clean_sweep is checked externally when all daily tasks are done
  tryUnlock('perfect_week', false); // checked externally by streak
  tryUnlock('early_bird', badges.stats.earlyCompletions >= 5);
  // Count completions across locale variants of the same category
  const homeCount = Object.entries(badges.stats.categoryCompletions)
    .filter(([key]) => /^(casa|home|lar)$/i.test(key))
    .reduce((sum, [, count]) => sum + count, 0);
  const kitchenCount = Object.entries(badges.stats.categoryCompletions)
    .filter(([key]) => /^(cozinha|kitchen|cooking)$/i.test(key))
    .reduce((sum, [, count]) => sum + count, 0);
  tryUnlock('home_master', homeCount >= 100);
  tryUnlock('chef', kitchenCount >= 20);
  tryUnlock('organizer', badges.stats.recurringCreated >= 10);
  tryUnlock('grateful', badges.stats.thanksGiven >= 10);

  return newBadges;
}

export interface BadgeCheckResult {
  newBadges: BadgeId[];
  allBadges: UserBadges;
}

/** Record a task completion and check for new badges. */
export async function onTaskCompleted(
  userId: string,
  coupleId: string,
  categoryId?: string,
): Promise<BadgeCheckResult> {
  const badges = getLocalBadges(userId);
  badges.stats.totalCompleted++;

  if (categoryId) {
    badges.stats.categoryCompletions[categoryId] =
      (badges.stats.categoryCompletions[categoryId] ?? 0) + 1;
  }

  const hour = new Date().getHours();
  if (hour < 8) {
    badges.stats.earlyCompletions++;
  }

  const newBadges = checkBadgeUnlocks(badges, true);
  saveLocalBadges(userId, badges);

  // Sync to Firestore (fire and forget)
  syncBadges(coupleId, userId, badges).catch(() => {});

  return { newBadges, allBadges: badges };
}

/** Record a recurring task creation. */
export function onRecurringCreated(userId: string, coupleId: string): BadgeId[] {
  const badges = getLocalBadges(userId);
  badges.stats.recurringCreated++;
  const newBadges = checkBadgeUnlocks(badges, true);
  saveLocalBadges(userId, badges);
  syncBadges(coupleId, userId, badges).catch(() => {});
  return newBadges;
}

/** Record a "thank you" given. */
export function onThanksGiven(userId: string, coupleId: string): BadgeId[] {
  const badges = getLocalBadges(userId);
  badges.stats.thanksGiven++;
  const newBadges = checkBadgeUnlocks(badges, true);
  saveLocalBadges(userId, badges);
  syncBadges(coupleId, userId, badges).catch(() => {});
  return newBadges;
}

/** Unlock the clean_sweep badge (all daily tasks completed). */
export function onCleanSweep(userId: string, coupleId: string): BadgeId[] {
  const badges = getLocalBadges(userId);
  if (!badges.unlocked.clean_sweep) {
    badges.unlocked.clean_sweep = Date.now();
    saveLocalBadges(userId, badges);
    syncBadges(coupleId, userId, badges).catch(() => {});
    return ['clean_sweep'];
  }
  return [];
}

/** Unlock the balanced badge (both partners completed equal tasks in a week). */
export function onBalancedWeek(userId: string, coupleId: string): BadgeId[] {
  const badges = getLocalBadges(userId);
  if (!badges.unlocked.balanced) {
    badges.unlocked.balanced = Date.now();
    saveLocalBadges(userId, badges);
    syncBadges(coupleId, userId, badges).catch(() => {});
    return ['balanced'];
  }
  return [];
}

/** Unlock the perfect_week badge (7-day streak). */
export function onPerfectWeek(userId: string, coupleId: string): BadgeId[] {
  const badges = getLocalBadges(userId);
  if (!badges.unlocked.perfect_week) {
    badges.unlocked.perfect_week = Date.now();
    saveLocalBadges(userId, badges);
    syncBadges(coupleId, userId, badges).catch(() => {});
    return ['perfect_week'];
  }
  return [];
}

/** Revert badges and stats to a previous snapshot (for undo completion). */
export function revertBadges(userId: string, coupleId: string, previousBadges: UserBadges): void {
  saveLocalBadges(userId, previousBadges);
  syncBadges(coupleId, userId, previousBadges).catch(() => {});
}

/** Get all badge data for a user. */
export function getUserBadges(userId: string): UserBadges {
  return getLocalBadges(userId);
}

/** Get list of all badges with unlock status. */
export function getBadgeList(userId: string): (Badge & { unlocked: boolean })[] {
  const userBadges = getLocalBadges(userId);
  return Object.values(BADGE_DEFINITIONS).map((badge) => ({
    ...badge,
    unlocked: !!userBadges.unlocked[badge.id],
    unlockedAt: userBadges.unlocked[badge.id],
  }));
}

/** Sync badges to Firestore with retry. */
async function syncBadges(coupleId: string, userId: string, badges: UserBadges): Promise<void> {
  if (!db) return;
  await withRetry(
    () =>
      setDoc(
        doc(db, 'couples', coupleId, 'badges', userId),
        { ...badges, updatedAt: serverTimestamp() },
        { merge: true },
      ),
    'Sync badges',
  );
}

/** Load badges from Firestore (for initial sync). */
export async function loadBadges(coupleId: string, userId: string): Promise<UserBadges> {
  try {
    if (!db) return getLocalBadges(userId);
    const snap = await getDoc(doc(db, 'couples', coupleId, 'badges', userId));
    if (snap.exists()) {
      const data = snap.data() as UserBadges;
      saveLocalBadges(userId, data);
      return data;
    }
  } catch (err) {
    logger.warn('Failed to load badges from Firestore', err);
  }
  return getLocalBadges(userId);
}
