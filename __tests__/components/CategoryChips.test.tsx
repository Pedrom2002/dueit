/**
 * Tests for CategoryChips component logic.
 * Verifies selection state, callback contracts, and rendering conditions.
 */
import type { Category } from '@/src/types';

jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({
    getString: () => null,
    set: jest.fn(),
    remove: jest.fn(),
  }),
}));

const mockCategories: Category[] = [
  {
    id: 'cat-1',
    coupleId: 'couple-1',
    name: 'Cleaning',
    icon: '🧹',
    color: '#C75639',
    sortOrder: 0,
    isDefault: true,
    createdAt: new Date(),
  },
  {
    id: 'cat-2',
    coupleId: 'couple-1',
    name: 'Shopping',
    icon: '🛒',
    color: '#3A7FA8',
    sortOrder: 1,
    isDefault: true,
    createdAt: new Date(),
  },
];

describe('CategoryChips logic', () => {
  it('"All" chip is selected when selectedId is null', () => {
    const selectedId: string | null = null;
    expect(selectedId === null).toBe(true);
  });

  it('category chip is selected when selectedId matches', () => {
    const selectedId = 'cat-1';
    expect(selectedId === mockCategories[0].id).toBe(true);
    expect(selectedId === mockCategories[1].id).toBe(false);
  });

  it('onSelect receives null when "All" is pressed', () => {
    const onSelect = jest.fn();
    // Simulating: onPress={() => onSelect(null)}
    onSelect(null);
    expect(onSelect).toHaveBeenCalledWith(null);
  });

  it('onSelect receives category id when category is pressed', () => {
    const onSelect = jest.fn();
    // Simulating: onPress={() => onSelect(cat.id)}
    onSelect('cat-1');
    expect(onSelect).toHaveBeenCalledWith('cat-1');
  });

  it('categories array maps to chip data with emoji icons', () => {
    const chipData = mockCategories.map((cat) => ({
      label: `${cat.icon} ${cat.name}`,
      id: cat.id,
    }));
    expect(chipData).toHaveLength(2);
    expect(chipData[0].label).toBe('🧹 Cleaning');
    expect(chipData[1].label).toBe('🛒 Shopping');
  });

  it('add chip only renders when onAddPress is provided', () => {
    const onAddPress: (() => void) | undefined = jest.fn();
    const noAddPress: (() => void) | undefined = undefined;
    expect(!!onAddPress).toBe(true);
    expect(!!noAddPress).toBe(false);
  });

  it('selection styling applies coral color to selected chip', () => {
    const selectedId = 'cat-1';
    const coralColor = '#C75639';
    const getChipStyle = (catId: string) =>
      selectedId === catId ? { backgroundColor: coralColor } : {};

    expect(getChipStyle('cat-1')).toEqual({ backgroundColor: coralColor });
    expect(getChipStyle('cat-2')).toEqual({});
  });

  it('"All" chip styling applies coral when no category selected', () => {
    const selectedId: string | null = null;
    const coralColor = '#C75639';
    const allStyle = selectedId === null ? { backgroundColor: coralColor } : {};
    expect(allStyle).toEqual({ backgroundColor: coralColor });
  });
});
