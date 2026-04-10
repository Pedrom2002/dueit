/**
 * Tests for subscriptionStore - Zustand store managing RevenueCat subscription state.
 */

// Must use jest.fn() directly in mock factory (not external refs) because
// AppState.addEventListener is called at module load time during jest.mock hoisting.
import { AppState } from 'react-native';
import { useSubscriptionStore } from '@/src/stores/subscriptionStore';

jest.mock('react-native', () => ({
  AppState: {
    addEventListener: jest.fn(() => ({ remove: jest.fn() })),
  },
  Platform: { OS: 'ios' },
}));

const mockGetSubscriptionState = jest.fn();
const mockIsFeatureAvailable = jest.fn();
jest.mock('@/src/services/subscriptionService', () => ({
  getSubscriptionState: (...args: unknown[]) => mockGetSubscriptionState(...args),
  isFeatureAvailable: (...args: unknown[]) => mockIsFeatureAvailable(...args),
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { info: jest.fn(), warn: jest.fn(), error: jest.fn() },
}));

jest.mock('@/src/utils/storage', () => ({
  createSafeStorage: () => ({
    getString: () => undefined,
    set: jest.fn(),
    remove: jest.fn(),
    delete: jest.fn(),
    contains: () => false,
    getAllKeys: () => [],
    getBoolean: () => undefined,
    getNumber: () => undefined,
  }),
}));

const mockAddEventListener = AppState.addEventListener as jest.Mock;

// Capture the handler registered at module load (before clearAllMocks erases it)
const appStateHandler = mockAddEventListener.mock.calls[0]?.[1] as
  | ((state: string) => void)
  | undefined;

describe('subscriptionStore', () => {
  beforeEach(() => {
    mockGetSubscriptionState.mockReset();
    mockIsFeatureAvailable.mockReset();
    useSubscriptionStore.setState({
      tier: 'free',
      isActive: false,
      isLoading: true,
    });
  });

  describe('default state', () => {
    it('starts with tier=free', () => {
      expect(useSubscriptionStore.getState().tier).toBe('free');
    });

    it('starts with isActive=false', () => {
      expect(useSubscriptionStore.getState().isActive).toBe(false);
    });

    it('starts with isLoading=true', () => {
      expect(useSubscriptionStore.getState().isLoading).toBe(true);
    });
  });

  describe('refresh()', () => {
    it('calls getSubscriptionState', async () => {
      mockGetSubscriptionState.mockResolvedValue({ tier: 'free', isActive: false });
      await useSubscriptionStore.getState().refresh();
      expect(mockGetSubscriptionState).toHaveBeenCalledTimes(1);
    });

    it('updates state with free subscription data', async () => {
      mockGetSubscriptionState.mockResolvedValue({ tier: 'free', isActive: false });
      await useSubscriptionStore.getState().refresh();
      const state = useSubscriptionStore.getState();
      expect(state.tier).toBe('free');
      expect(state.isActive).toBe(false);
      expect(state.isLoading).toBe(false);
    });

    it('updates state with pro subscription data', async () => {
      mockGetSubscriptionState.mockResolvedValue({ tier: 'pro', isActive: true });
      await useSubscriptionStore.getState().refresh();
      const state = useSubscriptionStore.getState();
      expect(state.tier).toBe('pro');
      expect(state.isActive).toBe(true);
      expect(state.isLoading).toBe(false);
    });

    it('updates state with lifetime subscription data', async () => {
      mockGetSubscriptionState.mockResolvedValue({ tier: 'lifetime', isActive: true });
      await useSubscriptionStore.getState().refresh();
      expect(useSubscriptionStore.getState().tier).toBe('lifetime');
    });
  });

  describe('checkFeature()', () => {
    it('delegates to isFeatureAvailable with current tier', () => {
      mockIsFeatureAvailable.mockReturnValue(false);
      useSubscriptionStore.setState({ tier: 'free', isActive: false, isLoading: false });

      const result = useSubscriptionStore.getState().checkFeature('ai_task_breakdown');

      expect(mockIsFeatureAvailable).toHaveBeenCalledWith('ai_task_breakdown', 'free');
      expect(result).toBe(false);
    });

    it('returns true when isFeatureAvailable returns true', () => {
      mockIsFeatureAvailable.mockReturnValue(true);
      useSubscriptionStore.setState({ tier: 'pro', isActive: true, isLoading: false });

      const result = useSubscriptionStore.getState().checkFeature('ai_task_breakdown');
      expect(result).toBe(true);
    });

    it('passes the current tier at time of call', () => {
      mockIsFeatureAvailable.mockReturnValue(true);
      useSubscriptionStore.setState({ tier: 'lifetime', isActive: true, isLoading: false });

      useSubscriptionStore.getState().checkFeature('photo_proof');
      expect(mockIsFeatureAvailable).toHaveBeenCalledWith('photo_proof', 'lifetime');
    });
  });

  describe('AppState listener', () => {
    it('registers an AppState change listener at module load', () => {
      expect(appStateHandler).toBeDefined();
    });

    it('listener triggers refresh when nextState is active', async () => {
      mockGetSubscriptionState.mockResolvedValue({ tier: 'pro', isActive: true });

      appStateHandler!('active');

      await Promise.resolve();
      await Promise.resolve();

      expect(mockGetSubscriptionState).toHaveBeenCalled();
    });

    it('listener does not trigger refresh for non-active states', async () => {
      mockGetSubscriptionState.mockResolvedValue({ tier: 'free', isActive: false });

      appStateHandler!('background');
      appStateHandler!('inactive');

      await Promise.resolve();

      expect(mockGetSubscriptionState).not.toHaveBeenCalled();
    });
  });
});
