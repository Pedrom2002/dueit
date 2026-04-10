import { useUIStore } from '@/src/stores/uiStore';

// Mock MMKV
jest.mock('react-native-mmkv', () => ({
  createMMKV: () => {
    const store = new Map<string, string>();
    return {
      getString: (key: string) => store.get(key),
      set: (key: string, value: string) => store.set(key, value),
      remove: (key: string) => store.delete(key),
    };
  },
}));

describe('uiStore', () => {
  beforeEach(() => {
    useUIStore.setState({
      selectedCategoryId: null,
      selectedSubcategoryId: null,
      assigneeFilter: 'all',
      sortBy: 'dueDate',
      sortDesc: false,
      showCompleted: false,
      timePeriodFilter: 'all',
      language: 'pt',
      themeMode: 'system',
      hasCompletedOnboarding: false,
      onboardingMode: null,
      onboardingCategories: [],
    });
  });

  it('starts with default values', () => {
    const state = useUIStore.getState();
    expect(state.selectedCategoryId).toBeNull();
    expect(state.assigneeFilter).toBe('all');
    expect(state.sortBy).toBe('dueDate');
    expect(state.sortDesc).toBe(false);
    expect(state.showCompleted).toBe(false);
    expect(state.language).toBe('pt');
    expect(state.themeMode).toBe('system');
  });

  it('sets category and clears subcategory', () => {
    useUIStore.setState({ selectedSubcategoryId: 'sub-1' });
    useUIStore.getState().setCategory('cat-1');
    const state = useUIStore.getState();
    expect(state.selectedCategoryId).toBe('cat-1');
    expect(state.selectedSubcategoryId).toBeNull();
  });

  it('clears category when set to null', () => {
    useUIStore.getState().setCategory('cat-1');
    useUIStore.getState().setCategory(null);
    expect(useUIStore.getState().selectedCategoryId).toBeNull();
  });

  it('sets subcategory', () => {
    useUIStore.getState().setSubcategory('sub-1');
    expect(useUIStore.getState().selectedSubcategoryId).toBe('sub-1');
  });

  it('sets assignee filter', () => {
    useUIStore.getState().setAssigneeFilter('mine');
    expect(useUIStore.getState().assigneeFilter).toBe('mine');
  });

  it('sets sort by', () => {
    useUIStore.getState().setSortBy('priority');
    expect(useUIStore.getState().sortBy).toBe('priority');
  });

  it('toggles sort desc', () => {
    expect(useUIStore.getState().sortDesc).toBe(false);
    useUIStore.getState().toggleSortDesc();
    expect(useUIStore.getState().sortDesc).toBe(true);
    useUIStore.getState().toggleSortDesc();
    expect(useUIStore.getState().sortDesc).toBe(false);
  });

  it('toggles show completed', () => {
    expect(useUIStore.getState().showCompleted).toBe(false);
    useUIStore.getState().toggleShowCompleted();
    expect(useUIStore.getState().showCompleted).toBe(true);
  });

  it('sets language', () => {
    useUIStore.getState().setLanguage('en');
    expect(useUIStore.getState().language).toBe('en');
  });

  it('sets theme mode', () => {
    useUIStore.getState().setThemeMode('dark');
    expect(useUIStore.getState().themeMode).toBe('dark');
    useUIStore.getState().setThemeMode('light');
    expect(useUIStore.getState().themeMode).toBe('light');
    useUIStore.getState().setThemeMode('system');
    expect(useUIStore.getState().themeMode).toBe('system');
  });

  describe('timePeriodFilter', () => {
    it('defaults to all', () => {
      expect(useUIStore.getState().timePeriodFilter).toBe('all');
    });

    it('sets to daily', () => {
      useUIStore.getState().setTimePeriodFilter('daily');
      expect(useUIStore.getState().timePeriodFilter).toBe('daily');
    });

    it('sets to weekly', () => {
      useUIStore.getState().setTimePeriodFilter('weekly');
      expect(useUIStore.getState().timePeriodFilter).toBe('weekly');
    });

    it('sets to monthly', () => {
      useUIStore.getState().setTimePeriodFilter('monthly');
      expect(useUIStore.getState().timePeriodFilter).toBe('monthly');
    });

    it('sets to yearly', () => {
      useUIStore.getState().setTimePeriodFilter('yearly');
      expect(useUIStore.getState().timePeriodFilter).toBe('yearly');
    });

    it('sets to once', () => {
      useUIStore.getState().setTimePeriodFilter('once');
      expect(useUIStore.getState().timePeriodFilter).toBe('once');
    });
  });

  describe('onboarding', () => {
    it('completeOnboarding sets hasCompletedOnboarding to true', () => {
      expect(useUIStore.getState().hasCompletedOnboarding).toBe(false);
      useUIStore.getState().completeOnboarding();
      expect(useUIStore.getState().hasCompletedOnboarding).toBe(true);
    });

    it('setOnboardingMode sets the onboarding mode', () => {
      expect(useUIStore.getState().onboardingMode).toBeNull();
      useUIStore.getState().setOnboardingMode('individual');
      expect(useUIStore.getState().onboardingMode).toBe('individual');
      useUIStore.getState().setOnboardingMode('couple');
      expect(useUIStore.getState().onboardingMode).toBe('couple');
      useUIStore.getState().setOnboardingMode(null);
      expect(useUIStore.getState().onboardingMode).toBeNull();
    });

    it('setOnboardingCategories sets the categories', () => {
      expect(useUIStore.getState().onboardingCategories).toEqual([]);
      useUIStore.getState().setOnboardingCategories(['cleaning', 'cooking', 'laundry']);
      expect(useUIStore.getState().onboardingCategories).toEqual([
        'cleaning',
        'cooking',
        'laundry',
      ]);
    });

    it('setOnboardingCategories replaces previous categories', () => {
      useUIStore.getState().setOnboardingCategories(['cleaning']);
      useUIStore.getState().setOnboardingCategories(['cooking', 'laundry']);
      expect(useUIStore.getState().onboardingCategories).toEqual(['cooking', 'laundry']);
    });
  });
});
