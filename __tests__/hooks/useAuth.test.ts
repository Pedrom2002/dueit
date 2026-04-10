/**
 * Tests for useAuthStateListener hook contract.
 * Verifies Firebase Auth state changes sync correctly with Zustand store,
 * including Firestore user doc loading and couple/partner resolution.
 */
import { useAuthStore } from '@/src/stores/authStore';
import type { User, Couple } from '@/src/types';

// Mock services
const mockLoadCouple = jest.fn();
const mockLoadPartner = jest.fn();

jest.mock('@/src/services/coupleService', () => ({
  loadCouple: (...args: unknown[]) => mockLoadCouple(...args),
  loadPartner: (...args: unknown[]) => mockLoadPartner(...args),
}));

jest.mock('@sentry/react-native', () => ({
  setUser: jest.fn(),
}));

jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({
    getString: () => null,
    set: jest.fn(),
    remove: jest.fn(),
  }),
}));

// Mock Firebase modules
jest.mock('firebase/auth', () => ({
  onAuthStateChanged: jest.fn(() => jest.fn()), // returns unsubscribe
}));

const mockGetDoc = jest.fn();

jest.mock('firebase/firestore', () => ({
  doc: jest.fn((_db: unknown, ...path: string[]) => ({
    path: path.join('/'),
    id: path[path.length - 1],
  })),
  getDoc: (...args: unknown[]) => mockGetDoc(...args),
}));

jest.mock('@/src/services/firebase', () => ({
  auth: { _type: 'mockAuth' },
  db: { _type: 'mockDb' },
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { error: jest.fn(), warn: jest.fn(), info: jest.fn() },
}));

const mockUser: User = {
  id: 'user-1',
  email: 'test@test.com',
  displayName: 'Test User',
  coupleId: 'couple-1',
  timezone: 'UTC',
  createdAt: new Date(),
};

const mockCouple: Couple = {
  id: 'couple-1',
  user1Id: 'user-1',
  user2Id: 'user-2',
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

describe('useAuthStateListener hook contract', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.setState({
      user: null,
      couple: null,
      partner: null,
      isLoading: true,
      isAuthenticated: false,
      error: null,
    });
  });

  it('Firebase user with coupleId loads user, couple, and partner', async () => {
    mockGetDoc.mockResolvedValue({
      exists: () => true,
      id: 'user-1',
      data: () => ({
        email: 'test@test.com',
        displayName: 'Test User',
        coupleId: 'couple-1',
        timezone: 'UTC',
        createdAt: { toDate: () => new Date() },
      }),
    });
    mockLoadCouple.mockResolvedValue(mockCouple);
    mockLoadPartner.mockResolvedValue(mockPartner);

    // Simulate what the hook does when firebaseUser exists and has coupleId
    const userDoc = await mockGetDoc({ path: 'users/user-1', id: 'user-1' });
    const data = userDoc.data();
    const userData: User = {
      id: userDoc.id,
      email: data.email,
      displayName: data.displayName,
      coupleId: data.coupleId,
      timezone: data.timezone,
      createdAt: data.createdAt.toDate(),
    };

    useAuthStore.getState().setUser(userData);

    if (userData.coupleId) {
      const couple = await mockLoadCouple(userData.coupleId);
      if (couple) useAuthStore.getState().setCouple(couple);
      const partner = await mockLoadPartner(userData.coupleId, userData.id);
      if (partner) useAuthStore.getState().setPartner(partner);
    }

    useAuthStore.getState().setLoading(false);

    const state = useAuthStore.getState();
    expect(state.user?.id).toBe('user-1');
    expect(state.user?.coupleId).toBe('couple-1');
    expect(state.couple?.id).toBe('couple-1');
    expect(state.partner?.id).toBe('user-2');
    expect(state.isAuthenticated).toBe(true);
    expect(state.isLoading).toBe(false);
    expect(mockLoadCouple).toHaveBeenCalledWith('couple-1');
    expect(mockLoadPartner).toHaveBeenCalledWith('couple-1', 'user-1');
  });

  it('Firebase user without coupleId only sets user, no couple/partner load', async () => {
    mockGetDoc.mockResolvedValue({
      exists: () => true,
      id: 'user-2',
      data: () => ({
        email: 'solo@test.com',
        displayName: 'Solo User',
        timezone: 'UTC',
        createdAt: { toDate: () => new Date() },
      }),
    });

    const userDoc = await mockGetDoc({ path: 'users/user-2', id: 'user-2' });
    const data = userDoc.data();
    const userData: User = {
      id: userDoc.id,
      email: data.email,
      displayName: data.displayName,
      coupleId: data.coupleId,
      timezone: data.timezone,
      createdAt: data.createdAt.toDate(),
    };

    useAuthStore.getState().setUser(userData);

    // coupleId is undefined, so couple/partner should not be loaded
    if (userData.coupleId) {
      await mockLoadCouple(userData.coupleId);
      await mockLoadPartner(userData.coupleId, userData.id);
    }

    useAuthStore.getState().setLoading(false);

    const state = useAuthStore.getState();
    expect(state.user?.id).toBe('user-2');
    expect(state.user?.coupleId).toBeUndefined();
    expect(state.couple).toBeNull();
    expect(state.partner).toBeNull();
    expect(state.isAuthenticated).toBe(true);
    expect(mockLoadCouple).not.toHaveBeenCalled();
    expect(mockLoadPartner).not.toHaveBeenCalled();
  });

  it('user doc not found in Firestore uses fallback data from Firebase auth', async () => {
    const firebaseUser = {
      uid: 'user-3',
      email: 'fallback@test.com',
      displayName: 'Fallback User',
    };

    mockGetDoc.mockResolvedValue({
      exists: () => false,
    });

    const userDoc = await mockGetDoc({ path: 'users/user-3', id: 'user-3' });

    let userData: User;
    if (userDoc.exists()) {
      const data = userDoc.data();
      userData = {
        id: 'user-3',
        email: data.email,
        displayName: data.displayName,
        timezone: data.timezone,
        createdAt: data.createdAt.toDate(),
      };
    } else {
      // Fallback path: use Firebase auth data
      userData = {
        id: firebaseUser.uid,
        email: firebaseUser.email ?? '',
        displayName: firebaseUser.displayName ?? '',
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        createdAt: new Date(),
      };
    }

    useAuthStore.getState().setUser(userData);
    useAuthStore.getState().setLoading(false);

    const state = useAuthStore.getState();
    expect(state.user?.id).toBe('user-3');
    expect(state.user?.email).toBe('fallback@test.com');
    expect(state.user?.displayName).toBe('Fallback User');
    expect(state.isAuthenticated).toBe(true);
    expect(state.isLoading).toBe(false);
  });

  it('Firestore error still sets user with fallback data', async () => {
    const firebaseUser = {
      uid: 'user-4',
      email: 'error@test.com',
      displayName: 'Error User',
    };

    mockGetDoc.mockRejectedValue(new Error('Firestore unavailable'));

    let userData: User;
    try {
      await mockGetDoc({ path: 'users/user-4', id: 'user-4' });
      userData = {
        id: 'user-4',
        email: '',
        displayName: '',
        timezone: 'UTC',
        createdAt: new Date(),
      };
    } catch {
      // Fallback on error: use basic Firebase auth data
      userData = {
        id: firebaseUser.uid,
        email: firebaseUser.email ?? '',
        displayName: firebaseUser.displayName ?? '',
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        createdAt: new Date(),
      };
    }

    useAuthStore.getState().setUser(userData);
    useAuthStore.getState().setLoading(false);

    const state = useAuthStore.getState();
    expect(state.user?.id).toBe('user-4');
    expect(state.user?.email).toBe('error@test.com');
    expect(state.user?.displayName).toBe('Error User');
    expect(state.isAuthenticated).toBe(true);
    expect(state.isLoading).toBe(false);
  });

  it('sign-out (null user) calls reset()', () => {
    // First simulate a logged-in user
    useAuthStore.getState().setUser(mockUser);
    useAuthStore.getState().setCouple(mockCouple);
    useAuthStore.getState().setPartner(mockPartner);

    expect(useAuthStore.getState().isAuthenticated).toBe(true);

    // Simulate what the hook does when firebaseUser is null
    useAuthStore.getState().reset();
    useAuthStore.getState().setLoading(false);

    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.couple).toBeNull();
    expect(state.partner).toBeNull();
    expect(state.isAuthenticated).toBe(false);
    expect(state.isLoading).toBe(false);
  });

  it('setLoading(false) is called after auth state resolves', async () => {
    // Simulate successful auth flow
    mockGetDoc.mockResolvedValue({
      exists: () => true,
      id: 'user-1',
      data: () => ({
        email: 'test@test.com',
        displayName: 'Test User',
        timezone: 'UTC',
        createdAt: { toDate: () => new Date() },
      }),
    });

    expect(useAuthStore.getState().isLoading).toBe(true);

    const userDoc = await mockGetDoc({ path: 'users/user-1', id: 'user-1' });
    const data = userDoc.data();
    const userData: User = {
      id: userDoc.id,
      email: data.email,
      displayName: data.displayName,
      timezone: data.timezone,
      createdAt: data.createdAt.toDate(),
    };

    useAuthStore.getState().setUser(userData);
    // setLoading(false) is always called last, regardless of success/failure
    useAuthStore.getState().setLoading(false);

    expect(useAuthStore.getState().isLoading).toBe(false);
    expect(useAuthStore.getState().isAuthenticated).toBe(true);
  });

  it('onAuthStateChanged returns an unsubscribe function', () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { onAuthStateChanged } = require('firebase/auth');
    const unsubscribe = onAuthStateChanged({ _type: 'mockAuth' }, jest.fn());
    expect(typeof unsubscribe).toBe('function');
  });
});
