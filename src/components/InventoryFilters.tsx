import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Chip, Text, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { colors, spacing } from '@/src/theme';
import type { InventoryCategory, ItemCondition } from '@/src/types/inventory';

const CATEGORIES: InventoryCategory[] = [
  'kitchen',
  'bedroom',
  'bathroom',
  'living_room',
  'laundry',
  'garage',
  'garden',
  'storage',
  'office',
  'other',
];

const CONDITIONS: ItemCondition[] = ['new', 'good', 'fair', 'poor'];

interface InventoryFiltersProps {
  selectedCategory: InventoryCategory | null;
  selectedCondition: ItemCondition | null;
  onCategoryChange: (cat: InventoryCategory | null) => void;
  onConditionChange: (cond: ItemCondition | null) => void;
}

export function InventoryFilters({
  selectedCategory,
  selectedCondition,
  onCategoryChange,
  onConditionChange,
}: InventoryFiltersProps) {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        <Chip
          selected={selectedCategory === null}
          onPress={() => onCategoryChange(null)}
          compact
          style={[styles.chip, selectedCategory === null && { backgroundColor: colors.primary }]}
          textStyle={selectedCategory === null ? { color: '#fff' } : undefined}
          showSelectedCheck={false}
        >
          {t('common.all')}
        </Chip>
        {CATEGORIES.map((cat) => (
          <Chip
            key={cat}
            selected={selectedCategory === cat}
            onPress={() => onCategoryChange(selectedCategory === cat ? null : cat)}
            compact
            style={[styles.chip, selectedCategory === cat && { backgroundColor: colors.primary }]}
            textStyle={selectedCategory === cat ? { color: '#fff' } : undefined}
            showSelectedCheck={false}
          >
            {t(`inventory.cat_${cat}`)}
          </Chip>
        ))}
      </ScrollView>
      <Text variant="labelSmall" style={[styles.label, { color: theme.colors.onSurfaceVariant }]}>
        {t('inventory.conditionLabel')}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
      >
        {CONDITIONS.map((cond) => (
          <Chip
            key={cond}
            selected={selectedCondition === cond}
            onPress={() => onConditionChange(selectedCondition === cond ? null : cond)}
            compact
            style={[
              styles.chip,
              selectedCondition === cond && { backgroundColor: colors.secondary },
            ]}
            textStyle={selectedCondition === cond ? { color: '#fff' } : undefined}
            showSelectedCheck={false}
          >
            {t(`inventory.condition_${cond}`)}
          </Chip>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 4, paddingVertical: spacing.xs },
  label: { paddingHorizontal: spacing.lg, marginBottom: -2 },
  row: { paddingHorizontal: spacing.lg, gap: spacing.xs },
  chip: { marginRight: 2, height: 32, borderRadius: 16 },
});
