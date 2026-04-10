import React, { useEffect, useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { BADGE_DEFINITIONS, type BadgeId } from '@/src/services/badgeService';
import { spacing, borderRadius, elevation, colors } from '@/src/theme';
import { hapticSuccess } from '@/src/utils/haptics';

interface BadgeGridProps {
  unlockedBadges: Partial<Record<BadgeId, number>>;
}

export function BadgeGrid({ unlockedBadges }: BadgeGridProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const allBadges = Object.values(BADGE_DEFINITIONS);

  const hasUnlocked = useMemo(
    () => allBadges.some((b) => !!unlockedBadges[b.id]),
    [allBadges, unlockedBadges],
  );

  useEffect(() => {
    if (hasUnlocked) {
      hapticSuccess();
    }
  }, [hasUnlocked]);

  return (
    <View style={styles.grid}>
      {allBadges.map((badge, index) => {
        const isUnlocked = !!unlockedBadges[badge.id];

        return (
          <Animated.View
            key={badge.id}
            entering={
              isUnlocked
                ? ZoomIn.delay(index * 60).springify()
                : ZoomIn.delay(index * 60).duration(300)
            }
            style={[
              styles.badgeItem,
              {
                backgroundColor: isUnlocked
                  ? theme.colors.primaryContainer
                  : theme.colors.surfaceVariant,
                opacity: isUnlocked ? 1 : 0.5,
              },
              isUnlocked && styles.badgeUnlocked,
            ]}
            accessibilityRole="image"
            accessibilityLabel={`${t(badge.nameKey)}${isUnlocked ? '' : ` (${t('common.locked')})`}`}
          >
            {isUnlocked && (
              <View
                style={[
                  StyleSheet.absoluteFill,
                  styles.glowOverlay,
                  { backgroundColor: colors.primary },
                ]}
              />
            )}
            <Text style={[styles.emoji, !isUnlocked && styles.locked]}>
              {isUnlocked ? badge.emoji : '🔒'}
            </Text>
            <Text
              variant="labelSmall"
              numberOfLines={1}
              style={{
                color: isUnlocked ? theme.colors.onSurface : theme.colors.onSurfaceVariant,
                textAlign: 'center',
              }}
            >
              {t(badge.nameKey)}
            </Text>
          </Animated.View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    padding: spacing.md,
  },
  badgeItem: {
    width: '30%',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: borderRadius.md,
    gap: 4,
    overflow: 'hidden',
  },
  badgeUnlocked: {
    ...elevation.sm,
  },
  glowOverlay: {
    borderRadius: borderRadius.md,
    opacity: 0.08,
  },
  emoji: {
    fontSize: 28,
  },
  locked: {
    opacity: 0.4,
  },
});
