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

const EAS_PROJECT_ID = 'ff06475b-f926-43cc-b59b-d0e68d11c6b3';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Dueit',
  // Slug is tied to the EAS project; keep torg-app (commit 0440dc6 aligned it).
  slug: 'torg-app',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: 'dueit',
  userInterfaceStyle: 'automatic',
  splash: {
    image: './assets/images/splash-icon.png',
    resizeMode: 'contain',
    backgroundColor: '#F8FAFC',
    dark: {
      image: './assets/images/splash-icon.png',
      resizeMode: 'contain',
      backgroundColor: '#0F172A',
    },
  },
  runtimeVersion: { policy: 'appVersion' },
  updates: {
    url: `https://u.expo.dev/${EAS_PROJECT_ID}`,
    fallbackToCacheTimeout: 0,
    checkAutomatically: 'ON_LOAD',
  },
  assetBundlePatterns: ['**/*'],
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.dueit.app',
    // Universal Links: requires an apple-app-site-association file served from dueit.app
    // See docs/DEPLOY.md § Universal Links for the expected JSON payload.
    associatedDomains: ['applinks:dueit.app', 'applinks:www.dueit.app'],
    config: {
      usesNonExemptEncryption: false,
    },
    infoPlist: {
      NSCameraUsageDescription:
        'Dueit needs camera access to attach photo proofs to completed tasks.',
      NSPhotoLibraryUsageDescription:
        'Dueit needs photo library access to select photo proofs for tasks.',
      NSPhotoLibraryAddUsageDescription:
        'Dueit saves shared task photos to your library when you export them.',
      NSCalendarsUsageDescription:
        'Dueit syncs your shared tasks and events with the device calendar so both partners can see them.',
      NSCalendarsFullAccessUsageDescription:
        'Dueit syncs your shared tasks and events with the device calendar so both partners can see them.',
      NSContactsUsageDescription:
        'Dueit uses your contacts only if you choose to invite a partner by contact.',
      NSFaceIDUsageDescription:
        'Dueit uses Face ID to unlock the app and keep your shared household data private.',
      NSUserTrackingUsageDescription:
        'Allow tracking so Dueit can deliver relevant tips and improve the experience. You can change this in Settings at any time.',
      NSLocationWhenInUseUsageDescription:
        'Dueit uses your location only if you enable location-based reminders.',
      ITSAppUsesNonExemptEncryption: false,
      CFBundleAllowMixedLocalizations: true,
    },
    privacyManifests: {
      NSPrivacyTracking: false,
      NSPrivacyTrackingDomains: [],
      NSPrivacyCollectedDataTypes: [
        {
          NSPrivacyCollectedDataType: 'NSPrivacyCollectedDataTypeEmailAddress',
          NSPrivacyCollectedDataTypeLinked: true,
          NSPrivacyCollectedDataTypeTracking: false,
          NSPrivacyCollectedDataTypePurposes: ['NSPrivacyCollectedDataTypePurposeAppFunctionality'],
        },
        {
          NSPrivacyCollectedDataType: 'NSPrivacyCollectedDataTypeName',
          NSPrivacyCollectedDataTypeLinked: true,
          NSPrivacyCollectedDataTypeTracking: false,
          NSPrivacyCollectedDataTypePurposes: ['NSPrivacyCollectedDataTypePurposeAppFunctionality'],
        },
        {
          NSPrivacyCollectedDataType: 'NSPrivacyCollectedDataTypePhotosorVideos',
          NSPrivacyCollectedDataTypeLinked: true,
          NSPrivacyCollectedDataTypeTracking: false,
          NSPrivacyCollectedDataTypePurposes: ['NSPrivacyCollectedDataTypePurposeAppFunctionality'],
        },
        {
          NSPrivacyCollectedDataType: 'NSPrivacyCollectedDataTypeCrashData',
          NSPrivacyCollectedDataTypeLinked: false,
          NSPrivacyCollectedDataTypeTracking: false,
          NSPrivacyCollectedDataTypePurposes: ['NSPrivacyCollectedDataTypePurposeAppFunctionality'],
        },
        {
          NSPrivacyCollectedDataType: 'NSPrivacyCollectedDataTypePerformanceData',
          NSPrivacyCollectedDataTypeLinked: false,
          NSPrivacyCollectedDataTypeTracking: false,
          NSPrivacyCollectedDataTypePurposes: ['NSPrivacyCollectedDataTypePurposeAnalytics'],
        },
      ],
      NSPrivacyAccessedAPITypes: [
        {
          NSPrivacyAccessedAPIType: 'NSPrivacyAccessedAPICategoryUserDefaults',
          NSPrivacyAccessedAPITypeReasons: ['CA92.1'],
        },
        {
          NSPrivacyAccessedAPIType: 'NSPrivacyAccessedAPICategoryFileTimestamp',
          NSPrivacyAccessedAPITypeReasons: ['C617.1'],
        },
        {
          NSPrivacyAccessedAPIType: 'NSPrivacyAccessedAPICategorySystemBootTime',
          NSPrivacyAccessedAPITypeReasons: ['35F9.1'],
        },
        {
          NSPrivacyAccessedAPIType: 'NSPrivacyAccessedAPICategoryDiskSpace',
          NSPrivacyAccessedAPITypeReasons: ['E174.1'],
        },
      ],
    },
  },
  android: {
    adaptiveIcon: {
      backgroundColor: '#F8FAFC',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    package: 'com.dueit.app',
    permissions: [
      'android.permission.CAMERA',
      'android.permission.READ_MEDIA_IMAGES',
      'android.permission.READ_EXTERNAL_STORAGE',
      'android.permission.READ_CALENDAR',
      'android.permission.WRITE_CALENDAR',
      'android.permission.POST_NOTIFICATIONS',
      'android.permission.USE_BIOMETRIC',
      'android.permission.USE_FINGERPRINT',
      'android.permission.VIBRATE',
      'android.permission.INTERNET',
    ],
    blockedPermissions: [
      'android.permission.ACCESS_COARSE_LOCATION',
      'android.permission.ACCESS_FINE_LOCATION',
      'android.permission.RECORD_AUDIO',
    ],
    intentFilters: [
      {
        action: 'VIEW',
        autoVerify: true,
        data: [
          { scheme: 'https', host: 'dueit.app', pathPrefix: '/invite' },
          { scheme: 'https', host: 'dueit.app', pathPrefix: '/task' },
          { scheme: 'https', host: 'www.dueit.app', pathPrefix: '/invite' },
        ],
        category: ['BROWSABLE', 'DEFAULT'],
      },
    ],
  },
  web: {
    bundler: 'metro',
    output: 'single',
    favicon: './assets/images/favicon.png',
  },
  plugins: [
    'expo-router',
    [
      'expo-notifications',
      {
        icon: './assets/images/android-icon-monochrome.png',
        color: '#6366F1',
        defaultChannel: 'default',
        sounds: [],
      },
    ],
    'expo-image',
    'expo-font',
    [
      'expo-image-picker',
      {
        photosPermission: 'Dueit needs photo library access to select photo proofs for tasks.',
        cameraPermission: 'Dueit needs camera access to attach photo proofs to completed tasks.',
      },
    ],
    [
      'expo-calendar',
      {
        calendarPermission: 'Dueit syncs your shared tasks and events with the device calendar.',
      },
    ],
    [
      'expo-local-authentication',
      {
        faceIDPermission:
          'Dueit uses Face ID to unlock the app and keep your shared household data private.',
      },
    ],
    [
      'expo-tracking-transparency',
      {
        userTrackingPermission:
          'Allow tracking so Dueit can deliver relevant tips and improve the experience.',
      },
    ],
    [
      'expo-splash-screen',
      {
        backgroundColor: '#F8FAFC',
        image: './assets/images/splash-icon.png',
        imageWidth: 200,
        dark: {
          backgroundColor: '#0F172A',
        },
      },
    ],
    [
      '@sentry/react-native/expo',
      {
        organization: process.env.SENTRY_ORG ?? '',
        project: process.env.SENTRY_PROJECT ?? '',
        // SENTRY_AUTH_TOKEN is read from the environment during EAS build.
      },
    ],
  ],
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
    revenueCatApiKeyIos: process.env.REVENUECAT_API_KEY_IOS ?? '',
    revenueCatApiKeyAndroid: process.env.REVENUECAT_API_KEY_ANDROID ?? '',
    analyticsEnabled: process.env.ANALYTICS_ENABLED === 'true',
    eas: {
      projectId: EAS_PROJECT_ID,
    },
  },
});
