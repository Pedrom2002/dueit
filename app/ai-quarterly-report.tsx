import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Stack } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { GlassCard } from '@/src/components/GlassCard';
import { useQuarterlyReport } from '@/src/hooks/useAIAssistant';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';

const SECTION_CONFIG = [
  {
    key: 'patterns',
    icon: 'chart-timeline-variant',
    color: colors.primary,
    titleKey: 'aiAssistant.quarterlyPatterns',
  },
  {
    key: 'burnoutRisks',
    icon: 'alert-circle-outline',
    color: colors.warning,
    titleKey: 'aiAssistant.quarterlyBurnout',
  },
  {
    key: 'recommendations',
    icon: 'lightbulb-on-outline',
    color: colors.success,
    titleKey: 'aiAssistant.quarterlyRecommendations',
  },
] as const;

export default function AIQuarterlyReportScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const { generate, report, isGenerating } = useQuarterlyReport();

  const handleGenerate = () => {
    generate({
      period: 'Q1 2026',
      totalTasks: 0,
      fairnessScores: [],
      categoryBreakdown: [],
      avgCompletionDays: 0,
      overdueRate: 0,
      topRecurring: [],
    });
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: t('aiAssistant.quarterlyTitle'),
          headerStyle: { backgroundColor: theme.colors.background },
        }}
      />
      <ScrollView
        style={[styles.screen, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.xxxl }]}
      >
        {!report ? (
          <Animated.View entering={FadeInDown.duration(400)}>
            <GlassCard style={styles.heroCard}>
              <View style={[styles.iconCircleLg, { backgroundColor: colors.amber + '15' }]}>
                <MaterialCommunityIcons name="file-chart-outline" size={32} color={colors.amber} />
              </View>
              <Text
                variant="titleMedium"
                style={{ color: theme.colors.onSurface, fontWeight: '600', marginTop: spacing.md }}
              >
                {t('aiAssistant.quarterlyTitle')}
              </Text>
              <Text
                variant="bodySmall"
                style={{
                  color: theme.colors.onSurfaceVariant,
                  textAlign: 'center',
                  marginTop: spacing.xs,
                }}
              >
                {t('aiAssistant.quarterlyEmpty')}
              </Text>
              <Button
                mode="contained"
                onPress={handleGenerate}
                loading={isGenerating}
                disabled={isGenerating}
                icon="auto-fix"
                style={styles.generateBtn}
                contentStyle={styles.generateContent}
                labelStyle={{ fontWeight: '600' }}
              >
                {t('aiAssistant.quarterlyTitle')}
              </Button>
            </GlassCard>
          </Animated.View>
        ) : (
          <>
            {/* Summary narrative */}
            <Animated.View entering={FadeInDown.duration(350)}>
              <GlassCard>
                <View style={styles.sectionHeader}>
                  <View style={[styles.iconCircle, { backgroundColor: colors.amber + '15' }]}>
                    <MaterialCommunityIcons
                      name="file-chart-outline"
                      size={20}
                      color={colors.amber}
                    />
                  </View>
                  <Text
                    variant="labelLarge"
                    style={{ color: theme.colors.onSurface, fontWeight: '600' }}
                  >
                    {t('aiAssistant.quarterlyTitle')}
                  </Text>
                </View>
                <Text
                  variant="bodyMedium"
                  style={{ color: theme.colors.onSurface, lineHeight: 21, marginTop: spacing.md }}
                >
                  {report.summary}
                </Text>
              </GlassCard>
            </Animated.View>

            {/* Sections */}
            {SECTION_CONFIG.map((section, sIdx) => {
              const items = report[section.key];
              if (!items || items.length === 0) return null;
              return (
                <Animated.View
                  key={section.key}
                  entering={FadeInDown.duration(350).delay(100 + sIdx * 80)}
                >
                  <View
                    style={[
                      styles.listCard,
                      {
                        backgroundColor: theme.dark ? colors.dark.surfaceElevated : '#FFFFFF',
                        borderColor: theme.dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
                      },
                    ]}
                  >
                    <View style={[styles.listHeader, { backgroundColor: section.color + '08' }]}>
                      <MaterialCommunityIcons
                        name={section.icon as keyof typeof MaterialCommunityIcons.glyphMap}
                        size={16}
                        color={section.color}
                      />
                      <Text
                        variant="labelLarge"
                        style={{ color: section.color, fontWeight: '600' }}
                      >
                        {t(section.titleKey)}
                      </Text>
                    </View>
                    {items.map((item, i) => (
                      <View
                        key={i}
                        style={[
                          styles.listItem,
                          i < items.length - 1 && {
                            borderBottomWidth: StyleSheet.hairlineWidth,
                            borderBottomColor: theme.dark
                              ? 'rgba(255,255,255,0.04)'
                              : 'rgba(0,0,0,0.04)',
                          },
                        ]}
                      >
                        <View style={[styles.bulletDot, { backgroundColor: section.color }]} />
                        <Text
                          variant="bodyMedium"
                          style={{ color: theme.colors.onSurface, flex: 1, lineHeight: 20 }}
                        >
                          {item}
                        </Text>
                      </View>
                    ))}
                  </View>
                </Animated.View>
              );
            })}

            <Button
              mode="outlined"
              onPress={handleGenerate}
              icon="refresh"
              loading={isGenerating}
              style={styles.resetBtn}
            >
              {t('aiAssistant.quarterlyTitle')}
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
