import { create } from 'zustand';
import type { StreakData } from '@/src/services/streakService';
import type { BadgeId, UserBadges } from '@/src/services/badgeService';

const UNDO_WINDOW_MS = 5000;

export interface UndoableCompletion {
  taskId: string;
  taskTitle: string;
  timestamp: number;
  timer: ReturnType<typeof setTimeout>;
  // Snapshots for reverting gamification
  xpGained: number;
  previousStreak: StreakData;
  previousBadges: UserBadges;
  badgesUnlocked: BadgeId[];
  recurrenceTaskId?: string;
}

interface UndoState {
  queue: UndoableCompletion[];
  push: (item: Omit<UndoableCompletion, 'timer'>, onFinalize: () => void) => void;
  undo: (taskId: string) => UndoableCompletion | undefined;
  dismiss: (taskId: string) => void;
  clear: () => void;
}

export const useUndoStore = create<UndoState>((set, get) => ({
  queue: [],

  push: (item, onFinalize) => {
    const timer = setTimeout(() => {
      // Timer expired — finalize and remove from queue
      onFinalize();
      set((s) => ({ queue: s.queue.filter((u) => u.taskId !== item.taskId) }));
    }, UNDO_WINDOW_MS);

    const entry: UndoableCompletion = { ...item, timer };

    set((s) => {
      // If same task already in queue, clear its timer
      const existing = s.queue.find((u) => u.taskId === item.taskId);
      if (existing) clearTimeout(existing.timer);
      return { queue: [...s.queue.filter((u) => u.taskId !== item.taskId), entry] };
    });
  },

  undo: (taskId) => {
    const state = get();
    const entry = state.queue.find((u) => u.taskId === taskId);
    if (!entry) return undefined;

    clearTimeout(entry.timer);
    set((s) => ({ queue: s.queue.filter((u) => u.taskId !== taskId) }));
    return entry;
  },

  dismiss: (taskId) => {
    const state = get();
    const entry = state.queue.find((u) => u.taskId === taskId);
    if (entry) clearTimeout(entry.timer);
    set((s) => ({ queue: s.queue.filter((u) => u.taskId !== taskId) }));
  },

  clear: () => {
    const state = get();
    state.queue.forEach((u) => clearTimeout(u.timer));
    set({ queue: [] });
  },
}));
