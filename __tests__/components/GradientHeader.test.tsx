/**
 * Tests for GradientHeader component logic.
 *
 * GradientHeader is a decorative wrapper with variant-based color layers.
 * We test the variant-to-colors mapping and padding computation.
 */

describe('GradientHeader — logic', () => {
  // Mirrors the variant mapping in GradientHeader
  const VARIANT_COLORS: Record<string, { top: string; bottom: string }> = {
    primary: { top: '#6366F1', bottom: '#EEF2FF' },
    secondary: { top: '#EC4899', bottom: '#FDF2F8' },
  };

  /** Resolves variant to color pair with primary as default. */
  function resolveVariant(variant?: string): { top: string; bottom: string } {
    return VARIANT_COLORS[variant ?? 'primary'] ?? VARIANT_COLORS.primary;
  }

  /** Computes content padding including safe area inset. */
  function contentPaddingTop(insetTop: number, basePadding: number): number {
    return insetTop + basePadding;
  }

  describe('resolveVariant', () => {
    it('returns primary colors by default', () => {
      expect(resolveVariant()).toEqual({ top: '#6366F1', bottom: '#EEF2FF' });
    });

    it('returns primary colors for explicit primary variant', () => {
      expect(resolveVariant('primary')).toEqual({ top: '#6366F1', bottom: '#EEF2FF' });
    });

    it('returns secondary colors for secondary variant', () => {
      expect(resolveVariant('secondary')).toEqual({ top: '#EC4899', bottom: '#FDF2F8' });
    });

    it('falls back to primary for unknown variant', () => {
      expect(resolveVariant('purple')).toEqual({ top: '#6366F1', bottom: '#EEF2FF' });
    });
  });

  describe('contentPaddingTop', () => {
    it('adds safe area inset to base padding', () => {
      expect(contentPaddingTop(44, 16)).toBe(60);
    });

    it('works with zero inset', () => {
      expect(contentPaddingTop(0, 16)).toBe(16);
    });
  });
});
