import { MD3LightTheme, MD3DarkTheme, configureFonts, type MD3Theme } from 'react-native-paper';
import { colors } from './colors';

/** Font family name — set to custom font when loaded, falls back to system */
export let FONT_FAMILY = 'System';
export let FONT_FAMILY_MEDIUM = 'System';
export let FONT_FAMILY_SEMIBOLD = 'System';

export function setFontFamilies(regular: string, medium: string, semiBold: string) {
  FONT_FAMILY = regular;
  FONT_FAMILY_MEDIUM = medium;
  FONT_FAMILY_SEMIBOLD = semiBold;
}

function makeFontConfig() {
  return {
    displayLarge: {
      fontFamily: FONT_FAMILY,
      fontSize: 57,
      fontWeight: '400' as const,
      letterSpacing: -0.25,
      lineHeight: 64,
    },
    displayMedium: {
      fontFamily: FONT_FAMILY,
      fontSize: 45,
      fontWeight: '400' as const,
      letterSpacing: 0,
      lineHeight: 52,
    },
    displaySmall: {
      fontFamily: FONT_FAMILY_SEMIBOLD,
      fontSize: 36,
      fontWeight: '600' as const,
      letterSpacing: -0.5,
      lineHeight: 44,
    },
    headlineLarge: {
      fontFamily: FONT_FAMILY_SEMIBOLD,
      fontSize: 28,
      fontWeight: '700' as const,
      letterSpacing: -0.5,
      lineHeight: 36,
    },
    headlineMedium: {
      fontFamily: FONT_FAMILY_SEMIBOLD,
      fontSize: 22,
      fontWeight: '600' as const,
      letterSpacing: -0.3,
      lineHeight: 30,
    },
    headlineSmall: {
      fontFamily: FONT_FAMILY_SEMIBOLD,
      fontSize: 18,
      fontWeight: '600' as const,
      letterSpacing: -0.2,
      lineHeight: 26,
    },
    titleLarge: {
      fontFamily: FONT_FAMILY_SEMIBOLD,
      fontSize: 20,
      fontWeight: '600' as const,
      letterSpacing: -0.2,
      lineHeight: 28,
    },
    titleMedium: {
      fontFamily: FONT_FAMILY_SEMIBOLD,
      fontSize: 16,
      fontWeight: '600' as const,
      letterSpacing: 0,
      lineHeight: 24,
    },
    titleSmall: {
      fontFamily: FONT_FAMILY_MEDIUM,
      fontSize: 14,
      fontWeight: '500' as const,
      letterSpacing: 0,
      lineHeight: 20,
    },
    bodyLarge: {
      fontFamily: FONT_FAMILY,
      fontSize: 16,
      fontWeight: '400' as const,
      letterSpacing: 0,
      lineHeight: 24,
    },
    bodyMedium: {
      fontFamily: FONT_FAMILY,
      fontSize: 14,
      fontWeight: '400' as const,
      letterSpacing: 0.1,
      lineHeight: 21, // 1.5x — was 20 (1.43x)
    },
    bodySmall: {
      fontFamily: FONT_FAMILY,
      fontSize: 12,
      fontWeight: '400' as const,
      letterSpacing: 0.2,
      lineHeight: 18, // 1.5x — was 16 (1.33x), fails readability for long copy
    },
    labelLarge: {
      fontFamily: FONT_FAMILY_SEMIBOLD,
      fontSize: 14,
      fontWeight: '600' as const,
      letterSpacing: 0.2,
      lineHeight: 20,
    },
    labelMedium: {
      fontFamily: FONT_FAMILY_MEDIUM,
      fontSize: 12,
      fontWeight: '500' as const,
      letterSpacing: 0.3,
      lineHeight: 18, // 1.5x
    },
    labelSmall: {
      fontFamily: FONT_FAMILY_MEDIUM,
      fontSize: 11,
      fontWeight: '500' as const,
      letterSpacing: 0.3,
      lineHeight: 16,
    },
  };
}

const fontConfig = makeFontConfig();

export const lightTheme: MD3Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    primaryContainer: colors.primaryLight,
    secondary: colors.secondary,
    secondaryContainer: colors.secondaryLight,
    background: colors.light.background,
    surface: colors.light.surface,
    surfaceVariant: colors.light.surfaceVariant,
    onBackground: colors.light.text,
    onSurface: colors.light.text,
    onSurfaceVariant: colors.light.textSecondary,
    outline: colors.light.border,
    outlineVariant: colors.light.divider,
    error: colors.error,
    elevation: {
      ...MD3LightTheme.colors.elevation,
      level0: colors.light.background,
      level1: colors.light.surface,
      level2: colors.light.surfaceVariant,
    },
  },
  fonts: configureFonts({ config: fontConfig }),
};

export const darkTheme: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#818CF8', // Indigo 400 — brighter for dark readability
    primaryContainer: '#312E81', // Indigo 900
    secondary: '#F472B6', // Pink 400
    secondaryContainer: '#831843', // Pink 900
    background: colors.dark.background,
    surface: colors.dark.surface,
    surfaceVariant: colors.dark.surfaceVariant,
    onBackground: colors.dark.text,
    onSurface: colors.dark.text,
    onSurfaceVariant: colors.dark.textSecondary,
    outline: colors.dark.border,
    outlineVariant: colors.dark.divider,
    error: colors.error,
    elevation: {
      ...MD3DarkTheme.colors.elevation,
      level0: colors.dark.background,
      level1: colors.dark.surface,
      level2: colors.dark.surfaceVariant,
    },
  },
  fonts: configureFonts({ config: fontConfig }),
};

// ── Spacing (4dp base, tighter scale) ────────────────────────────────
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  /** Bottom padding for scrollable screens to clear tab bar */
  scrollBottom: 100,
} as const;

// ── Border radius (unified 3-tier scale) ─────────────────────────────
export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

// ── Elevation / shadow presets ───────────────────────────────────────
export const elevation = {
  /** Subtle card shadow */
  sm: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  /** Standard card shadow */
  md: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  /** Raised element (FAB, bottom sheet) */
  lg: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 6,
  },
  /** Overlay / modal */
  xl: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 12,
  },
} as const;

/** Call after setFontFamilies to rebuild themes with custom fonts */
export function getThemes() {
  const config = makeFontConfig();
  return {
    light: { ...lightTheme, fonts: configureFonts({ config }) },
    dark: { ...darkTheme, fonts: configureFonts({ config }) },
  };
}

export { colors, getColorByKey } from './colors';
export { alpha, glass, risk, accentSurface, buttons as buttonTokens } from './tokens';
