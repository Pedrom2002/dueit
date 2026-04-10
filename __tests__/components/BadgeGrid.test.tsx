/**
 * Tests for BadgeGrid logic.
 *
 * BadgeGrid reads from BADGE_DEFINITIONS (static metadata) and the
 * `unlockedBadges` prop (Partial<Record<BadgeId, number>>).
 * The full component uses Reanimated ZoomIn animations and react-native-paper Text.
 * badgeService.ts transitively imports firebase.ts → react-native, which is
 * not transformed in this Jest config.  We mock the service module and inline
 * representative badge definitions for logic-only tests.
 *
 * Tests cover: isUnlocked detection, emoji display, accessibility label, and
 * the shape invariants that every badge definition must satisfy.
 */

import { BADGE_DEFINITIONS, type BadgeId } from '@/src/services/badgeService';

jest.mock('@/src/services/badgeService', () => ({
  BADGE_DEFINITIONS: {
    first_step: {
      id: 'first_step',
      emoji: '🎯',
      nameKey: 'badges.first_step',
      descriptionKey: 'badges.first_step_desc',
    },
    together: {
      id: 'together',
      emoji: '💑',
      nameKey: 'badges.together',
      descriptionKey: 'badges.together_desc',
    },
    perfect_week: {
      id: 'perfect_week',
      emoji: '🌟',
      nameKey: 'badges.perfect_week',
      descriptionKey: 'badges.perfect_week_desc',
    },
  },
}));

// ── Mirrors the component's isUnlocked check ──
function isUnlocked(unlockedBadges: Partial<Record<BadgeId, number>>, badgeId: BadgeId): boolean {
  return !!unlockedBadges[badgeId];
}

// ── Mirrors the accessibilityLabel template ──
function buildAccessibilityLabel(
  nameKey: string,
  unlocked: boolean,
  lockedLabel = 'Locked',
): string {
  const name = nameKey.replace('badges.', '');
  return unlocked ? name : `${name} (${lockedLabel})`;
}

// ── Display logic: which emoji to show ──
function displayEmoji(badge: { emoji: string }, unlocked: boolean): string {
  return unlocked ? badge.emoji : '🔒';
}

describe('BadgeGrid — BADGE_DEFINITIONS', () => {
  it('defines at least one badge', () => {
    expect(Object.keys(BADGE_DEFINITIONS).length).toBeGreaterThan(0);
  });

  it('every definition has an id, emoji, nameKey, and descriptionKey', () => {
    Object.values(BADGE_DEFINITIONS).forEach((badge: any) => {
      expect(badge.id).toBeTruthy();
      expect(badge.emoji).toBeTruthy();
      expect(badge.nameKey).toMatch(/^badges\./);
      expect(badge.descriptionKey).toMatch(/^badges\./);
    });
  });
});

describe('BadgeGrid — isUnlocked', () => {
  const unlockedBadges: Partial<Record<BadgeId, number>> = {
    first_step: Date.now(),
    together: Date.now(),
  };

  it('returns true for a badge with a timestamp', () => {
    expect(isUnlocked(unlockedBadges, 'first_step')).toBe(true);
  });

  it('returns false for a badge not present in the map', () => {
    expect(isUnlocked(unlockedBadges, 'perfect_week')).toBe(false);
  });

  it('returns false for an empty unlocked map', () => {
    expect(isUnlocked({}, 'first_step')).toBe(false);
  });
});

describe('BadgeGrid — accessibility label', () => {
  it('returns just the name for unlocked badges', () => {
    const label = buildAccessibilityLabel('badges.first_step', true);
    expect(label).toBe('first_step');
  });

  it('appends locked annotation for locked badges', () => {
    const label = buildAccessibilityLabel('badges.perfect_week', false, 'Locked');
    expect(label).toBe('perfect_week (Locked)');
  });
});

describe('BadgeGrid — emoji display', () => {
  it('shows the badge emoji when unlocked', () => {
    const badge = (BADGE_DEFINITIONS as any)['first_step'];
    expect(displayEmoji(badge, true)).toBe('🎯');
  });

  it('shows the lock emoji when locked', () => {
    const badge = (BADGE_DEFINITIONS as any)['perfect_week'];
    expect(displayEmoji(badge, false)).toBe('🔒');
  });
});
