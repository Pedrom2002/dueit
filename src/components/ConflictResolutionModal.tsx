import React from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Text, Button, Portal, Modal, Divider, Chip, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';
import type { ConflictState } from '@/src/services/conflictPreventionService';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';

interface ConflictResolutionModalProps {
  visible: boolean;
  conflict: ConflictState & { dismissed: boolean };
  onRedistribute: () => void;
  onDismiss: () => void;
}

const levelConfig = {
  mild: { icon: 'alert-circle-outline', color: colors.info },
  moderate: { icon: 'alert-outline', color: colors.warning },
  severe: { icon: 'alert-octagon-outline', color: colors.error },
  none: { icon: 'check-circle-outline', color: colors.success },
} as const;

export function ConflictResolutionModal({
  visible,
  conflict,
  onRedistribute,
  onDismiss,
}: ConflictResolutionModalProps) {
  const theme = useTheme();
  const { t } = useTranslation();

  const config = levelConfig[conflict.level];

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={[
          styles.modalContainer,
          {
            backgroundColor: theme.colors.surface,
          },
        ]}
      >
        <Animated.View entering={FadeIn.duration(200)} style={styles.innerContainer}>
          <Animated.View entering={SlideInUp.duration(300).delay(100)}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              style={styles.scrollView}
              contentContainerStyle={styles.scrollContent}
            >
              {/* Header */}
              <View style={styles.headerSection}>
                <View style={[styles.levelBadge, { backgroundColor: config.color + '18' }]}>
                  <Text variant="titleMedium" style={{ color: config.color }}>
                    {t(`conflict.resolution.level.${conflict.level}`)}
                  </Text>
                </View>
                {conflict.sustainedDays > 1 && (
                  <Text
                    variant="bodySmall"
                    style={{ color: theme.colors.onSurfaceVariant, marginTop: spacing.xs }}
                  >
                    {t('conflict.sustainedDays', { count: conflict.sustainedDays })}
                  </Text>
                )}
              </View>

              {/* Overloaded partner */}
              {conflict.overloadedPartner && (
                <View style={styles.section}>
                  <Text variant="labelLarge" style={{ color: theme.colors.onSurface }}>
                    {t('conflict.resolution.overloaded')}
                  </Text>
                  <Text
                    variant="bodyMedium"
                    style={{
                      color: theme.colors.onSurfaceVariant,
                      marginTop: spacing.xs,
                    }}
                  >
                    {conflict.overloadedPartner === 'me'
                      ? t('conflict.resolution.youAreOverloaded')
                      : t('conflict.resolution.partnerIsOverloaded')}
                  </Text>
                </View>
              )}

              {/* Imbalanced categories */}
              {conflict.imbalancedCategories.length > 0 && (
                <>
                  <Divider style={{ marginVertical: spacing.md }} />
                  <View style={styles.section}>
                    <Text
                      variant="labelLarge"
                      style={{ color: theme.colors.onSurface, marginBottom: spacing.sm }}
                    >
                      {t('conflict.imbalancedCategories')}
                    </Text>
                    <View style={styles.chipRow}>
                      {conflict.imbalancedCategories.map((cat) => (
                        <Chip
                          key={cat.name}
                          icon={() => <Text style={{ fontSize: 14 }}>{cat.icon}</Text>}
                          style={[styles.chip, { backgroundColor: config.color + '12' }]}
                          textStyle={{ color: theme.colors.onSurface, fontSize: 12 }}
                        >
                          {cat.name} — {cat.dominantPartner} ({cat.percentage}%)
                        </Chip>
                      ))}
                    </View>
                  </View>
                </>
              )}

              {/* Conversation starters */}
              {conflict.conversationStarters.length > 0 && (
                <>
                  <Divider style={{ marginVertical: spacing.md }} />
                  <View style={styles.section}>
                    <Text
                      variant="labelLarge"
                      style={{ color: theme.colors.onSurface, marginBottom: spacing.sm }}
                    >
                      {t('conflict.conversationStarters')}
                    </Text>
                    {conflict.conversationStarters.map((starter, i) => (
                      <Pressable
                        key={i}
                        style={({ pressed }) => [
                          styles.starterCard,
                          {
                            backgroundColor: pressed
                              ? theme.colors.surfaceVariant
                              : theme.colors.elevation.level1,
                            borderColor: theme.colors.outlineVariant,
                          },
                        ]}
                        accessibilityRole="button"
                        accessibilityLabel={starter}
                      >
                        <Text
                          variant="bodySmall"
                          style={{
                            color: theme.colors.onSurfaceVariant,
                            fontStyle: 'italic',
                          }}
                        >
                          &ldquo;{starter}&rdquo;
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </>
              )}

              {/* Fairness suggestions */}
              {conflict.suggestions.length > 0 && (
                <>
                  <Divider style={{ marginVertical: spacing.md }} />
                  <View style={styles.section}>
                    <Text
                      variant="labelLarge"
                      style={{ color: theme.colors.onSurface, marginBottom: spacing.sm }}
                    >
                      {t('conflict.suggestReassign')}
                    </Text>
                    {conflict.suggestions.map((s) => (
                      <View
                        key={s.taskId}
                        style={[
                          styles.suggestionItem,
                          {
                            backgroundColor: theme.colors.elevation.level1,
                            borderColor: theme.colors.outlineVariant,
                          },
                        ]}
                      >
                        <Text
                          variant="bodyMedium"
                          style={{ color: theme.colors.onSurface, flex: 1 }}
                        >
                          {s.title}
                        </Text>
                        <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                          {s.reason === 'reassign_to_partner'
                            ? t('conflict.resolution.reassignToPartner')
                            : t('conflict.resolution.reassignToMe')}
                        </Text>
                      </View>
                    ))}
                  </View>
                </>
              )}
            </ScrollView>

            {/* Action buttons */}
            <View style={styles.actions}>
              <Button
                mode="outlined"
                onPress={onDismiss}
                style={styles.dismissButton}
                textColor={theme.colors.onSurfaceVariant}
              >
                {t('common.close')}
              </Button>
              <Button
                mode="contained"
                onPress={onRedistribute}
                style={styles.redistributeButton}
                buttonColor={colors.primary}
                icon="swap-horizontal"
              >
                {t('conflict.resolution.redistribute')}
              </Button>
            </View>
          </Animated.View>
        </Animated.View>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    marginHorizontal: spacing.xl,
    borderRadius: borderRadius.lg,
    maxHeight: '80%',
    ...elevation.xl,
  },
  innerContainer: {
    overflow: 'hidden',
    borderRadius: borderRadius.lg,
  },
  scrollView: {
    maxHeight: 480,
  },
  scrollContent: {
    padding: spacing.xl,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  levelBadge: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
  },
  section: {
    marginTop: spacing.xs,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    marginBottom: spacing.xs,
  },
  starterCard: {
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    marginBottom: spacing.sm,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(0,0,0,0.08)',
  },
  dismissButton: {
    borderRadius: borderRadius.sm,
  },
  redistributeButton: {
    borderRadius: borderRadius.sm,
  },
});
