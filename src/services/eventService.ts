import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  Timestamp,
  type DocumentData,
} from 'firebase/firestore';
import { db } from './firebase';
import type { CalendarEvent } from '@/src/types';

function docToEvent(id: string, data: DocumentData): CalendarEvent {
  return {
    id,
    coupleId: data.coupleId ?? '',
    title: data.title ?? '',
    date: data.date?.toDate() ?? new Date(),
    endDate: data.endDate?.toDate() ?? undefined,
    time: data.time,
    endTime: data.endTime,
    description: data.description,
    assignedTo: data.assignedTo,
    color: data.color ?? '#FF6B6B',
    createdBy: data.createdBy ?? '',
    createdAt: data.createdAt?.toDate() ?? new Date(),
    updatedAt: data.updatedAt?.toDate() ?? new Date(),
  };
}

function eventsRef(coupleId: string) {
  return collection(db, 'couples', coupleId, 'events');
}

export async function fetchEvents(coupleId: string): Promise<CalendarEvent[]> {
  const q = query(eventsRef(coupleId), orderBy('date', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => docToEvent(d.id, d.data()));
}

export function subscribeEvents(
  coupleId: string,
  onData: (events: CalendarEvent[]) => void,
  onError: (error: Error) => void,
) {
  const q = query(eventsRef(coupleId), orderBy('date', 'asc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const events = snapshot.docs.map((d) => docToEvent(d.id, d.data()));
      onData(events);
    },
    onError,
  );
}

export async function createEvent(
  coupleId: string,
  event: Omit<CalendarEvent, 'id' | 'createdAt' | 'updatedAt'>,
) {
  if (!coupleId || !event.title?.trim()) {
    throw new Error('coupleId and title are required');
  }
  if (event.title.length > 200) {
    throw new Error('Title must not exceed 200 characters');
  }
  const { date, endDate, ...rest } = event;
  const cleaned = Object.fromEntries(Object.entries(rest).filter(([, v]) => v !== undefined));
  const ref = await addDoc(eventsRef(coupleId), {
    ...cleaned,
    date: Timestamp.fromDate(date),
    endDate: endDate ? Timestamp.fromDate(endDate) : null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateEvent(
  coupleId: string,
  eventId: string,
  updates: Partial<CalendarEvent>,
) {
  const docRef = doc(db, 'couples', coupleId, 'events', eventId);
  // Strip undefined values — Firestore rejects them in updateDoc
  const cleaned = Object.fromEntries(Object.entries(updates).filter(([, v]) => v !== undefined));
  const payload: Record<string, unknown> = { ...cleaned, updatedAt: serverTimestamp() };
  delete payload.id;
  if (updates.date) payload.date = Timestamp.fromDate(updates.date);
  if (updates.endDate) payload.endDate = Timestamp.fromDate(updates.endDate);
  await updateDoc(docRef, payload);
}

export async function deleteEvent(coupleId: string, eventId: string) {
  await deleteDoc(doc(db, 'couples', coupleId, 'events', eventId));
}
