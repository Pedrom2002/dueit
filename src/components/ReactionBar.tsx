import React, { useCallback, useMemo } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import { REACTION_EMOJIS, type ReactionType, type Reaction } from '@/src/services/reactionService';
import { hapticLight } from '@/src/utils/haptics';

interface ReactionBarProps {
  reactions: Reaction[];
  currentUserId: string;
  onAddReaction: (type: ReactionType) => void;
  onRemoveReaction: (reaction: Reaction) => void;
  compact?: boolean;
}

const REACTION_TYPES: ReactionType[] = ['love', 'star', 'fire', 'clap', 'laugh'];

export function ReactionBar({
  reactions,
  currentUserId,
  onAddReaction,
  onRemoveReaction,
  compact = false,
}: ReactionBarProps) {
  const theme = useTheme();

  // Count reactions by type
  const counts = reactions.reduce<Record<string, number>>((acc, r) => {
    acc[r.type] = (acc[r.type] ?? 0) + 1;
    return acc;
  }, {});

  const myReactions = useMemo(
    () => new Set(reactions.filter((r) => r.userId === currentUserId).map((r) => r.type)),
    [reactions, currentUserId],
  );

  const handlePress = useCallback(
    (type: ReactionType) => {
      hapticLight();
      if (myReactions.has(type)) {
        const reaction = reactions.find((r) => r.userId === currentUserId && r.type === type);
        if (reaction) onRemoveReaction(reaction);
      } else {
        onAddReaction(type);
      }
    },
    [reactions, currentUserId, myReactions, onAddReaction, onRemoveReaction],
  );

  if (compact) {
    // Show only reactions that exist
    const existing = REACTION_TYPES.filter((t) => counts[t]);
    if (existing.length === 0) return null;

    return (
      <Animated.View entering={FadeIn.duration(300)} style={styles.compactRow}>
        {existing.map((type) => (
          <Pressable
            key={type}
            onPress={() => handlePress(type)}
            style={styles.compactChip}
            accessibilityLabel={`${type} reaction${(counts[type] ?? 0) > 0 ? `, ${counts[type]}` : ''}`}
            accessibilityRole="button"
          >
            <Text style={styles.compactEmoji}>{REACTION_EMOJIS[type]}</Text>
            {(counts[type] ?? 0) > 1 && (
              <Text style={[styles.compactCount, { color: theme.colors.onSurfaceVariant }]}>
                {counts[type]}
              </Text>
            )}
          </Pressable>
        ))}
      </Animated.View>
    );
  }

  return (
    <View style={styles.row}>
      {REACTION_TYPES.map((type, index) => {
        const isActive = myReactions.has(type);
        const count = counts[type] ?? 0;

        return (
          <Animated.View key={type} entering={ZoomIn.delay(index * 50).duration(200)}>
            <Pressable
              onPress={() => handlePress(type)}
              accessibilityLabel={`${type} reaction${count > 0 ? `, ${count}` : ''}`}
              accessibilityRole="button"
              style={[
                styles.chip,
                { backgroundColor: theme.colors.surfaceVariant },
                isActive && { backgroundColor: theme.colors.primaryContainer },
              ]}
            >
              <Text style={styles.emoji}>{REACTION_EMOJIS[type]}</Text>
              {count > 0 && (
                <Text
                  style={[
                    styles.count,
                    { color: theme.colors.onSurfaceVariant },
                    isActive && { color: theme.colors.primary },
                  ]}
                >
                  {count}
                </Text>
              )}
            </Pressable>
          </Animated.View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },
  emoji: {
    fontSize: 18,
  },
  count: {
    fontSize: 12,
    fontWeight: '600',
  },
  compactRow: {
    flexDirection: 'row',
    gap: 4,
  },
  compactChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  compactEmoji: {
    fontSize: 14,
  },
  compactCount: {
    fontSize: 10,
    fontWeight: '600',
  },
});
