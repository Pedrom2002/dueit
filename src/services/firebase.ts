import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  initializeAuth,
  getAuth,
  connectAuthEmulator,
  browserLocalPersistence,
  type Auth,
} from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator, type Firestore } from 'firebase/firestore';
import { getStorage, connectStorageEmulator, type FirebaseStorage } from 'firebase/storage';
import {
  initializeAppCheck,
  ReCaptchaEnterpriseProvider,
  CustomProvider,
} from 'firebase/app-check';
import { Platform } from 'react-native';
import Constants from 'expo-constants';
import { createSafeStorage } from '@/src/utils/storage';

const authStorage = createSafeStorage({ id: 'dueit-firebase-auth' });

/**
 * Create Firebase Auth with platform-appropriate persistence:
 * - Web: use getAuth() which defaults to browserLocalPersistence (IndexedDB)
 * - Native: use initializeAuth() with MMKV-backed persistence class
 *
 * When MMKV is unavailable (Expo Go), falls back to in-memory storage.
 * Use DEV_EMAIL / DEV_PASSWORD in .env for auto-login during development.
 */
function createAuth(app: FirebaseApp): Auth {
  if (Platform.OS === 'web') {
    return getAuth(app);
  }

  class MMKVPersistence {
    static type = 'LOCAL' as const;
    type = 'LOCAL' as const;
    async _isAvailable(): Promise<boolean> {
      try {
        authStorage.set('__probe__', '1');
        authStorage.delete('__probe__');
        return true;
      } catch {
        return false;
      }
    }
    async _set(key: string, value: unknown): Promise<void> {
      authStorage.set(key, JSON.stringify(value));
    }
    async _get(key: string): Promise<unknown> {
      const raw = authStorage.getString(key);
      return raw ? JSON.parse(raw) : null;
    }
    async _remove(key: string): Promise<void> {
      authStorage.delete(key);
    }
    _addListener(_key: string, _listener: unknown): void {}
    _removeListener(_key: string, _listener: unknown): void {}
  }

  return initializeAuth(app, {
    persistence: MMKVPersistence as unknown as typeof browserLocalPersistence,
  });
}

// Firebase config loaded from environment variables via app.config.ts
// Create a .env file with your Firebase credentials (see .env.example)
const extra = Constants.expoConfig?.extra ?? {};

const firebaseConfig = {
  apiKey: extra.firebaseApiKey,
  authDomain: extra.firebaseAuthDomain,
  projectId: extra.firebaseProjectId,
  storageBucket: extra.firebaseStorageBucket,
  messagingSenderId: extra.firebaseMessagingSenderId,
  appId: extra.firebaseAppId,
};

let _app: FirebaseApp | null = null;
let _auth: Auth | null = null;
let _db: Firestore | null = null;
let _storage: FirebaseStorage | null = null;

if (firebaseConfig.apiKey) {
  _app = initializeApp(firebaseConfig);
  _auth = createAuth(_app);
  _db = getFirestore(_app);
  _storage = getStorage(_app);
  // Connect to Firebase emulators for E2E testing (dev only)
  if (__DEV__ && extra.useFirebaseEmulator && _auth && _db) {
    connectAuthEmulator(_auth, 'http://localhost:9099', { disableWarnings: true });
    connectFirestoreEmulator(_db, 'localhost', 8080);
    if (_storage) connectStorageEmulator(_storage, 'localhost', 9199);
  }

  // Initialize App Check for Vertex AI / Gemini security
  if (__DEV__ && extra.appCheckDebugToken) {
    // Debug provider for development
    initializeAppCheck(_app, {
      provider: new CustomProvider({
        getToken: () =>
          Promise.resolve({
            token: extra.appCheckDebugToken,
            expireTimeMillis: Date.now() + 3600000,
          }),
      }),
      isTokenAutoRefreshEnabled: true,
    });
  } else if (!__DEV__) {
    // Production: use ReCaptcha Enterprise (configure in Firebase console)
    initializeAppCheck(_app, {
      provider: new ReCaptchaEnterpriseProvider(extra.recaptchaSiteKey ?? ''),
      isTokenAutoRefreshEnabled: true,
    });
  }
} else if (__DEV__) {
  console.warn('Firebase credentials not found. Running without backend.');
}

export const isFirebaseConfigured = _app !== null;

// Export the actual instances directly. Firebase SDK functions like doc()
// perform instanceof checks that fail with Proxy wrappers.
// Accessing these when unconfigured will produce runtime errors from Firebase
// itself, which is acceptable since the app can't function without Firebase.
export const auth: Auth = _auth as Auth;
export const db: Firestore = _db as Firestore;
export const storage: FirebaseStorage = _storage as FirebaseStorage;

export default _app;
