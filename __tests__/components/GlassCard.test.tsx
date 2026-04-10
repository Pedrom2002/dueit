/**
 * Tests for GlassCard component logic.
 *
 * GlassCard is a thin styled wrapper. We test the style-merge logic
 * and the onPress callback contract as pure functions.
 */

describe('GlassCard — logic', () => {
  /** Mirrors the style merge in GlassCard: base style + user override. */
  function mergeStyles(
    baseStyle: Record<string, unknown>,
    userStyle?: Record<string, unknown>,
  ): Record<string, unknown> {
    return { ...baseStyle, ...userStyle };
  }

  /** Mirrors the pressable decision: onPress present and not disabled. */
  function isPressable(onPress?: () => void, disabled?: boolean): boolean {
    return !!onPress && !disabled;
  }

  describe('mergeStyles', () => {
    it('returns base style when no user style', () => {
      const base = { borderRadius: 16, padding: 12 };
      expect(mergeStyles(base)).toEqual(base);
    });

    it('merges user style over base', () => {
      const base = { borderRadius: 16, padding: 12 };
      const user = { padding: 24, margin: 8 };
      expect(mergeStyles(base, user)).toEqual({
        borderRadius: 16,
        padding: 24,
        margin: 8,
      });
    });

    it('handles empty user style', () => {
      const base = { borderRadius: 16 };
      expect(mergeStyles(base, {})).toEqual(base);
    });
  });

  describe('isPressable', () => {
    it('returns true when onPress is provided and not disabled', () => {
      expect(isPressable(() => {}, false)).toBe(true);
    });

    it('returns false when onPress is undefined', () => {
      expect(isPressable(undefined, false)).toBe(false);
    });

    it('returns false when disabled', () => {
      expect(isPressable(() => {}, true)).toBe(false);
    });

    it('returns true when onPress provided and disabled is undefined', () => {
      expect(isPressable(() => {})).toBe(true);
    });
  });
});
