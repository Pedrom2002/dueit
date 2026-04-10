import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, IconButton, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeOutUp } from 'react-native-reanimated';
import { GlassCard } from './GlassCard';
import { PressableScale } from './PressableScale';
import { useForgottenTasks } from '@/src/hooks/useAIAssistant';
import { useToastStore } from '@/src/stores/toastStore';
import { colors, spacing, borderRadius } from '@/src/theme';

export function ForgottenTasksCard() {
  const { t } = useTranslation();
  const theme = useTheme();
  const { data: suggestions, isLoading } = useForgottenTasks();
  const showToast = useToastStore((s) => s.show);
  const [dismissed, setDismissed] = useState(false);
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());

  if (dismissed || isLoading || !suggestions || suggestions.length === 0) return null;

  const visible = suggestions.filter((_, i) => !addedIds.has(i));
  if (visible.length === 0) return null;

  return (
    <Animated.View entering={FadeInDown.duration(400).delay(500)} exiting={FadeOutUp.duration(250)}>
      <GlassCard style={styles.card}>
        <View style={[styles.accentBar, { backgroundColor: colors.success }]} />
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={[styles.iconCircle, { backgroundColor: colors.success + '15' }]}>
              <MaterialCommunityIcons
                name="lightbulb-on-outline"
                size={20}
                color={colors.success}
              />
            </View>
            <View style={styles.titleContainer}>
              <Text
                variant="labelLarge"
                style={{ color: theme.colors.onSurface, fontWeight: '600' }}
              >
                {t('aiAssistant.forgottenTitle')}
              </Text>
              <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {t('aiAssistant.forgottenSubtitle')}
              </Text>
            </View>
            <IconButton
              icon="close"
              size={16}
              onPress={() => setDismissed(true)}
              style={styles.dismissButton}
              iconColor={theme.colors.onSurfaceVariant}
            />
          </View>

          {suggestions.map((item, i) => {
            if (addedIds.has(i)) return null;
            return (
              <View
                key={i}
                style={[
                  styles.itemRow,
                  {
                    borderBottomColor: theme.dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)',
                    borderBottomWidth: i < suggestions.length - 1 ? StyleSheet.hairlineWidth : 0,
                  },
                ]}
              >
                <View style={styles.itemContent}>
                  <Text
                    variant="bodyMedium"
                    style={{ color: theme.colors.onSurface, fontWeight: '500' }}
                    numberOfLines={1}
                  >
                    {item.title}
                  </Text>
                  <View style={styles.metaRow}>
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                      {item.category} · {item.frequency}
                    </Text>
                  </View>
                  <Text
                    variant="bodySmall"
                    style={{ color: theme.colors.onSurfaceVariant, lineHeight: 16 }}
                    numberOfLines={2}
                  >
                    {item.reason}
                  </Text>
                </View>
                <View style={styles.actions}>
                  <PressableScale
                    onPress={() => {
                      setAddedIds((prev) => new Set(prev).add(i));
                      showToast(t('common.done'));
                    }}
                    style={[styles.addBtn, { backgroundColor: colors.success + '12' }]}
                    haptic
                  >
                    <MaterialCommunityIcons name="plus" size={16} color={colors.success} />
                  </PressableScale>
                </View>
              </View>
            );
          })}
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
    marginLeft: spacing.sm,
  },
  dismissButton: {
    margin: 0,
    marginRight: -spacing.sm,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  itemContent: {
    flex: 1,
    gap: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
