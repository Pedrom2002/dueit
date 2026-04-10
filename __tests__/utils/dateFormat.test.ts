/**
 * Tests for date formatting utility.
 */

jest.mock('i18next', () => ({
  language: 'en',
  on: jest.fn(),
}));

// eslint-disable-next-line import/first -- must import after jest.mock
import { formatDate, formatDateShort, formatRelativeDate } from '@/src/utils/dateFormat';

const mockT = (key: string) => {
  const map: Record<string, string> = {
    'tasks.overdue': 'Overdue',
    'tasks.dueToday': 'Today',
    'tasks.dueTomorrow': 'Tomorrow',
  };
  return map[key] ?? key;
};

describe('formatDate', () => {
  it('formats a date with day, month and year', () => {
    const date = new Date(2025, 5, 15); // June 15, 2025
    const result = formatDate(date);
    expect(result).toContain('15');
    expect(result).toContain('2025');
  });
});

describe('formatDateShort', () => {
  it('formats a date with day and month only', () => {
    const date = new Date(2025, 5, 15);
    const result = formatDateShort(date);
    expect(result).toContain('15');
    // Should not contain year
    expect(result).not.toContain('2025');
  });
});

describe('formatRelativeDate', () => {
  it('returns "Today" for today\'s date', () => {
    const today = new Date();
    expect(formatRelativeDate(today, mockT)).toBe('Today');
  });

  it('returns "Tomorrow" for tomorrow\'s date', () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    expect(formatRelativeDate(tomorrow, mockT)).toBe('Tomorrow');
  });

  it('returns overdue text for past dates', () => {
    const past = new Date();
    past.setDate(past.getDate() - 3);
    expect(formatRelativeDate(past, mockT)).toContain('overdue');
  });

  it('returns short date for future dates beyond tomorrow', () => {
    const future = new Date();
    future.setDate(future.getDate() + 5);
    const result = formatRelativeDate(future, mockT);
    // Should be a formatted date, not "Today" or "Tomorrow"
    expect(result).not.toBe('Today');
    expect(result).not.toBe('Tomorrow');
  });
});
