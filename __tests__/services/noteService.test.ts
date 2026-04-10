/**
 * Tests for noteService — shared notes CRUD operations in Firestore.
 */

import {
  fetchNotes,
  subscribeNotes,
  createNote,
  updateNote,
  deleteNote,
} from '@/src/services/noteService';
import type { SharedNote } from '@/src/types';

const mockGetDocs = jest.fn();
const mockAddDoc = jest.fn();
const mockUpdateDoc = jest.fn();
const mockDeleteDoc = jest.fn();
const mockOnSnapshot = jest.fn();

jest.mock('firebase/firestore', () => ({
  collection: jest.fn(),
  doc: jest.fn(),
  query: jest.fn(),
  orderBy: jest.fn(),
  getDocs: (...args: unknown[]) => mockGetDocs(...args),
  addDoc: (...args: unknown[]) => mockAddDoc(...args),
  updateDoc: (...args: unknown[]) => mockUpdateDoc(...args),
  deleteDoc: (...args: unknown[]) => mockDeleteDoc(...args),
  onSnapshot: (...args: unknown[]) => mockOnSnapshot(...args),
  serverTimestamp: jest.fn(() => ({ _type: 'serverTimestamp' })),
}));

jest.mock('@/src/services/firebase', () => ({
  db: {},
}));

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
function makeFirestoreDoc(id: string, data: Record<string, unknown>) {
  return {
    id,
    data: () => data,
  };
}

function makeTimestamp(date: Date) {
  return { toDate: () => date };
}

const now = new Date('2026-03-08T10:00:00.000Z');

function makeNoteData(overrides: Record<string, unknown> = {}) {
  return {
    coupleId: 'couple-1',
    title: 'Groceries',
    content: 'Milk, eggs, bread',
    category: 'general',
    pinned: false,
    createdBy: 'user-1',
    updatedBy: 'user-1',
    createdAt: makeTimestamp(now),
    updatedAt: makeTimestamp(now),
    ...overrides,
  };
}

function makeNoteInput(
  overrides: Partial<Omit<SharedNote, 'id' | 'createdAt' | 'updatedAt'>> = {},
): Omit<SharedNote, 'id' | 'createdAt' | 'updatedAt'> {
  return {
    coupleId: 'couple-1',
    title: 'Groceries',
    content: 'Milk, eggs, bread',
    category: 'general',
    pinned: false,
    createdBy: 'user-1',
    updatedBy: 'user-1',
    ...overrides,
  };
}

/* ------------------------------------------------------------------ */
/*  Tests                                                              */
/* ------------------------------------------------------------------ */
describe('noteService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  /* ================================================================ */
  /*  fetchNotes                                                       */
  /* ================================================================ */
  describe('fetchNotes', () => {
    it('returns an array of mapped SharedNote objects', async () => {
      mockGetDocs.mockResolvedValue({
        docs: [
          makeFirestoreDoc('note-1', makeNoteData({ title: 'Shopping' })),
          makeFirestoreDoc('note-2', makeNoteData({ title: 'Reminders', pinned: true })),
        ],
      });

      const notes = await fetchNotes('couple-1');

      expect(notes).toHaveLength(2);
      expect(notes[0].id).toBe('note-1');
      expect(notes[0].title).toBe('Shopping');
      expect(notes[1].pinned).toBe(true);
    });

    it('returns an empty array when no notes exist', async () => {
      mockGetDocs.mockResolvedValue({ docs: [] });

      const notes = await fetchNotes('couple-1');

      expect(notes).toEqual([]);
    });

    it('applies fallback defaults for missing Firestore fields', async () => {
      mockGetDocs.mockResolvedValue({
        docs: [makeFirestoreDoc('note-empty', {})],
      });

      const notes = await fetchNotes('couple-1');

      expect(notes[0].coupleId).toBe('');
      expect(notes[0].title).toBe('');
      expect(notes[0].content).toBe('');
      expect(notes[0].category).toBe('general');
      expect(notes[0].pinned).toBe(false);
      expect(notes[0].createdBy).toBe('');
      expect(notes[0].updatedBy).toBe('');
      expect(notes[0].createdAt).toBeInstanceOf(Date);
      expect(notes[0].updatedAt).toBeInstanceOf(Date);
    });

    it('maps Firestore Timestamp fields via toDate()', async () => {
      const createdAt = new Date('2026-01-01');
      const updatedAt = new Date('2026-02-01');

      mockGetDocs.mockResolvedValue({
        docs: [
          makeFirestoreDoc(
            'note-ts',
            makeNoteData({
              createdAt: makeTimestamp(createdAt),
              updatedAt: makeTimestamp(updatedAt),
            }),
          ),
        ],
      });

      const notes = await fetchNotes('couple-1');

      expect(notes[0].createdAt).toEqual(createdAt);
      expect(notes[0].updatedAt).toEqual(updatedAt);
    });

    it('maps all SharedNote fields correctly', async () => {
      mockGetDocs.mockResolvedValue({
        docs: [
          makeFirestoreDoc(
            'note-full',
            makeNoteData({
              coupleId: 'couple-42',
              title: 'Full Note',
              content: 'Full content',
              category: 'recipe',
              pinned: true,
              createdBy: 'user-A',
              updatedBy: 'user-B',
            }),
          ),
        ],
      });

      const notes = await fetchNotes('couple-1');
      const note = notes[0];

      expect(note.id).toBe('note-full');
      expect(note.coupleId).toBe('couple-42');
      expect(note.title).toBe('Full Note');
      expect(note.content).toBe('Full content');
      expect(note.category).toBe('recipe');
      expect(note.pinned).toBe(true);
      expect(note.createdBy).toBe('user-A');
      expect(note.updatedBy).toBe('user-B');
    });
  });

  /* ================================================================ */
  /*  subscribeNotes                                                   */
  /* ================================================================ */
  describe('subscribeNotes', () => {
    it('sets up onSnapshot listener and returns the unsubscribe function', () => {
      const mockUnsubscribe = jest.fn();
      mockOnSnapshot.mockReturnValue(mockUnsubscribe);

      const onData = jest.fn();
      const onError = jest.fn();
      const unsub = subscribeNotes('couple-1', onData, onError);

      expect(mockOnSnapshot).toHaveBeenCalledTimes(1);
      expect(unsub).toBe(mockUnsubscribe);
    });

    it('calls onData with mapped notes when snapshot arrives', () => {
      mockOnSnapshot.mockImplementation((_q: unknown, onNext: Function) => {
        onNext({
          docs: [makeFirestoreDoc('note-live', makeNoteData({ title: 'Live Note' }))],
        });
        return jest.fn();
      });

      const onData = jest.fn();
      const onError = jest.fn();
      subscribeNotes('couple-1', onData, onError);

      expect(onData).toHaveBeenCalledTimes(1);
      const notes = onData.mock.calls[0][0];
      expect(notes).toHaveLength(1);
      expect(notes[0].title).toBe('Live Note');
      expect(notes[0].id).toBe('note-live');
    });

    it('calls onData with empty array when snapshot has no docs', () => {
      mockOnSnapshot.mockImplementation((_q: unknown, onNext: Function) => {
        onNext({ docs: [] });
        return jest.fn();
      });

      const onData = jest.fn();
      subscribeNotes('couple-1', onData, jest.fn());

      expect(onData).toHaveBeenCalledWith([]);
    });

    it('passes error handler to onSnapshot', () => {
      const mockError = new Error('Firestore snapshot error');
      mockOnSnapshot.mockImplementation((_q: unknown, _onNext: Function, onErr: Function) => {
        onErr(mockError);
        return jest.fn();
      });

      const onError = jest.fn();
      subscribeNotes('couple-1', jest.fn(), onError);

      expect(onError).toHaveBeenCalledWith(mockError);
    });
  });

  /* ================================================================ */
  /*  createNote                                                       */
  /* ================================================================ */
  describe('createNote', () => {
    it('creates a note and returns the new document ID', async () => {
      mockAddDoc.mockResolvedValue({ id: 'new-note-1' });

      const id = await createNote('couple-1', makeNoteInput());

      expect(id).toBe('new-note-1');
      expect(mockAddDoc).toHaveBeenCalledTimes(1);
    });

    it('throws when coupleId is empty', async () => {
      await expect(createNote('', makeNoteInput({ coupleId: '' }))).rejects.toThrow(
        'coupleId and title are required',
      );
    });

    it('throws when title is empty string', async () => {
      await expect(createNote('couple-1', makeNoteInput({ title: '' }))).rejects.toThrow(
        'coupleId and title are required',
      );
    });

    it('throws when title is whitespace only', async () => {
      await expect(createNote('couple-1', makeNoteInput({ title: '   ' }))).rejects.toThrow(
        'coupleId and title are required',
      );
    });

    it('throws when title exceeds 200 characters', async () => {
      await expect(
        createNote('couple-1', makeNoteInput({ title: 'x'.repeat(201) })),
      ).rejects.toThrow('Title must not exceed 200 characters');
    });

    it('accepts a title of exactly 200 characters', async () => {
      mockAddDoc.mockResolvedValue({ id: 'note-max' });

      const id = await createNote('couple-1', makeNoteInput({ title: 'x'.repeat(200) }));

      expect(id).toBe('note-max');
    });

    it('strips undefined values from the payload before writing', async () => {
      mockAddDoc.mockResolvedValue({ id: 'note-clean' });

      await createNote('couple-1', {
        coupleId: 'couple-1',
        title: 'Clean note',
        content: 'Some content',
        category: 'general',
        pinned: false,
        createdBy: 'user-1',
        updatedBy: undefined as unknown as string,
      });

      const payload = mockAddDoc.mock.calls[0][1];
      expect(Object.keys(payload)).not.toContain('updatedBy');
    });

    it('includes serverTimestamp for createdAt and updatedAt', async () => {
      mockAddDoc.mockResolvedValue({ id: 'note-ts' });

      await createNote('couple-1', makeNoteInput());

      const payload = mockAddDoc.mock.calls[0][1];
      expect(payload.createdAt).toEqual({ _type: 'serverTimestamp' });
      expect(payload.updatedAt).toEqual({ _type: 'serverTimestamp' });
    });
  });

  /* ================================================================ */
  /*  updateNote                                                       */
  /* ================================================================ */
  describe('updateNote', () => {
    it('calls updateDoc with the provided fields and updatedAt timestamp', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);

      await updateNote('couple-1', 'note-1', { title: 'Updated title' });

      expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.title).toBe('Updated title');
      expect(payload.updatedAt).toEqual({ _type: 'serverTimestamp' });
    });

    it('strips undefined values from the update payload', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);

      await updateNote('couple-1', 'note-1', {
        title: 'New title',
        content: undefined,
      });

      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(Object.keys(payload)).not.toContain('content');
    });

    it('removes the id field from the payload before writing', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);

      await updateNote('couple-1', 'note-1', {
        id: 'note-1',
        title: 'Without id',
      });

      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(Object.keys(payload)).not.toContain('id');
    });

    it('always appends updatedAt even with an empty updates object', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);

      await updateNote('couple-1', 'note-1', {});

      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.updatedAt).toEqual({ _type: 'serverTimestamp' });
    });
  });

  /* ================================================================ */
  /*  deleteNote                                                       */
  /* ================================================================ */
  describe('deleteNote', () => {
    it('calls deleteDoc once', async () => {
      mockDeleteDoc.mockResolvedValue(undefined);

      await deleteNote('couple-1', 'note-1');

      expect(mockDeleteDoc).toHaveBeenCalledTimes(1);
    });

    it('propagates errors thrown by deleteDoc', async () => {
      mockDeleteDoc.mockRejectedValueOnce(new Error('Permission denied'));

      await expect(deleteNote('couple-1', 'note-1')).rejects.toThrow('Permission denied');
    });
  });
});
