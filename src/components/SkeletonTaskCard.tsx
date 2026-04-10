import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  withSequence,
  withDelay,
  interpolate,
} from 'react-native-reanimated';
import { spacing, borderRadius, elevation } from '@/src/theme';

const SHIMMER_DURATION = 1000;

function ShimmerBar({
  width,
  height = 12,
  delay = 0,
}: {
  width: number | string;
  height?: number;
  delay?: number;
}) {
  const theme = useTheme();
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, { duration: SHIMMER_DURATION }),
          withTiming(0, { duration: SHIMMER_DURATION }),
        ),
        -1,
      ),
    );
  }, [shimmer, delay]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(shimmer.value, [0, 1], [0.25, 0.55]),
  }));

  return (
    <Animated.View
      style={[
        {
          width: width as number,
          height,
          borderRadius: height / 2,
          backgroundColor: theme.colors.surfaceVariant,
        },
        animatedStyle,
      ]}
    />
  );
}

/** A single skeleton card that mimics the shape of a TaskCard with priority bar. */
function SkeletonCard({ index = 0 }: { index?: number }) {
  const theme = useTheme();
  const stagger = index * 100;

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.colors.surface, borderColor: theme.colors.outlineVariant },
      ]}
      accessibilityLabel="Loading task"
    >
      {/* Priority bar (left edge) */}
      <View style={styles.priorityBar}>
        <ShimmerBar width={3} height={40} delay={stagger} />
      </View>
      <View style={styles.checkbox}>
        <ShimmerBar width={22} height={22} delay={stagger} />
      </View>
      <View style={styles.content}>
        <ShimmerBar width="85%" height={14} delay={stagger + 50} />
        <View style={{ marginTop: 8, flexDirection: 'row', gap: 8 }}>
          <ShimmerBar width={60} height={10} delay={stagger + 100} />
          <ShimmerBar width={40} height={10} delay={stagger + 150} />
          <ShimmerBar width={48} height={10} delay={stagger + 175} />
        </View>
      </View>
      <View style={styles.avatar}>
        <ShimmerBar width={28} height={28} delay={stagger + 200} />
      </View>
    </View>
  );
}

/** Renders a list of skeleton task cards for loading state. */
export function SkeletonTaskList({ count = 5 }: { count?: number }) {
  return (
    <View
      style={styles.container}
      accessibilityRole="progressbar"
      accessibilityLabel="Loading tasks"
      accessibilityValue={{ text: 'Loading' }}
      accessibilityLiveRegion="polite"
    >
      {Array.from({ length: count }, (_, i) => (
        <SkeletonCard key={i} index={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
    paddingVertical: spacing.md,
    paddingRight: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    ...elevation.sm,
  },
  priorityBar: {
    paddingLeft: spacing.xs,
    justifyContent: 'center',
  },
  checkbox: {
    paddingLeft: spacing.sm,
    paddingRight: spacing.sm,
  },
  content: {
    flex: 1,
    paddingVertical: 4,
  },
  avatar: {
    paddingLeft: spacing.sm,
  },
});
