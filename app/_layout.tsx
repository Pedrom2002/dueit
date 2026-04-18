// Polyfill Buffer for react-native-quick-crypto and cryptoService
import { Buffer as RNBuffer } from '@craftzdog/react-native-buffer';

import { useEffect, useState } from 'react';
import { useColorScheme, ActivityIndicator, View, Text } from 'react-native';
import { Stack, Redirect, useSegments } from 'expo-router';
import { PaperProvider } from 'react-native-paper';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as Font from 'expo-font';
import Constants from 'expo-constants';
import { sentry as Sentry } from '@/src/utils/sentry';
import { lightTheme, darkTheme, colors, setFontFamilies, getThemes } from '@/src/theme';
import {
  useAuthStore,
  selectUser,
  selectCouple,
  selectIsAuthenticated,
  selectIsLoading,
} from '@/src/stores/authStore';
import { useUIStore } from '@/src/stores/uiStore';
import { useAuthStateListener } from '@/src/hooks/useAuth';
import { useNotifications } from '@/src/hooks/useNotifications';
import { useNetworkListener } from '@/src/hooks/useNetworkState';
import { useOfflineSync } from '@/src/hooks/useOfflineSync';
import { useSubscriptionStore } from '@/src/stores/subscriptionStore';
import { initSubscriptions } from '@/src/services/subscriptionService';
import { QueryProvider } from '@/src/providers/QueryProvider';
import { ErrorBoundary as AppErrorBoundary } from '@/src/components/ErrorBoundary';
import { GlobalSnackbar } from '@/src/components/GlobalSnackbar';
import { UndoSnackbar } from '@/src/components/UndoSnackbar';
import { OfflineBanner } from '@/src/components/OfflineBanner';
import { CelebrationOverlay } from '@/src/components/CelebrationOverlay';
import KeyRecoveryModal from '@/src/components/KeyRecoveryModal';
import { BiometricLockGate } from '@/src/components/BiometricLockGate';
import { ConsentBanner } from '@/src/components/ConsentBanner';
import { useCelebrationStore } from '@/src/stores/celebrationStore';
import { hasKey as hasEncryptionKey } from '@/src/services/cryptoService';
import '@/src/i18n';
import 'react-native-reanimated';
if (typeof globalThis.Buffer === 'undefined') {
  (globalThis as Record<string, unknown>).Buffer = RNBuffer;
}

// Polyfills for @firebase/ai (uses Web APIs not available in React Native)
if (typeof globalThis.DOMException === 'undefined') {
  class DOMException extends Error {
    code: number;
    constructor(message?: string, name?: string) {
      super(message);
      this.name = name ?? 'DOMException';
      this.code = 0;
    }
  }
  globalThis.DOMException = DOMException as unknown as typeof globalThis.DOMException;
}

if (typeof AbortSignal.any !== 'function') {
  AbortSignal.any = (signals: AbortSignal[]): AbortSignal => {
    const controller = new AbortController();
    for (const signal of signals) {
      if (signal.aborted) {
        controller.abort(signal.reason);
        return controller.signal;
      }
      signal.addEventListener('abort', () => controller.abort(signal.reason), { once: true });
    }
    return controller.signal;
  };
}

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

if (Sentry) {
  Sentry.init({
    dsn: Constants.expoConfig?.extra?.sentryDsn ?? '',
    enabled: !__DEV__ && !!Constants.expoConfig?.extra?.sentryDsn,
    tracesSampleRate: 0.2,
    enableAutoSessionTracking: true,
    environment: __DEV__ ? 'development' : 'production',
    // Scrub PII before events leave the device. The logger already scrubs
    // context it sees, but React Native's Sentry SDK auto-captures touch
    // breadcrumbs and some URLs with query params — clean those here.
    beforeSend: (event: Record<string, unknown>) => {
      const user = event.user as Record<string, unknown> | undefined;
      if (user) {
        delete user.email;
        delete user.ip_address;
      }
      const request = event.request as { url?: string } | undefined;
      if (request?.url) {
        request.url = request.url.replace(/[?&](code|token|invite)=[^&]+/gi, '$1=[REDACTED]');
      }
      const breadcrumbs = event.breadcrumbs as { category?: string }[] | undefined;
      if (breadcrumbs) {
        event.breadcrumbs = breadcrumbs.filter((bc) => bc.category !== 'ui.click');
      }
      return event;
    },
  });
}

function AuthGate({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const isLoading = useAuthStore(selectIsLoading);
  const user = useAuthStore(selectUser);
  const hasCompletedOnboarding = useUIStore((s) => s.hasCompletedOnboarding);
  const segments = useSegments();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ marginTop: 12, color: colors.light.textSecondary, fontSize: 14 }}>
          Dueit
        </Text>
      </View>
    );
  }

  // expo-router types `segments` as a narrow tuple, so index-into-1 is an
  // error at compile time even though it's fine at runtime. `at(1)` widens
  // the result to `string | undefined` which is what we actually want here.
  const inAuthGroup = (segments[0] as string | undefined) === '(auth)';
  const currentSubRoute = (segments as unknown as string[]).at(1);

  // Single computed target — state machine approach prevents cascading redirects
  type AuthTarget = '/(auth)/login' | '/(auth)/onboarding' | '/(auth)/pairing' | '/(tabs)' | null;
  let target: AuthTarget = null;

  if (!isAuthenticated) {
    if (!inAuthGroup) target = '/(auth)/login';
  } else if (!hasCompletedOnboarding) {
    if (currentSubRoute !== 'onboarding' && currentSubRoute !== 'pairing') {
      target = '/(auth)/onboarding';
    }
  } else if (!user?.coupleId) {
    if (currentSubRoute !== 'pairing') target = '/(auth)/pairing';
  } else if (inAuthGroup) {
    target = '/(tabs)';
  }

  if (target) {
    return <Redirect href={target} />;
  }

  return <>{children}</>;
}

const moreScreenOptions = {
  headerShown: true,
  title: '' as const,
} as const;

function KeyRecoveryGate() {
  const couple = useAuthStore(selectCouple);
  const user = useAuthStore(selectUser);
  const [dismissed, setDismissed] = useState(false);
  const [keyRestored, setKeyRestored] = useState(false);

  // Show modal only when: user is paired, couple has encryption, but no local key
  const needsRecovery =
    !dismissed &&
    !keyRestored &&
    !!user?.coupleId &&
    !!couple?.coupleSalt &&
    !!couple?.keyVerifier &&
    !hasEncryptionKey(user.coupleId);

  if (!needsRecovery) return null;

  return (
    <KeyRecoveryModal
      visible
      coupleSalt={couple!.coupleSalt!}
      keyVerifier={couple!.keyVerifier!}
      coupleId={user!.coupleId!}
      kdfVersion={couple!.kdfVersion ?? 1}
      onDismiss={() => setDismissed(true)}
      onKeyRestored={() => setKeyRestored(true)}
    />
  );
}

function CelebrationOverlayConnected() {
  const { visible, type, title, subtitle, emoji, dismiss } = useCelebrationStore();
  return (
    <CelebrationOverlay
      visible={visible}
      type={type}
      title={title}
      subtitle={subtitle}
      emoji={emoji}
      onDismiss={dismiss}
    />
  );
}

function RootLayout() {
  const systemColorScheme = useColorScheme();
  const themeMode = useUIStore((s) => s.themeMode);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  const effectiveScheme = themeMode === 'system' ? systemColorScheme : themeMode;
  const isDark = effectiveScheme === 'dark';

  // Use custom-font themes if loaded, otherwise fallback to system font themes
  const themes = fontsLoaded ? getThemes() : { light: lightTheme, dark: darkTheme };
  const theme = isDark ? themes.dark : themes.light;

  // Load custom fonts (non-blocking — app works with system fonts as fallback)
  useEffect(() => {
    (async () => {
      try {
        const fonts = require('@expo-google-fonts/inter');
        await Font.loadAsync({
          'Inter-Regular': fonts.Inter_400Regular,
          'Inter-Medium': fonts.Inter_500Medium,
          'Inter-SemiBold': fonts.Inter_600SemiBold,
        });
        setFontFamilies('Inter-Regular', 'Inter-Medium', 'Inter-SemiBold');
        setFontsLoaded(true);
      } catch {
        // Font not available (e.g. offline first install) — use system font
      }
    })();
  }, []);

  // Initialize Firebase auth state listener and network monitoring
  useAuthStateListener();
  useNotifications();
  useNetworkListener();
  useOfflineSync();

  // Initialize RevenueCat and subscription state after auth
  const currentUser = useAuthStore(selectUser);
  useEffect(() => {
    if (!currentUser?.id) return;
    const apiKey = Constants.expoConfig?.extra?.revenuecatApiKey as string | undefined;
    initSubscriptions(currentUser.id, apiKey)
      .then(() => useSubscriptionStore.getState().refresh())
      .catch(() => {});
  }, [currentUser?.id]);

  const authLoading = useAuthStore((s) => s.isLoading);
  useEffect(() => {
    if (fontsLoaded || !authLoading) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, authLoading]);

  const headerOptions = {
    headerTintColor: theme.colors.primary,
    headerStyle: { backgroundColor: theme.colors.background },
  };

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <SafeAreaProvider>
        <PaperProvider theme={theme}>
          <AppErrorBoundary>
            <QueryProvider>
              <StatusBar style={isDark ? 'light' : 'dark'} animated />
              <OfflineBanner />
              <BiometricLockGate>
                <AuthGate>
                  <Stack
                    screenOptions={{
                      headerShown: false,
                      contentStyle: { backgroundColor: theme.colors.background },
                    }}
                  >
                    <Stack.Screen name="(auth)" />
                    <Stack.Screen name="(tabs)" />
                    <Stack.Screen
                      name="task/[id]"
                      options={{
                        ...moreScreenOptions,
                        ...headerOptions,
                        presentation: 'card',
                      }}
                    />
                    <Stack.Screen
                      name="task/new"
                      options={{
                        ...moreScreenOptions,
                        ...headerOptions,
                        presentation: 'modal',
                      }}
                    />
                    <Stack.Screen
                      name="ai-wizard"
                      options={{
                        ...moreScreenOptions,
                        ...headerOptions,
                        presentation: 'card',
                      }}
                    />
                    <Stack.Screen
                      name="ai-chat"
                      options={{ ...moreScreenOptions, ...headerOptions }}
                    />
                    <Stack.Screen
                      name="ai-menu"
                      options={{ ...moreScreenOptions, ...headerOptions }}
                    />
                    <Stack.Screen
                      name="ai-shopping"
                      options={{ ...moreScreenOptions, ...headerOptions }}
                    />
                    <Stack.Screen
                      name="ai-monthly-insights"
                      options={{ ...moreScreenOptions, ...headerOptions }}
                    />
                    <Stack.Screen
                      name="ai-quarterly-report"
                      options={{ ...moreScreenOptions, ...headerOptions }}
                    />
                    <Stack.Screen name="more" options={{ headerShown: false }} />
                  </Stack>
                </AuthGate>
              </BiometricLockGate>
              <UndoSnackbar />
              <GlobalSnackbar />
              <KeyRecoveryGate />
              <CelebrationOverlayConnected />
              <ConsentBanner />
            </QueryProvider>
          </AppErrorBoundary>
        </PaperProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default Sentry ? Sentry.wrap(RootLayout) : RootLayout;
