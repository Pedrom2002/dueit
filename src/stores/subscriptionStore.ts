import { AppState } from 'react-native';
import { create } from 'zustand';
import {
  getSubscriptionState,
  isFeatureAvailable,
  type SubscriptionState,
  type SubscriptionTier,
} from '@/src/services/subscriptionService';
import { logger } from '@/src/utils/logger';

interface SubscriptionStore extends SubscriptionState {
  isLoading: boolean;
  refresh: () => Promise<void>;
  checkFeature: (feature: string) => boolean;
}

export const useSubscriptionStore = create<SubscriptionStore>((set, get) => ({
  tier: 'free' as SubscriptionTier,
  isActive: false,
  isLoading: true,

  refresh: async () => {
    set({ isLoading: true });
    const state = await getSubscriptionState();
    set({ ...state, isLoading: false });
  },

  checkFeature: (feature: string) => {
    return isFeatureAvailable(feature, get().tier);
  },
}));

// Refresh subscription when app returns to foreground
AppState.addEventListener('change', (nextState) => {
  if (nextState === 'active') {
    useSubscriptionStore
      .getState()
      .refresh()
      .catch((err) => {
        logger.warn('Subscription refresh on foreground failed', err);
      });
  }
});
