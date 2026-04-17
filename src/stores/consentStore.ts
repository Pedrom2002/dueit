import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { createSafeStorage } from '@/src/utils/storage';

/**
 * Explicit consent tracking required by GDPR + App Store nutrition labels.
 * Persisted to MMKV so it survives restarts.
 */

interface ConsentState {
  hasDecided: boolean;
  hasAnalyticsConsent: boolean;
  hasCrashConsent: boolean;
  decidedAt: number | null;
  grantAll(): void;
  denyAll(): void;
  setAnalytics(v: boolean): void;
  setCrash(v: boolean): void;
  reset(): void;
}

const storage = createSafeStorage({ id: 'dueit-consent' });

const storageAdapter = {
  getItem: (key: string) => storage.getString(key) ?? null,
  setItem: (key: string, value: string) => storage.set(key, value),
  removeItem: (key: string) => storage.delete(key),
};

export const useConsentStore = create<ConsentState>()(
  persist(
    (set) => ({
      hasDecided: false,
      hasAnalyticsConsent: false,
      hasCrashConsent: true, // Crash reports default to on (no PII collected).
      decidedAt: null,
      grantAll: () =>
        set({
          hasDecided: true,
          hasAnalyticsConsent: true,
          hasCrashConsent: true,
          decidedAt: Date.now(),
        }),
      denyAll: () =>
        set({
          hasDecided: true,
          hasAnalyticsConsent: false,
          hasCrashConsent: false,
          decidedAt: Date.now(),
        }),
      setAnalytics: (v) =>
        set((s) => ({
          hasAnalyticsConsent: v,
          hasDecided: true,
          decidedAt: s.decidedAt ?? Date.now(),
        })),
      setCrash: (v) =>
        set((s) => ({
          hasCrashConsent: v,
          hasDecided: true,
          decidedAt: s.decidedAt ?? Date.now(),
        })),
      reset: () =>
        set({
          hasDecided: false,
          hasAnalyticsConsent: false,
          hasCrashConsent: true,
          decidedAt: null,
        }),
    }),
    {
      name: 'consent-v1',
      storage: createJSONStorage(() => storageAdapter),
    },
  ),
);
