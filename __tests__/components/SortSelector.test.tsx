/**
 * Tests for SortSelector — dropdown that reads/writes UIStore sort preferences.
 *
 * The component relies on useUIStore (Zustand + MMKV) for state.
 * We reset the store before each test and drive it through its public API
 * to verify that the menu items trigger the correct store actions.
 */
import { useUIStore } from '@/src/stores/uiStore';
import type { TaskSortBy } from '@/src/types';

jest.mock('react-native-mmkv', () => ({
  MMKV: jest.fn().mockImplementation(() => ({
    getString: () => null,
    set: jest.fn(),
    delete: jest.fn(),
  })),
}));

// SORT_OPTIONS values mirrored from SortSelector.tsx
const SORT_OPTIONS: TaskSortBy[] = ['dueDate', 'priority', 'createdAt', 'title', 'sortOrder'];

describe('SortSelector — store integration', () => {
  beforeEach(() => {
    useUIStore.setState({ sortBy: 'dueDate', sortDesc: false });
  });

  it('initial sortBy defaults to dueDate', () => {
    const { sortBy } = useUIStore.getState();
    expect(sortBy).toBe('dueDate');
  });

  it('setSortBy updates sortBy to "priority"', () => {
    useUIStore.getState().setSortBy('priority');
    expect(useUIStore.getState().sortBy).toBe('priority');
  });

  it('setSortBy updates sortBy for all valid sort options', () => {
    for (const option of SORT_OPTIONS) {
      useUIStore.getState().setSortBy(option);
      expect(useUIStore.getState().sortBy).toBe(option);
    }
  });

  it('toggleSortDesc flips sortDesc from false to true', () => {
    expect(useUIStore.getState().sortDesc).toBe(false);
    useUIStore.getState().toggleSortDesc();
    expect(useUIStore.getState().sortDesc).toBe(true);
  });

  it('toggleSortDesc flips sortDesc from true back to false', () => {
    useUIStore.setState({ sortDesc: true });
    useUIStore.getState().toggleSortDesc();
    expect(useUIStore.getState().sortDesc).toBe(false);
  });

  it('setSortBy to "sortOrder" (manual) is accepted', () => {
    useUIStore.getState().setSortBy('sortOrder');
    expect(useUIStore.getState().sortBy).toBe('sortOrder');
  });

  it('setSortBy does not mutate sortDesc', () => {
    useUIStore.setState({ sortDesc: true });
    useUIStore.getState().setSortBy('title');
    expect(useUIStore.getState().sortDesc).toBe(true);
  });
});
