/**
 * Semantic tokens built on top of the base palette in `colors.ts`.
 *
 * Use these instead of literal rgba/hex values in components. If a token
 * you need is missing, add it here — not in the component file.
 */
import { colors } from './colors';

/**
 * Opacity variants applied as hex suffix to a 6-char color. Handy for
 * backgrounds that need a tint of the accent (e.g. `colors.primary + alpha._12`).
 */
export const alpha = {
  _05: '0D', // 5%
  _08: '14', // 8%
  _12: '1F', // 12%
  _15: '26', // 15%
  _20: '33', // 20%
  _25: '40', // 25%
  _30: '4D', // 30%
  _40: '66', // 40%
  _60: '99', // 60%
  _80: 'CC', // 80%
} as const;

/**
 * Glass / frosted-card surface tokens for `GlassCard` and its cousins.
 * Dark mode intentionally uses a higher alpha because iOS shadows are
 * invisible on dark backgrounds, so the card needs an explicit edge.
 */
export const glass = {
  light: {
    background: 'rgba(255, 255, 255, 0.88)',
    border: colors.primary + alpha._08,
    shadow: colors.primary + alpha._20,
  },
  dark: {
    background: 'rgba(30, 41, 59, 0.88)',
    border: 'rgba(255, 255, 255, 0.10)',
    shadow: '#000000' + alpha._40,
  },
} as const;

/**
 * Burnout/risk theming — empathetic scale (purple → amber → red).
 * Dark variants are brighter so they remain legible against Slate 900.
 */
export const risk = {
  moderate: {
    accent: '#A78BFA', // Purple 400
    accentBg: { light: '#A78BFA18', dark: '#A78BFA26' }, // 15% in dark
    iconBg: { light: '#A78BFA20', dark: '#A78BFA33' },
  },
  high: {
    accent: '#F59E0B', // Amber 500
    accentBg: { light: '#F59E0B14', dark: '#F59E0B26' },
    iconBg: { light: '#F59E0B20', dark: '#F59E0B33' },
  },
  critical: {
    accent: '#EF4444', // Red 500
    accentBg: { light: '#EF444412', dark: '#EF444426' },
    iconBg: { light: '#EF444420', dark: '#EF444433' },
  },
} as const;

/** Accent-tinted background used for `conversation starter` style callouts. */
export const accentSurface = {
  light: colors.primary + alpha._05,
  dark: colors.primary + alpha._15,
} as const;

/**
 * Button sizing tokens. Pair `contentStyle` on Paper Buttons to get a
 * consistent visual weight across the app.
 */
export const buttons = {
  primary: {
    contentStyle: { paddingVertical: 8 },
    labelStyle: { fontSize: 16, fontWeight: '600' as const },
  },
  secondary: {
    contentStyle: { paddingVertical: 6 },
    labelStyle: { fontSize: 14, fontWeight: '500' as const },
  },
  compact: {
    contentStyle: { paddingVertical: 4 },
    labelStyle: { fontSize: 13, fontWeight: '500' as const },
  },
} as const;
