/**
 * Tests for taskFormHelpers - constants and pure functions for task creation form.
 */

// Mock the theme so colors resolve to stable test values
import {
  PRIORITY_COLORS,
  PRIORITY_OPTIONS,
  RECURRENCE_PRESETS,
  DAY_KEYS,
  presetToRule,
  ruleToPreset,
  REMINDER_OPTIONS,
  type RecurrencePreset,
} from '@/src/utils/taskFormHelpers';
import type { RecurrenceRule } from '@/src/types';

jest.mock('@/src/theme', () => ({
  colors: {
    priorityUrgent: '#E85A5A',
    priorityHigh: '#F5A623',
    priorityMedium: '#3A7FA8',
    priorityLow: '#8B8B9E',
  },
}));

describe('taskFormHelpers', () => {
  describe('PRIORITY_COLORS', () => {
    it('maps urgent to the urgent color', () => {
      expect(PRIORITY_COLORS.urgent).toBe('#E85A5A');
    });

    it('maps high to the high color', () => {
      expect(PRIORITY_COLORS.high).toBe('#F5A623');
    });

    it('maps medium to the medium color', () => {
      expect(PRIORITY_COLORS.medium).toBe('#3A7FA8');
    });

    it('maps low to the low color', () => {
      expect(PRIORITY_COLORS.low).toBe('#8B8B9E');
    });

    it('maps none to empty string', () => {
      expect(PRIORITY_COLORS.none).toBe('');
    });
  });

  describe('PRIORITY_OPTIONS', () => {
    it('contains 5 entries', () => {
      expect(PRIORITY_OPTIONS).toHaveLength(5);
    });

    it('first entry is none with null color', () => {
      expect(PRIORITY_OPTIONS[0].value).toBe('none');
      expect(PRIORITY_OPTIONS[0].color).toBeNull();
    });

    it('includes low, medium, high, urgent entries', () => {
      const values = PRIORITY_OPTIONS.map((o) => o.value);
      expect(values).toContain('low');
      expect(values).toContain('medium');
      expect(values).toContain('high');
      expect(values).toContain('urgent');
    });

    it('each option has value, label, and color fields', () => {
      for (const option of PRIORITY_OPTIONS) {
        expect(option).toHaveProperty('value');
        expect(option).toHaveProperty('label');
        expect(option).toHaveProperty('color');
      }
    });
  });

  describe('RECURRENCE_PRESETS', () => {
    it('contains 8 presets', () => {
      expect(RECURRENCE_PRESETS).toHaveLength(8);
    });

    it('includes all expected preset values', () => {
      const values = RECURRENCE_PRESETS.map((p) => p.value);
      const expected: RecurrencePreset[] = [
        'none',
        'daily',
        'every2days',
        'every3days',
        'weekly',
        'monthly',
        'yearly',
        'custom',
      ];
      for (const preset of expected) {
        expect(values).toContain(preset);
      }
    });

    it('each preset has value, label, and icon', () => {
      for (const preset of RECURRENCE_PRESETS) {
        expect(preset).toHaveProperty('value');
        expect(preset).toHaveProperty('label');
        expect(preset).toHaveProperty('icon');
      }
    });
  });

  describe('DAY_KEYS', () => {
    it('has 7 day keys', () => {
      expect(DAY_KEYS).toHaveLength(7);
    });

    it('contains dom, seg, ter, qua, qui, sex, sab', () => {
      expect(DAY_KEYS).toContain('dom');
      expect(DAY_KEYS).toContain('seg');
      expect(DAY_KEYS).toContain('ter');
      expect(DAY_KEYS).toContain('qua');
      expect(DAY_KEYS).toContain('qui');
      expect(DAY_KEYS).toContain('sex');
      expect(DAY_KEYS).toContain('sab');
    });
  });

  describe('presetToRule()', () => {
    it('"none" returns undefined', () => {
      expect(presetToRule('none', [])).toBeUndefined();
    });

    it('"daily" returns daily frequency with interval 1', () => {
      const rule = presetToRule('daily', []);
      expect(rule).toEqual({ endType: 'never', frequency: 'daily', interval: 1 });
    });

    it('"every2days" returns daily frequency with interval 2', () => {
      const rule = presetToRule('every2days', []);
      expect(rule).toEqual({ endType: 'never', frequency: 'daily', interval: 2 });
    });

    it('"every3days" returns daily frequency with interval 3', () => {
      const rule = presetToRule('every3days', []);
      expect(rule).toEqual({ endType: 'never', frequency: 'daily', interval: 3 });
    });

    it('"weekly" returns weekly frequency with interval 1', () => {
      const rule = presetToRule('weekly', []);
      expect(rule).toEqual({ endType: 'never', frequency: 'weekly', interval: 1 });
    });

    it('"monthly" returns monthly frequency with interval 1', () => {
      const rule = presetToRule('monthly', []);
      expect(rule).toEqual({ endType: 'never', frequency: 'monthly', interval: 1 });
    });

    it('"yearly" returns yearly frequency with interval 1', () => {
      const rule = presetToRule('yearly', []);
      expect(rule).toEqual({ endType: 'never', frequency: 'yearly', interval: 1 });
    });

    it('"custom" includes daysOfWeek from customDays', () => {
      const rule = presetToRule('custom', [1, 3, 5]);
      expect(rule).toEqual({
        endType: 'never',
        frequency: 'daily',
        interval: 1,
        daysOfWeek: [1, 3, 5],
      });
    });

    it('"custom" uses customFrequency when provided', () => {
      const rule = presetToRule('custom', [0, 6], 'weekly');
      expect(rule?.frequency).toBe('weekly');
    });

    it('"custom" defaults customFrequency to "daily"', () => {
      const rule = presetToRule('custom', []);
      expect(rule?.frequency).toBe('daily');
    });

    it('all non-none presets include endType: "never"', () => {
      const presets: RecurrencePreset[] = [
        'daily',
        'every2days',
        'every3days',
        'weekly',
        'monthly',
        'yearly',
      ];
      for (const preset of presets) {
        const rule = presetToRule(preset, []);
        expect(rule?.endType).toBe('never');
      }
    });
  });

  describe('ruleToPreset()', () => {
    it('returns "none" for undefined rule', () => {
      expect(ruleToPreset(undefined)).toBe('none');
    });

    it('maps daily interval=1 to "daily"', () => {
      const rule: RecurrenceRule = { frequency: 'daily', interval: 1, endType: 'never' };
      expect(ruleToPreset(rule)).toBe('daily');
    });

    it('maps daily interval=2 to "every2days"', () => {
      const rule: RecurrenceRule = { frequency: 'daily', interval: 2, endType: 'never' };
      expect(ruleToPreset(rule)).toBe('every2days');
    });

    it('maps daily interval=3 to "every3days"', () => {
      const rule: RecurrenceRule = { frequency: 'daily', interval: 3, endType: 'never' };
      expect(ruleToPreset(rule)).toBe('every3days');
    });

    it('maps weekly to "weekly"', () => {
      const rule: RecurrenceRule = { frequency: 'weekly', interval: 1, endType: 'never' };
      expect(ruleToPreset(rule)).toBe('weekly');
    });

    it('maps monthly to "monthly"', () => {
      const rule: RecurrenceRule = { frequency: 'monthly', interval: 1, endType: 'never' };
      expect(ruleToPreset(rule)).toBe('monthly');
    });

    it('maps yearly to "yearly"', () => {
      const rule: RecurrenceRule = { frequency: 'yearly', interval: 1, endType: 'never' };
      expect(ruleToPreset(rule)).toBe('yearly');
    });

    it('maps rule with non-empty daysOfWeek to "custom"', () => {
      const rule: RecurrenceRule = {
        frequency: 'weekly',
        interval: 1,
        endType: 'never',
        daysOfWeek: [1, 3],
      };
      expect(ruleToPreset(rule)).toBe('custom');
    });

    it('returns "none" for rule with empty daysOfWeek and unknown interval', () => {
      const rule: RecurrenceRule = {
        frequency: 'daily',
        interval: 99,
        endType: 'never',
        daysOfWeek: [],
      };
      expect(ruleToPreset(rule)).toBe('none');
    });

    it('returns "none" for unknown frequency', () => {
      const rule = { frequency: 'biannual' as 'yearly', interval: 1, endType: 'never' as const };
      expect(ruleToPreset(rule)).toBe('none');
    });
  });

  describe('round-trip: preset → rule → preset', () => {
    const roundTripPresets: RecurrencePreset[] = [
      'daily',
      'every2days',
      'every3days',
      'weekly',
      'monthly',
      'yearly',
    ];

    for (const preset of roundTripPresets) {
      it(`round-trip for "${preset}"`, () => {
        const rule = presetToRule(preset, []);
        expect(rule).toBeDefined();
        const recovered = ruleToPreset(rule);
        expect(recovered).toBe(preset);
      });
    }

    it('round-trip for "custom" with daysOfWeek', () => {
      const rule = presetToRule('custom', [1, 2, 3]);
      expect(rule).toBeDefined();
      const recovered = ruleToPreset(rule);
      expect(recovered).toBe('custom');
    });
  });

  describe('REMINDER_OPTIONS', () => {
    it('contains a "no reminder" option with null value', () => {
      const noReminder = REMINDER_OPTIONS.find((o) => o.value === null);
      expect(noReminder).toBeDefined();
      expect(noReminder?.labelKey).toBe('tasks.noReminder');
    });

    it('contains an "at due time" option with value 0', () => {
      const atTime = REMINDER_OPTIONS.find((o) => o.value === 0);
      expect(atTime).toBeDefined();
      expect(atTime?.labelKey).toBe('tasks.atDueTime');
    });

    it('contains a 15-minute reminder option', () => {
      const opt = REMINDER_OPTIONS.find((o) => o.value === 15);
      expect(opt).toBeDefined();
      expect((opt as any).count).toBe(15);
    });

    it('contains a 30-minute reminder option', () => {
      const opt = REMINDER_OPTIONS.find((o) => o.value === 30);
      expect(opt).toBeDefined();
      expect((opt as any).count).toBe(30);
    });

    it('contains a 1-hour (60-minute) reminder option', () => {
      const opt = REMINDER_OPTIONS.find((o) => o.value === 60);
      expect(opt).toBeDefined();
      expect(opt?.labelKey).toBe('tasks.hourBefore');
    });

    it('contains a 1-day (1440-minute) reminder option', () => {
      const opt = REMINDER_OPTIONS.find((o) => o.value === 1440);
      expect(opt).toBeDefined();
      expect(opt?.labelKey).toBe('tasks.dayBefore');
    });

    it('has 6 reminder options total', () => {
      expect(REMINDER_OPTIONS).toHaveLength(6);
    });
  });
});
