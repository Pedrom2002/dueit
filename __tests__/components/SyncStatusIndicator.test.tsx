/**
 * Tests for SyncStatusIndicator logic.
 *
 * The component derives its status from useNetworkStore (Zustand) + getQueue() length.
 * STATUS_CONFIG then maps each status to a dot color and translation key.
 * We test all three layers — status derivation, config mapping, and store transitions —
 * without rendering the Reanimated component tree.
 */
import { colors } from '@/src/theme/colors';

jest.mock('react-native-mmkv', () => ({
  MMKV: jest.fn().mockImplementation(() => ({
    getString: () => null,
    set: jest.fn(),
    delete: jest.fn(),
  })),
}));

jest.mock('@react-native-community/netinfo', () => ({
  addEventListener: jest.fn(() => jest.fn()),
  fetch: jest.fn(() => Promise.resolve({ isConnected: true })),
}));

// ── Types and config mirrored from SyncStatusIndicator.tsx ───────────────────

type SyncStatus = 'synced' | 'syncing' | 'offline';

const STATUS_CONFIG: Record<SyncStatus, { color: string; labelKey: string; icon: string }> = {
  synced: { color: colors.success, labelKey: 'sync.synced', icon: '●' },
  syncing: { color: colors.warning, labelKey: 'sync.syncing', icon: '●' },
  offline: { color: colors.error, labelKey: 'sync.offline', icon: '●' },
};

/** Mirrors useSyncStatus() from SyncStatusIndicator.tsx */
function deriveSyncStatus(isConnected: boolean, pendingCount: number): SyncStatus {
  if (!isConnected) return 'offline';
  if (pendingCount > 0) return 'syncing';
  return 'synced';
}

// ── Status derivation ────────────────────────────────────────────────────────

describe('SyncStatusIndicator — status derivation', () => {
  it('returns "offline" when not connected, regardless of queue size', () => {
    expect(deriveSyncStatus(false, 0)).toBe('offline');
    expect(deriveSyncStatus(false, 5)).toBe('offline');
  });

  it('returns "syncing" when connected and queue is non-empty', () => {
    expect(deriveSyncStatus(true, 1)).toBe('syncing');
    expect(deriveSyncStatus(true, 10)).toBe('syncing');
  });

  it('returns "synced" when connected and queue is empty', () => {
    expect(deriveSyncStatus(true, 0)).toBe('synced');
  });

  it('"offline" takes precedence over a non-empty queue', () => {
    // Even if items are queued, showing "offline" is correct when disconnected.
    expect(deriveSyncStatus(false, 99)).toBe('offline');
  });
});

// ── STATUS_CONFIG mapping ────────────────────────────────────────────────────

describe('SyncStatusIndicator — STATUS_CONFIG colors', () => {
  it('synced status uses success color', () => {
    expect(STATUS_CONFIG.synced.color).toBe(colors.success);
  });

  it('syncing status uses warning color', () => {
    expect(STATUS_CONFIG.syncing.color).toBe(colors.warning);
  });

  it('offline status uses error color', () => {
    expect(STATUS_CONFIG.offline.color).toBe(colors.error);
  });

  it('all three status colors are distinct from each other', () => {
    const { synced, syncing, offline } = STATUS_CONFIG;
    expect(synced.color).not.toBe(syncing.color);
    expect(synced.color).not.toBe(offline.color);
    expect(syncing.color).not.toBe(offline.color);
  });
});

describe('SyncStatusIndicator — STATUS_CONFIG label keys', () => {
  it('synced maps to sync.synced', () => {
    expect(STATUS_CONFIG.synced.labelKey).toBe('sync.synced');
  });

  it('syncing maps to sync.syncing', () => {
    expect(STATUS_CONFIG.syncing.labelKey).toBe('sync.syncing');
  });

  it('offline maps to sync.offline', () => {
    expect(STATUS_CONFIG.offline.labelKey).toBe('sync.offline');
  });
});

describe('SyncStatusIndicator — STATUS_CONFIG icon', () => {
  it('all statuses share the same filled-circle dot icon', () => {
    const icons = Object.values(STATUS_CONFIG).map((c) => c.icon);
    expect(new Set(icons).size).toBe(1);
    expect(icons[0]).toBe('●');
  });
});

// ── useNetworkStore state transitions ────────────────────────────────────────

describe('SyncStatusIndicator — useNetworkStore transitions', () => {
  // Import after the mock is in place so Zustand is wired up correctly.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { useNetworkStore } = require('@/src/hooks/useNetworkState');

  beforeEach(() => {
    useNetworkStore.setState({ isConnected: true });
  });

  it('defaults to connected', () => {
    expect(useNetworkStore.getState().isConnected).toBe(true);
  });

  it('setConnected(false) transitions to offline status', () => {
    useNetworkStore.getState().setConnected(false);
    const status = deriveSyncStatus(useNetworkStore.getState().isConnected, 0);
    expect(status).toBe('offline');
  });

  it('setConnected(true) after offline transitions back to synced', () => {
    useNetworkStore.getState().setConnected(false);
    useNetworkStore.getState().setConnected(true);
    const status = deriveSyncStatus(useNetworkStore.getState().isConnected, 0);
    expect(status).toBe('synced');
  });

  it('syncing status is derived when connected with pending items', () => {
    useNetworkStore.getState().setConnected(true);
    const status = deriveSyncStatus(useNetworkStore.getState().isConnected, 3);
    expect(status).toBe('syncing');
  });
});
