import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, TextInput, Button, useTheme, Checkbox } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { Stack } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { GlassCard } from '@/src/components/GlassCard';
import { useSmartShopping } from '@/src/hooks/useAIAssistant';
import { useToastStore } from '@/src/stores/toastStore';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';
import type { SmartShoppingItem } from '@/src/services/aiAssistantService';

const CATEGORY_CONFIG: Record<string, { icon: string; color: string; label: string }> = {
  produce: { icon: 'leaf', color: '#22C55E', label: 'Produce' },
  dairy: { icon: 'cup', color: '#3B82F6', label: 'Dairy' },
  meat: { icon: 'food-steak', color: '#EF4444', label: 'Meat' },
  bakery: { icon: 'bread-slice', color: '#F59E0B', label: 'Bakery' },
  frozen: { icon: 'snowflake', color: '#06B6D4', label: 'Frozen' },
  pantry: { icon: 'package-variant', color: '#8B5CF6', label: 'Pantry' },
  beverages: { icon: 'cup-water', color: '#3B82F6', label: 'Beverages' },
  household: { icon: 'home-outline', color: '#6366F1', label: 'Household' },
  personal: { icon: 'account-outline', color: '#EC4899', label: 'Personal' },
  other: { icon: 'dots-horizontal', color: '#94A3B8', label: 'Other' },
};

function groupByCategory(items: SmartShoppingItem[]): Record<string, SmartShoppingItem[]> {
  return items.reduce<Record<string, SmartShoppingItem[]>>((acc, item) => {
    const cat = item.category || 'other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});
}

export default function AIShoppingScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const showToast = useToastStore((s) => s.show);
  const { generate, items, isGenerating, reset } = useSmartShopping();
  const [mealInput, setMealInput] = useState('');
  const [checked, setChecked] = useState<Set<number>>(new Set());

  const grouped = items.length > 0 ? groupByCategory(items) : {};

  const handleToggle = (globalIdx: number) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(globalIdx)) next.delete(globalIdx);
      else next.add(globalIdx);
      return next;
    });
  };

  const handleAddAll = () => {
    showToast(t('aiAssistant.smartShoppingAdded'));
    reset();
    setMealInput('');
    setChecked(new Set());
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: t('aiAssistant.smartShoppingTitle'),
          headerStyle: { backgroundColor: theme.colors.background },
        }}
      />
      <ScrollView
        style={[styles.screen, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.xxxl }]}
      >
        {/* Input section */}
        <Animated.View entering={FadeInDown.duration(400)}>
          <GlassCard style={styles.inputCard}>
            <View style={styles.inputHeader}>
              <View style={[styles.iconCircleLg, { backgroundColor: colors.secondary + '15' }]}>
                <MaterialCommunityIcons name="cart-heart" size={28} color={colors.secondary} />
              </View>
              <Text
                variant="titleMedium"
                style={{ color: theme.colors.onSurface, fontWeight: '600', marginTop: spacing.md }}
              >
                {t('aiAssistant.smartShoppingTitle')}
              </Text>
            </View>

            <TextInput
              mode="outlined"
              value={mealInput}
              onChangeText={setMealInput}
              placeholder={t('aiAssistant.smartShoppingPlaceholder')}
              multiline
              numberOfLines={2}
              style={styles.textInput}
              outlineStyle={{ borderRadius: borderRadius.md }}
            />

            <Button
              mode="contained"
              onPress={() => {
                generate(mealInput);
                setChecked(new Set());
              }}
              loading={isGenerating}
              disabled={isGenerating || !mealInput.trim()}
              icon="auto-fix"
              style={styles.generateButton}
              contentStyle={styles.generateContent}
              labelStyle={{ fontWeight: '600' }}
            >
              {isGenerating
                ? t('aiAssistant.smartShoppingGenerating')
                : t('aiAssistant.smartShoppingGenerate')}
            </Button>
          </GlassCard>
        </Animated.View>

        {/* Results grouped by category */}
        {items.length > 0 && (
          <>
            {(() => {
              let globalIdx = -1;
              return Object.entries(grouped).map(([cat, catItems], catIdx) => {
                const config = CATEGORY_CONFIG[cat] ?? CATEGORY_CONFIG.other;
                return (
                  <Animated.View
                    key={cat}
                    entering={FadeInDown.duration(350).delay(100 + catIdx * 80)}
                  >
                    <View
                      style={[
                        styles.categoryCard,
                        {
                          backgroundColor: theme.dark ? colors.dark.surfaceElevated : '#FFFFFF',
                          borderColor: theme.dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
                        },
                      ]}
                    >
                      {/* Category header */}
                      <View style={[styles.catHeader, { backgroundColor: config.color + '0A' }]}>
                        <MaterialCommunityIcons
                          name={config.icon as keyof typeof MaterialCommunityIcons.glyphMap}
                          size={16}
                          color={config.color}
                        />
                        <Text
                          variant="labelLarge"
                          style={{ color: config.color, fontWeight: '600' }}
                        >
                          {config.label}
                        </Text>
                        <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                          {catItems.length}
                        </Text>
                      </View>

                      {/* Items */}
                      {catItems.map((item, j) => {
                        globalIdx++;
                        const idx = globalIdx;
                        const isChecked = checked.has(idx);
                        return (
                          <View
                            key={j}
                            style={[
                              styles.itemRow,
                              j < catItems.length - 1 && {
                                borderBottomWidth: StyleSheet.hairlineWidth,
                                borderBottomColor: theme.dark
                                  ? 'rgba(255,255,255,0.04)'
                                  : 'rgba(0,0,0,0.04)',
                              },
                            ]}
                          >
                            <Checkbox
                              status={isChecked ? 'checked' : 'unchecked'}
                              onPress={() => handleToggle(idx)}
                              color={colors.primary}
                            />
                            <Text
                              variant="bodyMedium"
                              style={[
                                { color: theme.colors.onSurface, flex: 1 },
                                isChecked && styles.checkedText,
                              ]}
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
                        );
                      })}
                    </View>
                  </Animated.View>
                );
              });
            })()}

            {/* Add all button */}
            <Animated.View entering={FadeInUp.duration(300).delay(300)}>
              <Button
                mode="contained"
                onPress={handleAddAll}
                icon="cart-check"
                style={styles.addAllButton}
                contentStyle={styles.generateContent}
                labelStyle={{ fontWeight: '600' }}
              >
                {t('aiAssistant.smartShoppingAddAll')}
              </Button>
            </Animated.View>
          </>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.md },
  inputCard: { alignItems: 'center' },
  inputHeader: { alignItems: 'center', marginBottom: spacing.xl },
  iconCircleLg: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textInput: { width: '100%', marginBottom: spacing.lg },
  generateButton: { width: '100%', borderRadius: borderRadius.md },
  generateContent: { paddingVertical: spacing.xs },
  categoryCard: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
    ...elevation.sm,
  },
  catHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: spacing.lg,
    paddingVertical: 2,
  },
  checkedText: {
    textDecorationLine: 'line-through',
    opacity: 0.5,
  },
  addAllButton: {
    borderRadius: borderRadius.md,
  },
});
