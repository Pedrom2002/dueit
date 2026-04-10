/**
 * Optional Sentry module loader.
 * Centralizes the try/catch pattern for @sentry/react-native
 * which may not be available in Expo Go.
 */

interface SentryLike {
  init: (options: Record<string, unknown>) => void;
  captureException: (err: unknown, context?: Record<string, unknown>) => void;
  captureMessage: (message: string, context?: Record<string, unknown>) => void;
  addBreadcrumb: (breadcrumb: Record<string, unknown>) => void;
  setUser: (user: Record<string, unknown> | null) => void;
  wrap: <T>(component: T) => T;
}

let _sentry: SentryLike | null = null;
try {
  _sentry = require('@sentry/react-native');
} catch {
  // Sentry not available (e.g. Expo Go) — graceful no-op
}

export const sentry: SentryLike | null = _sentry;
