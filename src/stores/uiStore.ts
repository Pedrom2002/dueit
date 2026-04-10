/**
 * UI preferences store persisted via MMKV.
 * Stores category filter, sort preferences, theme mode, and language.
 */
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { createSafeStorage } from '@/src/utils/storage';
import type { AssigneeFilter, TaskSortBy } from '@/src/types';

export type TimePeriodFilter = 'all' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'once';

const storage = createSafeStorage({ id: 'dueit-ui' });

const mmkvStorage = {
  getItem: (name: string) => storage.getString(name) ?? null,
  setItem: (name: string, value: string) => storage.set(name, value),
  removeItem: (name: string) => {
    storage.remove(name);
  },
};

type ThemeMode = 'system' | 'light' | 'dark';

export type OnboardingMode = 'individual' | 'couple' | null;

interface UIState {
  selectedCategoryId: string | null;
  selectedSubcategoryId: string | null;
  assigneeFilter: AssigneeFilter;
  sortBy: TaskSortBy;
  sortDesc: boolean;
  showCompleted: boolean;
  timePeriodFilter: TimePeriodFilter;
  language: string;
  themeMode: ThemeMode;
  hasCompletedOnboarding: boolean;
  onboardingStep: 0 | 1 | 2 | 3;
  onboardingMode: OnboardingMode;
  onboardingCategories: string[];
  hasSeenSwipeHint: boolean;
  setCategory: (id: string | null) => void;
  setSubcategory: (id: string | null) => void;
  setAssigneeFilter: (filter: AssigneeFilter) => void;
  setSortBy: (sortBy: TaskSortBy) => void;
  toggleSortDesc: () => void;
  toggleShowCompleted: () => void;
  setTimePeriodFilter: (filter: TimePeriodFilter) => void;
  setLanguage: (lang: string) => void;
  setThemeMode: (mode: ThemeMode) => void;
  completeOnboarding: () => void;
  setOnboardingStep: (step: 0 | 1 | 2 | 3) => void;
  setOnboardingMode: (mode: OnboardingMode) => void;
  setOnboardingCategories: (categories: string[]) => void;
  setHasSeenSwipeHint: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      selectedCategoryId: null,
      selectedSubcategoryId: null,
      assigneeFilter: 'all',
      sortBy: 'dueDate',
      sortDesc: false,
      showCompleted: false,
      timePeriodFilter: 'all' as TimePeriodFilter,
      language: 'pt',
      themeMode: 'system' as ThemeMode,
      hasCompletedOnboarding: false,
      onboardingStep: 0 as 0 | 1 | 2 | 3,
      onboardingMode: null as OnboardingMode,
      onboardingCategories: [] as string[],
      hasSeenSwipeHint: false,
      setCategory: (id) => set({ selectedCategoryId: id, selectedSubcategoryId: null }),
      setSubcategory: (id) => set({ selectedSubcategoryId: id }),
      setAssigneeFilter: (filter) => set({ assigneeFilter: filter }),
      setSortBy: (sortBy) => set({ sortBy }),
      toggleSortDesc: () => set((s) => ({ sortDesc: !s.sortDesc })),
      toggleShowCompleted: () => set((s) => ({ showCompleted: !s.showCompleted })),
      setTimePeriodFilter: (timePeriodFilter) => set({ timePeriodFilter }),
      setLanguage: (language) => set({ language }),
      setThemeMode: (themeMode) => set({ themeMode }),
      completeOnboarding: () =>
        set({ hasCompletedOnboarding: true, onboardingStep: 0 as 0 | 1 | 2 | 3 }),
      setOnboardingStep: (onboardingStep) => set({ onboardingStep }),
      setOnboardingMode: (onboardingMode) => set({ onboardingMode }),
      setOnboardingCategories: (onboardingCategories) => set({ onboardingCategories }),
      setHasSeenSwipeHint: () => set({ hasSeenSwipeHint: true }),
    }),
    {
      name: 'dueit-ui-store',
      storage: createJSONStorage(() => mmkvStorage),
      partialize: (state) => ({
        assigneeFilter: state.assigneeFilter,
        sortBy: state.sortBy,
        sortDesc: state.sortDesc,
        showCompleted: state.showCompleted,
        language: state.language,
        themeMode: state.themeMode,
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        onboardingStep: state.onboardingStep,
        onboardingMode: state.onboardingMode,
        onboardingCategories: state.onboardingCategories,
        hasSeenSwipeHint: state.hasSeenSwipeHint,
      }),
    },
  ),
);
