import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import { hapticSuccess } from '@/src/utils/haptics';
import { colors, borderRadius, elevation } from '@/src/theme';
import { useReducedMotion } from '@/src/hooks/useReducedMotion';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface CelebrationOverlayProps {
  visible: boolean;
  type: 'streak' | 'badge' | 'completion';
  title: string;
  subtitle?: string;
  emoji?: string;
  onDismiss: () => void;
  duration?: number;
}

const CONFETTI_COLORS = [
  colors.primary,
  colors.secondary,
  '#FBBF24',
  '#F97316',
  '#A855F7',
  '#22C55E',
  '#3B82F6',
  '#EC4899',
];
const CONFETTI_COUNT = 24;

function ConfettiPiece({ index }: { index: number }) {
  const translateY = useSharedValue(-20);
  const translateX = useSharedValue(0);
  const rotation = useSharedValue(0);
  const opacity = useSharedValue(1);

  const startX = Math.random() * SCREEN_WIDTH;
  const color = CONFETTI_COLORS[index % CONFETTI_COLORS.length];
  const delay = Math.random() * 500;
  const size = 6 + Math.random() * 6;

  useEffect(() => {
    const xOffset = (Math.random() - 0.5) * 200;
    translateY.value = withDelay(delay, withTiming(SCREEN_HEIGHT * 0.6, { duration: 2000 }));
    translateX.value = withDelay(delay, withTiming(xOffset, { duration: 2000 }));
    rotation.value = withDelay(
      delay,
      withTiming(360 * (Math.random() > 0.5 ? 1 : -1), { duration: 2000 }),
    );
    opacity.value = withDelay(delay + 1500, withTiming(0, { duration: 500 }));
  }, [delay, translateX, translateY, rotation, opacity]);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { translateX: translateX.value },
      { rotate: `${rotation.value}deg` },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: startX,
          top: 0,
          width: size,
          height: size * 1.5,
          backgroundColor: color,
          borderRadius: 2,
        },
        style,
      ]}
    />
  );
}

export function CelebrationOverlay({
  visible,
  type: _type,
  title,
  subtitle,
  emoji = '🎉',
  onDismiss,
  duration = 3000,
}: CelebrationOverlayProps) {
  const theme = useTheme();
  const scale = useSharedValue(0.5);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (visible) {
      hapticSuccess();
      if (reduceMotion) {
        scale.value = 1;
      } else {
        scale.value = withSequence(
          withTiming(1.15, { duration: 250 }),
          withTiming(1, { duration: 200 }),
        );
      }

      const timer = setTimeout(() => {
        onDismiss();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [visible, duration, onDismiss, reduceMotion, scale]);

  const titleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  if (!visible) return null;

  return (
    <Animated.View
      entering={reduceMotion ? undefined : FadeIn.duration(200)}
      exiting={reduceMotion ? undefined : FadeOut.duration(300)}
      style={styles.overlay}
      pointerEvents="box-none"
      accessibilityRole="alert"
      accessibilityLabel={`${title}${subtitle ? `. ${subtitle}` : ''}`}
    >
      {!reduceMotion &&
        Array.from({ length: CONFETTI_COUNT }, (_, i) => <ConfettiPiece key={i} index={i} />)}

      <View style={[styles.content, { backgroundColor: theme.colors.surface }]}>
        <View style={styles.glow} />
        <Animated.Text style={[styles.emoji, titleStyle]}>{emoji}</Animated.Text>
        <Animated.View style={titleStyle}>
          <Text variant="headlineSmall" style={[styles.title, { color: theme.colors.onSurface }]}>
            {title}
          </Text>
          {subtitle && (
            <Text
              variant="bodyMedium"
              style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}
            >
              {subtitle}
            </Text>
          )}
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  content: {
    alignItems: 'center',
    borderRadius: borderRadius.xl,
    paddingHorizontal: 36,
    paddingVertical: 28,
    overflow: 'hidden',
    ...elevation.xl,
  },
  glow: {
    position: 'absolute',
    top: -40,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.primary,
    opacity: 0.15,
  },
  emoji: {
    fontSize: 52,
    marginBottom: 16,
  },
  title: {
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  subtitle: {
    textAlign: 'center',
    marginTop: 6,
  },
});
