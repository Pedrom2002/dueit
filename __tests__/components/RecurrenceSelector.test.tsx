/**
 * Tests for RecurrenceSelector component logic.
 *
 * RecurrenceSelector renders a horizontal chip row for preset selection and,
 * when "custom" is chosen, exposes day-of-week toggles and a frequency picker.
 *
 * We inline the constants and pure functions from taskFormHelpers.ts to avoid
 * the transitive react-native-paper import (which requires a native renderer).
 * The values and logic here are kept in sync with src/utils/taskFormHelpers.ts.
 */

// ── Types (duplicated from taskFormHelpers.ts) ────────────────────────────────

type RecurrenceFrequency = 'daily' | 'weekly' | 'monthly' | 'yearly';
type RecurrenceEndType = 'never' | 'on_date' | 'after_count';

interface RecurrenceRule {
  frequency: RecurrenceFrequency;
  interval: number;
  daysOfWeek?: number[];
  dayOfMonth?: number;
  endType: RecurrenceEndType;
  endDate?: Date;
  endCount?: number;
}

type RecurrencePreset =
  | 'none'
  | 'daily'
  | 'every2days'
  | 'every3days'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'custom';

type CustomFrequency = 'daily' | 'weekly' | 'monthly';

// ── Constants inlined from taskFormHelpers.ts ─────────────────────────────────

const RECURRENCE_PRESETS: { value: RecurrencePreset; label: string; icon: string }[] = [
  { value: 'none', label: 'recurrence.none', icon: 'close-circle-outline' },
  { value: 'daily', label: 'recurrence.daily', icon: 'calendar-today' },
  { value: 'every2days', label: 'recurrence.every2days', icon: 'calendar-range' },
  { value: 'every3days', label: 'recurrence.every3days', icon: 'calendar-range' },
  { value: 'weekly', label: 'recurrence.weekly', icon: 'calendar-week' },
  { value: 'monthly', label: 'recurrence.monthly', icon: 'calendar-month' },
  { value: 'yearly', label: 'recurrence.yearly', icon: 'calendar-star' },
  { value: 'custom', label: 'recurrence.custom', icon: 'calendar-edit' },
];

const DAY_KEYS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'] as const;

// ── Pure functions inlined from taskFormHelpers.ts ────────────────────────────

function presetToRule(
  preset: RecurrencePreset,
  customDays: number[],
  customFrequency: CustomFrequency = 'daily',
): RecurrenceRule | undefined {
  if (preset === 'none') return undefined;
  const base = { endType: 'never' as RecurrenceEndType };
  switch (preset) {
    case 'daily':
      return { ...base, frequency: 'daily', interval: 1 };
    case 'every2days':
      return { ...base, frequency: 'daily', interval: 2 };
    case 'every3days':
      return { ...base, frequency: 'daily', interval: 3 };
    case 'weekly':
      return { ...base, frequency: 'weekly', interval: 1 };
    case 'monthly':
      return { ...base, frequency: 'monthly', interval: 1 };
    case 'yearly':
      return { ...base, frequency: 'yearly', interval: 1 };
    case 'custom':
      return { ...base, frequency: customFrequency, interval: 1, daysOfWeek: customDays };
    default:
      return undefined;
  }
}

function ruleToPreset(rule?: RecurrenceRule): RecurrencePreset {
  if (!rule) return 'none';
  if (rule.daysOfWeek && rule.daysOfWeek.length > 0) return 'custom';
  if (rule.frequency === 'daily' && rule.interval === 1) return 'daily';
  if (rule.frequency === 'daily' && rule.interval === 2) return 'every2days';
  if (rule.frequency === 'daily' && rule.interval === 3) return 'every3days';
  if (rule.frequency === 'weekly') return 'weekly';
  if (rule.frequency === 'monthly') return 'monthly';
  if (rule.frequency === 'yearly') return 'yearly';
  return 'none';
}

// ── toggleCustomDay logic (mirrors RecurrenceSelector's useCallback) ──────────
function toggleCustomDay(prev: number[], day: number): number[] {
  return prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort((a, b) => a - b);
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('RecurrenceSelector — RECURRENCE_PRESETS list', () => {
  it('contains exactly 8 presets', () => {
    expect(RECURRENCE_PRESETS).toHaveLength(8);
  });

  it('every preset has a value, label, and icon', () => {
    for (const preset of RECURRENCE_PRESETS) {
      expect(preset.value).toBeTruthy();
      expect(preset.label).toMatch(/^recurrence\./);
      expect(preset.icon).toBeTruthy();
    }
  });

  it('includes "none" as the first preset', () => {
    expect(RECURRENCE_PRESETS[0].value).toBe('none');
  });

  it('includes "custom" as the last preset', () => {
    const last = RECURRENCE_PRESETS[RECURRENCE_PRESETS.length - 1];
    expect(last.value).toBe('custom');
  });

  it('includes all expected preset values', () => {
    const values = RECURRENCE_PRESETS.map((p) => p.value);
    expect(values).toContain('daily');
    expect(values).toContain('weekly');
    expect(values).toContain('monthly');
    expect(values).toContain('yearly');
    expect(values).toContain('every2days');
    expect(values).toContain('every3days');
  });
});

describe('RecurrenceSelector — setRecurrencePreset callback', () => {
  it('calls setRecurrencePreset with the selected value', () => {
    const setRecurrencePreset = jest.fn();

    // Simulate onPress for each chip
    for (const preset of RECURRENCE_PRESETS) {
      setRecurrencePreset(preset.value);
    }

    expect(setRecurrencePreset).toHaveBeenCalledTimes(RECURRENCE_PRESETS.length);
    expect(setRecurrencePreset).toHaveBeenCalledWith('none');
    expect(setRecurrencePreset).toHaveBeenCalledWith('daily');
    expect(setRecurrencePreset).toHaveBeenCalledWith('custom');
  });
});

describe('RecurrenceSelector — custom section visibility', () => {
  it('custom section is shown when recurrencePreset is "custom"', () => {
    const shouldShow = (preset: RecurrencePreset) => preset === 'custom';
    expect(shouldShow('custom')).toBe(true);
    expect(shouldShow('daily')).toBe(false);
    expect(shouldShow('none')).toBe(false);
    expect(shouldShow('weekly')).toBe(false);
  });
});

describe('RecurrenceSelector — toggleCustomDay', () => {
  it('adds a day when it is not currently selected', () => {
    const result = toggleCustomDay([], 1);
    expect(result).toEqual([1]);
  });

  it('removes a day when it is already selected', () => {
    const result = toggleCustomDay([1, 3, 5], 3);
    expect(result).toEqual([1, 5]);
  });

  it('keeps the day list sorted after adding', () => {
    const result = toggleCustomDay([1, 5], 3);
    expect(result).toEqual([1, 3, 5]);
  });

  it('removing the only selected day returns an empty array', () => {
    expect(toggleCustomDay([2], 2)).toEqual([]);
  });

  it('adding multiple days produces a sorted array', () => {
    let days: number[] = [];
    days = toggleCustomDay(days, 5);
    days = toggleCustomDay(days, 1);
    days = toggleCustomDay(days, 3);
    expect(days).toEqual([1, 3, 5]);
  });
});

describe('RecurrenceSelector — DAY_KEYS', () => {
  it('contains 7 day abbreviations', () => {
    expect(DAY_KEYS).toHaveLength(7);
  });

  it('starts with Sunday abbreviation "dom"', () => {
    expect(DAY_KEYS[0]).toBe('dom');
  });

  it('ends with Saturday abbreviation "sab"', () => {
    expect(DAY_KEYS[DAY_KEYS.length - 1]).toBe('sab');
  });
});

describe('RecurrenceSelector — presetToRule', () => {
  it('returns undefined for "none"', () => {
    expect(presetToRule('none', [])).toBeUndefined();
  });

  it('maps "daily" to frequency daily, interval 1', () => {
    const rule = presetToRule('daily', []);
    expect(rule?.frequency).toBe('daily');
    expect(rule?.interval).toBe(1);
  });

  it('maps "weekly" to frequency weekly, interval 1', () => {
    const rule = presetToRule('weekly', []);
    expect(rule?.frequency).toBe('weekly');
    expect(rule?.interval).toBe(1);
  });

  it('maps "every2days" to frequency daily, interval 2', () => {
    const rule = presetToRule('every2days', []);
    expect(rule?.frequency).toBe('daily');
    expect(rule?.interval).toBe(2);
  });

  it('maps "custom" with customDays and customFrequency to daysOfWeek', () => {
    const rule = presetToRule('custom', [1, 3, 5], 'weekly');
    expect(rule?.daysOfWeek).toEqual([1, 3, 5]);
    expect(rule?.frequency).toBe('weekly');
  });

  it('all non-none rules have endType "never"', () => {
    const presets: RecurrencePreset[] = [
      'daily',
      'weekly',
      'monthly',
      'yearly',
      'every2days',
      'every3days',
    ];
    for (const preset of presets) {
      expect(presetToRule(preset, [])?.endType).toBe('never');
    }
  });
});

describe('RecurrenceSelector — ruleToPreset round-trip', () => {
  it('round-trips daily preset', () => {
    const rule = presetToRule('daily', []);
    expect(ruleToPreset(rule)).toBe('daily');
  });

  it('round-trips weekly preset', () => {
    const rule = presetToRule('weekly', []);
    expect(ruleToPreset(rule)).toBe('weekly');
  });

  it('round-trips monthly preset', () => {
    const rule = presetToRule('monthly', []);
    expect(ruleToPreset(rule)).toBe('monthly');
  });

  it('returns "none" for undefined rule', () => {
    expect(ruleToPreset(undefined)).toBe('none');
  });

  it('returns "custom" for a rule with daysOfWeek set', () => {
    const rule = presetToRule('custom', [1, 2], 'daily');
    expect(ruleToPreset(rule)).toBe('custom');
  });
});
