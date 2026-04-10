import React, { useState, useMemo, useCallback } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Searchbar, FAB, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { useInventory } from '@/src/hooks/useInventory';
import { InventoryItemCard } from '@/src/components/InventoryItemCard';
import { InventoryFilters } from '@/src/components/InventoryFilters';
import { EmptyState } from '@/src/components/EmptyState';
import { colors, spacing } from '@/src/theme';
import { SkeletonTaskList } from '@/src/components/SkeletonTaskCard';
import type { InventoryItem, InventoryCategory, ItemCondition } from '@/src/types/inventory';

export default function InventoryScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const { items, isLoading } = useInventory();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<InventoryCategory | null>(null);
  const [selectedCondition, setSelectedCondition] = useState<ItemCondition | null>(null);

  const normalize = useCallback(
    (s: string) =>
      s
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase(),
    [],
  );

  const filtered = useMemo(() => {
    let result = items;
    if (selectedCategory) result = result.filter((i) => i.category === selectedCategory);
    if (selectedCondition) result = result.filter((i) => i.condition === selectedCondition);
    if (search.trim()) {
      const q = normalize(search);
      result = result.filter(
        (i) =>
          normalize(i.name).includes(q) ||
          i.tags?.some((tag) => normalize(tag).includes(q)) ||
          (i.location && normalize(i.location).includes(q)),
      );
    }
    return result;
  }, [items, selectedCategory, selectedCondition, search, normalize]);

  const renderItem = useCallback(
    ({ item }: { item: InventoryItem }) => (
      <InventoryItemCard
        item={item}
        onPress={() => router.push(`/more/inventory-item?id=${item.id}` as never)}
      />
    ),
    [router],
  );

  if (isLoading) {
    return (
      <View style={[styles.screen, { backgroundColor: theme.colors.background }]}>
        <SkeletonTaskList count={4} />
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      <Searchbar
        placeholder={t('inventory.search')}
        value={search}
        onChangeText={setSearch}
        style={styles.searchBar}
        inputStyle={styles.searchInput}
      />

      <InventoryFilters
        selectedCategory={selectedCategory}
        selectedCondition={selectedCondition}
        onCategoryChange={setSelectedCategory}
        onConditionChange={setSelectedCondition}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            icon="package-variant"
            title={t('inventory.emptyTitle')}
            subtitle={t('inventory.emptySubtitle')}
          />
        }
      />

      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: colors.primary }]}
        color="#fff"
        onPress={() => router.push('/more/inventory-item' as never)}
        accessibilityLabel={t('inventory.addItem')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  center: { justifyContent: 'center', alignItems: 'center' },
  searchBar: { marginHorizontal: spacing.lg, marginTop: spacing.sm, height: 40, borderRadius: 20 },
  searchInput: { fontSize: 14, minHeight: 40 },
  list: { padding: spacing.lg, paddingBottom: 100 },
  fab: { position: 'absolute', right: spacing.lg, bottom: spacing.xl, borderRadius: 16 },
});
