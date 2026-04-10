import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions, Pressable } from 'react-native';
import { Portal, Text, useTheme } from 'react-native-paper';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { hapticLight } from '@/src/utils/haptics';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';

const SCREEN_HEIGHT = Dimensions.get('window').height;

const OPTION_CONFIGS = [
  {
    icon: 'pencil-outline' as const,
    color: colors.primary,
    bgColor: colors.primaryLight,
    titleKey: 'tasks.createManually',
    descKey: 'tasks.createManuallyDesc',
    callbackKey: 'onNavigateToFullForm' as const,
  },
  {
    icon: 'clipboard-text-outline' as const,
    color: colors.secondary,
    bgColor: colors.secondaryLight,
    titleKey: 'tasks.browseTemplates',
    descKey: 'tasks.browseTemplatesDesc',
    callbackKey: 'onOpenTemplates' as const,
  },
  {
    icon: 'auto-fix' as const,
    color: colors.purple,
    bgColor: '#F3E8FF',
    titleKey: 'tasks.aiGenerate',
    descKey: 'tasks.aiGenerateDesc',
    callbackKey: 'onOpenAI' as const,
  },
] as const;

interface CreateTaskSheetProps {
  visible: boolean;
  onDismiss: () => void;
  onNavigateToFullForm: () => void;
  onOpenTemplates: () => void;
  onOpenAI: () => void;
}

export function CreateTaskSheet({
  visible,
  onDismiss,
  onNavigateToFullForm,
  onOpenTemplates,
  onOpenAI,
}: CreateTaskSheetProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  const translateY = useSharedValue(SCREEN_HEIGHT);
  const backdropOpacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      translateY.value = withSpring(0, { damping: 28, stiffness: 400, mass: 0.8 });
      backdropOpacity.value = withTiming(1, { duration: 150, easing: Easing.out(Easing.quad) });
    } else {
      translateY.value = withTiming(SCREEN_HEIGHT, { duration: 250 });
      backdropOpacity.value = withTiming(0, { duration: 200 });
    }
  }, [visible, translateY, backdropOpacity]);

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  if (!visible) return null;

  const callbacks = { onNavigateToFullForm, onOpenTemplates, onOpenAI };

  return (
    <Portal>
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onDismiss} />
      </Animated.View>

      <Animated.View style={[styles.sheet, sheetStyle, { backgroundColor: theme.colors.surface }]}>
        <View style={styles.handleContainer}>
          <View style={[styles.handle, { backgroundColor: theme.colors.outlineVariant }]} />
        </View>

        <View style={styles.content}>
          <Text variant="titleLarge" style={[styles.sheetTitle, { color: theme.colors.onSurface }]}>
            {t('tasks.newTask')}
          </Text>

          {OPTION_CONFIGS.map((opt) => (
            <Pressable
              key={opt.titleKey}
              style={({ pressed }) => [
                styles.optionCard,
                {
                  backgroundColor: theme.dark ? theme.colors.surfaceVariant : '#FFFFFF',
                  borderColor: theme.colors.outlineVariant,
                },
                pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] },
              ]}
              onPress={() => {
                hapticLight();
                callbacks[opt.callbackKey]();
              }}
            >
              <View style={[styles.optionIcon, { backgroundColor: opt.bgColor }]}>
                <MaterialCommunityIcons name={opt.icon} size={22} color={opt.color} />
              </View>
              <View style={styles.optionText}>
                <Text variant="titleSmall" style={{ color: theme.colors.onSurface }}>
                  {t(opt.titleKey)}
                </Text>
                <Text
                  variant="bodySmall"
                  style={{ color: theme.colors.onSurfaceVariant }}
                  numberOfLines={1}
                >
                  {t(opt.descKey)}
                </Text>
              </View>
              <MaterialCommunityIcons
                name="chevron-right"
                size={20}
                color={theme.colors.onSurfaceVariant}
              />
            </Pressable>
          ))}
        </View>
      </Animated.View>
    </Portal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    zIndex: 100,
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    zIndex: 101,
    ...elevation.xl,
  },
  handleContainer: {
    alignItems: 'center',
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
  },
  content: {
    padding: spacing.xl,
    paddingTop: spacing.md,
  },
  sheetTitle: {
    marginBottom: spacing.lg,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    gap: spacing.md,
    marginBottom: spacing.sm,
    ...elevation.sm,
  },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionText: {
    flex: 1,
    gap: 2,
  },
});
