import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import {
  Text,
  Searchbar,
  useTheme,
  Chip,
  Portal,
  Dialog,
  Button,
  IconButton,
} from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import DraggableFlatList, {
  type RenderItemParams,
  ScaleDecorator,
} from 'react-native-draggable-flatlist';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
// CategoryChips inlined in the unified filter row
import { TaskCard } from '@/src/components/TaskCard';
import { EmptyState } from '@/src/components/EmptyState';
import { SkeletonTaskList } from '@/src/components/SkeletonTaskCard';
import { QuickAdd } from '@/src/components/QuickAdd';
import { CompleteTaskModal } from '@/src/components/CompleteTaskModal';
import { SortSelector } from '@/src/components/SortSelector';
import { useUIStore, type TimePeriodFilter } from '@/src/stores/uiStore';
import { useAuthStore, selectUser, selectPartner, selectCouple } from '@/src/stores/authStore';
import { useTasks } from '@/src/hooks/useTasks';
import { useSortedTasks } from '@/src/hooks/useSortedTasks';
import { useCategories } from '@/src/hooks/useCategories';
import { getAssigneeInfo } from '@/src/utils/assignee';
import { DueitRefreshControl } from '@/src/components/AnimatedRefreshControl';
import { colors, spacing, borderRadius } from '@/src/theme';
import { SwipeableTabView } from '@/src/components/SwipeableTabView';
import { TaskRoulette } from '@/src/components/TaskRoulette';
import { useTaskRoulette } from '@/src/hooks/useTaskRoulette';
import type { Task, Subtask } from '@/src/types';

function isInPeriod(task: Task, filter: TimePeriodFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'once') return !task.isRecurring || !task.recurrenceRule;
  if (!task.isRecurring || !task.recurrenceRule) return false;
  if (filter === 'daily') return task.recurrenceRule.frequency === 'daily';
  if (filter === 'weekly') return task.recurrenceRule.frequency === 'weekly';
  if (filter === 'monthly') return task.recurrenceRule.frequency === 'monthly';
  if (filter === 'yearly') return task.recurrenceRule.frequency === 'yearly';
  return true;
}

export default function TasksScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { selectedCategoryId, setCategory, timePeriodFilter, setTimePeriodFilter } = useUIStore();
  const user = useAuthStore(selectUser);
  const partner = useAuthStore(selectPartner);
  const couple = useAuthStore(selectCouple);

  const {
    tasks,
    isLoading,
    toggleComplete,
    updateTask,
    createTask,
    removeTask,
    removeSimilarTasks,
    reorderTasks,
  } = useTasks();
  const sortBy = useUIStore((s) => s.sortBy);
  const { categories } = useCategories();

  const [taskSearch, setTaskSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [confirmTask, setConfirmTask] = useState<Task | null>(null);
  const [deleteTask, setDeleteTask] = useState<Task | null>(null);
  const [showDeleteAllConfirm, setShowDeleteAllConfirm] = useState(false);
  const [rouletteVisible, setRouletteVisible] = useState(false);
  const { unassignedTasks } = useTaskRoulette(tasks);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(taskSearch), 300);
    return () => clearTimeout(timer);
  }, [taskSearch]);

  const userName = user?.displayName ?? t('assignment.me');
  const partnerName = partner?.displayName ?? t('assignment.partner');

  const normalize = useCallback(
    (s: string) =>
      s
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase(),
    [],
  );

  const categoryIds = useMemo(() => new Set(categories.map((c) => c.id)), [categories]);

  const filterByCategory = useCallback(
    (list: Task[]) => {
      if (!selectedCategoryId) return list;
      if (selectedCategoryId === '__other__') {
        return list.filter((tk) => !tk.categoryId || !categoryIds.has(tk.categoryId));
      }
      return list.filter((tk) => tk.categoryId === selectedCategoryId);
    },
    [selectedCategoryId, categoryIds],
  );

  const hasPendingTasks = useMemo(() => {
    let filtered = filterByCategory(tasks);
    filtered = filtered.filter((tk) => isInPeriod(tk, timePeriodFilter));
    return filtered.some((tk) => tk.status !== 'completed');
  }, [tasks, filterByCategory, timePeriodFilter]);

  const pendingTasks = useMemo(() => {
    let filtered = filterByCategory(tasks);
    filtered = filtered.filter((tk) => isInPeriod(tk, timePeriodFilter));
    filtered = filtered.filter((tk) => tk.status !== 'completed');
    if (debouncedSearch.trim()) {
      const q = normalize(debouncedSearch);
      filtered = filtered.filter(
        (tk) =>
          normalize(tk.title).includes(q) ||
          (tk.description && normalize(tk.description).includes(q)),
      );
    }
    return filtered;
  }, [tasks, filterByCategory, timePeriodFilter, debouncedSearch, normalize]);

  const sortedPendingTasks = useSortedTasks(pendingTasks);

  const handleDragEnd = useCallback(
    ({ data }: { data: Task[] }) => {
      const updates = data.map((task, index) => ({ taskId: task.id, sortOrder: index }));
      reorderTasks.mutate(updates);
    },
    [reorderTasks],
  );

  const categoryName = useCallback(
    (id: string) => categories.find((c) => c.id === id)?.name ?? '',
    [categories],
  );

  const categoryColor = useCallback(
    (id: string) => categories.find((c) => c.id === id)?.color,
    [categories],
  );

  const handleTaskPress = useCallback((task: Task) => {
    router.push(`/task/${task.id}`);
  }, []);

  const handleQuickAdd = useCallback(
    (title: string) => {
      if (!couple) return;
      createTask.mutate({
        title,
        coupleId: couple.id,
        categoryId: selectedCategoryId ?? '',
        createdBy: user?.id ?? '',
        status: 'pending',
        priority: 'none',
        isRecurring: false,
        subtasks: [],
        sortOrder: 0,
      });
    },
    [couple, createTask, selectedCategoryId, user?.id],
  );

  const handleToggleComplete = useCallback(
    (task: Task) => {
      if (task.status === 'completed') {
        // Uncompleting: no confirmation needed
        toggleComplete.mutate({ taskId: task.id, currentStatus: task.status });
      } else {
        // Completing: show confirmation modal
        setConfirmTask(task);
      }
    },
    [toggleComplete],
  );

  const handleDelete = useCallback((task: Task) => setDeleteTask(task), []);

  const confirmDelete = useCallback(() => {
    if (!deleteTask) return;
    removeTask.mutate(deleteTask.id);
    setDeleteTask(null);
  }, [deleteTask, removeTask]);

  const similarTaskCount = useMemo(() => {
    if (!deleteTask) return 0;
    return tasks.filter((tk) => tk.title === deleteTask.title).length;
  }, [deleteTask, tasks]);

  const confirmDeleteAllSimilar = useCallback(() => {
    if (!deleteTask) return;
    removeSimilarTasks.mutate(deleteTask.title);
    setShowDeleteAllConfirm(false);
    setDeleteTask(null);
  }, [deleteTask, removeSimilarTasks]);

  const handleConfirmComplete = useCallback(
    (
      completedBy: string,
      updatedSubtasks: Subtask[],
      completionNote?: string,
      photoUri?: string,
    ) => {
      if (!confirmTask) return;
      const subtasksChanged =
        JSON.stringify(confirmTask.subtasks) !== JSON.stringify(updatedSubtasks);
      const updates: Partial<Task> = {};
      if (subtasksChanged) updates.subtasks = updatedSubtasks;
      if (completionNote) updates.completionNote = completionNote;
      if (photoUri) updates.completionPhotoUrl = photoUri;
      if (Object.keys(updates).length > 0) {
        updateTask.mutate({ taskId: confirmTask.id, updates });
      }
      toggleComplete.mutate({
        taskId: confirmTask.id,
        currentStatus: confirmTask.status,
      });
      setConfirmTask(null);
    },
    [confirmTask, toggleComplete, updateTask],
  );

  const renderItem = useCallback(
    ({ item: task }: { item: Task }) => {
      const info = getAssigneeInfo(task, user?.id ?? '', userName, partnerName);
      return (
        <TaskCard
          task={task}
          categoryName={selectedCategoryId ? undefined : categoryName(task.categoryId)}
          categoryColor={selectedCategoryId ? undefined : categoryColor(task.categoryId)}
          assigneeName={info.name}
          isPartnerA={info.isMe}
          onPress={handleTaskPress}
          onToggleComplete={handleToggleComplete}
          onDelete={handleDelete}
        />
      );
    },
    [
      user?.id,
      userName,
      partnerName,
      selectedCategoryId,
      categoryName,
      categoryColor,
      handleTaskPress,
      handleToggleComplete,
      handleDelete,
    ],
  );

  const handleRefresh = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ['tasks', couple?.id] });
  }, [queryClient, couple?.id]);

  if (isLoading) {
    return (
      <SwipeableTabView tabIndex={1}>
        <View
          style={[
            styles.screen,
            { backgroundColor: theme.colors.background, paddingTop: insets.top },
          ]}
        >
          <View
            style={[
              styles.headerGradient,
              { backgroundColor: theme.dark ? theme.colors.surface : colors.primaryLight },
            ]}
          >
            <View style={styles.header}>
              <Text
                variant="headlineLarge"
                style={{ color: theme.colors.onBackground }}
                accessibilityRole="header"
              >
                {t('tasks.title')}
              </Text>
            </View>
          </View>
          <SkeletonTaskList count={6} />
        </View>
      </SwipeableTabView>
    );
  }

  return (
    <SwipeableTabView tabIndex={1}>
      <View
        style={[
          styles.screen,
          { backgroundColor: theme.colors.background, paddingTop: insets.top },
        ]}
        testID="tasks-screen"
      >
        <View
          style={[
            styles.headerGradient,
            { backgroundColor: theme.dark ? theme.colors.surface : colors.primaryLight },
          ]}
        >
          <View style={styles.headerRow}>
            <Text
              variant="headlineLarge"
              style={{ color: theme.colors.onBackground }}
              accessibilityRole="header"
            >
              {t('tasks.title')}
            </Text>
            {partner && unassignedTasks.length > 0 && (
              <IconButton
                icon="dice-multiple"
                size={24}
                onPress={() => setRouletteVisible(true)}
                accessibilityLabel={t('roulette.title')}
              />
            )}
          </View>

          {/* Category + Period chips */}
          <View style={styles.filtersContainer}>
            <View style={styles.chipWrap}>
              <Chip
                selected={selectedCategoryId === null}
                onPress={() => setCategory(null)}
                compact
                style={[
                  styles.filterChip,
                  selectedCategoryId === null && { backgroundColor: theme.colors.primary },
                ]}
                textStyle={selectedCategoryId === null ? { color: '#FFFFFF' } : undefined}
                showSelectedCheck={false}
                accessibilityLabel={t('categories.all')}
                accessibilityRole="button"
                accessibilityState={{ selected: selectedCategoryId === null }}
              >
                {t('categories.all')}
              </Chip>
              {categories.map((cat) => (
                <Chip
                  key={cat.id}
                  selected={selectedCategoryId === cat.id}
                  onPress={() => setCategory(cat.id)}
                  compact
                  style={[
                    styles.filterChip,
                    selectedCategoryId === cat.id && { backgroundColor: theme.colors.primary },
                  ]}
                  textStyle={selectedCategoryId === cat.id ? { color: '#FFFFFF' } : undefined}
                  showSelectedCheck={false}
                  accessibilityLabel={cat.name}
                  accessibilityRole="button"
                  accessibilityState={{ selected: selectedCategoryId === cat.id }}
                >
                  {cat.icon} {cat.name}
                </Chip>
              ))}
              <Chip
                selected={selectedCategoryId === '__other__'}
                onPress={() => setCategory(selectedCategoryId === '__other__' ? null : '__other__')}
                compact
                style={[
                  styles.filterChip,
                  selectedCategoryId === '__other__' && { backgroundColor: theme.colors.primary },
                ]}
                textStyle={selectedCategoryId === '__other__' ? { color: '#FFFFFF' } : undefined}
                showSelectedCheck={false}
                accessibilityLabel={t('categories.other')}
                accessibilityRole="button"
                accessibilityState={{ selected: selectedCategoryId === '__other__' }}
              >
                {t('categories.other')}
              </Chip>
            </View>
            <Text
              variant="labelSmall"
              style={[styles.periodLabel, { color: theme.colors.onSurfaceVariant }]}
            >
              {t('templates.frequency')}
            </Text>
            <View style={styles.chipWrap}>
              <Chip
                selected={timePeriodFilter === 'all'}
                onPress={() => setTimePeriodFilter('all')}
                compact
                style={[
                  styles.filterChip,
                  timePeriodFilter === 'all' && { backgroundColor: theme.colors.primary + '25' },
                ]}
                textStyle={timePeriodFilter === 'all' ? { color: theme.colors.primary } : undefined}
                showSelectedCheck={false}
                accessibilityLabel={t('common.all')}
                accessibilityRole="button"
                accessibilityState={{ selected: timePeriodFilter === 'all' }}
              >
                {t('common.all')}
              </Chip>
              {(['daily', 'weekly', 'monthly', 'yearly', 'once'] as const).map((p) => (
                <Chip
                  key={p}
                  selected={timePeriodFilter === p}
                  onPress={() => setTimePeriodFilter(timePeriodFilter === p ? 'all' : p)}
                  compact
                  style={[
                    styles.filterChip,
                    timePeriodFilter === p && { backgroundColor: theme.colors.primary + '25' },
                  ]}
                  textStyle={timePeriodFilter === p ? { color: theme.colors.primary } : undefined}
                  showSelectedCheck={false}
                  accessibilityLabel={t(`home.${p}`)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: timePeriodFilter === p }}
                >
                  {t(`home.${p}`)}
                </Chip>
              ))}
            </View>
          </View>
        </View>

        {hasPendingTasks ? (
          <View style={styles.searchSortRow}>
            <Searchbar
              placeholder={t('tasks.search')}
              value={taskSearch}
              onChangeText={setTaskSearch}
              style={styles.searchBar}
              inputStyle={styles.searchInput}
              elevation={0}
              accessibilityLabel={t('tasks.search')}
              accessibilityRole="search"
            />
            <SortSelector />
          </View>
        ) : null}

        {sortedPendingTasks.length === 0 ? (
          <EmptyState
            icon="checkbox-marked-circle-outline"
            title={t('empty.tasksTitle')}
            subtitle={t('empty.tasksSubtitle')}
            actionLabel={t('empty.tasksAction')}
            onAction={() => router.push('/task/new')}
          />
        ) : sortBy === 'sortOrder' ? (
          <GestureHandlerRootView style={{ flex: 1 }}>
            <DraggableFlatList
              data={sortedPendingTasks}
              keyExtractor={(item) => item.id}
              onDragEnd={handleDragEnd}
              contentContainerStyle={styles.scrollContent}
              renderItem={({ item, drag, isActive }: RenderItemParams<Task>) => {
                const info = getAssigneeInfo(item, user?.id ?? '', userName, partnerName);
                return (
                  <ScaleDecorator>
                    <Pressable
                      onLongPress={drag}
                      disabled={isActive}
                      style={{ opacity: isActive ? 0.8 : 1 }}
                      accessibilityHint={t('accessibility.longPressToReorder')}
                    >
                      <TaskCard
                        task={item}
                        categoryName={
                          selectedCategoryId ? undefined : categoryName(item.categoryId)
                        }
                        categoryColor={
                          selectedCategoryId ? undefined : categoryColor(item.categoryId)
                        }
                        assigneeName={info.name}
                        isPartnerA={info.isMe}
                        onPress={handleTaskPress}
                        onToggleComplete={handleToggleComplete}
                        onDelete={handleDelete}
                      />
                    </Pressable>
                  </ScaleDecorator>
                );
              }}
            />
          </GestureHandlerRootView>
        ) : (
          <FlashList
            data={sortedPendingTasks}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.scrollContent}
            renderItem={renderItem}
            refreshControl={<DueitRefreshControl refreshing={false} onRefresh={handleRefresh} />}
          />
        )}

        <QuickAdd onSubmit={handleQuickAdd} onExpand={() => router.push('/task/new')} />

        <TaskRoulette
          visible={rouletteVisible}
          onDismiss={() => setRouletteVisible(false)}
          unassignedTasks={unassignedTasks}
          userId={user?.id ?? ''}
          partnerId={partner?.id}
          myName={userName}
          partnerName={partnerName}
          onAssign={(taskId, assignedTo) => updateTask.mutate({ taskId, updates: { assignedTo } })}
        />

        <CompleteTaskModal
          visible={!!confirmTask}
          task={confirmTask}
          coupleId={couple?.id}
          userName={userName}
          partnerName={partnerName}
          userId={user?.id ?? ''}
          partnerId={partner?.id}
          onDismiss={() => setConfirmTask(null)}
          onConfirm={handleConfirmComplete}
        />

        <Portal>
          <Dialog
            visible={!!deleteTask && !showDeleteAllConfirm}
            onDismiss={() => setDeleteTask(null)}
          >
            <Dialog.Title>{t('tasks.deleteTask')}</Dialog.Title>
            <Dialog.Content>
              <Text variant="bodyMedium">{t('tasks.deleteConfirm')}</Text>
            </Dialog.Content>
            <Dialog.Actions
              style={{ flexDirection: 'column', alignItems: 'stretch', paddingHorizontal: 16 }}
            >
              <Button onPress={confirmDelete} textColor={colors.error}>
                {t('tasks.deleteThisOnly')}
              </Button>
              {similarTaskCount > 1 && (
                <Button onPress={() => setShowDeleteAllConfirm(true)} textColor={colors.error}>
                  {t('tasks.deleteAllSimilar')}
                </Button>
              )}
              <Button onPress={() => setDeleteTask(null)}>{t('common.cancel')}</Button>
            </Dialog.Actions>
          </Dialog>

          <Dialog visible={showDeleteAllConfirm} onDismiss={() => setShowDeleteAllConfirm(false)}>
            <Dialog.Title>{t('tasks.deleteTask')}</Dialog.Title>
            <Dialog.Content>
              <Text variant="bodyMedium">
                {t('tasks.deleteAllConfirm', {
                  count: similarTaskCount,
                  title: deleteTask?.title ?? '',
                })}
              </Text>
            </Dialog.Content>
            <Dialog.Actions>
              <Button onPress={() => setShowDeleteAllConfirm(false)}>{t('common.cancel')}</Button>
              <Button onPress={confirmDeleteAllSimilar} textColor={colors.error}>
                {t('common.delete')}
              </Button>
            </Dialog.Actions>
          </Dialog>
        </Portal>
      </View>
    </SwipeableTabView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  center: { justifyContent: 'center', alignItems: 'center' },
  headerGradient: {
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
    paddingBottom: spacing.md,
  },
  header: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xs,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xs,
  },
  searchSortRow: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    gap: spacing.xs,
  },
  searchBar: {
    height: 40,
    borderRadius: 20,
  },
  searchInput: {
    fontSize: 14,
    minHeight: 40,
  },
  scrollContent: { paddingBottom: spacing.scrollBottom },
  filtersContainer: {
    gap: spacing.sm,
  },
  periodLabel: {
    paddingHorizontal: spacing.lg,
    marginBottom: -4,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  chipScroll: {
    maxHeight: 36,
  },
  chipRow: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    alignItems: 'center',
  },
  filterChip: {
    borderRadius: 16,
    height: 32,
  },
});
