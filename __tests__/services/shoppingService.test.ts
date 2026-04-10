/**
 * Tests for shoppingService — shopping list CRUD operations.
 */

import {
  fetchShoppingItems,
  createShoppingItem,
  toggleItemCheck,
  deleteShoppingItem,
  clearCompleted,
  subscribeShoppingItems,
} from '@/src/services/shoppingService';

const mockGetDocs = jest.fn();
const mockAddDoc = jest.fn();
const mockUpdateDoc = jest.fn();
const mockDeleteDoc = jest.fn();
const mockOnSnapshot = jest.fn();

const mockBatch = {
  delete: jest.fn(),
  commit: jest.fn().mockResolvedValue(undefined),
};

jest.mock('firebase/firestore', () => ({
  collection: jest.fn(),
  doc: jest.fn(),
  query: jest.fn(),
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
  getFirestore: jest.fn(),
}));

jest.mock('@/src/services/firebase', () => ({
  db: {},
}));

jest.mock('react-native', () => ({
  Platform: { OS: 'android' },
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { warn: jest.fn(), error: jest.fn() },
}));

describe('shoppingService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockBatch.delete.mockClear();
    mockBatch.commit.mockClear().mockResolvedValue(undefined);
  });

  describe('fetchShoppingItems', () => {
    it('returns array of shopping items', async () => {
      mockGetDocs.mockResolvedValue({
        docs: [
          {
            id: 'item-1',
            data: () => ({
              name: 'Milk',
              checked: false,
              category: 'grocery',
              createdBy: 'user-1',
              createdAt: { toDate: () => new Date() },
              updatedAt: { toDate: () => new Date() },
            }),
          },
          {
            id: 'item-2',
            data: () => ({
              name: 'Bread',
              checked: true,
              category: 'grocery',
              createdBy: 'user-1',
              checkedBy: 'user-2',
              createdAt: { toDate: () => new Date() },
              updatedAt: { toDate: () => new Date() },
            }),
          },
        ],
      });

      const items = await fetchShoppingItems('couple-1');
      expect(items).toHaveLength(2);
      expect(items[0].name).toBe('Milk');
      expect(items[1].checked).toBe(true);
    });

    it('returns empty array when no items', async () => {
      mockGetDocs.mockResolvedValue({ docs: [] });
      const items = await fetchShoppingItems('couple-1');
      expect(items).toEqual([]);
    });

    it('uses fallback values for missing document fields', async () => {
      mockGetDocs.mockResolvedValue({
        docs: [
          {
            id: 'item-missing',
            data: () => ({
              // All fields missing to test docToItem fallbacks
            }),
          },
        ],
      });

      const items = await fetchShoppingItems('couple-1');
      expect(items).toHaveLength(1);
      expect(items[0].id).toBe('item-missing');
      expect(items[0].coupleId).toBe('');
      expect(items[0].name).toBe('');
      expect(items[0].category).toBe('other');
      expect(items[0].checked).toBe(false);
      expect(items[0].addedBy).toBe('');
      expect(items[0].createdAt).toBeInstanceOf(Date);
      expect(items[0].updatedAt).toBeInstanceOf(Date);
    });

    it('maps optional fields (quantity, unit, checkedBy)', async () => {
      mockGetDocs.mockResolvedValue({
        docs: [
          {
            id: 'item-full',
            data: () => ({
              name: 'Eggs',
              quantity: 12,
              unit: 'pcs',
              category: 'grocery',
              checked: true,
              checkedBy: 'user-2',
              addedBy: 'user-1',
              createdAt: { toDate: () => new Date() },
              updatedAt: { toDate: () => new Date() },
            }),
          },
        ],
      });

      const items = await fetchShoppingItems('couple-1');
      expect(items[0].quantity).toBe(12);
      expect(items[0].unit).toBe('pcs');
      expect(items[0].checkedBy).toBe('user-2');
    });
  });

  describe('subscribeShoppingItems', () => {
    it('sets up onSnapshot listener and returns unsubscribe', () => {
      const mockUnsubscribe = jest.fn();
      mockOnSnapshot.mockReturnValue(mockUnsubscribe);

      const onData = jest.fn();
      const onError = jest.fn();
      const unsub = subscribeShoppingItems('couple-1', onData, onError);

      expect(mockOnSnapshot).toHaveBeenCalledTimes(1);
      expect(unsub).toBe(mockUnsubscribe);
    });

    it('maps snapshot docs to shopping items via onData callback', () => {
      mockOnSnapshot.mockImplementation((_q: unknown, onNext: Function) => {
        onNext({
          docs: [
            {
              id: 'item-live-1',
              data: () => ({
                name: 'Apples',
                checked: false,
                category: 'fruit',
                addedBy: 'user-1',
                createdAt: { toDate: () => new Date() },
                updatedAt: { toDate: () => new Date() },
              }),
            },
          ],
        });
        return jest.fn();
      });

      const onData = jest.fn();
      const onError = jest.fn();
      subscribeShoppingItems('couple-1', onData, onError);

      expect(onData).toHaveBeenCalledTimes(1);
      const items = onData.mock.calls[0][0];
      expect(items).toHaveLength(1);
      expect(items[0].name).toBe('Apples');
      expect(items[0].id).toBe('item-live-1');
    });

    it('passes error handler to onSnapshot', () => {
      const mockError = new Error('Snapshot error');
      mockOnSnapshot.mockImplementation((_q: unknown, _onNext: Function, onErr: Function) => {
        onErr(mockError);
        return jest.fn();
      });

      const onData = jest.fn();
      const onError = jest.fn();
      subscribeShoppingItems('couple-1', onData, onError);

      expect(onError).toHaveBeenCalledWith(mockError);
    });
  });

  describe('createShoppingItem', () => {
    it('creates item and returns ID', async () => {
      mockAddDoc.mockResolvedValue({ id: 'new-item-1' });

      const itemId = await createShoppingItem('couple-1', {
        name: 'Eggs',
        checked: false,
        category: 'grocery',
        createdBy: 'user-1',
        coupleId: 'couple-1',
      } as any);

      expect(itemId).toBe('new-item-1');
      expect(mockAddDoc).toHaveBeenCalledTimes(1);
    });

    it('throws when coupleId is empty', async () => {
      await expect(
        createShoppingItem('', {
          name: 'Test',
          checked: false,
          category: 'other',
          coupleId: '',
          addedBy: 'user-1',
        } as any),
      ).rejects.toThrow('coupleId and name are required');
    });

    it('throws when name is empty', async () => {
      await expect(
        createShoppingItem('couple-1', {
          name: '',
          checked: false,
          category: 'other',
          coupleId: 'couple-1',
          addedBy: 'user-1',
        } as any),
      ).rejects.toThrow('coupleId and name are required');
    });

    it('throws when name is whitespace only', async () => {
      await expect(
        createShoppingItem('couple-1', {
          name: '   ',
          checked: false,
          category: 'other',
          coupleId: 'couple-1',
          addedBy: 'user-1',
        } as any),
      ).rejects.toThrow('coupleId and name are required');
    });

    it('throws when name exceeds 200 characters', async () => {
      await expect(
        createShoppingItem('couple-1', {
          name: 'x'.repeat(201),
          checked: false,
          category: 'other',
          coupleId: 'couple-1',
          addedBy: 'user-1',
        } as any),
      ).rejects.toThrow('Name must not exceed 200 characters');
    });

    it('strips undefined values from item data', async () => {
      mockAddDoc.mockResolvedValue({ id: 'new-item-clean' });

      await createShoppingItem('couple-1', {
        name: 'Clean item',
        checked: false,
        category: 'other',
        coupleId: 'couple-1',
        addedBy: 'user-1',
        quantity: undefined,
        unit: undefined,
      } as any);

      const payload = mockAddDoc.mock.calls[0][1];
      expect(Object.keys(payload)).not.toContain('quantity');
      expect(Object.keys(payload)).not.toContain('unit');
    });
  });

  describe('toggleItemCheck', () => {
    it('updates check status and checkedBy', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);

      await toggleItemCheck('couple-1', 'item-1', true, 'user-1');
      expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
    });

    it('sets checkedBy to userId when checking', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);

      await toggleItemCheck('couple-1', 'item-1', true, 'user-1');
      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.checked).toBe(true);
      expect(payload.checkedBy).toBe('user-1');
    });

    it('sets checkedBy to null when unchecking', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);

      await toggleItemCheck('couple-1', 'item-1', false, 'user-1');
      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.checked).toBe(false);
      expect(payload.checkedBy).toBeNull();
    });
  });

  describe('deleteShoppingItem', () => {
    it('deletes item document', async () => {
      mockDeleteDoc.mockResolvedValue(undefined);

      await deleteShoppingItem('couple-1', 'item-1');
      expect(mockDeleteDoc).toHaveBeenCalledTimes(1);
    });
  });

  describe('clearCompleted', () => {
    it('batch deletes all checked items', async () => {
      const checkedItems = [
        { id: 'item-2', name: 'Bread', checked: true },
        { id: 'item-3', name: 'Butter', checked: true },
      ] as any[];

      await clearCompleted('couple-1', checkedItems);

      expect(mockBatch.delete).toHaveBeenCalledTimes(2);
      expect(mockBatch.commit).toHaveBeenCalledTimes(1);
    });

    it('commits batch even for empty array (no-op commit)', async () => {
      await clearCompleted('couple-1', []);
      expect(mockBatch.delete).not.toHaveBeenCalled();
    });

    it('only deletes checked items, skipping unchecked', async () => {
      const mixedItems = [
        { id: 'item-1', name: 'Milk', checked: false },
        { id: 'item-2', name: 'Bread', checked: true },
        { id: 'item-3', name: 'Butter', checked: false },
        { id: 'item-4', name: 'Eggs', checked: true },
      ] as any[];

      await clearCompleted('couple-1', mixedItems);

      expect(mockBatch.delete).toHaveBeenCalledTimes(2);
      expect(mockBatch.commit).toHaveBeenCalledTimes(1);
    });
  });
});
