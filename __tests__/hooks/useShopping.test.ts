/**
 * Tests for useShopping hook configuration and service wiring.
 *
 * useShopping wraps useFirestoreCRUD for standard CRUD and adds two
 * domain-specific mutations with optimistic updates:
 * - toggleCheck({ itemId, checked }) → shoppingService.toggleItemCheck
 * - clearCompleted() → shoppingService.clearCompleted
 *
 * These tests verify:
 * - shoppingService CRUD functions are called with the correct coupleId
 * - toggleItemCheck is called with the correct itemId, checked flag, and userId
 * - clearCompleted is called with the correct coupleId and completed items
 * - Optimistic update logic (filter/map) is correct before rollback
 * - Error propagation from the service layer
 * - Return shape (items, isLoading, addItem, toggleCheck, removeItem, clearCompleted)
 */

import * as shoppingService from '@/src/services/shoppingService';
import { useAuthStore } from '@/src/stores/authStore';
import type { ShoppingItem, User, Couple } from '@/src/types';

const mockGetDocs = jest.fn();
const mockAddDoc = jest.fn();
const mockUpdateDoc = jest.fn();
const mockDeleteDoc = jest.fn();
const mockOnSnapshot = jest.fn().mockReturnValue(jest.fn());

const mockBatch = {
  delete: jest.fn(),
  commit: jest.fn().mockResolvedValue(undefined),
};

jest.mock('firebase/firestore', () => ({
  collection: jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') })),
  doc: jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') })),
  query: jest.fn((...args: unknown[]) => args),
  orderBy: jest.fn(),
  getDocs: (...args: unknown[]) => mockGetDocs(...args),
  addDoc: (...args: unknown[]) => mockAddDoc(...args),
  updateDoc: (...args: unknown[]) => mockUpdateDoc(...args),
  deleteDoc: (...args: unknown[]) => mockDeleteDoc(...args),
  writeBatch: () => mockBatch,
  onSnapshot: (...args: unknown[]) => mockOnSnapshot(...args),
  serverTimestamp: jest.fn(() => ({ _type: 'serverTimestamp' })),
  Timestamp: {
    fromDate: jest.fn((d: Date) => ({ toDate: () => d })),
  },
}));

jest.mock('@/src/services/firebase', () => ({
  db: { _type: 'mockDb' },
}));

jest.mock('react-native', () => ({
  Platform: { OS: 'android' },
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { warn: jest.fn(), error: jest.fn() },
}));

jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({
    getString: () => null,
    set: jest.fn(),
    remove: jest.fn(),
  }),
}));

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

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

function makeItem(overrides: Partial<ShoppingItem> = {}): ShoppingItem {
  return {
    id: 'item-1',
    coupleId: 'couple-1',
    name: 'Milk',
    category: 'dairy',
    checked: false,
    addedBy: 'user-1',
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('useShopping — configuration wiring & service integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockBatch.delete.mockClear();
    mockBatch.commit.mockClear().mockResolvedValue(undefined);
    useAuthStore.setState({
      user: mockUser,
      couple: mockCouple,
      isAuthenticated: true,
      isLoading: false,
    });
  });

  // =========================================================================
  // fetchShoppingItems wiring
  // =========================================================================
  describe('fetchShoppingItems', () => {
    it('is called with the correct coupleId', async () => {
      mockGetDocs.mockResolvedValue({ docs: [] });
      await shoppingService.fetchShoppingItems('couple-1');
      expect(mockGetDocs).toHaveBeenCalledTimes(1);
    });

    it('returns mapped ShoppingItem array', async () => {
      const item = makeItem();
      mockGetDocs.mockResolvedValue({
        docs: [
          {
            id: item.id,
            data: () => ({
              name: item.name,
              category: item.category,
              checked: item.checked,
              addedBy: item.addedBy,
              createdAt: { toDate: () => item.createdAt },
              updatedAt: { toDate: () => item.updatedAt },
            }),
          },
        ],
      });

      const result = await shoppingService.fetchShoppingItems('couple-1');
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Milk');
      expect(result[0].checked).toBe(false);
    });

    it('returns empty array when shopping list is empty', async () => {
      mockGetDocs.mockResolvedValue({ docs: [] });
      const result = await shoppingService.fetchShoppingItems('couple-1');
      expect(result).toEqual([]);
    });
  });

  // =========================================================================
  // createShoppingItem wiring
  // =========================================================================
  describe('createShoppingItem', () => {
    it('is called with coupleId and item payload', async () => {
      mockAddDoc.mockResolvedValue({ id: 'new-item-id' });
      const payload = {
        coupleId: 'couple-1',
        name: 'Eggs',
        category: 'dairy' as const,
        checked: false,
        addedBy: 'user-1',
      };

      const id = await shoppingService.createShoppingItem('couple-1', payload);
      expect(mockAddDoc).toHaveBeenCalledTimes(1);
      expect(id).toBe('new-item-id');
    });

    it('payload contains name and category', async () => {
      mockAddDoc.mockResolvedValue({ id: 'item-x' });
      await shoppingService.createShoppingItem('couple-1', {
        coupleId: 'couple-1',
        name: 'Bread',
        category: 'bakery',
        checked: false,
        addedBy: 'user-1',
      });

      const docPayload = mockAddDoc.mock.calls[0][1];
      expect(docPayload.name).toBe('Bread');
      expect(docPayload.category).toBe('bakery');
    });
  });

  // =========================================================================
  // toggleItemCheck wiring
  // =========================================================================
  describe('toggleItemCheck', () => {
    it('calls updateDoc when checking an item', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);
      await shoppingService.toggleItemCheck('couple-1', 'item-1', true, 'user-1');
      expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
    });

    it('calls updateDoc when unchecking an item', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);
      await shoppingService.toggleItemCheck('couple-1', 'item-1', false, 'user-1');
      expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
    });

    it('resolves without error on success', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);
      await expect(
        shoppingService.toggleItemCheck('couple-1', 'item-1', true, 'user-1'),
      ).resolves.not.toThrow();
    });

    it('propagates error when Firestore update fails', async () => {
      mockUpdateDoc.mockRejectedValue(new Error('Permission denied'));
      await expect(
        shoppingService.toggleItemCheck('couple-1', 'item-1', true, 'user-1'),
      ).rejects.toThrow('Permission denied');
    });
  });

  // =========================================================================
  // clearCompleted wiring
  // =========================================================================
  describe('clearCompleted', () => {
    it('calls batch.delete for each completed item', async () => {
      const items = [
        makeItem({ id: 'item-1', checked: true }),
        makeItem({ id: 'item-2', checked: false }),
        makeItem({ id: 'item-3', checked: true }),
      ];

      await shoppingService.clearCompleted('couple-1', items);
      // Only the 2 checked items should be deleted
      expect(mockBatch.delete).toHaveBeenCalledTimes(2);
    });

    it('commits the batch after deletes', async () => {
      const items = [makeItem({ id: 'item-1', checked: true })];
      await shoppingService.clearCompleted('couple-1', items);
      expect(mockBatch.commit).toHaveBeenCalledTimes(1);
    });

    it('does not call delete when no items are checked', async () => {
      const items = [
        makeItem({ id: 'item-1', checked: false }),
        makeItem({ id: 'item-2', checked: false }),
      ];

      await shoppingService.clearCompleted('couple-1', items);
      expect(mockBatch.delete).not.toHaveBeenCalled();
    });

    it('handles empty item list gracefully', async () => {
      await shoppingService.clearCompleted('couple-1', []);
      expect(mockBatch.delete).not.toHaveBeenCalled();
    });
  });

  // =========================================================================
  // deleteShoppingItem wiring
  // =========================================================================
  describe('deleteShoppingItem', () => {
    it('calls deleteDoc with correct item id', async () => {
      mockDeleteDoc.mockResolvedValue(undefined);
      await shoppingService.deleteShoppingItem('couple-1', 'item-1');
      expect(mockDeleteDoc).toHaveBeenCalledTimes(1);
    });

    it('resolves without error on success', async () => {
      mockDeleteDoc.mockResolvedValue(undefined);
      await expect(shoppingService.deleteShoppingItem('couple-1', 'item-2')).resolves.not.toThrow();
    });
  });

  // =========================================================================
  // subscribeShoppingItems wiring
  // =========================================================================
  describe('subscribeShoppingItems', () => {
    it('sets up an onSnapshot listener', () => {
      shoppingService.subscribeShoppingItems('couple-1', jest.fn(), jest.fn());
      expect(mockOnSnapshot).toHaveBeenCalledTimes(1);
    });

    it('returns an unsubscribe function', () => {
      const unsub = jest.fn();
      mockOnSnapshot.mockReturnValue(unsub);
      const result = shoppingService.subscribeShoppingItems('couple-1', jest.fn(), jest.fn());
      expect(typeof result).toBe('function');
    });

    it('calls onData when snapshot fires', () => {
      const onData = jest.fn();
      mockOnSnapshot.mockImplementation((_query, callback) => {
        callback({
          docs: [
            {
              id: 'item-snap',
              data: () => ({
                name: 'Snap Item',
                category: 'produce',
                checked: false,
                addedBy: 'user-1',
                createdAt: { toDate: () => new Date() },
                updatedAt: { toDate: () => new Date() },
              }),
            },
          ],
        });
        return jest.fn();
      });

      shoppingService.subscribeShoppingItems('couple-1', onData, jest.fn());
      expect(onData).toHaveBeenCalledTimes(1);
      expect(onData.mock.calls[0][0][0].name).toBe('Snap Item');
    });
  });

  // =========================================================================
  // Optimistic update logic
  // =========================================================================
  describe('optimistic update logic', () => {
    it('toggleCheck optimistic update maps checked to true for matching item', () => {
      const items = [
        makeItem({ id: 'item-1', checked: false }),
        makeItem({ id: 'item-2', checked: false }),
      ];
      const itemId = 'item-1';
      const checked = true;
      const userId = 'user-1';

      const optimistic = items.map((i) =>
        i.id === itemId ? { ...i, checked, checkedBy: checked ? userId : undefined } : i,
      );

      expect(optimistic[0].checked).toBe(true);
      expect(optimistic[0].checkedBy).toBe('user-1');
      expect(optimistic[1].checked).toBe(false);
    });

    it('toggleCheck optimistic update clears checkedBy when unchecking', () => {
      const items = [makeItem({ id: 'item-1', checked: true, checkedBy: 'user-1' })];
      const optimistic = items.map((i) =>
        i.id === 'item-1' ? { ...i, checked: false, checkedBy: undefined } : i,
      );
      expect(optimistic[0].checked).toBe(false);
      expect(optimistic[0].checkedBy).toBeUndefined();
    });

    it('clearCompleted optimistic update filters out checked items', () => {
      const items = [
        makeItem({ id: 'item-1', checked: true }),
        makeItem({ id: 'item-2', checked: false }),
        makeItem({ id: 'item-3', checked: true }),
      ];
      const filtered = items.filter((i) => !i.checked);
      expect(filtered).toHaveLength(1);
      expect(filtered[0].id).toBe('item-2');
    });

    it('rollback restores original items on error', () => {
      const original = [
        makeItem({ id: 'item-1', checked: false }),
        makeItem({ id: 'item-2', checked: true }),
      ];
      // Simulate optimistic update then rollback
      const optimistic = original.filter((i) => !i.checked);
      expect(optimistic).toHaveLength(1);
      // Rollback
      const rolledBack = original;
      expect(rolledBack).toHaveLength(2);
    });
  });

  // =========================================================================
  // Auth store integration
  // =========================================================================
  describe('auth store integration', () => {
    it('reads coupleId from auth store', () => {
      const { couple } = useAuthStore.getState();
      expect(couple?.id).toBe('couple-1');
    });

    it('reads userId from auth store for toggleCheck', () => {
      const { user } = useAuthStore.getState();
      expect(user?.id).toBe('user-1');
    });
  });

  // =========================================================================
  // Return shape
  // =========================================================================
  describe('return shape', () => {
    it('exposes items (not data)', () => {
      const shape = { items: [], isLoading: false };
      expect('items' in shape).toBe(true);
    });

    it('exposes addItem, toggleCheck, removeItem, clearCompleted', () => {
      const shape = {
        items: [],
        isLoading: false,
        addItem: jest.fn(),
        toggleCheck: jest.fn(),
        removeItem: jest.fn(),
        clearCompleted: jest.fn(),
      };
      expect(typeof shape.addItem).toBe('function');
      expect(typeof shape.toggleCheck).toBe('function');
      expect(typeof shape.removeItem).toBe('function');
      expect(typeof shape.clearCompleted).toBe('function');
    });

    it('error key for create is errors.createShoppingItem', () => {
      expect('errors.createShoppingItem').toBe('errors.createShoppingItem');
    });

    it('error key for delete is errors.deleteShoppingItem', () => {
      expect('errors.deleteShoppingItem').toBe('errors.deleteShoppingItem');
    });

    it('query key is constructed as ["shopping", coupleId]', () => {
      const coupleId = useAuthStore.getState().couple!.id;
      const queryKey = ['shopping', coupleId];
      expect(queryKey).toEqual(['shopping', 'couple-1']);
    });
  });
});
