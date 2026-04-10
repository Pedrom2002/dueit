import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { GlassCard } from './GlassCard';
import { useWeeklySummary } from '@/src/hooks/useAIAssistant';
import { colors, spacing, borderRadius } from '@/src/theme';

/**
 * AI-generated weekly narrative summary card.
 * Renders on Sundays on the Stats screen.
 * Includes narrative + actionable suggestion.
 */
export function WeeklySummaryCard() {
  const { t } = useTranslation();
  const theme = useTheme();
  const { data, isLoading } = useWeeklySummary();

  if (isLoading || !data?.narrative) return null;

  return (
    <Animated.View entering={FadeInDown.duration(400).delay(100)} style={styles.container}>
      <GlassCard style={styles.card}>
        {/* Decorative accent */}
        <View style={[styles.accentBar, { backgroundColor: colors.primary }]} />

        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <View style={[styles.iconCircle, { backgroundColor: colors.primary + '15' }]}>
              <MaterialCommunityIcons
                name="text-box-check-outline"
                size={20}
                color={colors.primary}
              />
            </View>
            <View style={styles.titleContainer}>
              <Text
                variant="titleSmall"
                style={{ color: theme.colors.onSurface, fontWeight: '600' }}
              >
                {t('aiAssistant.weeklySummaryTitle')}
              </Text>
              <View style={styles.aiLabel}>
                <MaterialCommunityIcons name="auto-fix" size={10} color={colors.primary} />
                <Text variant="labelSmall" style={{ color: colors.primary, fontSize: 10 }}>
                  {t('aiAssistant.aiPowered')}
                </Text>
              </View>
            </View>
          </View>

          {/* Narrative */}
          <Text variant="bodyMedium" style={[styles.narrative, { color: theme.colors.onSurface }]}>
            {data.narrative}
          </Text>

          {/* Suggestion pill */}
          {data.suggestion ? (
            <View style={[styles.suggestion, { backgroundColor: colors.primary + '0D' }]}>
              <MaterialCommunityIcons name="lightbulb-outline" size={16} color={colors.primary} />
              <Text variant="bodySmall" style={[styles.suggestionText, { color: colors.primary }]}>
                {data.suggestion}
              </Text>
            </View>
          ) : null}
        </View>
      </GlassCard>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  card: {
    padding: 0,
    overflow: 'hidden',
  },
  accentBar: {
    height: 3,
    borderTopLeftRadius: borderRadius.lg,
    borderTopRightRadius: borderRadius.lg,
  },
  content: {
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    marginLeft: spacing.sm,
  },
  aiLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 1,
  },
  narrative: {
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  suggestion: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: borderRadius.sm,
  },
  suggestionText: {
    flex: 1,
    lineHeight: 18,
    fontWeight: '500',
  },
});
