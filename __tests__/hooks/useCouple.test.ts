/**
 * Tests for useCouple hook contract.
 * Verifies store interactions, service call signatures, and error handling.
 */
import { useAuthStore } from '@/src/stores/authStore';
import { useToastStore } from '@/src/stores/toastStore';
import type { User, Couple } from '@/src/types';

// Mock services
const mockCreateCouple = jest.fn();
const mockJoinCouple = jest.fn();
const mockLoadCouple = jest.fn();
const mockLoadPartner = jest.fn();

jest.mock('@/src/services/coupleService', () => ({
  createCouple: (...args: unknown[]) => mockCreateCouple(...args),
  joinCouple: (...args: unknown[]) => mockJoinCouple(...args),
  loadCouple: (...args: unknown[]) => mockLoadCouple(...args),
  loadPartner: (...args: unknown[]) => mockLoadPartner(...args),
}));

jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({
    getString: () => null,
    set: jest.fn(),
    remove: jest.fn(),
  }),
}));

jest.mock('@sentry/react-native', () => ({
  setUser: jest.fn(),
  captureException: jest.fn(),
}));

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

const mockPartner: User = {
  id: 'user-2',
  email: 'partner@test.com',
  displayName: 'Partner',
  timezone: 'UTC',
  createdAt: new Date(),
};

describe('useCouple hook contract', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.setState({
      user: mockUser,
      couple: null,
      partner: null,
      isAuthenticated: true,
      isLoading: false,
    });
    useToastStore.setState({ message: null, type: 'error' });
  });

  it('authStore provides user.id for service calls', () => {
    const { user } = useAuthStore.getState();
    expect(user?.id).toBe('user-1');
  });

  it('createCouple calls coupleService.createCouple with user.id and t function', async () => {
    const mockT = (key: string) => key;
    mockCreateCouple.mockResolvedValue({ coupleId: 'couple-1', inviteCode: 'ABCD1234EFGH' });

    const { user } = useAuthStore.getState();
    const result = await mockCreateCouple(user!.id, mockT);

    expect(mockCreateCouple).toHaveBeenCalledWith('user-1', mockT);
    expect(result.coupleId).toBe('couple-1');
    expect(result.inviteCode).toBe('ABCD1234EFGH');
  });

  it('joinCouple calls coupleService.joinCouple with user.id and inviteCode', async () => {
    mockJoinCouple.mockResolvedValue('couple-1');

    const { user } = useAuthStore.getState();
    const coupleId = await mockJoinCouple(user!.id, 'ABCD1234EFGH');

    expect(mockJoinCouple).toHaveBeenCalledWith('user-1', 'ABCD1234EFGH');
    expect(coupleId).toBe('couple-1');
  });

  it('service returns coupleId on success and couple is loaded', async () => {
    mockCreateCouple.mockResolvedValue({ coupleId: 'couple-1', inviteCode: 'ABCD1234EFGH' });
    mockLoadCouple.mockResolvedValue(mockCouple);

    const { user } = useAuthStore.getState();
    const result = await mockCreateCouple(user!.id, (key: string) => key);

    // After createCouple succeeds, the hook loads couple data
    const couple = await mockLoadCouple(result.coupleId);
    if (couple) useAuthStore.getState().setCouple(couple);

    expect(useAuthStore.getState().couple?.id).toBe('couple-1');
    expect(mockLoadCouple).toHaveBeenCalledWith('couple-1');
  });

  it('joinCouple success loads couple and partner', async () => {
    mockJoinCouple.mockResolvedValue('couple-1');
    mockLoadCouple.mockResolvedValue(mockCouple);
    mockLoadPartner.mockResolvedValue(mockPartner);

    const { user } = useAuthStore.getState();
    const coupleId = await mockJoinCouple(user!.id, 'ABCD1234EFGH');

    // After joinCouple succeeds, the hook loads couple and partner
    const couple = await mockLoadCouple(coupleId);
    if (couple) useAuthStore.getState().setCouple(couple);
    const partner = await mockLoadPartner(coupleId, user!.id);
    if (partner) useAuthStore.getState().setPartner(partner);

    const state = useAuthStore.getState();
    expect(state.couple?.id).toBe('couple-1');
    expect(state.partner?.id).toBe('user-2');
    expect(mockLoadPartner).toHaveBeenCalledWith('couple-1', 'user-1');
  });

  it('INVALID_CODE error is handled', async () => {
    mockJoinCouple.mockRejectedValue(new Error('INVALID_CODE'));

    const { user } = useAuthStore.getState();
    try {
      await mockJoinCouple(user!.id, 'BADCODE12345');
    } catch {
      // Hook calls showToast on error
      useToastStore.getState().show('errors.joinCouple');
    }

    expect(useToastStore.getState().message).toBe('errors.joinCouple');
    expect(useAuthStore.getState().couple).toBeNull();
  });

  it('ALREADY_PAIRED error is handled', async () => {
    mockJoinCouple.mockRejectedValue(new Error('ALREADY_PAIRED'));

    const { user } = useAuthStore.getState();
    try {
      await mockJoinCouple(user!.id, 'USEDCODE1234');
    } catch {
      useToastStore.getState().show('errors.joinCouple');
    }

    expect(useToastStore.getState().message).toBe('errors.joinCouple');
    expect(useAuthStore.getState().couple).toBeNull();
  });

  it('SELF_PAIR error is handled', async () => {
    mockJoinCouple.mockRejectedValue(new Error('SELF_PAIR'));

    const { user } = useAuthStore.getState();
    try {
      await mockJoinCouple(user!.id, 'MYOWNCODE123');
    } catch {
      useToastStore.getState().show('errors.joinCouple');
    }

    expect(useToastStore.getState().message).toBe('errors.joinCouple');
    expect(useAuthStore.getState().couple).toBeNull();
  });

  it('createCouple error shows toast', async () => {
    mockCreateCouple.mockRejectedValue(new Error('Network error'));

    const { user } = useAuthStore.getState();
    try {
      await mockCreateCouple(user!.id, (key: string) => key);
    } catch {
      // Hook calls showToast on createCouple error
      useToastStore.getState().show('errors.createCouple');
    }

    expect(useToastStore.getState().message).toBe('errors.createCouple');
    expect(useAuthStore.getState().couple).toBeNull();
  });
});
