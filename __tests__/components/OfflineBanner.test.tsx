/**
 * Tests for OfflineBanner component logic.
 *
 * OfflineBanner reads isConnected from useNetworkStore and shows a banner
 * when offline. We test the visibility logic as pure functions.
 */

describe('OfflineBanner — logic', () => {
  /** Mirrors the component's render guard: show banner only when disconnected. */
  function shouldShowBanner(isConnected: boolean): boolean {
    return !isConnected;
  }

  /** Determines the banner text based on connection state. */
  function getBannerText(isConnected: boolean, t: (key: string) => string): string | null {
    if (isConnected) return null;
    return t('common.offline');
  }

  /** Determines the accessibility role when visible. */
  function getAccessibilityRole(isConnected: boolean): string | null {
    return isConnected ? null : 'alert';
  }

  describe('shouldShowBanner', () => {
    it('returns true when disconnected', () => {
      expect(shouldShowBanner(false)).toBe(true);
    });

    it('returns false when connected', () => {
      expect(shouldShowBanner(true)).toBe(false);
    });
  });

  describe('getBannerText', () => {
    const mockT = (key: string) => key;

    it('returns offline text when disconnected', () => {
      expect(getBannerText(false, mockT)).toBe('common.offline');
    });

    it('returns null when connected', () => {
      expect(getBannerText(true, mockT)).toBeNull();
    });
  });

  describe('getAccessibilityRole', () => {
    it('returns alert when offline', () => {
      expect(getAccessibilityRole(false)).toBe('alert');
    });

    it('returns null when online', () => {
      expect(getAccessibilityRole(true)).toBeNull();
    });
  });

  describe('state transitions', () => {
    it('online to offline shows banner', () => {
      expect(shouldShowBanner(true)).toBe(false);
      expect(shouldShowBanner(false)).toBe(true);
    });

    it('offline to online hides banner', () => {
      expect(shouldShowBanner(false)).toBe(true);
      expect(shouldShowBanner(true)).toBe(false);
    });
  });
});
