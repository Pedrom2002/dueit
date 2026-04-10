/**
 * Tests for eventService — calendar event CRUD operations.
 */

import {
  fetchEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  subscribeEvents,
} from '@/src/services/eventService';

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
  Timestamp: {
    fromDate: jest.fn((d: Date) => ({ toDate: () => d, seconds: Math.floor(d.getTime() / 1000) })),
  },
  getFirestore: jest.fn(),
}));

jest.mock('@/src/services/firebase', () => ({
  db: {},
}));

jest.mock('react-native', () => ({
  Platform: { OS: 'android' },
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { warn: jest.fn(), error: jest.fn() },
}));

describe('eventService', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('fetchEvents', () => {
    it('returns array of events from Firestore', async () => {
      mockGetDocs.mockResolvedValue({
        docs: [
          {
            id: 'event-1',
            data: () => ({
              title: 'Meeting',
              date: { toDate: () => new Date(2025, 5, 15) },
              color: '#FF0000',
              createdAt: { toDate: () => new Date() },
              updatedAt: { toDate: () => new Date() },
            }),
          },
        ],
      });

      const events = await fetchEvents('couple-1');
      expect(events).toHaveLength(1);
      expect(events[0].title).toBe('Meeting');
      expect(events[0].id).toBe('event-1');
    });

    it('returns empty array when no events', async () => {
      mockGetDocs.mockResolvedValue({ docs: [] });

      const events = await fetchEvents('couple-1');
      expect(events).toEqual([]);
    });

    it('uses fallback values for missing document fields', async () => {
      mockGetDocs.mockResolvedValue({
        docs: [
          {
            id: 'event-2',
            data: () => ({
              // All fields missing to test fallbacks
            }),
          },
        ],
      });

      const events = await fetchEvents('couple-1');
      expect(events).toHaveLength(1);
      expect(events[0].coupleId).toBe('');
      expect(events[0].title).toBe('');
      expect(events[0].color).toBe('#FF6B6B');
      expect(events[0].createdBy).toBe('');
      expect(events[0].date).toBeInstanceOf(Date);
      expect(events[0].createdAt).toBeInstanceOf(Date);
      expect(events[0].updatedAt).toBeInstanceOf(Date);
    });

    it('maps optional fields (endDate, time, endTime, description, assignedTo)', async () => {
      const endDate = new Date(2025, 5, 16);
      mockGetDocs.mockResolvedValue({
        docs: [
          {
            id: 'event-3',
            data: () => ({
              title: 'Full event',
              date: { toDate: () => new Date(2025, 5, 15) },
              endDate: { toDate: () => endDate },
              time: '14:00',
              endTime: '15:00',
              description: 'A test event',
              assignedTo: 'user-1',
              createdAt: { toDate: () => new Date() },
              updatedAt: { toDate: () => new Date() },
            }),
          },
        ],
      });

      const events = await fetchEvents('couple-1');
      expect(events[0].endDate).toEqual(endDate);
      expect(events[0].time).toBe('14:00');
      expect(events[0].endTime).toBe('15:00');
      expect(events[0].description).toBe('A test event');
      expect(events[0].assignedTo).toBe('user-1');
    });
  });

  describe('subscribeEvents', () => {
    it('sets up onSnapshot listener and returns unsubscribe', () => {
      const mockUnsubscribe = jest.fn();
      mockOnSnapshot.mockReturnValue(mockUnsubscribe);

      const onData = jest.fn();
      const onError = jest.fn();
      const unsub = subscribeEvents('couple-1', onData, onError);

      expect(mockOnSnapshot).toHaveBeenCalledTimes(1);
      expect(unsub).toBe(mockUnsubscribe);
    });

    it('maps snapshot docs to events via onData callback', () => {
      mockOnSnapshot.mockImplementation((_q: unknown, onNext: Function) => {
        onNext({
          docs: [
            {
              id: 'event-live-1',
              data: () => ({
                title: 'Live event',
                date: { toDate: () => new Date(2025, 6, 1) },
                createdAt: { toDate: () => new Date() },
                updatedAt: { toDate: () => new Date() },
              }),
            },
          ],
        });
        return jest.fn();
      });

      const onData = jest.fn();
      const onError = jest.fn();
      subscribeEvents('couple-1', onData, onError);

      expect(onData).toHaveBeenCalledTimes(1);
      const events = onData.mock.calls[0][0];
      expect(events).toHaveLength(1);
      expect(events[0].title).toBe('Live event');
      expect(events[0].id).toBe('event-live-1');
    });

    it('passes error handler to onSnapshot', () => {
      const mockError = new Error('Snapshot error');
      mockOnSnapshot.mockImplementation((_q: unknown, _onNext: Function, onErr: Function) => {
        onErr(mockError);
        return jest.fn();
      });

      const onData = jest.fn();
      const onError = jest.fn();
      subscribeEvents('couple-1', onData, onError);

      expect(onError).toHaveBeenCalledWith(mockError);
    });
  });

  describe('createEvent', () => {
    it('creates event with server timestamps', async () => {
      mockAddDoc.mockResolvedValue({ id: 'new-event-1' });

      const eventId = await createEvent('couple-1', {
        title: 'Birthday',
        date: new Date(2025, 5, 20),
        color: '#00FF00',
        coupleId: 'couple-1',
        createdBy: 'user-1',
      } as any);

      expect(eventId).toBe('new-event-1');
      expect(mockAddDoc).toHaveBeenCalledTimes(1);
    });

    it('throws when coupleId is empty', async () => {
      await expect(
        createEvent('', {
          title: 'Test',
          date: new Date(),
          coupleId: '',
          createdBy: 'user-1',
          color: '#000',
        } as any),
      ).rejects.toThrow('coupleId and title are required');
    });

    it('throws when title is empty', async () => {
      await expect(
        createEvent('couple-1', {
          title: '',
          date: new Date(),
          coupleId: 'couple-1',
          createdBy: 'user-1',
          color: '#000',
        } as any),
      ).rejects.toThrow('coupleId and title are required');
    });

    it('throws when title is whitespace only', async () => {
      await expect(
        createEvent('couple-1', {
          title: '   ',
          date: new Date(),
          coupleId: 'couple-1',
          createdBy: 'user-1',
          color: '#000',
        } as any),
      ).rejects.toThrow('coupleId and title are required');
    });

    it('throws when title exceeds 200 characters', async () => {
      await expect(
        createEvent('couple-1', {
          title: 'x'.repeat(201),
          date: new Date(),
          coupleId: 'couple-1',
          createdBy: 'user-1',
          color: '#000',
        } as any),
      ).rejects.toThrow('Title must not exceed 200 characters');
    });

    it('creates event with endDate when provided', async () => {
      mockAddDoc.mockResolvedValue({ id: 'new-event-2' });
      const endDate = new Date(2025, 5, 21);

      await createEvent('couple-1', {
        title: 'Multi-day event',
        date: new Date(2025, 5, 20),
        endDate,
        color: '#FF0000',
        coupleId: 'couple-1',
        createdBy: 'user-1',
      } as any);

      const payload = mockAddDoc.mock.calls[0][1];
      expect(payload.endDate).toBeDefined();
      expect(payload.endDate.toDate()).toEqual(endDate);
    });

    it('sets endDate to null when not provided', async () => {
      mockAddDoc.mockResolvedValue({ id: 'new-event-3' });

      await createEvent('couple-1', {
        title: 'Single day',
        date: new Date(2025, 5, 20),
        color: '#FF0000',
        coupleId: 'couple-1',
        createdBy: 'user-1',
      } as any);

      const payload = mockAddDoc.mock.calls[0][1];
      expect(payload.endDate).toBeNull();
    });

    it('strips undefined values from event data', async () => {
      mockAddDoc.mockResolvedValue({ id: 'new-event-4' });

      await createEvent('couple-1', {
        title: 'Clean event',
        date: new Date(2025, 5, 20),
        color: '#FF0000',
        coupleId: 'couple-1',
        createdBy: 'user-1',
        description: undefined,
        assignedTo: undefined,
      } as any);

      const payload = mockAddDoc.mock.calls[0][1];
      expect(Object.keys(payload)).not.toContain('description');
      expect(Object.keys(payload)).not.toContain('assignedTo');
    });
  });

  describe('updateEvent', () => {
    it('updates event fields', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);

      await updateEvent('couple-1', 'event-1', { title: 'Updated Meeting' });
      expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
    });

    it('converts date to Timestamp when provided', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);
      const newDate = new Date(2025, 6, 1);

      await updateEvent('couple-1', 'event-1', { date: newDate });
      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.date).toBeDefined();
      expect(payload.date.toDate()).toEqual(newDate);
    });

    it('converts endDate to Timestamp when provided', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);
      const newEndDate = new Date(2025, 6, 2);

      await updateEvent('couple-1', 'event-1', { endDate: newEndDate });
      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.endDate).toBeDefined();
      expect(payload.endDate.toDate()).toEqual(newEndDate);
    });

    it('strips the id field from updates', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);

      await updateEvent('couple-1', 'event-1', { id: 'event-1', title: 'Test' } as any);
      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.id).toBeUndefined();
      expect(payload.title).toBe('Test');
    });

    it('strips undefined values from updates', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);

      await updateEvent('couple-1', 'event-1', {
        title: 'Updated',
        description: undefined,
      } as any);
      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(Object.keys(payload)).not.toContain('description');
    });

    it('adds updatedAt server timestamp', async () => {
      mockUpdateDoc.mockResolvedValue(undefined);

      await updateEvent('couple-1', 'event-1', { title: 'Test' });
      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.updatedAt).toEqual({ _type: 'serverTimestamp' });
    });
  });

  describe('deleteEvent', () => {
    it('deletes event document', async () => {
      mockDeleteDoc.mockResolvedValue(undefined);

      await deleteEvent('couple-1', 'event-1');
      expect(mockDeleteDoc).toHaveBeenCalledTimes(1);
    });
  });
});
