/** Snooze durations for deferring tasks. */
export type SnoozeDuration = '1h' | '3h' | 'tomorrow' | 'next_week';

export interface SnoozeOption {
  key: SnoozeDuration;
  labelKey: string;
  icon: string;
}

export const SNOOZE_OPTIONS: SnoozeOption[] = [
  { key: '1h', labelKey: 'snooze.oneHour', icon: 'clock-outline' },
  { key: '3h', labelKey: 'snooze.threeHours', icon: 'clock-fast' },
  { key: 'tomorrow', labelKey: 'snooze.tomorrow', icon: 'weather-sunset' },
  { key: 'next_week', labelKey: 'snooze.nextWeek', icon: 'calendar-week' },
];

/** Computes the new due date after snoozing. */
export function computeSnoozeDate(currentDate: Date | undefined, duration: SnoozeDuration): Date {
  const now = new Date();
  const base = currentDate ?? now;

  switch (duration) {
    case '1h': {
      const d = new Date(Math.max(base.getTime(), now.getTime()));
      d.setHours(d.getHours() + 1);
      return d;
    }
    case '3h': {
      const d = new Date(Math.max(base.getTime(), now.getTime()));
      d.setHours(d.getHours() + 3);
      return d;
    }
    case 'tomorrow': {
      const d = new Date(now);
      d.setDate(d.getDate() + 1);
      d.setHours(9, 0, 0, 0); // Default to 9am
      return d;
    }
    case 'next_week': {
      const d = new Date(now);
      // Next Monday
      const daysUntilMonday = (8 - d.getDay()) % 7 || 7;
      d.setDate(d.getDate() + daysUntilMonday);
      d.setHours(9, 0, 0, 0);
      return d;
    }
  }
}

/** Convenience function: computes both date and time for a snooze duration. */
export function computeSnooze(duration: SnoozeDuration): { date: Date; time: string | undefined } {
  return {
    date: computeSnoozeDate(undefined, duration),
    time: computeSnoozeTime(duration),
  };
}

/** Computes the snooze time string (HH:mm) for tasks that had a dueTime. */
export function computeSnoozeTime(
  duration: SnoozeDuration,
  currentTime?: string,
): string | undefined {
  if (duration === 'tomorrow' || duration === 'next_week') {
    return currentTime ?? '09:00';
  }
  // For 1h/3h, compute from current time
  const now = new Date();
  if (currentTime) {
    const [h, m] = currentTime.split(':').map(Number);
    now.setHours(h, m, 0, 0);
  }
  const hours = duration === '1h' ? 1 : 3;
  now.setHours(now.getHours() + hours);
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}
