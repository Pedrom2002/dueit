import React, { useEffect } from 'react';
import { View, StyleSheet, FlatList, Pressable } from 'react-native';
import { Text, Card, ActivityIndicator, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { useRetrospective } from '@/src/hooks/useRetrospective';
import { EmptyState } from '@/src/components/EmptyState';
import { colors, spacing } from '@/src/theme';
import type { Retrospective } from '@/src/services/retrospectiveService';

export default function RetrospectiveListScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const { retroList, loadList, loading, generate } = useRetrospective();

  useEffect(() => {
    loadList();
  }, [loadList]);

  const renderItem = ({ item }: { item: Retrospective }) => {
    const [year, month] = item.monthKey.split('-');
    const monthName = new Date(parseInt(year), parseInt(month) - 1).toLocaleString(undefined, {
      month: 'long',
      year: 'numeric',
    });

    return (
      <Pressable onPress={() => router.push(`/more/retrospective/${item.monthKey}` as never)}>
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
          <Card.Content style={styles.cardContent}>
            <View>
              <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
                {monthName}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {t('retro.taskCount', { count: item.summary.totalTasks })} •{' '}
                {t('retro.fairnessLabel')}: {item.summary.fairnessScore}%
              </Text>
            </View>
            <Text
              variant="titleLarge"
              style={{
                color:
                  item.summary.fairnessScore >= 80
                    ? colors.success
                    : item.summary.fairnessScore >= 50
                      ? colors.warning
                      : colors.error,
              }}
            >
              {item.summary.fairnessScore}%
            </Text>
          </Card.Content>
        </Card>
      </Pressable>
    );
  };

  if (loading && retroList.length === 0) {
    return (
      <View style={[styles.screen, styles.center, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={retroList}
        keyExtractor={(item) => item.monthKey}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            icon="chart-timeline-variant"
            title={t('retro.emptyTitle')}
            subtitle={t('retro.emptySubtitle')}
            actionLabel={t('retro.generateFirst')}
            onAction={generate}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  center: { justifyContent: 'center', alignItems: 'center' },
  list: { padding: spacing.lg, gap: spacing.md },
  card: { borderRadius: 16 },
  cardContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
