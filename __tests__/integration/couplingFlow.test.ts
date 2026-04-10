/**
 * Integration test for the coupling (pairing) flow.
 * Tests: create couple → generate invite code → partner joins → load partner.
 */
import { useAuthStore } from '@/src/stores/authStore';
import { useToastStore } from '@/src/stores/toastStore';
import { generateInviteCode, formatInviteCode } from '@/src/utils/inviteCode';
import { inviteCodeSchema } from '@/src/validation/schemas';
import type { User, Couple } from '@/src/types';

const mockSetDoc = jest.fn().mockResolvedValue(undefined);
const mockGetDoc = jest.fn();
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
      fn: (t: {
        get: typeof mockTransactionGet;
        update: typeof mockTransactionUpdate;
      }) => Promise<unknown>,
    ) => fn({ get: mockTransactionGet, update: mockTransactionUpdate }),
  ),
}));

jest.mock('@/src/services/firebase', () => ({
  db: { _type: 'mockDb' },
}));

jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({
    getString: () => null,
    set: jest.fn(),
    remove: jest.fn(),
  }),
}));

const user1: User = {
  id: 'user-1',
  email: 'alice@test.com',
  displayName: 'Alice',
  timezone: 'UTC',
  createdAt: new Date(),
};

const user2: User = {
  id: 'user-2',
  email: 'bob@test.com',
  displayName: 'Bob',
  timezone: 'UTC',
  createdAt: new Date(),
};

describe('Coupling Flow Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.setState({
      user: user1,
      couple: null,
      partner: null,
      isAuthenticated: true,
      isLoading: false,
    });
    useToastStore.setState({ message: null, type: 'error' });
  });

  describe('Phase 1: Invite Code Generation', () => {
    it('generates a valid 12-character invite code', () => {
      const code = generateInviteCode();
      expect(code).toHaveLength(12);
      expect(code).toMatch(/^[A-Z0-9]{12}$/);
    });

    it('validates invite code with Zod schema', () => {
      const code = generateInviteCode();
      const result = inviteCodeSchema.safeParse(code);
      expect(result.success).toBe(true);
    });

    it('rejects invalid invite codes', () => {
      expect(inviteCodeSchema.safeParse('short').success).toBe(false);
      expect(inviteCodeSchema.safeParse('lowercase1234').success).toBe(false);
      expect(inviteCodeSchema.safeParse('TOOLONGCODE123').success).toBe(false);
    });

    it('formats invite code with dash separator', () => {
      const formatted = formatInviteCode('ABCD1234EFGH');
      expect(formatted).toBe('ABCD-1234-EFGH');
    });
  });

  describe('Phase 2: Couple Creation', () => {
    it('creates couple and links user', async () => {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const coupleService = require('@/src/services/coupleService');
      const mockT = (key: string) => key;
      const result = await coupleService.createCouple('user-1', mockT);

      expect(result.coupleId).toBe('couple-new');
      expect(result.inviteCode).toMatch(/^[A-Z0-9]{12}$/);
      // Batch: couple + invite code + user (set+merge) + rateLimits bucket + 6 categories = 10 sets
      expect(mockBatchSet).toHaveBeenCalledTimes(10);
      // 2 commits: couple creation + category seeding
      expect(mockBatchCommit).toHaveBeenCalledTimes(2);
    });
  });

  describe('Phase 3: Partner Joining', () => {
    it('validates code exists and couple is pending', async () => {
      mockTransactionGet
        .mockResolvedValueOnce({ exists: () => true, data: () => ({ coupleId: 'couple-1' }) })
        .mockResolvedValueOnce({
          exists: () => true,
          data: () => ({ status: 'pending', user1Id: 'user-1' }),
        });

      // Mock getDoc for post-transaction key derivation
      mockGetDoc.mockResolvedValueOnce({
        exists: () => true,
        data: () => ({ coupleSalt: 'dGVzdHNhbHQ=', kdfVersion: 2 }),
      });

      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const coupleService = require('@/src/services/coupleService');
      const coupleId = await coupleService.joinCouple('user-2', 'TESTCODE1234');
      expect(coupleId).toBe('couple-1');
      expect(mockTransactionUpdate).toHaveBeenCalledTimes(2);
    });

    it('rejects expired/invalid codes', async () => {
      mockTransactionGet.mockResolvedValueOnce({ exists: () => false });

      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const coupleService = require('@/src/services/coupleService');
      await expect(coupleService.joinCouple('user-2', 'BADCODE12345')).rejects.toThrow(
        'INVALID_CODE',
      );
    });

    it('prevents self-pairing', async () => {
      mockTransactionGet
        .mockResolvedValueOnce({ exists: () => true, data: () => ({ coupleId: 'c1' }) })
        .mockResolvedValueOnce({
          exists: () => true,
          data: () => ({ status: 'pending', user1Id: 'user-1' }),
        });

      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const coupleService = require('@/src/services/coupleService');
      await expect(coupleService.joinCouple('user-1', 'CODE12345678')).rejects.toThrow('SELF_PAIR');
    });
  });

  describe('Phase 4: Auth Store State Transitions', () => {
    it('starts with no couple', () => {
      const { couple, partner } = useAuthStore.getState();
      expect(couple).toBeNull();
      expect(partner).toBeNull();
    });

    it('updates state after couple creation', () => {
      const newCouple: Couple = {
        id: 'couple-1',
        user1Id: 'user-1',
        inviteCode: 'TESTCODE1234',
        status: 'pending',
        createdAt: new Date(),
      };
      useAuthStore.getState().setCouple(newCouple);
      expect(useAuthStore.getState().couple?.id).toBe('couple-1');
      expect(useAuthStore.getState().couple?.status).toBe('pending');
    });

    it('updates state after partner joins', () => {
      useAuthStore.getState().setPartner(user2);
      expect(useAuthStore.getState().partner?.displayName).toBe('Bob');
    });

    it('full flow: create → set couple → set partner', () => {
      const couple: Couple = {
        id: 'couple-1',
        user1Id: 'user-1',
        user2Id: 'user-2',
        inviteCode: 'TESTCODE1234',
        status: 'active',
        createdAt: new Date(),
      };

      useAuthStore.getState().setCouple(couple);
      useAuthStore.getState().setPartner(user2);

      const state = useAuthStore.getState();
      expect(state.couple?.status).toBe('active');
      expect(state.partner?.id).toBe('user-2');
      expect(state.isAuthenticated).toBe(true);
    });
  });
});
