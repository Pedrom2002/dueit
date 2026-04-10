import React from 'react';
import { StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  FadeIn,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { useNetworkStore } from '@/src/hooks/useNetworkState';
import { getQueue } from '@/src/utils/offlineMutationQueue';
import { colors } from '@/src/theme';

type SyncStatus = 'synced' | 'syncing' | 'offline';

function useSyncStatus(): SyncStatus {
  const isConnected = useNetworkStore((s) => s.isConnected);
  if (!isConnected) return 'offline';
  const pendingCount = getQueue().length;
  if (pendingCount > 0) return 'syncing';
  return 'synced';
}

const STATUS_CONFIG: Record<SyncStatus, { color: string; labelKey: string; icon: string }> = {
  synced: { color: colors.success, labelKey: 'sync.synced', icon: '●' },
  syncing: { color: colors.warning, labelKey: 'sync.syncing', icon: '●' },
  offline: { color: colors.error, labelKey: 'sync.offline', icon: '●' },
};

interface SyncStatusIndicatorProps {
  showLabel?: boolean;
  size?: number;
}

export function SyncStatusIndicator({ showLabel = false, size = 8 }: SyncStatusIndicatorProps) {
  const status = useSyncStatus();
  const { t } = useTranslation();
  const config = STATUS_CONFIG[status];

  const pulseOpacity = useSharedValue(1);

  React.useEffect(() => {
    if (status === 'syncing') {
      pulseOpacity.value = withRepeat(withTiming(0.3, { duration: 800 }), -1, true);
    } else {
      pulseOpacity.value = 1;
    }
  }, [status, pulseOpacity]);

  const dotStyle = useAnimatedStyle(() => ({
    opacity: pulseOpacity.value,
  }));

  // Don't show when synced (clean state)
  if (status === 'synced' && !showLabel) return null;

  return (
    <Animated.View entering={FadeIn.duration(200)} style={styles.container}>
      <Animated.View
        style={[
          styles.dot,
          { width: size, height: size, borderRadius: size / 2, backgroundColor: config.color },
          dotStyle,
        ]}
      />
      {showLabel && (
        <Text variant="labelSmall" style={{ color: config.color, marginLeft: 4 }}>
          {t(config.labelKey)}
        </Text>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {},
});
