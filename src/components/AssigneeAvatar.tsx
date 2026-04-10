import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { colors } from '@/src/theme';

interface AssigneeAvatarProps {
  name?: string;
  isPartnerA?: boolean;
  size?: number;
  showName?: boolean;
  showRing?: boolean;
}

export function AssigneeAvatar({
  name,
  isPartnerA = true,
  size = 28,
  showName = false,
  showRing = false,
}: AssigneeAvatarProps) {
  const theme = useTheme();
  const bgColor = name ? (isPartnerA ? colors.partnerA : colors.partnerB) : colors.unassigned;
  const initial = name ? name.charAt(0).toUpperCase() : '?';

  const ringSize = size + 6;

  return (
    <View style={styles.container} accessibilityLabel={name} accessibilityRole="image">
      {showRing && name ? (
        <View
          style={[
            styles.ring,
            { width: ringSize, height: ringSize, borderRadius: ringSize / 2, borderColor: bgColor },
          ]}
        >
          <View
            style={[
              styles.avatar,
              { width: size, height: size, borderRadius: size / 2, backgroundColor: bgColor },
            ]}
          >
            <Text style={[styles.initial, { fontSize: size * 0.4, color: '#FFFFFF' }]}>
              {initial}
            </Text>
          </View>
        </View>
      ) : (
        <View
          style={[
            styles.avatar,
            { width: size, height: size, borderRadius: size / 2, backgroundColor: bgColor },
          ]}
        >
          <Text style={[styles.initial, { fontSize: size * 0.4, color: '#FFFFFF' }]}>
            {initial}
          </Text>
        </View>
      )}
      {showName && name && (
        <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginLeft: 6 }}>
          {name}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ring: {
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  initial: {
    fontWeight: '700',
  },
});
