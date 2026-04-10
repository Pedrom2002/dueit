/**
 * Tests for categoryService business logic with mocked Firestore.
 * Covers: CRUD operations, default seeding, subcategories, subscriptions.
 */

import * as categoryService from '@/src/services/categoryService';

const mockAddDoc = jest.fn().mockResolvedValue({ id: 'new-cat-id' });
const mockUpdateDoc = jest.fn().mockResolvedValue(undefined);
const mockDeleteDoc = jest.fn().mockResolvedValue(undefined);
const mockGetDocs = jest.fn();
const mockOnSnapshot = jest.fn().mockReturnValue(jest.fn());
const mockServerTimestamp = jest.fn().mockReturnValue({ _type: 'serverTimestamp' });
const mockBatchSet = jest.fn();
const mockBatchCommit = jest.fn().mockResolvedValue(undefined);

jest.mock('firebase/firestore', () => ({
  collection: jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') })),
  doc: jest.fn((_dbOrRef: unknown, ...path: string[]) => ({ path: path.join('/') })),
  addDoc: (...args: unknown[]) => mockAddDoc(...args),
  updateDoc: (...args: unknown[]) => mockUpdateDoc(...args),
  deleteDoc: (...args: unknown[]) => mockDeleteDoc(...args),
  getDocs: (...args: unknown[]) => mockGetDocs(...args),
  query: jest.fn((...args: unknown[]) => args),
  orderBy: jest.fn((field: string, dir: string) => ({ field, dir })),
  onSnapshot: (...args: unknown[]) => mockOnSnapshot(...args),
  serverTimestamp: () => mockServerTimestamp(),
  writeBatch: jest.fn(() => ({
    set: mockBatchSet,
    commit: mockBatchCommit,
  })),
}));

jest.mock('@/src/services/firebase', () => ({
  db: { _type: 'mockDb' },
}));

describe('categoryService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createCategory', () => {
    it('calls addDoc and returns the new ID', async () => {
      const id = await categoryService.createCategory('couple-1', {
        coupleId: 'couple-1',
        name: 'Shopping',
        icon: '\u{1F6D2}',
        color: '#FF5733',
        sortOrder: 3,
        isDefault: false,
      });

      expect(id).toBe('new-cat-id');
      expect(mockAddDoc).toHaveBeenCalledTimes(1);
      const payload = mockAddDoc.mock.calls[0][1];
      expect(payload.name).toBe('Shopping');
      expect(payload.icon).toBe('\u{1F6D2}');
      expect(payload.createdAt).toEqual({ _type: 'serverTimestamp' });
    });
  });

  describe('updateCategory', () => {
    it('calls updateDoc with payload and sets updatedAt', async () => {
      await categoryService.updateCategory('couple-1', 'cat-1', {
        name: 'Updated Name',
        color: '#00FF00',
      });

      expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.name).toBe('Updated Name');
      expect(payload.color).toBe('#00FF00');
      expect(payload.updatedAt).toEqual({ _type: 'serverTimestamp' });
    });

    it('strips id from the update payload', async () => {
      await categoryService.updateCategory('couple-1', 'cat-1', {
        id: 'cat-1',
        name: 'No ID',
      } as any);

      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.id).toBeUndefined();
    });
  });

  describe('deleteCategory', () => {
    it('calls deleteDoc', async () => {
      await categoryService.deleteCategory('couple-1', 'cat-123');
      expect(mockDeleteDoc).toHaveBeenCalledTimes(1);
    });
  });

  describe('fetchCategories', () => {
    it('maps documents to Category objects', async () => {
      const mockDate = { toDate: () => new Date('2025-01-01') };
      mockGetDocs.mockResolvedValue({
        docs: [
          {
            id: 'cat-1',
            data: () => ({
              coupleId: 'couple-1',
              name: 'Home',
              icon: '\u{1F3E0}',
              color: '#C75639',
              sortOrder: 0,
              isDefault: true,
              createdAt: mockDate,
            }),
          },
        ],
      });

      const cats = await categoryService.fetchCategories('couple-1');
      expect(cats).toHaveLength(1);
      expect(cats[0].id).toBe('cat-1');
      expect(cats[0].name).toBe('Home');
      expect(cats[0].isDefault).toBe(true);
      expect(cats[0].createdAt).toEqual(new Date('2025-01-01'));
    });

    it('handles missing fields with defaults', async () => {
      mockGetDocs.mockResolvedValue({
        docs: [{ id: 'cat-sparse', data: () => ({}) }],
      });

      const cats = await categoryService.fetchCategories('couple-1');
      expect(cats[0].name).toBe('');
      expect(cats[0].icon).toBe('');
      expect(cats[0].color).toBe('');
      expect(cats[0].coupleId).toBe('');
      expect(cats[0].sortOrder).toBe(0);
      expect(cats[0].isDefault).toBe(false);
      expect(cats[0].createdAt).toBeInstanceOf(Date);
    });

    it('returns empty array when no categories exist', async () => {
      mockGetDocs.mockResolvedValue({ docs: [] });

      const cats = await categoryService.fetchCategories('couple-1');
      expect(cats).toEqual([]);
    });

    it('maps multiple documents correctly', async () => {
      const mockDate = { toDate: () => new Date('2025-06-01') };
      mockGetDocs.mockResolvedValue({
        docs: [
          { id: 'cat-1', data: () => ({ name: 'A', sortOrder: 0, createdAt: mockDate }) },
          { id: 'cat-2', data: () => ({ name: 'B', sortOrder: 1, createdAt: mockDate }) },
          { id: 'cat-3', data: () => ({ name: 'C', sortOrder: 2, createdAt: mockDate }) },
        ],
      });

      const cats = await categoryService.fetchCategories('couple-1');
      expect(cats).toHaveLength(3);
      expect(cats.map((c) => c.name)).toEqual(['A', 'B', 'C']);
    });
  });

  describe('seedDefaultCategories', () => {
    const mockTranslate = (key: string) => {
      const map: Record<string, string> = {
        'categories.home': 'Home',
        'categories.kids': 'Kids',
        'categories.car': 'Car',
        'categories.finances': 'Finances',
        'categories.health': 'Health',
        'categories.leisure': 'Leisure',
      };
      return map[key] ?? key;
    };

    it('creates 6 default categories via batch write', async () => {
      await categoryService.seedDefaultCategories('couple-1', mockTranslate);
      expect(mockBatchSet).toHaveBeenCalledTimes(6);
      expect(mockBatchCommit).toHaveBeenCalledTimes(1);

      for (let i = 0; i < 6; i++) {
        const payload = mockBatchSet.mock.calls[i][1];
        expect(payload.sortOrder).toBe(i);
        expect(payload.isDefault).toBe(true);
        expect(payload.coupleId).toBe('couple-1');
      }
    });

    it('resolves category names via the translate function', async () => {
      await categoryService.seedDefaultCategories('couple-1', mockTranslate);
      const names = mockBatchSet.mock.calls.map(
        (call: unknown[]) => (call[1] as { name: string }).name,
      );
      expect(names).toEqual(['Home', 'Kids', 'Car', 'Finances', 'Health', 'Leisure']);
    });

    it('includes correct icons and colors', async () => {
      await categoryService.seedDefaultCategories('couple-1', mockTranslate);
      const firstPayload = mockBatchSet.mock.calls[0][1];
      expect(firstPayload.icon).toBe('\u{1F3E0}');
      expect(firstPayload.color).toBe('#C75639');

      const lastPayload = mockBatchSet.mock.calls[5][1];
      expect(lastPayload.icon).toBe('\u{1F389}');
      expect(lastPayload.color).toBe('#9C27B0');
    });

    it('sets createdAt as serverTimestamp for all categories', async () => {
      await categoryService.seedDefaultCategories('couple-1', mockTranslate);
      for (let i = 0; i < 6; i++) {
        const payload = mockBatchSet.mock.calls[i][1];
        expect(payload.createdAt).toEqual({ _type: 'serverTimestamp' });
      }
    });
  });

  describe('subscribeCategories', () => {
    it('returns an unsubscribe function', () => {
      const unsub = jest.fn();
      mockOnSnapshot.mockReturnValue(unsub);

      const result = categoryService.subscribeCategories('couple-1', jest.fn(), jest.fn());
      expect(result).toBe(unsub);
    });

    it('passes onData callback that maps documents', () => {
      mockOnSnapshot.mockImplementation((_q: unknown, onData: (snap: unknown) => void) => {
        const mockDate = { toDate: () => new Date('2025-01-15') };
        onData({
          docs: [
            {
              id: 'cat-rt',
              data: () => ({
                name: 'Realtime',
                icon: '\u{1F4E1}',
                color: '#333',
                sortOrder: 0,
                isDefault: false,
                coupleId: 'c-1',
                createdAt: mockDate,
              }),
            },
          ],
        });
        return jest.fn();
      });

      const onData = jest.fn();
      categoryService.subscribeCategories('couple-1', onData, jest.fn());

      expect(onData).toHaveBeenCalledWith([
        expect.objectContaining({ id: 'cat-rt', name: 'Realtime' }),
      ]);
    });

    it('passes onError callback', () => {
      const onError = jest.fn();
      categoryService.subscribeCategories('couple-1', jest.fn(), onError);

      expect(mockOnSnapshot).toHaveBeenCalledWith(expect.anything(), expect.any(Function), onError);
    });
  });

  describe('createSubcategory', () => {
    it('creates a subcategory and returns the new ID', async () => {
      mockAddDoc.mockResolvedValue({ id: 'sub-1' });

      const id = await categoryService.createSubcategory('couple-1', 'cat-1', {
        name: 'Bathroom',
        icon: '\u{1F6C1}',
        sortOrder: 2,
      });

      expect(id).toBe('sub-1');
      expect(mockAddDoc).toHaveBeenCalledTimes(1);
      const payload = mockAddDoc.mock.calls[0][1];
      expect(payload.name).toBe('Bathroom');
      expect(payload.categoryId).toBe('cat-1');
      expect(payload.icon).toBe('\u{1F6C1}');
      expect(payload.sortOrder).toBe(2);
      expect(payload.createdAt).toEqual({ _type: 'serverTimestamp' });
    });

    it('defaults icon to empty string and sortOrder to 0', async () => {
      mockAddDoc.mockResolvedValue({ id: 'sub-2' });

      await categoryService.createSubcategory('couple-1', 'cat-1', {
        name: 'Kitchen',
      });

      const payload = mockAddDoc.mock.calls[0][1];
      expect(payload.icon).toBe('');
      expect(payload.sortOrder).toBe(0);
    });
  });

  describe('updateSubcategory', () => {
    it('calls updateDoc with provided data', async () => {
      await categoryService.updateSubcategory('couple-1', 'cat-1', 'sub-1', {
        name: 'Updated Sub',
        icon: '\u{2B50}',
      });

      expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.name).toBe('Updated Sub');
      expect(payload.icon).toBe('\u{2B50}');
    });
  });

  describe('deleteSubcategory', () => {
    it('calls deleteDoc for the subcategory', async () => {
      await categoryService.deleteSubcategory('couple-1', 'cat-1', 'sub-1');
      expect(mockDeleteDoc).toHaveBeenCalledTimes(1);
    });
  });

  describe('subscribeSubcategories', () => {
    it('returns an unsubscribe function', () => {
      const unsub = jest.fn();
      mockOnSnapshot.mockReturnValue(unsub);

      const result = categoryService.subscribeSubcategories('couple-1', 'cat-1', jest.fn());
      expect(result).toBe(unsub);
    });

    it('maps subcategory documents correctly in callback', () => {
      mockOnSnapshot.mockImplementation((_q: unknown, callback: (snap: unknown) => void) => {
        const mockDate = { toDate: () => new Date('2025-03-01') };
        callback({
          docs: [
            {
              id: 'sub-1',
              data: () => ({
                categoryId: 'cat-1',
                name: 'Bedroom',
                icon: '\u{1F6CF}',
                sortOrder: 0,
                createdAt: mockDate,
              }),
            },
            {
              id: 'sub-2',
              data: () => ({
                categoryId: 'cat-1',
                name: 'Kitchen',
                icon: '',
                sortOrder: 1,
                createdAt: mockDate,
              }),
            },
          ],
        });
        return jest.fn();
      });

      const callback = jest.fn();
      categoryService.subscribeSubcategories('couple-1', 'cat-1', callback);

      expect(callback).toHaveBeenCalledWith([
        expect.objectContaining({ id: 'sub-1', name: 'Bedroom', categoryId: 'cat-1' }),
        expect.objectContaining({ id: 'sub-2', name: 'Kitchen', sortOrder: 1 }),
      ]);
    });

    it('handles empty subcategories with defaults', () => {
      mockOnSnapshot.mockImplementation((_q: unknown, callback: (snap: unknown) => void) => {
        callback({
          docs: [{ id: 'sub-empty', data: () => ({}) }],
        });
        return jest.fn();
      });

      const callback = jest.fn();
      categoryService.subscribeSubcategories('couple-1', 'cat-1', callback);

      expect(callback).toHaveBeenCalledWith([
        expect.objectContaining({
          id: 'sub-empty',
          categoryId: '',
          name: '',
          icon: '',
          sortOrder: 0,
        }),
      ]);
    });
  });
});
