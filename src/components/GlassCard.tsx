import React from 'react';
import { View, StyleSheet, type ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { spacing, borderRadius, elevation, glass } from '@/src/theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

/**
 * Premium card with frosted glass appearance.
 * Uses semi-transparent backgrounds + subtle border + soft shadow.
 * All surface values are theme tokens (src/theme/tokens.ts).
 */
export function GlassCard({ children, style }: GlassCardProps) {
  const theme = useTheme();
  const t = theme.dark ? glass.dark : glass.light;

  return (
    <View style={[styles.card, { backgroundColor: t.background, borderColor: t.border }, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    padding: spacing.lg,
    ...elevation.md,
  },
});
