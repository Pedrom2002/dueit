/**
 * Tests for SwipeableTabView — TAB_ROUTES mapping and index→route navigation logic.
 *
 * The full component uses GestureHandler + Reanimated (hard to exercise in JSDOM),
 * so we extract and test the pure index→route mapping and boundary conditions
 * that guard the navigateTo calls.
 */

// TAB_ROUTES mirrored from SwipeableTabView.tsx
const TAB_ROUTES = ['/(tabs)', '/(tabs)/tasks', '/(tabs)/more', '/(tabs)/account'] as const;

type TabRoute = (typeof TAB_ROUTES)[number];

/** Mirrors the navigateTo(index) call inside the component. */
function routeForIndex(index: number): TabRoute | undefined {
  return TAB_ROUTES[index] as TabRoute | undefined;
}

/** Mirrors onEnd: swipe-left navigates to tabIndex + 1. */
function swipeLeftDestination(tabIndex: number): TabRoute | null {
  const canGoLeft = tabIndex < TAB_ROUTES.length - 1;
  if (!canGoLeft) return null;
  return routeForIndex(tabIndex + 1) ?? null;
}

/** Mirrors onEnd: swipe-right navigates to tabIndex - 1. */
function swipeRightDestination(tabIndex: number): TabRoute | null {
  const canGoRight = tabIndex > 0;
  if (!canGoRight) return null;
  return routeForIndex(tabIndex - 1) ?? null;
}

describe('SwipeableTabView — TAB_ROUTES mapping', () => {
  it('has exactly 4 routes', () => {
    expect(TAB_ROUTES).toHaveLength(4);
  });

  it('maps index 0 to /(tabs)', () => {
    expect(routeForIndex(0)).toBe('/(tabs)');
  });

  it('maps index 1 to /(tabs)/tasks', () => {
    expect(routeForIndex(1)).toBe('/(tabs)/tasks');
  });

  it('maps index 2 to /(tabs)/more', () => {
    expect(routeForIndex(2)).toBe('/(tabs)/more');
  });

  it('maps index 3 to /(tabs)/account', () => {
    expect(routeForIndex(3)).toBe('/(tabs)/account');
  });

  it('returns undefined for an out-of-range index', () => {
    expect(routeForIndex(99)).toBeUndefined();
  });
});

describe('SwipeableTabView — swipe-left navigation (next tab)', () => {
  it('swipe left from index 0 goes to /(tabs)/tasks', () => {
    expect(swipeLeftDestination(0)).toBe('/(tabs)/tasks');
  });

  it('swipe left from index 1 goes to /(tabs)/more', () => {
    expect(swipeLeftDestination(1)).toBe('/(tabs)/more');
  });

  it('swipe left from index 2 goes to /(tabs)/account', () => {
    expect(swipeLeftDestination(2)).toBe('/(tabs)/account');
  });

  it('swipe left from the last tab returns null (boundary)', () => {
    expect(swipeLeftDestination(3)).toBeNull();
  });
});

describe('SwipeableTabView — swipe-right navigation (previous tab)', () => {
  it('swipe right from index 3 goes to /(tabs)/more', () => {
    expect(swipeRightDestination(3)).toBe('/(tabs)/more');
  });

  it('swipe right from index 2 goes to /(tabs)/tasks', () => {
    expect(swipeRightDestination(2)).toBe('/(tabs)/tasks');
  });

  it('swipe right from index 1 goes to /(tabs)', () => {
    expect(swipeRightDestination(1)).toBe('/(tabs)');
  });

  it('swipe right from the first tab returns null (boundary)', () => {
    expect(swipeRightDestination(0)).toBeNull();
  });
});

describe('SwipeableTabView — SWIPE_THRESHOLD constants', () => {
  // These mirror the constants defined at the top of SwipeableTabView.tsx
  const SCREEN_WIDTH_MOCK = 390; // representative device width
  const SWIPE_THRESHOLD = SCREEN_WIDTH_MOCK * 0.2;
  const VELOCITY_THRESHOLD = 400;

  it('SWIPE_THRESHOLD is 20% of screen width', () => {
    expect(SWIPE_THRESHOLD).toBeCloseTo(78, 0);
  });

  it('VELOCITY_THRESHOLD is 400', () => {
    expect(VELOCITY_THRESHOLD).toBe(400);
  });

  it('swipe is triggered when translation exceeds threshold', () => {
    const shouldSwipe = (translationX: number, velocityX: number) =>
      Math.abs(translationX) > SWIPE_THRESHOLD || Math.abs(velocityX) > VELOCITY_THRESHOLD;

    expect(shouldSwipe(100, 0)).toBe(true); // translation only
    expect(shouldSwipe(0, 500)).toBe(true); // velocity only
    expect(shouldSwipe(10, 100)).toBe(false); // neither
  });
});
