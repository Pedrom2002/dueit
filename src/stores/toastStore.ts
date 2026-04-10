import { create } from 'zustand';

interface ToastItem {
  message: string;
  type: 'success' | 'error';
}

const MAX_QUEUE_SIZE = 10;

/** Global toast notification store. Used by GlobalSnackbar to display messages. */
interface ToastState {
  message: string | null;
  type: 'success' | 'error';
  queue: ToastItem[];
  show: (message: string, type?: 'success' | 'error') => void;
  dismiss: () => void;
}

export const useToastStore = create<ToastState>((set, get) => ({
  message: null,
  type: 'error',
  queue: [],
  show: (message, type = 'error') => {
    const state = get();
    if (state.message !== null) {
      // A toast is already visible — enqueue the new one, dropping oldest if full
      const queue =
        state.queue.length >= MAX_QUEUE_SIZE
          ? [...state.queue.slice(1), { message, type }]
          : [...state.queue, { message, type }];
      set({ queue });
    } else {
      // No toast visible — show immediately
      set({ message, type });
    }
  },
  dismiss: () => {
    const state = get();
    if (state.queue.length > 0) {
      const [next, ...rest] = state.queue;
      set({ message: next.message, type: next.type, queue: rest });
    } else {
      set({ message: null });
    }
  },
}));
