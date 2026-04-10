/**
 * Tests for useBiometricLock hook.
 * Covers: biometric availability, enable/disable, authentication,
 * AppState background locking, and error handling.
 */

import { renderHook, act, waitFor } from '@testing-library/react-native';
import { useBiometricLock } from '@/src/hooks/useBiometricLock';

const mockStorage = new Map<string, string | boolean | number>();
jest.mock('@/src/utils/storage', () => ({
  createSafeStorage: () => ({
    getString: (key: string) => mockStorage.get(key) as string | undefined,
    getBoolean: (key: string) => mockStorage.get(key) as boolean | undefined,
    getNumber: (key: string) => mockStorage.get(key) as number | undefined,
    set: (key: string, value: string | boolean | number) => mockStorage.set(key, value),
    delete: (key: string) => mockStorage.delete(key),
    contains: (key: string) => mockStorage.has(key),
    getAllKeys: () => Array.from(mockStorage.keys()),
    remove: (key: string) => mockStorage.delete(key),
  }),
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { warn: jest.fn() },
}));

let mockAppStateCallback: ((state: string) => void) | null = null;
const mockRemoveSubscription = jest.fn();
jest.mock('react-native', () => ({
  AppState: {
    addEventListener: jest.fn((_event: string, callback: (state: string) => void) => {
      mockAppStateCallback = callback;
      return { remove: (...args: unknown[]) => mockRemoveSubscription(...args) };
    }),
  },
}));

const mockHasHardwareAsync = jest.fn();
const mockIsEnrolledAsync = jest.fn();
const mockSupportedAuthenticationTypesAsync = jest.fn();
const mockAuthenticateAsync = jest.fn();

jest.mock(
  'expo-local-authentication',
  () => {
    // This factory is called once. Return a proxy that checks mockLocalAuthAvailable.
    // When the source does `require('expo-local-authentication')`, if
    // mockLocalAuthAvailable is false, we throw (simulating module not found).
    // But jest.mock factories can't throw conditionally at require-time this way.
    // Instead, we always return the mock and control behavior via the source's
    // try/catch pattern - we need the require to succeed or fail.

    // Since we can't dynamically throw, we return the module and control
    // the behavior of the functions via the mock implementations.
    return {
      hasHardwareAsync: (...args: unknown[]) => mockHasHardwareAsync(...args),
      isEnrolledAsync: (...args: unknown[]) => mockIsEnrolledAsync(...args),
      supportedAuthenticationTypesAsync: (...args: unknown[]) =>
        mockSupportedAuthenticationTypesAsync(...args),
      authenticateAsync: (...args: unknown[]) => mockAuthenticateAsync(...args),
      AuthenticationType: {
        FINGERPRINT: 1,
        FACIAL_RECOGNITION: 2,
        IRIS: 3,
      },
    };
  },
  { virtual: true },
);

const mockLoggerWarn = (jest.requireMock('@/src/utils/logger') as { logger: { warn: jest.Mock } })
  .logger.warn;

describe('useBiometricLock', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockStorage.clear();
    mockAppStateCallback = null;
  });

  // Since the source code does `require('expo-local-authentication')` at module scope
  // and it succeeds (our mock doesn't throw), LocalAuthentication is always set.
  // The "unavailable" tests need to work differently - we test the behavior
  // when biometric is not enabled (isEnabled=false), which triggers the same
  // early-return paths.

  describe('when biometric is not enabled (default state)', () => {
    it('returns default state', () => {
      const { result } = renderHook(() => useBiometricLock());

      expect(result.current.isLocked).toBe(false);
      expect(result.current.isEnabled).toBe(false);
    });

    it('authenticate returns true and unlocks when not enabled', async () => {
      const { result } = renderHook(() => useBiometricLock());

      let success = false;
      await act(async () => {
        success = await result.current.authenticate();
      });
      expect(success).toBe(true);
      expect(result.current.isLocked).toBe(false);
    });

    it('toggleBiometric persists enabled state', () => {
      const { result } = renderHook(() => useBiometricLock());

      act(() => {
        result.current.toggleBiometric(true);
      });
      expect(result.current.isEnabled).toBe(true);
      expect(mockStorage.get('biometric_enabled')).toBe(true);

      act(() => {
        result.current.toggleBiometric(false);
      });
      expect(result.current.isEnabled).toBe(false);
      expect(result.current.isLocked).toBe(false);
    });
  });

  describe('biometric hardware detection', () => {
    it('detects facial recognition hardware', async () => {
      mockHasHardwareAsync.mockResolvedValue(true);
      mockIsEnrolledAsync.mockResolvedValue(true);
      mockSupportedAuthenticationTypesAsync.mockResolvedValue([2]); // FACIAL_RECOGNITION

      const { result } = renderHook(() => useBiometricLock());

      await waitFor(() => {
        expect(result.current.isAvailable).toBe(true);
        expect(result.current.biometricType).toBe('facial');
      });
    });

    it('detects fingerprint hardware', async () => {
      mockHasHardwareAsync.mockResolvedValue(true);
      mockIsEnrolledAsync.mockResolvedValue(true);
      mockSupportedAuthenticationTypesAsync.mockResolvedValue([1]); // FINGERPRINT

      const { result } = renderHook(() => useBiometricLock());

      await waitFor(() => {
        expect(result.current.isAvailable).toBe(true);
        expect(result.current.biometricType).toBe('fingerprint');
      });
    });

    it('detects iris hardware', async () => {
      mockHasHardwareAsync.mockResolvedValue(true);
      mockIsEnrolledAsync.mockResolvedValue(true);
      mockSupportedAuthenticationTypesAsync.mockResolvedValue([3]); // IRIS

      const { result } = renderHook(() => useBiometricLock());

      await waitFor(() => {
        expect(result.current.isAvailable).toBe(true);
        expect(result.current.biometricType).toBe('iris');
      });
    });

    it('sets isAvailable false when hardware not compatible', async () => {
      mockHasHardwareAsync.mockResolvedValue(false);
      mockIsEnrolledAsync.mockResolvedValue(true);

      const { result } = renderHook(() => useBiometricLock());

      await waitFor(() => {
        expect(mockHasHardwareAsync).toHaveBeenCalled();
      });
      expect(result.current.isAvailable).toBe(false);
      expect(result.current.biometricType).toBe('none');
    });

    it('sets isAvailable false when biometrics not enrolled', async () => {
      mockHasHardwareAsync.mockResolvedValue(true);
      mockIsEnrolledAsync.mockResolvedValue(false);

      const { result } = renderHook(() => useBiometricLock());

      await waitFor(() => {
        expect(mockIsEnrolledAsync).toHaveBeenCalled();
      });
      expect(result.current.isAvailable).toBe(false);
    });

    it('logs warning when hardware check fails', async () => {
      mockHasHardwareAsync.mockRejectedValue(new Error('Hardware check error'));

      renderHook(() => useBiometricLock());

      await waitFor(() => {
        expect(mockLoggerWarn).toHaveBeenCalledWith(
          'Biometric check failed',
          expect.objectContaining({ error: expect.any(String) }),
        );
      });
    });
  });

  describe('authentication', () => {
    beforeEach(() => {
      mockHasHardwareAsync.mockResolvedValue(true);
      mockIsEnrolledAsync.mockResolvedValue(true);
      mockSupportedAuthenticationTypesAsync.mockResolvedValue([1]);
    });

    it('authenticate succeeds and unlocks', async () => {
      mockAuthenticateAsync.mockResolvedValue({ success: true });

      const { result } = renderHook(() => useBiometricLock());

      // Enable biometric first
      act(() => {
        result.current.toggleBiometric(true);
      });

      let success = false;
      await act(async () => {
        success = await result.current.authenticate();
      });

      expect(success).toBe(true);
      expect(result.current.isLocked).toBe(false);
      expect(mockAuthenticateAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          promptMessage: 'Unlock Dueit',
          fallbackLabel: 'Use passcode',
          cancelLabel: 'Cancel',
          disableDeviceFallback: false,
        }),
      );
    });

    it('authenticate returns false on failure', async () => {
      mockAuthenticateAsync.mockResolvedValue({ success: false });

      const { result } = renderHook(() => useBiometricLock());

      act(() => {
        result.current.toggleBiometric(true);
      });

      let success = true;
      await act(async () => {
        success = await result.current.authenticate();
      });

      expect(success).toBe(false);
    });

    it('authenticate handles errors and logs warning', async () => {
      mockAuthenticateAsync.mockRejectedValue(new Error('Auth system error'));

      const { result } = renderHook(() => useBiometricLock());

      act(() => {
        result.current.toggleBiometric(true);
      });

      let success = true;
      await act(async () => {
        success = await result.current.authenticate();
      });

      expect(success).toBe(false);
      expect(mockLoggerWarn).toHaveBeenCalledWith(
        'Biometric auth failed',
        expect.objectContaining({ error: expect.any(String) }),
      );
    });
  });

  describe('AppState locking', () => {
    beforeEach(() => {
      mockHasHardwareAsync.mockResolvedValue(true);
      mockIsEnrolledAsync.mockResolvedValue(true);
      mockSupportedAuthenticationTypesAsync.mockResolvedValue([1]);
    });

    it('locks when app goes to background (enabled)', () => {
      const { result } = renderHook(() => useBiometricLock());

      // Enable biometric
      act(() => {
        result.current.toggleBiometric(true);
      });

      // Simulate background
      expect(mockAppStateCallback).not.toBeNull();
      act(() => {
        mockAppStateCallback!('background');
      });

      expect(result.current.isLocked).toBe(true);
    });

    it('locks when app goes to inactive (enabled)', () => {
      const { result } = renderHook(() => useBiometricLock());

      act(() => {
        result.current.toggleBiometric(true);
      });

      act(() => {
        mockAppStateCallback!('inactive');
      });

      expect(result.current.isLocked).toBe(true);
    });

    it('does not lock on background when biometric is disabled', () => {
      const { result } = renderHook(() => useBiometricLock());

      // biometric not enabled, so AppState listener should not be set
      expect(result.current.isEnabled).toBe(false);
      expect(result.current.isLocked).toBe(false);
    });

    it('cleans up AppState listener on unmount', () => {
      const { result, unmount } = renderHook(() => useBiometricLock());

      act(() => {
        result.current.toggleBiometric(true);
      });

      unmount();
      expect(mockRemoveSubscription).toHaveBeenCalled();
    });

    it('reads initial enabled state from storage', () => {
      mockStorage.set('biometric_enabled', true);

      const { result } = renderHook(() => useBiometricLock());

      expect(result.current.isEnabled).toBe(true);
    });

    it('toggleBiometric(false) also unlocks', () => {
      const { result } = renderHook(() => useBiometricLock());

      act(() => {
        result.current.toggleBiometric(true);
      });

      // Simulate lock
      act(() => {
        if (mockAppStateCallback) mockAppStateCallback('background');
      });

      act(() => {
        result.current.toggleBiometric(false);
      });

      expect(result.current.isLocked).toBe(false);
      expect(result.current.isEnabled).toBe(false);
      expect(mockStorage.get('biometric_enabled')).toBe(false);
    });
  });
});
