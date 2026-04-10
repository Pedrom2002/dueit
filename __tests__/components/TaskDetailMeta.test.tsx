/**
 * Tests for TaskDetailMeta component logic.
 *
 * The component renders task metadata rows: due date, priority chip,
 * reminder, category, recurrence, assignee, completion note, reactions,
 * and a nudge button. All display logic is driven by the task object and
 * helper utilities.
 *
 * We extract and test:
 *  1. Priority color mapping (PRIORITY_COLORS).
 *  2. Recurrence label derivation (ruleToPreset).
 *  3. Date formatting guard (no dueDate → i18n key).
 *  4. Conditional visibility predicates for each metadata row.
 *
 * Full render is not used (no react-native transform in node_modules).
 * See TaskCard.test.tsx for the established pure-logic pattern.
 */
import { colors } from '@/src/theme/colors';
import type { Task, RecurrenceRule } from '@/src/types';

// ── Inlined from taskFormHelpers (which depends on react-native-paper via src/theme) ──
const PRIORITY_COLORS: Record<string, string> = {
  urgent: colors.priorityUrgent,
  high: colors.priorityHigh,
  medium: colors.priorityMedium,
  low: colors.priorityLow,
  none: '',
};

type RecurrencePreset =
  | 'none'
  | 'daily'
  | 'every2days'
  | 'every3days'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'custom';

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

// ── Date display logic ────────────────────────────────────────────────────────

/**
 * Mirrors TaskDetailMeta's local formatDate function.
 * Returns the i18n key when no date is present.
 */
function formatDateOrKey(date?: Date, t = (k: string) => k): string {
  if (!date) return t('tasks.noDueDate');
  // In production this calls formatDateLocalized — we just verify the guard.
  return date.toISOString().split('T')[0]; // simplified for testing
}

// ── dueTime suffix logic ──────────────────────────────────────────────────────

function dueDateLabel(date?: Date, dueTime?: string, t = (k: string) => k): string {
  const base = formatDateOrKey(date, t);
  return dueTime ? `${base} · ${dueTime}` : base;
}

// ── Reminder label logic ──────────────────────────────────────────────────────

function reminderLabel(
  minutes: number | undefined,
  t: (key: string, opts?: Record<string, unknown>) => string,
): string | null {
  if (minutes == null) return null;
  if (minutes === 0) return t('tasks.atDueTime');
  if (minutes === 60) return t('tasks.hourBefore');
  if (minutes === 1440) return t('tasks.dayBefore');
  return t('tasks.minutesBefore', { count: minutes });
}

// ── Row visibility predicates ─────────────────────────────────────────────────

const shouldShowPriority = (task: Pick<Task, 'priority'>): boolean => task.priority !== 'none';

const shouldShowCategory = (categoryId?: string): boolean => !!categoryId;

const shouldShowRecurrence = (task: Pick<Task, 'isRecurring' | 'recurrenceRule'>): boolean =>
  !!(task.isRecurring && task.recurrenceRule);

const shouldShowAssignee = (assigneeName?: string): boolean => !!assigneeName;

const shouldShowCompletionNote = (
  task: Pick<Task, 'completionNote' | 'completionPhotoUrl'>,
): boolean => !!(task.completionNote || task.completionPhotoUrl);

const shouldShowReactions = (
  task: Pick<Task, 'status'>,
  coupleId?: string,
  userId?: string,
): boolean => task.status === 'completed' && !!coupleId && !!userId;

const shouldShowNudge = (task: Pick<Task, 'status' | 'assignedTo'>, partnerId?: string): boolean =>
  task.status !== 'completed' && !!partnerId && task.assignedTo === partnerId;

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('TaskDetailMeta — PRIORITY_COLORS', () => {
  it('returns empty string for "none" priority', () => {
    expect(PRIORITY_COLORS['none']).toBe('');
  });

  it('returns a truthy hex color string for "high"', () => {
    expect(PRIORITY_COLORS['high']).toMatch(/^#[0-9A-Fa-f]{3,8}$/);
  });

  it('returns a truthy hex color string for "urgent"', () => {
    expect(PRIORITY_COLORS['urgent']).toMatch(/^#[0-9A-Fa-f]{3,8}$/);
  });

  it('all four non-none priorities have distinct colors', () => {
    const colorValues = ['low', 'medium', 'high', 'urgent'].map((p) => PRIORITY_COLORS[p]);
    expect(new Set(colorValues).size).toBe(4);
  });
});

describe('TaskDetailMeta — ruleToPreset mapping', () => {
  it('returns "none" for undefined rule', () => {
    expect(ruleToPreset(undefined)).toBe('none');
  });

  it('returns "daily" for daily interval=1', () => {
    const rule: RecurrenceRule = { frequency: 'daily', interval: 1, endType: 'never' };
    expect(ruleToPreset(rule)).toBe('daily');
  });

  it('returns "every2days" for daily interval=2', () => {
    const rule: RecurrenceRule = { frequency: 'daily', interval: 2, endType: 'never' };
    expect(ruleToPreset(rule)).toBe('every2days');
  });

  it('returns "weekly" for weekly interval=1', () => {
    const rule: RecurrenceRule = { frequency: 'weekly', interval: 1, endType: 'never' };
    expect(ruleToPreset(rule)).toBe('weekly');
  });

  it('returns "monthly" for monthly interval=1', () => {
    const rule: RecurrenceRule = { frequency: 'monthly', interval: 1, endType: 'never' };
    expect(ruleToPreset(rule)).toBe('monthly');
  });

  it('returns "custom" when daysOfWeek has entries', () => {
    const rule: RecurrenceRule = {
      frequency: 'weekly',
      interval: 1,
      endType: 'never',
      daysOfWeek: [1, 3, 5],
    };
    expect(ruleToPreset(rule)).toBe('custom');
  });
});

describe('TaskDetailMeta — date display logic', () => {
  it('returns the noDueDate key when date is undefined', () => {
    expect(formatDateOrKey(undefined)).toBe('tasks.noDueDate');
  });

  it('returns a non-key string when a date is provided', () => {
    const result = formatDateOrKey(new Date('2026-06-15'));
    expect(result).not.toBe('tasks.noDueDate');
  });

  it('appends dueTime with a bullet separator when present', () => {
    const result = dueDateLabel(new Date('2026-06-15'), '14:30');
    expect(result).toContain('· 14:30');
  });

  it('omits the time separator when dueTime is absent', () => {
    const result = dueDateLabel(new Date('2026-06-15'), undefined);
    expect(result).not.toContain('·');
  });
});

describe('TaskDetailMeta — reminder label', () => {
  const t = (k: string, opts?: Record<string, unknown>) => (opts ? `${k}:${opts.count}` : k);

  it('returns null when reminderMinutesBefore is undefined', () => {
    expect(reminderLabel(undefined, t)).toBeNull();
  });

  it('returns atDueTime key for 0 minutes', () => {
    expect(reminderLabel(0, t)).toBe('tasks.atDueTime');
  });

  it('returns hourBefore key for 60 minutes', () => {
    expect(reminderLabel(60, t)).toBe('tasks.hourBefore');
  });

  it('returns dayBefore key for 1440 minutes', () => {
    expect(reminderLabel(1440, t)).toBe('tasks.dayBefore');
  });

  it('returns minutesBefore key with count for other values', () => {
    expect(reminderLabel(30, t)).toBe('tasks.minutesBefore:30');
  });
});

describe('TaskDetailMeta — row visibility predicates', () => {
  it('priority row hidden for "none" priority', () => {
    expect(shouldShowPriority({ priority: 'none' })).toBe(false);
  });

  it('priority row shown for non-"none" priority', () => {
    expect(shouldShowPriority({ priority: 'high' })).toBe(true);
  });

  it('category row shown when categoryId is truthy', () => {
    expect(shouldShowCategory('cat-1')).toBe(true);
  });

  it('category row hidden when categoryId is falsy', () => {
    expect(shouldShowCategory('')).toBe(false);
    expect(shouldShowCategory(undefined)).toBe(false);
  });

  it('recurrence row shown when isRecurring=true and rule present', () => {
    const rule: RecurrenceRule = { frequency: 'weekly', interval: 1, endType: 'never' };
    expect(shouldShowRecurrence({ isRecurring: true, recurrenceRule: rule })).toBe(true);
  });

  it('recurrence row hidden when isRecurring=false', () => {
    expect(shouldShowRecurrence({ isRecurring: false, recurrenceRule: undefined })).toBe(false);
  });

  it('assignee row shown when assigneeName is provided', () => {
    expect(shouldShowAssignee('Alice')).toBe(true);
  });

  it('assignee row hidden when assigneeName is absent', () => {
    expect(shouldShowAssignee(undefined)).toBe(false);
  });

  it('completion section shown when completionNote is set', () => {
    expect(
      shouldShowCompletionNote({ completionNote: 'Done!', completionPhotoUrl: undefined }),
    ).toBe(true);
  });

  it('completion section shown when completionPhotoUrl is set', () => {
    expect(
      shouldShowCompletionNote({
        completionNote: undefined,
        completionPhotoUrl: 'http://x.com/photo.jpg',
      }),
    ).toBe(true);
  });

  it('completion section hidden when both are absent', () => {
    expect(
      shouldShowCompletionNote({ completionNote: undefined, completionPhotoUrl: undefined }),
    ).toBe(false);
  });

  it('reactions section shown for completed task with couple and user ids', () => {
    expect(shouldShowReactions({ status: 'completed' }, 'couple-1', 'user-1')).toBe(true);
  });

  it('reactions section hidden for pending task', () => {
    expect(shouldShowReactions({ status: 'pending' }, 'couple-1', 'user-1')).toBe(false);
  });

  it('nudge button shown for pending task assigned to partner', () => {
    expect(shouldShowNudge({ status: 'pending', assignedTo: 'user-2' }, 'user-2')).toBe(true);
  });

  it('nudge button hidden for completed task', () => {
    expect(shouldShowNudge({ status: 'completed', assignedTo: 'user-2' }, 'user-2')).toBe(false);
  });

  it('nudge button hidden when task is assigned to self (not partner)', () => {
    expect(shouldShowNudge({ status: 'pending', assignedTo: 'user-1' }, 'user-2')).toBe(false);
  });
});
