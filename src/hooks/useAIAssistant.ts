/**
 * React hooks for all AI assistant features (1-21).
 * Each hook wraps the corresponding service function with
 * TanStack Query for caching/state and auth context injection.
 */
import { useState, useCallback } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/src/stores/authStore';
import { useCategories } from '@/src/hooks/useCategories';
import { useTasks } from '@/src/hooks/useTasks';
import { useToastStore } from '@/src/stores/toastStore';
import * as ai from '@/src/services/aiAssistantService';
import { logger } from '@/src/utils/logger';
import type { ChatMessage, ChatAction, ChatResponse } from '@/src/services/aiAssistantService';

// ── Shared helpers ──────────────────────────────────────────────────────

function useCoupleContext() {
  const { user, partner, couple } = useAuthStore();
  const { i18n } = useTranslation();
  return {
    userId: user?.id ?? '',
    partnerId: partner?.id ?? '',
    myName: user?.displayName ?? '',
    partnerName: partner?.displayName ?? '',
    coupleId: couple?.id ?? '',
    lang: i18n.language,
  };
}

// ── Feature 1: Quick-Add NL ─────────────────────────────────────────────

export function useQuickAdd() {
  const ctx = useCoupleContext();
  const { categories } = useCategories();
  const showToast = useToastStore((s) => s.show);

  const mutation = useMutation({
    mutationFn: (input: string) =>
      ai.quickAddParse(input, categories, ctx.myName, ctx.partnerName, ctx.lang),
    onError: () => showToast('aiAssistant.aiError'),
  });

  return {
    parse: mutation.mutate,
    parseAsync: mutation.mutateAsync,
    result: mutation.data,
    isParsing: mutation.isPending,
    reset: mutation.reset,
  };
}

// ── Feature 2: Auto-categorize + Auto-priority ──────────────────────────

export function useAutoClassify() {
  const { lang } = useCoupleContext();
  const { categories } = useCategories();

  const mutation = useMutation({
    mutationFn: (taskTitles: string[]) => ai.autoClassify(taskTitles, categories, lang),
  });

  return {
    classify: mutation.mutate,
    classifyAsync: mutation.mutateAsync,
    results: mutation.data ?? [],
    isClassifying: mutation.isPending,
  };
}

// ── Feature 3: Weekly Summary ───────────────────────────────────────────

export function useWeeklySummary() {
  const ctx = useCoupleContext();
  const { tasks } = useTasks();

  const now = new Date();
  const weekAgo = new Date(now);
  weekAgo.setDate(weekAgo.getDate() - 7);

  const completed = tasks.filter(
    (t) => t.status === 'completed' && t.completedAt && t.completedAt >= weekAgo,
  );
  const myCompleted = completed.filter((t) => t.completedBy === ctx.userId).length;
  const partnerCompleted = completed.filter((t) => t.completedBy === ctx.partnerId).length;
  const overdue = tasks.filter(
    (t) => t.status !== 'completed' && t.dueDate && t.dueDate < now,
  ).length;

  const isSunday = now.getDay() === 0;

  return useQuery({
    queryKey: ['ai', 'weeklySummary', ctx.lang, now.toISOString().split('T')[0]],
    queryFn: () =>
      ai.generateWeeklySummary(
        {
          myName: ctx.myName,
          partnerName: ctx.partnerName,
          myCompleted,
          partnerCompleted,
          fairnessScore:
            myCompleted + partnerCompleted > 0
              ? Math.round(
                  100 -
                    (Math.abs(myCompleted - partnerCompleted) / (myCompleted + partnerCompleted)) *
                      100,
                )
              : 100,
          topCategories: [],
          streakDays: 0,
          overdue,
        },
        ctx.lang,
      ),
    enabled: isSunday && !!ctx.userId,
    staleTime: 24 * 60 * 60 * 1000,
  });
}

// ── Feature 4: Daily Tip ────────────────────────────────────────────────

export function useDailyTip() {
  const ctx = useCoupleContext();
  const { tasks } = useTasks();

  const now = new Date();
  const today = now.toISOString().split('T')[0];

  const pendingToday = tasks.filter(
    (t) => t.status !== 'completed' && t.dueDate && t.dueDate.toISOString().split('T')[0] === today,
  ).length;
  const overdueCount = tasks.filter(
    (t) => t.status !== 'completed' && t.dueDate && t.dueDate < now,
  ).length;

  return useQuery({
    queryKey: ['ai', 'dailyTip', ctx.lang, today],
    queryFn: () =>
      ai.generateDailyTip(
        {
          myName: ctx.myName,
          partnerName: ctx.partnerName,
          pendingToday,
          overdueCount,
          myCompletedYesterday: 0,
          partnerCompletedYesterday: 0,
          streakDays: 0,
          fairnessScore: 75,
        },
        ctx.lang,
      ),
    enabled: !!ctx.userId,
    staleTime: 12 * 60 * 60 * 1000,
  });
}

// ── Feature 5: Smart Redistribution ─────────────────────────────────────

export function useRedistribution() {
  const ctx = useCoupleContext();
  const { categories } = useCategories();
  const { tasks } = useTasks();
  const showToast = useToastStore((s) => s.show);

  const mutation = useMutation({
    mutationFn: () =>
      ai.suggestRedistribution(
        tasks,
        ctx.userId,
        ctx.partnerId,
        ctx.myName,
        ctx.partnerName,
        categories,
        ctx.lang,
      ),
    onError: () => showToast('aiAssistant.aiError'),
  });

  return {
    suggest: mutation.mutate,
    suggestAsync: mutation.mutateAsync,
    suggestions: mutation.data ?? [],
    isLoading: mutation.isPending,
  };
}

// ── Feature 6: Recurring Pattern Detection ──────────────────────────────

export function useRecurringPatterns() {
  const { lang, userId } = useCoupleContext();
  const { tasks } = useTasks();

  const completed = tasks.filter((t) => t.status === 'completed');

  return useQuery({
    queryKey: ['ai', 'recurringPatterns', lang],
    queryFn: () => ai.detectRecurringPatterns(completed, lang),
    enabled: completed.length >= 10 && !!userId,
    staleTime: 7 * 24 * 60 * 60 * 1000,
  });
}

// ── Feature 8: Monthly Retrospective AI ─────────────────────────────────

export function useMonthlyInsights() {
  const ctx = useCoupleContext();
  const { tasks } = useTasks();

  const month = new Date().toISOString().slice(0, 7);
  const completed = tasks.filter((t) => t.status === 'completed');

  const mutation = useMutation({
    mutationFn: () =>
      ai.generateMonthlyInsights(
        {
          month,
          myName: ctx.myName,
          partnerName: ctx.partnerName,
          totalCompleted: completed.length,
          fairnessScore: 75,
          topCategories: [],
          avgCompletionDays: 1,
          overdue: 0,
          streakBest: 0,
        },
        ctx.lang,
      ),
  });

  return {
    generate: mutation.mutate,
    insights: mutation.data,
    isLoading: mutation.isPending,
  };
}

// ── Feature 9: Forgotten Tasks ──────────────────────────────────────────

export function useForgottenTasks() {
  const { lang, userId } = useCoupleContext();
  const { categories } = useCategories();

  const categoryNames = categories.map((c) => c.name);

  return useQuery({
    queryKey: ['ai', 'forgottenTasks', lang],
    queryFn: () => ai.suggestForgottenTasks(categoryNames, lang),
    enabled: categoryNames.length > 0 && !!userId,
    staleTime: 30 * 24 * 60 * 60 * 1000,
  });
}

// ── Feature 10: Smart Shopping ──────────────────────────────────────────

export function useSmartShopping() {
  const { lang } = useCoupleContext();
  const showToast = useToastStore((s) => s.show);

  const mutation = useMutation({
    mutationFn: (mealDescription: string) => ai.generateShoppingList(mealDescription, lang),
    onError: () => showToast('aiAssistant.aiError'),
  });

  return {
    generate: mutation.mutate,
    generateAsync: mutation.mutateAsync,
    items: mutation.data ?? [],
    isGenerating: mutation.isPending,
    reset: mutation.reset,
  };
}

// ── Feature 11: Appreciation Messages ───────────────────────────────────

export function useAppreciation() {
  const { lang } = useCoupleContext();

  const mutation = useMutation({
    mutationFn: ({ taskTitle, completedBy }: { taskTitle: string; completedBy: string }) =>
      ai.generateAppreciation(taskTitle, completedBy, lang),
  });

  return {
    generate: mutation.mutate,
    message: mutation.data,
    isGenerating: mutation.isPending,
  };
}

// ── Feature 12: Weekly Planning ─────────────────────────────────────────

export function useWeeklyPlan() {
  const ctx = useCoupleContext();
  const { categories } = useCategories();
  const { tasks } = useTasks();
  const showToast = useToastStore((s) => s.show);

  const mutation = useMutation({
    mutationFn: () =>
      ai.generateWeeklyPlan(
        tasks,
        ctx.userId,
        ctx.partnerId,
        ctx.myName,
        ctx.partnerName,
        categories,
        ctx.lang,
      ),
    onError: () => showToast('aiAssistant.aiError'),
  });

  return {
    generate: mutation.mutate,
    plan: mutation.data ?? [],
    isGenerating: mutation.isPending,
    reset: mutation.reset,
  };
}

// ── Feature 13: Conflict Conversation ───────────────────────────────────

export function useConflictConversation() {
  const { lang } = useCoupleContext();

  const mutation = useMutation({
    mutationFn: (context: {
      fairnessScore: number;
      sustainedDays: number;
      overloadedPartner: string;
      imbalancedCategories: { name: string; dominantPartner: string; percentage: number }[];
    }) => ai.generateConflictConversation(context, lang),
  });

  return {
    generate: mutation.mutate,
    conversation: mutation.data,
    isGenerating: mutation.isPending,
  };
}

// ── Feature 14: House Chatbot ───────────────────────────────────────────

export function useHouseChat() {
  const ctx = useCoupleContext();
  const { tasks, createTask, toggleComplete, updateTask, removeTask } = useTasks();
  const { t } = useTranslation();
  const showToast = useToastStore((s) => s.show);
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [pendingActions, setPendingActions] = useState<ChatAction[] | null>(null);

  const nameMap: Record<string, string> = {};
  if (ctx.userId) nameMap[ctx.userId] = ctx.myName;
  if (ctx.partnerId) nameMap[ctx.partnerId] = ctx.partnerName;
  const taskContext = ai.buildTaskContext(tasks, 50, nameMap);

  /** Execute a single chat action against the task store. */
  const executeAction = useCallback(
    (action: ChatAction) => {
      try {
        switch (action.type) {
          case 'create_task':
            createTask.mutate({
              title: action.title,
              coupleId: ctx.coupleId,
              categoryId: action.categoryId ?? '',
              createdBy: ctx.userId,
              assignedTo:
                action.assignedTo === 'partner'
                  ? ctx.partnerId
                  : action.assignedTo === 'me'
                    ? ctx.userId
                    : action.assignedTo,
              status: 'pending',
              priority:
                (action.priority as 'none' | 'low' | 'medium' | 'high' | 'urgent') ?? 'none',
              dueDate: action.dueDate ? new Date(action.dueDate) : undefined,
              dueTime: action.dueTime,
              isRecurring: false,
              subtasks: [],
              sortOrder: 0,
            });
            break;
          case 'edit_task':
            updateTask.mutate({
              taskId: action.taskId,
              updates: action.updates as Record<string, unknown>,
            });
            break;
          case 'delete_task':
            removeTask.mutate(action.taskId);
            break;
          case 'complete_task':
            toggleComplete.mutate({ taskId: action.taskId, currentStatus: 'pending' });
            break;
          case 'reopen_task':
            toggleComplete.mutate({ taskId: action.taskId, currentStatus: 'completed' });
            break;
        }
      } catch (err) {
        logger.error('Failed to execute chat action', err as Error, { action });
      }
    },
    [createTask, updateTask, removeTask, toggleComplete, ctx],
  );

  /** Confirm and execute pending actions. */
  const confirmActions = useCallback(() => {
    if (!pendingActions) return;
    for (const action of pendingActions) {
      executeAction(action);
    }
    showToast(t('aiAssistant.actionsApplied'), 'success');
    setPendingActions(null);
  }, [pendingActions, executeAction, showToast, t]);

  /** Dismiss pending actions without executing. */
  const dismissActions = useCallback(() => {
    setPendingActions(null);
  }, []);

  const sendMutation = useMutation({
    mutationFn: (message: string) =>
      ai.chatWithAssistant(message, history, taskContext, ctx.myName, ctx.partnerName, ctx.lang),
    onSuccess: (response: ChatResponse, message: string) => {
      setHistory((prev) => [
        ...prev,
        { role: 'user' as const, content: message },
        { role: 'assistant' as const, content: response.message },
      ]);
      if (response.actions && response.actions.length > 0) {
        setPendingActions(response.actions);
      }
    },
  });

  const sendFn = sendMutation.mutate;
  const send = useCallback((message: string) => sendFn(message), [sendFn]);

  const clearHistory = useCallback(() => {
    setHistory([]);
    setPendingActions(null);
  }, []);

  return {
    send,
    history,
    isLoading: sendMutation.isPending,
    clearHistory,
    pendingActions,
    confirmActions,
    dismissActions,
  };
}

// ── Feature 15: Weekly Menu ─────────────────────────────────────────────

export function useWeeklyMenu() {
  const { lang } = useCoupleContext();
  const showToast = useToastStore((s) => s.show);

  const mutation = useMutation({
    mutationFn: (preferences: string) => ai.generateWeeklyMenu(preferences, lang),
    onError: () => showToast('aiAssistant.aiError'),
  });

  return {
    generate: mutation.mutate,
    menu: mutation.data,
    isGenerating: mutation.isPending,
    reset: mutation.reset,
  };
}

// ── Feature 16: Quarterly Report ────────────────────────────────────────

export function useQuarterlyReport() {
  const ctx = useCoupleContext();

  const mutation = useMutation({
    mutationFn: (data: {
      period: string;
      totalTasks: number;
      fairnessScores: number[];
      categoryBreakdown: { name: string; myCount: number; partnerCount: number }[];
      avgCompletionDays: number;
      overdueRate: number;
      topRecurring: string[];
    }) =>
      ai.generateQuarterlyReport(
        { ...data, myName: ctx.myName, partnerName: ctx.partnerName },
        ctx.lang,
      ),
  });

  return {
    generate: mutation.mutate,
    report: mutation.data,
    isGenerating: mutation.isPending,
  };
}

// ── Feature 17: Weekly Coaching ─────────────────────────────────────────

export function useWeeklyCoaching() {
  const ctx = useCoupleContext();
  const { tasks } = useTasks();
  const [history, setHistory] = useState<ChatMessage[]>([]);

  const now = new Date();
  const weekAgo = new Date(now);
  weekAgo.setDate(weekAgo.getDate() - 7);
  const completed = tasks.filter(
    (t) => t.status === 'completed' && t.completedAt && t.completedAt >= weekAgo,
  );
  const myCompleted = completed.filter((t) => t.completedBy === ctx.userId).length;
  const partnerCompleted = completed.filter((t) => t.completedBy === ctx.partnerId).length;

  const mutation = useMutation({
    mutationFn: (message: string) =>
      ai.coachingResponse(
        message,
        history,
        {
          myName: ctx.myName,
          partnerName: ctx.partnerName,
          myCompleted,
          partnerCompleted,
          fairnessScore: 75,
          overdue: 0,
        },
        ctx.lang,
      ),
    onSuccess: (response, message) => {
      setHistory((prev) => [
        ...prev,
        ...(message ? [{ role: 'user' as const, content: message }] : []),
        { role: 'assistant' as const, content: response.content },
      ]);
    },
  });

  const mutateFn = mutation.mutate;
  const send = useCallback((message: string) => mutateFn(message), [mutateFn]);

  const clearHistory = useCallback(() => setHistory([]), []);

  return {
    send,
    history,
    currentStep: history.filter((m) => m.role === 'assistant').length + 1,
    lastResponse: mutation.data,
    isLoading: mutation.isPending,
    clearHistory,
  };
}

// ── Feature 18: Full Routine Generation ─────────────────────────────────

export function useFullRoutine() {
  const { lang } = useCoupleContext();
  const { categories } = useCategories();
  const showToast = useToastStore((s) => s.show);

  const mutation = useMutation({
    mutationFn: (profile: string) => ai.generateFullRoutine(profile, categories, lang),
    onError: () => showToast('aiAssistant.aiError'),
  });

  return {
    generate: mutation.mutate,
    tasks: mutation.data ?? [],
    isGenerating: mutation.isPending,
    reset: mutation.reset,
  };
}

// ── Feature 19: Photo → Task ────────────────────────────────────────────

export function usePhotoTask() {
  const { lang } = useCoupleContext();
  const { categories } = useCategories();
  const showToast = useToastStore((s) => s.show);

  const mutation = useMutation({
    mutationFn: ({ photoBase64, mimeType }: { photoBase64: string; mimeType: string }) =>
      ai.analyzePhotoForTask(photoBase64, mimeType, categories, lang),
    onError: () => showToast('aiAssistant.aiError'),
  });

  return {
    analyze: mutation.mutate,
    analyzeAsync: mutation.mutateAsync,
    result: mutation.data,
    isAnalyzing: mutation.isPending,
    reset: mutation.reset,
  };
}

// ── Feature 20: Nightly Batch ───────────────────────────────────────────

export function useNightlyBatch() {
  const ctx = useCoupleContext();
  const { categories } = useCategories();
  const { tasks } = useTasks();

  const mutation = useMutation({
    mutationFn: () => ai.runNightlyBatch(tasks, categories, ctx.myName, ctx.partnerName, ctx.lang),
  });

  return {
    run: mutation.mutate,
    result: mutation.data,
    isRunning: mutation.isPending,
  };
}

// ── Feature 21: Bidirectional Translation ───────────────────────────────

export function useTranslation21() {
  const showToast = useToastStore((s) => s.show);

  const mutation = useMutation({
    mutationFn: ({
      texts,
      fromLang,
      toLang,
    }: {
      texts: string[];
      fromLang: string;
      toLang: string;
    }) => ai.translateBatch(texts, fromLang, toLang),
    onError: () => showToast('aiAssistant.aiError'),
  });

  return {
    translate: mutation.mutate,
    translateAsync: mutation.mutateAsync,
    result: mutation.data,
    isTranslating: mutation.isPending,
  };
}
