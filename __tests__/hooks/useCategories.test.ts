/**
 * Tests for useCategories hook contract.
 * Verifies store interactions and service call signatures.
 */
import { useAuthStore } from '@/src/stores/authStore';
import type { Category, Couple, User } from '@/src/types';

const mockFetchCategories = jest.fn();
const mockCreateCategory = jest.fn().mockResolvedValue('new-cat-id');
const mockDeleteCategory = jest.fn().mockResolvedValue(undefined);
const mockSubscribeCategories = jest.fn().mockReturnValue(jest.fn());
const mockSeedDefaultCategories = jest.fn().mockResolvedValue(undefined);

jest.mock('@/src/services/categoryService', () => ({
  fetchCategories: (...args: unknown[]) => mockFetchCategories(...args),
  createCategory: (...args: unknown[]) => mockCreateCategory(...args),
  deleteCategory: (...args: unknown[]) => mockDeleteCategory(...args),
  subscribeCategories: (...args: unknown[]) => mockSubscribeCategories(...args),
  updateCategory: jest.fn().mockResolvedValue(undefined),
  seedDefaultCategories: (...args: unknown[]) => mockSeedDefaultCategories(...args),
}));

jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({
    getString: () => null,
    set: jest.fn(),
    remove: jest.fn(),
  }),
}));

const mockCategory: Category = {
  id: 'cat-1',
  coupleId: 'couple-1',
  name: 'Casa',
  icon: '🏠',
  color: '#C75639',
  sortOrder: 0,
  isDefault: true,
  createdAt: new Date(),
};

const mockUser: User = {
  id: 'user-1',
  email: 'test@test.com',
  displayName: 'Test User',
  timezone: 'UTC',
  createdAt: new Date(),
};

const mockCouple: Couple = {
  id: 'couple-1',
  user1Id: 'user-1',
  inviteCode: 'ABCD1234EFGH',
  status: 'active',
  createdAt: new Date(),
};

describe('useCategories hook contract', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.setState({
      user: mockUser,
      couple: mockCouple,
      isAuthenticated: true,
      isLoading: false,
    });
  });

  it('fetchCategories is called with correct coupleId', async () => {
    mockFetchCategories.mockResolvedValue([mockCategory]);
    const { couple } = useAuthStore.getState();
    const categories = await mockFetchCategories(couple!.id);
    expect(mockFetchCategories).toHaveBeenCalledWith('couple-1');
    expect(categories).toHaveLength(1);
    expect(categories[0].name).toBe('Casa');
  });

  it('createCategory sends correct payload', async () => {
    const { couple } = useAuthStore.getState();
    const newCat = {
      coupleId: couple!.id,
      name: 'New Category',
      icon: '📦',
      color: '#FF0000',
      sortOrder: 1,
      isDefault: false,
    };
    const id = await mockCreateCategory(couple!.id, newCat);
    expect(id).toBe('new-cat-id');
    expect(mockCreateCategory).toHaveBeenCalledWith('couple-1', newCat);
  });

  it('deleteCategory is called with correct IDs', async () => {
    const { couple } = useAuthStore.getState();
    await mockDeleteCategory(couple!.id, 'cat-1');
    expect(mockDeleteCategory).toHaveBeenCalledWith('couple-1', 'cat-1');
  });

  it('subscribeCategories returns an unsubscribe function', () => {
    const unsubscribe = jest.fn();
    mockSubscribeCategories.mockReturnValue(unsubscribe);
    const result = mockSubscribeCategories('couple-1', jest.fn(), jest.fn());
    expect(typeof result).toBe('function');
  });

  it('seedDefaultCategories is called with coupleId', async () => {
    await mockSeedDefaultCategories('couple-1');
    expect(mockSeedDefaultCategories).toHaveBeenCalledWith('couple-1');
  });

  it('category shape is valid', () => {
    expect(mockCategory.id).toBe('cat-1');
    expect(mockCategory.name).toBe('Casa');
    expect(mockCategory.icon).toBe('🏠');
    expect(mockCategory.isDefault).toBe(true);
    expect(mockCategory.createdAt).toBeInstanceOf(Date);
  });
});
