/**
 * Tests for authStore - Zustand store managing authentication state.
 */
import { useAuthStore } from '@/src/stores/authStore';
import type { User, Couple } from '@/src/types';

jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({
    getString: () => null,
    set: jest.fn(),
    remove: jest.fn(),
  }),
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

describe('authStore', () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: null,
      couple: null,
      partner: null,
      isLoading: true,
      isAuthenticated: false,
      error: null,
    });
  });

  it('starts with loading state', () => {
    const state = useAuthStore.getState();
    expect(state.isLoading).toBe(true);
    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
  });

  it('setUser sets user and marks authenticated', () => {
    useAuthStore.getState().setUser(mockUser);
    const state = useAuthStore.getState();
    expect(state.user).toBe(mockUser);
    expect(state.isAuthenticated).toBe(true);
    expect(state.error).toBeNull();
  });

  it('setUser with null marks unauthenticated', () => {
    useAuthStore.getState().setUser(mockUser);
    useAuthStore.getState().setUser(null);
    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.isAuthenticated).toBe(false);
  });

  it('setUser clears error', () => {
    useAuthStore.getState().setError('some error');
    useAuthStore.getState().setUser(mockUser);
    expect(useAuthStore.getState().error).toBeNull();
  });

  it('setCouple stores couple data', () => {
    useAuthStore.getState().setCouple(mockCouple);
    expect(useAuthStore.getState().couple).toBe(mockCouple);
  });

  it('setPartner stores partner data', () => {
    useAuthStore.getState().setPartner(mockPartner);
    expect(useAuthStore.getState().partner).toBe(mockPartner);
  });

  it('setLoading updates loading state', () => {
    useAuthStore.getState().setLoading(false);
    expect(useAuthStore.getState().isLoading).toBe(false);
  });

  it('setError stores error message', () => {
    useAuthStore.getState().setError('Auth failed');
    expect(useAuthStore.getState().error).toBe('Auth failed');
  });

  it('reset clears all state', () => {
    useAuthStore.getState().setUser(mockUser);
    useAuthStore.getState().setCouple(mockCouple);
    useAuthStore.getState().setPartner(mockPartner);
    useAuthStore.getState().setError('error');
    useAuthStore.getState().reset();

    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.couple).toBeNull();
    expect(state.partner).toBeNull();
    expect(state.isAuthenticated).toBe(false);
    expect(state.error).toBeNull();
  });

  it('full auth flow: login, pair, load partner', () => {
    useAuthStore.getState().setUser(mockUser);
    useAuthStore.getState().setCouple(mockCouple);
    useAuthStore.getState().setPartner(mockPartner);
    useAuthStore.getState().setLoading(false);

    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(true);
    expect(state.isLoading).toBe(false);
    expect(state.user?.id).toBe('user-1');
    expect(state.couple?.id).toBe('couple-1');
    expect(state.partner?.displayName).toBe('Partner');
  });
});

describe('authStore granular selectors', () => {
  const {
    selectUser,
    selectCouple,
    selectPartner,
    selectIsAuthenticated,
    selectIsLoading,
  } = require('@/src/stores/authStore');

  beforeEach(() => {
    useAuthStore.setState({
      user: mockUser,
      couple: mockCouple,
      partner: mockPartner,
      isLoading: false,
      isAuthenticated: true,
      error: null,
    });
  });

  it('selectUser returns user', () => {
    expect(selectUser(useAuthStore.getState())).toBe(mockUser);
  });

  it('selectCouple returns couple', () => {
    expect(selectCouple(useAuthStore.getState())).toBe(mockCouple);
  });

  it('selectPartner returns partner', () => {
    expect(selectPartner(useAuthStore.getState())).toBe(mockPartner);
  });

  it('selectIsAuthenticated returns boolean', () => {
    expect(selectIsAuthenticated(useAuthStore.getState())).toBe(true);
  });

  it('selectIsLoading returns boolean', () => {
    expect(selectIsLoading(useAuthStore.getState())).toBe(false);
  });
});
