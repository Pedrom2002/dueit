import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/src/services/firebase';
import { createSafeStorage } from '@/src/utils/storage';
import { logger } from '@/src/utils/logger';
import { withRetry } from '@/src/utils/withRetry';

const storage = createSafeStorage({ id: 'dueit-streaks' });

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastCompletionDate: string | null; // ISO date string "YYYY-MM-DD"
  totalCompletions: number;
}

const DEFAULT_STREAK: StreakData = {
  currentStreak: 0,
  longestStreak: 0,
  lastCompletionDate: null,
  totalCompletions: 0,
};

/** Returns YYYY-MM-DD in the device's local timezone (not UTC). */
function todayStr(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function yesterdayStr(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Get streak data from local cache. */
export function getLocalStreak(userId: string): StreakData {
  const raw = storage.getString(`streak:${userId}`);
  if (!raw) return { ...DEFAULT_STREAK };
  try {
    return JSON.parse(raw);
  } catch {
    logger.warn('Corrupted streak data in storage, resetting', { userId });
    storage.delete(`streak:${userId}`);
    return { ...DEFAULT_STREAK };
  }
}

function saveLocalStreak(userId: string, data: StreakData): void {
  storage.set(`streak:${userId}`, JSON.stringify(data));
}

/** Record a task completion and update streak. Returns updated streak data. */
export async function recordCompletion(coupleId: string, userId: string): Promise<StreakData> {
  const streak = getLocalStreak(userId);
  const today = todayStr();

  // Already recorded today
  if (streak.lastCompletionDate === today) {
    streak.totalCompletions++;
    saveLocalStreak(userId, streak);
    return streak;
  }

  const yesterday = yesterdayStr();

  if (streak.lastCompletionDate === yesterday) {
    // Consecutive day - extend streak
    streak.currentStreak++;
  } else if (streak.lastCompletionDate !== today) {
    // Streak broken - restart
    streak.currentStreak = 1;
  }

  streak.lastCompletionDate = today;
  streak.totalCompletions++;
  streak.longestStreak = Math.max(streak.longestStreak, streak.currentStreak);

  saveLocalStreak(userId, streak);

  // Sync to Firestore with retry (fire-and-forget, errors are logged internally)
  syncStreak(coupleId, userId, streak).catch(() => {
    // Errors already logged with retries inside syncStreak
  });

  return streak;
}

/** Revert a completion by restoring a previous streak snapshot (for undo). */
export function revertCompletion(
  coupleId: string,
  userId: string,
  previousStreak: StreakData,
): void {
  saveLocalStreak(userId, previousStreak);
  syncStreak(coupleId, userId, previousStreak).catch(() => {});
}

/** Load streak from Firestore (for initial sync). */
export async function loadStreak(coupleId: string, userId: string): Promise<StreakData> {
  try {
    if (!db) return getLocalStreak(userId);
    const snap = await getDoc(doc(db, 'couples', coupleId, 'streaks', userId));
    if (snap.exists()) {
      const data = snap.data() as StreakData;
      saveLocalStreak(userId, data);
      return data;
    }
  } catch (err) {
    logger.warn('Failed to load streak from Firestore', err);
  }
  return getLocalStreak(userId);
}

/** Check if streak milestone was reached. Returns milestone number or null. */
export function checkMilestone(streak: StreakData): number | null {
  const milestones = [3, 7, 14, 30, 50, 100, 365];
  if (milestones.includes(streak.currentStreak)) {
    return streak.currentStreak;
  }
  return null;
}

/** Sync streak data to Firestore with retry. */
async function syncStreak(coupleId: string, userId: string, streak: StreakData): Promise<void> {
  if (!db) return;
  await withRetry(
    () =>
      setDoc(
        doc(db, 'couples', coupleId, 'streaks', userId),
        { ...streak, updatedAt: serverTimestamp() },
        { merge: true },
      ),
    'Sync streak',
  );
}
