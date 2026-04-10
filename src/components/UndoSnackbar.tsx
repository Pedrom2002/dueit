import React, { useCallback, useEffect } from 'react';
import { AccessibilityInfo, AppState, StyleSheet, View } from 'react-native';
import { Snackbar, Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  cancelAnimation,
} from 'react-native-reanimated';
import { useUndoStore } from '@/src/stores/undoStore';
import { revertTaskXP } from '@/src/services/xpService';
import { revertCompletion } from '@/src/services/streakService';
import { revertBadges } from '@/src/services/badgeService';
import { useAuthStore } from '@/src/stores/authStore';
import { useToastStore } from '@/src/stores/toastStore';
import * as taskService from '@/src/services/taskService';
import { logger } from '@/src/utils/logger';
import { colors, spacing } from '@/src/theme';

const UNDO_DURATION_MS = 5000;

export function UndoSnackbar() {
  const { t } = useTranslation();
  const queue = useUndoStore((s) => s.queue);
  const undoEntry = useUndoStore((s) => s.undo);
  const dismissEntry = useUndoStore((s) => s.dismiss);
  const clearAll = useUndoStore((s) => s.clear);
  const couple = useAuthStore((s) => s.couple);
  const user = useAuthStore((s) => s.user);
  const showToast = useToastStore((s) => s.show);

  const current = queue[0];
  const progress = useSharedValue(1);

  // Animate progress bar countdown
  useEffect(() => {
    if (current) {
      const elapsed = Date.now() - current.timestamp;
      const remaining = Math.max(0, UNDO_DURATION_MS - elapsed);
      cancelAnimation(progress);
      progress.value = withTiming(0, { duration: remaining });

      AccessibilityInfo.announceForAccessibility(
        t('undo.taskCompleted', { task: current.taskTitle }),
      );
    } else {
      cancelAnimation(progress);
      progress.value = 0;
    }
  }, [current, progress, t]);

  // On app background, dismiss all (don't revert — keep completions)
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active' && queue.length > 0) {
        clearAll();
      }
    });
    return () => sub.remove();
  }, [queue.length, clearAll]);

  const handleUndo = useCallback(async () => {
    if (!current || !couple?.id || !user?.id) return;
    const entry = undoEntry(current.taskId);
    if (!entry) return;

    try {
      // 1. Revert task status to pending
      await taskService.toggleTaskComplete(couple.id, current.taskId, user.id, 'completed');

      // 2. Revert gamification
      revertTaskXP(couple.id, entry.xpGained);
      revertCompletion(couple.id, user.id, entry.previousStreak);
      revertBadges(user.id, couple.id, entry.previousBadges);

      // 3. Delete recurrence task if one was created
      if (entry.recurrenceTaskId) {
        taskService.deleteTask(couple.id, entry.recurrenceTaskId).catch(() => {});
      }

      showToast(t('undo.undone'), 'success');
    } catch (err) {
      logger.error('Undo completion failed', err as Error, { taskId: current.taskId });
      showToast(t('errors.toggleTask'));
    }
  }, [current, couple?.id, user?.id, undoEntry, showToast, t]);

  const handleDismiss = useCallback(() => {
    if (current) dismissEntry(current.taskId);
  }, [current, dismissEntry]);

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  return (
    <Snackbar
      visible={!!current}
      onDismiss={handleDismiss}
      duration={UNDO_DURATION_MS}
      style={styles.snackbar}
      action={{
        label: t('undo.undo'),
        onPress: handleUndo,
        textColor: colors.gold,
      }}
      accessibilityLiveRegion="polite"
    >
      <View>
        <Text style={styles.text} numberOfLines={1}>
          {current ? t('undo.taskCompleted', { task: current.taskTitle }) : ''}
        </Text>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressBar, progressStyle]} />
        </View>
      </View>
    </Snackbar>
  );
}

const styles = StyleSheet.create({
  snackbar: {
    backgroundColor: colors.success,
    zIndex: 1001,
  },
  text: {
    color: '#fff',
    fontSize: 14,
  },
  progressTrack: {
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 1.5,
    marginTop: spacing.xs,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 1.5,
  },
});
