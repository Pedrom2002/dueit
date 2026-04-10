/**
 * RevenueCat-based subscription management.
 * Handles in-app purchases, subscription tiers, and entitlement checks.
 */
import { createSafeStorage } from '@/src/utils/storage';
import { logger } from '@/src/utils/logger';

interface RCPackage {
  identifier: string;
  product: { title: string; priceString: string; description: string };
}

interface RCEntitlement {
  productIdentifier?: string;
  expirationDate?: string;
}

interface RCCustomerInfo {
  entitlements: { active?: Record<string, RCEntitlement> };
}

interface RCOfferings {
  current?: { availablePackages: RCPackage[] };
}

interface RCPurchases {
  configure: (opts: { apiKey: string }) => void;
  logIn: (userId: string) => Promise<void>;
  getCustomerInfo: () => Promise<RCCustomerInfo>;
  getOfferings: () => Promise<RCOfferings>;
  purchasePackage: (pkg: RCPackage) => Promise<{ customerInfo: RCCustomerInfo }>;
  restorePurchases: () => Promise<RCCustomerInfo>;
}

let Purchases: RCPurchases | null = null;
let _configured = false;
try {
  Purchases = require('react-native-purchases').default;
} catch {
  // RevenueCat not installed — running in Expo Go or dev
}

/** Reset configured state (for testing only). */
export function _resetConfigured(): void {
  _configured = false;
}

const storage = createSafeStorage({ id: 'dueit-subscription' });
const ENTITLEMENT_KEY = 'cached_entitlement';

export type SubscriptionTier = 'free' | 'pro' | 'lifetime';

export interface SubscriptionState {
  tier: SubscriptionTier;
  isActive: boolean;
  expiresAt?: Date;
  productId?: string;
}

const FREE_STATE: SubscriptionState = { tier: 'free', isActive: false };

// Feature gates
const PRO_FEATURES = new Set([
  'ai_task_breakdown',
  'smart_schedule',
  'unlimited_categories',
  'photo_proof',
  'custom_themes',
  'calendar_sync',
  'voice_task',
  'biometric_lock',
]);

/**
 * Initialize RevenueCat with API key.
 * Call once at app startup.
 */
export async function initSubscriptions(userId: string, apiKey?: string): Promise<void> {
  if (!Purchases || !apiKey || _configured) return;

  try {
    Purchases.configure({ apiKey });
    await Purchases.logIn(userId);
    _configured = true;
    logger.info('RevenueCat initialized');
  } catch (err) {
    logger.warn('RevenueCat initialization failed', { error: String(err) });
  }
}

/**
 * Fetches the current subscription state from RevenueCat.
 * Falls back to cached state if offline.
 */
export async function getSubscriptionState(): Promise<SubscriptionState> {
  if (!Purchases || !_configured) {
    return getCachedState();
  }

  try {
    const customerInfo = await Purchases.getCustomerInfo();
    const entitlement = customerInfo.entitlements.active?.pro;

    if (entitlement) {
      const state: SubscriptionState = {
        tier: entitlement.productIdentifier?.includes('lifetime') ? 'lifetime' : 'pro',
        isActive: true,
        expiresAt: entitlement.expirationDate ? new Date(entitlement.expirationDate) : undefined,
        productId: entitlement.productIdentifier,
      };
      cacheState(state);
      return state;
    }

    cacheState(FREE_STATE);
    return FREE_STATE;
  } catch (err) {
    logger.warn('Failed to fetch subscription state', { error: String(err) });
    return getCachedState();
  }
}

/**
 * Checks if a specific pro feature is available.
 */
export function isFeatureAvailable(feature: string, tier: SubscriptionTier): boolean {
  if (tier === 'pro' || tier === 'lifetime') return true;
  return !PRO_FEATURES.has(feature);
}

/**
 * Fetches available products/offerings from RevenueCat.
 */
export async function getOfferings(): Promise<
  { id: string; title: string; price: string; description: string }[]
> {
  if (!Purchases) return [];

  try {
    const offerings = await Purchases.getOfferings();
    const current = offerings.current;
    if (!current) return [];

    return current.availablePackages.map((pkg) => ({
      id: pkg.identifier,
      title: pkg.product.title,
      price: pkg.product.priceString,
      description: pkg.product.description,
    }));
  } catch (err) {
    logger.warn('Failed to fetch offerings', { error: String(err) });
    return [];
  }
}

/**
 * Initiates a purchase for the given package ID.
 */
export async function purchasePackage(packageId: string): Promise<SubscriptionState> {
  if (!Purchases) throw new Error('Purchases not available');

  try {
    const offerings = await Purchases.getOfferings();
    const pkg = offerings.current?.availablePackages?.find((p) => p.identifier === packageId);
    if (!pkg) throw new Error('Package not found');

    const { customerInfo } = await Purchases.purchasePackage(pkg);
    const entitlement = customerInfo.entitlements.active?.pro;

    if (entitlement) {
      const state: SubscriptionState = {
        tier: entitlement.productIdentifier?.includes('lifetime') ? 'lifetime' : 'pro',
        isActive: true,
        expiresAt: entitlement.expirationDate ? new Date(entitlement.expirationDate) : undefined,
        productId: entitlement.productIdentifier,
      };
      cacheState(state);
      return state;
    }

    return FREE_STATE;
  } catch (err: unknown) {
    if (err && typeof err === 'object' && 'userCancelled' in err && err.userCancelled) {
      return getCachedState();
    }
    logger.error('Purchase failed', err);
    throw err;
  }
}

/**
 * Restores previous purchases (e.g., after reinstall).
 */
export async function restorePurchases(): Promise<SubscriptionState> {
  if (!Purchases) return FREE_STATE;

  try {
    const customerInfo = await Purchases.restorePurchases();
    const entitlement = customerInfo.entitlements.active?.pro;

    if (entitlement) {
      const state: SubscriptionState = {
        tier: entitlement.productIdentifier?.includes('lifetime') ? 'lifetime' : 'pro',
        isActive: true,
        expiresAt: entitlement.expirationDate ? new Date(entitlement.expirationDate) : undefined,
        productId: entitlement.productIdentifier,
      };
      cacheState(state);
      return state;
    }

    return FREE_STATE;
  } catch (err) {
    logger.warn('Restore purchases failed', { error: String(err) });
    return FREE_STATE;
  }
}

/** Max cache age: 1 hour. After this, cached state is considered stale and returns free. */
const CACHE_MAX_AGE_MS = 60 * 60 * 1000;

interface CachedSubscription {
  state: SubscriptionState;
  cachedAt: number;
}

function cacheState(state: SubscriptionState): void {
  const entry: CachedSubscription = { state, cachedAt: Date.now() };
  storage.set(ENTITLEMENT_KEY, JSON.stringify(entry));
}

function getCachedState(): SubscriptionState {
  const cached = storage.getString(ENTITLEMENT_KEY);
  if (!cached) return FREE_STATE;
  try {
    const entry: CachedSubscription = JSON.parse(cached);
    // Reject stale cache — force re-validation on next online check
    if (!entry.cachedAt || Date.now() - entry.cachedAt > CACHE_MAX_AGE_MS) {
      storage.delete(ENTITLEMENT_KEY);
      return FREE_STATE;
    }
    return entry.state;
  } catch {
    return FREE_STATE;
  }
}
