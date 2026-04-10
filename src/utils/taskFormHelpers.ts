import { colors } from '@/src/theme';
import type { TaskPriority, RecurrenceRule } from '@/src/types';

export const PRIORITY_COLORS: Record<string, string> = {
  urgent: colors.priorityUrgent,
  high: colors.priorityHigh,
  medium: colors.priorityMedium,
  low: colors.priorityLow,
  none: '',
};

export const PRIORITY_OPTIONS: { value: TaskPriority; label: string; color: string | null }[] = [
  { value: 'none', label: 'priority.none', color: null },
  { value: 'low', label: 'priority.low', color: colors.priorityLow },
  { value: 'medium', label: 'priority.medium', color: colors.priorityMedium },
  { value: 'high', label: 'priority.high', color: colors.priorityHigh },
  { value: 'urgent', label: 'priority.urgent', color: colors.priorityUrgent },
];

export type RecurrencePreset =
  | 'none'
  | 'daily'
  | 'every2days'
  | 'every3days'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'custom';

export const RECURRENCE_PRESETS: { value: RecurrencePreset; label: string; icon: string }[] = [
  { value: 'none', label: 'recurrence.none', icon: 'close-circle-outline' },
  { value: 'daily', label: 'recurrence.daily', icon: 'calendar-today' },
  { value: 'every2days', label: 'recurrence.every2days', icon: 'calendar-range' },
  { value: 'every3days', label: 'recurrence.every3days', icon: 'calendar-range' },
  { value: 'weekly', label: 'recurrence.weekly', icon: 'calendar-week' },
  { value: 'monthly', label: 'recurrence.monthly', icon: 'calendar-month' },
  { value: 'yearly', label: 'recurrence.yearly', icon: 'calendar-star' },
  { value: 'custom', label: 'recurrence.custom', icon: 'calendar-edit' },
];

export const DAY_KEYS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'] as const;

export type CustomFrequency = 'daily' | 'weekly' | 'monthly';

export function presetToRule(
  preset: RecurrencePreset,
  customDays: number[],
  customFrequency: CustomFrequency = 'daily',
): RecurrenceRule | undefined {
  if (preset === 'none') return undefined;
  const base: Pick<RecurrenceRule, 'endType'> = { endType: 'never' };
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

export function ruleToPreset(rule?: RecurrenceRule): RecurrencePreset {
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

export const REMINDER_OPTIONS = [
  { value: null, labelKey: 'tasks.noReminder' },
  { value: 0, labelKey: 'tasks.atDueTime' },
  { value: 15, labelKey: 'tasks.minutesBefore', count: 15 },
  { value: 30, labelKey: 'tasks.minutesBefore', count: 30 },
  { value: 60, labelKey: 'tasks.hourBefore' },
  { value: 1440, labelKey: 'tasks.dayBefore' },
];
