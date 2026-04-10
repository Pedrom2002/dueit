import * as eventService from '@/src/services/eventService';
import { useFirestoreCRUD } from './useFirestoreCRUD';
import type { CalendarEvent } from '@/src/types';

/**
 * Provides calendar event CRUD operations with real-time Firestore sync.
 * Delegates to the generic useFirestoreCRUD hook.
 */
export function useEvents() {
  const crud = useFirestoreCRUD<CalendarEvent>({
    queryKey: 'events',
    service: {
      fetch: eventService.fetchEvents,
      subscribe: eventService.subscribeEvents,
      create: eventService.createEvent,
      update: eventService.updateEvent,
      delete: eventService.deleteEvent,
    },
    errorKeys: {
      create: 'errors.createEvent',
      update: 'errors.updateEvent',
      delete: 'errors.deleteEvent',
    },
  });

  return {
    events: crud.data,
    isLoading: crud.isLoading,
    createEvent: crud.createMutation,
    updateEvent: crud.updateMutation,
    removeEvent: crud.deleteMutation,
  };
}
