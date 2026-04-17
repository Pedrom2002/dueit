export const colors = {
  // ── Brand ──────────────────────────────────────────────────────────
  // Modern indigo primary with rose accent — premium couple-app feel
  primary: '#6366F1', // Indigo 500
  primaryDark: '#4F46E5', // Indigo 600
  primaryLight: '#EEF2FF', // Indigo 50
  primaryMuted: '#A5B4FC', // Indigo 300

  secondary: '#EC4899', // Pink 500 — love / couple connection
  secondaryDark: '#DB2777', // Pink 600
  secondaryLight: '#FDF2F8', // Pink 50

  // ── Partners ───────────────────────────────────────────────────────
  partnerA: '#6366F1', // Indigo
  partnerB: '#EC4899', // Pink
  unassigned: '#94A3B8', // Slate 400

  // ── Priorities ─────────────────────────────────────────────────────
  priorityUrgent: '#EF4444', // Red 500
  priorityHigh: '#F59E0B', // Amber 500
  priorityMedium: '#3B82F6', // Blue 500
  priorityLow: '#94A3B8', // Slate 400

  // ── Semantic ───────────────────────────────────────────────────────
  success: '#22C55E', // Green 500
  error: '#EF4444', // Red 500
  warning: '#F59E0B', // Amber 500
  info: '#3B82F6', // Blue 500

  // ── Category accents ───────────────────────────────────────────────
  amber: '#F59E0B',
  mentalLoad: '#E9D5FF', // Purple 200
  physicalLoad: '#BFDBFE', // Blue 200

  // ── Gamification ───────────────────────────────────────────────────
  gold: '#FBBF24', // Amber 400
  celebration: '#FBBF24',
  streak: '#F97316', // Orange 500

  // ── Additional accent colors ───────────────────────────────────────
  indigo: '#6366F1',
  pink: '#EC4899',
  purple: '#A855F7',
  teal: '#14B8A6', // Teal 500 (for backwards compat)
  coral: '#6366F1', // COMPAT: maps to new primary

  // ── Shopping category colors ───────────────────────────────────────
  shoppingCategories: {
    produce: '#22C55E',
    dairy: '#3B82F6',
    meat: '#EF4444',
    bakery: '#F59E0B',
    frozen: '#6366F1',
    pantry: '#94A3B8',
    beverages: '#EC4899',
    household: '#F97316',
    personal: '#A855F7',
    other: '#94A3B8',
  },

  // ── Note category colors ──────────────────────────────────────────
  noteCategories: {
    general: '#94A3B8',
    passwords: '#EF4444',
    contacts: '#3B82F6',
    insurance: '#22C55E',
    medical: '#EC4899',
    financial: '#F59E0B',
    household: '#F97316',
    travel: '#6366F1',
    other: '#94A3B8',
  },

  // ── Event color palette ────────────────────────────────────────────
  eventPalette: [
    '#EF4444',
    '#14B8A6',
    '#3B82F6',
    '#F59E0B',
    '#A855F7',
    '#22C55E',
    '#EC4899',
    '#6366F1',
  ],

  // ── Light theme (clean slate neutrals — lets indigo/pink pop) ──────
  // Contrast ratios on background #F8FAFC (required WCAG AA 4.5:1 for body):
  //   text #0F172A      ~16.4:1  ✓
  //   textSecondary #475569 ~6.7:1  ✓ (was Slate 500 #64748B — 4.8:1 borderline)
  //   textTertiary  #475569 ~6.7:1  ✓ (was Slate 400 #94A3B8 — 3.2:1 FAILED)
  light: {
    background: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceVariant: '#F1F5F9',
    surfaceElevated: '#FFFFFF',
    text: '#0F172A',
    textSecondary: '#475569', // Slate 600 — WCAG AA
    textTertiary: '#64748B', // Slate 500 — WCAG AA
    border: '#E2E8F0',
    divider: '#F1F5F9',
    tabBar: '#FFFFFF',
    tabBarBorder: '#E2E8F0',
  },

  // ── Dark theme (deep slate, not pure black) ────────────────────────
  // Contrast ratios on background #0F172A:
  //   text #F8FAFC       ~17.1:1  ✓
  //   textSecondary #CBD5E1  ~11.2:1  ✓ (was Slate 400 #94A3B8 — 6.2:1 pass but subtle)
  //   textTertiary  #94A3B8  ~6.2:1   ✓
  dark: {
    background: '#0F172A',
    surface: '#1E293B',
    surfaceVariant: '#334155',
    surfaceElevated: '#334155',
    text: '#F8FAFC',
    textSecondary: '#CBD5E1', // Slate 300
    textTertiary: '#94A3B8', // Slate 400
    border: 'rgba(255,255,255,0.08)',
    divider: 'rgba(255,255,255,0.05)',
    tabBar: '#1E293B',
    tabBarBorder: 'rgba(255,255,255,0.08)',
  },
} as const;

export type ThemeColors = typeof colors.light;

/** Type-safe accessor for top-level string color values by key. */
export function getColorByKey(key: string): string | undefined {
  if (key in colors) {
    const val = colors[key as keyof typeof colors];
    return typeof val === 'string' ? val : undefined;
  }
  return undefined;
}
