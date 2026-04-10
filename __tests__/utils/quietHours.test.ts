/**
 * Comprehensive tests for quietHours utility.
 * Covers: getQuietHoursConfig, setQuietHoursConfig, adjustForQuietHours,
 * isQuietHoursActive — including overnight ranges, same-day ranges,
 * boundary conditions, disabled state, and midnight crossing.
 */

import {
  getQuietHoursConfig,
  setQuietHoursConfig,
  adjustForQuietHours,
  isQuietHoursActive,
  type QuietHoursConfig,
} from '@/src/utils/quietHours';
import { createSafeStorage } from '@/src/utils/storage';

jest.mock('@/src/utils/storage', () => {
  const store = new Map<string, string | boolean | number>();
  return {
    createSafeStorage: () => ({
      getString: (key: string) => store.get(key) as string | undefined,
      getBoolean: (key: string) => {
        const v = store.get(key);
        return typeof v === 'boolean' ? v : undefined;
      },
      getNumber: (key: string) => store.get(key) as number | undefined,
      set: (key: string, value: string | boolean | number) => store.set(key, value),
      delete: (key: string) => store.delete(key),
      contains: (key: string) => store.has(key),
      getAllKeys: () => Array.from(store.keys()),
      remove: (key: string) => store.delete(key),
      // Expose for test cleanup
      _clear: () => store.clear(),
      _store: store,
    }),
  };
});

// Get the same storage instance the module uses internally
const testStorage = createSafeStorage({ id: 'dueit-quiet-hours' }) as ReturnType<
  typeof createSafeStorage
> & { _clear: () => void; _store: Map<string, string | boolean | number> };

describe('quietHours', () => {
  beforeEach(() => {
    // Clear all storage between tests
    testStorage._clear();
  });

  // ═══════════════════════════════════════════════════════════════════
  // getQuietHoursConfig
  // ═══════════════════════════════════════════════════════════════════

  describe('getQuietHoursConfig', () => {
    it('returns default config when nothing is stored', () => {
      const config = getQuietHoursConfig();
      expect(config).toEqual({
        enabled: true,
        startHour: 22,
        startMinute: 0,
        endHour: 7,
        endMinute: 0,
      });
    });

    it('returns stored config when enabled is set', () => {
      setQuietHoursConfig({
        enabled: true,
        startHour: 23,
        startMinute: 30,
        endHour: 6,
        endMinute: 45,
      });
      const config = getQuietHoursConfig();
      expect(config).toEqual({
        enabled: true,
        startHour: 23,
        startMinute: 30,
        endHour: 6,
        endMinute: 45,
      });
    });

    it('returns disabled config when enabled is explicitly false', () => {
      setQuietHoursConfig({
        enabled: false,
        startHour: 20,
        startMinute: 0,
        endHour: 8,
        endMinute: 0,
      });
      const config = getQuietHoursConfig();
      expect(config.enabled).toBe(false);
      expect(config.startHour).toBe(20);
    });

    it('falls back to 22:00 start if start key is missing', () => {
      // Manually set enabled but not the time keys
      testStorage._store.set('quiet_enabled', true);
      const config = getQuietHoursConfig();
      expect(config.enabled).toBe(true);
      expect(config.startHour).toBe(22);
      expect(config.startMinute).toBe(0);
    });

    it('falls back to 07:00 end if end key is missing', () => {
      testStorage._store.set('quiet_enabled', true);
      testStorage._store.set('quiet_start', '21:30');
      const config = getQuietHoursConfig();
      expect(config.endHour).toBe(7);
      expect(config.endMinute).toBe(0);
    });
  });

  // ═══════════════════════════════════════════════════════════════════
  // setQuietHoursConfig
  // ═══════════════════════════════════════════════════════════════════

  describe('setQuietHoursConfig', () => {
    it('stores config values correctly', () => {
      setQuietHoursConfig({
        enabled: true,
        startHour: 21,
        startMinute: 15,
        endHour: 8,
        endMinute: 45,
      });
      expect(testStorage._store.get('quiet_enabled')).toBe(true);
      expect(testStorage._store.get('quiet_start')).toBe('21:15');
      expect(testStorage._store.get('quiet_end')).toBe('08:45');
    });

    it('pads single-digit hours and minutes with zeros', () => {
      setQuietHoursConfig({
        enabled: true,
        startHour: 1,
        startMinute: 5,
        endHour: 6,
        endMinute: 0,
      });
      expect(testStorage._store.get('quiet_start')).toBe('01:05');
      expect(testStorage._store.get('quiet_end')).toBe('06:00');
    });

    it('handles midnight (0:0) correctly', () => {
      setQuietHoursConfig({
        enabled: true,
        startHour: 0,
        startMinute: 0,
        endHour: 0,
        endMinute: 0,
      });
      expect(testStorage._store.get('quiet_start')).toBe('00:00');
      expect(testStorage._store.get('quiet_end')).toBe('00:00');
    });

    it('round-trips config through set and get', () => {
      const config: QuietHoursConfig = {
        enabled: true,
        startHour: 23,
        startMinute: 59,
        endHour: 5,
        endMinute: 30,
      };
      setQuietHoursConfig(config);
      expect(getQuietHoursConfig()).toEqual(config);
    });
  });

  // ═══════════════════════════════════════════════════════════════════
  // isQuietHoursActive
  // ═══════════════════════════════════════════════════════════════════

  describe('isQuietHoursActive', () => {
    it('returns false when quiet hours are disabled', () => {
      setQuietHoursConfig({
        enabled: false,
        startHour: 22,
        startMinute: 0,
        endHour: 7,
        endMinute: 0,
      });
      expect(isQuietHoursActive(new Date(2025, 0, 1, 23, 0))).toBe(false);
    });

    it('returns false when quiet hours are explicitly disabled', () => {
      setQuietHoursConfig({
        enabled: false,
        startHour: 22,
        startMinute: 0,
        endHour: 7,
        endMinute: 0,
      });
      expect(isQuietHoursActive(new Date(2025, 0, 1, 23, 0))).toBe(false);
    });

    // --- Overnight range (22:00 - 07:00) ---

    describe('overnight range (22:00 - 07:00)', () => {
      beforeEach(() => {
        setQuietHoursConfig({
          enabled: true,
          startHour: 22,
          startMinute: 0,
          endHour: 7,
          endMinute: 0,
        });
      });

      it('returns true at 23:00 (inside, after start)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 23, 0))).toBe(true);
      });

      it('returns true at 22:00 (exact start boundary)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 22, 0))).toBe(true);
      });

      it('returns true at midnight', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 0, 0))).toBe(true);
      });

      it('returns true at 03:00 (inside, before end)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 3, 0))).toBe(true);
      });

      it('returns true at 06:59 (one minute before end)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 6, 59))).toBe(true);
      });

      it('returns false at 07:00 (exact end boundary, exclusive)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 7, 0))).toBe(false);
      });

      it('returns false at 12:00 (midday, outside)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 12, 0))).toBe(false);
      });

      it('returns false at 21:59 (one minute before start)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 21, 59))).toBe(false);
      });

      it('returns false at 07:01 (one minute after end)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 7, 1))).toBe(false);
      });
    });

    // --- Same-day range (09:00 - 17:00) ---

    describe('same-day range (09:00 - 17:00)', () => {
      beforeEach(() => {
        setQuietHoursConfig({
          enabled: true,
          startHour: 9,
          startMinute: 0,
          endHour: 17,
          endMinute: 0,
        });
      });

      it('returns true at 09:00 (exact start)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 9, 0))).toBe(true);
      });

      it('returns true at 12:00 (midday, inside)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 12, 0))).toBe(true);
      });

      it('returns true at 16:59 (one minute before end)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 16, 59))).toBe(true);
      });

      it('returns false at 17:00 (exact end, exclusive)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 17, 0))).toBe(false);
      });

      it('returns false at 08:59 (one minute before start)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 8, 59))).toBe(false);
      });

      it('returns false at 23:00 (outside, evening)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 23, 0))).toBe(false);
      });
    });

    // --- Edge: range with minutes (22:30 - 06:45) ---

    describe('overnight range with minutes (22:30 - 06:45)', () => {
      beforeEach(() => {
        setQuietHoursConfig({
          enabled: true,
          startHour: 22,
          startMinute: 30,
          endHour: 6,
          endMinute: 45,
        });
      });

      it('returns false at 22:29 (before start)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 22, 29))).toBe(false);
      });

      it('returns true at 22:30 (exact start)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 22, 30))).toBe(true);
      });

      it('returns true at 06:44 (one minute before end)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 6, 44))).toBe(true);
      });

      it('returns false at 06:45 (exact end, exclusive)', () => {
        expect(isQuietHoursActive(new Date(2025, 0, 1, 6, 45))).toBe(false);
      });
    });

    // --- Edge: zero-length range ---

    describe('edge case: start equals end (00:00 - 00:00)', () => {
      beforeEach(() => {
        setQuietHoursConfig({
          enabled: true,
          startHour: 0,
          startMinute: 0,
          endHour: 0,
          endMinute: 0,
        });
      });

      it('returns false since range length is zero (same-day branch: start === end)', () => {
        // startMinutes (0) is NOT > endMinutes (0), so same-day branch
        // currentMinutes >= 0 && currentMinutes < 0 is always false
        expect(isQuietHoursActive(new Date(2025, 0, 1, 0, 0))).toBe(false);
        expect(isQuietHoursActive(new Date(2025, 0, 1, 12, 0))).toBe(false);
      });
    });

    it('uses current date when no argument is provided', () => {
      // Just verify it does not throw
      setQuietHoursConfig({
        enabled: true,
        startHour: 0,
        startMinute: 0,
        endHour: 23,
        endMinute: 59,
      });
      const result = isQuietHoursActive();
      expect(typeof result).toBe('boolean');
    });
  });

  // ═══════════════════════════════════════════════════════════════════
  // adjustForQuietHours
  // ═══════════════════════════════════════════════════════════════════

  describe('adjustForQuietHours', () => {
    it('returns original date when quiet hours are disabled', () => {
      setQuietHoursConfig({
        enabled: false,
        startHour: 22,
        startMinute: 0,
        endHour: 7,
        endMinute: 0,
      });
      const date = new Date(2025, 0, 1, 23, 30);
      const result = adjustForQuietHours(date);
      expect(result).toBe(date); // Same reference
    });

    it('returns original date when time is outside quiet hours', () => {
      setQuietHoursConfig({
        enabled: true,
        startHour: 22,
        startMinute: 0,
        endHour: 7,
        endMinute: 0,
      });
      const date = new Date(2025, 0, 1, 12, 0);
      const result = adjustForQuietHours(date);
      expect(result).toBe(date);
    });

    // --- Overnight range adjustments ---

    describe('overnight range (22:00 - 07:00)', () => {
      beforeEach(() => {
        setQuietHoursConfig({
          enabled: true,
          startHour: 22,
          startMinute: 0,
          endHour: 7,
          endMinute: 0,
        });
      });

      it('pushes 23:30 to 07:00 next day', () => {
        const date = new Date(2025, 0, 15, 23, 30, 45, 123);
        const result = adjustForQuietHours(date);
        expect(result.getFullYear()).toBe(2025);
        expect(result.getMonth()).toBe(0);
        expect(result.getDate()).toBe(16); // Next day
        expect(result.getHours()).toBe(7);
        expect(result.getMinutes()).toBe(0);
        expect(result.getSeconds()).toBe(0);
        expect(result.getMilliseconds()).toBe(0);
      });

      it('pushes midnight to 07:00 same day', () => {
        const date = new Date(2025, 0, 15, 0, 0);
        const result = adjustForQuietHours(date);
        expect(result.getDate()).toBe(15); // Same day
        expect(result.getHours()).toBe(7);
        expect(result.getMinutes()).toBe(0);
      });

      it('pushes 03:00 to 07:00 same day', () => {
        const date = new Date(2025, 0, 15, 3, 0);
        const result = adjustForQuietHours(date);
        expect(result.getDate()).toBe(15);
        expect(result.getHours()).toBe(7);
        expect(result.getMinutes()).toBe(0);
      });

      it('pushes 22:00 exactly to 07:00 next day', () => {
        const date = new Date(2025, 0, 15, 22, 0);
        const result = adjustForQuietHours(date);
        expect(result.getDate()).toBe(16);
        expect(result.getHours()).toBe(7);
      });

      it('does not adjust 07:00 exactly (end boundary, exclusive)', () => {
        const date = new Date(2025, 0, 15, 7, 0);
        const result = adjustForQuietHours(date);
        expect(result).toBe(date);
      });

      it('does not adjust 21:59', () => {
        const date = new Date(2025, 0, 15, 21, 59);
        const result = adjustForQuietHours(date);
        expect(result).toBe(date);
      });
    });

    // --- Same-day range adjustments ---

    describe('same-day range (09:00 - 17:00)', () => {
      beforeEach(() => {
        setQuietHoursConfig({
          enabled: true,
          startHour: 9,
          startMinute: 0,
          endHour: 17,
          endMinute: 0,
        });
      });

      it('pushes 12:00 to 17:00 same day', () => {
        const date = new Date(2025, 0, 15, 12, 0);
        const result = adjustForQuietHours(date);
        expect(result.getDate()).toBe(15);
        expect(result.getHours()).toBe(17);
        expect(result.getMinutes()).toBe(0);
      });

      it('pushes 09:00 exactly to 17:00 same day', () => {
        const date = new Date(2025, 0, 15, 9, 0);
        const result = adjustForQuietHours(date);
        expect(result.getHours()).toBe(17);
      });

      it('does not adjust 08:59', () => {
        const date = new Date(2025, 0, 15, 8, 59);
        expect(adjustForQuietHours(date)).toBe(date);
      });

      it('does not adjust 17:00 exactly', () => {
        const date = new Date(2025, 0, 15, 17, 0);
        expect(adjustForQuietHours(date)).toBe(date);
      });
    });

    // --- Range with minutes ---

    describe('range with minutes (22:30 - 06:45)', () => {
      beforeEach(() => {
        setQuietHoursConfig({
          enabled: true,
          startHour: 22,
          startMinute: 30,
          endHour: 6,
          endMinute: 45,
        });
      });

      it('pushes 22:30 to 06:45 next day', () => {
        const date = new Date(2025, 0, 15, 22, 30);
        const result = adjustForQuietHours(date);
        expect(result.getDate()).toBe(16);
        expect(result.getHours()).toBe(6);
        expect(result.getMinutes()).toBe(45);
      });

      it('pushes 02:00 to 06:45 same day', () => {
        const date = new Date(2025, 0, 15, 2, 0);
        const result = adjustForQuietHours(date);
        expect(result.getDate()).toBe(15);
        expect(result.getHours()).toBe(6);
        expect(result.getMinutes()).toBe(45);
      });

      it('does not adjust 22:29', () => {
        const date = new Date(2025, 0, 15, 22, 29);
        expect(adjustForQuietHours(date)).toBe(date);
      });

      it('does not adjust 06:45', () => {
        const date = new Date(2025, 0, 15, 6, 45);
        expect(adjustForQuietHours(date)).toBe(date);
      });
    });

    // --- Does not mutate original date ---

    it('does not mutate the original date object', () => {
      setQuietHoursConfig({
        enabled: true,
        startHour: 22,
        startMinute: 0,
        endHour: 7,
        endMinute: 0,
      });
      const date = new Date(2025, 0, 15, 23, 0);
      const originalTime = date.getTime();
      adjustForQuietHours(date);
      expect(date.getTime()).toBe(originalTime);
    });

    // --- Month/year boundary ---

    it('handles month boundary correctly (Jan 31 -> Feb 1)', () => {
      setQuietHoursConfig({
        enabled: true,
        startHour: 22,
        startMinute: 0,
        endHour: 7,
        endMinute: 0,
      });
      const date = new Date(2025, 0, 31, 23, 0); // Jan 31
      const result = adjustForQuietHours(date);
      expect(result.getMonth()).toBe(1); // February
      expect(result.getDate()).toBe(1);
      expect(result.getHours()).toBe(7);
    });

    it('handles year boundary correctly (Dec 31 -> Jan 1)', () => {
      setQuietHoursConfig({
        enabled: true,
        startHour: 22,
        startMinute: 0,
        endHour: 7,
        endMinute: 0,
      });
      const date = new Date(2025, 11, 31, 23, 0); // Dec 31
      const result = adjustForQuietHours(date);
      expect(result.getFullYear()).toBe(2026);
      expect(result.getMonth()).toBe(0); // January
      expect(result.getDate()).toBe(1);
    });

    // --- Zeroes out seconds and milliseconds ---

    it('zeroes out seconds and milliseconds in the adjusted result', () => {
      setQuietHoursConfig({
        enabled: true,
        startHour: 22,
        startMinute: 0,
        endHour: 7,
        endMinute: 0,
      });
      const date = new Date(2025, 0, 15, 23, 45, 59, 999);
      const result = adjustForQuietHours(date);
      expect(result.getSeconds()).toBe(0);
      expect(result.getMilliseconds()).toBe(0);
    });
  });
});
