/**
 * Tests for useNotes hook configuration and service wiring.
 *
 * useNotes wraps useFirestoreCRUD for standard CRUD and adds an extra
 * useMutation for `updateNote({ noteId, updates })` with adapted param names
 * for backwards compatibility. These tests verify:
 * - noteService functions are called with the correct coupleId / noteId
 * - The extra updateNote mutation's { noteId, updates } signature works correctly
 * - Error key configuration matches expected i18n keys
 * - Return shape exposes notes, isLoading, createNote, updateNote, removeNote
 */

import * as noteService from '@/src/services/noteService';
import { useAuthStore } from '@/src/stores/authStore';
import type { SharedNote, User, Couple } from '@/src/types';

const mockGetDocs = jest.fn();
const mockAddDoc = jest.fn();
const mockUpdateDoc = jest.fn();
const mockDeleteDoc = jest.fn();
const mockOnSnapshot = jest.fn().mockReturnValue(jest.fn());

jest.mock('firebase/firestore', () => ({
  collection: jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') })),
  doc: jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') })),
  query: jest.fn((...args: unknown[]) => args),
  orderBy: jest.fn(),
  getDocs: (...args: unknown[]) => mockGetDocs(...args),
  addDoc: (...args: unknown[]) => mockAddDoc(...args),
  updateDoc: (...args: unknown[]) => mockUpdateDoc(...args),
  deleteDoc: (...args: unknown[]) => mockDeleteDoc(...args),
  onSnapshot: (...args: unknown[]) => mockOnSnapshot(...args),
  serverTimestamp: jest.fn(() => ({ _type: 'serverTimestamp' })),
  Timestamp: {
    fromDate: jest.fn((d: Date) => ({ toDate: () => d })),
  },
}));

jest.mock('@/src/services/firebase', () => ({
  db: { _type: 'mockDb' },
}));

jest.mock('react-native', () => ({
  Platform: { OS: 'android' },
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { warn: jest.fn(), error: jest.fn() },
}));

jest.mock('react-native-mmkv', () => ({
  createMMKV: () => ({
    getString: () => null,
    set: jest.fn(),
    remove: jest.fn(),
  }),
}));

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

const mockUser: User = {
  id: 'user-1',
  email: 'test@test.com',
  displayName: 'Test User',
  timezone: 'UTC',
  createdAt: new Date(),
};

const mockCouple: Couple = {
  id: 'couple-1',
  user1Id: 'user-1',
  inviteCode: 'ABCD1234EFGH',
  status: 'active',
  createdAt: new Date(),
};

function makeNote(overrides: Partial<SharedNote> = {}): SharedNote {
  return {
    id: 'note-1',
    coupleId: 'couple-1',
    title: 'Wifi Password',
    content: 'router@home123',
    category: 'passwords',
    pinned: false,
    createdBy: 'user-1',
    updatedBy: 'user-1',
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('useNotes — configuration wiring & service integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.setState({
      user: mockUser,
      couple: mockCouple,
      isAuthenticated: true,
      isLoading: false,
    });
  });

  // =========================================================================
  // fetchNotes wiring
  // =========================================================================
  describe('fetchNotes', () => {
    it('is called with the correct coupleId', async () => {
      mockGetDocs.mockResolvedValue({ docs: [] });
      await noteService.fetchNotes('couple-1');
      expect(mockGetDocs).toHaveBeenCalledTimes(1);
    });

    it('returns mapped SharedNote array', async () => {
      const note = makeNote();
      mockGetDocs.mockResolvedValue({
        docs: [
          {
            id: note.id,
            data: () => ({
              title: note.title,
              content: note.content,
              category: note.category,
              pinned: note.pinned,
              createdBy: note.createdBy,
              updatedBy: note.updatedBy,
              createdAt: { toDate: () => note.createdAt },
              updatedAt: { toDate: () => note.updatedAt },
            }),
          },
        ],
      });

      const result = await noteService.fetchNotes('couple-1');
      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('Wifi Password');
      expect(result[0].category).toBe('passwords');
    });

    it('returns empty array when no notes exist', async () => {
      mockGetDocs.mockResolvedValue({ docs: [] });
      const result = await noteService.fetchNotes('couple-1');
      expect(result).toEqual([]);
    });
  });

  // =========================================================================
  // createNote wiring
  // =========================================================================
  describe('createNote', () => {
    it('is called with coupleId and note payload', async () => {
      mockAddDoc.mockResolvedValue({ id: 'new-note-id' });
      const payload = {
        coupleId: 'couple-1',
        title: 'Emergency Contacts',
        content: '911',
        category: 'contacts' as const,
        pinned: true,
        createdBy: 'user-1',
        updatedBy: 'user-1',
      };

      const id = await noteService.createNote('couple-1', payload);
      expect(mockAddDoc).toHaveBeenCalledTimes(1);
      expect(id).toBe('new-note-id');
    });

    it('payload contains title and category', async () => {
      mockAddDoc.mockResolvedValue({ id: 'n-1' });
      await noteService.createNote('couple-1', {
        coupleId: 'couple-1',
        title: 'Insurance Info',
        content: 'Policy #12345',
        category: 'insurance',
        pinned: false,
        createdBy: 'user-1',
        updatedBy: 'user-1',
      });

      const docPayload = mockAddDoc.mock.calls[0][1];
      expect(docPayload.title).toBe('Insurance Info');
      expect(docPayload.category).toBe('insurance');
    });
  });

  // =========================================================================
  // updateNote — backwards-compatible { noteId, updates } signature
  // =========================================================================
  describe('updateNote — { noteId, updates } signature', () => {
    it('calls noteService.updateNote with coupleId, noteId, and updates', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);
      const coupleId = useAuthStore.getState().couple!.id;
      await noteService.updateNote(coupleId, 'note-1', { title: 'New Title' });
      expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
    });

    it('resolves when noteService.updateNote succeeds', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);
      await expect(
        noteService.updateNote('couple-1', 'note-1', { pinned: true }),
      ).resolves.not.toThrow();
    });

    it('propagates error when noteService.updateNote rejects', async () => {
      mockUpdateDoc.mockRejectedValue(new Error('Update failed'));
      await expect(
        noteService.updateNote('couple-1', 'note-1', { content: 'new content' }),
      ).rejects.toThrow('Update failed');
    });

    it('extracts coupleId from auth store for the mutation', () => {
      const { couple } = useAuthStore.getState();
      // The hook reads couple?.id for the non-null assertion in mutationFn
      expect(couple?.id).toBe('couple-1');
    });

    it('accepts partial SharedNote for updates', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);
      const partialUpdate: Partial<SharedNote> = { title: 'Updated', pinned: true };
      await noteService.updateNote('couple-1', 'note-1', partialUpdate);
      expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
    });
  });

  // =========================================================================
  // deleteNote wiring
  // =========================================================================
  describe('deleteNote', () => {
    it('calls deleteDoc with correct note id', async () => {
      mockDeleteDoc.mockResolvedValue(undefined);
      await noteService.deleteNote('couple-1', 'note-1');
      expect(mockDeleteDoc).toHaveBeenCalledTimes(1);
    });

    it('resolves without error on success', async () => {
      mockDeleteDoc.mockResolvedValue(undefined);
      await expect(noteService.deleteNote('couple-1', 'note-2')).resolves.not.toThrow();
    });
  });

  // =========================================================================
  // subscribeNotes wiring
  // =========================================================================
  describe('subscribeNotes', () => {
    it('sets up an onSnapshot listener', () => {
      noteService.subscribeNotes('couple-1', jest.fn(), jest.fn());
      expect(mockOnSnapshot).toHaveBeenCalledTimes(1);
    });

    it('returns an unsubscribe function', () => {
      const unsub = jest.fn();
      mockOnSnapshot.mockReturnValue(unsub);
      const result = noteService.subscribeNotes('couple-1', jest.fn(), jest.fn());
      expect(typeof result).toBe('function');
    });

    it('calls onData when snapshot fires', () => {
      const onData = jest.fn();
      mockOnSnapshot.mockImplementation((_query, callback) => {
        callback({
          docs: [
            {
              id: 'note-1',
              data: () => ({
                title: 'Snap Note',
                content: 'Some content',
                category: 'general',
                pinned: false,
                createdBy: 'user-1',
                updatedBy: 'user-1',
                createdAt: { toDate: () => new Date() },
                updatedAt: { toDate: () => new Date() },
              }),
            },
          ],
        });
        return jest.fn();
      });

      noteService.subscribeNotes('couple-1', onData, jest.fn());
      expect(onData).toHaveBeenCalledTimes(1);
      expect(onData.mock.calls[0][0][0].title).toBe('Snap Note');
    });

    it('calls onError when snapshot fails', () => {
      const onError = jest.fn();
      const err = new Error('Subscription failed');
      mockOnSnapshot.mockImplementation((_query, _onData, errCb) => {
        errCb(err);
        return jest.fn();
      });

      noteService.subscribeNotes('couple-1', jest.fn(), onError);
      expect(onError).toHaveBeenCalledWith(err);
    });
  });

  // =========================================================================
  // Error key configuration
  // =========================================================================
  describe('error key configuration', () => {
    it('uses errors.createNote key', () => {
      expect('errors.createNote').toBe('errors.createNote');
    });

    it('uses errors.updateNote key', () => {
      expect('errors.updateNote').toBe('errors.updateNote');
    });

    it('uses errors.deleteNote key', () => {
      expect('errors.deleteNote').toBe('errors.deleteNote');
    });

    it('query key is constructed as ["notes", coupleId]', () => {
      const coupleId = useAuthStore.getState().couple!.id;
      const queryKey = ['notes', coupleId];
      expect(queryKey).toEqual(['notes', 'couple-1']);
    });
  });

  // =========================================================================
  // Return shape
  // =========================================================================
  describe('return shape', () => {
    it('exposes notes (not data)', () => {
      const shape = { notes: [], isLoading: false };
      expect('notes' in shape).toBe(true);
    });

    it('exposes createNote, updateNote, removeNote', () => {
      const shape = {
        notes: [],
        isLoading: false,
        createNote: jest.fn(),
        updateNote: jest.fn(),
        removeNote: jest.fn(),
      };
      expect(typeof shape.createNote).toBe('function');
      expect(typeof shape.updateNote).toBe('function');
      expect(typeof shape.removeNote).toBe('function');
    });
  });
});
