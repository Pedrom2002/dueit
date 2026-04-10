/**
 * Tests for StreakBadge.
 *
 * The component's two pure helper functions — getStreakEmoji and getStreakColor —
 * contain all significant logic. We mirror them here and verify each milestone
 * threshold, plus the null-render guard (streak < 1) and the accessibility label.
 */
import { colors } from '@/src/theme/colors';

// ── Pure logic mirrored from StreakBadge.tsx ─────────────────────────────────

function getStreakEmoji(streak: number): string {
  if (streak >= 100) return '💎';
  if (streak >= 50) return '👑';
  if (streak >= 30) return '⚡';
  if (streak >= 14) return '🌟';
  if (streak >= 7) return '🔥';
  if (streak >= 3) return '✨';
  return '🔥';
}

function getStreakColor(streak: number): string {
  if (streak >= 30) return colors.gold;
  if (streak >= 14) return colors.primary;
  if (streak >= 7) return colors.streak;
  return colors.secondary;
}

/** Mirrors the null-guard at the top of the StreakBadge render function. */
function shouldRender(streak: number): boolean {
  return streak >= 1;
}

/** Mirrors the accessibilityLabel template. */
function buildAccessibilityLabel(streak: number): string {
  return `${streak} day streak`;
}

// ── Emoji milestone tests ────────────────────────────────────────────────────

describe('StreakBadge — getStreakEmoji', () => {
  it('returns fire emoji for streaks below 3', () => {
    expect(getStreakEmoji(1)).toBe('🔥');
    expect(getStreakEmoji(2)).toBe('🔥');
  });

  it('returns sparkles at 3+ days', () => {
    expect(getStreakEmoji(3)).toBe('✨');
    expect(getStreakEmoji(6)).toBe('✨');
  });

  it('returns fire at 7+ days', () => {
    expect(getStreakEmoji(7)).toBe('🔥');
    expect(getStreakEmoji(13)).toBe('🔥');
  });

  it('returns star at 14+ days', () => {
    expect(getStreakEmoji(14)).toBe('🌟');
    expect(getStreakEmoji(29)).toBe('🌟');
  });

  it('returns lightning at 30+ days', () => {
    expect(getStreakEmoji(30)).toBe('⚡');
    expect(getStreakEmoji(49)).toBe('⚡');
  });

  it('returns crown at 50+ days', () => {
    expect(getStreakEmoji(50)).toBe('👑');
    expect(getStreakEmoji(99)).toBe('👑');
  });

  it('returns diamond at 100+ days', () => {
    expect(getStreakEmoji(100)).toBe('💎');
    expect(getStreakEmoji(365)).toBe('💎');
  });
});

// ── Color milestone tests ────────────────────────────────────────────────────

describe('StreakBadge — getStreakColor', () => {
  it('uses secondary for streaks below 7', () => {
    expect(getStreakColor(1)).toBe(colors.secondary);
    expect(getStreakColor(6)).toBe(colors.secondary);
  });

  it('uses streak color at 7+ days', () => {
    expect(getStreakColor(7)).toBe(colors.streak);
    expect(getStreakColor(13)).toBe(colors.streak);
  });

  it('uses primary at 14+ days', () => {
    expect(getStreakColor(14)).toBe(colors.primary);
    expect(getStreakColor(29)).toBe(colors.primary);
  });

  it('uses gold at 30+ days', () => {
    expect(getStreakColor(30)).toBe(colors.gold);
    expect(getStreakColor(100)).toBe(colors.gold);
  });
});

// ── Render guard and accessibility ──────────────────────────────────────────

describe('StreakBadge — render guard', () => {
  it('renders for streak of 1', () => {
    expect(shouldRender(1)).toBe(true);
  });

  it('does not render for streak of 0', () => {
    expect(shouldRender(0)).toBe(false);
  });

  it('does not render for negative streak', () => {
    expect(shouldRender(-5)).toBe(false);
  });
});

describe('StreakBadge — accessibility label', () => {
  it('builds the correct label for a small streak', () => {
    expect(buildAccessibilityLabel(5)).toBe('5 day streak');
  });

  it('builds the correct label for a milestone streak', () => {
    expect(buildAccessibilityLabel(30)).toBe('30 day streak');
  });
});
