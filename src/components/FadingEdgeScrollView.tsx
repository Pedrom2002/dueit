import React, { useCallback } from 'react';
import {
  View,
  StyleSheet,
  type NativeSyntheticEvent,
  type NativeScrollEvent,
  type ViewStyle,
  type StyleProp,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useTheme } from 'react-native-paper';

const FADE_WIDTH = 20;
const SLICES = 5;

interface FadingEdgeScrollViewProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/**
 * Wrapper that renders fade overlays on the edges of a horizontal ScrollView/FlatList
 * to signal that more content exists off-screen.
 * Uses layered semi-transparent slices to simulate a gradient fade.
 */
export function FadingEdgeScrollView({ children, style }: FadingEdgeScrollViewProps) {
  const theme = useTheme();
  const showLeft = useSharedValue(0);
  const showRight = useSharedValue(1);

  const handleScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
      const scrollX = contentOffset.x;
      const maxScroll = contentSize.width - layoutMeasurement.width;

      showLeft.value = withTiming(scrollX > 8 ? 1 : 0, { duration: 150 });
      showRight.value = withTiming(maxScroll > 8 && scrollX < maxScroll - 8 ? 1 : 0, {
        duration: 150,
      });
    },
    [showLeft, showRight],
  );

  const leftStyle = useAnimatedStyle(() => ({
    opacity: showLeft.value,
  }));

  const rightStyle = useAnimatedStyle(() => ({
    opacity: showRight.value,
  }));

  const bgColor = theme.colors.background;
  const sliceWidth = FADE_WIDTH / SLICES;

  const renderSlices = (direction: 'left' | 'right') =>
    Array.from({ length: SLICES }, (_, i) => {
      // Opacity goes from full (edge) to transparent (inside)
      const alpha = direction === 'left' ? 1 - i / SLICES : (i + 1) / SLICES;
      return (
        <View
          key={i}
          style={{
            width: sliceWidth,
            height: '100%',
            backgroundColor: bgColor,
            opacity: direction === 'left' ? alpha : 1 - alpha,
          }}
        />
      );
    });

  return (
    <View style={[styles.wrapper, style]}>
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;
        return React.cloneElement(
          child as React.ReactElement<{
            onScroll?: typeof handleScroll;
            scrollEventThrottle?: number;
          }>,
          {
            onScroll: handleScroll,
            scrollEventThrottle: 16,
          },
        );
      })}
      <Animated.View pointerEvents="none" style={[styles.fadeLeft, leftStyle]}>
        {renderSlices('left')}
      </Animated.View>
      <Animated.View pointerEvents="none" style={[styles.fadeRight, rightStyle]}>
        {renderSlices('right')}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
  },
  fadeLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: FADE_WIDTH,
    flexDirection: 'row',
  },
  fadeRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: FADE_WIDTH,
    flexDirection: 'row',
  },
});
