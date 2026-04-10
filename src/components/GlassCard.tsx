import React from 'react';
import { View, StyleSheet, type ViewStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { spacing, borderRadius, elevation } from '@/src/theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

/**
 * Premium card with frosted glass appearance.
 * Uses semi-transparent backgrounds + subtle border + soft shadow.
 */
export function GlassCard({ children, style }: GlassCardProps) {
  const theme = useTheme();
  const isDark = theme.dark;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: isDark ? 'rgba(30, 41, 59, 0.85)' : 'rgba(255, 255, 255, 0.88)',
          borderColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(99, 102, 241, 0.08)',
        },
        style,
      ]}
    >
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
