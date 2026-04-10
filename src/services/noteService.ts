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
  type DocumentData,
} from 'firebase/firestore';
import { db } from './firebase';
import { encryptField, decryptField } from './cryptoService';
import type { SharedNote } from '@/src/types';

function docToNote(id: string, data: DocumentData): SharedNote {
  const coupleId = data.coupleId ?? '';
  return {
    id,
    coupleId,
    title: decryptField(data.title, coupleId) ?? '',
    content: decryptField(data.content, coupleId) ?? '',
    category: data.category ?? 'general',
    pinned: data.pinned ?? false,
    createdBy: data.createdBy ?? '',
    updatedBy: data.updatedBy ?? '',
    createdAt: data.createdAt?.toDate() ?? new Date(),
    updatedAt: data.updatedAt?.toDate() ?? new Date(),
  };
}

function notesRef(coupleId: string) {
  return collection(db, 'couples', coupleId, 'notes');
}

export async function fetchNotes(coupleId: string): Promise<SharedNote[]> {
  const q = query(notesRef(coupleId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => docToNote(d.id, d.data()));
}

export function subscribeNotes(
  coupleId: string,
  onData: (notes: SharedNote[]) => void,
  onError: (error: Error) => void,
) {
  const q = query(notesRef(coupleId), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const notes = snapshot.docs.map((d) => docToNote(d.id, d.data()));
      onData(notes);
    },
    onError,
  );
}

export async function createNote(
  coupleId: string,
  note: Omit<SharedNote, 'id' | 'createdAt' | 'updatedAt'>,
) {
  if (!coupleId || !note.title?.trim()) {
    throw new Error('coupleId and title are required');
  }
  if (note.title.length > 200) {
    throw new Error('Title must not exceed 200 characters');
  }
  // Encrypt sensitive fields before writing
  const encrypted = {
    ...note,
    title: encryptField(note.title, coupleId) ?? note.title,
    content: encryptField(note.content, coupleId) ?? note.content,
  };
  const cleaned = Object.fromEntries(Object.entries(encrypted).filter(([, v]) => v !== undefined));
  const ref = await addDoc(notesRef(coupleId), {
    ...cleaned,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateNote(coupleId: string, noteId: string, updates: Partial<SharedNote>) {
  // Encrypt sensitive fields before writing
  if (updates.title !== undefined) {
    updates = { ...updates, title: encryptField(updates.title, coupleId) ?? updates.title };
  }
  if (updates.content !== undefined) {
    updates = { ...updates, content: encryptField(updates.content, coupleId) ?? updates.content };
  }
  const docRef = doc(db, 'couples', coupleId, 'notes', noteId);
  // Strip undefined values — Firestore rejects them in updateDoc
  const cleaned = Object.fromEntries(Object.entries(updates).filter(([, v]) => v !== undefined));
  const payload: Record<string, unknown> = { ...cleaned, updatedAt: serverTimestamp() };
  delete payload.id;
  await updateDoc(docRef, payload);
}

export async function deleteNote(coupleId: string, noteId: string) {
  await deleteDoc(doc(db, 'couples', coupleId, 'notes', noteId));
}
