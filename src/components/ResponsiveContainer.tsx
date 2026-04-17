import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useResponsive, getMaxContentWidth } from '@/src/utils/responsive';

/**
 * Centers children and caps their width on tablet / wide viewports so the
 * app doesn't look like a stretched phone on iPad or desktop web. No-op on
 * phones — just renders children directly.
 *
 * Usage:
 *   <ResponsiveContainer style={{ flex: 1 }}>
 *     <ScrollView>...</ScrollView>
 *   </ResponsiveContainer>
 */
export function ResponsiveContainer({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const info = useResponsive();
  const maxWidth = getMaxContentWidth(info);

  if (!maxWidth) {
    return <View style={style}>{children}</View>;
  }

  return (
    <View style={[style, styles.center]}>
      <View style={[styles.inner, { maxWidth, width: '100%' }]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
  },
  inner: {
    flex: 1,
  },
});
