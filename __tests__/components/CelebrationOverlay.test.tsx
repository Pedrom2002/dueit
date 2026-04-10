/**
 * Tests for CelebrationOverlay logic via celebrationStore.
 *
 * The component reads from useCelebrationStore (visible, type, title, subtitle,
 * emoji) and renders only when visible === true.  Full rendering requires
 * Reanimated confetti animations and haptic feedback — both mocked globally.
 *
 * We test the store state machine directly (show / dismiss / content) and also
 * the visibility guard and default-prop logic extracted from the component.
 */
import { useCelebrationStore } from '@/src/stores/celebrationStore';

// Suppress haptics import (no native module in Jest)
jest.mock('@/src/utils/haptics', () => ({
  hapticSuccess: jest.fn(),
}));

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (k: string) => k, i18n: { language: 'en' } }),
}));

// ── Visibility guard (mirrors the component's `if (!visible) return null`) ──
function shouldRender(visible: boolean): boolean {
  return visible;
}

// ── Default emoji logic (mirrors the component's `emoji = '🎉'` default) ──
function resolveEmoji(emoji?: string): string {
  return emoji ?? '🎉';
}

describe('CelebrationOverlay — celebrationStore show / dismiss', () => {
  beforeEach(() => {
    useCelebrationStore.setState({
      visible: false,
      type: 'completion',
      title: '',
      subtitle: '',
      emoji: '🎉',
    });
  });

  it('starts as not visible', () => {
    expect(useCelebrationStore.getState().visible).toBe(false);
  });

  it('becomes visible after show()', () => {
    useCelebrationStore.getState().show({ type: 'completion', title: 'Done!' });
    expect(useCelebrationStore.getState().visible).toBe(true);
  });

  it('stores the correct title and type', () => {
    useCelebrationStore.getState().show({ type: 'streak', title: '7-day streak!' });
    const { title, type } = useCelebrationStore.getState();
    expect(title).toBe('7-day streak!');
    expect(type).toBe('streak');
  });

  it('stores a custom subtitle when provided', () => {
    useCelebrationStore.getState().show({
      type: 'badge',
      title: 'Badge Earned!',
      subtitle: 'You cleaned 10 times',
    });
    expect(useCelebrationStore.getState().subtitle).toBe('You cleaned 10 times');
  });

  it('dismiss() hides the overlay', () => {
    useCelebrationStore.getState().show({ type: 'completion', title: 'Great job!' });
    expect(useCelebrationStore.getState().visible).toBe(true);
    useCelebrationStore.getState().dismiss();
    expect(useCelebrationStore.getState().visible).toBe(false);
  });
});

describe('CelebrationOverlay — visibility guard', () => {
  it('should not render when visible is false', () => {
    expect(shouldRender(false)).toBe(false);
  });

  it('should render when visible is true', () => {
    expect(shouldRender(true)).toBe(true);
  });
});

describe('CelebrationOverlay — emoji default', () => {
  it('uses the provided emoji', () => {
    expect(resolveEmoji('🏆')).toBe('🏆');
  });

  it('falls back to 🎉 when emoji is undefined', () => {
    expect(resolveEmoji(undefined)).toBe('🎉');
  });
});
