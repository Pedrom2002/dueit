/**
 * Tests for useNetworkStore and useNetworkListener.
 * Verifies the Zustand store manages connectivity state correctly
 * and that NetInfo events sync with TanStack Query's onlineManager.
 */

import { renderHook, act } from '@testing-library/react-native';
import { useNetworkStore, useNetworkListener } from '@/src/hooks/useNetworkState';

const mockSetOnline = jest.fn();
let mockNetInfoCallback: ((state: { isConnected: boolean | null }) => void) | null = null;
const mockUnsubscribe = jest.fn();
const mockAddEventListener = jest.fn(
  (callback: (state: { isConnected: boolean | null }) => void) => {
    mockNetInfoCallback = callback;
    return mockUnsubscribe;
  },
);

jest.mock('@react-native-community/netinfo', () => ({
  default: { addEventListener: (...args: unknown[]) => mockAddEventListener(...(args as [any])) },
  addEventListener: (...args: unknown[]) => mockAddEventListener(...(args as [any])),
}));

jest.mock('@tanstack/react-query', () => ({
  onlineManager: {
    setOnline: (...args: unknown[]) => mockSetOnline(...args),
  },
}));

jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({
    getString: () => null,
    set: jest.fn(),
    remove: jest.fn(),
  }),
}));

jest.mock('react-native', () => ({
  Platform: { OS: 'android' },
}));

describe('useNetworkStore', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useNetworkStore.setState({ isConnected: true });
    mockNetInfoCallback = null;
  });

  it('store starts with isConnected: true', () => {
    expect(useNetworkStore.getState().isConnected).toBe(true);
  });

  it('setConnected(false) updates store to offline', () => {
    useNetworkStore.getState().setConnected(false);
    expect(useNetworkStore.getState().isConnected).toBe(false);
  });

  it('setConnected(true) updates store to online', () => {
    useNetworkStore.getState().setConnected(false);
    expect(useNetworkStore.getState().isConnected).toBe(false);

    useNetworkStore.getState().setConnected(true);
    expect(useNetworkStore.getState().isConnected).toBe(true);
  });

  it('toggling connectivity multiple times tracks state correctly', () => {
    useNetworkStore.getState().setConnected(false);
    useNetworkStore.getState().setConnected(true);
    useNetworkStore.getState().setConnected(false);
    expect(useNetworkStore.getState().isConnected).toBe(false);

    useNetworkStore.getState().setConnected(true);
    expect(useNetworkStore.getState().isConnected).toBe(true);
  });
});

describe('useNetworkListener', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useNetworkStore.setState({ isConnected: true });
    mockNetInfoCallback = null;
  });

  it('subscribes to NetInfo events on mount', () => {
    renderHook(() => useNetworkListener());
    expect(mockAddEventListener).toHaveBeenCalledWith(expect.any(Function));
  });

  it('unsubscribes from NetInfo events on unmount', () => {
    const { unmount } = renderHook(() => useNetworkListener());
    unmount();
    expect(mockUnsubscribe).toHaveBeenCalled();
  });

  it('updates store and onlineManager when network goes offline', () => {
    renderHook(() => useNetworkListener());

    act(() => {
      mockNetInfoCallback!({ isConnected: false });
    });

    expect(useNetworkStore.getState().isConnected).toBe(false);
    expect(mockSetOnline).toHaveBeenCalledWith(false);
  });

  it('updates store and onlineManager when network comes online', () => {
    useNetworkStore.setState({ isConnected: false });
    renderHook(() => useNetworkListener());

    act(() => {
      mockNetInfoCallback!({ isConnected: true });
    });

    expect(useNetworkStore.getState().isConnected).toBe(true);
    expect(mockSetOnline).toHaveBeenCalledWith(true);
  });

  it('defaults to true when isConnected is null', () => {
    renderHook(() => useNetworkListener());

    act(() => {
      mockNetInfoCallback!({ isConnected: null });
    });

    expect(useNetworkStore.getState().isConnected).toBe(true);
    expect(mockSetOnline).toHaveBeenCalledWith(true);
  });

  it('handles rapid connectivity changes', () => {
    renderHook(() => useNetworkListener());

    act(() => {
      mockNetInfoCallback!({ isConnected: false });
      mockNetInfoCallback!({ isConnected: true });
      mockNetInfoCallback!({ isConnected: false });
      mockNetInfoCallback!({ isConnected: true });
    });

    expect(useNetworkStore.getState().isConnected).toBe(true);
    expect(mockSetOnline).toHaveBeenCalledTimes(4);
    expect(mockSetOnline).toHaveBeenLastCalledWith(true);
  });
});
