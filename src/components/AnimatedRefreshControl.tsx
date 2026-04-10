import React, { useEffect } from 'react';
import { RefreshControl, type RefreshControlProps } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withTiming,
  interpolateColor,
} from 'react-native-reanimated';
import { colors } from '@/src/theme';

const AnimatedRefreshControl = Animated.createAnimatedComponent(RefreshControl);

interface DueitRefreshControlProps extends Omit<RefreshControlProps, 'tintColor' | 'colors'> {
  refreshing: boolean;
}

/**
 * Custom RefreshControl with animated color cycling through the Dueit palette.
 * Cycles between primary → secondary → primary while refreshing.
 */
export function DueitRefreshControl({ refreshing, ...props }: DueitRefreshControlProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    if (refreshing) {
      progress.value = 0;
      progress.value = withRepeat(withTiming(1, { duration: 1200 }), -1, true);
    } else {
      progress.value = withTiming(0, { duration: 300 });
    }
  }, [refreshing, progress]);

  const animatedProps = useAnimatedProps(() => ({
    tintColor: interpolateColor(
      progress.value,
      [0, 0.5, 1],
      [colors.primary, colors.secondary, colors.primary],
    ),
  }));

  return (
    <AnimatedRefreshControl
      refreshing={refreshing}
      tintColor={colors.primary}
      colors={[colors.primary, colors.secondary, colors.primaryDark]}
      progressBackgroundColor="#FFFFFF"
      animatedProps={animatedProps}
      {...props}
    />
  );
}
