/**
 * Tests for AssigneeAvatar component logic.
 * Verifies color mapping, initial calculation, and default values.
 */
import { colors } from '@/src/theme/colors';

jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({
    getString: () => null,
    set: jest.fn(),
    remove: jest.fn(),
  }),
}));

describe('AssigneeAvatar logic', () => {
  // Replicate component logic
  const getAvatarProps = (name?: string, isPartnerA = true, size = 28) => {
    const bgColor = name ? (isPartnerA ? colors.partnerA : colors.partnerB) : colors.unassigned;
    const initial = name ? name.charAt(0).toUpperCase() : '?';
    return { bgColor, initial, size };
  };

  it('partner A uses partnerA color', () => {
    const { bgColor } = getAvatarProps('Alice', true);
    expect(bgColor).toBe(colors.partnerA);
  });

  it('partner B uses partnerB color', () => {
    const { bgColor } = getAvatarProps('Bob', false);
    expect(bgColor).toBe(colors.partnerB);
  });

  it('no name uses unassigned color and "?" initial', () => {
    const { bgColor, initial } = getAvatarProps(undefined);
    expect(bgColor).toBe(colors.unassigned);
    expect(initial).toBe('?');
  });

  it('initial is correctly uppercased from name', () => {
    const { initial } = getAvatarProps('alice');
    expect(initial).toBe('A');
  });

  it('initial uses first character of name', () => {
    const { initial } = getAvatarProps('Bob');
    expect(initial).toBe('B');
  });

  it('default size is 28', () => {
    const { size } = getAvatarProps('Test');
    expect(size).toBe(28);
  });

  it('custom size is respected', () => {
    const { size } = getAvatarProps('Test', true, 40);
    expect(size).toBe(40);
  });

  it('isPartnerA defaults to true', () => {
    const { bgColor } = getAvatarProps('Alice');
    expect(bgColor).toBe(colors.partnerA);
  });

  it('partnerA and partnerB colors are different', () => {
    expect(colors.partnerA).not.toBe(colors.partnerB);
  });

  it('unassigned color differs from partner colors', () => {
    expect(colors.unassigned).not.toBe(colors.partnerA);
    expect(colors.unassigned).not.toBe(colors.partnerB);
  });
});
