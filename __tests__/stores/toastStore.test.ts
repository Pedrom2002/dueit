import { useToastStore } from '@/src/stores/toastStore';

describe('toastStore', () => {
  beforeEach(() => {
    useToastStore.setState({ message: null, type: 'error', queue: [] });
  });

  it('starts with no message', () => {
    expect(useToastStore.getState().message).toBeNull();
  });

  it('shows an error message', () => {
    useToastStore.getState().show('Something went wrong');
    const state = useToastStore.getState();
    expect(state.message).toBe('Something went wrong');
    expect(state.type).toBe('error');
  });

  it('shows a success message', () => {
    useToastStore.getState().show('Task created!', 'success');
    const state = useToastStore.getState();
    expect(state.message).toBe('Task created!');
    expect(state.type).toBe('success');
  });

  it('dismisses the message', () => {
    useToastStore.getState().show('Error');
    useToastStore.getState().dismiss();
    expect(useToastStore.getState().message).toBeNull();
  });

  describe('queue behavior', () => {
    it('enqueues a toast when one is already visible', () => {
      useToastStore.getState().show('First message');
      useToastStore.getState().show('Second message', 'success');

      const state = useToastStore.getState();
      // First message still visible
      expect(state.message).toBe('First message');
      expect(state.type).toBe('error');
      // Second message in queue
      expect(state.queue).toHaveLength(1);
      expect(state.queue[0]).toEqual({ message: 'Second message', type: 'success' });
    });

    it('shows next queued toast when current is dismissed', () => {
      useToastStore.getState().show('First');
      useToastStore.getState().show('Second', 'success');
      useToastStore.getState().show('Third', 'error');

      // Queue should have 2 items
      expect(useToastStore.getState().queue).toHaveLength(2);

      // Dismiss first -> second becomes visible
      useToastStore.getState().dismiss();
      let state = useToastStore.getState();
      expect(state.message).toBe('Second');
      expect(state.type).toBe('success');
      expect(state.queue).toHaveLength(1);

      // Dismiss second -> third becomes visible
      useToastStore.getState().dismiss();
      state = useToastStore.getState();
      expect(state.message).toBe('Third');
      expect(state.type).toBe('error');
      expect(state.queue).toHaveLength(0);

      // Dismiss third -> no more messages
      useToastStore.getState().dismiss();
      state = useToastStore.getState();
      expect(state.message).toBeNull();
      expect(state.queue).toHaveLength(0);
    });

    it('starts with empty queue', () => {
      expect(useToastStore.getState().queue).toEqual([]);
    });

    it('dismiss when no message is a no-op that sets message to null', () => {
      useToastStore.getState().dismiss();
      const state = useToastStore.getState();
      expect(state.message).toBeNull();
      expect(state.queue).toEqual([]);
    });

    it('caps queue at MAX_QUEUE_SIZE (10), dropping oldest on overflow', () => {
      // Show the first message (visible, not in queue)
      useToastStore.getState().show('visible');

      // Fill the queue to capacity (10 items)
      for (let i = 0; i < 10; i++) {
        useToastStore.getState().show(`msg-${i}`);
      }
      expect(useToastStore.getState().queue).toHaveLength(10);

      // Adding one more should drop the oldest queued item
      useToastStore.getState().show('overflow');
      const state = useToastStore.getState();
      expect(state.queue).toHaveLength(10);
      // First queued message (msg-0) should have been dropped
      expect(state.queue[0].message).toBe('msg-1');
      expect(state.queue[9].message).toBe('overflow');
    });
  });
});
