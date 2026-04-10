import React, { useState, useCallback, useMemo, useRef } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
  TextInput as RNTextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Text, useTheme, TextInput, IconButton, Chip, Checkbox, Divider } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useShopping } from '@/src/hooks/useShopping';
import { useAuthStore, selectUser } from '@/src/stores/authStore';
import { spacing, colors } from '@/src/theme';
import type { ShoppingCategory, ShoppingItem } from '@/src/types';

const CATEGORIES: ShoppingCategory[] = [
  'produce',
  'dairy',
  'meat',
  'bakery',
  'frozen',
  'pantry',
  'beverages',
  'household',
  'personal',
  'other',
];

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];
const CATEGORY_ICONS: Record<ShoppingCategory, IconName> = {
  produce: 'fruit-grapes',
  dairy: 'cheese',
  meat: 'food-steak',
  bakery: 'bread-slice',
  frozen: 'snowflake',
  pantry: 'archive',
  beverages: 'cup',
  household: 'home-outline',
  personal: 'account-outline',
  other: 'dots-horizontal',
};

const CATEGORY_COLORS = colors.shoppingCategories;

type ListItem =
  | ShoppingItem
  | { type: 'header'; category: ShoppingCategory; count: number }
  | { type: 'checkedHeader'; count: number };

export default function ShoppingScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const user = useAuthStore(selectUser);
  const { items, addItem, toggleCheck, removeItem, clearCompleted } = useShopping();
  const inputRef = useRef<RNTextInput>(null);

  const [newItemName, setNewItemName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ShoppingCategory>('other');

  const { listData, checkedCount } = useMemo(() => {
    const unchecked = items.filter((i) => !i.checked);
    const checked = items.filter((i) => i.checked);

    const result: ListItem[] = [];
    for (const cat of CATEGORIES) {
      const catItems = unchecked.filter((i) => i.category === cat);
      if (catItems.length > 0) {
        result.push({ type: 'header', category: cat, count: catItems.length });
        result.push(...catItems);
      }
    }
    if (checked.length > 0) {
      result.push({ type: 'checkedHeader', count: checked.length });
      result.push(...checked);
    }
    return { listData: result, checkedCount: checked.length, uncheckedCount: unchecked.length };
  }, [items]);

  const handleAddItem = useCallback(() => {
    const name = newItemName.trim();
    if (!name || !user) return;
    addItem.mutate({
      coupleId: user.coupleId ?? '',
      name,
      category: selectedCategory,
      checked: false,
      addedBy: user.id,
    });
    setNewItemName('');
    inputRef.current?.focus();
  }, [newItemName, selectedCategory, user, addItem]);

  const handleClearCompleted = useCallback(() => {
    Alert.alert(t('shopping.clearCompleted'), t('shopping.clearConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('common.confirm'), style: 'destructive', onPress: () => clearCompleted.mutate() },
    ]);
  }, [t, clearCompleted]);

  const getItemKey = (item: ListItem) => {
    if ('type' in item) {
      if (item.type === 'header') return `header-${item.category}`;
      return 'checked-header';
    }
    return item.id;
  };

  const renderItem = useCallback(
    ({ item }: { item: ListItem }) => {
      // Category header
      if ('type' in item && item.type === 'header') {
        const catColor = CATEGORY_COLORS[item.category];
        return (
          <View style={styles.sectionHeader}>
            <View style={[styles.headerIconBox, { backgroundColor: catColor + '18' }]}>
              <MaterialCommunityIcons
                name={CATEGORY_ICONS[item.category]}
                size={16}
                color={catColor}
              />
            </View>
            <Text variant="titleSmall" style={{ color: theme.colors.onSurface, flex: 1 }}>
              {t(`shopping.${item.category}`)}
            </Text>
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {item.count}
            </Text>
          </View>
        );
      }

      // Checked header
      if ('type' in item && item.type === 'checkedHeader') {
        return (
          <View style={styles.checkedHeaderRow}>
            <Divider style={{ flex: 1, marginRight: spacing.md }} />
            <MaterialCommunityIcons
              name="check-circle-outline"
              size={16}
              color={theme.colors.onSurfaceVariant}
            />
            <Text
              variant="labelMedium"
              style={{ color: theme.colors.onSurfaceVariant, marginLeft: spacing.xs }}
            >
              {t('shopping.checkedCount', { count: item.count })}
            </Text>
            <IconButton
              icon="delete-sweep-outline"
              size={18}
              onPress={handleClearCompleted}
              iconColor={colors.error}
              style={{ margin: 0 }}
            />
          </View>
        );
      }

      // Shopping item
      const shoppingItem = item as ShoppingItem;
      const isChecked = shoppingItem.checked;

      return (
        <Pressable
          style={[styles.itemRow, { backgroundColor: theme.colors.surface }]}
          onPress={() => toggleCheck.mutate({ itemId: shoppingItem.id, checked: !isChecked })}
          onLongPress={() => {
            Alert.alert(t('common.delete'), shoppingItem.name, [
              { text: t('common.cancel'), style: 'cancel' },
              {
                text: t('common.delete'),
                style: 'destructive',
                onPress: () => removeItem.mutate(shoppingItem.id),
              },
            ]);
          }}
          android_ripple={{ color: colors.primary + '10' }}
        >
          <Checkbox
            status={isChecked ? 'checked' : 'unchecked'}
            color={colors.secondary}
            uncheckedColor={theme.colors.onSurfaceVariant}
          />
          <View style={styles.itemContent}>
            <Text
              variant="bodyLarge"
              style={[{ color: theme.colors.onSurface }, isChecked && styles.checkedText]}
              numberOfLines={1}
            >
              {shoppingItem.name}
            </Text>
          </View>
          {shoppingItem.quantity ? (
            <View style={[styles.qtyBadge, { backgroundColor: theme.colors.surfaceVariant }]}>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {shoppingItem.quantity}
                {shoppingItem.unit ? ` ${shoppingItem.unit}` : ''}
              </Text>
            </View>
          ) : null}
        </Pressable>
      );
    },
    [theme, toggleCheck, removeItem, handleClearCompleted, t],
  );

  const selectedCatColor = CATEGORY_COLORS[selectedCategory];

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      {/* Add item bar */}
      <View style={[styles.addBar, { backgroundColor: theme.colors.surface }]}>
        <View style={styles.addInputRow}>
          <View style={[styles.categoryIndicator, { backgroundColor: selectedCatColor + '18' }]}>
            <MaterialCommunityIcons
              name={CATEGORY_ICONS[selectedCategory]}
              size={18}
              color={selectedCatColor}
            />
          </View>
          <TextInput
            ref={inputRef}
            mode="flat"
            placeholder={t('shopping.addItem')}
            value={newItemName}
            onChangeText={setNewItemName}
            onSubmitEditing={handleAddItem}
            style={styles.addInput}
            dense
            maxLength={100}
            underlineColor="transparent"
            activeUnderlineColor="transparent"
          />
          {newItemName.trim() ? (
            <IconButton
              icon="plus-circle"
              onPress={handleAddItem}
              iconColor={colors.primary}
              size={24}
            />
          ) : null}
        </View>

        {/* Category chips - always visible */}
        <FlatList
          horizontal
          data={CATEGORIES}
          keyExtractor={(c) => c}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
          renderItem={({ item: cat }) => {
            const isSelected = selectedCategory === cat;
            const chipColor = CATEGORY_COLORS[cat];
            return (
              <Chip
                selected={isSelected}
                onPress={() => setSelectedCategory(cat)}
                style={[styles.chip, isSelected && { backgroundColor: chipColor + '20' }]}
                textStyle={isSelected ? { color: chipColor } : undefined}
                icon={CATEGORY_ICONS[cat]}
                compact
                showSelectedCheck={false}
              >
                {t(`shopping.${cat}`)}
              </Chip>
            );
          }}
        />
      </View>

      {/* Summary bar */}
      {items.length > 0 && (
        <View style={styles.summaryRow}>
          <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
            {t('shopping.totalItems', { count: items.length })}
            {checkedCount > 0 && `  ·  ${t('shopping.checkedCount', { count: checkedCount })}`}
          </Text>
        </View>
      )}

      {/* Items list */}
      <FlashList
        data={listData}
        keyExtractor={getItemKey}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.empty}>
            <MaterialCommunityIcons
              name="cart-outline"
              size={52}
              color={theme.colors.onSurfaceVariant}
            />
            <Text
              variant="bodyLarge"
              style={{
                color: theme.colors.onSurfaceVariant,
                marginTop: spacing.md,
                textAlign: 'center',
              }}
            >
              {t('shopping.noItems')}
            </Text>
            <Text
              variant="bodySmall"
              style={{
                color: theme.colors.onSurfaceVariant,
                marginTop: spacing.xs,
                textAlign: 'center',
              }}
            >
              {t('shopping.noItemsHint')}
            </Text>
          </View>
        }
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  addBar: {
    paddingBottom: spacing.xs,
  },
  addInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing.md,
    paddingRight: spacing.xs,
    paddingVertical: spacing.xs,
  },
  categoryIndicator: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addInput: {
    flex: 1,
    backgroundColor: 'transparent',
    marginLeft: spacing.sm,
  },
  chipRow: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  chip: {
    borderRadius: 20,
  },
  summaryRow: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
  },
  listContent: {
    paddingBottom: spacing.scrollBottom,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  headerIconBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xs,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginHorizontal: spacing.md,
    marginVertical: 2,
    borderRadius: 12,
  },
  itemContent: {
    flex: 1,
    marginLeft: spacing.xs,
  },
  qtyBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: spacing.sm,
  },
  checkedText: {
    textDecorationLine: 'line-through',
    opacity: 0.5,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
    paddingHorizontal: spacing.xl,
  },
});
