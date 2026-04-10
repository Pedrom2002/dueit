import type { TFunction } from 'i18next';

// ---------------------------------------------------------------------------
// Service error codes (typed union instead of loose strings)
// ---------------------------------------------------------------------------

/** All known service error codes as a discriminated union. */
export type ServiceErrorCode =
  | 'INVALID_CODE'
  | 'ALREADY_PAIRED'
  | 'SELF_PAIR'
  | 'RATE_LIMITED'
  | 'CODE_EXPIRED'
  | 'UNAUTHORIZED'
  | 'ENCRYPTION_KEY_UNAVAILABLE'
  | 'TASK_NOT_FOUND'
  | 'COUPLE_NOT_FOUND'
  | 'QUOTA_EXCEEDED'
  | 'NETWORK_ERROR'
  | 'TIMEOUT'
  | 'INTERNAL_ERROR'
  | 'INVALID_STATE'
  | 'FEATURE_DISABLED'
  | 'CIRCUIT_OPEN';

/**
 * Custom error class for service-layer errors.
 * Carries a typed `code` for programmatic handling and maps to i18n keys.
 */
export class ServiceError extends Error {
  readonly code: ServiceErrorCode;

  constructor(code: ServiceErrorCode, message?: string) {
    super(message ?? code);
    this.name = 'ServiceError';
    this.code = code;
  }
}

// ---------------------------------------------------------------------------
// Error code → i18n key maps
// ---------------------------------------------------------------------------

/** Known Firebase Auth error codes mapped to i18n keys. */
const AUTH_ERROR_MAP: Record<string, string> = {
  'auth/invalid-credential': 'auth.invalidCredentials',
  'auth/user-not-found': 'auth.invalidCredentials',
  'auth/wrong-password': 'auth.invalidCredentials',
  'auth/email-already-in-use': 'auth.emailInUse',
  'auth/weak-password': 'auth.weakPassword',
  'auth/invalid-email': 'auth.invalidEmail',
  'auth/too-many-requests': 'auth.tooManyRequests',
};

/** Known service error codes mapped to i18n keys. */
const SERVICE_ERROR_MAP: Record<ServiceErrorCode, string> = {
  INVALID_CODE: 'pairing.invalidCode',
  ALREADY_PAIRED: 'pairing.alreadyPaired',
  SELF_PAIR: 'pairing.invalidCode',
  RATE_LIMITED: 'nudge.limitReached',
  CODE_EXPIRED: 'pairing.codeExpired',
  UNAUTHORIZED: 'errors.unauthorized',
  ENCRYPTION_KEY_UNAVAILABLE: 'errors.encryptionUnavailable',
  TASK_NOT_FOUND: 'errors.notFound',
  COUPLE_NOT_FOUND: 'errors.notFound',
  QUOTA_EXCEEDED: 'errors.quotaExceeded',
  NETWORK_ERROR: 'errors.networkError',
  TIMEOUT: 'errors.timeout',
  INTERNAL_ERROR: 'errors.internalError',
  INVALID_STATE: 'errors.invalidState',
  FEATURE_DISABLED: 'errors.featureDisabled',
  CIRCUIT_OPEN: 'errors.circuitOpen',
};

// ---------------------------------------------------------------------------
// Error translation helpers
// ---------------------------------------------------------------------------

/** Extracts a Firebase error code from an unknown error. */
export function getFirebaseErrorCode(error: unknown): string | undefined {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    return (error as { code: string }).code;
  }
  return undefined;
}

/** Translates a Firebase Auth error into a user-facing i18n message. */
export function getAuthErrorMessage(error: unknown, t: TFunction): string {
  const code = getFirebaseErrorCode(error);
  if (code && AUTH_ERROR_MAP[code]) {
    return t(AUTH_ERROR_MAP[code]);
  }
  return t('errors.generic');
}

/** Translates a service error (e.g., couple, nudge) into a user-facing i18n message. */
export function getServiceErrorMessage(error: unknown, t: TFunction): string {
  if (error instanceof ServiceError) {
    return t(SERVICE_ERROR_MAP[error.code]);
  }
  // Backwards compat: match plain Error messages against known codes
  if (error instanceof Error && error.message in SERVICE_ERROR_MAP) {
    return t(SERVICE_ERROR_MAP[error.message as ServiceErrorCode]);
  }
  return t('errors.generic');
}
