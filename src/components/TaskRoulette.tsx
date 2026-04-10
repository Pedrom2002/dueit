import React, { useState, useCallback } from 'react';
import { View, StyleSheet, Modal } from 'react-native';
import { Text, Button, IconButton, useTheme } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withSpring,
  runOnJS,
  Easing,
} from 'react-native-reanimated';
import { RouletteWheel } from '@/src/components/RouletteWheel';
import { EmptyState } from '@/src/components/EmptyState';
import { useReducedMotion } from '@/src/hooks/useReducedMotion';
import { hapticSuccess } from '@/src/utils/haptics';
import { colors, spacing } from '@/src/theme';
import type { Task } from '@/src/types';

interface TaskRouletteProps {
  visible: boolean;
  onDismiss: () => void;
  unassignedTasks: Task[];
  userId: string;
  partnerId: string | undefined;
  myName: string;
  partnerName: string;
  onAssign: (taskId: string, assignedTo: string) => void;
}

export function TaskRoulette({
  visible,
  onDismiss,
  unassignedTasks,
  userId,
  partnerId,
  myName,
  partnerName,
  onAssign,
}: TaskRouletteProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();

  const rotation = useSharedValue(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<{
    task: Task;
    assignee: string;
    assigneeName: string;
  } | null>(null);

  const count = unassignedTasks.length;
  const segmentAngle = count > 0 ? 360 / count : 360;

  const handleResult = useCallback(
    (taskIndex: number) => {
      const task = unassignedTasks[taskIndex];
      // Randomly pick a partner
      const assignees = partnerId ? [userId, partnerId] : [userId];
      const assignee = assignees[Math.floor(Math.random() * assignees.length)];
      const assigneeName = assignee === userId ? myName : partnerName;
      hapticSuccess();
      setResult({ task, assignee, assigneeName });
      setSpinning(false);
    },
    [unassignedTasks, userId, partnerId, myName, partnerName],
  );

  const spin = useCallback(() => {
    if (spinning || count === 0) return;
    setSpinning(true);
    setResult(null);

    // Pick random target segment
    const targetIndex = Math.floor(Math.random() * count);
    // Calculate angle: pointer is at top (0°), segment centers at segmentAngle * i + segmentAngle/2
    // We want the target segment's center to end up at top
    const targetCenterAngle = targetIndex * segmentAngle + segmentAngle / 2;
    // Rotation goes clockwise; to bring segment center to top, rotate by (360 - targetCenterAngle)
    const baseAngle = 360 - targetCenterAngle;
    const fullRotations = (5 + Math.floor(Math.random() * 3)) * 360; // 5-7 full rotations
    const totalAngle = fullRotations + baseAngle;

    if (reduceMotion) {
      // Skip animation, show result directly
      rotation.value = withTiming(baseAngle, { duration: 0 });
      handleResult(targetIndex);
      return;
    }

    rotation.value = withSequence(
      withTiming(totalAngle, { duration: 3000, easing: Easing.out(Easing.cubic) }),
      withSpring(totalAngle + 5, { damping: 8, stiffness: 200 }, (finished) => {
        if (finished) {
          runOnJS(handleResult)(targetIndex);
        }
      }),
    );
  }, [spinning, count, segmentAngle, rotation, reduceMotion, handleResult]);

  const handleConfirm = useCallback(() => {
    if (!result) return;
    onAssign(result.task.id, result.assignee);
    setResult(null);
    onDismiss();
  }, [result, onAssign, onDismiss]);

  const handleClose = useCallback(() => {
    setResult(null);
    setSpinning(false);
    rotation.value = 0;
    onDismiss();
  }, [onDismiss, rotation]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleClose}>
      <View style={[styles.overlay]}>
        <View style={[styles.modal, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text variant="titleLarge" style={{ color: theme.colors.onSurface }}>
              {t('roulette.title')}
            </Text>
            <IconButton icon="close" onPress={handleClose} />
          </View>

          {count === 0 ? (
            <EmptyState
              icon="shuffle-variant"
              title={t('roulette.noTasks')}
              subtitle={t('roulette.noTasksSubtitle')}
            />
          ) : (
            <View style={styles.content}>
              {/* Wheel */}
              <View style={styles.wheelContainer}>
                {/* Pointer */}
                <View style={styles.pointer}>
                  <View style={styles.pointerTriangle} />
                </View>
                <Animated.View style={animatedStyle}>
                  <RouletteWheel
                    labels={unassignedTasks.map((t) => t.title)}
                    rotation={0}
                    size={280}
                  />
                </Animated.View>
              </View>

              {/* Result */}
              {result ? (
                <View style={styles.resultContainer}>
                  <Text
                    variant="titleMedium"
                    style={{ color: theme.colors.onSurface, textAlign: 'center' }}
                  >
                    {result.task.title}
                  </Text>
                  <Text
                    variant="bodyMedium"
                    style={{ color: colors.primary, textAlign: 'center', marginTop: spacing.xs }}
                  >
                    → {result.assigneeName}
                  </Text>
                  <Button
                    mode="contained"
                    onPress={handleConfirm}
                    buttonColor={colors.primary}
                    textColor="#fff"
                    style={styles.confirmButton}
                  >
                    {t('roulette.confirm')}
                  </Button>
                </View>
              ) : (
                <Button
                  mode="contained"
                  onPress={spin}
                  loading={spinning}
                  disabled={spinning}
                  buttonColor={colors.secondary}
                  textColor="#fff"
                  style={styles.spinButton}
                  icon="dice-multiple"
                >
                  {spinning ? t('roulette.spinning') : t('roulette.spin')}
                </Button>
              )}

              {count === 1 && !result && (
                <Text
                  variant="bodySmall"
                  style={{
                    color: theme.colors.onSurfaceVariant,
                    textAlign: 'center',
                    marginTop: spacing.sm,
                  }}
                >
                  {t('roulette.onlyOne')}
                </Text>
              )}
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  modal: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 24,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  content: {
    alignItems: 'center',
    padding: spacing.xl,
    gap: spacing.lg,
  },
  wheelContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pointer: {
    position: 'absolute',
    top: -4,
    zIndex: 10,
    alignSelf: 'center',
  },
  pointerTriangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderTopWidth: 16,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: colors.primary,
  },
  spinButton: {
    borderRadius: 12,
    paddingHorizontal: spacing.xl,
  },
  resultContainer: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  confirmButton: {
    borderRadius: 12,
    marginTop: spacing.sm,
  },
});
