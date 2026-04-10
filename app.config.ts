import { ExpoConfig, ConfigContext } from 'expo/config';

// Validate required Firebase config in production builds
const REQUIRED_FIREBASE_VARS = [
  'FIREBASE_API_KEY',
  'FIREBASE_AUTH_DOMAIN',
  'FIREBASE_PROJECT_ID',
  'FIREBASE_APP_ID',
] as const;

if (process.env.NODE_ENV === 'production' || process.env.EAS_BUILD === 'true') {
  for (const envVar of REQUIRED_FIREBASE_VARS) {
    if (!process.env[envVar]) {
      console.warn(`[app.config] WARNING: ${envVar} is not set. Firebase will not work correctly.`);
    }
  }
  if (!process.env.ENCRYPTION_PEPPER || process.env.ENCRYPTION_PEPPER.length < 32) {
    throw new Error(
      '[app.config] ENCRYPTION_PEPPER must be set (min 32 chars) for production builds. Generate with: openssl rand -hex 16',
    );
  }
}

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Dueit',
  slug: 'dueit-app',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: 'dueit',
  userInterfaceStyle: 'automatic',
  splash: {
    image: './assets/images/splash-icon.png',
    resizeMode: 'contain',
    backgroundColor: '#F8FAFC',
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.dueit.app',
  },
  android: {
    adaptiveIcon: {
      backgroundColor: '#F8FAFC',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    package: 'com.dueit.app',
  },
  web: {
    bundler: 'metro',
    output: 'single',
    favicon: './assets/images/favicon.png',
  },
  plugins: ['expo-router', 'expo-notifications', 'expo-image'],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    firebaseApiKey: process.env.FIREBASE_API_KEY ?? '',
    firebaseAuthDomain: process.env.FIREBASE_AUTH_DOMAIN ?? '',
    firebaseProjectId: process.env.FIREBASE_PROJECT_ID ?? '',
    firebaseStorageBucket: process.env.FIREBASE_STORAGE_BUCKET ?? '',
    firebaseMessagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID ?? '',
    firebaseAppId: process.env.FIREBASE_APP_ID ?? '',
    sentryDsn: process.env.SENTRY_DSN ?? '',
    useFirebaseEmulator: process.env.USE_FIREBASE_EMULATOR === 'true',
    appCheckDebugToken: process.env.FIREBASE_APPCHECK_DEBUG_TOKEN ?? '',
    recaptchaSiteKey: process.env.RECAPTCHA_SITE_KEY ?? '',
    encryptionPepper: process.env.ENCRYPTION_PEPPER ?? '',
    eas: {
      projectId: 'ff06475b-f926-43cc-b59b-d0e68d11c6b3',
    },
  },
});
