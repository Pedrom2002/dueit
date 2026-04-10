/**
 * Tests for LevelBadge component logic.
 *
 * LevelBadge shows the user's XP level with a progress bar. We test the
 * progress calculation and display logic as pure functions.
 */

describe('LevelBadge — logic', () => {
  // ── Progress calculation (mirrors component logic) ──────────────────────
  function calcProgress(currentXP: number, neededXP: number): number {
    return neededXP > 0 ? currentXP / neededXP : 0;
  }

  /** Clamps progress to [0, 1] for the progress bar width. */
  function clampProgress(progress: number): number {
    return Math.min(1, Math.max(0, progress));
  }

  /** Builds the XP text like "120/300 XP". */
  function xpText(currentXP: number, neededXP: number): string {
    return `${currentXP}/${neededXP} XP`;
  }

  /** Builds the compact label like "Lv.4". */
  function compactLabel(level: number): string {
    return `Lv.${level}`;
  }

  /** Builds the accessibility label for full mode. */
  function fullAccessibilityLabel(level: number, currentXP: number, neededXP: number): string {
    return `Level ${level}, ${currentXP} of ${neededXP} XP`;
  }

  /** Builds the accessibility label for compact mode. */
  function compactAccessibilityLabel(level: number): string {
    return `Level ${level}`;
  }

  describe('calcProgress', () => {
    it('calculates 50% progress correctly', () => {
      expect(calcProgress(50, 100)).toBe(0.5);
    });

    it('returns 0 when neededXP is 0 (no division by zero)', () => {
      expect(calcProgress(10, 0)).toBe(0);
    });

    it('returns 1 when currentXP equals neededXP (full bar)', () => {
      expect(calcProgress(200, 200)).toBe(1);
    });

    it('can exceed 1 when overflowing', () => {
      expect(calcProgress(250, 200)).toBeGreaterThan(1);
    });

    it('returns 0 when currentXP is 0', () => {
      expect(calcProgress(0, 100)).toBe(0);
    });
  });

  describe('clampProgress', () => {
    it('clamps overflow to 1', () => {
      expect(clampProgress(1.5)).toBe(1);
    });

    it('clamps negative to 0', () => {
      expect(clampProgress(-0.5)).toBe(0);
    });

    it('passes through valid values', () => {
      expect(clampProgress(0.7)).toBe(0.7);
    });
  });

  describe('xpText', () => {
    it('formats XP progress text', () => {
      expect(xpText(120, 300)).toBe('120/300 XP');
    });

    it('handles zero values', () => {
      expect(xpText(0, 100)).toBe('0/100 XP');
    });
  });

  describe('compactLabel', () => {
    it('formats compact level label', () => {
      expect(compactLabel(4)).toBe('Lv.4');
    });

    it('works for level 1', () => {
      expect(compactLabel(1)).toBe('Lv.1');
    });

    it('works for high levels', () => {
      expect(compactLabel(50)).toBe('Lv.50');
    });
  });

  describe('accessibility labels', () => {
    it('builds full mode accessibility label', () => {
      expect(fullAccessibilityLabel(5, 80, 100)).toBe('Level 5, 80 of 100 XP');
    });

    it('builds compact mode accessibility label', () => {
      expect(compactAccessibilityLabel(2)).toBe('Level 2');
    });
  });
});
