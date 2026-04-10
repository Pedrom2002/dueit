import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';
import { GlassCard } from './GlassCard';
import { useRedistribution } from '@/src/hooks/useAIAssistant';
import { colors, spacing, borderRadius } from '@/src/theme';
import type { RedistributionSuggestion } from '@/src/services/aiAssistantService';

function SwapRow({ item }: { item: RedistributionSuggestion }) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.swapRow,
        {
          backgroundColor: theme.dark ? 'rgba(255,255,255,0.03)' : 'rgba(99,102,241,0.04)',
          borderColor: theme.dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
        },
      ]}
    >
      <View style={styles.swapContent}>
        <Text
          variant="bodyMedium"
          style={{ color: theme.colors.onSurface, fontWeight: '600' }}
          numberOfLines={1}
        >
          {item.taskTitle}
        </Text>
        <View style={styles.swapArrow}>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
            {item.currentAssignee}
          </Text>
          <MaterialCommunityIcons name="arrow-right" size={14} color={colors.primary} />
          <Text variant="bodySmall" style={{ color: colors.primary, fontWeight: '600' }}>
            {item.suggestedAssignee}
          </Text>
        </View>
        <Text
          variant="bodySmall"
          style={{ color: theme.colors.onSurfaceVariant, marginTop: 2, lineHeight: 16 }}
          numberOfLines={2}
        >
          {item.reason}
        </Text>
      </View>
    </View>
  );
}

export function RedistributionCard() {
  const { t } = useTranslation();
  const theme = useTheme();
  const { suggest, suggestions, isLoading } = useRedistribution();

  if (suggestions.length === 0 && !isLoading) {
    return (
      <Animated.View
        entering={FadeInDown.duration(400).delay(300)}
        exiting={FadeOutUp.duration(250)}
      >
        <GlassCard style={styles.card}>
          <View style={[styles.accentBar, { backgroundColor: colors.primary }]} />
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={[styles.iconCircle, { backgroundColor: colors.primary + '15' }]}>
                <MaterialCommunityIcons name="swap-horizontal" size={20} color={colors.primary} />
              </View>
              <View style={styles.titleContainer}>
                <Text
                  variant="labelLarge"
                  style={{ color: theme.colors.onSurface, fontWeight: '600' }}
                >
                  {t('aiAssistant.redistributionTitle')}
                </Text>
              </View>
            </View>
            <Button
              mode="contained"
              onPress={() => suggest()}
              loading={isLoading}
              icon="auto-fix"
              style={styles.generateBtn}
              labelStyle={{ fontWeight: '600' }}
            >
              {t('aiAssistant.redistributionTitle')}
            </Button>
          </View>
        </GlassCard>
      </Animated.View>
    );
  }

  return (
    <Animated.View entering={FadeInDown.duration(400).delay(300)} exiting={FadeOutUp.duration(250)}>
      <GlassCard style={styles.card}>
        <View style={[styles.accentBar, { backgroundColor: colors.primary }]} />
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={[styles.iconCircle, { backgroundColor: colors.primary + '15' }]}>
              <MaterialCommunityIcons name="swap-horizontal" size={20} color={colors.primary} />
            </View>
            <Text
              variant="labelLarge"
              style={{ color: theme.colors.onSurface, fontWeight: '600', flex: 1 }}
            >
              {t('aiAssistant.redistributionTitle')}
            </Text>
          </View>

          {suggestions.map((item, i) => (
            <SwapRow key={i} item={item} />
          ))}

          <Button
            mode="contained"
            icon="check"
            style={styles.applyBtn}
            labelStyle={{ fontWeight: '600' }}
            onPress={() => {}}
          >
            {t('aiAssistant.redistributionApply')}
          </Button>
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
    gap: spacing.sm,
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
  },
  swapRow: {
    borderRadius: borderRadius.md,
    borderWidth: 1,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  swapContent: {
    gap: 2,
  },
  swapArrow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: 2,
  },
  generateBtn: {
    borderRadius: borderRadius.md,
  },
  applyBtn: {
    borderRadius: borderRadius.md,
    marginTop: spacing.xs,
  },
});
