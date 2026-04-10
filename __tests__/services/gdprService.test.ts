/**
 * Tests for gdprService — export and delete user data.
 */

import { exportUserData, deleteAllUserData } from '@/src/services/gdprService';

const mockGetDocs = jest.fn();
const mockGetDoc = jest.fn();
const mockDeleteDoc = jest.fn().mockResolvedValue(undefined);
const mockWriteBatch = jest.fn();
const mockBatchDelete = jest.fn();
const mockBatchCommit = jest.fn().mockResolvedValue(undefined);

jest.mock('firebase/firestore', () => {
  const mockCollection = jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') }));
  const mockQuery = jest.fn((_col: unknown, ...constraints: unknown[]) => ({
    _collection: _col,
    _constraints: constraints,
  }));
  const mockWhere = jest.fn((field: string, op: string, value: unknown) => ({
    _field: field,
    _op: op,
    _value: value,
  }));
  const mockDoc = jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') }));

  return {
    collection: mockCollection,
    query: mockQuery,
    where: mockWhere,
    doc: mockDoc,
    getDocs: (q: unknown) => mockGetDocs(q),
    getDoc: (ref: unknown) => mockGetDoc(ref),
    deleteDoc: (...args: unknown[]) => mockDeleteDoc(...args),
    writeBatch: (_db: unknown) => {
      mockWriteBatch(_db);
      return {
        delete: mockBatchDelete,
        commit: mockBatchCommit,
      };
    },
  };
});

jest.mock('firebase/auth', () => ({
  deleteUser: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('@/src/services/firebase', () => ({
  db: { _type: 'mockDb' },
  auth: { currentUser: { uid: 'user-1' } },
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { warn: jest.fn() },
}));

describe('gdprService', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('exportUserData', () => {
    it('returns user data and couple-related collections', async () => {
      const mockTaskDoc = {
        id: 'task-1',
        data: () => ({ title: 'Buy milk', coupleId: 'couple-1' }),
      };
      const mockEventDoc = {
        id: 'event-1',
        data: () => ({ title: 'Dinner', coupleId: 'couple-1' }),
      };

      // getDoc for user profile
      mockGetDoc.mockResolvedValueOnce({
        exists: () => true,
        id: 'user-1',
        data: () => ({ email: 'test@test.com', displayName: 'Test' }),
      });

      // getDocs calls: tasks, events, shopping, notes, nudges, allTasks, comments
      mockGetDocs
        .mockResolvedValueOnce({
          forEach: (fn: (d: unknown) => void) => fn(mockTaskDoc),
        }) // tasks (filtered by createdBy)
        .mockResolvedValueOnce({ forEach: (fn: (d: unknown) => void) => fn(mockEventDoc) }) // events
        .mockResolvedValueOnce({
          forEach: (_fn: (d: unknown) => void) => {
            /* no shopping */
          },
        }) // shopping
        .mockResolvedValueOnce({
          forEach: (_fn: (d: unknown) => void) => {
            /* no notes */
          },
        }) // notes
        .mockResolvedValueOnce({
          forEach: (_fn: (d: unknown) => void) => {
            /* no nudges */
          },
        }) // nudges
        .mockResolvedValueOnce({ docs: [mockTaskDoc] }) // allTasks (for comment iteration)
        .mockResolvedValueOnce({
          forEach: (_fn: (d: unknown) => void) => {
            /* no comments for task-1 */
          },
        }); // comments for task-1

      const result = await exportUserData('user-1', 'couple-1');

      expect(result.user).toEqual({ id: 'user-1', email: 'test@test.com', displayName: 'Test' });
      expect(result.tasks).toHaveLength(1);
      expect(result.tasks[0]).toEqual({ id: 'task-1', title: 'Buy milk', coupleId: 'couple-1' });
      expect(result.events).toHaveLength(1);
      expect(result.shoppingItems).toHaveLength(0);
      expect(result.notes).toHaveLength(0);
    });

    it('returns only user data when coupleId is undefined', async () => {
      mockGetDoc.mockResolvedValueOnce({
        exists: () => true,
        id: 'user-1',
        data: () => ({ email: 'test@test.com' }),
      });

      const result = await exportUserData('user-1', undefined);

      expect(result.user).toEqual({ id: 'user-1', email: 'test@test.com' });
      expect(result.tasks).toHaveLength(0);
      expect(mockGetDocs).not.toHaveBeenCalled(); // no subcollection queries
    });

    it('throws EXPORT_FAILED on Firestore error', async () => {
      mockGetDoc.mockRejectedValueOnce(new Error('network'));

      await expect(exportUserData('user-1', 'couple-1')).rejects.toThrow('EXPORT_FAILED');
    });
  });

  describe('deleteAllUserData', () => {
    /** Helper: mock all getDocs calls in deleteAllUserData order */
    function mockAllDeleteGetDocs(
      overrides?: Partial<Record<string, { empty: boolean; docs: unknown[] }>>,
    ) {
      const defaults = { empty: true, docs: [] };
      mockGetDocs
        .mockResolvedValueOnce(overrides?.nudgesSent ?? defaults) // nudges fromUserId
        .mockResolvedValueOnce(overrides?.nudgesRecv ?? defaults) // nudges toUserId
        .mockResolvedValueOnce(overrides?.tasksByUser ?? defaults) // tasks createdBy
        .mockResolvedValueOnce(overrides?.tasksAll ?? { docs: [] }) // tasks (for comment iteration)
        .mockResolvedValueOnce(overrides?.events ?? defaults) // events createdBy
        .mockResolvedValueOnce(overrides?.notes ?? defaults) // notes createdBy
        .mockResolvedValueOnce(overrides?.shopping ?? defaults); // shoppingItems addedBy
    }

    it('deletes FCM token, user-authored content, streaks, badges and auth account', async () => {
      mockAllDeleteGetDocs();

      await deleteAllUserData('user-1', 'couple-1');

      // FCM token, streaks, badges, user doc
      expect(mockDeleteDoc).toHaveBeenCalledWith({ path: 'fcmTokens/user-1' });
      expect(mockDeleteDoc).toHaveBeenCalledWith({ path: 'couples/couple-1/streaks/user-1' });
      expect(mockDeleteDoc).toHaveBeenCalledWith({ path: 'couples/couple-1/badges/user-1' });
      expect(mockDeleteDoc).toHaveBeenCalledWith({ path: 'users/user-1' });
    });

    it('batch deletes user nudges (sent and received)', async () => {
      const nudgeDocs = [{ ref: { path: 'nudges/n1' } }, { ref: { path: 'nudges/n2' } }];

      mockAllDeleteGetDocs({ nudgesSent: { empty: false, docs: nudgeDocs } });

      await deleteAllUserData('user-1', 'couple-1');

      expect(mockBatchDelete).toHaveBeenCalledTimes(2);
      expect(mockBatchCommit).toHaveBeenCalledTimes(1);
    });

    it('skips couple data deletion when coupleId is undefined', async () => {
      await deleteAllUserData('user-1', undefined);

      // FCM token + user doc, no collection queries
      expect(mockDeleteDoc).toHaveBeenCalledWith({ path: 'fcmTokens/user-1' });
      expect(mockDeleteDoc).toHaveBeenCalledWith({ path: 'users/user-1' });
      expect(mockGetDocs).not.toHaveBeenCalled();
    });

    it('throws DELETE_FAILED on error', async () => {
      // First deleteDoc (fcmTokens) succeeds, then getDocs throws
      mockGetDocs.mockRejectedValueOnce(new Error('network'));

      await expect(deleteAllUserData('user-1', 'couple-1')).rejects.toThrow('DELETE_FAILED');
    });
  });
});
