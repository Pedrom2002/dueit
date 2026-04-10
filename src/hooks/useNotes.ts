import { useMutation } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/src/stores/authStore';
import { useToastStore } from '@/src/stores/toastStore';
import * as noteService from '@/src/services/noteService';
import { useFirestoreCRUD } from './useFirestoreCRUD';
import type { SharedNote } from '@/src/types';

/**
 * Provides shared notes CRUD operations with real-time Firestore sync.
 * Delegates to the generic useFirestoreCRUD hook, with adapted param names
 * for backwards compatibility (noteId → id).
 */
export function useNotes() {
  const coupleId = useAuthStore((s) => s.couple?.id);
  const { t } = useTranslation();
  const showToast = useToastStore((s) => s.show);

  const crud = useFirestoreCRUD<SharedNote>({
    queryKey: 'notes',
    service: {
      fetch: noteService.fetchNotes,
      subscribe: noteService.subscribeNotes,
      create: noteService.createNote,
      update: noteService.updateNote,
      delete: noteService.deleteNote,
    },
    errorKeys: {
      create: 'errors.createNote',
      update: 'errors.updateNote',
      delete: 'errors.deleteNote',
    },
  });

  // Wrap update mutation to accept { noteId, updates } for backwards compatibility
  const updateNote = useMutation({
    mutationFn: ({ noteId, updates }: { noteId: string; updates: Partial<SharedNote> }) =>
      noteService.updateNote(coupleId!, noteId, updates),
    onError: () => showToast(t('errors.updateNote')),
  });

  return {
    notes: crud.data,
    isLoading: crud.isLoading,
    createNote: crud.createMutation,
    updateNote,
    removeNote: crud.deleteMutation,
  };
}
