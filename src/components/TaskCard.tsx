import React, { useCallback, useEffect, useMemo } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text, Checkbox, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withSequence,
  withDelay,
  interpolate,
  runOnJS,
  FadeInDown,
  SlideOutLeft,
  LinearTransition,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { AssigneeAvatar } from './AssigneeAvatar';
import { formatRelativeDate } from '@/src/utils/dateFormat';
import { hapticSuccess, hapticMedium } from '@/src/utils/haptics';
import { useUIStore } from '@/src/stores/uiStore';
import { colors, spacing, borderRadius, elevation } from '@/src/theme';
import type { Task, TaskPriority } from '@/src/types';

interface TaskCardProps {
  task: Task;
  assigneeName?: string;
  isPartnerA?: boolean;
  categoryName?: string;
  categoryColor?: string;
  index?: number;
  onPress?: (task: Task) => void;
  onToggleComplete?: (task: Task) => void;
  onDelete?: (task: Task) => void;
  onEdit?: () => void;
  onDefer?: () => void;
}

const ACTION_BUTTON_WIDTH = 60;
const SWIPE_LEFT_TOTAL_WIDTH = ACTION_BUTTON_WIDTH * 3;

const priorityColors: Record<TaskPriority, string | null> = {
  none: null,
  low: colors.priorityLow,
  medium: colors.priorityMedium,
  high: colors.priorityHigh,
  urgent: colors.priorityUrgent,
};

const priorityLabels: Record<TaskPriority, string> = {
  none: '',
  low: 'priority.low',
  medium: 'priority.medium',
  high: 'priority.high',
  urgent: 'priority.urgent',
};

function formatDueDate(date: Date | undefined, t: (key: string) => string): string {
  if (!date) return '';
  return formatRelativeDate(date, t);
}

const SWIPE_THRESHOLD = 100;

export const TaskCard = React.memo(function TaskCard({
  task,
  assigneeName,
  isPartnerA,
  categoryName,
  categoryColor,
  index = 0,
  onPress,
  onToggleComplete,
  onDelete,
  onEdit,
  onDefer,
}: TaskCardProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const isCompleted = task.status === 'completed';
  const priorityColor = priorityColors[task.priority];
  const dueDateBase = formatDueDate(task.dueDate, t);
  const dueDateText =
    dueDateBase && task.dueTime ? `${dueDateBase} · ${task.dueTime}` : dueDateBase;
  const completedSubtaskCount = task.subtasks.filter((s) => s.completed).length;
  const totalSubtaskCount = task.subtasks.length;
  const isOverdue = useMemo(() => {
    if (!task.dueDate || isCompleted) return false;
    const now = new Date();
    if (task.dueTime) {
      const [h, m] = task.dueTime.split(':').map(Number);
      const deadline = new Date(task.dueDate);
      deadline.setHours(h, m, 0, 0);
      return deadline < now;
    }
    const endOfDay = new Date(task.dueDate);
    endOfDay.setHours(23, 59, 59, 999);
    return endOfDay < now;
  }, [task.dueDate, task.dueTime, isCompleted]);

  const hasSeenSwipeHint = useUIStore((s) => s.hasSeenSwipeHint);
  const setHasSeenSwipeHint = useUIStore((s) => s.setHasSeenSwipeHint);

  const translateX = useSharedValue(0);
  const cardScale = useSharedValue(1);
  const completionOpacity = useSharedValue(isCompleted ? 0.6 : 1);

  useEffect(() => {
    if (index === 0 && !hasSeenSwipeHint && !isCompleted) {
      // Slower + bigger displacement so the gesture is actually discoverable
      // (small rigs and fast scrolls made the old 40px/300ms imperceptible).
      translateX.value = withSequence(
        withDelay(900, withTiming(-64, { duration: 500 })),
        withDelay(200, withTiming(0, { duration: 400 })),
      );
      setHasSeenSwipeHint();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handlePress = useCallback(() => onPress?.(task), [onPress, task]);
  const handleLongPress = useCallback(() => onDelete?.(task), [onDelete, task]);
  const handleToggle = useCallback(() => {
    hapticSuccess();
    cardScale.value = withSequence(
      withTiming(0.97, { duration: 80 }),
      withTiming(1, { duration: 200 }),
    );
    const willComplete = task.status !== 'completed';
    completionOpacity.value = withDelay(80, withTiming(willComplete ? 0.5 : 1, { duration: 300 }));
    onToggleComplete?.(task);
  }, [onToggleComplete, task, cardScale, completionOpacity]);

  const handleSwipeComplete = useCallback(() => onToggleComplete?.(task), [onToggleComplete, task]);
  const handleSwipeDelete = useCallback(() => {
    translateX.value = withTiming(0, { duration: 200 });
    onDelete?.(task);
  }, [onDelete, task, translateX]);
  const handleSwipeEdit = useCallback(() => {
    translateX.value = withTiming(0, { duration: 200 });
    onEdit?.();
  }, [onEdit, translateX]);
  const handleSwipeDefer = useCallback(() => {
    translateX.value = withTiming(0, { duration: 200 });
    onDefer?.();
  }, [onDefer, translateX]);

  const hasPassedThreshold = useSharedValue(false);

  const swipeGesture = useMemo(
    () =>
      Gesture.Pan()
        .activeOffsetX([-20, 20])
        .onUpdate((e) => {
          if (e.translationX >= 0) {
            translateX.value = e.translationX;
          } else {
            translateX.value = Math.max(e.translationX, -SWIPE_LEFT_TOTAL_WIDTH);
          }
          const pastThreshold = Math.abs(e.translationX) > SWIPE_THRESHOLD;
          if (pastThreshold && !hasPassedThreshold.value) {
            hasPassedThreshold.value = true;
            runOnJS(hapticMedium)();
          } else if (!pastThreshold) {
            hasPassedThreshold.value = false;
          }
        })
        .onEnd((e) => {
          hasPassedThreshold.value = false;
          if (e.translationX > SWIPE_THRESHOLD) {
            runOnJS(handleSwipeComplete)();
            translateX.value = withTiming(0, { duration: 200 });
          } else if (e.translationX < -SWIPE_THRESHOLD) {
            translateX.value = withTiming(-SWIPE_LEFT_TOTAL_WIDTH, { duration: 200 });
          } else {
            translateX.value = withTiming(0, { duration: 200 });
          }
        }),
    [handleSwipeComplete, translateX, hasPassedThreshold],
  );

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { scale: cardScale.value }],
    opacity: completionOpacity.value,
  }));

  const leftActionStyle = useAnimatedStyle(() => ({
    opacity: translateX.value > 40 ? withTiming(1) : withTiming(0),
  }));

  const rightActionsStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [0, -40, -SWIPE_LEFT_TOTAL_WIDTH], [0, 0.5, 1]),
  }));

  return (
    <GestureDetector gesture={swipeGesture}>
      <Animated.View
        entering={FadeInDown.delay(index * 40)
          .duration(350)
          .springify()}
        exiting={SlideOutLeft.duration(200)}
        layout={LinearTransition.springify().damping(18)}
      >
        {/* Swipe backgrounds */}
        <View style={styles.swipeContainer}>
          <Animated.View
            style={[
              styles.swipeAction,
              styles.swipeLeft,
              { backgroundColor: colors.success + '15' },
              leftActionStyle,
            ]}
          >
            <MaterialCommunityIcons name="check-circle" size={24} color={colors.success} />
          </Animated.View>
          <Animated.View style={[styles.rightActionsRow, rightActionsStyle]}>
            <Pressable
              style={[styles.actionButton, { backgroundColor: colors.info }]}
              onPress={handleSwipeEdit}
              accessibilityRole="button"
              accessibilityLabel={t('common.edit')}
            >
              <MaterialCommunityIcons name="pencil" size={20} color="#FFFFFF" />
              <Text style={styles.actionButtonLabel}>{t('common.edit')}</Text>
            </Pressable>
            <Pressable
              style={[styles.actionButton, { backgroundColor: colors.amber }]}
              onPress={handleSwipeDefer}
              accessibilityRole="button"
              accessibilityLabel={t('common.defer')}
            >
              <MaterialCommunityIcons name="clock-outline" size={20} color="#FFFFFF" />
              <Text style={styles.actionButtonLabel}>{t('common.defer')}</Text>
            </Pressable>
            <Pressable
              style={[styles.actionButton, { backgroundColor: colors.error }]}
              onPress={handleSwipeDelete}
              accessibilityRole="button"
              accessibilityLabel={t('common.delete')}
            >
              <MaterialCommunityIcons name="trash-can-outline" size={20} color="#FFFFFF" />
              <Text style={styles.actionButtonLabel}>{t('common.delete')}</Text>
            </Pressable>
          </Animated.View>
        </View>

        <Animated.View style={cardStyle}>
          <Pressable
            onPress={handlePress}
            onLongPress={onDelete ? handleLongPress : undefined}
            delayLongPress={600}
            accessibilityRole="button"
            accessibilityLabel={`${task.title}${task.priority !== 'none' ? `, ${t(priorityLabels[task.priority])}` : ''}${dueDateText ? `, ${dueDateText}` : ''}${assigneeName ? `, ${assigneeName}` : ''}`}
            accessibilityState={{ checked: isCompleted }}
            accessibilityHint={t('tasks.editTask')}
            style={({ pressed }) => [
              styles.container,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.outlineVariant,
              },
              pressed && styles.containerPressed,
            ]}
          >
            {/* Priority accent */}
            {priorityColor && (
              <View style={[styles.priorityBar, { backgroundColor: priorityColor }]} />
            )}

            <View style={styles.checkboxContainer}>
              <Checkbox
                status={isCompleted ? 'checked' : 'unchecked'}
                onPress={handleToggle}
                color={colors.primary}
                uncheckedColor={priorityColor ?? theme.colors.onSurfaceVariant}
              />
            </View>

            <View style={styles.content}>
              <Text
                variant="bodyLarge"
                style={[
                  styles.title,
                  { color: theme.colors.onSurface },
                  isCompleted && styles.titleCompleted,
                ]}
                numberOfLines={2}
              >
                {task.title}
              </Text>

              <View style={styles.metadata}>
                {categoryName ? (
                  <View
                    style={[
                      styles.metaChip,
                      { backgroundColor: (categoryColor ?? colors.primary) + '15' },
                    ]}
                  >
                    <Text variant="labelSmall" style={{ color: categoryColor ?? colors.primary }}>
                      {categoryName}
                    </Text>
                  </View>
                ) : null}
                {dueDateText ? (
                  <Text
                    variant="bodySmall"
                    style={{ color: isOverdue ? colors.error : theme.colors.onSurfaceVariant }}
                  >
                    {dueDateText}
                  </Text>
                ) : null}
                {priorityColor && task.priority !== 'none' ? (
                  <>
                    {dueDateText && (
                      <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                        {' '}
                        ·{' '}
                      </Text>
                    )}
                    <View style={[styles.priorityDot, { backgroundColor: priorityColor }]} />
                    <Text variant="labelSmall" style={{ color: priorityColor }}>
                      {t(priorityLabels[task.priority])}
                    </Text>
                  </>
                ) : null}
              </View>

              {totalSubtaskCount > 0 && (
                <View
                  style={styles.subtaskRow}
                  accessibilityRole="progressbar"
                  accessibilityLabel={t('tasks.subtasks')}
                  accessibilityValue={{
                    min: 0,
                    max: totalSubtaskCount,
                    now: completedSubtaskCount,
                  }}
                >
                  <View
                    style={[styles.subtaskBarBg, { backgroundColor: theme.colors.outlineVariant }]}
                  >
                    <View
                      style={[
                        styles.subtaskBarFill,
                        {
                          width: `${(completedSubtaskCount / totalSubtaskCount) * 100}%`,
                          backgroundColor: colors.primary,
                        },
                      ]}
                    />
                  </View>
                  <Text
                    variant="labelSmall"
                    style={{ color: theme.colors.onSurfaceVariant, marginLeft: 6 }}
                  >
                    {completedSubtaskCount}/{totalSubtaskCount}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.assignee}>
              <AssigneeAvatar name={assigneeName} isPartnerA={isPartnerA} size={28} />
            </View>
          </Pressable>
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
});

const styles = StyleSheet.create({
  swipeContainer: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  swipeAction: {
    paddingHorizontal: spacing.xl,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  swipeLeft: {
    alignItems: 'flex-start',
    borderRadius: 0,
  },
  rightActionsRow: {
    flexDirection: 'row',
    position: 'absolute',
    right: 0,
    height: '100%',
  },
  actionButton: {
    width: ACTION_BUTTON_WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  actionButtonLabel: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    minHeight: 56,
    paddingVertical: spacing.md,
    paddingRight: spacing.lg,
    marginHorizontal: spacing.lg,
    marginVertical: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    ...elevation.sm,
  },
  containerPressed: {
    opacity: 0.95,
    transform: [{ scale: 0.98 }],
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  checkboxContainer: {
    paddingLeft: spacing.sm,
    paddingTop: 2,
  },
  content: {
    flex: 1,
    paddingTop: 4,
  },
  title: {
    fontWeight: '500',
    letterSpacing: -0.1,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    opacity: 0.5,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    flexWrap: 'wrap',
    gap: 4,
  },
  metaChip: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  priorityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 3,
  },
  assignee: {
    paddingTop: 4,
    paddingLeft: spacing.sm,
  },
  priorityBar: {
    position: 'absolute',
    left: 0,
    top: spacing.md,
    bottom: spacing.md,
    width: 3,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
  },
  subtaskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  subtaskBarBg: {
    flex: 1,
    maxWidth: 80,
    height: 4,
    borderRadius: 2,
    backgroundColor: undefined,
    overflow: 'hidden',
  },
  subtaskBarFill: {
    height: '100%',
    borderRadius: 2,
  },
});
