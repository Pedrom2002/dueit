import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Card, Text, Chip, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { colors, spacing } from '@/src/theme';
import type { InventoryItem } from '@/src/types/inventory';

const CONDITION_COLORS: Record<string, string> = {
  new: colors.success,
  good: colors.secondary,
  fair: colors.warning,
  poor: colors.error,
};

const CATEGORY_ICONS: Record<string, string> = {
  kitchen: '🍳',
  bedroom: '🛏️',
  bathroom: '🚿',
  living_room: '🛋️',
  laundry: '👕',
  garage: '🔧',
  garden: '🌱',
  storage: '📦',
  office: '💻',
  other: '📋',
};

interface InventoryItemCardProps {
  item: InventoryItem;
  onPress: (item: InventoryItem) => void;
}

export function InventoryItemCard({ item, onPress }: InventoryItemCardProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const conditionColor = CONDITION_COLORS[item.condition] ?? colors.secondary;
  const icon = CATEGORY_ICONS[item.category] ?? '📋';

  const isExpiringWarranty =
    item.warrantyExpiry && item.warrantyExpiry <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  const isExpiringSoon =
    item.expiryDate && item.expiryDate <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  return (
    <Pressable
      onPress={() => onPress(item)}
      accessibilityRole="button"
      accessibilityLabel={item.name}
    >
      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
        <Card.Content style={styles.content}>
          <View style={styles.leading}>
            <Text style={styles.icon}>{icon}</Text>
          </View>
          <View style={styles.info}>
            <Text variant="titleSmall" style={{ color: theme.colors.onSurface }} numberOfLines={1}>
              {item.name}
            </Text>
            <View style={styles.metaRow}>
              {item.location && (
                <Text
                  variant="labelSmall"
                  style={{ color: theme.colors.onSurfaceVariant }}
                  numberOfLines={1}
                >
                  📍 {item.location}
                </Text>
              )}
              {item.quantity > 1 && (
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  ×{item.quantity}
                </Text>
              )}
            </View>
            <View style={styles.chipsRow}>
              <Chip
                compact
                textStyle={styles.chipText}
                style={[styles.chip, { backgroundColor: conditionColor + '20' }]}
              >
                {t(`inventory.condition_${item.condition}`)}
              </Chip>
              {isExpiringWarranty && (
                <Chip
                  compact
                  textStyle={styles.chipText}
                  style={[styles.chip, { backgroundColor: colors.warning + '20' }]}
                >
                  ⚠️ {t('inventory.warrantyExpiring')}
                </Chip>
              )}
              {isExpiringSoon && (
                <Chip
                  compact
                  textStyle={styles.chipText}
                  style={[styles.chip, { backgroundColor: colors.error + '20' }]}
                >
                  ⏰ {t('inventory.expiringSoon')}
                </Chip>
              )}
            </View>
          </View>
        </Card.Content>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: spacing.sm, borderRadius: 12 },
  content: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  leading: { width: 40, alignItems: 'center' },
  icon: { fontSize: 24 },
  info: { flex: 1, gap: 2 },
  metaRow: { flexDirection: 'row', gap: spacing.sm },
  chipsRow: { flexDirection: 'row', gap: spacing.xs, marginTop: 2, flexWrap: 'wrap' },
  chip: { height: 24 },
  chipText: { fontSize: 10 },
});
