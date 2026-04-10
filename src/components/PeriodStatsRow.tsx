import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';
import type { TimePeriodFilter } from '@/src/stores/uiStore';

interface PeriodStats {
  daily: { done: number; total: number };
  weekly: { done: number; total: number };
  monthly: { done: number; total: number };
}

interface PeriodStatsRowProps {
  stats: PeriodStats;
  onPeriodPress: (period: TimePeriodFilter) => void;
}

const PERIOD_CONFIG = [
  { key: 'daily' as const, icon: 'calendar-today' as const, color: colors.primary },
  { key: 'weekly' as const, icon: 'calendar-week' as const, color: colors.secondary },
  { key: 'monthly' as const, icon: 'calendar-month' as const, color: colors.amber },
];

export function PeriodStatsRow({ stats, onPeriodPress }: PeriodStatsRowProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <View style={styles.statsRow}>
      {PERIOD_CONFIG.map(({ key, icon, color }) => (
        <Pressable
          key={key}
          style={({ pressed }) => [
            styles.statCard,
            { backgroundColor: theme.colors.surface, borderColor: theme.colors.outlineVariant },
            pressed && { opacity: 0.85, transform: [{ scale: 0.97 }] },
          ]}
          onPress={() => onPeriodPress(key)}
        >
          <View style={[styles.iconCircle, { backgroundColor: color + '15' }]}>
            <MaterialCommunityIcons name={icon} size={20} color={color} />
          </View>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
            {t('home.completedOf', { done: stats[key].done, total: stats[key].total })}
          </Text>
          <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {t(`home.${key}`)}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    gap: 4,
    ...elevation.sm,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
});
