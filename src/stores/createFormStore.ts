import { create } from 'zustand';
import type { TaskTemplate } from '@/src/data/householdTemplates';

interface CreateFormStore {
  prefillTemplate: TaskTemplate | null;
  setPrefillTemplate: (t: TaskTemplate | null) => void;
  clear: () => void;
}

export const useCreateFormStore = create<CreateFormStore>((set) => ({
  prefillTemplate: null,
  setPrefillTemplate: (t) => set({ prefillTemplate: t }),
  clear: () => set({ prefillTemplate: null }),
}));
