import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNetworkStore } from '@/src/hooks/useNetworkState';
import { getQueue } from '@/src/utils/offlineMutationQueue';
import { spacing } from '@/src/theme';
import { colors } from '@/src/theme/colors';

export function OfflineBanner() {
  const isConnected = useNetworkStore((s) => s.isConnected);
  const { t } = useTranslation();
  const theme = useTheme();

  if (isConnected) return null;

  const queueSize = getQueue().length;

  return (
    <Animated.View
      entering={FadeInUp.duration(300)}
      exiting={FadeOutUp.duration(300)}
      style={[styles.banner, { backgroundColor: theme.colors.surfaceVariant }]}
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
    >
      <View style={styles.content}>
        <MaterialCommunityIcons
          name="cloud-off-outline"
          size={16}
          color={theme.colors.onSurfaceVariant}
          style={styles.icon}
        />
        <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
          {t('common.offline')}
          {queueSize > 0 && (
            <Text variant="labelMedium" style={{ color: colors.amber }}>
              {' · '}
              {t('common.pendingChanges', { count: queueSize })}
            </Text>
          )}
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: spacing.xs,
  },
});
