import React, { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text, IconButton, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import {
  dismissBannerForToday,
  type ConflictState,
} from '@/src/services/conflictPreventionService';
import { colors, spacing } from '@/src/theme';

interface ImbalanceBannerProps {
  conflict: ConflictState & { dismissed: boolean };
  onOpenResolution?: () => void;
}

export function ImbalanceBanner({ conflict, onOpenResolution }: ImbalanceBannerProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const [localDismissed, setLocalDismissed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  if (conflict.level === 'none') return null;
  if (conflict.level === 'mild' && (conflict.dismissed || localDismissed)) return null;

  const isSevere = conflict.level === 'severe';
  const isModerate = conflict.level === 'moderate';
  const bannerColor = isSevere ? colors.error : isModerate ? colors.warning : colors.info;

  const handleDismiss = () => {
    if (conflict.level === 'mild') {
      dismissBannerForToday();
      setLocalDismissed(true);
    }
  };

  return (
    <Pressable
      style={[styles.container, { backgroundColor: bannerColor + '15', borderColor: bannerColor }]}
      accessibilityRole="alert"
      onPress={onOpenResolution}
    >
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text variant="titleSmall" style={{ color: bannerColor }}>
            {isSevere
              ? t('conflict.severeBanner')
              : isModerate
                ? t('conflict.moderateBanner')
                : t('conflict.mildBanner')}
          </Text>
          {conflict.sustainedDays > 1 && (
            <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {t('conflict.sustainedDays', { count: conflict.sustainedDays })}
            </Text>
          )}
        </View>
        <View style={styles.actions}>
          {(isModerate || isSevere) && (
            <IconButton
              icon={expanded ? 'chevron-up' : 'chevron-down'}
              size={20}
              onPress={() => setExpanded(!expanded)}
              accessibilityLabel={expanded ? t('common.close') : t('conflict.showDetails')}
            />
          )}
          {conflict.level === 'mild' && (
            <IconButton
              icon="close"
              size={18}
              onPress={handleDismiss}
              accessibilityLabel={t('common.close')}
            />
          )}
        </View>
      </View>

      {expanded && (
        <View style={styles.details}>
          {/* Imbalanced categories */}
          {conflict.imbalancedCategories.length > 0 && (
            <View style={styles.section}>
              <Text
                variant="labelMedium"
                style={{ color: theme.colors.onSurface, marginBottom: spacing.xs }}
              >
                {t('conflict.imbalancedCategories')}
              </Text>
              {conflict.imbalancedCategories.map((cat) => (
                <Text
                  key={cat.name}
                  variant="bodySmall"
                  style={{ color: theme.colors.onSurfaceVariant }}
                >
                  {cat.icon} {cat.name}: {cat.dominantPartner} ({cat.percentage}%)
                </Text>
              ))}
            </View>
          )}

          {/* Suggestions */}
          {conflict.suggestions.length > 0 && (
            <View style={styles.section}>
              <Text
                variant="labelMedium"
                style={{ color: theme.colors.onSurface, marginBottom: spacing.xs }}
              >
                {t('conflict.suggestReassign')}
              </Text>
              {conflict.suggestions.map((s) => (
                <Text
                  key={s.taskId}
                  variant="bodySmall"
                  style={{ color: theme.colors.onSurfaceVariant }}
                >
                  • {s.title}
                </Text>
              ))}
            </View>
          )}

          {/* Conversation starters */}
          {conflict.conversationStarters.length > 0 && (
            <View style={styles.section}>
              <Text
                variant="labelMedium"
                style={{ color: theme.colors.onSurface, marginBottom: spacing.xs }}
              >
                {t('conflict.conversationStarters')}
              </Text>
              {conflict.conversationStarters.map((starter, i) => (
                <Text
                  key={i}
                  variant="bodySmall"
                  style={{
                    color: theme.colors.onSurfaceVariant,
                    fontStyle: 'italic',
                    marginBottom: 2,
                  }}
                >
                  "{starter}"
                </Text>
              ))}
            </View>
          )}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  titleRow: { flex: 1, gap: 2 },
  actions: { flexDirection: 'row', alignItems: 'center' },
  details: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  section: {
    gap: 2,
  },
});
