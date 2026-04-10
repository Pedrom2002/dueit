import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';
import { SwipeableTabView } from '@/src/components/SwipeableTabView';
import { PressableScale } from '@/src/components/PressableScale';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

type MoreRoute =
  | '/more/calendar'
  | '/more/shopping'
  | '/more/notes'
  | '/more/stats'
  | '/more/retrospective'
  | '/more/inventory'
  | '/ai-chat'
  | '/ai-menu'
  | '/ai-shopping'
  | '/ai-monthly-insights'
  | '/ai-quarterly-report';

interface HubCard {
  key: string;
  icon: IconName;
  labelKey: string;
  descKey?: string;
  color: string;
  route: MoreRoute;
}

const utilityCards: HubCard[] = [
  {
    key: 'calendar',
    icon: 'calendar-month',
    labelKey: 'more.calendar',
    color: colors.primary,
    route: '/more/calendar',
  },
  {
    key: 'shopping',
    icon: 'cart-outline',
    labelKey: 'more.shopping',
    color: colors.secondary,
    route: '/more/shopping',
  },
  {
    key: 'notes',
    icon: 'note-text-outline',
    labelKey: 'more.notes',
    color: colors.amber,
    route: '/more/notes',
  },
  {
    key: 'stats',
    icon: 'heart-outline',
    labelKey: 'more.stats',
    color: '#9B59B6',
    route: '/more/stats',
  },
  {
    key: 'retrospective',
    icon: 'chart-timeline-variant',
    labelKey: 'more.retrospective',
    color: colors.indigo,
    route: '/more/retrospective',
  },
  {
    key: 'inventory',
    icon: 'package-variant',
    labelKey: 'more.inventory',
    color: colors.amber,
    route: '/more/inventory',
  },
];

const aiCards: HubCard[] = [
  {
    key: 'ai-chat',
    icon: 'robot-happy-outline',
    labelKey: 'aiAssistant.chatTitle',
    color: colors.primary,
    route: '/ai-chat',
  },
  {
    key: 'ai-menu',
    icon: 'silverware-fork-knife',
    labelKey: 'aiAssistant.menuTitle',
    color: colors.success,
    route: '/ai-menu',
  },
  {
    key: 'ai-shopping',
    icon: 'cart-heart',
    labelKey: 'aiAssistant.smartShoppingTitle',
    color: colors.secondary,
    route: '/ai-shopping',
  },
  {
    key: 'ai-monthly',
    icon: 'chart-arc',
    labelKey: 'aiAssistant.monthlyInsightsTitle',
    color: colors.indigo,
    route: '/ai-monthly-insights',
  },
  {
    key: 'ai-quarterly',
    icon: 'file-chart-outline',
    labelKey: 'aiAssistant.quarterlyTitle',
    color: colors.amber,
    route: '/ai-quarterly-report',
  },
];

function CardGrid({ cards, startDelay = 0 }: { cards: HubCard[]; startDelay?: number }) {
  const theme = useTheme();
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <View style={styles.grid}>
      {cards.map((card, i) => (
        <Animated.View
          key={card.key}
          entering={FadeInDown.duration(300).delay(startDelay + i * 50)}
          style={styles.cardWrapper}
        >
          <PressableScale
            onPress={() => router.push(card.route)}
            accessibilityRole="button"
            accessibilityLabel={t(card.labelKey)}
            style={[
              styles.card,
              {
                backgroundColor: theme.dark ? colors.dark.surfaceElevated : '#FFFFFF',
                borderColor: theme.dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
              },
            ]}
            haptic
          >
            <View style={[styles.iconCircle, { backgroundColor: card.color + '15' }]}>
              <MaterialCommunityIcons name={card.icon} size={28} color={card.color} />
            </View>
            <Text
              variant="titleSmall"
              style={{ color: theme.colors.onSurface, marginTop: spacing.sm, textAlign: 'center' }}
              numberOfLines={2}
            >
              {t(card.labelKey)}
            </Text>
          </PressableScale>
        </Animated.View>
      ))}
    </View>
  );
}

export default function MoreScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const [aiExpanded, setAiExpanded] = useState(false);

  return (
    <SwipeableTabView tabIndex={2}>
      <ScrollView
        style={[styles.screen, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top, paddingBottom: insets.bottom + spacing.xxxl },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Page title */}
        <Text
          variant="headlineLarge"
          style={[styles.title, { color: theme.colors.onBackground }]}
          accessibilityRole="header"
        >
          {t('more.title')}
        </Text>

        {/* Utilities Section (first) */}
        <Animated.View entering={FadeInDown.duration(300)} style={styles.sectionHeader}>
          <View
            style={[
              styles.sectionIconCircle,
              { backgroundColor: theme.colors.onSurfaceVariant + '15' },
            ]}
          >
            <MaterialCommunityIcons name="tools" size={16} color={theme.colors.onSurfaceVariant} />
          </View>
          <Text variant="labelLarge" style={{ color: theme.colors.onSurfaceVariant }}>
            {t('more.utilities')}
          </Text>
          <View
            style={[
              styles.sectionLine,
              { backgroundColor: theme.dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' },
            ]}
          />
        </Animated.View>
        <CardGrid cards={utilityCards} startDelay={50} />

        {/* AI Assistant button */}
        <Animated.View
          entering={FadeInDown.duration(300).delay(250)}
          style={styles.aiButtonContainer}
        >
          <PressableScale
            onPress={() => setAiExpanded((prev) => !prev)}
            accessibilityRole="button"
            accessibilityLabel={t('aiAssistant.sectionTitle')}
            accessibilityState={{ expanded: aiExpanded }}
            style={[
              styles.aiButton,
              {
                backgroundColor: theme.dark ? colors.dark.surfaceElevated : '#FFFFFF',
                borderColor: colors.primary + '25',
              },
            ]}
            haptic
          >
            <View style={[styles.aiButtonIcon, { backgroundColor: colors.primary + '12' }]}>
              <MaterialCommunityIcons name="auto-fix" size={22} color={colors.primary} />
            </View>
            <View style={styles.aiButtonText}>
              <Text
                variant="titleSmall"
                style={{ color: theme.colors.onSurface, fontWeight: '600' }}
              >
                {t('aiAssistant.sectionTitle')}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {t('aiAssistant.sectionSubtitle')}
              </Text>
            </View>
            <MaterialCommunityIcons
              name={aiExpanded ? 'chevron-up' : 'chevron-down'}
              size={22}
              color={theme.colors.onSurfaceVariant}
            />
          </PressableScale>
        </Animated.View>

        {/* AI Cards (expandable) */}
        {aiExpanded && (
          <Animated.View entering={FadeInDown.duration(300)} exiting={FadeOutUp.duration(200)}>
            <CardGrid cards={aiCards} startDelay={0} />
          </Animated.View>
        )}
      </ScrollView>
    </SwipeableTabView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingBottom: spacing.xxxl },
  title: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    marginTop: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  sectionIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionLine: {
    flex: 1,
    height: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  cardWrapper: {
    width: '47%',
    flexGrow: 1,
  },
  card: {
    flex: 1,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.md,
    ...elevation.sm,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiButtonContainer: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  aiButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    gap: spacing.md,
    ...elevation.sm,
  },
  aiButtonIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiButtonText: {
    flex: 1,
    gap: 1,
  },
});
