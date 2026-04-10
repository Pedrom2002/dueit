import React, { useCallback } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Chip } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { FadingEdgeScrollView } from '@/src/components/FadingEdgeScrollView';
import { hapticLight } from '@/src/utils/haptics';
import { colors, spacing, borderRadius } from '@/src/theme';
import type { Category } from '@/src/types';

interface CategoryChipsProps {
  categories: Category[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onAddPress?: () => void;
}

function AnimatedChip({
  selected,
  label,
  onPress,
  icon,
}: {
  selected: boolean;
  label: string;
  onPress: () => void;
  icon?: string;
}) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = useCallback(() => {
    scale.value = withSpring(0.92, { damping: 15, stiffness: 400 });
    setTimeout(() => {
      scale.value = withSpring(1, { damping: 12, stiffness: 200 });
    }, 80);
    hapticLight();
    onPress();
  }, [onPress, scale]);

  return (
    <Animated.View style={animatedStyle}>
      <Chip
        selected={selected}
        onPress={handlePress}
        compact
        accessibilityRole="button"
        accessibilityState={{ selected }}
        accessibilityLabel={label}
        style={[styles.chip, selected && { backgroundColor: colors.primary }]}
        textStyle={selected ? { color: '#FFFFFF' } : undefined}
        showSelectedCheck={false}
      >
        {icon ? `${icon} ${label}` : label}
      </Chip>
    </Animated.View>
  );
}

export const CategoryChips = React.memo(function CategoryChips({
  categories,
  selectedId,
  onSelect,
  onAddPress,
}: CategoryChipsProps) {
  const { t } = useTranslation();

  return (
    <FadingEdgeScrollView>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <AnimatedChip
          selected={selectedId === null}
          label={t('categories.all')}
          onPress={() => onSelect(null)}
        />

        {categories.map((cat) => (
          <AnimatedChip
            key={cat.id}
            selected={selectedId === cat.id}
            label={cat.name}
            icon={cat.icon}
            onPress={() => onSelect(cat.id)}
          />
        ))}

        {onAddPress && (
          <Chip
            onPress={onAddPress}
            compact
            style={[styles.chip, { borderStyle: 'dashed' }]}
            icon="plus"
            accessibilityRole="button"
            accessibilityLabel={t('categories.newCategory')}
          >
            {' '}
          </Chip>
        )}
      </ScrollView>
    </FadingEdgeScrollView>
  );
});

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
    gap: spacing.sm,
    alignItems: 'center',
  },
  chip: {
    borderRadius: borderRadius.full,
  },
});
