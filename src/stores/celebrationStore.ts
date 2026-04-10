import { create } from 'zustand';

export type CelebrationType = 'streak' | 'badge' | 'completion';

interface CelebrationState {
  visible: boolean;
  type: CelebrationType;
  title: string;
  subtitle: string;
  emoji: string;
  show: (opts: { type: CelebrationType; title: string; subtitle?: string; emoji?: string }) => void;
  dismiss: () => void;
}

export const useCelebrationStore = create<CelebrationState>((set) => ({
  visible: false,
  type: 'completion',
  title: '',
  subtitle: '',
  emoji: '🎉',
  show: ({ type, title, subtitle, emoji }) =>
    set({
      visible: true,
      type,
      title,
      subtitle: subtitle ?? '',
      emoji: emoji ?? '🎉',
    }),
  dismiss: () => set({ visible: false }),
}));
