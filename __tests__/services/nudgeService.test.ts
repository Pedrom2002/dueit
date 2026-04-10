/**
 * Tests for nudgeService contract with mocked Firestore.
 * Verifies rate limiting, query construction, and document structure.
 */

import { sendNudge } from '@/src/services/nudgeService';
import { collection, query, where, Timestamp } from 'firebase/firestore';

const mockAddDoc = jest.fn().mockResolvedValue({ id: 'nudge-1' });
const mockGetDocs = jest.fn();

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
  const mockSetDoc = jest.fn().mockResolvedValue(undefined);
  return {
    collection: mockCollection,
    addDoc: (...args: [unknown, unknown]) => mockAddDoc(...args),
    getDocs: (q: unknown) => mockGetDocs(q),
    doc: mockDoc,
    setDoc: mockSetDoc,
    query: mockQuery,
    where: mockWhere,
    serverTimestamp: jest.fn().mockReturnValue({ _type: 'serverTimestamp' }),
    Timestamp: {
      fromDate: jest.fn((date: Date) => ({ _date: date, _type: 'Timestamp' })),
    },
  };
});

jest.mock('@/src/services/firebase', () => ({
  db: { _type: 'mockDb' },
}));

describe('nudgeService', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('sendNudge', () => {
    it('queries recent nudges with correct parameters', async () => {
      mockGetDocs.mockResolvedValue({ empty: true });

      await sendNudge('couple-1', 'user-1', 'user-2', 'task-1', 'Buy groceries');

      expect(collection).toHaveBeenCalledWith({ _type: 'mockDb' }, 'nudges');
      expect(where).toHaveBeenCalledWith('taskId', '==', 'task-1');
      expect(where).toHaveBeenCalledWith('fromUserId', '==', 'user-1');
      expect(where).toHaveBeenCalledWith('createdAt', '>=', expect.anything());
      expect(Timestamp.fromDate).toHaveBeenCalledWith(expect.any(Date));
      expect(mockGetDocs).toHaveBeenCalledTimes(1);
      expect(query).toHaveBeenCalledTimes(1);
    });

    it('checks rate limit window is 24 hours ago', async () => {
      mockGetDocs.mockResolvedValue({ empty: true });
      const before = Date.now() - 24 * 60 * 60 * 1000;

      await sendNudge('couple-1', 'user-1', 'user-2', 'task-1', 'Buy groceries');

      const timestampArg = (Timestamp.fromDate as jest.Mock).mock.calls[0][0] as Date;
      const after = Date.now() - 24 * 60 * 60 * 1000;
      expect(timestampArg.getTime()).toBeGreaterThanOrEqual(before);
      expect(timestampArg.getTime()).toBeLessThanOrEqual(after);
    });

    it('calls addDoc with correct nudge document when no recent nudges exist', async () => {
      mockGetDocs.mockResolvedValue({ empty: true });

      await sendNudge('couple-1', 'user-1', 'user-2', 'task-1', 'Buy groceries');

      expect(mockAddDoc).toHaveBeenCalledTimes(1);
      const [collectionRef, docData] = mockAddDoc.mock.calls[0];
      expect(collectionRef).toEqual({ path: 'nudges' });
      expect(docData).toEqual({
        coupleId: 'couple-1',
        fromUserId: 'user-1',
        toUserId: 'user-2',
        taskId: 'task-1',
        taskTitle: 'Buy groceries',
        status: 'pending',
        createdAt: { _type: 'serverTimestamp' },
      });
    });

    it('throws RATE_LIMITED when recent nudges exist', async () => {
      mockGetDocs.mockResolvedValue({ empty: false });

      await expect(
        sendNudge('couple-1', 'user-1', 'user-2', 'task-1', 'Buy groceries'),
      ).rejects.toThrow('RATE_LIMITED');

      expect(mockAddDoc).not.toHaveBeenCalled();
    });

    it('nudge document includes all required fields with pending status', async () => {
      mockGetDocs.mockResolvedValue({ empty: true });

      await sendNudge('couple-X', 'from-user', 'to-user', 'task-99', 'Clean kitchen');

      const docData = mockAddDoc.mock.calls[0][1];
      expect(docData).toHaveProperty('coupleId', 'couple-X');
      expect(docData).toHaveProperty('fromUserId', 'from-user');
      expect(docData).toHaveProperty('toUserId', 'to-user');
      expect(docData).toHaveProperty('taskId', 'task-99');
      expect(docData).toHaveProperty('taskTitle', 'Clean kitchen');
      expect(docData).toHaveProperty('status', 'pending');
      expect(docData).toHaveProperty('createdAt');
    });

    it('does not call addDoc before checking rate limit', async () => {
      mockGetDocs.mockResolvedValue({ empty: false });

      try {
        await sendNudge('couple-1', 'user-1', 'user-2', 'task-1', 'Test');
      } catch {
        // expected
      }

      expect(mockGetDocs).toHaveBeenCalledTimes(1);
      expect(mockAddDoc).not.toHaveBeenCalled();
    });
  });
});
