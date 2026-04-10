import React, { forwardRef } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing } from '@/src/theme';

interface ShareableStatsCardProps {
  myName: string;
  partnerName: string;
  myCompleted: number;
  partnerCompleted: number;
  fairnessScore: number;
  currentStreak: number;
  level: number;
  weekLabel: string;
}

/**
 * Instagram Story-sized card (375x667) with weekly stats.
 * Rendered off-screen, captured via react-native-view-shot.
 */
export const ShareableStatsCard = forwardRef<View, ShareableStatsCardProps>(
  (
    {
      myName,
      partnerName,
      myCompleted,
      partnerCompleted,
      fairnessScore,
      currentStreak,
      level,
      weekLabel,
    },
    ref,
  ) => {
    const { t } = useTranslation();

    return (
      <View ref={ref} style={styles.container} collapsable={false}>
        <LinearGradient
          colors={[colors.primary, colors.secondary]}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.brandIcon}>🏠</Text>
            <Text style={styles.brandTitle}>Dueit Weekly</Text>
            <Text style={styles.weekLabel}>{weekLabel}</Text>
          </View>

          {/* Stats */}
          <View style={styles.statsBlock}>
            <View style={styles.statLine}>
              <Text style={styles.avatar}>👤</Text>
              <Text style={styles.statText}>
                {myName}: {myCompleted} {t('shareStats.tasks')}
              </Text>
            </View>
            <View style={styles.statLine}>
              <Text style={styles.avatar}>👤</Text>
              <Text style={styles.statText}>
                {partnerName}: {partnerCompleted} {t('shareStats.tasks')}
              </Text>
            </View>
          </View>

          {/* Metrics */}
          <View style={styles.metricsBlock}>
            <View style={styles.metricRow}>
              <Text style={styles.metricIcon}>⚖️</Text>
              <Text style={styles.metricText}>
                {t('shareStats.fairness')}: {fairnessScore}%
              </Text>
            </View>
            <View style={styles.metricRow}>
              <Text style={styles.metricIcon}>🔥</Text>
              <Text style={styles.metricText}>
                {t('shareStats.streak')}: {t('streaks.day', { count: currentStreak })}
              </Text>
            </View>
            <View style={styles.metricRow}>
              <Text style={styles.metricIcon}>⭐</Text>
              <Text style={styles.metricText}>
                {t('shareStats.level')} {level}
              </Text>
            </View>
          </View>

          {/* Footer */}
          <Text style={styles.footer}>dueit.app</Text>
        </LinearGradient>
      </View>
    );
  },
);

ShareableStatsCard.displayName = 'ShareableStatsCard';

const styles = StyleSheet.create({
  container: {
    width: 375,
    height: 667,
    borderRadius: 24,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xl * 2,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  brandIcon: {
    fontSize: 48,
  },
  brandTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 1,
  },
  weekLabel: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.85)',
  },
  statsBlock: {
    gap: spacing.md,
  },
  statLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    fontSize: 24,
  },
  statText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
  },
  metricsBlock: {
    gap: spacing.md,
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  metricIcon: {
    fontSize: 22,
  },
  metricText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '500',
  },
  footer: {
    textAlign: 'center',
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 2,
  },
});
