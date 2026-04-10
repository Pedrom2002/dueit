/**
 * Integration tests for useAuthStateListener hook using renderHook.
 *
 * Tests the actual hook rendering with Firebase Auth onAuthStateChanged,
 * Firestore user doc loading, and Zustand store synchronization.
 */
import { renderHook, waitFor } from '@testing-library/react-native';
import { useAuthStore } from '@/src/stores/authStore';
import type { User, Couple } from '@/src/types';

// Import after mocks
import { useAuthStateListener } from '@/src/hooks/useAuth';

// ── Mock setup ──

let authStateCallback: ((user: unknown) => void) | null = null;
let mockAuthUnsubscribe: jest.Mock;

jest.mock('firebase/auth', () => {
  mockAuthUnsubscribe = jest.fn();
  return {
    onAuthStateChanged: jest.fn((_auth: unknown, callback: (user: unknown) => void) => {
      authStateCallback = callback;
      return mockAuthUnsubscribe;
    }),
  };
});

const mockGetDoc = jest.fn();
const mockSetDoc = jest.fn().mockResolvedValue(undefined);

jest.mock('firebase/firestore', () => ({
  doc: jest.fn((_db: unknown, ...path: string[]) => ({
    path: path.join('/'),
    id: path[path.length - 1],
  })),
  getDoc: (...args: unknown[]) => mockGetDoc(...args),
  setDoc: (...args: unknown[]) => mockSetDoc(...args),
  serverTimestamp: () => ({ _type: 'serverTimestamp' }),
}));

jest.mock('@/src/services/firebase', () => ({
  auth: { _type: 'mockAuth' },
  db: { _type: 'mockDb' },
}));

const mockLoadCouple = jest.fn();
const mockLoadPartner = jest.fn();

jest.mock('@/src/services/coupleService', () => ({
  loadCouple: (...args: unknown[]) => mockLoadCouple(...args),
  loadPartner: (...args: unknown[]) => mockLoadPartner(...args),
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { error: jest.fn(), warn: jest.fn(), info: jest.fn() },
}));

jest.mock('@/src/utils/sentry', () => ({
  sentry: { setUser: jest.fn() },
}));

// ── Fixtures ──

const mockCouple: Couple = {
  id: 'couple-1',
  user1Id: 'user-1',
  user2Id: 'user-2',
  inviteCode: 'ABCD1234EFGH',
  status: 'active',
  createdAt: new Date('2025-01-01'),
};

const mockPartner: User = {
  id: 'user-2',
  email: 'partner@test.com',
  displayName: 'Partner',
  timezone: 'UTC',
  createdAt: new Date('2025-01-01'),
};

// ── Tests ──

describe('useAuthStateListener — renderHook integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
    authStateCallback = null;
    useAuthStore.setState({
      user: null,
      couple: null,
      partner: null,
      isLoading: true,
      isAuthenticated: false,
      error: null,
    });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('registers onAuthStateChanged listener on mount', () => {
    const { onAuthStateChanged } = require('firebase/auth');

    renderHook(() => useAuthStateListener());

    expect(onAuthStateChanged).toHaveBeenCalledTimes(1);
    expect(onAuthStateChanged).toHaveBeenCalledWith(
      expect.objectContaining({ _type: 'mockAuth' }),
      expect.any(Function),
    );
  });

  it('unsubscribes and clears timeout on unmount', () => {
    const { unmount } = renderHook(() => useAuthStateListener());

    unmount();

    expect(mockAuthUnsubscribe).toHaveBeenCalledTimes(1);
  });

  it('sets user in store when Firebase user with existing Firestore doc is returned', async () => {
    mockGetDoc.mockResolvedValue({
      exists: () => true,
      id: 'user-1',
      data: () => ({
        email: 'test@test.com',
        displayName: 'Test User',
        coupleId: undefined,
        timezone: 'America/Sao_Paulo',
        createdAt: { toDate: () => new Date('2025-01-01') },
      }),
    });

    renderHook(() => useAuthStateListener());

    // Simulate Firebase auth firing with a logged-in user
    await authStateCallback!({
      uid: 'user-1',
      email: 'test@test.com',
      displayName: 'Test User',
    });

    await waitFor(() => {
      const state = useAuthStore.getState();
      expect(state.user?.id).toBe('user-1');
      expect(state.user?.email).toBe('test@test.com');
      expect(state.user?.displayName).toBe('Test User');
      expect(state.isAuthenticated).toBe(true);
      expect(state.isLoading).toBe(false);
    });
  });

  it('loads couple and partner when user has coupleId', async () => {
    mockGetDoc.mockResolvedValue({
      exists: () => true,
      id: 'user-1',
      data: () => ({
        email: 'test@test.com',
        displayName: 'Test User',
        coupleId: 'couple-1',
        timezone: 'UTC',
        createdAt: { toDate: () => new Date('2025-01-01') },
      }),
    });
    mockLoadCouple.mockResolvedValue(mockCouple);
    mockLoadPartner.mockResolvedValue(mockPartner);

    renderHook(() => useAuthStateListener());

    await authStateCallback!({
      uid: 'user-1',
      email: 'test@test.com',
      displayName: 'Test User',
    });

    await waitFor(() => {
      const state = useAuthStore.getState();
      expect(state.couple?.id).toBe('couple-1');
      expect(state.partner?.id).toBe('user-2');
      expect(state.isLoading).toBe(false);
    });

    expect(mockLoadCouple).toHaveBeenCalledWith('couple-1');
    expect(mockLoadPartner).toHaveBeenCalledWith('couple-1', 'user-1');
  });

  it('does not load couple/partner when user has no coupleId', async () => {
    mockGetDoc.mockResolvedValue({
      exists: () => true,
      id: 'user-solo',
      data: () => ({
        email: 'solo@test.com',
        displayName: 'Solo User',
        timezone: 'UTC',
        createdAt: { toDate: () => new Date('2025-01-01') },
      }),
    });

    renderHook(() => useAuthStateListener());

    await authStateCallback!({
      uid: 'user-solo',
      email: 'solo@test.com',
      displayName: 'Solo User',
    });

    await waitFor(() => {
      expect(useAuthStore.getState().isLoading).toBe(false);
    });

    expect(mockLoadCouple).not.toHaveBeenCalled();
    expect(mockLoadPartner).not.toHaveBeenCalled();
    expect(useAuthStore.getState().couple).toBeNull();
  });

  it('creates user doc when Firestore doc does not exist', async () => {
    mockGetDoc.mockResolvedValue({
      exists: () => false,
    });

    renderHook(() => useAuthStateListener());

    await authStateCallback!({
      uid: 'new-user',
      email: 'new@test.com',
      displayName: 'New User',
    });

    await waitFor(() => {
      expect(useAuthStore.getState().isLoading).toBe(false);
    });

    expect(mockSetDoc).toHaveBeenCalledTimes(1);
    expect(mockSetDoc).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'new-user' }),
      expect.objectContaining({
        email: 'new@test.com',
        displayName: 'New User',
      }),
    );

    const state = useAuthStore.getState();
    expect(state.user?.id).toBe('new-user');
    expect(state.isAuthenticated).toBe(true);
  });

  it('resets store when Firebase user is null (sign out)', async () => {
    // First set up an authenticated state
    useAuthStore.setState({
      user: {
        id: 'user-1',
        email: 'a@b.com',
        displayName: 'X',
        timezone: 'UTC',
        createdAt: new Date(),
      },
      couple: mockCouple,
      partner: mockPartner,
      isAuthenticated: true,
      isLoading: false,
    });

    renderHook(() => useAuthStateListener());

    // Simulate sign out
    await authStateCallback!(null);

    await waitFor(() => {
      const state = useAuthStore.getState();
      expect(state.user).toBeNull();
      expect(state.couple).toBeNull();
      expect(state.partner).toBeNull();
      expect(state.isAuthenticated).toBe(false);
      expect(state.isLoading).toBe(false);
    });
  });

  it('falls back to Firebase Auth data when Firestore getDoc throws', async () => {
    mockGetDoc.mockRejectedValue(new Error('Firestore unavailable'));

    renderHook(() => useAuthStateListener());

    await authStateCallback!({
      uid: 'user-error',
      email: 'error@test.com',
      displayName: 'Error User',
    });

    await waitFor(() => {
      const state = useAuthStore.getState();
      expect(state.user?.id).toBe('user-error');
      expect(state.user?.email).toBe('error@test.com');
      expect(state.isAuthenticated).toBe(true);
      expect(state.isLoading).toBe(false);
    });
  });

  it('sets isLoading false via timeout if onAuthStateChanged never fires', async () => {
    // Don't call authStateCallback — simulate it never firing
    renderHook(() => useAuthStateListener());

    // Before timeout, still loading
    expect(useAuthStore.getState().isLoading).toBe(true);

    // Advance past the 10s timeout
    jest.advanceTimersByTime(10_000);

    expect(useAuthStore.getState().isLoading).toBe(false);
  });

  it('couple load failure does not break authenticated state', async () => {
    mockGetDoc.mockResolvedValue({
      exists: () => true,
      id: 'user-1',
      data: () => ({
        email: 'test@test.com',
        displayName: 'Test User',
        coupleId: 'couple-1',
        timezone: 'UTC',
        createdAt: { toDate: () => new Date('2025-01-01') },
      }),
    });
    mockLoadCouple.mockRejectedValue(new Error('Couple load failed'));
    mockLoadPartner.mockRejectedValue(new Error('Partner load failed'));

    renderHook(() => useAuthStateListener());

    await authStateCallback!({
      uid: 'user-1',
      email: 'test@test.com',
      displayName: 'Test User',
    });

    await waitFor(() => {
      const state = useAuthStore.getState();
      expect(state.user?.id).toBe('user-1');
      expect(state.user?.coupleId).toBe('couple-1');
      expect(state.isAuthenticated).toBe(true);
      expect(state.isLoading).toBe(false);
      // Couple/partner should remain null since load failed, but user is still set
      expect(state.couple).toBeNull();
    });
  });
});
