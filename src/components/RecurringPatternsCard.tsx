import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, IconButton, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';
import { GlassCard } from './GlassCard';
import { PressableScale } from './PressableScale';
import { useRecurringPatterns } from '@/src/hooks/useAIAssistant';
import { colors, spacing, borderRadius } from '@/src/theme';

const FREQ_ICON: Record<string, string> = {
  daily: 'calendar-today',
  weekly: 'calendar-week',
  monthly: 'calendar-month',
};

const FREQ_COLOR: Record<string, string> = {
  daily: colors.warning,
  weekly: colors.primary,
  monthly: '#9B59B6',
};

export function RecurringPatternsCard() {
  const { t } = useTranslation();
  const theme = useTheme();
  const { data: patterns, isLoading } = useRecurringPatterns();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || isLoading || !patterns || patterns.length === 0) return null;

  return (
    <Animated.View entering={FadeInDown.duration(400).delay(400)} exiting={FadeOutUp.duration(250)}>
      <GlassCard style={styles.card}>
        <View style={[styles.accentBar, { backgroundColor: '#9B59B6' }]} />
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={[styles.iconCircle, { backgroundColor: '#9B59B6' + '15' }]}>
              <MaterialCommunityIcons name="repeat" size={20} color="#9B59B6" />
            </View>
            <View style={styles.titleContainer}>
              <Text
                variant="labelLarge"
                style={{ color: theme.colors.onSurface, fontWeight: '600' }}
              >
                {t('aiAssistant.patternsTitle')}
              </Text>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {t('aiAssistant.patternsFound', { count: patterns.length })}
              </Text>
            </View>
            <IconButton
              icon="close"
              size={16}
              onPress={() => setDismissed(true)}
              style={styles.dismissButton}
              iconColor={theme.colors.onSurfaceVariant}
            />
          </View>

          {patterns.slice(0, 3).map((pattern, i) => {
            const freqColor = FREQ_COLOR[pattern.suggestedFrequency] ?? colors.primary;
            return (
              <View
                key={i}
                style={[
                  styles.patternRow,
                  {
                    borderBottomColor: theme.dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)',
                    borderBottomWidth:
                      i < Math.min(patterns.length, 3) - 1 ? StyleSheet.hairlineWidth : 0,
                  },
                ]}
              >
                <View style={[styles.freqBadge, { backgroundColor: freqColor + '12' }]}>
                  <MaterialCommunityIcons
                    name={
                      (FREQ_ICON[pattern.suggestedFrequency] ??
                        'calendar') as keyof typeof MaterialCommunityIcons.glyphMap
                    }
                    size={14}
                    color={freqColor}
                  />
                </View>
                <View style={styles.patternText}>
                  <Text
                    variant="bodyMedium"
                    style={{ color: theme.colors.onSurface }}
                    numberOfLines={1}
                  >
                    {pattern.title}
                  </Text>
                  <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    {pattern.occurrences}x · {pattern.suggestedFrequency}
                  </Text>
                </View>
                <PressableScale
                  onPress={() => {}}
                  style={[styles.makeRecurring, { backgroundColor: freqColor + '12' }]}
                  haptic
                >
                  <MaterialCommunityIcons name="repeat" size={14} color={freqColor} />
                </PressableScale>
              </View>
            );
          })}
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
    flex: 1,
    marginLeft: spacing.sm,
  },
  dismissButton: {
    margin: 0,
    marginRight: -spacing.sm,
  },
  patternRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
  },
  freqBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  patternText: {
    flex: 1,
    gap: 1,
  },
  makeRecurring: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
