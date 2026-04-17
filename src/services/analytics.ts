/**
 * Minimal, provider-agnostic analytics wrapper.
 *
 * - All events are gated by `useConsentStore.hasAnalyticsConsent`.
 * - In development and when no consent is granted, events are stored in an
 *   in-memory ring buffer for debugging via `getBufferedEvents()`.
 * - To plug in Firebase Analytics / PostHog / Mixpanel, implement the
 *   `AnalyticsSink` interface and call `registerAnalyticsSink()` once at
 *   app bootstrap.
 */
import Constants from 'expo-constants';
import { logger } from '@/src/utils/logger';
import { useConsentStore } from '@/src/stores/consentStore';

export interface AnalyticsEvent {
  name: string;
  params?: Record<string, string | number | boolean | null | undefined>;
  timestamp: number;
}

export interface AnalyticsSink {
  logEvent(event: AnalyticsEvent): void | Promise<void>;
  setUserId(userId: string | null): void | Promise<void>;
  setUserProperty(key: string, value: string | null): void | Promise<void>;
}

let sink: AnalyticsSink | null = null;

const BUFFER_LIMIT = 200;
const buffer: AnalyticsEvent[] = [];

export function registerAnalyticsSink(newSink: AnalyticsSink): void {
  sink = newSink;
}

function isEnabled(): boolean {
  const extra = Constants.expoConfig?.extra as Record<string, unknown> | undefined;
  const flag = extra?.analyticsEnabled === true || extra?.analyticsEnabled === 'true';
  if (!flag) return false;
  return useConsentStore.getState().hasAnalyticsConsent;
}

export function trackEvent(name: string, params?: AnalyticsEvent['params']): void {
  const event: AnalyticsEvent = { name, params, timestamp: Date.now() };

  if (__DEV__) {
    logger.info('analytics.trackEvent', { event: JSON.stringify(event) });
  }

  buffer.push(event);
  if (buffer.length > BUFFER_LIMIT) buffer.splice(0, buffer.length - BUFFER_LIMIT);

  if (!isEnabled() || !sink) return;

  try {
    void sink.logEvent(event);
  } catch (err) {
    logger.warn('analytics sink threw', { error: String(err) });
  }
}

export function setUserId(userId: string | null): void {
  if (!isEnabled() || !sink) return;
  try {
    void sink.setUserId(userId);
  } catch (err) {
    logger.warn('analytics setUserId threw', { error: String(err) });
  }
}

export function setUserProperty(key: string, value: string | null): void {
  if (!isEnabled() || !sink) return;
  try {
    void sink.setUserProperty(key, value);
  } catch (err) {
    logger.warn('analytics setUserProperty threw', { error: String(err) });
  }
}

/** Dev/debug helper: see last N events in memory. */
export function getBufferedEvents(): readonly AnalyticsEvent[] {
  return buffer;
}
