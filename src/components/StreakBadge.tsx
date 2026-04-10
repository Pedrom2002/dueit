import React from 'react';
import { StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import { colors } from '@/src/theme';

interface StreakBadgeProps {
  streak: number;
  size?: 'small' | 'medium' | 'large';
}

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

const SIZES = {
  small: { container: 28, font: 11, emoji: 12 },
  medium: { container: 36, font: 13, emoji: 16 },
  large: { container: 48, font: 16, emoji: 20 },
};

export function StreakBadge({ streak, size = 'medium' }: StreakBadgeProps) {
  if (streak < 1) return null;

  const s = SIZES[size];
  const color = getStreakColor(streak);
  const emoji = getStreakEmoji(streak);

  return (
    <Animated.View
      entering={ZoomIn.duration(400).springify()}
      style={[
        styles.container,
        {
          backgroundColor: color + '18',
          minWidth: s.container,
          height: s.container,
          borderRadius: s.container / 2,
        },
      ]}
      accessibilityRole="text"
      accessibilityLabel={`${streak} day streak`}
    >
      <Animated.Text entering={FadeIn.delay(200)} style={{ fontSize: s.emoji }}>
        {emoji}
      </Animated.Text>
      <Text style={[styles.text, { fontSize: s.font, color }]}>{streak}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    gap: 3,
  },
  text: {
    fontWeight: '700',
  },
});
