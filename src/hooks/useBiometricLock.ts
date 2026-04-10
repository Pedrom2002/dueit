/**
 * Hook for biometric authentication (Face ID / fingerprint).
 * Uses expo-local-authentication with graceful fallback.
 */
import { useCallback, useEffect, useState } from 'react';
import { AppState, type AppStateStatus } from 'react-native';
import { createSafeStorage } from '@/src/utils/storage';
import { logger } from '@/src/utils/logger';

let LocalAuthentication: typeof import('expo-local-authentication') | null = null;
try {
  // Optional dependency – may not be installed
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  LocalAuthentication = require('expo-local-authentication');
} catch {
  // expo-local-authentication not available
}

const storage = createSafeStorage({ id: 'dueit-biometric' });
const BIOMETRIC_ENABLED_KEY = 'biometric_enabled';

export type BiometricType = 'fingerprint' | 'facial' | 'iris' | 'none';

export function useBiometricLock() {
  const [isLocked, setIsLocked] = useState(false);
  const [isAvailable, setIsAvailable] = useState(false);
  const [isEnabled, setIsEnabled] = useState(
    () => storage.getBoolean(BIOMETRIC_ENABLED_KEY) ?? false,
  );
  const [biometricType, setBiometricType] = useState<BiometricType>('none');

  // Check hardware availability on mount
  useEffect(() => {
    if (!LocalAuthentication) return;

    (async () => {
      try {
        const compatible = await LocalAuthentication.hasHardwareAsync();
        const enrolled = await LocalAuthentication.isEnrolledAsync();
        setIsAvailable(compatible && enrolled);

        if (compatible && enrolled) {
          const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
          if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
            setBiometricType('facial');
          } else if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
            setBiometricType('fingerprint');
          } else if (types.includes(LocalAuthentication.AuthenticationType.IRIS)) {
            setBiometricType('iris');
          }
        }
      } catch (err) {
        logger.warn('Biometric check failed', { error: String(err) });
      }
    })();
  }, []);

  // Lock when app goes to background (if enabled)
  useEffect(() => {
    if (!isEnabled) return;

    const handleAppState = (nextState: AppStateStatus) => {
      if (nextState === 'background' || nextState === 'inactive') {
        setIsLocked(true);
      }
    };

    const subscription = AppState.addEventListener('change', handleAppState);
    return () => subscription.remove();
  }, [isEnabled]);

  const authenticate = useCallback(async (): Promise<boolean> => {
    if (!LocalAuthentication || !isEnabled) {
      setIsLocked(false);
      return true;
    }

    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Unlock Dueit',
        fallbackLabel: 'Use passcode',
        cancelLabel: 'Cancel',
        disableDeviceFallback: false,
      });

      if (result.success) {
        setIsLocked(false);
        return true;
      }
      return false;
    } catch (err) {
      logger.warn('Biometric auth failed', { error: String(err) });
      return false;
    }
  }, [isEnabled]);

  const toggleBiometric = useCallback((enabled: boolean) => {
    storage.set(BIOMETRIC_ENABLED_KEY, enabled);
    setIsEnabled(enabled);
    if (!enabled) setIsLocked(false);
  }, []);

  return {
    isLocked,
    isAvailable,
    isEnabled,
    biometricType,
    authenticate,
    toggleBiometric,
  };
}
