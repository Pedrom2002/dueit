import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, IconButton, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';
import { GlassCard } from './GlassCard';
import { useDailyTip } from '@/src/hooks/useAIAssistant';
import { colors, spacing, borderRadius } from '@/src/theme';

/**
 * AI-powered daily tip card with contextual household advice.
 * Appears on Home screen. Dismissible per session.
 * Uses FadeInDown entering animation.
 */
export function DailyTipCard() {
  const { t } = useTranslation();
  const theme = useTheme();
  const { data, isLoading } = useDailyTip();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || isLoading || !data?.tip) return null;

  return (
    <Animated.View entering={FadeInDown.duration(400).delay(200)} exiting={FadeOutUp.duration(250)}>
      <GlassCard style={styles.card}>
        {/* Decorative accent bar */}
        <View style={[styles.accentBar, { backgroundColor: colors.warning }]} />

        <View style={styles.content}>
          {/* Icon + Header row */}
          <View style={styles.header}>
            <View style={[styles.iconCircle, { backgroundColor: colors.warning + '18' }]}>
              <MaterialCommunityIcons
                name="lightbulb-on-outline"
                size={20}
                color={colors.warning}
              />
            </View>
            <View style={styles.titleContainer}>
              <Text variant="labelLarge" style={[styles.title, { color: theme.colors.onSurface }]}>
                {t('aiAssistant.dailyTipTitle')}
              </Text>
              <View style={styles.aiLabel}>
                <MaterialCommunityIcons name="auto-fix" size={10} color={colors.primary} />
                <Text variant="labelSmall" style={{ color: colors.primary, fontSize: 10 }}>
                  {t('aiAssistant.aiPowered')}
                </Text>
              </View>
            </View>
            <IconButton
              icon="close"
              size={16}
              onPress={() => setDismissed(true)}
              style={styles.dismissButton}
              iconColor={theme.colors.onSurfaceVariant}
            />
          </View>

          {/* Tip text */}
          <Text
            variant="bodyMedium"
            style={[styles.tipText, { color: theme.colors.onSurfaceVariant }]}
          >
            {data.tip}
          </Text>
        </View>
      </GlassCard>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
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
    marginBottom: spacing.sm,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  title: {
    fontWeight: '600',
  },
  aiLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 1,
  },
  dismissButton: {
    margin: 0,
    marginRight: -spacing.sm,
  },
  tipText: {
    lineHeight: 20,
    marginLeft: 36 + spacing.sm,
  },
});
