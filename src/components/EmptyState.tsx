import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { colors, spacing, borderRadius } from '@/src/theme';
import { useReducedMotion } from '@/src/hooks/useReducedMotion';

interface EmptyStateProps {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  title: string;
  subtitle: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState = React.memo(function EmptyState({
  icon,
  title,
  subtitle,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const theme = useTheme();
  const reduceMotion = useReducedMotion();

  const entering = reduceMotion ? undefined : FadeIn.duration(400);
  const enterDown = (delay: number) =>
    reduceMotion ? undefined : FadeInDown.delay(delay).duration(400);

  return (
    <Animated.View
      entering={entering}
      style={styles.container}
      accessibilityRole="alert"
      accessibilityLabel={`${title}. ${subtitle}`}
    >
      <Animated.View entering={enterDown(100)} style={styles.iconWrapper}>
        <View style={[styles.iconRing, { borderColor: colors.primary + '18' }]}>
          <View style={[styles.iconCircle, { backgroundColor: colors.primaryLight }]}>
            <MaterialCommunityIcons name={icon} size={40} color={colors.primary} />
          </View>
        </View>
      </Animated.View>
      <Animated.View entering={enterDown(200)}>
        <Text variant="headlineSmall" style={[styles.title, { color: theme.colors.onSurface }]}>
          {title}
        </Text>
      </Animated.View>
      <Animated.View entering={enterDown(300)}>
        <Text
          variant="bodyMedium"
          style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}
        >
          {subtitle}
        </Text>
      </Animated.View>
      {actionLabel && onAction && (
        <Animated.View entering={enterDown(400)}>
          <Button
            mode="contained"
            onPress={onAction}
            style={styles.button}
            labelStyle={styles.buttonLabel}
          >
            {actionLabel}
          </Button>
        </Animated.View>
      )}
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xxxl,
    paddingBottom: spacing.scrollBottom,
  },
  iconWrapper: {
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  iconRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing.sm,
    fontWeight: '600',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: spacing.xxl,
    lineHeight: 22,
  },
  button: {
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.lg,
  },
  buttonLabel: {
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
