import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, TextInput, Button, useTheme, Chip } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Stack } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { GlassCard } from '@/src/components/GlassCard';
import { useWeeklyMenu } from '@/src/hooks/useAIAssistant';
import { useToastStore } from '@/src/stores/toastStore';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';

/** Map shopping categories to icons + colors. */
const CATEGORY_ICONS: Record<string, { icon: string; color: string }> = {
  produce: { icon: 'leaf', color: '#22C55E' },
  dairy: { icon: 'cup', color: '#3B82F6' },
  meat: { icon: 'food-steak', color: '#EF4444' },
  bakery: { icon: 'bread-slice', color: '#F59E0B' },
  frozen: { icon: 'snowflake', color: '#06B6D4' },
  pantry: { icon: 'package-variant', color: '#8B5CF6' },
  beverages: { icon: 'cup-water', color: '#3B82F6' },
  other: { icon: 'dots-horizontal', color: '#94A3B8' },
};

export default function AIMenuScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const showToast = useToastStore((s) => s.show);
  const { generate, menu, isGenerating, reset } = useWeeklyMenu();
  const [preferences, setPreferences] = useState('');

  // Group shopping list by category
  const groupedShopping = menu?.shoppingList.reduce<Record<string, typeof menu.shoppingList>>(
    (acc, item) => {
      const cat = item.category || 'other';
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(item);
      return acc;
    },
    {},
  );

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: t('aiAssistant.menuTitle'),
          headerStyle: { backgroundColor: theme.colors.background },
        }}
      />
      <ScrollView
        style={[styles.screen, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.xxxl }]}
      >
        {!menu ? (
          /* Input state */
          <Animated.View entering={FadeInDown.duration(400)}>
            <GlassCard style={styles.inputCard}>
              {/* Decorative header */}
              <View style={styles.inputHeader}>
                <View style={[styles.iconCircleLg, { backgroundColor: colors.success + '15' }]}>
                  <MaterialCommunityIcons
                    name="silverware-fork-knife"
                    size={28}
                    color={colors.success}
                  />
                </View>
                <Text
                  variant="titleMedium"
                  style={{
                    color: theme.colors.onSurface,
                    fontWeight: '600',
                    marginTop: spacing.md,
                  }}
                >
                  {t('aiAssistant.menuTitle')}
                </Text>
                <Text
                  variant="bodySmall"
                  style={{
                    color: theme.colors.onSurfaceVariant,
                    textAlign: 'center',
                    marginTop: spacing.xs,
                  }}
                >
                  {t('aiAssistant.menuPlaceholder')}
                </Text>
              </View>

              <TextInput
                mode="outlined"
                value={preferences}
                onChangeText={setPreferences}
                placeholder="2 pessoas, cozinha portuguesa..."
                multiline
                numberOfLines={3}
                style={styles.textInput}
                outlineStyle={{ borderRadius: borderRadius.md }}
              />

              <Button
                mode="contained"
                onPress={() => generate(preferences)}
                loading={isGenerating}
                disabled={isGenerating || !preferences.trim()}
                icon="auto-fix"
                style={styles.generateButton}
                contentStyle={styles.generateContent}
                labelStyle={{ fontWeight: '600' }}
              >
                {isGenerating ? t('aiAssistant.menuGenerating') : t('aiAssistant.menuGenerate')}
              </Button>
            </GlassCard>
          </Animated.View>
        ) : (
          /* Results state */
          <>
            {/* Meal cards */}
            {menu.meals.map((day, i) => (
              <Animated.View key={i} entering={FadeInDown.duration(350).delay(i * 60)}>
                <View
                  style={[
                    styles.dayCard,
                    {
                      backgroundColor: theme.dark ? colors.dark.surfaceElevated : '#FFFFFF',
                      borderColor: theme.dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
                    },
                  ]}
                >
                  {/* Day header with colored accent */}
                  <View style={[styles.dayHeader, { backgroundColor: colors.primary + '0A' }]}>
                    <Text variant="labelLarge" style={{ color: colors.primary, fontWeight: '600' }}>
                      {day.day}
                    </Text>
                  </View>

                  {/* Meals */}
                  <View style={styles.mealsContainer}>
                    <View style={styles.mealRow}>
                      <View style={[styles.mealIcon, { backgroundColor: '#F59E0B15' }]}>
                        <MaterialCommunityIcons name="weather-sunny" size={16} color="#F59E0B" />
                      </View>
                      <View style={styles.mealTextCol}>
                        <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                          {t('aiAssistant.menuLunch')}
                        </Text>
                        <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                          {day.lunch}
                        </Text>
                      </View>
                    </View>

                    <View
                      style={[
                        styles.divider,
                        {
                          backgroundColor: theme.dark
                            ? 'rgba(255,255,255,0.06)'
                            : 'rgba(0,0,0,0.06)',
                        },
                      ]}
                    />

                    <View style={styles.mealRow}>
                      <View style={[styles.mealIcon, { backgroundColor: '#6366F115' }]}>
                        <MaterialCommunityIcons
                          name="weather-night"
                          size={16}
                          color={colors.primary}
                        />
                      </View>
                      <View style={styles.mealTextCol}>
                        <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                          {t('aiAssistant.menuDinner')}
                        </Text>
                        <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                          {day.dinner}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
              </Animated.View>
            ))}

            {/* Shopping list grouped by category */}
            {groupedShopping && Object.keys(groupedShopping).length > 0 && (
              <Animated.View entering={FadeInDown.duration(350).delay(menu.meals.length * 60)}>
                <GlassCard style={styles.shoppingCard}>
                  <View style={styles.shoppingHeader}>
                    <MaterialCommunityIcons
                      name="cart-outline"
                      size={20}
                      color={colors.secondary}
                    />
                    <Text
                      variant="titleSmall"
                      style={{ color: theme.colors.onSurface, fontWeight: '600', flex: 1 }}
                    >
                      {t('aiAssistant.menuShoppingList')}
                    </Text>
                    <Chip
                      compact
                      icon="cart-plus"
                      onPress={() => showToast(t('aiAssistant.smartShoppingAdded'))}
                    >
                      {t('aiAssistant.menuAddShopping')}
                    </Chip>
                  </View>

                  {Object.entries(groupedShopping).map(([cat, items]) => {
                    const catInfo = CATEGORY_ICONS[cat] ?? CATEGORY_ICONS.other;
                    return (
                      <View key={cat} style={styles.shoppingCategory}>
                        <View style={styles.catHeader}>
                          <MaterialCommunityIcons
                            name={catInfo.icon as keyof typeof MaterialCommunityIcons.glyphMap}
                            size={14}
                            color={catInfo.color}
                          />
                          <Text
                            variant="labelMedium"
                            style={{
                              color: catInfo.color,
                              fontWeight: '600',
                              textTransform: 'capitalize',
                            }}
                          >
                            {cat}
                          </Text>
                        </View>
                        {items.map((item, j) => (
                          <View
                            key={j}
                            style={[
                              styles.shoppingItem,
                              {
                                borderBottomColor: theme.dark
                                  ? 'rgba(255,255,255,0.04)'
                                  : 'rgba(0,0,0,0.04)',
                              },
                            ]}
                          >
                            <Text
                              variant="bodyMedium"
                              style={{ color: theme.colors.onSurface, flex: 1 }}
                            >
                              {item.name}
                            </Text>
                            {item.quantity != null && (
                              <Text
                                variant="bodySmall"
                                style={{ color: theme.colors.onSurfaceVariant }}
                              >
                                {item.quantity}
                                {item.unit ? ` ${item.unit}` : ''}
                              </Text>
                            )}
                          </View>
                        ))}
                      </View>
                    );
                  })}
                </GlassCard>
              </Animated.View>
            )}

            {/* Regenerate button */}
            <Button
              mode="outlined"
              onPress={() => reset()}
              icon="refresh"
              style={styles.resetButton}
            >
              {t('aiAssistant.menuGenerate')}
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
  inputCard: {
    alignItems: 'center',
  },
  inputHeader: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  iconCircleLg: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textInput: {
    width: '100%',
    marginBottom: spacing.lg,
  },
  generateButton: {
    width: '100%',
    borderRadius: borderRadius.md,
  },
  generateContent: {
    paddingVertical: spacing.xs,
  },
  dayCard: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
    ...elevation.sm,
  },
  dayHeader: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  mealsContainer: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  mealRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  mealIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  mealTextCol: {
    flex: 1,
    gap: 2,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 32 + spacing.md,
  },
  shoppingCard: {
    marginTop: spacing.sm,
  },
  shoppingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  shoppingCategory: {
    marginBottom: spacing.md,
  },
  catHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  shoppingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingLeft: spacing.xl,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  resetButton: {
    marginTop: spacing.sm,
    borderRadius: borderRadius.md,
  },
});
