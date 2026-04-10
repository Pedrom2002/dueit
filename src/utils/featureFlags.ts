import { createSafeStorage } from './storage';

const flagStorage = createSafeStorage({ id: 'dueit-feature-flags' });

type FeatureFlag =
  | 'ai_enabled'
  | 'ai_chat_enabled'
  | 'notifications_enabled'
  | 'encryption_enabled'
  | 'offline_sync_enabled';

const DEFAULTS: Record<FeatureFlag, boolean> = {
  ai_enabled: true,
  ai_chat_enabled: true,
  notifications_enabled: true,
  encryption_enabled: true,
  offline_sync_enabled: true,
};

const FLAG_PREFIX = 'feature_flag:';

export function isFeatureEnabled(flag: FeatureFlag): boolean {
  const stored = flagStorage.getString(`${FLAG_PREFIX}${flag}`);
  if (stored !== undefined) return stored === 'true';
  return DEFAULTS[flag];
}

export function setFeatureFlag(flag: FeatureFlag, enabled: boolean): void {
  flagStorage.set(`${FLAG_PREFIX}${flag}`, String(enabled));
}

export function resetFeatureFlags(): void {
  for (const flag of Object.keys(DEFAULTS) as FeatureFlag[]) {
    flagStorage.delete(`${FLAG_PREFIX}${flag}`);
  }
}
