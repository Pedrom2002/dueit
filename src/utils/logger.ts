/**
 * Centralized logging utility for production-ready error tracking.
 * In development, logs to console. In production, sends to Sentry if available.
 *
 * Usage:
 *   logger.error('Failed to create task', error, { taskId: '...' });
 *   logger.warn('Slow query detected', { queryTime: 500 });
 *   logger.info('User logged in', { userId: '...' });
 */

import { sentry as Sentry } from './sentry';

type LogLevel = 'info' | 'warn' | 'error';

interface LogContext {
  [key: string]: unknown;
}

// PII patterns to scrub from log context before sending to Sentry
const PII_KEYS = new Set(['email', 'password', 'inviteCode', 'token', 'fcmToken', 'apiKey']);

function scrubPII(context: LogContext | undefined): LogContext | undefined {
  if (!context) return context;
  const scrubbed: LogContext = {};
  for (const [key, value] of Object.entries(context)) {
    if (PII_KEYS.has(key)) {
      scrubbed[key] = '[REDACTED]';
    } else if (typeof value === 'string' && value.includes('@')) {
      scrubbed[key] = '[REDACTED_EMAIL]';
    } else {
      scrubbed[key] = value;
    }
  }
  return scrubbed;
}

function formatMessage(level: LogLevel, message: string, context?: LogContext): string {
  const timestamp = new Date().toISOString();
  const ctx = context ? ` ${JSON.stringify(context)}` : '';
  return `[${timestamp}] [${level.toUpperCase()}] ${message}${ctx}`;
}

/** Logs an informational message. */
function info(message: string, context?: LogContext): void {
  if (__DEV__) {
    console.log(formatMessage('info', message, context));
  }
  if (!__DEV__ && Sentry) {
    Sentry.addBreadcrumb({
      category: 'app',
      message,
      level: 'info',
      data: scrubPII(context),
    });
  }
}

/** Logs a warning message. Accepts an optional error or context object. */
function warn(message: string, errOrContext?: unknown): void {
  const context: LogContext | undefined =
    errOrContext instanceof Error
      ? { errorMessage: errOrContext.message }
      : typeof errOrContext === 'object' && errOrContext !== null
        ? (errOrContext as LogContext)
        : errOrContext !== undefined
          ? { detail: String(errOrContext) }
          : undefined;

  if (__DEV__) {
    console.warn(formatMessage('warn', message, context));
  }
  if (!__DEV__ && Sentry) {
    Sentry.captureMessage(message, {
      level: 'warning',
      extra: scrubPII(context),
    });
  }
}

/** Logs an error with optional Error object and context. */
function error(message: string, err?: unknown, context?: LogContext): void {
  const errorMessage = err instanceof Error ? err.message : String(err ?? '');
  const errorStack = err instanceof Error ? err.stack : undefined;

  if (__DEV__) {
    console.error(formatMessage('error', message, { ...context, errorMessage, errorStack }));
  }
  if (!__DEV__ && Sentry) {
    const scrubbedContext = scrubPII(context);
    if (err instanceof Error) {
      Sentry.captureException(err, { extra: { message, ...scrubbedContext } });
    } else {
      Sentry.captureMessage(message, {
        level: 'error',
        extra: { ...scrubbedContext, errorMessage },
      });
    }
  }
}

export const logger = { info, warn, error } as const;

export function measureAsync<T>(label: string, fn: () => Promise<T>): Promise<T> {
  const start = Date.now();
  return fn().then(
    (result) => {
      const duration = Date.now() - start;
      if (duration > 1000) {
        logger.warn(`Slow operation: ${label}`, { durationMs: duration });
      }
      return result;
    },
    (error) => {
      const duration = Date.now() - start;
      logger.error(`Failed operation: ${label}`, { durationMs: duration, error });
      throw error;
    },
  );
}
