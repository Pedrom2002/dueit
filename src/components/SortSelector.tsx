import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Menu, Divider } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useUIStore } from '@/src/stores/uiStore';
import { colors, spacing } from '@/src/theme';
import type { TaskSortBy } from '@/src/types';

const SORT_OPTIONS: { value: TaskSortBy; icon: string; labelKey: string }[] = [
  { value: 'dueDate', icon: 'sort-calendar-ascending', labelKey: 'sort.smart' },
  { value: 'priority', icon: 'arrow-up-bold', labelKey: 'priority.title' },
  { value: 'createdAt', icon: 'clock-outline', labelKey: 'sort.createdAt' },
  { value: 'title', icon: 'sort-alphabetical-ascending', labelKey: 'sort.title' },
  { value: 'sortOrder', icon: 'drag', labelKey: 'sort.manual' },
];

export function SortSelector() {
  const { t } = useTranslation();
  const sortBy = useUIStore((s) => s.sortBy);
  const sortDesc = useUIStore((s) => s.sortDesc);
  const setSortBy = useUIStore((s) => s.setSortBy);
  const toggleSortDesc = useUIStore((s) => s.toggleSortDesc);
  const [visible, setVisible] = useState(false);

  const currentOption = SORT_OPTIONS.find((o) => o.value === sortBy) ?? SORT_OPTIONS[0];

  return (
    <View style={styles.container}>
      <Menu
        visible={visible}
        onDismiss={() => setVisible(false)}
        anchor={
          <Button
            mode="text"
            compact
            icon={currentOption.icon}
            onPress={() => setVisible(true)}
            textColor={colors.primary}
          >
            {t(currentOption.labelKey)}
          </Button>
        }
      >
        {SORT_OPTIONS.map((opt) => (
          <Menu.Item
            key={opt.value}
            title={t(opt.labelKey)}
            leadingIcon={opt.icon}
            onPress={() => {
              setSortBy(opt.value);
              setVisible(false);
            }}
            trailingIcon={sortBy === opt.value ? 'check' : undefined}
          />
        ))}
        <Divider />
        <Menu.Item
          title={sortDesc ? t('sort.ascending') : t('sort.descending')}
          leadingIcon={sortDesc ? 'sort-ascending' : 'sort-descending'}
          onPress={() => {
            toggleSortDesc();
            setVisible(false);
          }}
        />
      </Menu>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
  },
});
