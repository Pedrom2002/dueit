import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, SegmentedButtons, useTheme, type MD3Theme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { ProgressRing } from '@/src/components/ProgressRing';
import { useMentalLoadStats } from '@/src/hooks/useMentalLoadStats';
import { colors, spacing } from '@/src/theme';
import type { Task } from '@/src/types';

interface MentalLoadCardProps {
  tasks: Task[];
  userId: string | undefined;
  partnerId: string | undefined;
  myName: string;
  partnerName: string;
}

export function MentalLoadCard({
  tasks,
  userId,
  partnerId,
  myName,
  partnerName,
}: MentalLoadCardProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const [period, setPeriod] = useState<'week' | 'month'>('week');
  const stats = useMentalLoadStats(tasks, userId, partnerId, period);

  const hasData = stats.mental.total + stats.physical.total > 0;

  return (
    <Card style={[cardStyles.card, { backgroundColor: theme.colors.surface }]} mode="elevated">
      <Card.Content>
        <View style={cardStyles.header}>
          <Text
            variant="titleMedium"
            accessibilityRole="header"
            style={{ color: theme.colors.onSurfaceVariant }}
          >
            {t('mentalLoad.title')}
          </Text>
        </View>

        <SegmentedButtons
          value={period}
          onValueChange={(v) => setPeriod(v as 'week' | 'month')}
          buttons={[
            { value: 'week', label: t('mentalLoad.week') },
            { value: 'month', label: t('mentalLoad.month') },
          ]}
          style={cardStyles.segmented}
        />

        {!hasData ? (
          <Text
            variant="bodyMedium"
            style={{
              color: theme.colors.onSurfaceVariant,
              textAlign: 'center',
              marginTop: spacing.lg,
            }}
          >
            {t('mentalLoad.noData')}
          </Text>
        ) : (
          <>
            {/* Stacked bars */}
            <View style={cardStyles.barsSection}>
              <LoadBar
                label={t('mentalLoad.mental')}
                icon="🧠"
                myCount={stats.mental.my}
                partnerCount={stats.mental.partner}
                myColor={colors.primary}
                partnerColor={colors.secondary}
                theme={theme}
              />
              <LoadBar
                label={t('mentalLoad.physical')}
                icon="💪"
                myCount={stats.physical.my}
                partnerCount={stats.physical.partner}
                myColor={colors.primary}
                partnerColor={colors.secondary}
                theme={theme}
              />
            </View>

            {/* Balance rings */}
            <View style={cardStyles.ringsRow}>
              <View style={cardStyles.ringItem}>
                <ProgressRing
                  progress={stats.mental.myPercent}
                  size={64}
                  strokeWidth={6}
                  color={colors.purple}
                />
                <Text
                  variant="labelSmall"
                  style={{
                    color: theme.colors.onSurfaceVariant,
                    marginTop: spacing.xs,
                    textAlign: 'center',
                  }}
                >
                  {t('mentalLoad.mental')}
                </Text>
              </View>
              <View style={cardStyles.ringItem}>
                <ProgressRing
                  progress={stats.physical.myPercent}
                  size={64}
                  strokeWidth={6}
                  color={colors.indigo}
                />
                <Text
                  variant="labelSmall"
                  style={{
                    color: theme.colors.onSurfaceVariant,
                    marginTop: spacing.xs,
                    textAlign: 'center',
                  }}
                >
                  {t('mentalLoad.physical')}
                </Text>
              </View>
            </View>

            <Text
              variant="labelSmall"
              style={{
                color: theme.colors.onSurfaceVariant,
                textAlign: 'center',
                marginTop: spacing.xs,
              }}
            >
              {t('mentalLoad.ringHint', { name: myName })}
            </Text>

            {/* Legend */}
            <View style={cardStyles.legend}>
              <View style={cardStyles.legendItem}>
                <View style={[cardStyles.legendDot, { backgroundColor: colors.primary }]} />
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {myName}
                </Text>
              </View>
              <View style={cardStyles.legendItem}>
                <View style={[cardStyles.legendDot, { backgroundColor: colors.secondary }]} />
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                  {partnerName}
                </Text>
              </View>
            </View>

            {/* Imbalance alert */}
            {stats.imbalanceAlert !== 'none' && (
              <View
                style={[
                  cardStyles.alertBanner,
                  {
                    backgroundColor:
                      stats.imbalanceAlert === 'severe'
                        ? colors.error + '18'
                        : colors.warning + '18',
                    borderColor: stats.imbalanceAlert === 'severe' ? colors.error : colors.warning,
                  },
                ]}
                accessibilityRole="alert"
              >
                <Text
                  variant="bodySmall"
                  style={{
                    color: stats.imbalanceAlert === 'severe' ? colors.error : colors.warning,
                    textAlign: 'center',
                  }}
                >
                  {stats.imbalanceAlert === 'severe'
                    ? t('mentalLoad.alertSevere')
                    : t('mentalLoad.alertMild')}
                </Text>
              </View>
            )}
          </>
        )}
      </Card.Content>
    </Card>
  );
}

function LoadBar({
  label,
  icon,
  myCount,
  partnerCount,
  myColor,
  partnerColor,
  theme,
}: {
  label: string;
  icon: string;
  myCount: number;
  partnerCount: number;
  myColor: string;
  partnerColor: string;
  theme: MD3Theme;
}) {
  const total = myCount + partnerCount;
  if (total === 0) return null;

  const myFlex = myCount / total;
  const partnerFlex = 1 - myFlex;

  return (
    <View style={cardStyles.barRow}>
      <Text
        variant="bodySmall"
        style={{ color: theme.colors.onSurface, width: 80 }}
        numberOfLines={1}
      >
        {icon} {label}
      </Text>
      <View
        style={cardStyles.barTrack}
        accessibilityRole="progressbar"
        accessibilityLabel={`${label}: ${myCount} vs ${partnerCount}`}
      >
        <View
          style={[
            cardStyles.barSegment,
            {
              flex: myFlex || 0.01,
              backgroundColor: myColor,
              borderTopLeftRadius: 4,
              borderBottomLeftRadius: 4,
            },
          ]}
        />
        <View
          style={[
            cardStyles.barSegment,
            {
              flex: partnerFlex || 0.01,
              backgroundColor: partnerColor,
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
        {myCount}/{partnerCount}
      </Text>
    </View>
  );
}

const cardStyles = StyleSheet.create({
  card: { marginBottom: spacing.lg, borderRadius: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  segmented: { marginBottom: spacing.lg },
  barsSection: { gap: spacing.sm, marginBottom: spacing.lg },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  barTrack: {
    flex: 1,
    flexDirection: 'row',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  barSegment: { height: '100%' as unknown as number },
  ringsRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: spacing.sm,
  },
  ringItem: { alignItems: 'center' },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.lg,
    marginTop: spacing.md,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  alertBanner: {
    marginTop: spacing.md,
    padding: spacing.sm,
    borderRadius: 8,
    borderWidth: 1,
  },
});
