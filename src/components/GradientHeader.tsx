import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, borderRadius } from '@/src/theme';

interface GradientHeaderProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'gold';
}

/**
 * Decorative header background using layered semi-transparent Views
 * to simulate a gradient effect without requiring expo-linear-gradient.
 */
export function GradientHeader({ children, variant = 'primary' }: GradientHeaderProps) {
  const insets = useSafeAreaInsets();
  const baseColor =
    variant === 'secondary' ? colors.secondary : variant === 'gold' ? colors.gold : colors.primary;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={[StyleSheet.absoluteFill, { backgroundColor: baseColor, opacity: 0.06 }]} />
      <View style={[styles.gradientLayer, { backgroundColor: baseColor, opacity: 0.04 }]} />
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    overflow: 'hidden',
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
  },
  gradientLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '60%',
  },
  content: {
    position: 'relative',
  },
});
