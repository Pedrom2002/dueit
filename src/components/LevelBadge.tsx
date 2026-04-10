import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import Animated, { FadeIn } from 'react-native-reanimated';
import { colors, spacing } from '@/src/theme';

interface LevelBadgeProps {
  level: number;
  currentXP: number;
  neededXP: number;
  compact?: boolean;
}

export const LevelBadge = React.memo(function LevelBadge({
  level,
  currentXP,
  neededXP,
  compact,
}: LevelBadgeProps) {
  const theme = useTheme();
  const progress = neededXP > 0 ? currentXP / neededXP : 0;

  if (compact) {
    return (
      <Animated.View
        entering={FadeIn.duration(300)}
        style={styles.compactContainer}
        accessibilityRole="text"
        accessibilityLabel={`Level ${level}`}
      >
        <View style={[styles.compactBadge, { backgroundColor: colors.gold + '20' }]}>
          <Text variant="labelSmall" style={{ color: colors.gold, fontWeight: '700' }}>
            Lv.{level}
          </Text>
        </View>
      </Animated.View>
    );
  }

  return (
    <Animated.View
      entering={FadeIn.duration(300)}
      style={styles.container}
      accessibilityRole="progressbar"
      accessibilityLabel={`Level ${level}, ${currentXP} of ${neededXP} XP`}
      accessibilityValue={{ min: 0, max: neededXP, now: currentXP }}
    >
      <View style={styles.levelRow}>
        <View style={[styles.badge, { backgroundColor: colors.gold + '20' }]}>
          <Text variant="titleMedium" style={{ color: colors.gold, fontWeight: '700' }}>
            {level}
          </Text>
        </View>
        <View style={styles.progressContainer}>
          <View style={[styles.progressTrack, { backgroundColor: theme.colors.surfaceVariant }]}>
            <View
              style={[
                styles.progressFill,
                { width: `${Math.min(progress * 100, 100)}%`, backgroundColor: colors.gold },
              ]}
            />
          </View>
          <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {currentXP}/{neededXP} XP
          </Text>
        </View>
      </View>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  container: {},
  compactContainer: {},
  compactBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  progressContainer: {
    flex: 1,
    gap: 2,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
});
