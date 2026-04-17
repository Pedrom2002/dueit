import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Dimensions, Pressable } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInRight,
  SlideOutLeft,
  SlideInLeft,
  SlideOutRight,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withSpring,
  interpolate,
} from 'react-native-reanimated';
import { useUIStore, type OnboardingMode } from '@/src/stores/uiStore';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const CATEGORIES = [
  { id: 'home', icon: 'home-outline' as const, key: 'categoryHome' },
  { id: 'kids', icon: 'baby-face-outline' as const, key: 'categoryKids' },
  { id: 'car', icon: 'car-outline' as const, key: 'categoryCar' },
  { id: 'finances', icon: 'cash-multiple' as const, key: 'categoryFinances' },
  { id: 'health', icon: 'heart-outline' as const, key: 'categoryHealth' },
  { id: 'leisure', icon: 'party-popper' as const, key: 'categoryLeisure' },
] as const;

type Step = 0 | 1 | 2 | 3;

export default function OnboardingScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const router = useRouter();

  const completeOnboarding = useUIStore((s) => s.completeOnboarding);
  const setOnboardingMode = useUIStore((s) => s.setOnboardingMode);
  const setOnboardingCategories = useUIStore((s) => s.setOnboardingCategories);
  const persistedStep = useUIStore((s) => s.onboardingStep);
  const setOnboardingStep = useUIStore((s) => s.setOnboardingStep);
  const persistedMode = useUIStore((s) => s.onboardingMode);
  const persistedCategories = useUIStore((s) => s.onboardingCategories);

  const pulseScale = useSharedValue(1);
  const parallaxProgress = useSharedValue(0);

  React.useEffect(() => {
    pulseScale.value = withRepeat(
      withSequence(withTiming(1.05, { duration: 2000 }), withTiming(1, { duration: 2000 })),
      -1,
    );
  }, [pulseScale]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  // Parallax background orbs that shift with each step
  const orb1Style = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(parallaxProgress.value, [0, 3], [-60, 80]) },
      { translateY: interpolate(parallaxProgress.value, [0, 3], [0, -120]) },
      { scale: interpolate(parallaxProgress.value, [0, 1, 2, 3], [1, 1.2, 0.9, 1.1]) },
    ],
    opacity: interpolate(parallaxProgress.value, [0, 1, 2, 3], [0.06, 0.08, 0.05, 0.07]),
  }));

  const orb2Style = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(parallaxProgress.value, [0, 3], [40, -60]) },
      { translateY: interpolate(parallaxProgress.value, [0, 3], [80, -40]) },
      { scale: interpolate(parallaxProgress.value, [0, 1, 2, 3], [0.8, 1, 1.3, 0.9]) },
    ],
    opacity: interpolate(parallaxProgress.value, [0, 1, 2, 3], [0.04, 0.06, 0.08, 0.05]),
  }));

  const [step, setStep] = useState<Step>(persistedStep ?? 0);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  const [mode, setMode] = useState<OnboardingMode>(persistedMode);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    persistedCategories.length > 0 ? persistedCategories : CATEGORIES.map((c) => c.id),
  );

  const goNext = useCallback(() => {
    setDirection('forward');
    setStep((s) => {
      const next = Math.min(s + 1, 3) as Step;
      parallaxProgress.value = withSpring(next, { damping: 15, stiffness: 100 });
      // Defer Zustand update to avoid setState-during-render
      queueMicrotask(() => setOnboardingStep(next));
      return next;
    });
  }, [setOnboardingStep, parallaxProgress]);

  const goBack = useCallback(() => {
    setDirection('back');
    setStep((s) => {
      const prev = Math.max(s - 1, 0) as Step;
      parallaxProgress.value = withSpring(prev, { damping: 15, stiffness: 100 });
      queueMicrotask(() => setOnboardingStep(prev));
      return prev;
    });
  }, [setOnboardingStep, parallaxProgress]);

  const handleModeSelect = useCallback(
    (selected: OnboardingMode) => {
      setMode(selected);
      setOnboardingMode(selected);
      goNext();
    },
    [setOnboardingMode, goNext],
  );

  const toggleCategory = useCallback((id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  }, []);

  const handleFinish = useCallback(() => {
    setOnboardingCategories(selectedCategories);
    completeOnboarding();

    if (mode === 'couple') {
      router.replace('/(auth)/pairing');
    } else {
      // Individual mode: skip pairing, create a solo couple automatically
      router.replace('/(tabs)');
    }
  }, [selectedCategories, mode, completeOnboarding, setOnboardingCategories, router]);

  const enterAnim = direction === 'forward' ? SlideInRight : SlideInLeft;
  const exitAnim = direction === 'forward' ? SlideOutLeft : SlideOutRight;

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      {[0, 1, 2, 3].map((i) => (
        <View
          key={i}
          style={[
            styles.dot,
            {
              backgroundColor: i === step ? colors.primary : theme.colors.outlineVariant,
            },
            i === step && styles.dotActive,
            i === step && { ...elevation.sm },
          ]}
        />
      ))}
    </View>
  );

  const renderWelcome = () => (
    <Animated.View
      key="welcome"
      entering={enterAnim.duration(300)}
      exiting={exitAnim.duration(300)}
      style={styles.stepContainer}
    >
      <View style={styles.iconContainer}>
        <Animated.View style={[styles.iconGlow, pulseStyle]}>
          <MaterialCommunityIcons name="home-heart" size={100} color={colors.primary} />
        </Animated.View>
      </View>
      <Text variant="displaySmall" style={[styles.title, { color: colors.primary }]}>
        Dueit
      </Text>
      <Text variant="bodyLarge" style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
        {t('onboarding.tagline')}
      </Text>
      <Button
        mode="contained"
        onPress={goNext}
        style={styles.primaryButton}
        contentStyle={styles.primaryButtonContent}
        labelStyle={styles.primaryButtonLabel}
      >
        {t('onboarding.start')}
      </Button>
    </Animated.View>
  );

  const renderModeSelection = () => (
    <Animated.View
      key="mode"
      entering={enterAnim.duration(300)}
      exiting={exitAnim.duration(300)}
      style={styles.stepContainer}
    >
      <Text
        variant="headlineMedium"
        style={[styles.stepTitle, { color: theme.colors.onBackground }]}
      >
        {t('onboarding.chooseMode')}
      </Text>

      <View style={styles.modeCards}>
        <Pressable
          onPress={() => handleModeSelect('couple')}
          style={({ pressed }) => [
            styles.modeCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.outlineVariant,
            },
            pressed && { opacity: 0.8 },
          ]}
          accessibilityRole="button"
          accessibilityLabel={t('onboarding.modeCouple')}
        >
          <MaterialCommunityIcons name="account-group" size={48} color={colors.primary} />
          <Text
            variant="titleMedium"
            style={[styles.modeCardTitle, { color: theme.colors.onSurface }]}
          >
            {t('onboarding.modeCouple')}
          </Text>
          <Text
            variant="bodySmall"
            style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center' }}
          >
            {t('onboarding.modeCoupleDesc')}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => handleModeSelect('individual')}
          style={({ pressed }) => [
            styles.modeCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.outlineVariant,
            },
            pressed && { opacity: 0.8 },
          ]}
          accessibilityRole="button"
          accessibilityLabel={t('onboarding.modeIndividual')}
        >
          <MaterialCommunityIcons name="account" size={48} color={colors.secondary} />
          <Text
            variant="titleMedium"
            style={[styles.modeCardTitle, { color: theme.colors.onSurface }]}
          >
            {t('onboarding.modeIndividual')}
          </Text>
          <Text
            variant="bodySmall"
            style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center' }}
          >
            {t('onboarding.modeIndividualDesc')}
          </Text>
        </Pressable>
      </View>

      <Button
        mode="text"
        onPress={goBack}
        icon="arrow-left"
        style={{ marginTop: spacing.lg }}
        textColor={theme.colors.onSurfaceVariant}
      >
        {t('common.back')}
      </Button>
    </Animated.View>
  );

  const renderCategorySelection = () => (
    <Animated.View
      key="categories"
      entering={enterAnim.duration(300)}
      exiting={exitAnim.duration(300)}
      style={styles.stepContainer}
    >
      <Text
        variant="headlineMedium"
        style={[styles.stepTitle, { color: theme.colors.onBackground }]}
      >
        {t('onboarding.chooseCategories')}
      </Text>
      <Text
        variant="bodyMedium"
        style={[styles.stepSubtitle, { color: theme.colors.onSurfaceVariant }]}
      >
        {t('onboarding.chooseCategoriesDesc')}
      </Text>

      <View style={styles.categoryGrid}>
        {CATEGORIES.map((cat, index) => {
          const isSelected = selectedCategories.includes(cat.id);
          return (
            <Animated.View key={cat.id} entering={FadeIn.delay(index * 80).springify()}>
              <Pressable
                onPress={() => toggleCategory(cat.id)}
                style={({ pressed }) => [
                  styles.categoryChip,
                  {
                    backgroundColor: isSelected ? colors.primaryLight : theme.colors.surfaceVariant,
                    borderColor: isSelected ? colors.primary : theme.colors.outlineVariant,
                  },
                  pressed && { opacity: 0.8 },
                ]}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: isSelected }}
                accessibilityLabel={t(`onboarding.${cat.key}`)}
              >
                <MaterialCommunityIcons
                  name={cat.icon}
                  size={28}
                  color={isSelected ? colors.primary : theme.colors.onSurfaceVariant}
                />
                <Text
                  variant="labelLarge"
                  style={{
                    color: isSelected ? colors.primaryDark : theme.colors.onSurfaceVariant,
                    marginTop: spacing.xs,
                  }}
                >
                  {t(`onboarding.${cat.key}`)}
                </Text>
              </Pressable>
            </Animated.View>
          );
        })}
      </View>

      <Text variant="bodySmall" style={[styles.hintText, { color: theme.colors.onSurfaceVariant }]}>
        {t('onboarding.canChangeLater')}
      </Text>

      <View style={styles.navRow}>
        <Button
          mode="text"
          onPress={goBack}
          icon="arrow-left"
          textColor={theme.colors.onSurfaceVariant}
        >
          {t('common.back')}
        </Button>
        <Button
          mode="contained"
          onPress={goNext}
          disabled={selectedCategories.length === 0}
          contentStyle={styles.navButtonContent}
        >
          {t('common.next')}
        </Button>
      </View>
    </Animated.View>
  );

  const renderCompletion = () => (
    <Animated.View
      key="completion"
      entering={FadeIn.duration(400)}
      exiting={FadeOut.duration(200)}
      style={styles.stepContainer}
    >
      <View style={styles.iconContainer}>
        <View style={[styles.checkCircle, { backgroundColor: colors.success }]}>
          <MaterialCommunityIcons name="check" size={64} color="#FFFFFF" />
        </View>
      </View>
      <Text variant="headlineLarge" style={[styles.title, { color: theme.colors.onBackground }]}>
        {t('onboarding.allSet')}
      </Text>
      <Text variant="bodyLarge" style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}>
        {t('onboarding.allSetDesc')}
      </Text>
      <Button
        mode="contained"
        onPress={handleFinish}
        style={styles.primaryButton}
        contentStyle={styles.primaryButtonContent}
        labelStyle={styles.primaryButtonLabel}
        icon="arrow-right"
      >
        {t('onboarding.startOrganizing')}
      </Button>
    </Animated.View>
  );

  const renderCurrentStep = () => {
    switch (step) {
      case 0:
        return renderWelcome();
      case 1:
        return renderModeSelection();
      case 2:
        return renderCategorySelection();
      case 3:
        return renderCompletion();
    }
  };

  return (
    <View
      style={[
        styles.screen,
        {
          backgroundColor: theme.colors.background,
          paddingTop: insets.top + spacing.lg,
          paddingBottom: insets.bottom + spacing.lg,
        },
      ]}
    >
      {/* Parallax background orbs */}
      <Animated.View style={[styles.parallaxOrb, styles.orb1, orb1Style]} pointerEvents="none" />
      <Animated.View style={[styles.parallaxOrb, styles.orb2, orb2Style]} pointerEvents="none" />

      {step < 3 && (
        <Button
          mode="text"
          compact
          onPress={handleFinish}
          style={styles.skipLink}
          textColor={theme.colors.onSurfaceVariant}
          accessibilityLabel={t('pairing.skipForNow')}
          accessibilityRole="button"
        >
          {t('pairing.skipForNow')}
        </Button>
      )}
      {renderStepIndicator()}
      <View style={styles.content}>{renderCurrentStep()}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    overflow: 'hidden',
  },
  parallaxOrb: {
    position: 'absolute',
    borderRadius: 9999,
    backgroundColor: colors.primary,
  },
  orb1: {
    width: 300,
    height: 300,
    top: -50,
    right: -80,
  },
  orb2: {
    width: 200,
    height: 200,
    bottom: 60,
    left: -40,
    backgroundColor: colors.secondary,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  skipLink: {
    position: 'absolute',
    top: 8,
    right: 12,
    zIndex: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    width: 24,
    borderRadius: 4,
  },
  stepContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: spacing.xxl,
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: spacing.xxxl,
    paddingHorizontal: spacing.xl,
  },
  stepTitle: {
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  stepSubtitle: {
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  primaryButton: {
    minWidth: 200,
    borderRadius: borderRadius.md,
  },
  primaryButtonContent: {
    paddingVertical: spacing.sm,
  },
  primaryButtonLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  modeCards: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.xl,
    width: '100%',
    justifyContent: 'center',
  },
  modeCard: {
    flex: 1,
    maxWidth: (SCREEN_WIDTH - spacing.xl * 2 - spacing.lg) / 2,
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    ...elevation.md,
  },
  modeCardTitle: {
    marginTop: spacing.md,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.md,
    width: '100%',
  },
  categoryChip: {
    alignItems: 'center',
    justifyContent: 'center',
    width: (SCREEN_WIDTH - spacing.xl * 2 - spacing.md * 2) / 3,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
  },
  hintText: {
    textAlign: 'center',
    marginTop: spacing.lg,
    fontStyle: 'italic',
  },
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginTop: spacing.xxl,
  },
  navButtonContent: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  checkCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    ...elevation.lg,
  },
  iconGlow: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
