/* ------------------------------------------------------------------ */
/*  Import after mocks                                                 */
/* ------------------------------------------------------------------ */
import {
  getLocalStreak,
  recordCompletion,
  loadStreak,
  checkMilestone,
  type StreakData,
} from '@/src/services/streakService';

/* ------------------------------------------------------------------ */
/*  Mock store (shared across storage)                                */
/* ------------------------------------------------------------------ */
const mockMmkvStore = new Map<string, string>();

jest.mock('@/src/utils/storage', () => ({
  createSafeStorage: () => ({
    getString: (key: string) => mockMmkvStore.get(key),
    set: (key: string, value: string) => mockMmkvStore.set(key, value),
    delete: (key: string) => mockMmkvStore.delete(key),
    contains: (key: string) => mockMmkvStore.has(key),
    getAllKeys: () => Array.from(mockMmkvStore.keys()),
    getBoolean: (key: string) => {
      const v = mockMmkvStore.get(key);
      return v === 'true' ? true : v === 'false' ? false : undefined;
    },
    getNumber: (key: string) => {
      const v = mockMmkvStore.get(key);
      return v !== undefined ? Number(v) : undefined;
    },
    remove: (key: string) => mockMmkvStore.delete(key),
  }),
}));

/* ------------------------------------------------------------------ */
/*  Mock Firebase                                                      */
/* ------------------------------------------------------------------ */
const mockDoc = jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') }));
const mockGetDoc = jest.fn();
const mockSetDoc = jest.fn();

jest.mock('firebase/firestore', () => ({
  doc: (...args: unknown[]) => mockDoc(args[0], ...(args.slice(1) as string[])),
  getDoc: (ref: unknown) => mockGetDoc(ref),
  setDoc: (ref: unknown, data: unknown, opts?: unknown) => mockSetDoc(ref, data, opts),
  serverTimestamp: () => ({ _type: 'serverTimestamp' }),
}));

/* ------------------------------------------------------------------ */
/*  Mock firebase service (db) — defaults to a truthy object           */
/* ------------------------------------------------------------------ */
let mockDb: unknown = { _type: 'mockDb' };
jest.mock('@/src/services/firebase', () => ({
  get db() {
    return mockDb;
  },
}));

/* ------------------------------------------------------------------ */
/*  Mock logger                                                        */
/* ------------------------------------------------------------------ */
jest.mock('@/src/utils/logger', () => ({
  logger: { warn: jest.fn() },
}));

/* Get mock references after imports */
const mockLoggerWarn = (jest.requireMock('@/src/utils/logger') as { logger: { warn: jest.Mock } })
  .logger.warn;

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

/** Format a Date as YYYY-MM-DD in local timezone (mirrors todayStr in source). */
function formatLocal(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function seedStreak(userId: string, data: StreakData): void {
  mockMmkvStore.set(`streak:${userId}`, JSON.stringify(data));
}

function today(): string {
  return formatLocal(new Date());
}

function yesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return formatLocal(d);
}

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return formatLocal(d);
}

/* ------------------------------------------------------------------ */
/*  Tests                                                              */
/* ------------------------------------------------------------------ */
describe('streakService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useRealTimers();
    mockMmkvStore.clear();
    mockDb = { _type: 'mockDb' };
    mockSetDoc.mockResolvedValue(undefined);
  });

  /* ================================================================ */
  /*  getLocalStreak                                                   */
  /* ================================================================ */
  describe('getLocalStreak', () => {
    it('returns default streak for unknown user', () => {
      const streak = getLocalStreak('unknown-user');
      expect(streak).toEqual({
        currentStreak: 0,
        longestStreak: 0,
        lastCompletionDate: null,
        totalCompletions: 0,
      });
    });

    it('returns previously saved streak data', () => {
      const data: StreakData = {
        currentStreak: 5,
        longestStreak: 10,
        lastCompletionDate: '2025-06-15',
        totalCompletions: 42,
      };
      seedStreak('user-1', data);
      expect(getLocalStreak('user-1')).toEqual(data);
    });

    it('returns independent copies (no shared references)', () => {
      const a = getLocalStreak('no-exist');
      const b = getLocalStreak('no-exist');
      a.currentStreak = 999;
      expect(b.currentStreak).toBe(0);
    });
  });

  /* ================================================================ */
  /*  checkMilestone                                                   */
  /* ================================================================ */
  describe('checkMilestone', () => {
    const milestones = [3, 7, 14, 30, 50, 100, 365];

    it.each(milestones)('returns %i when streak equals milestone', (m) => {
      const streak: StreakData = {
        currentStreak: m,
        longestStreak: m,
        lastCompletionDate: '2025-01-01',
        totalCompletions: m,
      };
      expect(checkMilestone(streak)).toBe(m);
    });

    it.each([0, 1, 2, 4, 5, 6, 8, 15, 29, 51, 99, 200, 364, 366])(
      'returns null for non-milestone streak %i',
      (n) => {
        const streak: StreakData = {
          currentStreak: n,
          longestStreak: n,
          lastCompletionDate: '2025-01-01',
          totalCompletions: n,
        };
        expect(checkMilestone(streak)).toBeNull();
      },
    );
  });

  /* ================================================================ */
  /*  recordCompletion                                                 */
  /* ================================================================ */
  describe('recordCompletion', () => {
    const coupleId = 'couple-1';
    const userId = 'user-1';

    /* ---------- First-ever completion ---------- */
    it('starts streak at 1 for first-ever completion', async () => {
      const result = await recordCompletion(coupleId, userId);
      expect(result.currentStreak).toBe(1);
      expect(result.longestStreak).toBe(1);
      expect(result.lastCompletionDate).toBe(today());
      expect(result.totalCompletions).toBe(1);
    });

    it('persists streak to local storage after first completion', async () => {
      await recordCompletion(coupleId, userId);
      const stored = getLocalStreak(userId);
      expect(stored.currentStreak).toBe(1);
    });

    /* ---------- Same-day repeat completion ---------- */
    it('increments totalCompletions but keeps streak the same on same-day repeat', async () => {
      seedStreak(userId, {
        currentStreak: 3,
        longestStreak: 5,
        lastCompletionDate: today(),
        totalCompletions: 10,
      });

      const result = await recordCompletion(coupleId, userId);
      expect(result.currentStreak).toBe(3); // unchanged
      expect(result.longestStreak).toBe(5); // unchanged
      expect(result.totalCompletions).toBe(11); // incremented
    });

    it('does not sync to Firestore on same-day repeat', async () => {
      seedStreak(userId, {
        currentStreak: 3,
        longestStreak: 5,
        lastCompletionDate: today(),
        totalCompletions: 10,
      });

      await recordCompletion(coupleId, userId);
      expect(mockSetDoc).not.toHaveBeenCalled();
    });

    /* ---------- Consecutive day (yesterday → today) ---------- */
    it('extends streak when last completion was yesterday', async () => {
      seedStreak(userId, {
        currentStreak: 4,
        longestStreak: 4,
        lastCompletionDate: yesterday(),
        totalCompletions: 20,
      });

      const result = await recordCompletion(coupleId, userId);
      expect(result.currentStreak).toBe(5);
      expect(result.longestStreak).toBe(5);
      expect(result.lastCompletionDate).toBe(today());
      expect(result.totalCompletions).toBe(21);
    });

    it('updates longestStreak when currentStreak surpasses it', async () => {
      seedStreak(userId, {
        currentStreak: 10,
        longestStreak: 10,
        lastCompletionDate: yesterday(),
        totalCompletions: 50,
      });

      const result = await recordCompletion(coupleId, userId);
      expect(result.currentStreak).toBe(11);
      expect(result.longestStreak).toBe(11);
    });

    it('does not lower longestStreak after consecutive day', async () => {
      seedStreak(userId, {
        currentStreak: 2,
        longestStreak: 20,
        lastCompletionDate: yesterday(),
        totalCompletions: 30,
      });

      const result = await recordCompletion(coupleId, userId);
      expect(result.currentStreak).toBe(3);
      expect(result.longestStreak).toBe(20); // stays at previous high
    });

    /* ---------- Broken streak (gap > 1 day) ---------- */
    it('resets streak to 1 when gap is more than 1 day', async () => {
      seedStreak(userId, {
        currentStreak: 15,
        longestStreak: 15,
        lastCompletionDate: daysAgo(3),
        totalCompletions: 40,
      });

      const result = await recordCompletion(coupleId, userId);
      expect(result.currentStreak).toBe(1);
      expect(result.longestStreak).toBe(15); // preserved
      expect(result.totalCompletions).toBe(41);
      expect(result.lastCompletionDate).toBe(today());
    });

    it('resets streak to 1 when lastCompletionDate is null (first completion)', async () => {
      seedStreak(userId, {
        currentStreak: 0,
        longestStreak: 0,
        lastCompletionDate: null,
        totalCompletions: 0,
      });

      const result = await recordCompletion(coupleId, userId);
      expect(result.currentStreak).toBe(1);
    });

    /* ---------- Firestore sync ---------- */
    it('syncs streak to Firestore on new-day completion', async () => {
      seedStreak(userId, {
        currentStreak: 2,
        longestStreak: 5,
        lastCompletionDate: yesterday(),
        totalCompletions: 10,
      });

      await recordCompletion(coupleId, userId);

      // syncStreak is fire-and-forget, but setDoc should eventually be called
      // We need to flush the microtask queue
      await new Promise((r) => setTimeout(r, 0));

      expect(mockSetDoc).toHaveBeenCalledWith(
        expect.objectContaining({ path: expect.stringContaining('streaks') }),
        expect.objectContaining({ currentStreak: 3 }),
        { merge: true },
      );
    });

    it('syncs to Firestore when streak resets', async () => {
      seedStreak(userId, {
        currentStreak: 5,
        longestStreak: 5,
        lastCompletionDate: daysAgo(5),
        totalCompletions: 20,
      });

      await recordCompletion(coupleId, userId);
      await new Promise((r) => setTimeout(r, 0));

      expect(mockSetDoc).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({ currentStreak: 1 }),
        { merge: true },
      );
    });

    it('does not call Firestore when db is null', async () => {
      mockDb = null;

      await recordCompletion(coupleId, userId);
      await new Promise((r) => setTimeout(r, 0));

      expect(mockSetDoc).not.toHaveBeenCalled();
    });

    /* ---------- Firestore sync retry ---------- */
    it('retries Firestore sync on failure and succeeds', async () => {
      jest.useFakeTimers();
      const mathRandomSpy = jest.spyOn(Math, 'random').mockReturnValue(0);

      mockSetDoc.mockRejectedValueOnce(new Error('network error')).mockResolvedValueOnce(undefined);

      seedStreak(userId, {
        currentStreak: 1,
        longestStreak: 1,
        lastCompletionDate: yesterday(),
        totalCompletions: 5,
      });

      await recordCompletion(coupleId, userId);

      // First attempt fires immediately
      await jest.advanceTimersByTimeAsync(0);
      expect(mockSetDoc).toHaveBeenCalledTimes(1);

      // Wait for the retry delay (1000ms for attempt 0)
      await jest.advanceTimersByTimeAsync(1000);
      expect(mockSetDoc).toHaveBeenCalledTimes(2);

      mathRandomSpy.mockRestore();
      jest.useRealTimers();
    });

    it('logs warning after all retries exhausted', async () => {
      jest.useFakeTimers();
      const mathRandomSpy = jest.spyOn(Math, 'random').mockReturnValue(0);

      const error = new Error('persistent failure');
      mockSetDoc.mockRejectedValue(error);

      seedStreak(userId, {
        currentStreak: 1,
        longestStreak: 1,
        lastCompletionDate: yesterday(),
        totalCompletions: 5,
      });

      await recordCompletion(coupleId, userId);

      // Flush first attempt
      await jest.advanceTimersByTimeAsync(0);
      // Retry 1 after 1000ms
      await jest.advanceTimersByTimeAsync(1000);
      // Retry 2 after 2000ms
      await jest.advanceTimersByTimeAsync(2000);

      expect(mockSetDoc).toHaveBeenCalledTimes(3); // initial + 2 retries
      expect(mockLoggerWarn).toHaveBeenCalledWith('Sync streak failed after 3 attempts', error);

      mathRandomSpy.mockRestore();
      jest.useRealTimers();
    });

    /* ---------- Multiple users ---------- */
    it('tracks streaks independently per user', async () => {
      const userA = 'user-a';
      const userB = 'user-b';

      seedStreak(userA, {
        currentStreak: 5,
        longestStreak: 5,
        lastCompletionDate: yesterday(),
        totalCompletions: 10,
      });
      seedStreak(userB, {
        currentStreak: 2,
        longestStreak: 8,
        lastCompletionDate: daysAgo(3),
        totalCompletions: 20,
      });

      const resultA = await recordCompletion(coupleId, userA);
      const resultB = await recordCompletion(coupleId, userB);

      expect(resultA.currentStreak).toBe(6); // extended
      expect(resultB.currentStreak).toBe(1); // reset
    });
  });

  /* ================================================================ */
  /*  loadStreak                                                       */
  /* ================================================================ */
  describe('loadStreak', () => {
    const coupleId = 'couple-1';
    const userId = 'user-load';

    it('loads streak from Firestore and caches locally', async () => {
      const firestoreData: StreakData = {
        currentStreak: 7,
        longestStreak: 14,
        lastCompletionDate: '2025-06-20',
        totalCompletions: 50,
      };

      mockGetDoc.mockResolvedValue({
        exists: () => true,
        data: () => firestoreData,
      });

      const result = await loadStreak(coupleId, userId);

      expect(result).toEqual(firestoreData);
      // Verify it was saved locally
      expect(getLocalStreak(userId)).toEqual(firestoreData);
    });

    it('returns local streak when Firestore document does not exist', async () => {
      const localData: StreakData = {
        currentStreak: 3,
        longestStreak: 3,
        lastCompletionDate: '2025-06-18',
        totalCompletions: 10,
      };
      seedStreak(userId, localData);

      mockGetDoc.mockResolvedValue({
        exists: () => false,
        data: () => null,
      });

      const result = await loadStreak(coupleId, userId);
      expect(result).toEqual(localData);
    });

    it('falls back to local streak when Firestore throws', async () => {
      const localData: StreakData = {
        currentStreak: 2,
        longestStreak: 2,
        lastCompletionDate: '2025-06-17',
        totalCompletions: 5,
      };
      seedStreak(userId, localData);

      mockGetDoc.mockRejectedValue(new Error('offline'));

      const result = await loadStreak(coupleId, userId);
      expect(result).toEqual(localData);
      expect(mockLoggerWarn).toHaveBeenCalledWith(
        'Failed to load streak from Firestore',
        expect.any(Error),
      );
    });

    it('returns local streak when db is null', async () => {
      mockDb = null;

      const localData: StreakData = {
        currentStreak: 1,
        longestStreak: 1,
        lastCompletionDate: '2025-06-16',
        totalCompletions: 3,
      };
      seedStreak(userId, localData);

      const result = await loadStreak(coupleId, userId);
      expect(result).toEqual(localData);
      expect(mockGetDoc).not.toHaveBeenCalled();
    });

    it('returns default streak when db is null and no local data', async () => {
      mockDb = null;

      const result = await loadStreak(coupleId, 'no-local-data-user');
      expect(result).toEqual({
        currentStreak: 0,
        longestStreak: 0,
        lastCompletionDate: null,
        totalCompletions: 0,
      });
    });

    it('calls doc with correct Firestore path', async () => {
      mockGetDoc.mockResolvedValue({
        exists: () => false,
        data: () => null,
      });

      await loadStreak('couple-xyz', 'user-abc');

      expect(mockDoc).toHaveBeenCalledWith(
        expect.anything(),
        'couples',
        'couple-xyz',
        'streaks',
        'user-abc',
      );
    });
  });

  /* ================================================================ */
  /*  Edge cases & integration-like scenarios                          */
  /* ================================================================ */
  describe('edge cases', () => {
    const coupleId = 'couple-e';
    const userId = 'user-e';

    it('handles completion after very old lastCompletionDate', async () => {
      seedStreak(userId, {
        currentStreak: 100,
        longestStreak: 100,
        lastCompletionDate: '2020-01-01',
        totalCompletions: 200,
      });

      const result = await recordCompletion(coupleId, userId);
      expect(result.currentStreak).toBe(1); // reset
      expect(result.longestStreak).toBe(100); // preserved
    });

    it('handles multiple completions on the same day correctly', async () => {
      // First completion of the day
      const first = await recordCompletion(coupleId, userId);
      expect(first.currentStreak).toBe(1);
      expect(first.totalCompletions).toBe(1);

      // Second completion same day
      const second = await recordCompletion(coupleId, userId);
      expect(second.currentStreak).toBe(1); // unchanged
      expect(second.totalCompletions).toBe(2);

      // Third completion same day
      const third = await recordCompletion(coupleId, userId);
      expect(third.currentStreak).toBe(1); // unchanged
      expect(third.totalCompletions).toBe(3);
    });

    it('builds a multi-day streak correctly through simulated days', async () => {
      // Simulate day 1
      seedStreak(userId, {
        currentStreak: 0,
        longestStreak: 0,
        lastCompletionDate: null,
        totalCompletions: 0,
      });
      const day1 = await recordCompletion(coupleId, userId);
      expect(day1.currentStreak).toBe(1);

      // Simulate day 2: set lastCompletionDate to yesterday so it looks consecutive
      seedStreak(userId, {
        ...day1,
        lastCompletionDate: yesterday(),
      });
      const day2 = await recordCompletion(coupleId, userId);
      expect(day2.currentStreak).toBe(2);

      // Simulate day 3
      seedStreak(userId, {
        ...day2,
        lastCompletionDate: yesterday(),
      });
      const day3 = await recordCompletion(coupleId, userId);
      expect(day3.currentStreak).toBe(3);
      expect(day3.longestStreak).toBe(3);
    });

    it('preserves longestStreak after break and new streak', async () => {
      // Had a long streak, then broke it
      seedStreak(userId, {
        currentStreak: 20,
        longestStreak: 20,
        lastCompletionDate: daysAgo(5),
        totalCompletions: 100,
      });

      // Break → reset to 1
      const afterBreak = await recordCompletion(coupleId, userId);
      expect(afterBreak.currentStreak).toBe(1);
      expect(afterBreak.longestStreak).toBe(20);

      // Next day → grow to 2
      seedStreak(userId, {
        ...afterBreak,
        lastCompletionDate: yesterday(),
      });
      const afterNext = await recordCompletion(coupleId, userId);
      expect(afterNext.currentStreak).toBe(2);
      expect(afterNext.longestStreak).toBe(20); // still old record
    });

    it('handles future lastCompletionDate gracefully (resets streak)', async () => {
      // Somehow the date is in the future (clock skew, etc.)
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 5);
      seedStreak(userId, {
        currentStreak: 10,
        longestStreak: 10,
        lastCompletionDate: formatLocal(futureDate),
        totalCompletions: 20,
      });

      const result = await recordCompletion(coupleId, userId);
      // Future date !== today and !== yesterday, so streak resets
      expect(result.currentStreak).toBe(1);
    });
  });
});
