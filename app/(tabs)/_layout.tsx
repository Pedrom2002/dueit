import { useState, useMemo, useCallback, useEffect } from 'react';
import { Tabs, useRouter } from 'expo-router';
import { Platform, StyleSheet, Pressable } from 'react-native';
import { useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { AnimatedTabIcon } from '@/src/components/AnimatedTabIcon';
import { CreateTaskSheet } from '@/src/components/CreateTaskSheet';
import { TaskTemplatePicker } from '@/src/components/TaskTemplatePicker';
import { useCreateFormStore } from '@/src/stores/createFormStore';
import { colors, elevation } from '@/src/theme';
import { hapticLight } from '@/src/utils/haptics';

export default function TabLayout() {
  const theme = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [quickAddVisible, setQuickAddVisible] = useState(false);
  const [templatePickerVisible, setTemplatePickerVisible] = useState(false);

  const fabRotation = useSharedValue(0);
  const fabScale = useSharedValue(1);

  const fabAnimStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${fabRotation.value}deg` }, { scale: fabScale.value }],
  }));

  const triggerFabAnimation = useCallback(() => {
    fabRotation.value = withSpring(90, { damping: 12, stiffness: 180 }, () => {
      fabRotation.value = withSpring(0, { damping: 14, stiffness: 150 });
    });
    fabScale.value = withSpring(0.9, { damping: 12, stiffness: 180 }, () => {
      fabScale.value = withSpring(1, { damping: 14, stiffness: 150 });
    });
  }, [fabRotation, fabScale]);

  // Web-only keyboard shortcut: Cmd+N / Ctrl+N opens QuickAdd
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'n') {
        e.preventDefault();
        hapticLight();
        triggerFabAnimation();
        setQuickAddVisible(true);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [triggerFabAnimation]);

  const tabBarHeight = 56 + (Platform.OS === 'ios' ? 0 : 6);
  const bottomPadding = Math.max(insets.bottom, Platform.OS === 'ios' ? 4 : 6);

  const tabBarStyle = useMemo(
    () => ({
      position: 'absolute' as const,
      bottom: Platform.OS === 'ios' ? 0 : 0,
      left: 0,
      right: 0,
      height: tabBarHeight + bottomPadding,
      backgroundColor: theme.dark ? colors.dark.surface : colors.light.surface,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      borderTopWidth: 0,
      ...elevation.lg,
      paddingBottom: bottomPadding,
      paddingTop: 4,
    }),
    [tabBarHeight, bottomPadding, theme.dark],
  );

  return (
    <>
      <Tabs
        screenOptions={{
          animation: 'fade',
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: theme.dark
            ? colors.dark.textTertiary
            : colors.light.textTertiary,
          tabBarStyle,
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
            letterSpacing: 0.2,
            textAlign: 'center',
          },
          tabBarItemStyle: {
            justifyContent: 'center',
            alignItems: 'center',
          },
          sceneStyle: { backgroundColor: theme.colors.background },
          headerStyle: {
            backgroundColor: theme.colors.background,
          },
          headerTintColor: theme.colors.onBackground,
          headerShadowVisible: false,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: t('tabs.today'),
            headerShown: false,
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedTabIcon
                name="white-balance-sunny"
                color={color}
                size={size}
                focused={focused}
              />
            ),
          }}
          listeners={{ tabPress: () => hapticLight() }}
        />
        <Tabs.Screen
          name="tasks"
          options={{
            title: t('tabs.tasks'),
            headerShown: false,
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedTabIcon
                name="checkbox-marked-outline"
                color={color}
                size={size}
                focused={focused}
              />
            ),
          }}
          listeners={{ tabPress: () => hapticLight() }}
        />
        {/* `create` route still exists for full-form deep-links, but is not
            rendered as a tab anymore — the FAB below opens QuickAdd instead. */}
        <Tabs.Screen name="create" options={{ href: null, headerShown: false }} />
        <Tabs.Screen
          name="more"
          options={{
            title: t('tabs.more'),
            headerShown: false,
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedTabIcon name="dots-horizontal" color={color} size={size} focused={focused} />
            ),
          }}
          listeners={{ tabPress: () => hapticLight() }}
        />
        <Tabs.Screen
          name="stats"
          options={{
            href: null,
            headerShown: false,
          }}
        />
        <Tabs.Screen
          name="account"
          options={{
            title: t('tabs.account'),
            headerShown: false,
            tabBarIcon: ({ color, size, focused }) => (
              <AnimatedTabIcon name="account-outline" color={color} size={size} focused={focused} />
            ),
          }}
          listeners={{ tabPress: () => hapticLight() }}
        />
      </Tabs>

      {/* Floating Action Button — sits above the tab bar, opens QuickAdd. */}
      <Animated.View
        pointerEvents="box-none"
        style={[styles.fabWrapper, { bottom: tabBarHeight + bottomPadding + 12 }]}
      >
        <Pressable
          onPress={() => {
            hapticLight();
            triggerFabAnimation();
            setQuickAddVisible(true);
          }}
          accessibilityRole="button"
          accessibilityLabel={t('tasks.newTask')}
          accessibilityHint={t('accessibility.tapToCreate', {
            defaultValue: 'Opens the quick add menu',
          })}
          style={({ pressed }) => [pressed && { opacity: 0.8 }]}
        >
          <Animated.View style={[styles.fab, fabAnimStyle]}>
            <MaterialCommunityIcons name="plus" size={28} color="#fff" />
          </Animated.View>
        </Pressable>
      </Animated.View>

      <CreateTaskSheet
        visible={quickAddVisible}
        onDismiss={() => setQuickAddVisible(false)}
        onNavigateToFullForm={() => {
          setQuickAddVisible(false);
          setTimeout(() => router.push('/(tabs)/create'), 300);
        }}
        onOpenTemplates={() => {
          setQuickAddVisible(false);
          setTimeout(() => setTemplatePickerVisible(true), 300);
        }}
        onOpenAI={() => {
          setQuickAddVisible(false);
          setTimeout(() => router.push('/ai-wizard'), 300);
        }}
      />

      <TaskTemplatePicker
        visible={templatePickerVisible}
        onDismiss={() => setTemplatePickerVisible(false)}
        onSelectTemplate={(template) => {
          setTemplatePickerVisible(false);
          useCreateFormStore.getState().setPrefillTemplate(template);
          setTimeout(() => router.push('/(tabs)/create'), 300);
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  fabWrapper: {
    position: 'absolute',
    right: 20,
    alignItems: 'flex-end',
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...elevation.lg,
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
  },
  // Legacy — retained in case any test snapshots reference it. Remove once
  // snapshots are regenerated.
  createButton: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -20,
    ...elevation.lg,
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
  },
});
