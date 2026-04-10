/**
 * Tests for Firebase initialization safety.
 * Verifies credential handling, emulator connections, App Check setup,
 * platform-specific auth, and getter functions.
 */

const mockMMKV = () => ({
  getString: jest.fn(),
  set: jest.fn(),
  delete: jest.fn(),
  getBoolean: jest.fn(),
  getNumber: jest.fn(),
  contains: jest.fn(),
  getAllKeys: jest.fn(),
  remove: jest.fn(),
});

jest.mock('react-native', () => ({
  Platform: { OS: 'android' },
}));

describe('Firebase initialization', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  function setupFirebaseMocks(
    overrides: {
      extra?: Record<string, unknown>;
      platformOS?: string;
    } = {},
  ) {
    const extra = overrides.extra ?? {};

    jest.doMock('expo-constants', () => ({
      __esModule: true,
      default: { expoConfig: { extra } },
    }));
    jest.doMock('react-native-mmkv', () => ({
      createMMKV: () => mockMMKV(),
    }));
    jest.doMock('@/src/utils/storage', () => ({
      createSafeStorage: () => mockMMKV(),
    }));
    if (overrides.platformOS) {
      jest.doMock('react-native', () => ({
        Platform: { OS: overrides.platformOS },
      }));
    }

    const mockInitializeApp = jest.fn().mockReturnValue({ name: 'test-app' });
    const mockInitializeAuth = jest.fn().mockReturnValue({ type: 'auth' });
    const mockGetAuth = jest.fn().mockReturnValue({ type: 'web-auth' });
    const mockConnectAuthEmulator = jest.fn();
    const mockGetFirestore = jest.fn().mockReturnValue({ type: 'firestore' });
    const mockConnectFirestoreEmulator = jest.fn();
    const mockGetStorage = jest.fn().mockReturnValue({ type: 'storage' });
    const mockConnectStorageEmulator = jest.fn();
    const mockInitializeAppCheck = jest.fn();
    const mockReCaptchaEnterpriseProvider = jest.fn();
    const mockCustomProvider = jest.fn();

    jest.doMock('firebase/app', () => ({
      initializeApp: mockInitializeApp,
    }));
    jest.doMock('firebase/auth', () => ({
      getAuth: mockGetAuth,
      initializeAuth: mockInitializeAuth,
      connectAuthEmulator: mockConnectAuthEmulator,
      browserLocalPersistence: {},
    }));
    jest.doMock('firebase/firestore', () => ({
      getFirestore: mockGetFirestore,
      connectFirestoreEmulator: mockConnectFirestoreEmulator,
    }));
    jest.doMock('firebase/storage', () => ({
      getStorage: mockGetStorage,
      connectStorageEmulator: mockConnectStorageEmulator,
    }));
    jest.doMock('firebase/app-check', () => ({
      initializeAppCheck: mockInitializeAppCheck,
      ReCaptchaEnterpriseProvider: mockReCaptchaEnterpriseProvider,
      CustomProvider: mockCustomProvider,
    }));

    return {
      mockInitializeApp,
      mockInitializeAuth,
      mockGetAuth,
      mockConnectAuthEmulator,
      mockGetFirestore,
      mockConnectFirestoreEmulator,
      mockGetStorage,
      mockConnectStorageEmulator,
      mockInitializeAppCheck,
      mockReCaptchaEnterpriseProvider,
      mockCustomProvider,
    };
  }

  describe('when credentials are missing', () => {
    it('isFirebaseConfigured is false when apiKey is missing', () => {
      const { mockInitializeApp } = setupFirebaseMocks({ extra: {} });

      const firebase = require('@/src/services/firebase');
      expect(firebase.isFirebaseConfigured).toBe(false);
      expect(mockInitializeApp).not.toHaveBeenCalled();
    });

    it('auth and db are null when unconfigured', () => {
      setupFirebaseMocks({ extra: {} });

      const firebase = require('@/src/services/firebase');
      expect(firebase.auth).toBeNull();
      expect(firebase.db).toBeNull();
      expect(firebase.storage).toBeNull();
    });

    it('logs a warning in DEV mode when credentials are missing', () => {
      setupFirebaseMocks({ extra: {} });
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();

      require('@/src/services/firebase');

      expect(consoleSpy).toHaveBeenCalledWith(
        expect.stringContaining('Firebase credentials not found'),
      );
      consoleSpy.mockRestore();
    });
  });

  describe('when credentials are provided', () => {
    const validExtra = {
      firebaseApiKey: 'test-api-key',
      firebaseAuthDomain: 'test.firebaseapp.com',
      firebaseProjectId: 'test-project',
      firebaseStorageBucket: 'test.appspot.com',
      firebaseMessagingSenderId: '123456',
      firebaseAppId: '1:123:web:abc',
    };

    it('initializes Firebase app, auth, firestore, and storage', () => {
      const mocks = setupFirebaseMocks({ extra: validExtra });

      const firebase = require('@/src/services/firebase');

      expect(firebase.isFirebaseConfigured).toBe(true);
      expect(mocks.mockInitializeApp).toHaveBeenCalledWith(
        expect.objectContaining({ apiKey: 'test-api-key' }),
      );
      expect(mocks.mockGetFirestore).toHaveBeenCalled();
      expect(mocks.mockGetStorage).toHaveBeenCalled();
    });

    it('uses initializeAuth on native platforms (android)', () => {
      const mocks = setupFirebaseMocks({ extra: validExtra, platformOS: 'android' });

      require('@/src/services/firebase');

      expect(mocks.mockInitializeAuth).toHaveBeenCalled();
      expect(mocks.mockGetAuth).not.toHaveBeenCalled();
    });

    it('uses getAuth on web platform', () => {
      const mocks = setupFirebaseMocks({ extra: validExtra, platformOS: 'web' });

      require('@/src/services/firebase');

      expect(mocks.mockGetAuth).toHaveBeenCalled();
      expect(mocks.mockInitializeAuth).not.toHaveBeenCalled();
    });

    it('exports non-null auth, db, and storage when configured', () => {
      setupFirebaseMocks({ extra: validExtra });

      const firebase = require('@/src/services/firebase');

      expect(firebase.auth).not.toBeNull();
      expect(firebase.db).not.toBeNull();
      expect(firebase.storage).not.toBeNull();
    });
  });

  describe('emulator connections', () => {
    const validExtra = {
      firebaseApiKey: 'test-api-key',
      firebaseAuthDomain: 'test.firebaseapp.com',
      firebaseProjectId: 'test-project',
      firebaseStorageBucket: 'test.appspot.com',
      firebaseMessagingSenderId: '123456',
      firebaseAppId: '1:123:web:abc',
      useFirebaseEmulator: true,
    };

    it('connects to auth, firestore, and storage emulators when flag is set', () => {
      const mocks = setupFirebaseMocks({ extra: validExtra });

      require('@/src/services/firebase');

      expect(mocks.mockConnectAuthEmulator).toHaveBeenCalledWith(
        expect.anything(),
        'http://localhost:9099',
        { disableWarnings: true },
      );
      expect(mocks.mockConnectFirestoreEmulator).toHaveBeenCalledWith(
        expect.anything(),
        'localhost',
        8080,
      );
      expect(mocks.mockConnectStorageEmulator).toHaveBeenCalledWith(
        expect.anything(),
        'localhost',
        9199,
      );
    });

    it('does not connect to emulators when flag is not set', () => {
      const extraNoEmulator = { ...validExtra, useFirebaseEmulator: false };
      const mocks = setupFirebaseMocks({ extra: extraNoEmulator });

      require('@/src/services/firebase');

      expect(mocks.mockConnectAuthEmulator).not.toHaveBeenCalled();
      expect(mocks.mockConnectFirestoreEmulator).not.toHaveBeenCalled();
      expect(mocks.mockConnectStorageEmulator).not.toHaveBeenCalled();
    });
  });

  describe('App Check initialization', () => {
    const validExtra = {
      firebaseApiKey: 'test-api-key',
      firebaseAuthDomain: 'test.firebaseapp.com',
      firebaseProjectId: 'test-project',
      firebaseStorageBucket: 'test.appspot.com',
      firebaseMessagingSenderId: '123456',
      firebaseAppId: '1:123:web:abc',
    };

    it('initializes App Check with CustomProvider in DEV when debug token is set', () => {
      const extra = { ...validExtra, appCheckDebugToken: 'debug-token-123' };
      const mocks = setupFirebaseMocks({ extra });

      require('@/src/services/firebase');

      expect(mocks.mockInitializeAppCheck).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          isTokenAutoRefreshEnabled: true,
        }),
      );
      expect(mocks.mockCustomProvider).toHaveBeenCalled();
    });

    it('does not initialize App Check in DEV without debug token', () => {
      const mocks = setupFirebaseMocks({ extra: validExtra });

      require('@/src/services/firebase');

      // In DEV mode without appCheckDebugToken, neither branch executes
      expect(mocks.mockInitializeAppCheck).not.toHaveBeenCalled();
    });

    it('initializes App Check with ReCaptchaEnterpriseProvider in production', () => {
      const originalDev = (global as any).__DEV__;
      (global as any).__DEV__ = false;

      const extra = { ...validExtra, recaptchaSiteKey: 'site-key-123' };
      const mocks = setupFirebaseMocks({ extra });

      require('@/src/services/firebase');

      expect(mocks.mockInitializeAppCheck).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          isTokenAutoRefreshEnabled: true,
        }),
      );
      expect(mocks.mockReCaptchaEnterpriseProvider).toHaveBeenCalledWith('site-key-123');

      (global as any).__DEV__ = originalDev;
    });

    it('uses empty string when recaptchaSiteKey is not set in production', () => {
      const originalDev = (global as any).__DEV__;
      (global as any).__DEV__ = false;

      const mocks = setupFirebaseMocks({ extra: validExtra });

      require('@/src/services/firebase');

      expect(mocks.mockReCaptchaEnterpriseProvider).toHaveBeenCalledWith('');

      (global as any).__DEV__ = originalDev;
    });

    it('does not log warning in production when credentials are missing', () => {
      const originalDev = (global as any).__DEV__;
      (global as any).__DEV__ = false;

      setupFirebaseMocks({ extra: {} });
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();

      require('@/src/services/firebase');

      expect(consoleSpy).not.toHaveBeenCalled();
      consoleSpy.mockRestore();

      (global as any).__DEV__ = originalDev;
    });
  });

  describe('MMKV persistence class (native)', () => {
    it('initializeAuth is called with persistence parameter on native', () => {
      const validExtra = {
        firebaseApiKey: 'test-api-key',
        firebaseAuthDomain: 'test.firebaseapp.com',
        firebaseProjectId: 'test-project',
        firebaseStorageBucket: 'test.appspot.com',
        firebaseMessagingSenderId: '123456',
        firebaseAppId: '1:123:web:abc',
      };
      const mocks = setupFirebaseMocks({ extra: validExtra, platformOS: 'ios' });

      require('@/src/services/firebase');

      expect(mocks.mockInitializeAuth).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          persistence: expect.anything(),
        }),
      );
    });

    it('MMKVPersistence class methods work correctly', () => {
      const validExtra = {
        firebaseApiKey: 'test-api-key',
        firebaseAuthDomain: 'test.firebaseapp.com',
        firebaseProjectId: 'test-project',
        firebaseStorageBucket: 'test.appspot.com',
        firebaseMessagingSenderId: '123456',
        firebaseAppId: '1:123:web:abc',
      };

      const mockStorage = mockMMKV();
      jest.doMock('@/src/utils/storage', () => ({
        createSafeStorage: () => mockStorage,
      }));
      jest.doMock('expo-constants', () => ({
        __esModule: true,
        default: { expoConfig: { extra: validExtra } },
      }));
      jest.doMock('react-native-mmkv', () => ({
        createMMKV: () => mockStorage,
      }));
      jest.doMock('react-native', () => ({
        Platform: { OS: 'android' },
      }));

      const mockInitializeAuth = jest.fn().mockReturnValue({ type: 'auth' });
      jest.doMock('firebase/app', () => ({
        initializeApp: jest.fn().mockReturnValue({ name: 'test-app' }),
      }));
      jest.doMock('firebase/auth', () => ({
        getAuth: jest.fn(),
        initializeAuth: mockInitializeAuth,
        connectAuthEmulator: jest.fn(),
        browserLocalPersistence: {},
      }));
      jest.doMock('firebase/firestore', () => ({
        getFirestore: jest.fn().mockReturnValue({}),
        connectFirestoreEmulator: jest.fn(),
      }));
      jest.doMock('firebase/storage', () => ({
        getStorage: jest.fn().mockReturnValue({}),
        connectStorageEmulator: jest.fn(),
      }));
      jest.doMock('firebase/app-check', () => ({
        initializeAppCheck: jest.fn(),
        ReCaptchaEnterpriseProvider: jest.fn(),
        CustomProvider: jest.fn(),
      }));

      require('@/src/services/firebase');

      // Get the persistence class that was passed to initializeAuth
      const persistenceClass = mockInitializeAuth.mock.calls[0][1].persistence;
      const instance = new persistenceClass();

      // Test type
      expect(persistenceClass.type).toBe('LOCAL');
      expect(instance.type).toBe('LOCAL');

      // Test _set
      instance._set('key1', { foo: 'bar' });
      expect(mockStorage.set).toHaveBeenCalledWith('key1', JSON.stringify({ foo: 'bar' }));

      // Test _get with value
      mockStorage.getString.mockReturnValueOnce('{"foo":"bar"}');
      return instance
        ._get('key1')
        .then((val: unknown) => {
          expect(val).toEqual({ foo: 'bar' });

          // Test _get with null
          mockStorage.getString.mockReturnValueOnce(undefined);
          return instance._get('key2');
        })
        .then((val: unknown) => {
          expect(val).toBeNull();

          // Test _remove
          instance._remove('key1');
          expect(mockStorage.delete).toHaveBeenCalledWith('key1');

          // Test _isAvailable
          return instance._isAvailable();
        })
        .then((available: boolean) => {
          expect(available).toBe(true);

          // Test _isAvailable when MMKV throws
          mockStorage.set.mockImplementationOnce(() => {
            throw new Error('MMKV unavailable');
          });
          return instance._isAvailable();
        })
        .then((available: boolean) => {
          expect(available).toBe(false);
        });
    });

    it('MMKVPersistence _addListener and _removeListener are no-ops', () => {
      const validExtra = {
        firebaseApiKey: 'test-api-key',
        firebaseAuthDomain: 'test.firebaseapp.com',
        firebaseProjectId: 'test-project',
        firebaseStorageBucket: 'test.appspot.com',
        firebaseMessagingSenderId: '123456',
        firebaseAppId: '1:123:web:abc',
      };

      const mockInitializeAuth = jest.fn().mockReturnValue({ type: 'auth' });
      setupFirebaseMocks({ extra: validExtra, platformOS: 'android' });
      // Re-mock initializeAuth to capture
      jest.doMock('firebase/auth', () => ({
        getAuth: jest.fn(),
        initializeAuth: mockInitializeAuth,
        connectAuthEmulator: jest.fn(),
        browserLocalPersistence: {},
      }));

      require('@/src/services/firebase');

      const persistenceClass = mockInitializeAuth.mock.calls[0][1].persistence;
      const instance = new persistenceClass();

      // These should not throw
      expect(() => instance._addListener('key', () => {})).not.toThrow();
      expect(() => instance._removeListener('key', () => {})).not.toThrow();
    });
  });

  describe('default export', () => {
    it('exports the FirebaseApp as default when configured', () => {
      const validExtra = {
        firebaseApiKey: 'test-api-key',
        firebaseAuthDomain: 'test.firebaseapp.com',
        firebaseProjectId: 'test-project',
        firebaseStorageBucket: 'test.appspot.com',
        firebaseMessagingSenderId: '123456',
        firebaseAppId: '1:123:web:abc',
      };
      setupFirebaseMocks({ extra: validExtra });

      const firebase = require('@/src/services/firebase');
      expect(firebase.default).toEqual({ name: 'test-app' });
    });

    it('exports null as default when unconfigured', () => {
      setupFirebaseMocks({ extra: {} });

      const firebase = require('@/src/services/firebase');
      expect(firebase.default).toBeNull();
    });
  });

  describe('expoConfig fallback', () => {
    it('handles null expoConfig gracefully', () => {
      jest.doMock('expo-constants', () => ({
        __esModule: true,
        default: { expoConfig: null },
      }));
      jest.doMock('react-native-mmkv', () => ({
        createMMKV: () => mockMMKV(),
      }));
      jest.doMock('@/src/utils/storage', () => ({
        createSafeStorage: () => mockMMKV(),
      }));
      jest.doMock('firebase/app', () => ({
        initializeApp: jest.fn(),
      }));
      jest.doMock('firebase/auth', () => ({
        getAuth: jest.fn(),
        initializeAuth: jest.fn(),
        connectAuthEmulator: jest.fn(),
        browserLocalPersistence: {},
      }));
      jest.doMock('firebase/firestore', () => ({
        getFirestore: jest.fn(),
        connectFirestoreEmulator: jest.fn(),
      }));
      jest.doMock('firebase/storage', () => ({
        getStorage: jest.fn(),
        connectStorageEmulator: jest.fn(),
      }));
      jest.doMock('firebase/app-check', () => ({
        initializeAppCheck: jest.fn(),
        ReCaptchaEnterpriseProvider: jest.fn(),
        CustomProvider: jest.fn(),
      }));

      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
      const firebase = require('@/src/services/firebase');
      expect(firebase.isFirebaseConfigured).toBe(false);
      consoleSpy.mockRestore();
    });
  });
});
