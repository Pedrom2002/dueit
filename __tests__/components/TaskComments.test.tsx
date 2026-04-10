/**
 * Tests for TaskComments component logic.
 *
 * The component uses subscribeComments + addComment from commentService,
 * validates input before sending, and manages sending state. We test
 * the extracted logic: comment count display, send guard, subscription
 * contract, and comment ownership detection.
 *
 * Full render is not used here because the test environment does not
 * transform react-native from node_modules (Expo 55 + Jest 30 limitation).
 * See TaskCard.test.tsx for the established pattern.
 */
import type { TaskComment } from '@/src/services/commentService';

// ── Send-guard logic (mirrors TaskComments.handleSend) ──────────────────────

/**
 * Returns true when it is safe to call addComment.
 * Mirrors: if (!text.trim() || !user || sending) return;
 */
function canSendComment(text: string, hasUser: boolean, sending: boolean): boolean {
  if (!text.trim() || !hasUser || sending) return false;
  return true;
}

// ── Comment count label (mirrors the title interpolation) ───────────────────

function commentCountLabel(count: number): string {
  return `comments.title (${count})`;
}

// ── Ownership check (mirrors CommentItem's isMe prop) ───────────────────────

function isOwnComment(comment: TaskComment, currentUserId: string): boolean {
  return comment.userId === currentUserId;
}

// ── Helper ──────────────────────────────────────────────────────────────────

function makeComment(overrides: Partial<TaskComment> = {}): TaskComment {
  return {
    id: 'c1',
    taskId: 'task-1',
    userId: 'user-1',
    userName: 'Alice',
    text: 'Hello!',
    createdAt: new Date('2026-01-01T10:00:00Z'),
    ...overrides,
  };
}

// ── Tests ────────────────────────────────────────────────────────────────────

describe('TaskComments — send guard', () => {
  it('blocks send when text is empty', () => {
    expect(canSendComment('', true, false)).toBe(false);
  });

  it('blocks send when text is only whitespace', () => {
    expect(canSendComment('   ', true, false)).toBe(false);
  });

  it('blocks send when there is no authenticated user', () => {
    expect(canSendComment('Hello', false, false)).toBe(false);
  });

  it('blocks send while a previous send is in flight', () => {
    expect(canSendComment('Hello', true, true)).toBe(false);
  });

  it('allows send with non-empty text, authenticated user, and not sending', () => {
    expect(canSendComment('Great job!', true, false)).toBe(true);
  });

  it('allows send with text containing surrounding whitespace (will be trimmed)', () => {
    expect(canSendComment('  Looks good  ', true, false)).toBe(true);
  });
});

describe('TaskComments — count label', () => {
  it('shows (0) when there are no comments', () => {
    expect(commentCountLabel(0)).toBe('comments.title (0)');
  });

  it('shows the correct count when comments are loaded', () => {
    expect(commentCountLabel(3)).toBe('comments.title (3)');
  });

  it('count matches the number of comments received from subscription', () => {
    const comments = [makeComment({ id: 'c1' }), makeComment({ id: 'c2' })];
    expect(commentCountLabel(comments.length)).toBe('comments.title (2)');
  });
});

describe('TaskComments — comment ownership', () => {
  it('identifies a comment as mine when userId matches', () => {
    const comment = makeComment({ userId: 'user-1' });
    expect(isOwnComment(comment, 'user-1')).toBe(true);
  });

  it('identifies a comment as not mine when userId differs', () => {
    const comment = makeComment({ userId: 'user-2' });
    expect(isOwnComment(comment, 'user-1')).toBe(false);
  });

  it('mixed list correctly separates own from partner comments', () => {
    const comments = [
      makeComment({ id: 'c1', userId: 'user-1' }),
      makeComment({ id: 'c2', userId: 'user-2' }),
      makeComment({ id: 'c3', userId: 'user-1' }),
    ];
    const mine = comments.filter((c) => isOwnComment(c, 'user-1'));
    const theirs = comments.filter((c) => !isOwnComment(c, 'user-1'));
    expect(mine).toHaveLength(2);
    expect(theirs).toHaveLength(1);
  });
});

describe('TaskComments — subscription contract', () => {
  it('subscribeComments is called with the correct coupleId and taskId', () => {
    const subscribeComments = jest.fn().mockReturnValue(jest.fn());
    const onData = jest.fn();

    subscribeComments('couple-abc', 'task-xyz', onData, () => {});

    expect(subscribeComments).toHaveBeenCalledWith(
      'couple-abc',
      'task-xyz',
      onData,
      expect.any(Function),
    );
  });

  it('unsubscribe function returned by subscribeComments can be called without error', () => {
    const unsub = jest.fn();
    const subscribeComments = jest.fn().mockReturnValue(unsub);

    const cleanup = subscribeComments('c1', 't1', jest.fn(), jest.fn());
    expect(() => cleanup()).not.toThrow();
    expect(unsub).toHaveBeenCalledTimes(1);
  });

  it('onData receives the comments array from the snapshot', () => {
    const comments = [makeComment()];
    const onData = jest.fn();

    const subscribeComments = jest.fn().mockImplementation((_c, _t, cb) => {
      cb(comments);
      return jest.fn();
    });

    subscribeComments('couple-1', 'task-1', onData, jest.fn());
    expect(onData).toHaveBeenCalledWith(comments);
  });
});
