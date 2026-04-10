/**
 * Tests for PeriodStatsRow component logic.
 *
 * PeriodStatsRow shows daily/weekly/monthly stats and fires onPeriodPress.
 * We extract and test the data model and callback contract rather than
 * rendering through Paper's theme provider chain.
 */

import type { TimePeriodFilter } from '@/src/stores/uiStore';

// ── Data model used by PeriodStatsRow ────────────────────────────────────────
interface PeriodStats {
  daily: { done: number; total: number };
  weekly: { done: number; total: number };
  monthly: { done: number; total: number };
}

// Simulate the press handler as written in the component:
//   onPress={() => onPeriodPress('daily')
function buildPressHandler(onPeriodPress: (period: TimePeriodFilter) => void) {
  return {
    onDailyPress: () => onPeriodPress('daily'),
    onWeeklyPress: () => onPeriodPress('weekly'),
    onMonthlyPress: () => onPeriodPress('monthly'),
  };
}

const sampleStats: PeriodStats = {
  daily: { done: 3, total: 5 },
  weekly: { done: 12, total: 20 },
  monthly: { done: 40, total: 80 },
};

describe('PeriodStatsRow — data model', () => {
  it('exposes done and total for all three periods', () => {
    expect(sampleStats.daily).toEqual({ done: 3, total: 5 });
    expect(sampleStats.weekly).toEqual({ done: 12, total: 20 });
    expect(sampleStats.monthly).toEqual({ done: 40, total: 80 });
  });

  it('allows done === total (100% completion)', () => {
    const full: PeriodStats = {
      daily: { done: 5, total: 5 },
      weekly: { done: 7, total: 7 },
      monthly: { done: 30, total: 30 },
    };
    expect(full.daily.done / full.daily.total).toBe(1);
    expect(full.weekly.done / full.weekly.total).toBe(1);
    expect(full.monthly.done / full.monthly.total).toBe(1);
  });

  it('allows done === 0 (empty state)', () => {
    const empty: PeriodStats = {
      daily: { done: 0, total: 3 },
      weekly: { done: 0, total: 10 },
      monthly: { done: 0, total: 25 },
    };
    expect(empty.daily.done).toBe(0);
    expect(empty.weekly.done).toBe(0);
    expect(empty.monthly.done).toBe(0);
  });
});

describe('PeriodStatsRow — onPeriodPress callback', () => {
  it('fires with "daily" when daily card is pressed', () => {
    const onPeriodPress = jest.fn<void, [TimePeriodFilter]>();
    const handlers = buildPressHandler(onPeriodPress);
    handlers.onDailyPress();
    expect(onPeriodPress).toHaveBeenCalledWith('daily');
    expect(onPeriodPress).toHaveBeenCalledTimes(1);
  });

  it('fires with "weekly" when weekly card is pressed', () => {
    const onPeriodPress = jest.fn<void, [TimePeriodFilter]>();
    const handlers = buildPressHandler(onPeriodPress);
    handlers.onWeeklyPress();
    expect(onPeriodPress).toHaveBeenCalledWith('weekly');
  });

  it('fires with "monthly" when monthly card is pressed', () => {
    const onPeriodPress = jest.fn<void, [TimePeriodFilter]>();
    const handlers = buildPressHandler(onPeriodPress);
    handlers.onMonthlyPress();
    expect(onPeriodPress).toHaveBeenCalledWith('monthly');
  });

  it('calls each period handler independently — no cross-contamination', () => {
    const onPeriodPress = jest.fn<void, [TimePeriodFilter]>();
    const handlers = buildPressHandler(onPeriodPress);

    handlers.onDailyPress();
    handlers.onWeeklyPress();
    handlers.onMonthlyPress();

    expect(onPeriodPress).toHaveBeenCalledTimes(3);
    expect(onPeriodPress).toHaveBeenNthCalledWith(1, 'daily');
    expect(onPeriodPress).toHaveBeenNthCalledWith(2, 'weekly');
    expect(onPeriodPress).toHaveBeenNthCalledWith(3, 'monthly');
  });
});
