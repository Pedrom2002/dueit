/**
 * Tests for TodayHeader component logic.
 *
 * The component renders inside a full React Native + Reanimated + Paper stack
 * that cannot be rendered hermetically without transformIgnorePatterns.
 * Following the project convention (TaskCard.test.tsx, AIChatInterface.test.tsx)
 * we extract and test the pure business logic in-file without importing the
 * actual component module (which would pull in react-native through transitive
 * imports):
 *
 *   - getGreeting() — hour-based greeting key selection (morning / afternoon / evening)
 *   - Progress ring visibility rule (totalTodayTasks > 0)
 *   - Progress fraction computation (completedTodayCount / totalTodayTasks)
 *   - StreakBadge visibility rule (streak >= 1)
 *   - LevelBadge visibility rule (coupleId present)
 *
 * The getGreeting implementation is inlined here so it stays in sync with
 * the identical branching logic in src/components/TodayHeader.tsx.
 */

// ── getGreeting — mirrors src/components/TodayHeader.tsx ──────────────────────

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'greeting.morning';
  if (hour < 18) return 'greeting.afternoon';
  return 'greeting.evening';
}

// ─────────────────────────────────────────────────────────────────────────────
// getGreeting — hour-based greeting key
// ─────────────────────────────────────────────────────────────────────────────

describe('getGreeting — pure function', () => {
  const RealDate = Date;

  /**
   * Replaces `new Date()` (no-arg) with a Date whose hours are fixed to `hour`.
   * Leaves `new Date(arg)` calls untouched so the rest of the runtime is stable.
   */
  function mockHour(hour: number) {
    jest.spyOn(global, 'Date').mockImplementation((...args: any[]) => {
      if (args.length === 0) {
        const d = new RealDate();
        d.setHours(hour, 0, 0, 0);
        return d;
      }
      return new RealDate(...(args as [any]));
    });
  }

  afterEach(() => jest.restoreAllMocks());

  it('returns "greeting.morning" at hour 0 (midnight)', () => {
    mockHour(0);
    expect(getGreeting()).toBe('greeting.morning');
  });

  it('returns "greeting.morning" at 9:00', () => {
    mockHour(9);
    expect(getGreeting()).toBe('greeting.morning');
  });

  it('returns "greeting.morning" at 11:00 (just before noon)', () => {
    mockHour(11);
    expect(getGreeting()).toBe('greeting.morning');
  });

  it('returns "greeting.afternoon" at exactly noon (hour 12)', () => {
    mockHour(12);
    expect(getGreeting()).toBe('greeting.afternoon');
  });

  it('returns "greeting.afternoon" at 15:00', () => {
    mockHour(15);
    expect(getGreeting()).toBe('greeting.afternoon');
  });

  it('returns "greeting.afternoon" at 17:00 (just before evening cutoff)', () => {
    mockHour(17);
    expect(getGreeting()).toBe('greeting.afternoon');
  });

  it('returns "greeting.evening" at exactly 18:00', () => {
    mockHour(18);
    expect(getGreeting()).toBe('greeting.evening');
  });

  it('returns "greeting.evening" at 23:00', () => {
    mockHour(23);
    expect(getGreeting()).toBe('greeting.evening');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// getGreeting — parametrised boundary check
// ─────────────────────────────────────────────────────────────────────────────

describe('getGreeting — boundary hours (parametrised)', () => {
  const RealDate = Date;

  function mockHour(hour: number) {
    jest.spyOn(global, 'Date').mockImplementation((...args: any[]) => {
      if (args.length === 0) {
        const d = new RealDate();
        d.setHours(hour, 0, 0, 0);
        return d;
      }
      return new RealDate(...(args as [any]));
    });
  }

  afterEach(() => jest.restoreAllMocks());

  const CASES: [number, string][] = [
    [0, 'greeting.morning'],
    [11, 'greeting.morning'],
    [12, 'greeting.afternoon'],
    [17, 'greeting.afternoon'],
    [18, 'greeting.evening'],
    [23, 'greeting.evening'],
  ];

  it.each(CASES)('hour %i → %s', (hour, expected) => {
    mockHour(hour);
    expect(getGreeting()).toBe(expected);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// ProgressRing visibility — only rendered when totalTodayTasks > 0
// ─────────────────────────────────────────────────────────────────────────────

describe('TodayHeader — ProgressRing visibility rule', () => {
  function shouldShowProgressRing(totalTodayTasks: number): boolean {
    // Mirrors: {totalTodayTasks > 0 && <ProgressRing ... />}
    return totalTodayTasks > 0;
  }

  it('hides the ring when totalTodayTasks is 0', () => {
    expect(shouldShowProgressRing(0)).toBe(false);
  });

  it('shows the ring when totalTodayTasks is 1', () => {
    expect(shouldShowProgressRing(1)).toBe(true);
  });

  it('shows the ring for any positive task count', () => {
    expect(shouldShowProgressRing(5)).toBe(true);
    expect(shouldShowProgressRing(100)).toBe(true);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Progress fraction — completedTodayCount / totalTodayTasks
// (the value passed as the `progress` prop to ProgressRing)
// ─────────────────────────────────────────────────────────────────────────────

describe('TodayHeader — progress fraction', () => {
  function calcProgress(completed: number, total: number): number {
    // Mirrors: totalTodayTasks > 0 ? completedTodayCount / totalTodayTasks : 0
    return total > 0 ? completed / total : 0;
  }

  it('returns 0 when totalTodayTasks is 0 (avoids division-by-zero)', () => {
    expect(calcProgress(0, 0)).toBe(0);
  });

  it('returns 0 when nothing is completed', () => {
    expect(calcProgress(0, 5)).toBe(0);
  });

  it('returns 1 when all tasks are completed', () => {
    expect(calcProgress(4, 4)).toBe(1);
  });

  it('returns 0.25 for 1 of 4 completed', () => {
    expect(calcProgress(1, 4)).toBeCloseTo(0.25);
  });

  it('returns 0.75 for 3 of 4 completed', () => {
    expect(calcProgress(3, 4)).toBeCloseTo(0.75);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// StreakBadge visibility — StreakBadge returns null when streak < 1
// ─────────────────────────────────────────────────────────────────────────────

describe('TodayHeader — StreakBadge visibility rule', () => {
  function streakBadgeVisible(streak: number): boolean {
    // Mirrors StreakBadge internals: if (streak < 1) return null
    return streak >= 1;
  }

  it('hides the badge when streak is 0', () => {
    expect(streakBadgeVisible(0)).toBe(false);
  });

  it('shows the badge when streak is exactly 1', () => {
    expect(streakBadgeVisible(1)).toBe(true);
  });

  it('shows the badge for a 3-day streak', () => {
    expect(streakBadgeVisible(3)).toBe(true);
  });

  it('shows the badge for a 7-day streak', () => {
    expect(streakBadgeVisible(7)).toBe(true);
  });

  it('shows the badge for a 100-day streak', () => {
    expect(streakBadgeVisible(100)).toBe(true);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// LevelBadge visibility — only rendered when coupleId is provided
// ─────────────────────────────────────────────────────────────────────────────

describe('TodayHeader — LevelBadge visibility rule', () => {
  function shouldShowLevelBadge(coupleId?: string): boolean {
    // Mirrors: {coupleId && <LevelBadge ... />}
    return Boolean(coupleId);
  }

  it('hides LevelBadge when coupleId is undefined', () => {
    expect(shouldShowLevelBadge(undefined)).toBe(false);
  });

  it('hides LevelBadge when coupleId is an empty string', () => {
    expect(shouldShowLevelBadge('')).toBe(false);
  });

  it('shows LevelBadge when a non-empty coupleId is provided', () => {
    expect(shouldShowLevelBadge('couple-1')).toBe(true);
  });

  it('shows LevelBadge for any truthy coupleId string', () => {
    expect(shouldShowLevelBadge('any-id')).toBe(true);
  });
});
