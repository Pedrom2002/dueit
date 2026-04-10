/**
 * Comprehensive tests for badgeService.
 * Covers: all exported functions, badge unlock logic, category locale
 * variants, edge cases, Firestore sync with retries, and error handling.
 */

import {
  BADGE_DEFINITIONS,
  getUserBadges,
  getBadgeList,
  onTaskCompleted,
  onRecurringCreated,
  onThanksGiven,
  onCleanSweep,
  onPerfectWeek,
  loadBadges,
  type BadgeId,
  type UserBadges,
} from '@/src/services/badgeService';

const mockDoc = jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') }));
const mockGetDoc = jest.fn();
const mockSetDoc = jest.fn().mockResolvedValue(undefined);

jest.mock('firebase/firestore', () => ({
  doc: (...args: unknown[]) => mockDoc(args[0], ...(args.slice(1) as string[])),
  getDoc: (ref: unknown) => mockGetDoc(ref),
  setDoc: (ref: unknown, data: unknown, opts?: unknown) => mockSetDoc(ref, data, opts),
  serverTimestamp: () => ({ _type: 'serverTimestamp' }),
}));

// Shared in-memory store used by createSafeStorage mock
const mockMmkvStore = new Map<string, any>();
jest.mock('@/src/utils/storage', () => ({
  createSafeStorage: () => ({
    getString: (key: string) => mockMmkvStore.get(key),
    set: (key: string, value: any) => mockMmkvStore.set(key, value),
    delete: (key: string) => mockMmkvStore.delete(key),
    getBoolean: () => undefined,
    getNumber: () => undefined,
    contains: (key: string) => mockMmkvStore.has(key),
    getAllKeys: () => Array.from(mockMmkvStore.keys()),
    remove: (key: string) => mockMmkvStore.delete(key),
  }),
}));

jest.mock('@/src/utils/logger', () => ({ logger: { warn: jest.fn() } }));

// Default: db is a truthy mock object so syncBadges actually calls setDoc
let mockDb: any = { _type: 'mockDb' };
jest.mock('@/src/services/firebase', () => ({
  get db() {
    return mockDb;
  },
}));

// Get mock references after imports
const mockLoggerWarn = (jest.requireMock('@/src/utils/logger') as { logger: { warn: jest.Mock } })
  .logger.warn;

// Helper to seed local badge data for a user
function seedBadges(userId: string, data: UserBadges) {
  mockMmkvStore.set(`badges:${userId}`, JSON.stringify(data));
}

function makeBadges(overrides: Partial<UserBadges> = {}): UserBadges {
  return {
    unlocked: {},
    stats: {
      totalCompleted: 0,
      earlyCompletions: 0,
      recurringCreated: 0,
      thanksGiven: 0,
      categoryCompletions: {},
    },
    ...overrides,
  };
}

describe('badgeService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockMmkvStore.clear();
    mockDb = { _type: 'mockDb' };
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2025-06-15T10:00:00Z')); // 10am UTC by default
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  // ─── BADGE_DEFINITIONS ───

  describe('BADGE_DEFINITIONS', () => {
    it('has all 10 badges defined', () => {
      expect(Object.keys(BADGE_DEFINITIONS)).toHaveLength(10);
    });

    it('each badge has id, emoji, nameKey, and descriptionKey', () => {
      for (const [key, badge] of Object.entries(BADGE_DEFINITIONS)) {
        expect(badge.id).toBe(key);
        expect(badge.emoji).toBeTruthy();
        expect(badge.nameKey).toMatch(/^badges\./);
        expect(badge.descriptionKey).toMatch(/_desc$/);
      }
    });

    const expectedIds: BadgeId[] = [
      'first_step',
      'together',
      'clean_sweep',
      'perfect_week',
      'balanced',
      'early_bird',
      'home_master',
      'chef',
      'organizer',
      'grateful',
    ];
    it.each(expectedIds)('contains badge "%s"', (id) => {
      expect(BADGE_DEFINITIONS[id]).toBeDefined();
    });
  });

  // ─── getUserBadges ───

  describe('getUserBadges', () => {
    it('returns default badges for a new user', () => {
      const badges = getUserBadges('new-user');
      expect(badges.stats.totalCompleted).toBe(0);
      expect(badges.stats.earlyCompletions).toBe(0);
      expect(badges.stats.recurringCreated).toBe(0);
      expect(badges.stats.thanksGiven).toBe(0);
      expect(badges.stats.categoryCompletions).toEqual({});
      expect(badges.unlocked).toEqual({});
    });

    it('returns persisted badges when storage has data', () => {
      const data = makeBadges({ stats: { ...makeBadges().stats, totalCompleted: 42 } });
      seedBadges('user-1', data);
      const badges = getUserBadges('user-1');
      expect(badges.stats.totalCompleted).toBe(42);
    });
  });

  // ─── getBadgeList ───

  describe('getBadgeList', () => {
    it('returns all 10 badges with unlocked=false for new user', () => {
      const list = getBadgeList('new-user');
      expect(list).toHaveLength(10);
      expect(list.every((b) => b.unlocked === false)).toBe(true);
      expect(list.every((b) => b.unlockedAt === undefined)).toBe(true);
    });

    it('marks badges as unlocked when user has them', () => {
      const data = makeBadges({ unlocked: { first_step: 1000, together: 2000 } });
      seedBadges('user-2', data);
      const list = getBadgeList('user-2');

      const firstStep = list.find((b) => b.id === 'first_step')!;
      expect(firstStep.unlocked).toBe(true);
      expect(firstStep.unlockedAt).toBe(1000);

      const together = list.find((b) => b.id === 'together')!;
      expect(together.unlocked).toBe(true);
      expect(together.unlockedAt).toBe(2000);

      const cleanSweep = list.find((b) => b.id === 'clean_sweep')!;
      expect(cleanSweep.unlocked).toBe(false);
    });
  });

  // ─── onTaskCompleted ───

  describe('onTaskCompleted', () => {
    it('increments totalCompleted and unlocks first_step on first completion', async () => {
      const result = await onTaskCompleted('user-a', 'couple-1');
      expect(result.allBadges.stats.totalCompleted).toBe(1);
      expect(result.newBadges).toContain('first_step');
      expect(result.newBadges).toContain('together'); // hasCoupleId is always true
    });

    it('does not re-unlock already unlocked badges', async () => {
      const data = makeBadges({
        unlocked: { first_step: 100, together: 200 },
        stats: { ...makeBadges().stats, totalCompleted: 5 },
      });
      seedBadges('user-b', data);
      const result = await onTaskCompleted('user-b', 'couple-1');
      expect(result.newBadges).not.toContain('first_step');
      expect(result.newBadges).not.toContain('together');
      expect(result.allBadges.stats.totalCompleted).toBe(6);
    });

    it('increments categoryCompletions when categoryId is provided', async () => {
      const result = await onTaskCompleted('user-c', 'couple-1', 'cleaning');
      expect(result.allBadges.stats.categoryCompletions['cleaning']).toBe(1);
    });

    it('does not increment categoryCompletions when categoryId is undefined', async () => {
      const result = await onTaskCompleted('user-d', 'couple-1');
      expect(Object.keys(result.allBadges.stats.categoryCompletions)).toHaveLength(0);
    });

    it('increments earlyCompletions when hour < 8 (early bird)', async () => {
      jest.setSystemTime(new Date('2025-06-15T05:00:00')); // 5am local
      const result = await onTaskCompleted('user-early', 'couple-1');
      expect(result.allBadges.stats.earlyCompletions).toBe(1);
    });

    it('does not increment earlyCompletions when hour >= 8', async () => {
      jest.setSystemTime(new Date('2025-06-15T10:00:00')); // 10am local
      const result = await onTaskCompleted('user-late', 'couple-1');
      expect(result.allBadges.stats.earlyCompletions).toBe(0);
    });

    it('unlocks early_bird after 5 early completions', async () => {
      const data = makeBadges({
        unlocked: { first_step: 1, together: 1 },
        stats: { ...makeBadges().stats, totalCompleted: 10, earlyCompletions: 4 },
      });
      seedBadges('user-eb', data);
      jest.setSystemTime(new Date('2025-06-15T06:00:00')); // 6am local
      const result = await onTaskCompleted('user-eb', 'couple-1');
      expect(result.allBadges.stats.earlyCompletions).toBe(5);
      expect(result.newBadges).toContain('early_bird');
    });

    it('persists badges to local storage', async () => {
      await onTaskCompleted('user-persist', 'couple-1');
      const raw = mockMmkvStore.get('badges:user-persist');
      expect(raw).toBeTruthy();
      const parsed = JSON.parse(raw);
      expect(parsed.stats.totalCompleted).toBe(1);
    });

    it('calls syncBadges (setDoc) for Firestore persistence', async () => {
      await onTaskCompleted('user-sync', 'couple-1');
      // Allow the fire-and-forget sync to execute
      await jest.advanceTimersByTimeAsync(0);
      expect(mockSetDoc).toHaveBeenCalledWith(
        expect.objectContaining({ path: expect.stringContaining('couple-1') }),
        expect.objectContaining({ stats: expect.any(Object) }),
        { merge: true },
      );
    });
  });

  // ─── Category-based badges (home_master, chef) ───

  describe('category-based badge unlocks', () => {
    it.each(['casa', 'home', 'lar', 'Casa', 'HOME', 'Lar'])(
      'unlocks home_master at 100 completions with category "%s"',
      async (category) => {
        const data = makeBadges({
          unlocked: { first_step: 1, together: 1 },
          stats: {
            ...makeBadges().stats,
            totalCompleted: 100,
            categoryCompletions: { [category]: 99 },
          },
        });
        seedBadges('user-home', data);
        const result = await onTaskCompleted('user-home', 'couple-1', category);
        expect(result.newBadges).toContain('home_master');
        // Clean up for next iteration
        mockMmkvStore.clear();
      },
    );

    it.each(['cozinha', 'kitchen', 'cooking', 'Cozinha', 'KITCHEN', 'Cooking'])(
      'unlocks chef at 20 completions with category "%s"',
      async (category) => {
        const data = makeBadges({
          unlocked: { first_step: 1, together: 1 },
          stats: {
            ...makeBadges().stats,
            totalCompleted: 20,
            categoryCompletions: { [category]: 19 },
          },
        });
        seedBadges('user-chef', data);
        const result = await onTaskCompleted('user-chef', 'couple-1', category);
        expect(result.newBadges).toContain('chef');
        mockMmkvStore.clear();
      },
    );

    it('does not unlock home_master below 50', async () => {
      const data = makeBadges({
        unlocked: { first_step: 1, together: 1 },
        stats: {
          ...makeBadges().stats,
          totalCompleted: 10,
          categoryCompletions: { home: 48 },
        },
      });
      seedBadges('user-no-home', data);
      const result = await onTaskCompleted('user-no-home', 'couple-1', 'home');
      expect(result.newBadges).not.toContain('home_master');
    });

    it('does not unlock chef below 20', async () => {
      const data = makeBadges({
        unlocked: { first_step: 1, together: 1 },
        stats: {
          ...makeBadges().stats,
          totalCompleted: 5,
          categoryCompletions: { kitchen: 18 },
        },
      });
      seedBadges('user-no-chef', data);
      const result = await onTaskCompleted('user-no-chef', 'couple-1', 'kitchen');
      expect(result.newBadges).not.toContain('chef');
    });

    it('aggregates counts across locale variants for home_master', async () => {
      const data = makeBadges({
        unlocked: { first_step: 1, together: 1 },
        stats: {
          ...makeBadges().stats,
          totalCompleted: 100,
          categoryCompletions: { casa: 40, home: 30, lar: 29 },
        },
      });
      seedBadges('user-multi', data);
      // Adding one more to "home" => casa(40)+home(31)+lar(29)=100
      const result = await onTaskCompleted('user-multi', 'couple-1', 'home');
      expect(result.newBadges).toContain('home_master');
    });

    it('aggregates counts across locale variants for chef', async () => {
      const data = makeBadges({
        unlocked: { first_step: 1, together: 1 },
        stats: {
          ...makeBadges().stats,
          totalCompleted: 20,
          categoryCompletions: { cozinha: 10, kitchen: 5, cooking: 4 },
        },
      });
      seedBadges('user-multi-chef', data);
      const result = await onTaskCompleted('user-multi-chef', 'couple-1', 'cooking');
      expect(result.newBadges).toContain('chef');
    });

    it('does not match unrelated category names for home_master', async () => {
      const data = makeBadges({
        unlocked: { first_step: 1, together: 1 },
        stats: {
          ...makeBadges().stats,
          totalCompleted: 60,
          categoryCompletions: { garden: 55 },
        },
      });
      seedBadges('user-garden', data);
      const result = await onTaskCompleted('user-garden', 'couple-1', 'garden');
      expect(result.newBadges).not.toContain('home_master');
    });
  });

  // ─── onRecurringCreated ───

  describe('onRecurringCreated', () => {
    it('increments recurringCreated', () => {
      const result = onRecurringCreated('user-rec', 'couple-1');
      const badges = getUserBadges('user-rec');
      expect(badges.stats.recurringCreated).toBe(1);
      // first_step is not unlocked (totalCompleted is 0)
      expect(result).not.toContain('first_step');
    });

    it('unlocks organizer at 10 recurring tasks', () => {
      const data = makeBadges({
        unlocked: { together: 1 },
        stats: { ...makeBadges().stats, recurringCreated: 9 },
      });
      seedBadges('user-org', data);
      const result = onRecurringCreated('user-org', 'couple-1');
      expect(result).toContain('organizer');
    });

    it('does not unlock organizer below 10', () => {
      const data = makeBadges({
        stats: { ...makeBadges().stats, recurringCreated: 8 },
      });
      seedBadges('user-org-low', data);
      const result = onRecurringCreated('user-org-low', 'couple-1');
      expect(result).not.toContain('organizer');
    });

    it('does not re-unlock organizer', () => {
      const data = makeBadges({
        unlocked: { organizer: 1, together: 1 },
        stats: { ...makeBadges().stats, recurringCreated: 15 },
      });
      seedBadges('user-org-dup', data);
      const result = onRecurringCreated('user-org-dup', 'couple-1');
      expect(result).not.toContain('organizer');
    });
  });

  // ─── onThanksGiven ───

  describe('onThanksGiven', () => {
    it('increments thanksGiven', () => {
      onThanksGiven('user-thx', 'couple-1');
      const badges = getUserBadges('user-thx');
      expect(badges.stats.thanksGiven).toBe(1);
    });

    it('unlocks grateful at 10 thanks', () => {
      const data = makeBadges({
        unlocked: { together: 1 },
        stats: { ...makeBadges().stats, thanksGiven: 9 },
      });
      seedBadges('user-gr', data);
      const result = onThanksGiven('user-gr', 'couple-1');
      expect(result).toContain('grateful');
    });

    it('does not unlock grateful below 10', () => {
      const data = makeBadges({
        stats: { ...makeBadges().stats, thanksGiven: 8 },
      });
      seedBadges('user-gr-low', data);
      const result = onThanksGiven('user-gr-low', 'couple-1');
      expect(result).not.toContain('grateful');
    });

    it('does not re-unlock grateful', () => {
      const data = makeBadges({
        unlocked: { grateful: 1, together: 1 },
        stats: { ...makeBadges().stats, thanksGiven: 20 },
      });
      seedBadges('user-gr-dup', data);
      const result = onThanksGiven('user-gr-dup', 'couple-1');
      expect(result).not.toContain('grateful');
    });
  });

  // ─── onCleanSweep ───

  describe('onCleanSweep', () => {
    it('unlocks clean_sweep on first call', () => {
      const result = onCleanSweep('user-cs', 'couple-1');
      expect(result).toEqual(['clean_sweep']);
      const badges = getUserBadges('user-cs');
      expect(badges.unlocked.clean_sweep).toBeDefined();
    });

    it('returns empty array if already unlocked', () => {
      const data = makeBadges({ unlocked: { clean_sweep: 100 } });
      seedBadges('user-cs-dup', data);
      const result = onCleanSweep('user-cs-dup', 'couple-1');
      expect(result).toEqual([]);
    });

    it('persists the unlock to local storage', () => {
      onCleanSweep('user-cs-persist', 'couple-1');
      const raw = mockMmkvStore.get('badges:user-cs-persist');
      const parsed = JSON.parse(raw);
      expect(parsed.unlocked.clean_sweep).toBeTruthy();
    });

    it('calls syncBadges on new unlock', async () => {
      onCleanSweep('user-cs-sync', 'couple-1');
      await jest.advanceTimersByTimeAsync(0);
      expect(mockSetDoc).toHaveBeenCalled();
    });
  });

  // ─── onPerfectWeek ───

  describe('onPerfectWeek', () => {
    it('unlocks perfect_week on first call', () => {
      const result = onPerfectWeek('user-pw', 'couple-1');
      expect(result).toEqual(['perfect_week']);
      const badges = getUserBadges('user-pw');
      expect(badges.unlocked.perfect_week).toBeDefined();
    });

    it('returns empty array if already unlocked', () => {
      const data = makeBadges({ unlocked: { perfect_week: 100 } });
      seedBadges('user-pw-dup', data);
      const result = onPerfectWeek('user-pw-dup', 'couple-1');
      expect(result).toEqual([]);
    });

    it('persists the unlock to local storage', () => {
      onPerfectWeek('user-pw-persist', 'couple-1');
      const raw = mockMmkvStore.get('badges:user-pw-persist');
      const parsed = JSON.parse(raw);
      expect(parsed.unlocked.perfect_week).toBeTruthy();
    });
  });

  // ─── loadBadges ───

  describe('loadBadges', () => {
    it('returns Firestore data when doc exists', async () => {
      const firestoreData: UserBadges = makeBadges({
        unlocked: { first_step: 500 },
        stats: { ...makeBadges().stats, totalCompleted: 99 },
      });
      mockGetDoc.mockResolvedValue({
        exists: () => true,
        data: () => firestoreData,
      });

      const result = await loadBadges('couple-1', 'user-load');
      expect(result.stats.totalCompleted).toBe(99);
      expect(result.unlocked.first_step).toBe(500);
    });

    it('persists Firestore data to local storage', async () => {
      const firestoreData: UserBadges = makeBadges({
        stats: { ...makeBadges().stats, totalCompleted: 77 },
      });
      mockGetDoc.mockResolvedValue({
        exists: () => true,
        data: () => firestoreData,
      });

      await loadBadges('couple-1', 'user-load-persist');
      const local = getUserBadges('user-load-persist');
      expect(local.stats.totalCompleted).toBe(77);
    });

    it('returns local badges when Firestore doc does not exist', async () => {
      const localData = makeBadges({
        stats: { ...makeBadges().stats, totalCompleted: 33 },
      });
      seedBadges('user-load-local', localData);
      mockGetDoc.mockResolvedValue({
        exists: () => false,
        data: () => null,
      });

      const result = await loadBadges('couple-1', 'user-load-local');
      expect(result.stats.totalCompleted).toBe(33);
    });

    it('returns local badges on Firestore error', async () => {
      const localData = makeBadges({
        stats: { ...makeBadges().stats, totalCompleted: 11 },
      });
      seedBadges('user-load-err', localData);
      mockGetDoc.mockRejectedValue(new Error('Network error'));

      const result = await loadBadges('couple-1', 'user-load-err');
      expect(result.stats.totalCompleted).toBe(11);
      expect(mockLoggerWarn).toHaveBeenCalledWith(
        'Failed to load badges from Firestore',
        expect.any(Error),
      );
    });

    it('returns local badges when db is null', async () => {
      mockDb = null;
      const localData = makeBadges({
        stats: { ...makeBadges().stats, totalCompleted: 5 },
      });
      seedBadges('user-no-db', localData);

      const result = await loadBadges('couple-1', 'user-no-db');
      expect(result.stats.totalCompleted).toBe(5);
      expect(mockGetDoc).not.toHaveBeenCalled();
    });
  });

  // ─── syncBadges (tested indirectly through exported functions) ───

  describe('syncBadges (Firestore sync)', () => {
    it('does not call setDoc when db is null', async () => {
      mockDb = null;
      await onTaskCompleted('user-no-sync', 'couple-1');
      await jest.advanceTimersByTimeAsync(0);
      expect(mockSetDoc).not.toHaveBeenCalled();
    });

    it('retries on failure up to 2 times then logs warning', async () => {
      const mathRandomSpy = jest.spyOn(Math, 'random').mockReturnValue(0);

      mockSetDoc
        .mockRejectedValueOnce(new Error('fail 1'))
        .mockRejectedValueOnce(new Error('fail 2'))
        .mockRejectedValueOnce(new Error('fail 3'));

      await onTaskCompleted('user-retry', 'couple-1');

      // Advance through retry delays: 1s for first retry, 2s for second
      await jest.advanceTimersByTimeAsync(1000);
      await jest.advanceTimersByTimeAsync(2000);
      await jest.advanceTimersByTimeAsync(0);

      expect(mockSetDoc).toHaveBeenCalledTimes(3); // initial + 2 retries
      expect(mockLoggerWarn).toHaveBeenCalledWith(
        'Sync badges failed after 3 attempts',
        expect.any(Error),
      );

      mathRandomSpy.mockRestore();
    });

    it('succeeds on second attempt after first failure', async () => {
      const mathRandomSpy = jest.spyOn(Math, 'random').mockReturnValue(0);

      mockSetDoc.mockRejectedValueOnce(new Error('transient')).mockResolvedValueOnce(undefined);

      await onTaskCompleted('user-retry-ok', 'couple-1');

      // Advance past the 1s retry delay
      await jest.advanceTimersByTimeAsync(1000);
      await jest.advanceTimersByTimeAsync(0);

      expect(mockSetDoc).toHaveBeenCalledTimes(2);
      expect(mockLoggerWarn).not.toHaveBeenCalled();

      mathRandomSpy.mockRestore();
    });

    it('passes correct Firestore path', async () => {
      await onTaskCompleted('user-path', 'my-couple');
      await jest.advanceTimersByTimeAsync(0);

      expect(mockDoc).toHaveBeenCalledWith(
        expect.anything(),
        'couples',
        'my-couple',
        'badges',
        'user-path',
      );
    });

    it('passes merge option to setDoc', async () => {
      await onTaskCompleted('user-merge', 'couple-1');
      await jest.advanceTimersByTimeAsync(0);

      expect(mockSetDoc).toHaveBeenCalledWith(expect.anything(), expect.any(Object), {
        merge: true,
      });
    });
  });

  // ─── checkBadgeUnlocks (via combined scenarios) ───

  describe('checkBadgeUnlocks — combined scenarios', () => {
    it('unlocks together badge (hasCoupleId is always true in onTaskCompleted)', async () => {
      const result = await onTaskCompleted('user-couple', 'couple-1');
      expect(result.newBadges).toContain('together');
    });

    it('never unlocks perfect_week via checkBadgeUnlocks (condition is false)', async () => {
      // perfect_week can only be unlocked via onPerfectWeek, not via stats
      const data = makeBadges({
        stats: { ...makeBadges().stats, totalCompleted: 1000 },
      });
      seedBadges('user-no-pw', data);
      const result = await onTaskCompleted('user-no-pw', 'couple-1');
      expect(result.newBadges).not.toContain('perfect_week');
    });

    it('never unlocks balanced badge via checkBadgeUnlocks (no condition)', async () => {
      // balanced badge has no unlock logic in checkBadgeUnlocks
      const data = makeBadges({
        stats: { ...makeBadges().stats, totalCompleted: 1000 },
      });
      seedBadges('user-no-bal', data);
      const result = await onTaskCompleted('user-no-bal', 'couple-1');
      expect(result.newBadges).not.toContain('balanced');
    });

    it('unlocks multiple badges at once', async () => {
      jest.setSystemTime(new Date('2025-06-15T06:00:00')); // early bird hour
      const data = makeBadges({
        stats: {
          totalCompleted: 0,
          earlyCompletions: 4,
          recurringCreated: 0,
          thanksGiven: 0,
          categoryCompletions: { home: 99 },
        },
      });
      seedBadges('user-multi-unlock', data);
      const result = await onTaskCompleted('user-multi-unlock', 'couple-1', 'home');
      // Should unlock: first_step, together, early_bird, home_master
      expect(result.newBadges).toContain('first_step');
      expect(result.newBadges).toContain('together');
      expect(result.newBadges).toContain('early_bird');
      expect(result.newBadges).toContain('home_master');
    });
  });

  // ─── Edge cases ───

  describe('edge cases', () => {
    it('handles boundary: exactly 8am does not count as early', async () => {
      jest.setSystemTime(new Date('2025-06-15T08:00:00'));
      const result = await onTaskCompleted('user-boundary', 'couple-1');
      expect(result.allBadges.stats.earlyCompletions).toBe(0);
    });

    it('handles boundary: 7:59am counts as early', async () => {
      jest.setSystemTime(new Date('2025-06-15T07:59:00'));
      const result = await onTaskCompleted('user-759', 'couple-1');
      expect(result.allBadges.stats.earlyCompletions).toBe(1);
    });

    it('handles midnight (0:00) as early', async () => {
      jest.setSystemTime(new Date('2025-06-15T00:00:00'));
      const result = await onTaskCompleted('user-midnight', 'couple-1');
      expect(result.allBadges.stats.earlyCompletions).toBe(1);
    });

    it('different users have independent badge storage', async () => {
      await onTaskCompleted('user-x', 'couple-1');
      await onTaskCompleted('user-y', 'couple-1');

      const badgesX = getUserBadges('user-x');
      const badgesY = getUserBadges('user-y');
      expect(badgesX.stats.totalCompleted).toBe(1);
      expect(badgesY.stats.totalCompleted).toBe(1);
    });

    it('category completions accumulate across multiple calls', async () => {
      await onTaskCompleted('user-acc', 'couple-1', 'cleaning');
      await onTaskCompleted('user-acc', 'couple-1', 'cleaning');
      await onTaskCompleted('user-acc', 'couple-1', 'cleaning');
      const badges = getUserBadges('user-acc');
      expect(badges.stats.categoryCompletions['cleaning']).toBe(3);
    });

    it('multiple categories track independently', async () => {
      await onTaskCompleted('user-cat', 'couple-1', 'cleaning');
      await onTaskCompleted('user-cat', 'couple-1', 'kitchen');
      await onTaskCompleted('user-cat', 'couple-1', 'cleaning');
      const badges = getUserBadges('user-cat');
      expect(badges.stats.categoryCompletions['cleaning']).toBe(2);
      expect(badges.stats.categoryCompletions['kitchen']).toBe(1);
    });
  });
});
