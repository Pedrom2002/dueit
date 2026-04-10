import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Stack } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { GlassCard } from '@/src/components/GlassCard';
import { useMonthlyInsights } from '@/src/hooks/useAIAssistant';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';

export default function AIMonthlyInsightsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const { generate, insights, isLoading } = useMonthlyInsights();

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: t('aiAssistant.monthlyInsightsTitle'),
          headerStyle: { backgroundColor: theme.colors.background },
        }}
      />
      <ScrollView
        style={[styles.screen, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.xxxl }]}
      >
        {!insights ? (
          <Animated.View entering={FadeInDown.duration(400)}>
            <GlassCard style={styles.heroCard}>
              <View style={[styles.iconCircleLg, { backgroundColor: colors.indigo + '15' }]}>
                <MaterialCommunityIcons name="chart-arc" size={32} color={colors.indigo} />
              </View>
              <Text
                variant="titleMedium"
                style={{ color: theme.colors.onSurface, fontWeight: '600', marginTop: spacing.md }}
              >
                {t('aiAssistant.monthlyInsightsTitle')}
              </Text>
              <Text
                variant="bodySmall"
                style={{
                  color: theme.colors.onSurfaceVariant,
                  textAlign: 'center',
                  marginTop: spacing.xs,
                }}
              >
                {t('aiAssistant.monthlyInsightsEmpty')}
              </Text>
              <Button
                mode="contained"
                onPress={() => generate()}
                loading={isLoading}
                disabled={isLoading}
                icon="auto-fix"
                style={styles.generateBtn}
                contentStyle={styles.generateContent}
                labelStyle={{ fontWeight: '600' }}
              >
                {t('aiAssistant.monthlyInsightsTitle')}
              </Button>
            </GlassCard>
          </Animated.View>
        ) : (
          <>
            {/* Narrative */}
            <Animated.View entering={FadeInDown.duration(350)}>
              <GlassCard>
                <View style={styles.sectionHeader}>
                  <View style={[styles.iconCircle, { backgroundColor: colors.indigo + '15' }]}>
                    <MaterialCommunityIcons name="chart-arc" size={20} color={colors.indigo} />
                  </View>
                  <Text
                    variant="labelLarge"
                    style={{ color: theme.colors.onSurface, fontWeight: '600' }}
                  >
                    {t('aiAssistant.monthlyInsightsTitle')}
                  </Text>
                </View>
                <Text
                  variant="bodyMedium"
                  style={{ color: theme.colors.onSurface, lineHeight: 21, marginTop: spacing.sm }}
                >
                  {insights.narrative}
                </Text>
              </GlassCard>
            </Animated.View>

            {/* Insights list */}
            {insights.insights.length > 0 && (
              <Animated.View entering={FadeInDown.duration(350).delay(100)}>
                <View
                  style={[
                    styles.listCard,
                    {
                      backgroundColor: theme.dark ? colors.dark.surfaceElevated : '#FFFFFF',
                      borderColor: theme.dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
                    },
                  ]}
                >
                  <View style={[styles.listHeader, { backgroundColor: colors.primary + '08' }]}>
                    <MaterialCommunityIcons
                      name="lightbulb-outline"
                      size={16}
                      color={colors.primary}
                    />
                    <Text variant="labelLarge" style={{ color: colors.primary, fontWeight: '600' }}>
                      Insights
                    </Text>
                  </View>
                  {insights.insights.map((insight, i) => (
                    <View
                      key={i}
                      style={[
                        styles.listItem,
                        i < insights.insights.length - 1 && {
                          borderBottomWidth: StyleSheet.hairlineWidth,
                          borderBottomColor: theme.dark
                            ? 'rgba(255,255,255,0.04)'
                            : 'rgba(0,0,0,0.04)',
                        },
                      ]}
                    >
                      <View style={[styles.bulletDot, { backgroundColor: colors.primary }]} />
                      <Text
                        variant="bodyMedium"
                        style={{ color: theme.colors.onSurface, flex: 1, lineHeight: 20 }}
                      >
                        {insight}
                      </Text>
                    </View>
                  ))}
                </View>
              </Animated.View>
            )}

            {/* Goals */}
            {insights.goals.length > 0 && (
              <Animated.View entering={FadeInDown.duration(350).delay(200)}>
                <View
                  style={[
                    styles.listCard,
                    {
                      backgroundColor: theme.dark ? colors.dark.surfaceElevated : '#FFFFFF',
                      borderColor: theme.dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
                    },
                  ]}
                >
                  <View style={[styles.listHeader, { backgroundColor: colors.success + '08' }]}>
                    <MaterialCommunityIcons name="target" size={16} color={colors.success} />
                    <Text variant="labelLarge" style={{ color: colors.success, fontWeight: '600' }}>
                      {t('aiAssistant.monthlyInsightsGoals')}
                    </Text>
                  </View>
                  {insights.goals.map((goal, i) => (
                    <View
                      key={i}
                      style={[
                        styles.listItem,
                        i < insights.goals.length - 1 && {
                          borderBottomWidth: StyleSheet.hairlineWidth,
                          borderBottomColor: theme.dark
                            ? 'rgba(255,255,255,0.04)'
                            : 'rgba(0,0,0,0.04)',
                        },
                      ]}
                    >
                      <View style={[styles.bulletDot, { backgroundColor: colors.success }]} />
                      <Text
                        variant="bodyMedium"
                        style={{ color: theme.colors.onSurface, flex: 1, lineHeight: 20 }}
                      >
                        {goal}
                      </Text>
                    </View>
                  ))}
                </View>
              </Animated.View>
            )}

            {/* Regenerate */}
            <Button
              mode="outlined"
              onPress={() => generate()}
              icon="refresh"
              loading={isLoading}
              style={styles.resetBtn}
            >
              {t('aiAssistant.monthlyInsightsTitle')}
            </Button>
          </>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.md },
  heroCard: { alignItems: 'center' },
  iconCircleLg: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  generateBtn: {
    width: '100%',
    borderRadius: borderRadius.md,
    marginTop: spacing.xl,
  },
  generateContent: { paddingVertical: spacing.xs },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listCard: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
    ...elevation.sm,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 7,
  },
  resetBtn: {
    borderRadius: borderRadius.md,
    marginTop: spacing.sm,
  },
});
