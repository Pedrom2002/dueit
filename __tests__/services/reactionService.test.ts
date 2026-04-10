/**
 * Tests for reactionService — reaction validation and Firestore operations.
 */

import {
  addReaction,
  removeReaction,
  REACTION_EMOJIS,
  type Reaction,
} from '@/src/services/reactionService';
import { logger } from '@/src/utils/logger';

const mockUpdateDoc = jest.fn().mockResolvedValue(undefined);

jest.mock('firebase/firestore', () => ({
  doc: jest.fn((_db: unknown, ...path: string[]) => ({ path: path.join('/') })),
  updateDoc: (...args: any[]) => mockUpdateDoc(...args),
  arrayUnion: jest.fn((val: unknown) => ({ _type: 'arrayUnion', value: val })),
  arrayRemove: jest.fn((val: unknown) => ({ _type: 'arrayRemove', value: val })),
}));

jest.mock('@/src/services/firebase', () => ({
  db: { _type: 'mockDb' },
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { error: jest.fn() },
}));

describe('reactionService', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('REACTION_EMOJIS', () => {
    it('maps all reaction types to emojis', () => {
      expect(Object.keys(REACTION_EMOJIS)).toEqual(['love', 'star', 'fire', 'clap', 'laugh']);
      for (const emoji of Object.values(REACTION_EMOJIS)) {
        expect(typeof emoji).toBe('string');
        expect(emoji.length).toBeGreaterThan(0);
      }
    });
  });

  describe('addReaction', () => {
    it('adds a reaction to a task', async () => {
      await addReaction('couple-1', 'task-1', 'user-1', 'love');
      expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.reactions._type).toBe('arrayUnion');
      expect(payload.reactions.value.type).toBe('love');
      expect(payload.reactions.value.userId).toBe('user-1');
      expect(typeof payload.reactions.value.timestamp).toBe('number');
    });

    it('rejects invalid reaction type', async () => {
      await expect(addReaction('couple-1', 'task-1', 'user-1', 'invalid' as any)).rejects.toThrow(
        'Invalid reaction type',
      );
      expect(mockUpdateDoc).not.toHaveBeenCalled();
    });

    it('logs error and rethrows when updateDoc fails', async () => {
      const mockError = new Error('Firestore write failed');
      mockUpdateDoc.mockRejectedValueOnce(mockError);

      await expect(addReaction('couple-1', 'task-1', 'user-1', 'fire')).rejects.toThrow(
        'Firestore write failed',
      );

      expect(logger.error).toHaveBeenCalledWith('Failed to add reaction', mockError, {
        taskId: 'task-1',
        type: 'fire',
      });
    });

    it('returns early when db is null', async () => {
      jest.resetModules();

      jest.doMock('@/src/services/firebase', () => ({ db: null }));
      jest.doMock('@/src/utils/logger', () => ({ logger: { error: jest.fn() } }));
      jest.doMock('firebase/firestore', () => ({
        doc: jest.fn(),
        updateDoc: jest.fn(),
        arrayUnion: jest.fn(),
        arrayRemove: jest.fn(),
      }));

      const { addReaction: addReactionNoDb } = require('@/src/services/reactionService');
      const { updateDoc: mockUpdateDocInner } = require('firebase/firestore');

      await addReactionNoDb('couple-1', 'task-1', 'user-1', 'love');
      expect(mockUpdateDocInner).not.toHaveBeenCalled();
    });
  });

  describe('removeReaction', () => {
    it('removes a reaction from a task', async () => {
      const reaction: Reaction = { type: 'fire', userId: 'user-1', timestamp: 12345 };
      await removeReaction('couple-1', 'task-1', reaction);
      expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
      const payload = mockUpdateDoc.mock.calls[0][1];
      expect(payload.reactions._type).toBe('arrayRemove');
      expect(payload.reactions.value).toEqual(reaction);
    });

    it('logs error and rethrows when updateDoc fails', async () => {
      const mockError = new Error('Firestore remove failed');
      mockUpdateDoc.mockRejectedValueOnce(mockError);

      const reaction: Reaction = { type: 'love', userId: 'user-1', timestamp: 99999 };
      await expect(removeReaction('couple-1', 'task-1', reaction)).rejects.toThrow(
        'Firestore remove failed',
      );

      expect(logger.error).toHaveBeenCalledWith('Failed to remove reaction', mockError, {
        taskId: 'task-1',
      });
    });

    it('returns early when db is null', async () => {
      jest.resetModules();

      jest.doMock('@/src/services/firebase', () => ({ db: null }));
      jest.doMock('@/src/utils/logger', () => ({ logger: { error: jest.fn() } }));
      jest.doMock('firebase/firestore', () => ({
        doc: jest.fn(),
        updateDoc: jest.fn(),
        arrayUnion: jest.fn(),
        arrayRemove: jest.fn(),
      }));

      const { removeReaction: removeReactionNoDb } = require('@/src/services/reactionService');
      const { updateDoc: mockUpdateDocInner } = require('firebase/firestore');

      const reaction = { type: 'love', userId: 'user-1', timestamp: 12345 };
      await removeReactionNoDb('couple-1', 'task-1', reaction);
      expect(mockUpdateDocInner).not.toHaveBeenCalled();
    });
  });
});
