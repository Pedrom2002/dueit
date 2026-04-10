import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { ProgressRing } from '@/src/components/ProgressRing';
import { StreakBadge } from '@/src/components/StreakBadge';
import { LevelBadge } from '@/src/components/LevelBadge';
import { SyncStatusIndicator } from '@/src/components/SyncStatusIndicator';
import { getLocalStreak } from '@/src/services/streakService';
import { getCoupleXP } from '@/src/services/xpService';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'greeting.morning';
  if (hour < 18) return 'greeting.afternoon';
  return 'greeting.evening';
}

interface TodayHeaderProps {
  userName: string;
  userId: string;
  coupleId?: string;
  subtitle: string;
  totalTodayTasks: number;
  completedTodayCount: number;
}

export function TodayHeader({
  userName,
  userId,
  coupleId,
  subtitle,
  totalTodayTasks,
  completedTodayCount,
}: TodayHeaderProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <View
      style={[
        styles.wrapper,
        { backgroundColor: theme.dark ? colors.dark.surface : colors.primaryLight },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.greetingCol}>
            <Text
              variant="headlineLarge"
              style={{ color: theme.colors.onBackground }}
              accessibilityRole="header"
            >
              {t(getGreeting())}, {userName}!
            </Text>
            <Text
              variant="bodyLarge"
              style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}
            >
              {subtitle}
            </Text>
          </View>
          <View style={styles.headerRight}>
            {totalTodayTasks > 0 && (
              <ProgressRing
                progress={totalTodayTasks > 0 ? completedTodayCount / totalTodayTasks : 0}
                size={48}
                strokeWidth={4}
              />
            )}
            <StreakBadge streak={getLocalStreak(userId).currentStreak} size="small" />
          </View>
        </View>
        {coupleId && <LevelBadge {...getCoupleXP(coupleId)} compact />}
        <SyncStatusIndicator showLabel />
      </View>
    </View>
  );
}

export { getGreeting };

const styles = StyleSheet.create({
  wrapper: {
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
    ...elevation.sm,
  },
  header: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  greetingCol: {
    flex: 1,
  },
  subtitle: {
    marginTop: spacing.xs,
  },
  headerRight: {
    alignItems: 'center',
    gap: 8,
  },
});
