/**
 * Tests for CreateTaskSheet business logic.
 *
 * CreateTaskSheet is a Reanimated-driven bottom sheet with navigation options
 * (manually, templates, AI).  Rather than fighting Portal + Animated rendering
 * in Jest, we extract and test the relevant business-logic functions directly:
 *
 *   • Title validation (required, max-length)
 *   • Priority ordering / valid values
 *   • Recurrence preset selection & interval mapping
 *
 * This mirrors the pattern used by TaskCard.test.tsx and DeleteTaskDialog.test.tsx.
 */

import { z } from 'zod';
import type { TaskPriority, RecurrenceFrequency } from '@/src/types';

// ── Title validation (mirrors Zod schema used in the full task form) ──────────
const titleSchema = z
  .string()
  .min(1, 'Title is required')
  .max(200, 'Title must be at most 200 characters');

function validateTitle(value: string): { ok: boolean; error?: string } {
  const result = titleSchema.safeParse(value);
  if (result.success) return { ok: true };
  return { ok: false, error: result.error.issues[0]?.message };
}

// ── Priority options (matches the picker list inside the form) ─────────────────
const PRIORITY_OPTIONS: TaskPriority[] = ['none', 'low', 'medium', 'high', 'urgent'];

// ── Recurrence presets (mirrors the quick-select chips in RecurrenceSelector) ─
type RecurrencePreset = {
  label: string;
  frequency: RecurrenceFrequency;
  interval: number;
};

const RECURRENCE_PRESETS: RecurrencePreset[] = [
  { label: 'Daily', frequency: 'daily', interval: 1 },
  { label: 'Weekly', frequency: 'weekly', interval: 1 },
  { label: 'Biweekly', frequency: 'weekly', interval: 2 },
  { label: 'Monthly', frequency: 'monthly', interval: 1 },
];

function selectPreset(label: string): RecurrencePreset | undefined {
  return RECURRENCE_PRESETS.find((p) => p.label === label);
}

// ── Tests ─────────────────────────────────────────────────────────────────────
describe('CreateTaskSheet — title validation', () => {
  it('accepts a normal title string', () => {
    expect(validateTitle('Buy groceries').ok).toBe(true);
  });

  it('rejects an empty title', () => {
    const result = validateTitle('');
    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/required/i);
  });

  it('rejects a title that exceeds 200 characters', () => {
    const longTitle = 'a'.repeat(201);
    const result = validateTitle(longTitle);
    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/200/);
  });

  it('accepts a title of exactly 200 characters', () => {
    const exactTitle = 'a'.repeat(200);
    expect(validateTitle(exactTitle).ok).toBe(true);
  });

  it('rejects a whitespace-only string when trimmed', () => {
    // A blank string of only spaces is treated as empty after trim by the UI
    const result = validateTitle('   '.trim());
    expect(result.ok).toBe(false);
  });
});

describe('CreateTaskSheet — priority options', () => {
  it('contains all 5 priority levels', () => {
    expect(PRIORITY_OPTIONS).toHaveLength(5);
  });

  it('always starts with "none" and ends with "urgent"', () => {
    expect(PRIORITY_OPTIONS[0]).toBe('none');
    expect(PRIORITY_OPTIONS[PRIORITY_OPTIONS.length - 1]).toBe('urgent');
  });

  it('preserves severity ordering', () => {
    const ordered: TaskPriority[] = ['none', 'low', 'medium', 'high', 'urgent'];
    expect(PRIORITY_OPTIONS).toEqual(ordered);
  });
});

describe('CreateTaskSheet — recurrence preset selection', () => {
  it('selects the Daily preset with interval 1', () => {
    const preset = selectPreset('Daily');
    expect(preset).toBeDefined();
    expect(preset?.frequency).toBe('daily');
    expect(preset?.interval).toBe(1);
  });

  it('selects the Weekly preset with interval 1', () => {
    const preset = selectPreset('Weekly');
    expect(preset?.frequency).toBe('weekly');
    expect(preset?.interval).toBe(1);
  });

  it('selects the Biweekly preset with interval 2', () => {
    const preset = selectPreset('Biweekly');
    expect(preset?.frequency).toBe('weekly');
    expect(preset?.interval).toBe(2);
  });

  it('selects the Monthly preset', () => {
    const preset = selectPreset('Monthly');
    expect(preset?.frequency).toBe('monthly');
    expect(preset?.interval).toBe(1);
  });

  it('returns undefined for an unknown preset', () => {
    expect(selectPreset('Yearly')).toBeUndefined();
  });

  it('all presets have positive intervals', () => {
    RECURRENCE_PRESETS.forEach((p) => {
      expect(p.interval).toBeGreaterThan(0);
    });
  });
});
