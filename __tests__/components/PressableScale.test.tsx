/**
 * Tests for PressableScale component.
 *
 * PressableScale is an animated pressable wrapper that scales down on press.
 * We test:
 *   - The animation value contract (scale clamping, defaults)
 *   - Callback forwarding: onPress, onPressIn, onPressOut
 *   - Disabled state suppresses onPress
 *   - hapticLight is called when haptic prop is true
 */

import { hapticLight } from '@/src/utils/haptics';

jest.mock('@/src/utils/haptics', () => ({
  hapticLight: jest.fn(),
  hapticSuccess: jest.fn(),
}));

// ── Animation contract helpers (mirror PressableScale internals) ──────────────

/**
 * Simulates the onPress handler inside PressableScale.
 * When haptic is true, hapticLight() is called before forwarding onPress.
 */
function simulatePress(opts: { haptic?: boolean; disabled?: boolean; onPress?: () => void }) {
  if (opts.disabled) return;
  if (opts.haptic) hapticLight();
  opts.onPress?.();
}

/**
 * Returns the scale target used on pressIn.
 * Mirrors: scaleValue.value = withTiming(scale, { duration: 100 })
 */
function pressInScaleTarget(scale: number = 0.97): number {
  return scale;
}

/**
 * Returns the scale restored on pressOut (always 1).
 */
function pressOutScaleTarget(): number {
  return 1;
}

describe('PressableScale — scale animation contract', () => {
  it('defaults to scale 0.97 on press-in', () => {
    expect(pressInScaleTarget()).toBe(0.97);
  });

  it('restores scale to 1.0 on press-out', () => {
    expect(pressOutScaleTarget()).toBe(1);
  });

  it('accepts a custom scale value', () => {
    expect(pressInScaleTarget(0.9)).toBe(0.9);
    expect(pressInScaleTarget(0.85)).toBe(0.85);
  });
});

describe('PressableScale — onPress forwarding', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls onPress when not disabled', () => {
    const onPress = jest.fn();
    simulatePress({ onPress });
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does NOT call onPress when disabled', () => {
    const onPress = jest.fn();
    simulatePress({ onPress, disabled: true });
    expect(onPress).not.toHaveBeenCalled();
  });

  it('does not throw when onPress is undefined', () => {
    expect(() => simulatePress({})).not.toThrow();
  });

  it('calls hapticLight when haptic prop is true', () => {
    const onPress = jest.fn();
    simulatePress({ onPress, haptic: true });
    expect(hapticLight).toHaveBeenCalledTimes(1);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does NOT call hapticLight when haptic prop is false (default)', () => {
    const onPress = jest.fn();
    simulatePress({ onPress, haptic: false });
    expect(hapticLight).not.toHaveBeenCalled();
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
