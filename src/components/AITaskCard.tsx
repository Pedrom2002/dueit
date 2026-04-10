import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text, Chip, Switch, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing } from '@/src/theme';
import type { AITaskSuggestion } from '@/src/validation/aiSchemas';
import type { Category } from '@/src/types';

interface Props {
  task: AITaskSuggestion;
  selected: boolean;
  onToggle: () => void;
  onEdit?: () => void;
  categories: Category[];
}

export function AITaskCard({ task, selected, onToggle, onEdit, categories }: Props) {
  const theme = useTheme();
  const { t } = useTranslation();
  const category = categories.find((c) => c.id === task.categoryId);

  const recurrenceLabel =
    task.isRecurring && task.recurrencePreset
      ? t(`recurrence.${task.recurrencePreset}`)
      : task.isRecurring
        ? t('recurrence.daily')
        : t('recurrence.none');

  return (
    <Pressable
      onPress={onEdit}
      style={[
        styles.card,
        { backgroundColor: theme.colors.surfaceVariant, opacity: selected ? 1 : 0.5 },
      ]}
    >
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text variant="titleSmall" style={{ color: theme.colors.onSurface }}>
            {task.title}
          </Text>
          {task.reasoning && (
            <Text
              variant="bodySmall"
              style={{ color: theme.colors.onSurfaceVariant, fontStyle: 'italic', marginTop: 2 }}
            >
              {task.reasoning}
            </Text>
          )}
        </View>
        <View style={styles.headerActions}>
          {onEdit && (
            <Pressable onPress={onEdit} hitSlop={8} style={styles.editButton}>
              <MaterialCommunityIcons
                name="pencil-outline"
                size={18}
                color={theme.colors.onSurfaceVariant}
              />
            </Pressable>
          )}
          <Switch value={selected} onValueChange={onToggle} color={colors.primary} />
        </View>
      </View>

      <View style={styles.badges}>
        {category && (
          <Chip
            compact
            style={[styles.badge, { backgroundColor: category.color + '20' }]}
            textStyle={styles.badgeText}
          >
            {category.icon} {category.name}
          </Chip>
        )}
        {task.priority !== 'none' && (
          <Chip
            compact
            style={[styles.badge, { backgroundColor: colors.primary + '15' }]}
            textStyle={styles.badgeText}
          >
            {t(`priority.${task.priority}`)}
          </Chip>
        )}
        <Chip compact style={styles.badge} textStyle={styles.badgeText}>
          {recurrenceLabel}
        </Chip>
        {task.dueTime && (
          <Chip compact style={styles.badge} textStyle={styles.badgeText}>
            {task.dueTime}
          </Chip>
        )}
        {task.assignedTo && (
          <Chip compact style={styles.badge} textStyle={styles.badgeText}>
            {task.assignedTo === 'me' ? t('assignment.me') : t('assignment.partner')}
          </Chip>
        )}
      </View>

      {task.subtasks.length > 0 && (
        <Text
          variant="bodySmall"
          style={{ color: theme.colors.onSurfaceVariant, marginTop: spacing.xs }}
        >
          {t('templates.subtasksIncluded', { count: task.subtasks.length })}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  editButton: {
    padding: spacing.xs,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  badge: {
    height: 26,
  },
  badgeText: {
    fontSize: 11,
    lineHeight: 14,
  },
});
