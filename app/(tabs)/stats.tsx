import React, { useDeferredValue, useMemo } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, useTheme, Card } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useAuthStore, selectUser, selectPartner, selectCouple } from '@/src/stores/authStore';
import { useTasks } from '@/src/hooks/useTasks';
import { useCategories } from '@/src/hooks/useCategories';
import { LevelBadge } from '@/src/components/LevelBadge';
import { ResponsiveContainer } from '@/src/components/ResponsiveContainer';
import { getCoupleXP } from '@/src/services/xpService';
import { GlassCard } from '@/src/components/GlassCard';
import { StreakBadge } from '@/src/components/StreakBadge';
import { BadgeGrid } from '@/src/components/BadgeGrid';
import { MentalLoadCard } from '@/src/components/MentalLoadCard';
import { WeeklySummaryCard } from '@/src/components/WeeklySummaryCard';
import { RecurringPatternsCard } from '@/src/components/RecurringPatternsCard';
import { RedistributionCard } from '@/src/components/RedistributionCard';
import { BurnoutAlertCard } from '@/src/components/BurnoutAlert';
import { ShareStatsButton } from '@/src/components/ShareStatsButton';
import { getLocalStreak } from '@/src/services/streakService';
import { getUserBadges } from '@/src/services/badgeService';
import { SkeletonTaskList } from '@/src/components/SkeletonTaskCard';
import { colors, spacing, borderRadius } from '@/src/theme';

const MS_PER_DAY = 86_400_000;

export default function StatsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const user = useAuthStore(selectUser);
  const partner = useAuthStore(selectPartner);
  const couple = useAuthStore(selectCouple);
  const { tasks: rawTasks, isLoading } = useTasks();
  const tasks = useDeferredValue(rawTasks);
  const { categories: rawCategories } = useCategories();
  const categories = useDeferredValue(rawCategories);

  const myName = user?.displayName ?? t('assignment.me');
  const partnerDisplayName = partner?.displayName ?? t('assignment.partner');

  const stats = useMemo(() => {
    const now = new Date();
    const weekAgo = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7);
    const monthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());

    const completedThisWeek = tasks.filter(
      (tk) => tk.status === 'completed' && tk.completedAt && tk.completedAt >= weekAgo,
    );
    const completedThisMonth = tasks.filter(
      (tk) => tk.status === 'completed' && tk.completedAt && tk.completedAt >= monthAgo,
    );
    const createdThisMonth = tasks.filter((tk) => tk.createdAt >= monthAgo);

    const myCompleted = completedThisWeek.filter((tk) => tk.completedBy === user?.id).length;
    const partnerCompleted = completedThisWeek.filter(
      (tk) => tk.completedBy === partner?.id,
    ).length;
    const total = myCompleted + partnerCompleted;
    const pending = tasks.filter((tk) => tk.status !== 'completed').length;
    const myRatio = total > 0 ? myCompleted / total : 0.5;

    // Overdue count
    const overdue = tasks.filter(
      (tk) => tk.status !== 'completed' && tk.dueDate && tk.dueDate < now,
    ).length;

    // Completion rate (month)
    const allMonthTasks = tasks.filter((tk) => tk.createdAt >= monthAgo);
    const completedMonthCount = completedThisMonth.length;
    const completionRate =
      allMonthTasks.length > 0 ? Math.round((completedMonthCount / allMonthTasks.length) * 100) : 0;

    // On-time rate: tasks completed before or on due date
    const withDueDate = completedThisMonth.filter((tk) => tk.dueDate);
    const onTime = withDueDate.filter((tk) => {
      if (!tk.completedAt || !tk.dueDate) return false;
      const dueEnd = new Date(tk.dueDate);
      dueEnd.setHours(23, 59, 59, 999);
      return tk.completedAt <= dueEnd;
    }).length;
    const onTimeRate =
      withDueDate.length > 0 ? Math.round((onTime / withDueDate.length) * 100) : 100;

    // Average completion speed (days from creation to completion)
    const completionTimes = completedThisMonth
      .filter((tk): tk is typeof tk & { completedAt: Date } => !!tk.completedAt && !!tk.createdAt)
      .map((tk) => (tk.completedAt.getTime() - tk.createdAt.getTime()) / MS_PER_DAY);
    const avgCompletionDays =
      completionTimes.length > 0
        ? completionTimes.reduce((a, b) => a + b, 0) / completionTimes.length
        : 0;

    // Most productive day of week
    const dayCompletions = [0, 0, 0, 0, 0, 0, 0]; // Sun-Sat
    completedThisMonth.forEach((tk) => {
      if (tk.completedAt) dayCompletions[tk.completedAt.getDay()]++;
    });
    const bestDayIndex = dayCompletions.indexOf(Math.max(...dayCompletions));
    const bestDayCount = dayCompletions[bestDayIndex];

    // Created vs completed this month
    const createdMonthCount = createdThisMonth.length;

    // Fairness: category breakdown per person
    const fairness = categories
      .map((cat) => {
        const catTasks = completedThisMonth.filter((tk) => tk.categoryId === cat.id);
        const myCount = catTasks.filter((tk) => tk.completedBy === user?.id).length;
        const partnerCount = catTasks.filter((tk) => tk.completedBy === partner?.id).length;
        return {
          name: `${cat.icon} ${cat.name}`,
          myCount,
          partnerCount,
          total: myCount + partnerCount,
        };
      })
      .filter((c) => c.total > 0)
      .sort((a, b) => b.total - a.total);

    const myMonthly = completedThisMonth.filter((tk) => tk.completedBy === user?.id).length;
    const partnerMonthly = completedThisMonth.filter((tk) => tk.completedBy === partner?.id).length;
    const monthlyTotal = myMonthly + partnerMonthly;
    const fairnessScore =
      monthlyTotal > 0
        ? Math.round(100 - (Math.abs(myMonthly - partnerMonthly) / monthlyTotal) * 100)
        : 100;

    // Weekly trend: last 4 weeks
    const weeklyTrend = Array.from({ length: 4 }, (_, i) => {
      const weekIndex = 3 - i;
      const weekStart = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() - (weekIndex + 1) * 7,
      );
      const weekEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate() - weekIndex * 7);
      const weekTasks = tasks.filter(
        (tk) =>
          tk.status === 'completed' &&
          tk.completedAt &&
          tk.completedAt >= weekStart &&
          tk.completedAt < weekEnd,
      );
      const my = weekTasks.filter((tk) => tk.completedBy === user?.id).length;
      const theirs = weekTasks.filter((tk) => tk.completedBy === partner?.id).length;
      return { my, theirs, total: my + theirs };
    });

    return {
      myCompleted,
      partnerCompleted,
      total,
      pending,
      myRatio,
      overdue,
      completionRate,
      onTimeRate,
      avgCompletionDays,
      bestDayIndex,
      bestDayCount,
      createdMonthCount,
      completedMonthCount,
      fairness,
      fairnessScore,
      myMonthly,
      partnerMonthly,
      weeklyTrend,
    };
  }, [tasks, categories, user?.id, partner?.id]);

  const streakData = useMemo(() => {
    if (!user?.id)
      return { currentStreak: 0, longestStreak: 0, lastCompletionDate: null, totalCompletions: 0 };
    return getLocalStreak(user.id);
  }, [user?.id]);

  const badgeData = useMemo(() => {
    if (!user?.id)
      return {
        unlocked: {} as Record<string, number>,
        stats: {
          totalCompleted: 0,
          earlyCompletions: 0,
          recurringCreated: 0,
          thanksGiven: 0,
          categoryCompletions: {},
        },
      };
    return getUserBadges(user.id);
  }, [user?.id]);

  const weekLabels = [
    t('stats.weeksAgo4'),
    t('stats.weeksAgo3'),
    t('stats.weeksAgo2'),
    t('stats.thisWeekShort'),
  ];
  const dayLabels = [
    t('stats.weekdaysSun'),
    t('stats.weekdaysMon'),
    t('stats.weekdaysTue'),
    t('stats.weekdaysWed'),
    t('stats.weekdaysThu'),
    t('stats.weekdaysFri'),
    t('stats.weekdaysSat'),
  ];

  const trendMax = useMemo(
    () => Math.max(...stats.weeklyTrend.map((w) => w.total), 1),
    [stats.weeklyTrend],
  );

  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - 7);
  const weekLabel = `${weekStart.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} - ${new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}`;

  const messages = [
    t('stats.greatTeam'),
    t('stats.greatWeek'),
    t('stats.keepItUp'),
    t('stats.niceWork'),
  ];
  const message = messages[Math.floor(Date.now() / MS_PER_DAY) % messages.length];

  // Format average completion time
  const avgTimeLabel = useMemo(() => {
    if (stats.avgCompletionDays === 0) return t('stats.noDataYet');
    if (stats.avgCompletionDays < 1) {
      return t('stats.lessThanOneDay');
    }
    const rounded = Math.round(stats.avgCompletionDays);
    return t('stats.avgDays', { count: rounded });
  }, [stats.avgCompletionDays, t]);

  if (isLoading) {
    return (
      <View
        style={[
          styles.screen,
          { backgroundColor: theme.colors.background, paddingTop: insets.top },
        ]}
      >
        <View style={styles.content}>
          <Text
            variant="headlineLarge"
            style={{ color: theme.colors.onBackground, marginBottom: spacing.lg }}
            accessibilityRole="header"
          >
            {t('stats.title')}
          </Text>
          <SkeletonTaskList count={4} />
        </View>
      </View>
    );
  }

  return (
    <ResponsiveContainer
      style={[styles.screen, { backgroundColor: theme.colors.background, paddingTop: insets.top }]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View
          style={[
            styles.headerGradient,
            { backgroundColor: theme.dark ? colors.dark.surface : colors.primaryLight },
          ]}
        >
          <View style={styles.titleRow}>
            <Text
              variant="headlineLarge"
              style={{ color: theme.colors.onBackground }}
              accessibilityRole="header"
            >
              {t('stats.title')}
            </Text>
            {partner && couple?.id && (
              <ShareStatsButton
                myName={myName}
                partnerName={partnerDisplayName}
                myCompleted={stats.myCompleted}
                partnerCompleted={stats.partnerCompleted}
                fairnessScore={stats.fairnessScore}
                currentStreak={streakData.currentStreak}
                level={couple?.id ? getCoupleXP(couple.id).level : 1}
                weekLabel={weekLabel}
              />
            )}
          </View>
        </View>

        {/* Level / XP */}
        {couple?.id && (
          <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
            <Card.Content>
              <Text
                variant="titleMedium"
                accessibilityRole="header"
                style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.sm }}
              >
                {t('xp.title')}
              </Text>
              <LevelBadge {...getCoupleXP(couple.id)} />
            </Card.Content>
          </Card>
        )}

        {/* KPI Overview Grid (4 cards) */}
        <View style={styles.kpiGrid}>
          <GlassCard style={styles.kpiCard}>
            <View style={styles.kpiContent}>
              <MaterialCommunityIcons
                name="check-circle-outline"
                size={20}
                color={colors.success}
              />
              <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, marginTop: 2 }}>
                {stats.total}
              </Text>
              <Text
                variant="labelSmall"
                style={{ color: theme.colors.onSurfaceVariant }}
                numberOfLines={1}
              >
                {t('stats.completedTasks')}
              </Text>
            </View>
          </GlassCard>
          <GlassCard style={styles.kpiCard}>
            <View style={styles.kpiContent}>
              <MaterialCommunityIcons name="percent-outline" size={20} color={colors.info} />
              <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, marginTop: 2 }}>
                {stats.completionRate}%
              </Text>
              <Text
                variant="labelSmall"
                style={{ color: theme.colors.onSurfaceVariant }}
                numberOfLines={1}
              >
                {t('stats.completionRate')}
              </Text>
            </View>
          </GlassCard>
          <GlassCard style={styles.kpiCard}>
            <View style={styles.kpiContent}>
              <MaterialCommunityIcons name="clock-check-outline" size={20} color={colors.primary} />
              <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, marginTop: 2 }}>
                {stats.onTimeRate}%
              </Text>
              <Text
                variant="labelSmall"
                style={{ color: theme.colors.onSurfaceVariant }}
                numberOfLines={1}
              >
                {t('stats.onTimeRate')}
              </Text>
            </View>
          </GlassCard>
          <GlassCard style={styles.kpiCard}>
            <View style={styles.kpiContent}>
              <MaterialCommunityIcons
                name="alert-circle-outline"
                size={20}
                color={stats.overdue > 0 ? colors.error : colors.success}
              />
              <Text
                variant="headlineSmall"
                style={{
                  color: stats.overdue > 0 ? colors.error : theme.colors.onSurface,
                  marginTop: 2,
                }}
              >
                {stats.overdue}
              </Text>
              <Text
                variant="labelSmall"
                style={{ color: theme.colors.onSurfaceVariant }}
                numberOfLines={1}
              >
                {t('stats.overdue')}
              </Text>
            </View>
          </GlassCard>
        </View>

        {/* Couple Balance Card */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
          <Card.Content>
            <View style={styles.fairnessHeader}>
              <Text
                variant="titleMedium"
                accessibilityRole="header"
                style={{ color: theme.colors.onSurfaceVariant }}
              >
                {t('stats.coupleBalance')}
              </Text>
              <Text
                variant="titleLarge"
                style={{
                  color:
                    stats.fairnessScore >= 80
                      ? colors.success
                      : stats.fairnessScore >= 50
                        ? colors.warning
                        : colors.error,
                }}
              >
                {stats.fairnessScore}%
              </Text>
            </View>

            <View style={styles.statRow}>
              <View style={styles.statItem}>
                <Text variant="bodyMedium" style={{ color: colors.primary }}>
                  {myName}
                </Text>
                <Text variant="headlineMedium" style={{ color: theme.colors.onSurface }}>
                  {stats.myCompleted}
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text variant="bodyMedium" style={{ color: colors.secondary }}>
                  {partnerDisplayName}
                </Text>
                <Text variant="headlineMedium" style={{ color: theme.colors.onSurface }}>
                  {stats.partnerCompleted}
                </Text>
              </View>
            </View>

            {/* Balance bar */}
            <View
              style={styles.balanceBar}
              accessibilityRole="progressbar"
              accessibilityLabel={`${myName} ${Math.round(stats.myRatio * 100)}%, ${partnerDisplayName} ${Math.round((1 - stats.myRatio) * 100)}%`}
            >
              <View
                style={[
                  styles.balanceLeft,
                  { flex: stats.myRatio, backgroundColor: colors.primary },
                ]}
              />
              <View
                style={[
                  styles.balanceRight,
                  { flex: 1 - stats.myRatio, backgroundColor: colors.secondary },
                ]}
              />
            </View>

            <Text
              variant="bodyLarge"
              style={{ color: theme.colors.onSurface, textAlign: 'center', marginTop: spacing.lg }}
            >
              {message}
            </Text>
          </Card.Content>
        </Card>

        {/* Weekly Trend Chart */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
          <Card.Content>
            <Text
              variant="titleMedium"
              accessibilityRole="header"
              style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.lg }}
            >
              {t('stats.weeklyTrend')}
            </Text>
            <View
              style={styles.trendChart}
              accessibilityRole="summary"
              accessibilityLabel={t('stats.weeklyTrend')}
            >
              {stats.weeklyTrend.map((week, i) => (
                <View
                  key={i}
                  style={styles.trendColumn}
                  accessibilityLabel={`${weekLabels[i]}: ${week.my} ${myName}, ${week.theirs} ${partnerDisplayName}`}
                >
                  <Text
                    variant="labelSmall"
                    style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.xs }}
                  >
                    {week.total}
                  </Text>
                  <View style={[styles.trendBarContainer, { height: 100 }]}>
                    <View style={{ flex: 1 }} />
                    {week.theirs > 0 && (
                      <View
                        style={{
                          height: (week.theirs / trendMax) * 100,
                          backgroundColor: colors.secondary,
                          borderTopLeftRadius: 6,
                          borderTopRightRadius: 6,
                          borderBottomLeftRadius: week.my === 0 ? 6 : 0,
                          borderBottomRightRadius: week.my === 0 ? 6 : 0,
                          width: '100%',
                        }}
                      />
                    )}
                    {week.my > 0 && (
                      <View
                        style={{
                          height: (week.my / trendMax) * 100,
                          backgroundColor: colors.primary,
                          borderTopLeftRadius: week.theirs === 0 ? 6 : 0,
                          borderTopRightRadius: week.theirs === 0 ? 6 : 0,
                          borderBottomLeftRadius: 6,
                          borderBottomRightRadius: 6,
                          width: '100%',
                        }}
                      />
                    )}
                  </View>
                  <Text
                    variant="labelSmall"
                    style={{
                      color: theme.colors.onSurfaceVariant,
                      marginTop: spacing.xs,
                      textAlign: 'center',
                    }}
                    numberOfLines={1}
                  >
                    {weekLabels[i]}
                  </Text>
                </View>
              ))}
            </View>
            <View style={[styles.fairnessLegend, { marginTop: spacing.md }]}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.primary }]} />
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {myName}
                </Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.secondary }]} />
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {partnerDisplayName}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Insights Card */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
          <Card.Content>
            <Text
              variant="titleMedium"
              accessibilityRole="header"
              style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.lg }}
            >
              {t('stats.insights')}
            </Text>

            {/* Avg completion time */}
            <View style={styles.insightRow}>
              <View style={[styles.insightIcon, { backgroundColor: colors.primary + '15' }]}>
                <MaterialCommunityIcons name="timer-outline" size={18} color={colors.primary} />
              </View>
              <View style={styles.insightText}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {t('stats.avgCompletionDays')}
                </Text>
                <Text
                  variant="bodyLarge"
                  style={{ color: theme.colors.onSurface, fontWeight: '600' }}
                >
                  {avgTimeLabel}
                </Text>
              </View>
            </View>

            {/* Most productive day */}
            <View style={styles.insightRow}>
              <View style={[styles.insightIcon, { backgroundColor: colors.success + '15' }]}>
                <MaterialCommunityIcons name="star-outline" size={18} color={colors.success} />
              </View>
              <View style={styles.insightText}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {t('stats.bestDay')}
                </Text>
                <Text
                  variant="bodyLarge"
                  style={{ color: theme.colors.onSurface, fontWeight: '600' }}
                >
                  {stats.bestDayCount > 0
                    ? `${dayLabels[stats.bestDayIndex]} (${stats.bestDayCount})`
                    : t('stats.noDataYet')}
                </Text>
              </View>
            </View>

            {/* Created vs completed */}
            <View style={styles.insightRow}>
              <View style={[styles.insightIcon, { backgroundColor: colors.secondary + '15' }]}>
                <MaterialCommunityIcons name="swap-horizontal" size={18} color={colors.secondary} />
              </View>
              <View style={styles.insightText}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {t('stats.createdVsCompleted')}
                </Text>
                <View style={styles.insightValues}>
                  <Text
                    variant="bodyLarge"
                    style={{ color: theme.colors.onSurface, fontWeight: '600' }}
                  >
                    {stats.createdMonthCount} {t('stats.created')}
                  </Text>
                  <MaterialCommunityIcons
                    name="arrow-right"
                    size={14}
                    color={theme.colors.onSurfaceVariant}
                    style={{ marginHorizontal: spacing.xs }}
                  />
                  <Text variant="bodyLarge" style={{ color: colors.success, fontWeight: '600' }}>
                    {stats.completedMonthCount} {t('stats.completed')}
                  </Text>
                </View>
              </View>
            </View>

            {/* Pending tasks */}
            <View style={[styles.insightRow, { marginBottom: 0 }]}>
              <View style={[styles.insightIcon, { backgroundColor: colors.warning + '15' }]}>
                <MaterialCommunityIcons name="clock-outline" size={18} color={colors.warning} />
              </View>
              <View style={styles.insightText}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {t('stats.pendingTasks')}
                </Text>
                <Text
                  variant="bodyLarge"
                  style={{
                    color: stats.pending > 0 ? colors.warning : colors.success,
                    fontWeight: '600',
                  }}
                >
                  {stats.pending}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Streak Display */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
          <Card.Content>
            <View style={styles.streakHeader}>
              <Text
                variant="titleMedium"
                accessibilityRole="header"
                style={{ color: theme.colors.onSurfaceVariant }}
              >
                {t('stats.streak')}
              </Text>
              <StreakBadge streak={streakData.currentStreak} size="large" />
            </View>
            {streakData.currentStreak > 0 ? (
              <>
                <Text
                  variant="bodyMedium"
                  style={{ color: theme.colors.onSurface, marginTop: spacing.sm }}
                >
                  {t('streaks.day', { count: streakData.currentStreak })}
                </Text>
                <Text
                  variant="bodySmall"
                  style={{ color: theme.colors.onSurfaceVariant, marginTop: spacing.xs }}
                >
                  {t('stats.longestStreak', { count: streakData.longestStreak })}
                </Text>
              </>
            ) : (
              <Text
                variant="bodyMedium"
                style={{ color: theme.colors.onSurfaceVariant, marginTop: spacing.sm }}
              >
                {t('stats.noStreak')}
              </Text>
            )}
          </Card.Content>
        </Card>

        {/* Fairness Dashboard */}
        {partner && stats.fairness.length > 0 && (
          <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
            <Card.Content>
              <Text
                variant="titleMedium"
                accessibilityRole="header"
                style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.xs }}
              >
                {t('stats.fairness')}
              </Text>
              <Text
                variant="bodySmall"
                style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.lg }}
              >
                {t('stats.fairnessDesc')}
              </Text>
              {stats.fairness.slice(0, 6).map((cat) => (
                <View
                  key={cat.name}
                  style={styles.fairnessRow}
                  accessibilityLabel={`${cat.name}: ${myName} ${cat.myCount}, ${partnerDisplayName} ${cat.partnerCount}`}
                >
                  <Text
                    variant="bodySmall"
                    style={{ color: theme.colors.onSurface, flex: 1 }}
                    numberOfLines={1}
                  >
                    {cat.name}
                  </Text>
                  <View style={styles.fairnessBar}>
                    <View
                      style={[
                        styles.fairnessSegment,
                        {
                          flex: cat.myCount || 0.1,
                          backgroundColor: colors.primary,
                          borderTopLeftRadius: 4,
                          borderBottomLeftRadius: 4,
                        },
                      ]}
                    />
                    <View
                      style={[
                        styles.fairnessSegment,
                        {
                          flex: cat.partnerCount || 0.1,
                          backgroundColor: colors.secondary,
                          borderTopRightRadius: 4,
                          borderBottomRightRadius: 4,
                        },
                      ]}
                    />
                  </View>
                  <Text
                    variant="labelSmall"
                    style={{ color: theme.colors.onSurfaceVariant, width: 44, textAlign: 'right' }}
                  >
                    {cat.myCount}/{cat.partnerCount}
                  </Text>
                </View>
              ))}
              <View style={[styles.fairnessLegend, { marginTop: spacing.md }]}>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: colors.primary }]} />
                  <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    {myName}
                  </Text>
                </View>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: colors.secondary }]} />
                  <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    {partnerDisplayName}
                  </Text>
                </View>
              </View>
            </Card.Content>
          </Card>
        )}

        {/* Mental Load */}
        {partner && (
          <MentalLoadCard
            tasks={tasks}
            userId={user?.id}
            partnerId={partner?.id}
            myName={myName}
            partnerName={partnerDisplayName}
          />
        )}

        {/* Burnout Detection */}
        <BurnoutAlertCard />

        {/* AI Weekly Summary (Sundays only) */}
        <WeeklySummaryCard />

        {/* AI Cards */}
        <RedistributionCard />
        <RecurringPatternsCard />

        {/* Badges */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
          <Card.Content>
            <Text
              variant="titleMedium"
              accessibilityRole="header"
              style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.sm }}
            >
              {t('badges.title')}
            </Text>
            <BadgeGrid unlockedBadges={badgeData.unlocked} />
          </Card.Content>
        </Card>
      </ScrollView>
    </ResponsiveContainer>
  );
}

const styles = StyleSheet.create({
  headerGradient: {
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
    marginHorizontal: -spacing.xl,
    marginTop: -spacing.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    marginBottom: spacing.lg,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  screen: { flex: 1 },
  content: { padding: spacing.xl, paddingBottom: spacing.scrollBottom },
  card: { marginBottom: spacing.lg, borderRadius: borderRadius.lg },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  kpiCard: {
    flex: 1,
    minWidth: '45%' as unknown as number,
    borderRadius: borderRadius.lg,
  },
  kpiContent: {
    alignItems: 'center',
    paddingVertical: spacing.xs,
    gap: 2,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.lg,
  },
  statItem: { alignItems: 'center' },
  balanceBar: {
    flexDirection: 'row',
    height: 10,
    borderRadius: 5,
    overflow: 'hidden',
  },
  balanceLeft: { borderTopLeftRadius: 5, borderBottomLeftRadius: 5 },
  balanceRight: { borderTopRightRadius: 5, borderBottomRightRadius: 5 },
  insightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  insightIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  insightText: {
    flex: 1,
  },
  insightValues: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fairnessHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  fairnessRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  fairnessBar: {
    flexDirection: 'row',
    width: 80,
    height: 6,
    borderRadius: 4,
    overflow: 'hidden',
  },
  fairnessSegment: {
    height: '100%' as unknown as number,
  },
  fairnessLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.lg,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  trendChart: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    gap: spacing.md,
  },
  trendColumn: {
    flex: 1,
    alignItems: 'center',
  },
  trendBarContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  streakHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
