import React, { useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Pressable } from 'react-native';
import { Text, IconButton, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import Animated, { FadeInDown, FadeOutUp, LinearTransition } from 'react-native-reanimated';
import { useReducedMotion } from '@/src/hooks/useReducedMotion';
import { useBurnoutDetection } from '@/src/hooks/useBurnoutDetection';
import {
  isDismissed,
  dismissBurnoutAlert,
  type BurnoutAnalysis,
  type BurnoutAIRecommendation,
  type BurnoutSignal,
} from '@/src/services/burnoutDetectionService';
import { useAuthStore, selectUser, selectPartner } from '@/src/stores/authStore';
import { GlassCard } from './GlassCard';
import { colors, spacing, borderRadius, risk as riskTokens } from '@/src/theme';

// ── Empathetic risk theming — built from `risk` tokens in src/theme/tokens.ts

const RISK_ICONS = {
  moderate: 'heart-pulse',
  high: 'alert-decagram-outline',
  critical: 'alert-circle',
} as const;

type ActiveRiskLevel = 'moderate' | 'high' | 'critical';

function getRiskTheme(level: ActiveRiskLevel, isDark: boolean) {
  const tokens = riskTokens[level];
  return {
    accent: tokens.accent,
    accentBg: isDark ? tokens.accentBg.dark : tokens.accentBg.light,
    iconBg: isDark ? tokens.iconBg.dark : tokens.iconBg.light,
    icon: RISK_ICONS[level] as 'heart-pulse' | 'alert-decagram-outline' | 'alert-circle',
  };
}

const SIGNAL_ICONS: Record<string, string> = {
  volume_overload: 'scale-unbalanced',
  priority_concentration: 'fire',
  mental_load_imbalance: 'head-cog-outline',
  velocity_drop: 'trending-down',
  overdue_accumulation: 'clock-alert-outline',
  no_rest_days: 'coffee-off-outline',
  late_night_pattern: 'weather-night',
  backlog_pressure: 'inbox-arrow-up-outline',
};

// ── Signal row ───────────────────────────────────────────────────────────

function SignalRow({ signal, accentColor }: { signal: BurnoutSignal; accentColor: string }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const icon = SIGNAL_ICONS[signal.id] ?? 'alert-outline';
  const barWidth = Math.max(8, Math.round(signal.score * 100));
  // Map score to color: low=accent(muted), mid=amber, high=red
  const barColor =
    signal.score >= 0.7 ? colors.error : signal.score >= 0.5 ? colors.warning : accentColor;

  return (
    <View
      style={styles.signalRow}
      accessibilityLabel={
        t(`burnout.signal_${signal.id}` as never) +
        ': ' +
        t(`burnout.signal_${signal.id}_desc` as never, signal.data as never)
      }
    >
      <View style={[styles.signalIconCircle, { backgroundColor: barColor + '15' }]}>
        <MaterialCommunityIcons name={icon as never} size={14} color={barColor} />
      </View>
      <View style={styles.signalInfo}>
        <Text variant="bodySmall" style={{ color: theme.colors.onSurface, fontWeight: '500' }}>
          {t(`burnout.signal_${signal.id}` as never)}
        </Text>
        <Text
          variant="bodySmall"
          style={{ color: theme.colors.onSurfaceVariant, fontSize: 11, lineHeight: 15 }}
        >
          {String(t(`burnout.signal_${signal.id}_desc` as never, signal.data as never))}
        </Text>
      </View>
      {/* Mini progress bar */}
      <View style={styles.signalBarContainer}>
        <View
          style={[
            styles.signalBarTrack,
            { backgroundColor: theme.dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)' },
          ]}
        >
          <View
            style={[
              styles.signalBarFill,
              { width: `${barWidth}%` as never, backgroundColor: barColor },
            ]}
          />
        </View>
      </View>
    </View>
  );
}

// ── Recommendation row ───────────────────────────────────────────────────

function RecommendationRow({
  text,
  index,
  accentColor,
}: {
  text: string;
  index: number;
  accentColor: string;
}) {
  const theme = useTheme();
  return (
    <View style={styles.recRow}>
      <View style={[styles.recBullet, { backgroundColor: accentColor + '20' }]}>
        <Text variant="labelSmall" style={{ color: accentColor, fontWeight: '700', fontSize: 10 }}>
          {index + 1}
        </Text>
      </View>
      <Text variant="bodySmall" style={{ color: theme.colors.onSurface, flex: 1, lineHeight: 18 }}>
        {text}
      </Text>
    </View>
  );
}

// ── Inner alert content ──────────────────────────────────────────────────

interface BurnoutAlertInnerProps {
  myAnalysis: BurnoutAnalysis;
  partnerAnalysis: BurnoutAnalysis | null;
  aiRecommendation: BurnoutAIRecommendation | null;
  isLoadingAI: boolean;
}

function BurnoutAlertInner({
  myAnalysis,
  partnerAnalysis,
  aiRecommendation,
  isLoadingAI,
}: BurnoutAlertInnerProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const user = useAuthStore(selectUser);
  const partner = useAuthStore(selectPartner);
  const [expanded, setExpanded] = useState(false);
  const [localDismissed, setLocalDismissed] = useState(false);
  const reduceMotion = useReducedMotion();

  if (!user?.id) return null;
  if (myAnalysis.riskLevel === 'low') return null;
  if (myAnalysis.riskLevel !== 'critical' && (isDismissed(user.id) || localDismissed)) return null;

  const level = myAnalysis.riskLevel as ActiveRiskLevel;
  const riskTheme = getRiskTheme(level, theme.dark);
  const isCritical = level === 'critical';

  const handleDismiss = () => {
    if (!isCritical && user?.id) {
      dismissBurnoutAlert(user.id);
      setLocalDismissed(true);
    }
  };

  return (
    <Animated.View
      entering={reduceMotion ? undefined : FadeInDown.duration(500).delay(300)}
      exiting={FadeOutUp.duration(300)}
      layout={LinearTransition.duration(300)}
    >
      <GlassCard style={styles.card}>
        {/* Accent bar */}
        <View style={[styles.accentBar, { backgroundColor: riskTheme.accent }]} />

        <View style={styles.cardContent}>
          {/* Header: icon circle + title + actions */}
          <View style={styles.header}>
            <View style={[styles.iconCircle, { backgroundColor: riskTheme.iconBg }]}>
              <MaterialCommunityIcons
                name={riskTheme.icon as never}
                size={22}
                color={riskTheme.accent}
              />
            </View>

            <View style={styles.titleBlock}>
              <Text
                variant="titleSmall"
                style={{ color: theme.colors.onSurface, fontWeight: '600' }}
              >
                {t('burnout.title')}
              </Text>
              <View style={styles.levelRow}>
                <View style={[styles.levelPill, { backgroundColor: riskTheme.accentBg }]}>
                  <View style={[styles.levelDot, { backgroundColor: riskTheme.accent }]} />
                  <Text
                    variant="labelSmall"
                    style={{ color: riskTheme.accent, fontWeight: '600', fontSize: 10 }}
                  >
                    {t(`burnout.risk_${level}` as never)}
                  </Text>
                </View>
                {/* AI badge */}
                {aiRecommendation && (
                  <View style={styles.aiBadge}>
                    <MaterialCommunityIcons name="auto-fix" size={10} color={colors.primary} />
                    <Text
                      variant="labelSmall"
                      style={{ color: colors.primary, fontSize: 9, marginLeft: 2 }}
                    >
                      AI
                    </Text>
                  </View>
                )}
              </View>
            </View>

            <View style={styles.headerActions}>
              {!isCritical && (
                <IconButton
                  icon="close"
                  size={16}
                  onPress={handleDismiss}
                  style={styles.compactButton}
                  iconColor={theme.colors.onSurfaceVariant}
                  accessibilityLabel={t('burnout.dismiss')}
                />
              )}
            </View>
          </View>

          {/* Summary text */}
          <Text
            variant="bodyMedium"
            style={[styles.summaryText, { color: theme.colors.onSurfaceVariant }]}
          >
            {aiRecommendation?.summary ?? t('burnout.defaultSummary')}
          </Text>

          {/* Partner risk mini-badge */}
          {partnerAnalysis &&
            partnerAnalysis.riskLevel !== 'low' &&
            (() => {
              const partnerTheme = getRiskTheme(
                partnerAnalysis.riskLevel as ActiveRiskLevel,
                theme.dark,
              );
              return (
                <View style={[styles.partnerBadge, { backgroundColor: partnerTheme.accentBg }]}>
                  <MaterialCommunityIcons
                    name="account-heart-outline"
                    size={13}
                    color={partnerTheme.accent}
                  />
                  <Text
                    variant="labelSmall"
                    style={{ color: partnerTheme.accent, marginLeft: 4, fontSize: 11 }}
                  >
                    {t('burnout.partnerRisk', {
                      name: partner?.displayName ?? t('assignment.partner'),
                      level: t(`burnout.risk_${partnerAnalysis.riskLevel}` as never),
                    })}
                  </Text>
                </View>
              );
            })()}

          {/* Expand/collapse toggle */}
          <Pressable
            style={styles.expandToggle}
            onPress={() => setExpanded(!expanded)}
            accessibilityLabel={expanded ? t('common.close') : t('burnout.showDetails')}
            accessibilityRole="button"
          >
            <Text variant="labelSmall" style={{ color: riskTheme.accent, fontWeight: '500' }}>
              {expanded ? t('common.close') : t('burnout.showDetails')}
            </Text>
            <MaterialCommunityIcons
              name={expanded ? 'chevron-up' : 'chevron-down'}
              size={16}
              color={riskTheme.accent}
            />
          </Pressable>

          {/* Expanded details */}
          {expanded && (
            <Animated.View
              entering={reduceMotion ? undefined : FadeInDown.duration(250)}
              style={styles.details}
            >
              {/* Signals */}
              {myAnalysis.triggeredSignals.length > 0 && (
                <View style={styles.section}>
                  <Text
                    variant="labelMedium"
                    style={[styles.sectionTitle, { color: theme.colors.onSurface }]}
                    accessibilityRole="header"
                  >
                    {t('burnout.activeSignals')}
                  </Text>
                  {myAnalysis.triggeredSignals
                    .sort((a, b) => b.score - a.score)
                    .map((signal) => (
                      <SignalRow key={signal.id} signal={signal} accentColor={riskTheme.accent} />
                    ))}
                </View>
              )}

              {/* AI Recommendations */}
              {aiRecommendation && (
                <View style={styles.section}>
                  <View style={styles.sectionTitleRow}>
                    <MaterialCommunityIcons name="creation" size={14} color={colors.primary} />
                    <Text
                      variant="labelMedium"
                      style={[
                        styles.sectionTitle,
                        { color: theme.colors.onSurface, marginLeft: 5 },
                      ]}
                      accessibilityRole="header"
                    >
                      {t('burnout.recommendations')}
                    </Text>
                  </View>
                  {aiRecommendation.recommendations.map((rec, i) => (
                    <RecommendationRow
                      key={i}
                      text={rec}
                      index={i}
                      accentColor={riskTheme.accent}
                    />
                  ))}

                  {/* Conversation starter — token-backed, higher alpha in dark
                      mode so it remains legible on Slate 900 backgrounds. */}
                  {aiRecommendation.conversationStarter && (
                    <View
                      style={[
                        styles.starterBox,
                        {
                          backgroundColor: theme.dark
                            ? 'rgba(99, 102, 241, 0.18)'
                            : 'rgba(99, 102, 241, 0.08)',
                        },
                      ]}
                    >
                      <MaterialCommunityIcons
                        name="chat-processing-outline"
                        size={16}
                        color={colors.primary}
                        style={{ marginTop: 1 }}
                      />
                      <View style={styles.starterContent}>
                        <Text
                          variant="labelSmall"
                          style={{ color: colors.primary, fontWeight: '500', marginBottom: 2 }}
                        >
                          {t('burnout.conversationStarter')}
                        </Text>
                        <Text
                          variant="bodySmall"
                          style={{
                            color: theme.colors.onSurfaceVariant,
                            fontStyle: 'italic',
                            lineHeight: 18,
                          }}
                        >
                          &ldquo;{aiRecommendation.conversationStarter}&rdquo;
                        </Text>
                      </View>
                    </View>
                  )}
                </View>
              )}

              {/* Loading AI */}
              {isLoadingAI && !aiRecommendation && (
                <View style={styles.loadingRow}>
                  <ActivityIndicator size="small" color={colors.primary} />
                  <Text
                    variant="bodySmall"
                    style={{ color: theme.colors.onSurfaceVariant, marginLeft: spacing.sm }}
                  >
                    {t('burnout.loadingAI')}
                  </Text>
                </View>
              )}
            </Animated.View>
          )}
        </View>
      </GlassCard>
    </Animated.View>
  );
}

// ── Public wrapper ───────────────────────────────────────────────────────

export function BurnoutAlertCard() {
  const { myAnalysis, partnerAnalysis, aiRecommendation, isLoadingAI, isInsufficient } =
    useBurnoutDetection();

  if (isInsufficient || !myAnalysis || myAnalysis.riskLevel === 'low') return null;

  return (
    <BurnoutAlertInner
      myAnalysis={myAnalysis}
      partnerAnalysis={partnerAnalysis}
      aiRecommendation={aiRecommendation}
      isLoadingAI={isLoadingAI}
    />
  );
}

// ── Styles ───────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.lg,
    padding: 0,
    overflow: 'hidden',
  },
  accentBar: {
    height: 3,
    borderTopLeftRadius: borderRadius.lg,
    borderTopRightRadius: borderRadius.lg,
  },
  cardContent: {
    padding: spacing.lg,
  },

  // ── Header ──
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleBlock: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  levelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 3,
  },
  levelPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    gap: 4,
  },
  levelDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  aiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 6,
    // backgroundColor set inline from risk tokens (theme-aware)
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  compactButton: {
    margin: 0,
    marginRight: -spacing.xs,
  },

  // ── Summary ──
  summaryText: {
    lineHeight: 20,
    marginLeft: 40 + spacing.sm, // align with title (icon width + gap)
    marginBottom: spacing.sm,
  },

  // ── Partner badge ──
  partnerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 40 + spacing.sm,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },

  // ── Expand toggle ──
  expandToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginLeft: 40 + spacing.sm,
    gap: 2,
    paddingVertical: 4,
    // Min 44px touch target height
    minHeight: 44,
    justifyContent: 'center',
  },

  // ── Details ──
  details: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(0,0,0,0.06)',
    gap: spacing.lg,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 2,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },

  // ── Signals ──
  signalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: 6,
  },
  signalIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  signalInfo: {
    flex: 1,
    gap: 1,
  },
  signalBarContainer: {
    width: 48,
    alignItems: 'flex-end',
  },
  signalBarTrack: {
    width: '100%',
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  signalBarFill: {
    height: '100%',
    borderRadius: 2,
  },

  // ── Recommendations ──
  recRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    paddingVertical: 3,
  },
  recBullet: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 1,
  },

  // ── Conversation starter ──
  starterBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginTop: spacing.xs,
    gap: spacing.sm,
  },
  starterContent: {
    flex: 1,
  },

  // ── Loading ──
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
});
