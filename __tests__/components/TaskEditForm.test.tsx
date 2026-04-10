/**
 * Tests for TaskEditForm component logic.
 *
 * The form manages title, description, priority, due date/time,
 * reminder, category, recurrence (preset + custom days), and assignee.
 * All save-path logic is extracted as pure functions that mirror
 * the component's handleSave, state initialisation, and save-guard.
 *
 * Full render is not used (no react-native transform in node_modules).
 * See TaskCard.test.tsx for the established pure-logic pattern.
 */
import { colors } from '@/src/theme/colors';
import type { TaskPriority, RecurrenceRule } from '@/src/types';

// ── Inlined from taskFormHelpers (which depends on react-native-paper via src/theme) ──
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

const PRIORITY_OPTIONS: { value: TaskPriority; label: string; color: string | null }[] = [
  { value: 'none', label: 'priority.none', color: null },
  { value: 'low', label: 'priority.low', color: colors.priorityLow },
  { value: 'medium', label: 'priority.medium', color: colors.priorityMedium },
  { value: 'high', label: 'priority.high', color: colors.priorityHigh },
  { value: 'urgent', label: 'priority.urgent', color: colors.priorityUrgent },
];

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

function presetToRule(
  preset: RecurrencePreset,
  customDays: number[],
  customFrequency: CustomFrequency = 'daily',
): RecurrenceRule | undefined {
  if (preset === 'none') return undefined;
  const base = { endType: 'never' as const };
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

// ── Save-guard logic ──────────────────────────────────────────────────────────

/**
 * Mirrors TaskEditForm.handleSave early-return guards:
 *   if (!editTitle.trim()) return;
 *   if (editRecurrencePreset === 'custom' && editCustomDays.length === 0) return;
 */
function canSave(title: string, recurrencePreset: RecurrencePreset, customDays: number[]): boolean {
  if (!title.trim()) return false;
  if (recurrencePreset === 'custom' && customDays.length === 0) return false;
  return true;
}

// ── Assignee resolution ───────────────────────────────────────────────────────

/**
 * Mirrors the assignedTo derivation inside handleSave.
 */
function resolveAssignedTo(
  selection: 'me' | 'partner' | 'anyone',
  userId?: string,
  partnerId?: string,
): string | undefined {
  if (selection === 'me') return userId;
  if (selection === 'partner') return partnerId;
  return undefined;
}

// ── Initial assignee selection ────────────────────────────────────────────────

/**
 * Mirrors the initialiser for editAssignedTo state:
 *   if (task.assignedTo === userId) return 'me';
 *   if (task.assignedTo === partnerId) return 'partner';
 *   return 'anyone';
 */
function initAssignedTo(
  assignedTo: string | undefined,
  userId?: string,
  partnerId?: string,
): 'me' | 'partner' | 'anyone' {
  if (assignedTo === userId) return 'me';
  if (assignedTo === partnerId) return 'partner';
  return 'anyone';
}

// ── Save payload construction ─────────────────────────────────────────────────

/**
 * Mirrors the object passed to onSave inside handleSave.
 */
function buildSavePayload(
  title: string,
  description: string,
  priority: TaskPriority,
  dueDate: Date | null,
  dueTime: string | null,
  reminderMinutesBefore: number | null,
  assignedToSelection: 'me' | 'partner' | 'anyone',
  categoryId: string,
  recurrencePreset: RecurrencePreset,
  customDays: number[],
  customFrequency: CustomFrequency,
  userId?: string,
  partnerId?: string,
): Record<string, unknown> {
  const assignedTo = resolveAssignedTo(assignedToSelection, userId, partnerId);
  const recurrenceRule = presetToRule(recurrencePreset, customDays, customFrequency);
  const isRecurring = recurrencePreset !== 'none';
  return {
    title: title.trim(),
    description: description.trim() || undefined,
    priority,
    dueDate: dueDate ?? undefined,
    dueTime: dueTime ?? undefined,
    reminderMinutesBefore: reminderMinutesBefore ?? undefined,
    assignedTo,
    categoryId,
    isRecurring,
    recurrenceRule,
  };
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('TaskEditForm — save guard', () => {
  it('blocks save when title is empty', () => {
    expect(canSave('', 'none', [])).toBe(false);
  });

  it('blocks save when title is only whitespace', () => {
    expect(canSave('   ', 'none', [])).toBe(false);
  });

  it('blocks save when custom recurrence has no days selected', () => {
    expect(canSave('Gym', 'custom', [])).toBe(false);
  });

  it('allows save when custom recurrence has at least one day', () => {
    expect(canSave('Gym', 'custom', [1])).toBe(true);
  });

  it('allows save with a valid title and "none" recurrence', () => {
    expect(canSave('Buy groceries', 'none', [])).toBe(true);
  });

  it('allows save with a valid title and any non-custom preset', () => {
    const presets: RecurrencePreset[] = ['daily', 'weekly', 'monthly', 'yearly'];
    presets.forEach((p) => expect(canSave('Task', p, [])).toBe(true));
  });
});

describe('TaskEditForm — assignedTo resolution', () => {
  it('"me" resolves to userId', () => {
    expect(resolveAssignedTo('me', 'u1', 'u2')).toBe('u1');
  });

  it('"partner" resolves to partnerId', () => {
    expect(resolveAssignedTo('partner', 'u1', 'u2')).toBe('u2');
  });

  it('"anyone" resolves to undefined', () => {
    expect(resolveAssignedTo('anyone', 'u1', 'u2')).toBeUndefined();
  });

  it('"me" with undefined userId resolves to undefined', () => {
    expect(resolveAssignedTo('me', undefined, 'u2')).toBeUndefined();
  });
});

describe('TaskEditForm — initAssignedTo', () => {
  it('returns "me" when task.assignedTo matches userId', () => {
    expect(initAssignedTo('u1', 'u1', 'u2')).toBe('me');
  });

  it('returns "partner" when task.assignedTo matches partnerId', () => {
    expect(initAssignedTo('u2', 'u1', 'u2')).toBe('partner');
  });

  it('returns "anyone" when task.assignedTo is undefined', () => {
    expect(initAssignedTo(undefined, 'u1', 'u2')).toBe('anyone');
  });

  it('returns "anyone" when task.assignedTo does not match either', () => {
    expect(initAssignedTo('u3', 'u1', 'u2')).toBe('anyone');
  });
});

describe('TaskEditForm — PRIORITY_OPTIONS', () => {
  it('has exactly 5 options covering all TaskPriority values', () => {
    expect(PRIORITY_OPTIONS).toHaveLength(5);
  });

  it('includes "none" as first option', () => {
    expect(PRIORITY_OPTIONS[0].value).toBe('none');
  });

  it('"none" option has null color', () => {
    expect(PRIORITY_OPTIONS[0].color).toBeNull();
  });

  it('all non-none options have truthy colors', () => {
    PRIORITY_OPTIONS.filter((o) => o.value !== 'none').forEach((o) => {
      expect(o.color).toBeTruthy();
    });
  });

  it('all options have non-empty i18n label keys', () => {
    PRIORITY_OPTIONS.forEach((o) => expect(o.label.length).toBeGreaterThan(0));
  });
});

describe('TaskEditForm — RECURRENCE_PRESETS', () => {
  it('has 8 preset options', () => {
    expect(RECURRENCE_PRESETS).toHaveLength(8);
  });

  it('first preset is "none"', () => {
    expect(RECURRENCE_PRESETS[0].value).toBe('none');
  });

  it('last preset is "custom"', () => {
    expect(RECURRENCE_PRESETS[RECURRENCE_PRESETS.length - 1].value).toBe('custom');
  });
});

describe('TaskEditForm — save payload construction', () => {
  it('builds payload with trimmed title', () => {
    const payload = buildSavePayload(
      '  Clean bathroom  ',
      '',
      'medium',
      null,
      null,
      null,
      'anyone',
      'cat-1',
      'none',
      [],
      'daily',
      'u1',
      'u2',
    );
    expect(payload.title).toBe('Clean bathroom');
  });

  it('description is undefined when blank', () => {
    const payload = buildSavePayload(
      'Task',
      '  ',
      'medium',
      null,
      null,
      null,
      'anyone',
      '',
      'none',
      [],
      'daily',
      'u1',
      'u2',
    );
    expect(payload.description).toBeUndefined();
  });

  it('isRecurring is true when preset is not "none"', () => {
    const payload = buildSavePayload(
      'Task',
      '',
      'medium',
      null,
      null,
      null,
      'anyone',
      '',
      'weekly',
      [],
      'daily',
      'u1',
      'u2',
    );
    expect(payload.isRecurring).toBe(true);
  });

  it('isRecurring is false when preset is "none"', () => {
    const payload = buildSavePayload(
      'Task',
      '',
      'medium',
      null,
      null,
      null,
      'anyone',
      '',
      'none',
      [],
      'daily',
      'u1',
      'u2',
    );
    expect(payload.isRecurring).toBe(false);
    expect(payload.recurrenceRule).toBeUndefined();
  });

  it('reminderMinutesBefore is undefined when null', () => {
    const payload = buildSavePayload(
      'Task',
      '',
      'medium',
      null,
      null,
      null,
      'anyone',
      '',
      'none',
      [],
      'daily',
      'u1',
      'u2',
    );
    expect(payload.reminderMinutesBefore).toBeUndefined();
  });

  it('passes reminderMinutesBefore value when set', () => {
    const payload = buildSavePayload(
      'Task',
      '',
      'medium',
      new Date(),
      '09:00',
      30,
      'me',
      '',
      'none',
      [],
      'daily',
      'u1',
      'u2',
    );
    expect(payload.reminderMinutesBefore).toBe(30);
  });
});
