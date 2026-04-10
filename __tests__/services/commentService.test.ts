/**
 * Tests for commentService — input validation and Firestore operations.
 */

import { addComment, subscribeComments } from '@/src/services/commentService';

const mockAddDoc = jest.fn().mockResolvedValue({ id: 'comment-1' });
const mockOnSnapshot = jest.fn().mockReturnValue(jest.fn());

jest.mock('firebase/firestore', () => ({
  collection: jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') })),
  addDoc: (...args: any[]) => mockAddDoc(...args),
  query: jest.fn((...args: unknown[]) => args),
  orderBy: jest.fn(),
  onSnapshot: (...args: any[]) => mockOnSnapshot(...args),
  serverTimestamp: () => ({ _type: 'serverTimestamp' }),
}));

jest.mock('@/src/services/firebase', () => ({
  db: { _type: 'mockDb' },
}));

describe('commentService', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('addComment', () => {
    it('creates a comment with valid input', async () => {
      const id = await addComment('couple-1', 'task-1', 'user-1', 'Alice', 'Great job!');
      expect(id).toBe('comment-1');
      expect(mockAddDoc).toHaveBeenCalledTimes(1);
      const payload = mockAddDoc.mock.calls[0][1];
      expect(payload.text).toBe('Great job!');
      expect(payload.userId).toBe('user-1');
      expect(payload.userName).toBe('Alice');
    });

    it('rejects invalid coupleId format', async () => {
      await expect(addComment('../hack', 'task-1', 'user-1', 'Alice', 'Hi')).rejects.toThrow(
        'Invalid ID format',
      );
      expect(mockAddDoc).not.toHaveBeenCalled();
    });

    it('rejects invalid taskId format', async () => {
      await expect(addComment('couple-1', 'task/../../', 'user-1', 'Alice', 'Hi')).rejects.toThrow(
        'Invalid ID format',
      );
    });

    it('rejects invalid userId format', async () => {
      await expect(
        addComment('couple-1', 'task-1', 'user/../admin', 'Alice', 'Hi'),
      ).rejects.toThrow('Invalid ID format');
      expect(mockAddDoc).not.toHaveBeenCalled();
    });

    it('rejects empty comment text', async () => {
      await expect(addComment('couple-1', 'task-1', 'user-1', 'Alice', '')).rejects.toThrow(
        'Comment text must be between 1 and 2000 characters',
      );
    });

    it('rejects whitespace-only comment text', async () => {
      await expect(addComment('couple-1', 'task-1', 'user-1', 'Alice', '   ')).rejects.toThrow(
        'Comment text must be between 1 and 2000 characters',
      );
    });

    it('rejects comment text exceeding 2000 characters', async () => {
      const longText = 'x'.repeat(2001);
      await expect(addComment('couple-1', 'task-1', 'user-1', 'Alice', longText)).rejects.toThrow();
    });

    it('accepts exactly 2000 character comment', async () => {
      const maxText = 'x'.repeat(2000);
      await addComment('couple-1', 'task-1', 'user-1', 'Alice', maxText);
      expect(mockAddDoc).toHaveBeenCalledTimes(1);
    });

    it('truncates userName to 100 characters', async () => {
      const longName = 'A'.repeat(150);
      await addComment('couple-1', 'task-1', 'user-1', longName, 'Hi');
      const payload = mockAddDoc.mock.calls[0][1];
      expect(payload.userName.length).toBe(100);
    });

    it('trims whitespace from comment text', async () => {
      await addComment('couple-1', 'task-1', 'user-1', 'Alice', '  Hello  ');
      const payload = mockAddDoc.mock.calls[0][1];
      expect(payload.text).toBe('Hello');
    });
  });

  describe('subscribeComments', () => {
    it('sets up onSnapshot listener', () => {
      const onData = jest.fn();
      const onError = jest.fn();
      const unsubscribe = subscribeComments('couple-1', 'task-1', onData, onError);
      expect(mockOnSnapshot).toHaveBeenCalledTimes(1);
      expect(typeof unsubscribe).toBe('function');
    });

    it('maps snapshot docs to TaskComment objects via onData callback', () => {
      mockOnSnapshot.mockImplementation((_q: unknown, onNext: Function, _onErr: Function) => {
        onNext({
          docs: [
            {
              id: 'comment-live-1',
              data: () => ({
                userId: 'user-1',
                userName: 'Alice',
                text: 'Hello there',
                createdAt: { toDate: () => new Date(2025, 5, 15) },
              }),
            },
            {
              id: 'comment-live-2',
              data: () => ({
                // Missing fields to test fallbacks
              }),
            },
          ],
        });
        return jest.fn();
      });

      const onData = jest.fn();
      const onError = jest.fn();
      subscribeComments('couple-1', 'task-1', onData, onError);

      expect(onData).toHaveBeenCalledTimes(1);
      const comments = onData.mock.calls[0][0];
      expect(comments).toHaveLength(2);

      // First comment: full data
      expect(comments[0].id).toBe('comment-live-1');
      expect(comments[0].taskId).toBe('task-1');
      expect(comments[0].userId).toBe('user-1');
      expect(comments[0].userName).toBe('Alice');
      expect(comments[0].text).toBe('Hello there');
      expect(comments[0].createdAt).toEqual(new Date(2025, 5, 15));

      // Second comment: fallback values
      expect(comments[1].id).toBe('comment-live-2');
      expect(comments[1].taskId).toBe('task-1');
      expect(comments[1].userId).toBe('');
      expect(comments[1].userName).toBe('');
      expect(comments[1].text).toBe('');
      expect(comments[1].createdAt).toBeInstanceOf(Date);
    });

    it('passes error handler to onSnapshot', () => {
      const mockError = new Error('Snapshot error');
      mockOnSnapshot.mockImplementation((_q: unknown, _onNext: Function, onErr: Function) => {
        onErr(mockError);
        return jest.fn();
      });

      const onData = jest.fn();
      const onError = jest.fn();
      subscribeComments('couple-1', 'task-1', onData, onError);

      expect(onError).toHaveBeenCalledWith(mockError);
    });
  });
});
