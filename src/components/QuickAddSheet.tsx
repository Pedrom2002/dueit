import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput as RNTextInput,
  Dimensions,
  Keyboard,
  Pressable,
  ScrollView,
} from 'react-native';
import { Button, Chip, Divider, Menu, Portal, Text, useTheme } from 'react-native-paper';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  runOnJS,
  Easing,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useTranslation } from 'react-i18next';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { quickAddSchema } from '@/src/validation/schemas';
import { hapticLight, hapticSuccess } from '@/src/utils/haptics';
import { useQuickAdd } from '@/src/hooks/useAIAssistant';
import { colors, spacing, borderRadius, elevation, getColorByKey } from '@/src/theme';
import type { Category, TaskPriority } from '@/src/types';
import { DatePickerField } from '@/src/components/DatePickerField';

const SCREEN_HEIGHT = Dimensions.get('window').height;

interface QuickAddSheetProps {
  visible: boolean;
  onDismiss: () => void;
  onCreateTask: (task: {
    title: string;
    categoryId?: string;
    assignedTo?: string;
    priority?: TaskPriority;
    dueDate?: Date;
  }) => void;
  categories: Category[];
  userName: string;
  partnerName: string;
  userId?: string;
  partnerId?: string;
}

const PRIORITY_OPTIONS: { value: TaskPriority; icon: string; colorKey: string }[] = [
  { value: 'none', icon: 'flag-outline', colorKey: '' },
  { value: 'low', icon: 'flag-outline', colorKey: 'priorityLow' },
  { value: 'medium', icon: 'flag', colorKey: 'priorityMedium' },
  { value: 'high', icon: 'flag', colorKey: 'priorityHigh' },
  { value: 'urgent', icon: 'flag', colorKey: 'priorityUrgent' },
];

export function QuickAddSheet({
  visible,
  onDismiss,
  onCreateTask,
  categories,
  userName,
  partnerName,
  userId,
  partnerId,
}: QuickAddSheetProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  const inputRef = useRef<RNTextInput>(null);
  const { parseAsync, isParsing, reset: resetAI } = useQuickAdd();
  const aiTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [categoryId, setCategoryId] = useState<string | undefined>(undefined);
  const [assignedTo, setAssignedTo] = useState<string | undefined>(undefined);
  const [priority, setPriority] = useState<TaskPriority>('none');
  const [aiApplied, setAiApplied] = useState(false);

  // AI-powered natural language parsing (debounced)
  const handleTitleChange = useCallback(
    (text: string) => {
      setTitle(text);
      setAiApplied(false);
      if (aiTimerRef.current) clearTimeout(aiTimerRef.current);
      if (text.trim().length >= 8) {
        aiTimerRef.current = setTimeout(async () => {
          try {
            const result = await parseAsync(text);
            if (result && result.confidence >= 60) {
              if (result.title) setTitle(result.title);
              if (result.dueDate) setDueDate(new Date(result.dueDate));
              if (result.priority) setPriority(result.priority);
              if (result.categoryId) setCategoryId(result.categoryId);
              if (result.assignedTo === 'me' && userId) setAssignedTo(userId);
              else if (result.assignedTo === 'partner' && partnerId) setAssignedTo(partnerId);
              setAiApplied(true);
            }
          } catch {
            // silently fail — user can still fill in manually
          }
        }, 1200);
      }
    },
    [parseAsync, userId, partnerId],
  );

  // Inline picker visibility
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  const [showAssigneeMenu, setShowAssigneeMenu] = useState(false);
  const [showPriorityMenu, setShowPriorityMenu] = useState(false);

  // Animation
  const translateY = useSharedValue(SCREEN_HEIGHT);
  const backdropOpacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      translateY.value = withSpring(0, { damping: 20, stiffness: 200 });
      backdropOpacity.value = withTiming(1, { duration: 250, easing: Easing.out(Easing.quad) });
      // Auto-focus the input with a small delay for the animation
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
      return () => clearTimeout(timer);
    } else {
      translateY.value = withSpring(SCREEN_HEIGHT, { damping: 20, stiffness: 300 });
      backdropOpacity.value = withTiming(0, { duration: 200 });
      // Cancel pending AI parse when sheet closes
      if (aiTimerRef.current) clearTimeout(aiTimerRef.current);
    }
  }, [visible, translateY, backdropOpacity]);

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  const resetForm = useCallback(() => {
    setTitle('');
    setDueDate(null);
    setCategoryId(undefined);
    setAssignedTo(undefined);
    setPriority('none');
    setAiApplied(false);
    setShowDatePicker(false);
    setShowCategoryMenu(false);
    setShowAssigneeMenu(false);
    setShowPriorityMenu(false);
    resetAI();
    if (aiTimerRef.current) clearTimeout(aiTimerRef.current);
  }, [resetAI]);

  const handleDismiss = useCallback(() => {
    Keyboard.dismiss();
    onDismiss();
    // Reset form after animation completes
    setTimeout(resetForm, 300);
  }, [onDismiss, resetForm]);

  const dragGesture = useMemo(
    () =>
      Gesture.Pan()
        .onUpdate((e) => {
          if (e.translationY > 0) {
            // Rubberband effect: diminishing returns past threshold
            translateY.value = e.translationY * 0.6;
          }
        })
        .onEnd((e) => {
          if (e.translationY > 100 || e.velocityY > 500) {
            translateY.value = withTiming(SCREEN_HEIGHT, { duration: 200 });
            runOnJS(handleDismiss)();
          } else {
            translateY.value = withSpring(0, { damping: 20, stiffness: 200 });
          }
        }),
    [handleDismiss, translateY],
  );

  const handleCreate = useCallback(() => {
    const result = quickAddSchema.safeParse({ title: title.trim() });
    if (!result.success) {
      return;
    }
    Keyboard.dismiss();
    hapticSuccess();
    onCreateTask({
      title: result.data.title,
      categoryId,
      assignedTo,
      priority: priority === 'none' ? undefined : priority,
      dueDate: dueDate ?? undefined,
    });
    onDismiss();
    // Reset form after animation completes
    setTimeout(resetForm, 300);
  }, [title, categoryId, assignedTo, priority, dueDate, onCreateTask, onDismiss, resetForm]);

  // Chip label helpers
  const selectedCategory = categories.find((c) => c.id === categoryId);

  const getAssigneeLabel = (): string => {
    if (!assignedTo) return t('assignment.anyone');
    if (assignedTo === userId) return userName || t('assignment.me');
    if (assignedTo === partnerId) return partnerName || t('assignment.partner');
    return t('assignment.anyone');
  };

  const getPriorityLabel = (): string => {
    return t(`priority.${priority}` as const);
  };

  const getPriorityColor = (): string | undefined => {
    const opt = PRIORITY_OPTIONS.find((p) => p.value === priority);
    if (!opt || !opt.colorKey) return undefined;
    return getColorByKey(opt.colorKey);
  };

  const dueDateLabel = dueDate
    ? dueDate.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })
    : t('tasks.dueDate');

  if (!visible) return null;

  return (
    <Portal>
      {/* Backdrop */}
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={handleDismiss} />
      </Animated.View>

      {/* Sheet */}
      <Animated.View style={[styles.sheet, sheetStyle, { backgroundColor: theme.colors.surface }]}>
        {/* Handle */}
        <GestureDetector gesture={dragGesture}>
          <Animated.View style={styles.handleContainer}>
            <View style={[styles.handle, { backgroundColor: theme.colors.outlineVariant }]} />
          </Animated.View>
        </GestureDetector>

        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
          {/* Title Input */}
          <RNTextInput
            ref={inputRef}
            value={title}
            onChangeText={handleTitleChange}
            placeholder={t('aiAssistant.quickAddPlaceholder')}
            placeholderTextColor={theme.colors.onSurfaceVariant}
            style={[
              styles.input,
              {
                color: theme.colors.onSurface,
                borderBottomColor: theme.colors.outlineVariant,
              },
            ]}
            multiline
            maxLength={200}
            returnKeyType="done"
            blurOnSubmit
            onSubmitEditing={() => {
              if (title.trim().length > 0) handleCreate();
            }}
            accessibilityLabel={t('tasks.whatToDo')}
            testID="quick-add-sheet-input"
          />

          {/* AI parsing indicator */}
          {isParsing && (
            <Animated.View
              entering={FadeIn.duration(200)}
              exiting={FadeOut.duration(200)}
              style={styles.aiIndicator}
            >
              <MaterialCommunityIcons name="auto-fix" size={14} color={colors.primary} />
              <Text variant="bodySmall" style={{ color: colors.primary }}>
                {t('aiAssistant.quickAddParsing')}
              </Text>
            </Animated.View>
          )}
          {aiApplied && !isParsing && (
            <Animated.View
              entering={FadeIn.duration(200)}
              exiting={FadeOut.duration(200)}
              style={styles.aiIndicator}
            >
              <MaterialCommunityIcons
                name="check-circle-outline"
                size={14}
                color={colors.success}
              />
              <Text variant="bodySmall" style={{ color: colors.success }}>
                {t('aiAssistant.autoCategorized')}
              </Text>
            </Animated.View>
          )}

          {/* Quick-action Chips */}
          <View style={styles.chipsRow}>
            {/* Date Chip */}
            <Chip
              icon="calendar"
              selected={!!dueDate}
              onPress={() => {
                hapticLight();
                setShowDatePicker((v) => !v);
                setShowCategoryMenu(false);
                setShowAssigneeMenu(false);
                setShowPriorityMenu(false);
              }}
              style={[styles.chip, dueDate && { backgroundColor: colors.primary + '20' }]}
              textStyle={styles.chipText}
              compact
              testID="quick-add-date-chip"
              accessibilityRole="button"
              accessibilityLabel={t('tasks.dueDate')}
              accessibilityState={{ selected: !!dueDate }}
            >
              {dueDateLabel}
            </Chip>

            {/* Category Chip */}
            <Menu
              visible={showCategoryMenu}
              onDismiss={() => setShowCategoryMenu(false)}
              anchor={
                <Chip
                  icon="folder-outline"
                  selected={!!categoryId}
                  onPress={() => {
                    hapticLight();
                    setShowCategoryMenu(true);
                    setShowDatePicker(false);
                    setShowAssigneeMenu(false);
                    setShowPriorityMenu(false);
                  }}
                  style={[
                    styles.chip,
                    categoryId && {
                      backgroundColor: (selectedCategory?.color ?? colors.primary) + '20',
                    },
                  ]}
                  textStyle={styles.chipText}
                  compact
                  testID="quick-add-category-chip"
                  accessibilityRole="button"
                  accessibilityLabel={t('categories.title')}
                  accessibilityState={{ selected: !!categoryId }}
                >
                  {selectedCategory?.name ?? t('categories.title')}
                </Chip>
              }
              contentStyle={{ backgroundColor: theme.colors.surface }}
            >
              <Menu.Item
                title={t('categories.all')}
                onPress={() => {
                  setCategoryId(undefined);
                  setShowCategoryMenu(false);
                }}
              />
              <Divider />
              {categories.map((cat) => (
                <Menu.Item
                  key={cat.id}
                  title={cat.name}
                  leadingIcon={() => <Text style={{ fontSize: 16 }}>{cat.icon}</Text>}
                  onPress={() => {
                    hapticLight();
                    setCategoryId(cat.id);
                    setShowCategoryMenu(false);
                  }}
                />
              ))}
            </Menu>

            {/* Assignee Chip */}
            <Menu
              visible={showAssigneeMenu}
              onDismiss={() => setShowAssigneeMenu(false)}
              anchor={
                <Chip
                  icon="account-outline"
                  selected={!!assignedTo}
                  onPress={() => {
                    hapticLight();
                    setShowAssigneeMenu(true);
                    setShowDatePicker(false);
                    setShowCategoryMenu(false);
                    setShowPriorityMenu(false);
                  }}
                  style={[styles.chip, assignedTo && { backgroundColor: colors.secondary + '20' }]}
                  textStyle={styles.chipText}
                  compact
                  testID="quick-add-assignee-chip"
                  accessibilityRole="button"
                  accessibilityLabel={t('tasks.assignedTo')}
                  accessibilityState={{ selected: !!assignedTo }}
                >
                  {getAssigneeLabel()}
                </Chip>
              }
              contentStyle={{ backgroundColor: theme.colors.surface }}
            >
              <Menu.Item
                title={`${t('assignment.me')}${userName ? ` (${userName})` : ''}`}
                leadingIcon="account"
                onPress={() => {
                  hapticLight();
                  setAssignedTo(userId);
                  setShowAssigneeMenu(false);
                }}
              />
              {partnerId ? (
                <Menu.Item
                  title={`${t('assignment.partner')}${partnerName ? ` (${partnerName})` : ''}`}
                  leadingIcon="account-outline"
                  onPress={() => {
                    hapticLight();
                    setAssignedTo(partnerId);
                    setShowAssigneeMenu(false);
                  }}
                />
              ) : null}
              <Menu.Item
                title={t('assignment.anyone')}
                leadingIcon="account-group-outline"
                onPress={() => {
                  hapticLight();
                  setAssignedTo(undefined);
                  setShowAssigneeMenu(false);
                }}
              />
            </Menu>

            {/* Priority Chip */}
            <Menu
              visible={showPriorityMenu}
              onDismiss={() => setShowPriorityMenu(false)}
              anchor={
                <Chip
                  icon={PRIORITY_OPTIONS.find((p) => p.value === priority)?.icon ?? 'flag-outline'}
                  selected={priority !== 'none'}
                  onPress={() => {
                    hapticLight();
                    setShowPriorityMenu(true);
                    setShowDatePicker(false);
                    setShowCategoryMenu(false);
                    setShowAssigneeMenu(false);
                  }}
                  style={[
                    styles.chip,
                    priority !== 'none' && {
                      backgroundColor: (getPriorityColor() ?? colors.primary) + '20',
                    },
                  ]}
                  textStyle={styles.chipText}
                  compact
                  testID="quick-add-priority-chip"
                  accessibilityRole="button"
                  accessibilityLabel={t('tasks.priority')}
                  accessibilityState={{ selected: priority !== 'none' }}
                >
                  {getPriorityLabel()}
                </Chip>
              }
              contentStyle={{ backgroundColor: theme.colors.surface }}
            >
              {PRIORITY_OPTIONS.map((opt) => (
                <Menu.Item
                  key={opt.value}
                  title={t(`priority.${opt.value}` as const)}
                  leadingIcon={opt.icon}
                  onPress={() => {
                    hapticLight();
                    setPriority(opt.value);
                    setShowPriorityMenu(false);
                  }}
                />
              ))}
            </Menu>
          </View>

          {/* Inline Date Picker */}
          {showDatePicker && (
            <View style={styles.inlinePicker}>
              <DatePickerField
                value={dueDate}
                onChange={(date) => {
                  setDueDate(date);
                }}
                placeholder={t('tasks.dueDate')}
              />
            </View>
          )}

          {/* Create Button */}
          <Button
            mode="contained"
            onPress={handleCreate}
            disabled={title.trim().length === 0}
            style={styles.createButton}
            buttonColor={colors.primary}
            textColor="#fff"
            icon="plus"
            testID="quick-add-sheet-create"
          >
            {t('tasks.createTask')}
          </Button>
        </ScrollView>
      </Animated.View>
    </Portal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    zIndex: 100,
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: SCREEN_HEIGHT * 0.7,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    zIndex: 101,
    ...elevation.xl,
  },
  handleContainer: {
    alignItems: 'center',
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
  },
  content: {
    padding: spacing.xl,
    paddingTop: spacing.md,
  },
  input: {
    fontSize: 20,
    fontWeight: '500',
    minHeight: 56,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginBottom: spacing.lg,
  },
  aiIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  chip: {
    height: 36,
  },
  chipText: {
    fontSize: 13,
  },
  inlinePicker: {
    marginBottom: spacing.lg,
  },
  createButton: {
    borderRadius: borderRadius.md,
    paddingVertical: 2,
  },
});
