import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import { colors } from '@/src/theme';

interface TaskCompletionAnimationProps {
  trigger: boolean;
  onComplete?: () => void;
  children: React.ReactNode;
}

/**
 * Wraps a TaskCard and plays a completion animation sequence:
 * 1. Scale pulse (0-200ms)
 * 2. Checkmark fill color (200-400ms)
 * 3. Opacity fade (400-900ms)
 * 4. Height collapse (900-1200ms)
 */
export function TaskCompletionAnimation({
  trigger,
  onComplete,
  children,
}: TaskCompletionAnimationProps) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);
  const translateX = useSharedValue(0);
  const checkScale = useSharedValue(0);

  useEffect(() => {
    if (!trigger) {
      // Reset
      scale.value = 1;
      opacity.value = 1;
      translateX.value = 0;
      checkScale.value = 0;
      return;
    }

    // Step 1: Bounce scale
    scale.value = withSequence(
      withTiming(1.03, { duration: 100, easing: Easing.out(Easing.cubic) }),
      withSpring(1, { damping: 15, stiffness: 200 }),
    );

    // Step 2: Checkmark pop
    checkScale.value = withDelay(150, withSpring(1, { damping: 12, stiffness: 300 }));

    // Step 3: Fade and slide
    opacity.value = withDelay(600, withTiming(0.4, { duration: 300 }));
    translateX.value = withDelay(600, withTiming(20, { duration: 300 }));

    // Step 4: Notify parent
    const timer = setTimeout(() => onComplete?.(), 1000);
    return () => clearTimeout(timer);
  }, [trigger, scale, opacity, translateX, checkScale, onComplete]);

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { translateX: translateX.value }],
    opacity: opacity.value,
  }));

  const checkOverlayStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
    opacity: checkScale.value,
  }));

  return (
    <Animated.View style={containerStyle}>
      {children}
      {trigger && (
        <Animated.View style={[styles.checkOverlay, checkOverlayStyle]}>
          <View style={styles.checkCircle}>
            <Animated.Text style={styles.checkmark}>✓</Animated.Text>
          </View>
        </Animated.View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  checkOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    pointerEvents: 'none',
  },
  checkCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.success,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
