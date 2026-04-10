/**
 * Integration tests for useCategories hook using renderHook.
 *
 * Tests the hook through useFirestoreCRUD with React Query, Zustand store,
 * and mocked categoryService.
 */
import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, act, waitFor } from '@testing-library/react-native';
import { useAuthStore } from '@/src/stores/authStore';
import { useToastStore } from '@/src/stores/toastStore';
import type { Category, User, Couple } from '@/src/types';

// Import hook under test after mocks
import { useCategories } from '@/src/hooks/useCategories';

// ── Mocks ──

const mockFetchCategories = jest.fn().mockResolvedValue([]);
const mockSubscribeCategories = jest.fn().mockReturnValue(jest.fn());
const mockCreateCategory = jest.fn().mockResolvedValue('new-cat-id');
const mockUpdateCategory = jest.fn().mockResolvedValue(undefined);
const mockDeleteCategory = jest.fn().mockResolvedValue(undefined);

jest.mock('@/src/services/categoryService', () => ({
  fetchCategories: (...args: unknown[]) => mockFetchCategories(...args),
  subscribeCategories: (...args: unknown[]) => mockSubscribeCategories(...args),
  createCategory: (...args: unknown[]) => mockCreateCategory(...args),
  updateCategory: (...args: unknown[]) => mockUpdateCategory(...args),
  deleteCategory: (...args: unknown[]) => mockDeleteCategory(...args),
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { error: jest.fn(), warn: jest.fn(), info: jest.fn() },
}));

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

// ── Fixtures ──

const mockUser: User = {
  id: 'user-1',
  email: 'test@test.com',
  displayName: 'Test User',
  timezone: 'UTC',
  createdAt: new Date('2025-01-01'),
};

const mockCouple: Couple = {
  id: 'couple-1',
  user1Id: 'user-1',
  inviteCode: 'ABCD1234EFGH',
  status: 'active',
  createdAt: new Date('2025-01-01'),
};

const makeMockCategory = (overrides: Partial<Category> = {}): Category => ({
  id: 'cat-1',
  coupleId: 'couple-1',
  name: 'Casa',
  icon: '\u{1F3E0}',
  color: '#C75639',
  sortOrder: 0,
  isDefault: true,
  createdAt: new Date('2025-01-01'),
  ...overrides,
});

// ── Helpers ──

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  return ({ children }: { children: React.ReactNode }) =>
    React.createElement(QueryClientProvider, { client: queryClient }, children);
};

// ── Tests ──

describe('useCategories — renderHook integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Restore default mock implementations after clearAllMocks
    mockFetchCategories.mockResolvedValue([]);
    mockSubscribeCategories.mockReturnValue(jest.fn());
    mockCreateCategory.mockResolvedValue('new-cat-id');
    mockUpdateCategory.mockResolvedValue(undefined);
    mockDeleteCategory.mockResolvedValue(undefined);
    useToastStore.setState({ message: null, type: 'error', queue: [] });
  });

  describe('when no coupleId is available', () => {
    beforeEach(() => {
      useAuthStore.setState({
        user: mockUser,
        couple: null,
        isAuthenticated: true,
        isLoading: false,
      });
    });

    it('returns empty categories array', () => {
      const { result } = renderHook(() => useCategories(), { wrapper: createWrapper() });
      expect(result.current.categories).toEqual([]);
    });

    it('reports isLoading as true', () => {
      const { result } = renderHook(() => useCategories(), { wrapper: createWrapper() });
      expect(result.current.isLoading).toBe(true);
    });

    it('does not subscribe to Firestore', () => {
      renderHook(() => useCategories(), { wrapper: createWrapper() });
      expect(mockSubscribeCategories).not.toHaveBeenCalled();
    });
  });

  describe('when coupleId is available', () => {
    beforeEach(() => {
      useAuthStore.setState({
        user: mockUser,
        couple: mockCouple,
        isAuthenticated: true,
        isLoading: false,
      });
    });

    it('subscribes to Firestore categories', () => {
      renderHook(() => useCategories(), { wrapper: createWrapper() });
      expect(mockSubscribeCategories).toHaveBeenCalledTimes(1);
      expect(mockSubscribeCategories).toHaveBeenCalledWith(
        'couple-1',
        expect.any(Function),
        expect.any(Function),
      );
    });

    it('unsubscribes on unmount', () => {
      const mockUnsubscribe = jest.fn();
      mockSubscribeCategories.mockReturnValue(mockUnsubscribe);

      const { unmount } = renderHook(() => useCategories(), { wrapper: createWrapper() });
      unmount();

      expect(mockUnsubscribe).toHaveBeenCalledTimes(1);
    });

    it('populates categories when subscription pushes data', async () => {
      const cats = [
        makeMockCategory({ id: 'cat-1', name: 'Casa' }),
        makeMockCategory({ id: 'cat-2', name: 'Compras', icon: '\u{1F6D2}' }),
      ];

      mockSubscribeCategories.mockImplementation((_id: string, onData: (c: Category[]) => void) => {
        setTimeout(() => onData(cats), 0);
        return jest.fn();
      });

      const { result } = renderHook(() => useCategories(), { wrapper: createWrapper() });

      await waitFor(() => {
        expect(result.current.categories).toHaveLength(2);
      });
      expect(result.current.categories[0].name).toBe('Casa');
      expect(result.current.categories[1].name).toBe('Compras');
    });
  });

  describe('createCategory mutation', () => {
    beforeEach(() => {
      useAuthStore.setState({
        user: mockUser,
        couple: mockCouple,
        isAuthenticated: true,
        isLoading: false,
      });
    });

    it('calls categoryService.createCategory with coupleId and data', async () => {
      const { result } = renderHook(() => useCategories(), { wrapper: createWrapper() });

      const newCat = {
        coupleId: 'couple-1',
        name: 'New Category',
        icon: '\u{1F4E6}',
        color: '#FF0000',
        sortOrder: 1,
        isDefault: false,
      };

      await act(async () => {
        result.current.createCategory.mutate(newCat);
      });

      await waitFor(() => {
        expect(mockCreateCategory).toHaveBeenCalledWith('couple-1', newCat);
      });
    });

    it('shows toast on create error', async () => {
      mockCreateCategory.mockRejectedValue(new Error('Create failed'));

      const { result } = renderHook(() => useCategories(), { wrapper: createWrapper() });

      await act(async () => {
        result.current.createCategory.mutate({
          coupleId: 'couple-1',
          name: 'Fail',
          icon: 'x',
          color: '#000',
          sortOrder: 0,
          isDefault: false,
        });
      });

      await waitFor(() => {
        expect(result.current.createCategory.isError).toBe(true);
      });

      expect(useToastStore.getState().message).toBe('errors.createCategory');
    });
  });

  describe('removeCategory mutation', () => {
    beforeEach(() => {
      useAuthStore.setState({
        user: mockUser,
        couple: mockCouple,
        isAuthenticated: true,
        isLoading: false,
      });
    });

    it('calls categoryService.deleteCategory with coupleId and id', async () => {
      const { result } = renderHook(() => useCategories(), { wrapper: createWrapper() });

      await act(async () => {
        result.current.removeCategory.mutate('cat-1');
      });

      await waitFor(() => {
        expect(mockDeleteCategory).toHaveBeenCalledWith('couple-1', 'cat-1');
      });
    });

    it('optimistically removes category from the list', async () => {
      let capturedOnData: ((cats: Category[]) => void) | null = null;
      mockSubscribeCategories.mockImplementation((_id: string, onData: (c: Category[]) => void) => {
        capturedOnData = onData;
        return jest.fn();
      });
      // Hang to observe optimistic state
      mockDeleteCategory.mockReturnValue(new Promise(() => {}));

      const { result } = renderHook(() => useCategories(), { wrapper: createWrapper() });

      await act(async () => {
        capturedOnData!([
          makeMockCategory({ id: 'cat-1', name: 'Casa' }),
          makeMockCategory({ id: 'cat-2', name: 'Compras' }),
        ]);
      });

      await waitFor(() => {
        expect(result.current.categories).toHaveLength(2);
      });

      act(() => {
        result.current.removeCategory.mutate('cat-1');
      });

      await waitFor(() => {
        expect(result.current.categories).toHaveLength(1);
        expect(result.current.categories[0].id).toBe('cat-2');
      });
    });

    it('reverts optimistic delete on error', async () => {
      let capturedOnData: ((cats: Category[]) => void) | null = null;
      mockSubscribeCategories.mockImplementation((_id: string, onData: (c: Category[]) => void) => {
        capturedOnData = onData;
        return jest.fn();
      });
      mockDeleteCategory.mockRejectedValue(new Error('Delete failed'));

      const { result } = renderHook(() => useCategories(), { wrapper: createWrapper() });

      await act(async () => {
        capturedOnData!([makeMockCategory({ id: 'cat-1' })]);
      });

      await waitFor(() => {
        expect(result.current.categories).toHaveLength(1);
      });

      await act(async () => {
        result.current.removeCategory.mutate('cat-1');
      });

      await waitFor(() => {
        expect(result.current.removeCategory.isError).toBe(true);
      });

      // Should be restored after rollback
      expect(result.current.categories).toHaveLength(1);
      expect(result.current.categories[0].id).toBe('cat-1');
    });

    it('shows toast on delete error', async () => {
      mockDeleteCategory.mockRejectedValue(new Error('Delete failed'));

      const { result } = renderHook(() => useCategories(), { wrapper: createWrapper() });

      await act(async () => {
        result.current.removeCategory.mutate('cat-1');
      });

      await waitFor(() => {
        expect(result.current.removeCategory.isError).toBe(true);
      });

      expect(useToastStore.getState().message).toBe('errors.deleteCategory');
    });
  });

  describe('updateCategory mutation', () => {
    beforeEach(() => {
      useAuthStore.setState({
        user: mockUser,
        couple: mockCouple,
        isAuthenticated: true,
        isLoading: false,
      });
    });

    it('calls categoryService.updateCategory with correct arguments', async () => {
      const { result } = renderHook(() => useCategories(), { wrapper: createWrapper() });

      await act(async () => {
        result.current.updateCategory.mutate({
          id: 'cat-1',
          updates: { name: 'Updated Name' },
        });
      });

      await waitFor(() => {
        expect(mockUpdateCategory).toHaveBeenCalledWith('couple-1', 'cat-1', {
          name: 'Updated Name',
        });
      });
    });
  });
});
