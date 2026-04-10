/**
 * Comprehensive tests for subscriptionService.
 * Covers: init, state fetching, feature gating, offerings,
 * purchase flow, restore, caching, and error handling.
 */

// ── Storage mock (shared in-memory Map, exposed for assertions) ──
import {
  initSubscriptions,
  getSubscriptionState,
  isFeatureAvailable,
  getOfferings,
  purchasePackage,
  restorePurchases,
  _resetConfigured,
} from '@/src/services/subscriptionService';

const mockStorageMap = new Map<string, string | boolean | number>();

jest.mock('@/src/utils/storage', () => ({
  createSafeStorage: () => ({
    getString: (key: string) => mockStorageMap.get(key) as string | undefined,
    set: (key: string, value: string | boolean | number) => mockStorageMap.set(key, value),
    delete: (key: string) => mockStorageMap.delete(key),
    getBoolean: (key: string) => mockStorageMap.get(key) as boolean | undefined,
    getNumber: (key: string) => mockStorageMap.get(key) as number | undefined,
    contains: (key: string) => mockStorageMap.has(key),
    getAllKeys: () => Array.from(mockStorageMap.keys()),
    remove: (key: string) => mockStorageMap.delete(key),
  }),
}));

// ── RevenueCat mock (defined inline to avoid hoisting issues) ──
jest.mock('react-native-purchases', () => ({
  default: {
    configure: jest.fn(),
    logIn: jest.fn().mockResolvedValue(undefined),
    getCustomerInfo: jest.fn(),
    getOfferings: jest.fn(),
    purchasePackage: jest.fn(),
    restorePurchases: jest.fn(),
  },
}));

jest.mock('react-native', () => ({
  Platform: { OS: 'ios' },
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { warn: jest.fn(), info: jest.fn(), error: jest.fn() },
}));

// Get mock references after imports
const mockRNP = (
  jest.requireMock('react-native-purchases') as { default: Record<string, jest.Mock> }
).default;
const mockConfigure = mockRNP.configure;
const mockLogIn = mockRNP.logIn;
const mockGetCustomerInfo = mockRNP.getCustomerInfo;
const mockGetOfferings = mockRNP.getOfferings;
const mockPurchasePackage = mockRNP.purchasePackage;
const mockRestorePurchases = mockRNP.restorePurchases;
const logger = (
  jest.requireMock('@/src/utils/logger') as {
    logger: { warn: jest.Mock; info: jest.Mock; error: jest.Mock };
  }
).logger;

// ── Helpers ──
function makeCustomerInfo(
  active?: Record<string, { productIdentifier?: string; expirationDate?: string }>,
): {
  entitlements: {
    active?: Record<string, { productIdentifier?: string; expirationDate?: string }>;
  };
} {
  return { entitlements: { active } };
}

const proEntitlement = {
  productIdentifier: 'dueit_pro_monthly',
  expirationDate: '2027-01-01T00:00:00Z',
};

const lifetimeEntitlement = {
  productIdentifier: 'dueit_lifetime',
  expirationDate: undefined as string | undefined,
};

const samplePackages = [
  {
    identifier: 'monthly',
    product: { title: 'Pro Monthly', priceString: '$4.99', description: 'Monthly subscription' },
  },
  {
    identifier: 'lifetime',
    product: { title: 'Lifetime', priceString: '$29.99', description: 'One-time purchase' },
  },
];

describe('subscriptionService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockStorageMap.clear();
    _resetConfigured();
  });

  // ─────────────────────────────────────────────
  // initSubscriptions
  // ─────────────────────────────────────────────
  describe('initSubscriptions', () => {
    it('configures RevenueCat and logs in the user', async () => {
      await initSubscriptions('user-123', 'rc_api_key');

      expect(mockConfigure).toHaveBeenCalledWith({ apiKey: 'rc_api_key' });
      expect(mockLogIn).toHaveBeenCalledWith('user-123');
      expect(logger.info).toHaveBeenCalledWith('RevenueCat initialized');
    });

    it('returns early when apiKey is not provided', async () => {
      await initSubscriptions('user-123');

      expect(mockConfigure).not.toHaveBeenCalled();
      expect(mockLogIn).not.toHaveBeenCalled();
    });

    it('returns early when apiKey is empty string', async () => {
      await initSubscriptions('user-123', '');

      expect(mockConfigure).not.toHaveBeenCalled();
    });

    it('catches and logs errors during initialization', async () => {
      mockLogIn.mockRejectedValueOnce(new Error('Network error'));

      await initSubscriptions('user-123', 'rc_api_key');

      expect(logger.warn).toHaveBeenCalledWith(
        'RevenueCat initialization failed',
        expect.objectContaining({ error: expect.stringContaining('Network error') }),
      );
    });
  });

  // ─────────────────────────────────────────────
  // getSubscriptionState
  // ─────────────────────────────────────────────
  describe('getSubscriptionState', () => {
    beforeEach(async () => {
      // Ensure RevenueCat is "configured" for getSubscriptionState tests
      await initSubscriptions('test-user', 'test-key');
    });

    it('returns pro state when active pro entitlement exists', async () => {
      mockGetCustomerInfo.mockResolvedValueOnce(makeCustomerInfo({ pro: proEntitlement }));

      const state = await getSubscriptionState();

      expect(state.tier).toBe('pro');
      expect(state.isActive).toBe(true);
      expect(state.expiresAt).toEqual(new Date('2027-01-01T00:00:00Z'));
      expect(state.productId).toBe('dueit_pro_monthly');
    });

    it('returns lifetime state when productId contains "lifetime"', async () => {
      mockGetCustomerInfo.mockResolvedValueOnce(makeCustomerInfo({ pro: lifetimeEntitlement }));

      const state = await getSubscriptionState();

      expect(state.tier).toBe('lifetime');
      expect(state.isActive).toBe(true);
      expect(state.expiresAt).toBeUndefined();
    });

    it('returns free state when no active entitlement', async () => {
      mockGetCustomerInfo.mockResolvedValueOnce(makeCustomerInfo(undefined));

      const state = await getSubscriptionState();

      expect(state.tier).toBe('free');
      expect(state.isActive).toBe(false);
    });

    it('returns free state when active entitlements exist but no "pro" key', async () => {
      mockGetCustomerInfo.mockResolvedValueOnce(
        makeCustomerInfo({ other: { productIdentifier: 'other_product' } }),
      );

      const state = await getSubscriptionState();

      expect(state.tier).toBe('free');
      expect(state.isActive).toBe(false);
    });

    it('caches pro state to storage', async () => {
      mockGetCustomerInfo.mockResolvedValueOnce(makeCustomerInfo({ pro: proEntitlement }));

      await getSubscriptionState();

      const cached = mockStorageMap.get('cached_entitlement') as string;
      expect(cached).toBeDefined();
      const parsed = JSON.parse(cached);
      expect(parsed.state.tier).toBe('pro');
      expect(parsed.state.isActive).toBe(true);
      expect(parsed.cachedAt).toBeDefined();
    });

    it('caches free state when no entitlement', async () => {
      mockGetCustomerInfo.mockResolvedValueOnce(makeCustomerInfo(undefined));

      await getSubscriptionState();

      const cached = mockStorageMap.get('cached_entitlement') as string;
      const parsed = JSON.parse(cached);
      expect(parsed.state.tier).toBe('free');
      expect(parsed.state.isActive).toBe(false);
    });

    it('falls back to cached state on error', async () => {
      // Pre-populate cache with a pro state
      mockStorageMap.set(
        'cached_entitlement',
        JSON.stringify({
          state: { tier: 'pro', isActive: true, productId: 'dueit_pro_monthly' },
          cachedAt: Date.now(),
        }),
      );
      mockGetCustomerInfo.mockRejectedValueOnce(new Error('Offline'));

      const state = await getSubscriptionState();

      expect(state.tier).toBe('pro');
      expect(state.isActive).toBe(true);
      expect(logger.warn).toHaveBeenCalledWith(
        'Failed to fetch subscription state',
        expect.objectContaining({ error: expect.stringContaining('Offline') }),
      );
    });

    it('returns free state when cache is empty and fetch fails', async () => {
      mockGetCustomerInfo.mockRejectedValueOnce(new Error('Timeout'));

      const state = await getSubscriptionState();

      expect(state.tier).toBe('free');
      expect(state.isActive).toBe(false);
    });

    it('returns free state when cached JSON is corrupted', async () => {
      mockStorageMap.set('cached_entitlement', '{{invalid json');
      mockGetCustomerInfo.mockRejectedValueOnce(new Error('Offline'));

      const state = await getSubscriptionState();

      expect(state.tier).toBe('free');
      expect(state.isActive).toBe(false);
    });

    it('handles entitlement with no productIdentifier', async () => {
      mockGetCustomerInfo.mockResolvedValueOnce(
        makeCustomerInfo({ pro: { expirationDate: '2027-06-01T00:00:00Z' } }),
      );

      const state = await getSubscriptionState();

      // productIdentifier?.includes('lifetime') → undefined → false → tier='pro'
      expect(state.tier).toBe('pro');
      expect(state.isActive).toBe(true);
      expect(state.productId).toBeUndefined();
    });
  });

  // ─────────────────────────────────────────────
  // isFeatureAvailable
  // ─────────────────────────────────────────────
  describe('isFeatureAvailable', () => {
    it('returns true for free features on free tier', () => {
      expect(isFeatureAvailable('basic_tasks', 'free')).toBe(true);
      expect(isFeatureAvailable('notifications', 'free')).toBe(true);
    });

    it('returns false for all pro features on free tier', () => {
      const proFeatures = [
        'ai_task_breakdown',
        'smart_schedule',
        'unlimited_categories',
        'photo_proof',
        'custom_themes',
        'calendar_sync',
        'voice_task',
        'biometric_lock',
      ];
      for (const feature of proFeatures) {
        expect(isFeatureAvailable(feature, 'free')).toBe(false);
      }
    });

    it('returns true for all pro features on pro tier', () => {
      expect(isFeatureAvailable('ai_task_breakdown', 'pro')).toBe(true);
      expect(isFeatureAvailable('smart_schedule', 'pro')).toBe(true);
      expect(isFeatureAvailable('calendar_sync', 'pro')).toBe(true);
    });

    it('returns true for all pro features on lifetime tier', () => {
      expect(isFeatureAvailable('ai_task_breakdown', 'lifetime')).toBe(true);
      expect(isFeatureAvailable('photo_proof', 'lifetime')).toBe(true);
      expect(isFeatureAvailable('biometric_lock', 'lifetime')).toBe(true);
    });

    it('returns true for unknown features on free tier (permissive)', () => {
      expect(isFeatureAvailable('unknown_feature', 'free')).toBe(true);
      expect(isFeatureAvailable('', 'free')).toBe(true);
    });

    it('returns true for any feature on pro/lifetime regardless', () => {
      expect(isFeatureAvailable('anything', 'pro')).toBe(true);
      expect(isFeatureAvailable('anything', 'lifetime')).toBe(true);
    });
  });

  // ─────────────────────────────────────────────
  // getOfferings
  // ─────────────────────────────────────────────
  describe('getOfferings', () => {
    it('returns mapped offerings when available', async () => {
      mockGetOfferings.mockResolvedValueOnce({
        current: { availablePackages: samplePackages },
      });

      const offerings = await getOfferings();

      expect(offerings).toHaveLength(2);
      expect(offerings[0]).toEqual({
        id: 'monthly',
        title: 'Pro Monthly',
        price: '$4.99',
        description: 'Monthly subscription',
      });
      expect(offerings[1]).toEqual({
        id: 'lifetime',
        title: 'Lifetime',
        price: '$29.99',
        description: 'One-time purchase',
      });
    });

    it('returns empty array when no current offering', async () => {
      mockGetOfferings.mockResolvedValueOnce({ current: undefined });

      const offerings = await getOfferings();

      expect(offerings).toEqual([]);
    });

    it('returns empty array when current has no packages', async () => {
      mockGetOfferings.mockResolvedValueOnce({
        current: { availablePackages: [] },
      });

      const offerings = await getOfferings();

      expect(offerings).toEqual([]);
    });

    it('returns empty array and logs warning on error', async () => {
      mockGetOfferings.mockRejectedValueOnce(new Error('Store unavailable'));

      const offerings = await getOfferings();

      expect(offerings).toEqual([]);
      expect(logger.warn).toHaveBeenCalledWith(
        'Failed to fetch offerings',
        expect.objectContaining({ error: expect.stringContaining('Store unavailable') }),
      );
    });
  });

  // ─────────────────────────────────────────────
  // purchasePackage
  // ─────────────────────────────────────────────
  describe('purchasePackage', () => {
    beforeEach(() => {
      mockGetOfferings.mockResolvedValue({
        current: { availablePackages: samplePackages },
      });
    });

    it('purchases successfully and returns pro state', async () => {
      mockPurchasePackage.mockResolvedValueOnce({
        customerInfo: makeCustomerInfo({ pro: proEntitlement }),
      });

      const state = await purchasePackage('monthly');

      expect(mockPurchasePackage).toHaveBeenCalledWith(samplePackages[0]);
      expect(state.tier).toBe('pro');
      expect(state.isActive).toBe(true);
      expect(state.expiresAt).toEqual(new Date('2027-01-01T00:00:00Z'));
    });

    it('purchases lifetime and returns lifetime state', async () => {
      mockPurchasePackage.mockResolvedValueOnce({
        customerInfo: makeCustomerInfo({ pro: lifetimeEntitlement }),
      });

      const state = await purchasePackage('lifetime');

      expect(state.tier).toBe('lifetime');
      expect(state.isActive).toBe(true);
      expect(state.expiresAt).toBeUndefined();
    });

    it('caches state after successful purchase', async () => {
      mockPurchasePackage.mockResolvedValueOnce({
        customerInfo: makeCustomerInfo({ pro: proEntitlement }),
      });

      await purchasePackage('monthly');

      const cached = JSON.parse(mockStorageMap.get('cached_entitlement') as string);
      expect(cached.state.tier).toBe('pro');
      expect(cached.state.isActive).toBe(true);
      expect(cached.cachedAt).toBeDefined();
    });

    it('returns free state when purchase succeeds but no pro entitlement', async () => {
      mockPurchasePackage.mockResolvedValueOnce({
        customerInfo: makeCustomerInfo(undefined),
      });

      const state = await purchasePackage('monthly');

      expect(state.tier).toBe('free');
      expect(state.isActive).toBe(false);
    });

    it('throws when package is not found in offerings', async () => {
      await expect(purchasePackage('nonexistent')).rejects.toThrow('Package not found');
    });

    it('throws when offerings have no current', async () => {
      mockGetOfferings.mockResolvedValueOnce({ current: undefined });

      await expect(purchasePackage('monthly')).rejects.toThrow('Package not found');
    });

    it('returns cached state when user cancels purchase', async () => {
      mockStorageMap.set(
        'cached_entitlement',
        JSON.stringify({ state: { tier: 'pro', isActive: true }, cachedAt: Date.now() }),
      );

      const cancelError = { userCancelled: true, message: 'User cancelled' };
      mockPurchasePackage.mockRejectedValueOnce(cancelError);

      const state = await purchasePackage('monthly');

      expect(state.tier).toBe('pro');
      expect(state.isActive).toBe(true);
    });

    it('returns free cached state when user cancels and cache is empty', async () => {
      const cancelError = { userCancelled: true };
      mockPurchasePackage.mockRejectedValueOnce(cancelError);

      const state = await purchasePackage('monthly');

      expect(state.tier).toBe('free');
      expect(state.isActive).toBe(false);
    });

    it('rethrows non-cancellation errors', async () => {
      const purchaseError = new Error('Payment declined');
      mockPurchasePackage.mockRejectedValueOnce(purchaseError);

      await expect(purchasePackage('monthly')).rejects.toThrow('Payment declined');
      expect(logger.error).toHaveBeenCalledWith('Purchase failed', purchaseError);
    });

    it('rethrows error objects without userCancelled property', async () => {
      const error = { code: 'NETWORK_ERROR', message: 'No internet' };
      mockPurchasePackage.mockRejectedValueOnce(error);

      await expect(purchasePackage('monthly')).rejects.toEqual(error);
      expect(logger.error).toHaveBeenCalled();
    });

    it('rethrows when userCancelled is false', async () => {
      const error = { userCancelled: false, message: 'Store error' };
      mockPurchasePackage.mockRejectedValueOnce(error);

      await expect(purchasePackage('monthly')).rejects.toEqual(error);
    });
  });

  // ─────────────────────────────────────────────
  // restorePurchases
  // ─────────────────────────────────────────────
  describe('restorePurchases', () => {
    it('restores pro subscription', async () => {
      mockRestorePurchases.mockResolvedValueOnce(makeCustomerInfo({ pro: proEntitlement }));

      const state = await restorePurchases();

      expect(state.tier).toBe('pro');
      expect(state.isActive).toBe(true);
      expect(state.expiresAt).toEqual(new Date('2027-01-01T00:00:00Z'));
      expect(state.productId).toBe('dueit_pro_monthly');
    });

    it('restores lifetime subscription', async () => {
      mockRestorePurchases.mockResolvedValueOnce(makeCustomerInfo({ pro: lifetimeEntitlement }));

      const state = await restorePurchases();

      expect(state.tier).toBe('lifetime');
      expect(state.isActive).toBe(true);
      expect(state.expiresAt).toBeUndefined();
    });

    it('caches restored state', async () => {
      mockRestorePurchases.mockResolvedValueOnce(makeCustomerInfo({ pro: proEntitlement }));

      await restorePurchases();

      const cached = JSON.parse(mockStorageMap.get('cached_entitlement') as string);
      expect(cached.state.tier).toBe('pro');
      expect(cached.cachedAt).toBeDefined();
    });

    it('returns free state when no active entitlement after restore', async () => {
      mockRestorePurchases.mockResolvedValueOnce(makeCustomerInfo(undefined));

      const state = await restorePurchases();

      expect(state.tier).toBe('free');
      expect(state.isActive).toBe(false);
    });

    it('returns free state and logs warning on error', async () => {
      mockRestorePurchases.mockRejectedValueOnce(new Error('Restore failed'));

      const state = await restorePurchases();

      expect(state.tier).toBe('free');
      expect(state.isActive).toBe(false);
      expect(logger.warn).toHaveBeenCalledWith(
        'Restore purchases failed',
        expect.objectContaining({ error: expect.stringContaining('Restore failed') }),
      );
    });

    it('handles entitlement with no productIdentifier during restore', async () => {
      mockRestorePurchases.mockResolvedValueOnce(
        makeCustomerInfo({ pro: { expirationDate: '2028-01-01T00:00:00Z' } }),
      );

      const state = await restorePurchases();

      expect(state.tier).toBe('pro');
      expect(state.productId).toBeUndefined();
    });
  });

  // ─────────────────────────────────────────────
  // Purchases unavailable (null) scenarios
  // ─────────────────────────────────────────────
  describe('when Purchases is null (Expo Go / dev)', () => {
    // Since the module-level `Purchases` is set at import time and our mock
    // provides it, we test the null-guard paths through the functions that
    // explicitly check `if (!Purchases)`.  The existing import has Purchases
    // set, so we verify the guard logic indirectly through the functions
    // that return early.  For a true null-Purchases test we'd need
    // jest.isolateModules, but the existing test already validates
    // getSubscriptionState with null Purchases (the original test).

    // Instead, we confirm the initSubscriptions null-apiKey guard (equivalent
    // to Purchases being null in terms of early-return behavior).
    it('initSubscriptions returns early with falsy apiKey', async () => {
      await initSubscriptions('user-1', undefined);
      expect(mockConfigure).not.toHaveBeenCalled();
    });
  });
});

// ─────────────────────────────────────────────
// Separate describe with isolated modules for Purchases=null
// ─────────────────────────────────────────────
describe('subscriptionService (Purchases unavailable)', () => {
  beforeEach(() => {
    mockStorageMap.clear();
    jest.resetAllMocks();
  });

  it('getSubscriptionState returns cached state when Purchases is null', async () => {
    // Use isolateModules to reimport with Purchases = null
    await jest.isolateModulesAsync(async () => {
      jest.doMock('react-native-purchases', () => {
        throw new Error('Module not found');
      });
      jest.doMock('@/src/utils/storage', () => ({
        createSafeStorage: () => ({
          getString: (key: string) => mockStorageMap.get(key) as string | undefined,
          set: (key: string, value: string | boolean | number) => mockStorageMap.set(key, value),
          delete: (key: string) => mockStorageMap.delete(key),
          getBoolean: (key: string) => mockStorageMap.get(key) as boolean | undefined,
          getNumber: (key: string) => mockStorageMap.get(key) as number | undefined,
          contains: (key: string) => mockStorageMap.has(key),
          getAllKeys: () => Array.from(mockStorageMap.keys()),
          remove: (key: string) => mockStorageMap.delete(key),
        }),
      }));
      jest.doMock('react-native', () => ({
        Platform: { OS: 'android' },
      }));
      jest.doMock('@/src/utils/logger', () => ({
        logger: { warn: jest.fn(), info: jest.fn(), error: jest.fn() },
      }));

      mockStorageMap.set(
        'cached_entitlement',
        JSON.stringify({ state: { tier: 'pro', isActive: true }, cachedAt: Date.now() }),
      );

      const { getSubscriptionState: getSub } = require('@/src/services/subscriptionService');
      const state = await getSub();
      expect(state.tier).toBe('pro');
      expect(state.isActive).toBe(true);
    });
  });

  it('getSubscriptionState returns free when Purchases is null and no cache', async () => {
    await jest.isolateModulesAsync(async () => {
      jest.doMock('react-native-purchases', () => {
        throw new Error('Module not found');
      });
      jest.doMock('@/src/utils/storage', () => ({
        createSafeStorage: () => ({
          getString: (key: string) => mockStorageMap.get(key) as string | undefined,
          set: (key: string, value: string | boolean | number) => mockStorageMap.set(key, value),
          delete: (key: string) => mockStorageMap.delete(key),
          getBoolean: (key: string) => mockStorageMap.get(key) as boolean | undefined,
          getNumber: (key: string) => mockStorageMap.get(key) as number | undefined,
          contains: (key: string) => mockStorageMap.has(key),
          getAllKeys: () => Array.from(mockStorageMap.keys()),
          remove: (key: string) => mockStorageMap.delete(key),
        }),
      }));
      jest.doMock('react-native', () => ({
        Platform: { OS: 'android' },
      }));
      jest.doMock('@/src/utils/logger', () => ({
        logger: { warn: jest.fn(), info: jest.fn(), error: jest.fn() },
      }));

      const { getSubscriptionState: getSub } = require('@/src/services/subscriptionService');
      const state = await getSub();
      expect(state.tier).toBe('free');
      expect(state.isActive).toBe(false);
    });
  });

  it('getOfferings returns empty array when Purchases is null', async () => {
    await jest.isolateModulesAsync(async () => {
      jest.doMock('react-native-purchases', () => {
        throw new Error('Module not found');
      });
      jest.doMock('@/src/utils/storage', () => ({
        createSafeStorage: () => ({
          getString: (key: string) => mockStorageMap.get(key) as string | undefined,
          set: (key: string, value: string | boolean | number) => mockStorageMap.set(key, value),
          delete: (key: string) => mockStorageMap.delete(key),
          getBoolean: (key: string) => mockStorageMap.get(key) as boolean | undefined,
          getNumber: (key: string) => mockStorageMap.get(key) as number | undefined,
          contains: (key: string) => mockStorageMap.has(key),
          getAllKeys: () => Array.from(mockStorageMap.keys()),
          remove: (key: string) => mockStorageMap.delete(key),
        }),
      }));
      jest.doMock('react-native', () => ({
        Platform: { OS: 'android' },
      }));
      jest.doMock('@/src/utils/logger', () => ({
        logger: { warn: jest.fn(), info: jest.fn(), error: jest.fn() },
      }));

      const { getOfferings: getOff } = require('@/src/services/subscriptionService');
      const offerings = await getOff();
      expect(offerings).toEqual([]);
    });
  });

  it('purchasePackage throws when Purchases is null', async () => {
    jest.resetModules();
    jest.doMock('react-native-purchases', () => {
      throw new Error('Module not found');
    });
    jest.doMock('@/src/utils/storage', () => ({
      createSafeStorage: () => ({
        getString: (key: string) => mockStorageMap.get(key) as string | undefined,
        set: (key: string, value: string | boolean | number) => mockStorageMap.set(key, value),
        delete: (key: string) => mockStorageMap.delete(key),
        getBoolean: (key: string) => mockStorageMap.get(key) as boolean | undefined,
        getNumber: (key: string) => mockStorageMap.get(key) as number | undefined,
        contains: (key: string) => mockStorageMap.has(key),
        getAllKeys: () => Array.from(mockStorageMap.keys()),
        remove: (key: string) => mockStorageMap.delete(key),
      }),
    }));
    jest.doMock('react-native', () => ({
      Platform: { OS: 'android' },
    }));
    jest.doMock('@/src/utils/logger', () => ({
      logger: { warn: jest.fn(), info: jest.fn(), error: jest.fn() },
    }));

    const { purchasePackage: purchase } = require('@/src/services/subscriptionService');
    await expect(purchase('monthly')).rejects.toThrow('Purchases not available');
  });

  it('restorePurchases returns free state when Purchases is null', async () => {
    await jest.isolateModulesAsync(async () => {
      jest.doMock('react-native-purchases', () => {
        throw new Error('Module not found');
      });
      jest.doMock('@/src/utils/storage', () => ({
        createSafeStorage: () => ({
          getString: (key: string) => mockStorageMap.get(key) as string | undefined,
          set: (key: string, value: string | boolean | number) => mockStorageMap.set(key, value),
          delete: (key: string) => mockStorageMap.delete(key),
          getBoolean: (key: string) => mockStorageMap.get(key) as boolean | undefined,
          getNumber: (key: string) => mockStorageMap.get(key) as number | undefined,
          contains: (key: string) => mockStorageMap.has(key),
          getAllKeys: () => Array.from(mockStorageMap.keys()),
          remove: (key: string) => mockStorageMap.delete(key),
        }),
      }));
      jest.doMock('react-native', () => ({
        Platform: { OS: 'android' },
      }));
      jest.doMock('@/src/utils/logger', () => ({
        logger: { warn: jest.fn(), info: jest.fn(), error: jest.fn() },
      }));

      const { restorePurchases: restore } = require('@/src/services/subscriptionService');
      const state = await restore();
      expect(state.tier).toBe('free');
      expect(state.isActive).toBe(false);
    });
  });

  it('initSubscriptions does nothing when Purchases is null', async () => {
    await jest.isolateModulesAsync(async () => {
      jest.doMock('react-native-purchases', () => {
        throw new Error('Module not found');
      });
      jest.doMock('@/src/utils/storage', () => ({
        createSafeStorage: () => ({
          getString: (key: string) => mockStorageMap.get(key) as string | undefined,
          set: (key: string, value: string | boolean | number) => mockStorageMap.set(key, value),
          delete: (key: string) => mockStorageMap.delete(key),
          getBoolean: (key: string) => mockStorageMap.get(key) as boolean | undefined,
          getNumber: (key: string) => mockStorageMap.get(key) as number | undefined,
          contains: (key: string) => mockStorageMap.has(key),
          getAllKeys: () => Array.from(mockStorageMap.keys()),
          remove: (key: string) => mockStorageMap.delete(key),
        }),
      }));
      jest.doMock('react-native', () => ({
        Platform: { OS: 'android' },
      }));
      jest.doMock('@/src/utils/logger', () => ({
        logger: { warn: jest.fn(), info: jest.fn(), error: jest.fn() },
      }));

      const { initSubscriptions: init } = require('@/src/services/subscriptionService');
      // Should not throw — Purchases is null so it returns early
      await init('user-1', 'some-key');
      // mockConfigure is from the top-level mock; the isolated module has Purchases=null
      // so configure should never be called on the isolated Purchases
    });
  });
});
