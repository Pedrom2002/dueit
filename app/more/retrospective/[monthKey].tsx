import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, ActivityIndicator, ProgressBar, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useLocalSearchParams } from 'expo-router';
import { useRetrospective } from '@/src/hooks/useRetrospective';
import { ProgressRing } from '@/src/components/ProgressRing';
import { colors, spacing } from '@/src/theme';

export default function RetrospectiveDetailScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const { monthKey } = useLocalSearchParams<{ monthKey: string }>();
  const { retro, loading, load, aiInsights, aiActionItems } = useRetrospective();

  useEffect(() => {
    if (monthKey) load(monthKey);
  }, [monthKey, load]);

  if (loading || !retro) {
    return (
      <View style={[styles.screen, styles.center, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const [year, month] = retro.monthKey.split('-');
  const monthName = new Date(parseInt(year), parseInt(month) - 1).toLocaleString(undefined, {
    month: 'long',
    year: 'numeric',
  });

  return (
    <View style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text
          variant="headlineMedium"
          style={{ color: theme.colors.onBackground, marginBottom: spacing.lg }}
          accessibilityRole="header"
        >
          {monthName}
        </Text>

        {/* Summary */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
          <Card.Content>
            <Text
              variant="titleMedium"
              accessibilityRole="header"
              style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.md }}
            >
              {t('retro.summary')}
            </Text>
            <View style={styles.summaryRow}>
              <View style={styles.summaryItem}>
                <Text variant="headlineMedium" style={{ color: colors.primary }}>
                  {retro.summary.myCompleted}
                </Text>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {t('retro.partnerA')}
                </Text>
              </View>
              <ProgressRing
                progress={retro.summary.fairnessScore / 100}
                size={80}
                strokeWidth={8}
                color={
                  retro.summary.fairnessScore >= 80
                    ? colors.success
                    : retro.summary.fairnessScore >= 50
                      ? colors.warning
                      : colors.error
                }
              />
              <View style={styles.summaryItem}>
                <Text variant="headlineMedium" style={{ color: colors.secondary }}>
                  {retro.summary.partnerCompleted}
                </Text>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {t('retro.partnerB')}
                </Text>
              </View>
            </View>
            <Text
              variant="bodySmall"
              style={{
                color: theme.colors.onSurfaceVariant,
                textAlign: 'center',
                marginTop: spacing.sm,
              }}
            >
              {t('retro.totalTasks', { count: retro.summary.totalTasks })}
            </Text>
          </Card.Content>
        </Card>

        {/* Weekly Fairness Trend */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
          <Card.Content>
            <Text
              variant="titleMedium"
              accessibilityRole="header"
              style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.md }}
            >
              {t('retro.weeklyTrend')}
            </Text>
            {retro.summary.weeklyFairness.map((score, i) => (
              <View key={i} style={styles.weekRow}>
                <Text variant="bodySmall" style={{ color: theme.colors.onSurface, width: 60 }}>
                  {t('retro.week', { n: i + 1 })}
                </Text>
                <View style={{ flex: 1 }}>
                  <ProgressBar
                    progress={score / 100}
                    color={
                      score >= 80 ? colors.success : score >= 50 ? colors.warning : colors.error
                    }
                    style={styles.progressBar}
                  />
                </View>
                <Text
                  variant="labelSmall"
                  style={{ color: theme.colors.onSurfaceVariant, width: 36, textAlign: 'right' }}
                >
                  {score}%
                </Text>
              </View>
            ))}
          </Card.Content>
        </Card>

        {/* Categories */}
        {retro.categoryBreakdown.length > 0 && (
          <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
            <Card.Content>
              <Text
                variant="titleMedium"
                accessibilityRole="header"
                style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.md }}
              >
                {t('retro.categories')}
              </Text>
              {retro.categoryBreakdown.map((cat) => (
                <View key={cat.name} style={styles.catRow}>
                  <Text
                    variant="bodySmall"
                    style={{ color: theme.colors.onSurface, flex: 1 }}
                    numberOfLines={1}
                  >
                    {cat.icon} {cat.name}
                  </Text>
                  <View style={styles.catBar}>
                    <View
                      style={[
                        styles.catSegment,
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
                        styles.catSegment,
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
            </Card.Content>
          </Card>
        )}

        {/* Gamification */}
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
          <Card.Content>
            <Text
              variant="titleMedium"
              accessibilityRole="header"
              style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.md }}
            >
              {t('retro.gamification')}
            </Text>
            <View style={styles.gamRow}>
              <View style={styles.gamItem}>
                <Text variant="headlineSmall" style={{ color: colors.gold }}>
                  ⭐ {retro.gamification.levelEnd}
                </Text>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {t('retro.level')}
                </Text>
              </View>
              <View style={styles.gamItem}>
                <Text variant="headlineSmall" style={{ color: colors.streak }}>
                  🔥 {retro.gamification.streakBest}
                </Text>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {t('retro.bestStreak')}
                </Text>
              </View>
              <View style={styles.gamItem}>
                <Text variant="headlineSmall" style={{ color: colors.purple }}>
                  🏆 {retro.gamification.badgesUnlocked.length}
                </Text>
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {t('retro.badges')}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* AI Insights */}
        {aiInsights.length > 0 && (
          <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
            <Card.Content>
              <Text
                variant="titleMedium"
                accessibilityRole="header"
                style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.md }}
              >
                {t('retro.aiInsights')}
              </Text>
              {aiInsights.map((insight, i) => (
                <Text
                  key={i}
                  variant="bodySmall"
                  style={{ color: theme.colors.onSurface, marginBottom: spacing.xs }}
                >
                  💡 {insight}
                </Text>
              ))}
            </Card.Content>
          </Card>
        )}

        {/* AI Action Items */}
        {aiActionItems.length > 0 && (
          <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
            <Card.Content>
              <Text
                variant="titleMedium"
                accessibilityRole="header"
                style={{ color: theme.colors.onSurfaceVariant, marginBottom: spacing.md }}
              >
                {t('retro.actionItems')}
              </Text>
              {aiActionItems.map((item, i) => (
                <Text
                  key={i}
                  variant="bodySmall"
                  style={{ color: theme.colors.onSurface, marginBottom: spacing.xs }}
                >
                  ✅ {item}
                </Text>
              ))}
            </Card.Content>
          </Card>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  center: { justifyContent: 'center', alignItems: 'center' },
  content: { padding: spacing.xl, paddingBottom: spacing.scrollBottom },
  card: { marginBottom: spacing.lg, borderRadius: 16 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  summaryItem: { alignItems: 'center' },
  weekRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  progressBar: { height: 6, borderRadius: 3 },
  catRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  catBar: { flexDirection: 'row', width: 80, height: 6, borderRadius: 4, overflow: 'hidden' },
  catSegment: { height: '100%' as unknown as number },
  gamRow: { flexDirection: 'row', justifyContent: 'space-around' },
  gamItem: { alignItems: 'center' },
});
