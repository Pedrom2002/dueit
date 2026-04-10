import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, StyleSheet, SectionList } from 'react-native';
import { Text, Menu, Portal, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { EmptyState } from '@/src/components/EmptyState';
import { SkeletonTaskList } from '@/src/components/SkeletonTaskCard';
import { TaskCard } from '@/src/components/TaskCard';
import { TaskCompletionAnimation } from '@/src/components/TaskCompletionAnimation';
import { TodayHeader, getGreeting } from '@/src/components/TodayHeader';
import { useCelebrationStore } from '@/src/stores/celebrationStore';
import { PeriodStatsRow } from '@/src/components/PeriodStatsRow';
import { UpcomingDaysSection, type UpcomingDay } from '@/src/components/UpcomingDaysSection';
import { SwipeableTabView } from '@/src/components/SwipeableTabView';
import { TodayEventsList, ShoppingReminder, PinnedNotesList } from '@/src/components/TodayWidgets';
import { getLocalStreak } from '@/src/services/streakService';
import { scheduleDailyBriefing, scheduleWeeklySummary } from '@/src/services/dailyBriefingService';
import { useAuthStore, selectUser, selectPartner, selectCouple } from '@/src/stores/authStore';
import { useUIStore, type TimePeriodFilter } from '@/src/stores/uiStore';
import { useTasks } from '@/src/hooks/useTasks';
import { useEvents } from '@/src/hooks/useEvents';
import { useShopping } from '@/src/hooks/useShopping';
import { useNotes } from '@/src/hooks/useNotes';
import { getAssigneeInfo } from '@/src/utils/assignee';
import { computeNextDueDate } from '@/src/utils/recurrence';
import { smartSort } from '@/src/utils/taskSort';
import { DeleteTaskDialog } from '@/src/components/DeleteTaskDialog';
import { DailyTipCard } from '@/src/components/DailyTipCard';
import { ForgottenTasksCard } from '@/src/components/ForgottenTasksCard';
import { ImbalanceBanner } from '@/src/components/ImbalanceBanner';
import { ConflictResolutionModal } from '@/src/components/ConflictResolutionModal';
import { useConflictPrevention } from '@/src/hooks/useConflictPrevention';
import { RetroPromptModal } from '@/src/components/RetroPromptModal';
import { shouldShowRetroPrompt } from '@/src/services/retrospectiveService';
import { DueitRefreshControl } from '@/src/components/AnimatedRefreshControl';
import { SNOOZE_OPTIONS, computeSnoozeDate } from '@/src/utils/snooze';
import { colors, spacing, borderRadius } from '@/src/theme';
import { logger } from '@/src/utils/logger';
import type { Task } from '@/src/types';

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export default function TodayScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const router = useRouter();
  const queryClient = useQueryClient();

  const user = useAuthStore(selectUser);
  const partner = useAuthStore(selectPartner);
  const couple = useAuthStore(selectCouple);
  const {
    tasks,
    isLoading: tasksLoading,
    toggleComplete,
    updateTask,
    removeTask,
    removeSimilarTasks,
  } = useTasks();
  const { events } = useEvents();
  const { items: shoppingItems } = useShopping();
  const { notes } = useNotes();
  const conflictState = useConflictPrevention(tasks);

  const userName = user?.displayName ?? t('assignment.me');
  const partnerName = partner?.displayName ?? t('assignment.partner');

  const [conflictModalVisible, setConflictModalVisible] = useState(false);
  const [deleteTaskTarget, setDeleteTaskTarget] = useState<Task | null>(null);
  const [deferTaskTarget, setDeferTaskTarget] = useState<Task | null>(null);
  const [deferMenuAnchor, setDeferMenuAnchor] = useState({ x: 0, y: 0 });
  const showCelebration = useCelebrationStore((s) => s.show);
  const [completingTaskId, setCompletingTaskId] = useState<string | null>(null);
  const [showRetroPrompt, setShowRetroPrompt] = useState(() => shouldShowRetroPrompt());

  // Track today's date key so it refreshes after midnight
  const [todayKey, setTodayKey] = useState(() => {
    const n = new Date();
    return `${n.getFullYear()}-${n.getMonth()}-${n.getDate()}`;
  });

  useEffect(() => {
    const check = () => {
      const n = new Date();
      const key = `${n.getFullYear()}-${n.getMonth()}-${n.getDate()}`;
      if (key !== todayKey) setTodayKey(key);
    };
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, [todayKey]);

  const today = useMemo(() => {
    const [y, m, d] = todayKey.split('-').map(Number);
    return new Date(y, m, d);
  }, [todayKey]);

  const tomorrow = useMemo(() => {
    return new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  }, [today]);

  const { setTimePeriodFilter } = useUIStore();

  // Schedule daily briefing & weekly summary notifications
  useEffect(() => {
    if (!user || tasksLoading) return;
    const myPending = tasks.filter(
      (tk) => tk.status !== 'completed' && tk.assignedTo === user.id,
    ).length;
    const partnerPending = partner
      ? tasks.filter((tk) => tk.status !== 'completed' && tk.assignedTo === partner.id).length
      : 0;
    const streak = getLocalStreak(user.id).currentStreak;
    scheduleDailyBriefing(userName, myPending, partnerPending, streak, t).catch((e) =>
      logger.warn('Daily briefing scheduling failed', e),
    );

    const completedWeek = tasks.filter((tk) => {
      if (tk.status !== 'completed' || !tk.completedAt) return false;
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      return tk.completedAt >= weekAgo;
    });
    const myDone = completedWeek.filter((tk) => tk.completedBy === user.id).length;
    const partnerDone = completedWeek.filter((tk) => tk.completedBy === partner?.id).length;
    scheduleWeeklySummary(
      completedWeek.length,
      userName,
      partnerName,
      myDone,
      partnerDone,
      t,
    ).catch((e) => logger.warn('Weekly summary scheduling failed', e));
  }, [user, partner, tasks, tasksLoading, userName, partnerName, t]);

  // === Task computations (single pass) ===
  const { overdueTasks, pendingToday, completedToday, totalPending, totalCompleted, periodStats } =
    useMemo(() => {
      const overdue: Task[] = [];
      const todayPending: Task[] = [];
      const todayCompleted: Task[] = [];
      const noDueDatePending: Task[] = [];
      let pending = 0;
      let completed = 0;
      const stats = {
        daily: { done: 0, total: 0 },
        weekly: { done: 0, total: 0 },
        monthly: { done: 0, total: 0 },
      };

      for (const task of tasks) {
        const isComplete = task.status === 'completed';
        if (isComplete) completed++;
        else pending++;

        const isToday = task.dueDate && isSameDay(task.dueDate, today);
        if (isToday && isComplete) todayCompleted.push(task);
        else if (isToday && !isComplete) todayPending.push(task);
        else if (!isComplete && task.dueDate && task.dueDate < today) overdue.push(task);
        else if (!isComplete && !task.dueDate) noDueDatePending.push(task);

        if (task.isRecurring && task.recurrenceRule) {
          const freq = task.recurrenceRule.frequency;
          if (freq === 'daily' || freq === 'weekly' || freq === 'monthly') {
            stats[freq].total++;
            if (isComplete) stats[freq].done++;
          }
        }
      }

      return {
        overdueTasks: overdue.sort(smartSort),
        pendingToday: [...todayPending, ...noDueDatePending].sort(smartSort),
        completedToday: todayCompleted,
        totalPending: pending,
        totalCompleted: completed,
        periodStats: stats,
      };
    }, [tasks, today]);

  const totalTodayTasks = pendingToday.length + completedToday.length + overdueTasks.length;

  const handlePeriodPress = useCallback(
    (period: TimePeriodFilter) => {
      setTimePeriodFilter(period);
      router.push('/(tabs)/tasks');
    },
    [setTimePeriodFilter, router],
  );

  // === Events today ===
  const todayEvents = useMemo(
    () =>
      events
        .filter((e) => isSameDay(e.date, today))
        .sort((a, b) => (a.time ?? '').localeCompare(b.time ?? '')),
    [events, today],
  );

  // === Upcoming days (next 7 days, with recurring task projection) ===
  const UPCOMING_DAYS = 7;
  const upcomingDays: UpcomingDay[] = useMemo(() => {
    const toDateKey = (d: Date) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

    const days: Date[] = [];
    for (let i = 1; i <= UPCOMING_DAYS; i++) {
      days.push(new Date(today.getFullYear(), today.getMonth(), today.getDate() + i));
    }
    const beyondLast = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + UPCOMING_DAYS + 1,
    );

    type DayData = UpcomingDay;
    const dayMap = new Map<string, DayData>();
    for (const d of days) {
      const key = toDateKey(d);
      dayMap.set(key, { date: d, key, tasks: [], events: [] });
    }

    for (const task of tasks) {
      if (task.status === 'completed' || !task.dueDate) continue;
      const taskKey = toDateKey(task.dueDate);
      const day = dayMap.get(taskKey);
      if (day) day.tasks.push(task);
    }

    for (const task of tasks) {
      if (!task.isRecurring || !task.recurrenceRule) continue;
      if (task.status === 'completed') continue;
      const rule = task.recurrenceRule;
      let cursor = task.dueDate ?? today;

      if (cursor < today) {
        const msBehind = today.getTime() - cursor.getTime();
        const daysBehind = Math.ceil(msBehind / 86400000);
        if (rule.frequency === 'daily') {
          const skip = Math.max(0, Math.floor(daysBehind / rule.interval) - 2);
          const d = new Date(cursor);
          d.setDate(d.getDate() + skip * rule.interval);
          cursor = d;
        } else if (
          rule.frequency === 'weekly' &&
          (!rule.daysOfWeek || rule.daysOfWeek.length === 0)
        ) {
          const skip = Math.max(0, Math.floor(daysBehind / (7 * rule.interval)) - 2);
          const d = new Date(cursor);
          d.setDate(d.getDate() + skip * 7 * rule.interval);
          cursor = d;
        }
      }

      for (let step = 0; step < UPCOMING_DAYS + 30; step++) {
        const next = computeNextDueDate(cursor, rule);
        if (!next) break;
        const nextMidnight = new Date(next.getFullYear(), next.getMonth(), next.getDate());
        if (nextMidnight >= beyondLast) break;
        if (nextMidnight >= today) {
          const nextKey = toDateKey(next);
          const day = dayMap.get(nextKey);
          if (day && !day.tasks.some((t) => t.id === task.id)) {
            day.tasks.push({ ...task, dueDate: next });
          }
        }
        cursor = next;
      }
    }

    for (const event of events) {
      const evKey = toDateKey(event.date);
      const day = dayMap.get(evKey);
      if (day) day.events.push(event);
    }

    return Array.from(dayMap.values()).filter((d) => d.tasks.length > 0 || d.events.length > 0);
  }, [tasks, events, today]);

  // === Shopping & Notes ===
  const uncheckedItems = useMemo(() => shoppingItems.filter((i) => !i.checked), [shoppingItems]);
  const pinnedNotes = useMemo(() => notes.filter((n) => n.pinned), [notes]);

  // === Subtitle ===
  const subtitle = useMemo(() => {
    const eventCount = todayEvents.length;
    if (totalPending === 0 && eventCount === 0) {
      return partner ? t('greeting.freeDay') : t('greeting.freeDaySingle');
    }
    if (eventCount > 0 && totalPending > 0) {
      return t('home.tasksAndEvents', { tasks: totalPending, events: eventCount });
    }
    if (eventCount > 0 && totalPending === 0) {
      return t('home.tomorrowEvents', { count: eventCount });
    }
    return partner
      ? t('greeting.tasksSummaryCouple_other', { count: totalPending, partner: partnerName })
      : t('greeting.tasksSummary_other', { count: totalPending });
  }, [totalPending, todayEvents.length, partner, partnerName, t]);

  // === Handlers ===
  const handleToggleComplete = useCallback(
    (task: Task) => {
      const isCompleting = task.status !== 'completed';
      if (isCompleting) {
        setCompletingTaskId(task.id);
      } else {
        toggleComplete.mutate({ taskId: task.id, currentStatus: task.status });
      }
    },
    [toggleComplete],
  );

  const handleCompletionAnimationDone = useCallback(
    (task: Task) => {
      setCompletingTaskId(null);
      toggleComplete.mutate({ taskId: task.id, currentStatus: task.status });
      const remaining = pendingToday.length - 1;
      if (remaining === 0) {
        showCelebration({
          type: 'completion',
          title: t('celebration.allDone'),
          subtitle: t('celebration.allDoneSubtitle'),
          emoji: '🏆',
        });
      } else {
        showCelebration({
          type: 'completion',
          title: t('celebration.taskDone'),
          subtitle: task.title,
          emoji: '✅',
        });
      }
    },
    [toggleComplete, pendingToday.length, t, showCelebration],
  );

  const handleTaskPress = useCallback((task: Task) => router.push(`/task/${task.id}`), [router]);

  const handleDelete = useCallback((task: Task) => setDeleteTaskTarget(task), []);

  const handleDefer = useCallback((task: Task) => {
    // Position the menu roughly in the center of the screen
    setDeferMenuAnchor({ x: 200, y: 300 });
    setDeferTaskTarget(task);
  }, []);

  const handleDeferConfirm = useCallback(
    (duration: import('@/src/utils/snooze').SnoozeDuration) => {
      if (!deferTaskTarget) return;
      const newDueDate = computeSnoozeDate(deferTaskTarget.dueDate, duration);
      updateTask.mutate({
        taskId: deferTaskTarget.id,
        updates: { dueDate: newDueDate },
      });
      setDeferTaskTarget(null);
    },
    [deferTaskTarget, updateTask],
  );

  const similarTaskCount = useMemo(() => {
    if (!deleteTaskTarget) return 0;
    return tasks.filter((tk) => tk.title === deleteTaskTarget.title).length;
  }, [deleteTaskTarget, tasks]);

  const handleRefresh = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ['tasks', couple?.id] });
    queryClient.invalidateQueries({ queryKey: ['events', couple?.id] });
    queryClient.invalidateQueries({ queryKey: ['shopping', couple?.id] });
    queryClient.invalidateQueries({ queryKey: ['notes', couple?.id] });
  }, [queryClient, couple?.id]);

  const renderTaskItem = useCallback(
    (task: Task) => {
      const info = getAssigneeInfo(task, user?.id ?? '', userName, partnerName);
      return (
        <TaskCompletionAnimation
          key={task.id}
          trigger={completingTaskId === task.id}
          onComplete={() => handleCompletionAnimationDone(task)}
        >
          <TaskCard
            task={task}
            assigneeName={info.name}
            isPartnerA={info.isMe}
            onPress={handleTaskPress}
            onToggleComplete={handleToggleComplete}
            onDelete={handleDelete}
            onDefer={() => handleDefer(task)}
          />
        </TaskCompletionAnimation>
      );
    },
    [
      user?.id,
      userName,
      partnerName,
      completingTaskId,
      handleTaskPress,
      handleToggleComplete,
      handleDelete,
      handleDefer,
      handleCompletionAnimationDone,
    ],
  );

  const hasAnything =
    totalPending > 0 ||
    totalCompleted > 0 ||
    todayEvents.length > 0 ||
    uncheckedItems.length > 0 ||
    pinnedNotes.length > 0;

  // Build sections for SectionList virtualization
  const sections = useMemo(() => {
    const result: {
      key: string;
      title: string;
      titleColor: string;
      headerBg?: string;
      data: Task[];
    }[] = [];
    if (overdueTasks.length > 0) {
      result.push({
        key: 'overdue',
        title: `${t('tasks.overdue')} (${overdueTasks.length})`,
        titleColor: colors.error,
        headerBg: colors.error + '18',
        data: overdueTasks,
      });
    }
    if (pendingToday.length > 0) {
      result.push({
        key: 'pending',
        title: `${t('tasks.dueToday')} (${pendingToday.length})`,
        titleColor: theme.colors.onSurfaceVariant,
        data: pendingToday,
      });
    }
    if (completedToday.length > 0) {
      result.push({
        key: 'completed',
        title: `${t('tasks.completed')} (${completedToday.length})`,
        titleColor: theme.colors.onSurfaceVariant,
        data: completedToday,
      });
    }
    return result;
  }, [overdueTasks, pendingToday, completedToday, t, theme.colors.onSurfaceVariant]);

  const renderSectionHeader = useCallback(
    ({ section }: { section: (typeof sections)[0] }) => (
      <View
        style={[
          styles.sectionHeader,
          section.headerBg ? { backgroundColor: section.headerBg } : undefined,
        ]}
      >
        <Text variant="titleSmall" style={{ color: section.titleColor }} accessibilityRole="header">
          {section.title}
        </Text>
      </View>
    ),
    [],
  );

  const renderItem = useCallback(
    ({ item }: { item: Task }) => renderTaskItem(item),
    [renderTaskItem],
  );

  const keyExtractor = useCallback((item: Task) => item.id, []);

  const listHeader = useMemo(
    () => (
      <>
        <TodayHeader
          userName={userName}
          userId={user?.id ?? ''}
          coupleId={couple?.id}
          subtitle={subtitle}
          totalTodayTasks={totalTodayTasks}
          completedTodayCount={completedToday.length}
        />
        <ImbalanceBanner
          conflict={conflictState}
          onOpenResolution={() => setConflictModalVisible(true)}
        />
        <PeriodStatsRow stats={periodStats} onPeriodPress={handlePeriodPress} />
        <DailyTipCard />
        <ForgottenTasksCard />
        <TodayEventsList
          events={todayEvents}
          userId={user?.id}
          userName={userName}
          partnerName={partnerName}
          onEventPress={() => router.push('/more/calendar')}
        />
      </>
    ),
    [
      userName,
      user?.id,
      couple?.id,
      subtitle,
      totalTodayTasks,
      completedToday.length,
      periodStats,
      handlePeriodPress,
      todayEvents,
      partnerName,
      router,
      conflictState,
    ],
  );

  const listFooter = useMemo(
    () => (
      <>
        <UpcomingDaysSection
          days={upcomingDays}
          tomorrow={tomorrow}
          onTaskPress={handleTaskPress}
        />
        <ShoppingReminder items={uncheckedItems} onPress={() => router.push('/more/shopping')} />
        <PinnedNotesList
          notes={pinnedNotes}
          onNotePress={(noteId) => router.push(`/more/note/${noteId}`)}
        />
        {!hasAnything && (
          <EmptyState
            icon="white-balance-sunny"
            title={t('empty.todayTitle')}
            subtitle={t('empty.todaySubtitle')}
            actionLabel={t('empty.todayAction')}
            onAction={() => router.push('/(tabs)/create')}
          />
        )}
      </>
    ),
    [upcomingDays, tomorrow, handleTaskPress, uncheckedItems, pinnedNotes, hasAnything, t, router],
  );

  if (tasksLoading) {
    return (
      <View
        style={[
          styles.screen,
          { backgroundColor: theme.colors.background, paddingTop: insets.top },
        ]}
      >
        <View
          style={[
            styles.loadingHeader,
            { backgroundColor: theme.dark ? colors.dark.surface : colors.primaryLight },
          ]}
        >
          <Text
            variant="headlineLarge"
            style={{ color: theme.colors.onBackground }}
            accessibilityRole="header"
          >
            {t(getGreeting())}, {userName}!
          </Text>
        </View>
        <SkeletonTaskList count={4} />
      </View>
    );
  }

  return (
    <SwipeableTabView tabIndex={0}>
      <View
        style={[
          styles.screen,
          { backgroundColor: theme.colors.background, paddingTop: insets.top },
        ]}
        testID="today-screen"
      >
        <SectionList
          sections={sections}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          renderSectionHeader={renderSectionHeader}
          ListHeaderComponent={listHeader}
          ListFooterComponent={listFooter}
          contentContainerStyle={styles.scrollContent}
          stickySectionHeadersEnabled={false}
          refreshControl={<DueitRefreshControl refreshing={false} onRefresh={handleRefresh} />}
        />

        <ConflictResolutionModal
          visible={conflictModalVisible}
          conflict={conflictState}
          onRedistribute={() => {
            setConflictModalVisible(false);
            router.push('/(tabs)/tasks');
          }}
          onDismiss={() => setConflictModalVisible(false)}
        />

        <RetroPromptModal
          visible={showRetroPrompt}
          onViewRetro={() => {
            setShowRetroPrompt(false);
            router.push('/more/retrospective' as never);
          }}
          onDismiss={() => setShowRetroPrompt(false)}
        />

        <DeleteTaskDialog
          visible={!!deleteTaskTarget}
          taskTitle={deleteTaskTarget?.title ?? ''}
          similarCount={similarTaskCount}
          onDeleteOne={() => {
            if (deleteTaskTarget) removeTask.mutate(deleteTaskTarget.id);
            setDeleteTaskTarget(null);
          }}
          onDeleteAll={() => {
            if (deleteTaskTarget) removeSimilarTasks.mutate(deleteTaskTarget.title);
            setDeleteTaskTarget(null);
          }}
          onDismiss={() => setDeleteTaskTarget(null)}
        />

        <Portal>
          <Menu
            visible={!!deferTaskTarget}
            onDismiss={() => setDeferTaskTarget(null)}
            anchor={deferMenuAnchor}
            contentStyle={{ backgroundColor: theme.colors.surface }}
          >
            {SNOOZE_OPTIONS.map((option) => (
              <Menu.Item
                key={option.key}
                leadingIcon={option.icon}
                title={t(option.labelKey)}
                onPress={() => handleDeferConfirm(option.key)}
              />
            ))}
          </Menu>
        </Portal>
      </View>
    </SwipeableTabView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scrollContent: { paddingBottom: spacing.scrollBottom },
  header: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  loadingHeader: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
  },
  section: {
    marginBottom: spacing.md,
  },
  sectionHeader: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
});
