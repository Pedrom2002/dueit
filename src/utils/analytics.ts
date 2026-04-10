/**
 * Lightweight analytics tracker for business events.
 * Routes events to Sentry breadcrumbs in production.
 * Can be extended to Firebase Analytics or Mixpanel later.
 */
import { logger } from './logger';

type AnalyticsEvent =
  | 'task_created'
  | 'task_completed'
  | 'task_deleted'
  | 'task_snoozed'
  | 'couple_paired'
  | 'couple_created'
  | 'ai_feature_used'
  | 'ai_quick_add'
  | 'ai_chat_message'
  | 'shopping_item_added'
  | 'note_created'
  | 'event_created'
  | 'export_data'
  | 'delete_account'
  | 'subscription_started'
  | 'subscription_restored'
  | 'onboarding_completed'
  | 'language_changed'
  | 'theme_changed'
  | 'notification_action'
  | 'offline_sync_completed'
  | 'app_opened';

interface EventProperties {
  [key: string]: string | number | boolean | undefined;
}

const eventCounts = new Map<string, number>();

export function trackEvent(event: AnalyticsEvent, properties?: EventProperties): void {
  // Count for rate limiting / dedup
  const count = (eventCounts.get(event) ?? 0) + 1;
  eventCounts.set(event, count);

  // Log as breadcrumb (goes to Sentry in production)
  logger.info(`[analytics] ${event}`, { ...properties, _count: count });
}

export function getEventCount(event: AnalyticsEvent): number {
  return eventCounts.get(event) ?? 0;
}

export function resetEventCounts(): void {
  eventCounts.clear();
}
