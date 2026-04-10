import React, { useEffect } from 'react';
import { Dimensions } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  Easing,
} from 'react-native-reanimated';
import { useRouter, type Href } from 'expo-router';
import { useIsFocused } from '@react-navigation/native';

const TAB_ROUTES = ['/(tabs)', '/(tabs)/tasks', '/(tabs)/more', '/(tabs)/account'] as const;

const SCREEN_WIDTH = Dimensions.get('window').width;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.2;
const VELOCITY_THRESHOLD = 400;
const DRAG_RESISTANCE = 0.45;

let pendingEntrance: 'left' | 'right' | null = null;

interface SwipeableTabViewProps {
  tabIndex: number;
  children: React.ReactNode;
}

const SPRING_CONFIG = {
  damping: 22,
  stiffness: 250,
  mass: 0.8,
};

export function SwipeableTabView({ tabIndex, children }: SwipeableTabViewProps) {
  const router = useRouter();
  const isFocused = useIsFocused();
  const translateX = useSharedValue(0);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  // Reset/animate when screen gains focus (tabs stay mounted, so values persist)
  useEffect(() => {
    if (!isFocused) return;

    if (pendingEntrance) {
      const fromRight = pendingEntrance === 'left';
      const startOffset = fromRight ? SCREEN_WIDTH * 0.12 : -SCREEN_WIDTH * 0.12;

      translateX.value = withTiming(startOffset, { duration: 0 });
      scale.value = withTiming(0.97, { duration: 0 });
      opacity.value = withTiming(0.5, { duration: 0 });

      pendingEntrance = null;

      translateX.value = withSpring(0, SPRING_CONFIG);
      scale.value = withSpring(1, SPRING_CONFIG);
      opacity.value = withTiming(1, { duration: 180, easing: Easing.out(Easing.cubic) });
    } else {
      // Tab bar tap or back — reset immediately
      translateX.value = withTiming(0, { duration: 0 });
      scale.value = withTiming(1, { duration: 0 });
      opacity.value = withTiming(1, { duration: 0 });
    }
  }, [isFocused, translateX, scale, opacity]);

  const navigateTo = (index: number) => {
    router.navigate(TAB_ROUTES[index] as Href);
  };

  const swipeGesture = Gesture.Pan()
    .activeOffsetX([-20, 20])
    .failOffsetY([-15, 15])
    .onUpdate((event) => {
      const canGoLeft = tabIndex < TAB_ROUTES.length - 1;
      const canGoRight = tabIndex > 0;

      let tx = event.translationX;

      if ((tx < 0 && !canGoLeft) || (tx > 0 && !canGoRight)) {
        tx = tx * 0.15;
      } else {
        tx = tx * DRAG_RESISTANCE;
      }

      translateX.value = tx;

      const progress = Math.min(Math.abs(tx) / (SCREEN_WIDTH * 0.3), 1);
      scale.value = 1 - progress * 0.03;
      opacity.value = 1 - progress * 0.2;
    })
    .onEnd((event) => {
      const shouldSwipe =
        Math.abs(event.translationX) > SWIPE_THRESHOLD ||
        Math.abs(event.velocityX) > VELOCITY_THRESHOLD;

      const canGoLeft = tabIndex < TAB_ROUTES.length - 1;
      const canGoRight = tabIndex > 0;

      if (shouldSwipe && event.translationX < 0 && canGoLeft) {
        pendingEntrance = 'left';
        translateX.value = withTiming(-SCREEN_WIDTH * 0.12, {
          duration: 130,
          easing: Easing.out(Easing.cubic),
        });
        scale.value = withTiming(0.97, { duration: 130 });
        opacity.value = withTiming(0.5, { duration: 130 });
        runOnJS(navigateTo)(tabIndex + 1);
      } else if (shouldSwipe && event.translationX > 0 && canGoRight) {
        pendingEntrance = 'right';
        translateX.value = withTiming(SCREEN_WIDTH * 0.12, {
          duration: 130,
          easing: Easing.out(Easing.cubic),
        });
        scale.value = withTiming(0.97, { duration: 130 });
        opacity.value = withTiming(0.5, { duration: 130 });
        runOnJS(navigateTo)(tabIndex - 1);
      } else {
        translateX.value = withSpring(0, SPRING_CONFIG);
        scale.value = withSpring(1, SPRING_CONFIG);
        opacity.value = withSpring(1, { damping: 20, stiffness: 200 });
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    flex: 1,
    transform: [{ translateX: translateX.value }, { scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <GestureDetector gesture={swipeGesture}>
      <Animated.View style={animatedStyle}>{children}</Animated.View>
    </GestureDetector>
  );
}
