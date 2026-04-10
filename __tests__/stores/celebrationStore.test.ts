/**
 * Tests for celebrationStore - Zustand store managing celebration overlay state.
 */
import { useCelebrationStore, type CelebrationType } from '@/src/stores/celebrationStore';

describe('celebrationStore', () => {
  beforeEach(() => {
    useCelebrationStore.setState({
      visible: false,
      type: 'completion',
      title: '',
      subtitle: '',
      emoji: '🎉',
    });
  });

  describe('default state', () => {
    it('starts with visible=false', () => {
      expect(useCelebrationStore.getState().visible).toBe(false);
    });

    it('starts with type=completion', () => {
      expect(useCelebrationStore.getState().type).toBe('completion');
    });

    it('starts with empty title', () => {
      expect(useCelebrationStore.getState().title).toBe('');
    });

    it('starts with empty subtitle', () => {
      expect(useCelebrationStore.getState().subtitle).toBe('');
    });

    it('starts with default emoji 🎉', () => {
      expect(useCelebrationStore.getState().emoji).toBe('🎉');
    });
  });

  describe('show()', () => {
    it('sets visible to true', () => {
      useCelebrationStore.getState().show({ type: 'completion', title: 'Done!' });
      expect(useCelebrationStore.getState().visible).toBe(true);
    });

    it('sets all fields from opts', () => {
      useCelebrationStore.getState().show({
        type: 'streak',
        title: '7-Day Streak!',
        subtitle: 'Keep it up',
        emoji: '🔥',
      });
      const state = useCelebrationStore.getState();
      expect(state.type).toBe('streak');
      expect(state.title).toBe('7-Day Streak!');
      expect(state.subtitle).toBe('Keep it up');
      expect(state.emoji).toBe('🔥');
    });

    it('uses badge type', () => {
      useCelebrationStore.getState().show({ type: 'badge', title: 'New Badge!' });
      expect(useCelebrationStore.getState().type).toBe('badge');
    });

    it('defaults subtitle to empty string when not provided', () => {
      useCelebrationStore.getState().show({ type: 'completion', title: 'Done!' });
      expect(useCelebrationStore.getState().subtitle).toBe('');
    });

    it('defaults emoji to 🎉 when not provided', () => {
      useCelebrationStore.getState().show({ type: 'completion', title: 'Done!' });
      expect(useCelebrationStore.getState().emoji).toBe('🎉');
    });

    it('uses provided emoji over default', () => {
      useCelebrationStore.getState().show({ type: 'streak', title: 'Streak!', emoji: '⚡' });
      expect(useCelebrationStore.getState().emoji).toBe('⚡');
    });

    it('uses provided subtitle over default', () => {
      useCelebrationStore.getState().show({
        type: 'badge',
        title: 'Badge Earned',
        subtitle: 'Superstar',
      });
      expect(useCelebrationStore.getState().subtitle).toBe('Superstar');
    });
  });

  describe('dismiss()', () => {
    it('sets visible to false', () => {
      useCelebrationStore.getState().show({ type: 'completion', title: 'Done!' });
      useCelebrationStore.getState().dismiss();
      expect(useCelebrationStore.getState().visible).toBe(false);
    });

    it('does not clear other fields on dismiss', () => {
      useCelebrationStore.getState().show({
        type: 'streak',
        title: 'Great job!',
        subtitle: 'Well done',
        emoji: '🔥',
      });
      useCelebrationStore.getState().dismiss();
      const state = useCelebrationStore.getState();
      expect(state.type).toBe('streak');
      expect(state.title).toBe('Great job!');
      expect(state.subtitle).toBe('Well done');
      expect(state.emoji).toBe('🔥');
    });

    it('dismiss when already hidden is a no-op', () => {
      expect(useCelebrationStore.getState().visible).toBe(false);
      useCelebrationStore.getState().dismiss();
      expect(useCelebrationStore.getState().visible).toBe(false);
    });
  });

  describe('multiple show/dismiss cycles', () => {
    it('can show and dismiss multiple times', () => {
      const { show, dismiss } = useCelebrationStore.getState();

      show({ type: 'completion', title: 'First' });
      expect(useCelebrationStore.getState().visible).toBe(true);
      expect(useCelebrationStore.getState().title).toBe('First');

      dismiss();
      expect(useCelebrationStore.getState().visible).toBe(false);

      show({ type: 'streak', title: 'Second', emoji: '🔥' });
      expect(useCelebrationStore.getState().visible).toBe(true);
      expect(useCelebrationStore.getState().title).toBe('Second');
      expect(useCelebrationStore.getState().type).toBe('streak');

      dismiss();
      expect(useCelebrationStore.getState().visible).toBe(false);
    });

    it('second show overwrites first show without dismiss', () => {
      useCelebrationStore.getState().show({ type: 'completion', title: 'First' });
      useCelebrationStore.getState().show({ type: 'badge', title: 'Second' });

      const state = useCelebrationStore.getState();
      expect(state.visible).toBe(true);
      expect(state.type).toBe('badge');
      expect(state.title).toBe('Second');
    });

    it('all three celebration types work correctly', () => {
      const types: CelebrationType[] = ['streak', 'badge', 'completion'];

      for (const type of types) {
        useCelebrationStore.getState().show({ type, title: `${type} title` });
        expect(useCelebrationStore.getState().type).toBe(type);
        expect(useCelebrationStore.getState().visible).toBe(true);
        useCelebrationStore.getState().dismiss();
        expect(useCelebrationStore.getState().visible).toBe(false);
      }
    });
  });
});
