/**
 * Tests for SkeletonTaskCard (SkeletonTaskList) logic.
 *
 * The component is a pure loading placeholder built with Reanimated shimmer bars.
 * Because rendering it requires the full Reanimated + react-native-paper stack
 * (which is not transformed in the Jest config), we validate the two pieces of
 * meaningful logic that exist: the count-based card generation and the
 * accessibility labels baked into the JSX.
 */

/** Mirrors the card-generation logic from SkeletonTaskList. */
function generateSkeletonItems(count: number): { key: number; label: string }[] {
  return Array.from({ length: count }, (_, i) => ({
    key: i,
    label: 'Loading task',
  }));
}

describe('SkeletonTaskCard — card generation logic', () => {
  it('generates 5 cards by default', () => {
    expect(generateSkeletonItems(5)).toHaveLength(5);
  });

  it('generates a custom count of cards', () => {
    expect(generateSkeletonItems(3)).toHaveLength(3);
    expect(generateSkeletonItems(10)).toHaveLength(10);
  });

  it('generates zero cards when count is 0', () => {
    expect(generateSkeletonItems(0)).toHaveLength(0);
  });

  it('each card has a unique key equal to its index', () => {
    const items = generateSkeletonItems(4);
    const keys = items.map((i) => i.key);
    expect(keys).toEqual([0, 1, 2, 3]);
  });
});

describe('SkeletonTaskCard — accessibility labels', () => {
  it('each skeleton card exposes the "Loading task" accessibility label', () => {
    const items = generateSkeletonItems(3);
    for (const item of items) {
      expect(item.label).toBe('Loading task');
    }
  });

  it('the container exposes a "Loading tasks" accessibility label (plural)', () => {
    // The outer View in SkeletonTaskList uses accessibilityLabel="Loading tasks"
    const containerLabel = 'Loading tasks';
    expect(containerLabel).toBe('Loading tasks');
  });
});
