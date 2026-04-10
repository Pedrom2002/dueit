import { computeSnoozeDate, computeSnoozeTime } from '@/src/utils/snooze';

describe('computeSnoozeDate', () => {
  it('adds 1 hour for 1h snooze', () => {
    const now = new Date();
    const result = computeSnoozeDate(now, '1h');
    expect(result.getTime()).toBeGreaterThan(now.getTime());
    const diff = result.getTime() - now.getTime();
    expect(diff).toBeCloseTo(60 * 60 * 1000, -3); // ~1 hour
  });

  it('adds 3 hours for 3h snooze', () => {
    const now = new Date();
    const result = computeSnoozeDate(now, '3h');
    const diff = result.getTime() - now.getTime();
    expect(diff).toBeCloseTo(3 * 60 * 60 * 1000, -3); // ~3 hours
  });

  it('sets tomorrow 9am for tomorrow snooze', () => {
    const result = computeSnoozeDate(new Date(), 'tomorrow');
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    expect(result.getDate()).toBe(tomorrow.getDate());
    expect(result.getHours()).toBe(9);
    expect(result.getMinutes()).toBe(0);
  });

  it('sets next Monday 9am for next_week snooze', () => {
    const result = computeSnoozeDate(new Date(), 'next_week');
    expect(result.getDay()).toBe(1); // Monday
    expect(result.getHours()).toBe(9);
    expect(result.getTime()).toBeGreaterThan(Date.now());
  });

  it('handles undefined current date', () => {
    const result = computeSnoozeDate(undefined, 'tomorrow');
    expect(result).toBeDefined();
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    expect(result.getDate()).toBe(tomorrow.getDate());
  });
});

describe('computeSnoozeTime', () => {
  it('preserves time for tomorrow snooze', () => {
    expect(computeSnoozeTime('tomorrow', '15:30')).toBe('15:30');
  });

  it('defaults to 09:00 for tomorrow when no current time', () => {
    expect(computeSnoozeTime('tomorrow')).toBe('09:00');
  });

  it('returns a valid time string for 1h snooze', () => {
    const time = computeSnoozeTime('1h', '14:00');
    expect(time).toMatch(/^\d{2}:\d{2}$/);
  });
});
