/**
 * Tests for coupleService business logic with mocked Firestore.
 */

const mockSetDoc = jest.fn().mockResolvedValue(undefined);
const mockGetDoc = jest.fn();
const mockUpdateDoc = jest.fn().mockResolvedValue(undefined);

const mockBatchSet = jest.fn();
const mockBatchUpdate = jest.fn();
const mockBatchCommit = jest.fn().mockResolvedValue(undefined);

const mockTransactionGet = jest.fn();
const mockTransactionUpdate = jest.fn();

jest.mock('firebase/firestore', () => ({
  doc: jest.fn((_db: unknown, ...path: string[]) => ({
    path: path.join('/'),
    id: path[path.length - 1] || 'couple-new',
  })),
  collection: jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') })),
  setDoc: (...args: unknown[]) => mockSetDoc(...args),
  getDoc: (...args: unknown[]) => mockGetDoc(...args),
  updateDoc: (...args: unknown[]) => mockUpdateDoc(...args),
  serverTimestamp: jest.fn().mockReturnValue({ _type: 'serverTimestamp' }),
  orderBy: jest.fn(),
  query: jest.fn(),
  writeBatch: jest.fn(() => ({
    set: mockBatchSet,
    update: mockBatchUpdate,
    commit: mockBatchCommit,
  })),
  runTransaction: jest.fn(
    (
      _db: unknown,
      fn: (transaction: {
        get: typeof mockTransactionGet;
        update: typeof mockTransactionUpdate;
      }) => Promise<unknown>,
    ) => fn({ get: mockTransactionGet, update: mockTransactionUpdate }),
  ),
}));

jest.mock('@/src/services/firebase', () => ({
  db: { _type: 'mockDb' },
}));

jest.mock('@/src/utils/inviteCode', () => ({
  generateInviteCode: () => 'TESTCODE1234',
}));

// eslint-disable-next-line import/first -- must import after jest.mock
import * as coupleService from '@/src/services/coupleService';

describe('coupleService', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('createCouple', () => {
    it('creates couple doc, invite code doc, updates user, and seeds categories', async () => {
      const mockT = (key: string) => key;
      const result = await coupleService.createCouple('user-1', mockT);
      expect(result.inviteCode).toBe('TESTCODE1234');
      expect(result.coupleId).toBe('couple-new');
      // writeBatch: set couple doc + invite code doc + user (set+merge) + rateLimits bucket + 6 default categories = 10
      expect(mockBatchSet).toHaveBeenCalledTimes(10);
      // 2 batch commits: 1 for couple creation, 1 for category seeding
      expect(mockBatchCommit).toHaveBeenCalledTimes(2);
    });
  });

  describe('joinCouple', () => {
    it('throws INVALID_CODE when invite code does not exist', async () => {
      mockTransactionGet.mockResolvedValue({ exists: () => false });
      await expect(coupleService.joinCouple('user-2', 'BAD_CODE')).rejects.toThrow('INVALID_CODE');
    });

    it('throws ALREADY_PAIRED when couple is active', async () => {
      mockTransactionGet
        .mockResolvedValueOnce({ exists: () => true, data: () => ({ coupleId: 'c1' }) })
        .mockResolvedValueOnce({
          exists: () => true,
          data: () => ({ status: 'active', user1Id: 'user-1' }),
        });
      await expect(coupleService.joinCouple('user-2', 'CODE1234')).rejects.toThrow(
        'ALREADY_PAIRED',
      );
    });

    it('throws SELF_PAIR when user tries to join own couple', async () => {
      mockTransactionGet
        .mockResolvedValueOnce({ exists: () => true, data: () => ({ coupleId: 'c1' }) })
        .mockResolvedValueOnce({
          exists: () => true,
          data: () => ({ status: 'pending', user1Id: 'user-1' }),
        });
      await expect(coupleService.joinCouple('user-1', 'CODE1234')).rejects.toThrow('SELF_PAIR');
    });

    it('successfully joins a valid couple', async () => {
      mockTransactionGet
        .mockResolvedValueOnce({ exists: () => true, data: () => ({ coupleId: 'c1' }) })
        .mockResolvedValueOnce({
          exists: () => true,
          data: () => ({ status: 'pending', user1Id: 'user-1' }),
        });

      // Mock getDoc for post-transaction key derivation
      mockGetDoc.mockResolvedValueOnce({
        exists: () => true,
        data: () => ({ coupleSalt: 'dGVzdHNhbHQ=', kdfVersion: 2 }),
      });

      const coupleId = await coupleService.joinCouple('user-2', 'CODE1234');
      expect(coupleId).toBe('c1');
      expect(mockTransactionUpdate).toHaveBeenCalledTimes(2); // couple + user
    });
  });

  describe('loadCouple', () => {
    it('returns null when couple does not exist', async () => {
      mockGetDoc.mockResolvedValue({ exists: () => false });
      const result = await coupleService.loadCouple('bad-id');
      expect(result).toBeNull();
    });

    it('returns couple data when exists', async () => {
      mockGetDoc.mockResolvedValue({
        exists: () => true,
        id: 'couple-1',
        data: () => ({
          user1Id: 'u1',
          user2Id: 'u2',
          inviteCode: 'CODE',
          status: 'active',
          createdAt: { toDate: () => new Date('2025-01-01') },
        }),
      });
      const couple = await coupleService.loadCouple('couple-1');
      expect(couple).not.toBeNull();
      expect(couple!.id).toBe('couple-1');
      expect(couple!.status).toBe('active');
      expect(couple!.user1Id).toBe('u1');
    });
  });

  describe('loadPartner', () => {
    it('returns null when couple does not exist', async () => {
      mockGetDoc.mockResolvedValue({ exists: () => false });
      const result = await coupleService.loadPartner('bad-id', 'user-1');
      expect(result).toBeNull();
    });

    it('returns null when no partner (user2Id is missing)', async () => {
      mockGetDoc.mockResolvedValue({
        exists: () => true,
        data: () => ({ user1Id: 'user-1' }),
      });
      const result = await coupleService.loadPartner('c1', 'user-1');
      expect(result).toBeNull();
    });

    it('returns partner data when found', async () => {
      mockGetDoc
        .mockResolvedValueOnce({
          exists: () => true,
          data: () => ({ user1Id: 'user-1', user2Id: 'user-2' }),
        })
        .mockResolvedValueOnce({
          exists: () => true,
          id: 'user-2',
          data: () => ({
            email: 'partner@test.com',
            displayName: 'Partner',
            timezone: 'America/New_York',
            createdAt: { toDate: () => new Date('2025-01-01') },
          }),
        });
      const partner = await coupleService.loadPartner('c1', 'user-1');
      expect(partner).not.toBeNull();
      expect(partner!.id).toBe('user-2');
      expect(partner!.displayName).toBe('Partner');
    });
  });
});
