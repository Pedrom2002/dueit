/**
 * Tests for ReactionBar component logic.
 *
 * ReactionBar shows emoji reactions grouped by type with counts.
 * We inline REACTION_EMOJIS and the Reaction type from reactionService to avoid
 * the transitive firebase -> react-native import chain that cannot be processed
 * in the Jest/Babel environment without a native renderer.
 *
 * Logic under test:
 *   - Counting reactions by type
 *   - Detecting which reactions belong to the current user (myReactions set)
 *   - handlePress toggle: add when absent, remove when present
 *   - REACTION_EMOJIS mapping
 *   - Compact mode: only renders types that have at least one reaction
 */

// ── Types inlined from reactionService.ts / types/index.ts ───────────────────

type ReactionType = 'love' | 'star' | 'fire' | 'clap' | 'laugh';

interface Reaction {
  type: ReactionType;
  userId: string;
  timestamp: number;
}

// ── Constants inlined from reactionService.ts ─────────────────────────────────

const REACTION_EMOJIS: Record<ReactionType, string> = {
  love: '\u2764\uFE0F', // ❤️
  star: '\u2B50', // ⭐
  fire: '\uD83D\uDD25', // 🔥
  clap: '\uD83D\uDC4F', // 👏
  laugh: '\uD83D\uDE04', // 😄
};

const REACTION_TYPES: ReactionType[] = ['love', 'star', 'fire', 'clap', 'laugh'];

// ── Helpers mirrored from ReactionBar.tsx ─────────────────────────────────────

function countReactions(reactions: Reaction[]): Record<string, number> {
  return reactions.reduce<Record<string, number>>((acc, r) => {
    acc[r.type] = (acc[r.type] ?? 0) + 1;
    return acc;
  }, {});
}

function getMyReactions(reactions: Reaction[], userId: string): Set<ReactionType> {
  return new Set(reactions.filter((r) => r.userId === userId).map((r) => r.type));
}

/**
 * Simulates the handlePress toggle logic from ReactionBar.
 * Calls onAddReaction if the user has not yet reacted,
 * or onRemoveReaction if the reaction already exists.
 */
function simulateHandlePress(
  type: ReactionType,
  reactions: Reaction[],
  currentUserId: string,
  onAddReaction: (type: ReactionType) => void,
  onRemoveReaction: (reaction: Reaction) => void,
): void {
  const myReactions = getMyReactions(reactions, currentUserId);
  if (myReactions.has(type)) {
    const reaction = reactions.find((r) => r.userId === currentUserId && r.type === type);
    if (reaction) onRemoveReaction(reaction);
  } else {
    onAddReaction(type);
  }
}

/** Returns only the reaction types that have at least one reaction (compact mode). */
function getExistingTypes(reactions: Reaction[]): ReactionType[] {
  const counts = countReactions(reactions);
  return REACTION_TYPES.filter((t) => counts[t]);
}

// ── Sample data factory ───────────────────────────────────────────────────────

const makeReaction = (type: ReactionType, userId: string, timestamp = 1000): Reaction => ({
  type,
  userId,
  timestamp,
});

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('ReactionBar — REACTION_EMOJIS map', () => {
  it('provides an emoji for every supported reaction type', () => {
    for (const type of REACTION_TYPES) {
      expect(REACTION_EMOJIS[type]).toBeTruthy();
    }
  });

  it('maps specific types to expected emojis', () => {
    expect(REACTION_EMOJIS.love).toBe('\u2764\uFE0F');
    expect(REACTION_EMOJIS.star).toBe('\u2B50');
    expect(REACTION_EMOJIS.fire).toBe('\uD83D\uDD25');
    expect(REACTION_EMOJIS.clap).toBe('\uD83D\uDC4F');
    expect(REACTION_EMOJIS.laugh).toBe('\uD83D\uDE04');
  });
});

describe('ReactionBar — countReactions', () => {
  it('counts each type correctly', () => {
    const reactions: Reaction[] = [
      makeReaction('love', 'u1'),
      makeReaction('love', 'u2'),
      makeReaction('fire', 'u1'),
    ];
    const counts = countReactions(reactions);
    expect(counts.love).toBe(2);
    expect(counts.fire).toBe(1);
    expect(counts.star).toBeUndefined();
  });

  it('returns an empty object for no reactions', () => {
    expect(countReactions([])).toEqual({});
  });
});

describe('ReactionBar — myReactions detection', () => {
  it("identifies current user's reactions", () => {
    const reactions: Reaction[] = [
      makeReaction('love', 'me'),
      makeReaction('star', 'partner'),
      makeReaction('fire', 'me'),
    ];
    const myReactions = getMyReactions(reactions, 'me');
    expect(myReactions.has('love')).toBe(true);
    expect(myReactions.has('fire')).toBe(true);
    expect(myReactions.has('star')).toBe(false);
  });

  it('returns an empty set when user has no reactions', () => {
    const reactions: Reaction[] = [makeReaction('clap', 'partner')];
    expect(getMyReactions(reactions, 'me').size).toBe(0);
  });
});

describe('ReactionBar — handlePress toggle', () => {
  it('calls onAddReaction when user has NOT yet reacted', () => {
    const onAdd = jest.fn();
    const onRemove = jest.fn();
    simulateHandlePress('love', [], 'me', onAdd, onRemove);
    expect(onAdd).toHaveBeenCalledWith('love');
    expect(onRemove).not.toHaveBeenCalled();
  });

  it('calls onRemoveReaction when user HAS already reacted', () => {
    const existing = makeReaction('love', 'me');
    const onAdd = jest.fn();
    const onRemove = jest.fn();
    simulateHandlePress('love', [existing], 'me', onAdd, onRemove);
    expect(onRemove).toHaveBeenCalledWith(existing);
    expect(onAdd).not.toHaveBeenCalled();
  });

  it('passes the exact matching Reaction object to onRemoveReaction', () => {
    const r1 = makeReaction('fire', 'me', 1001);
    const r2 = makeReaction('fire', 'partner', 1002);
    const onAdd = jest.fn();
    const onRemove = jest.fn();
    simulateHandlePress('fire', [r1, r2], 'me', onAdd, onRemove);
    expect(onRemove).toHaveBeenCalledWith(r1);
    expect(onRemove).not.toHaveBeenCalledWith(r2);
  });

  it('does NOT remove a reaction belonging to a different user', () => {
    const partnerReaction = makeReaction('clap', 'partner');
    const onAdd = jest.fn();
    const onRemove = jest.fn();
    // 'me' has not reacted with 'clap', so it should ADD
    simulateHandlePress('clap', [partnerReaction], 'me', onAdd, onRemove);
    expect(onAdd).toHaveBeenCalledWith('clap');
    expect(onRemove).not.toHaveBeenCalled();
  });
});

describe('ReactionBar — compact mode (existing types only)', () => {
  it('returns only types with at least one reaction', () => {
    const reactions: Reaction[] = [makeReaction('love', 'u1'), makeReaction('star', 'u2')];
    const existing = getExistingTypes(reactions);
    expect(existing).toContain('love');
    expect(existing).toContain('star');
    expect(existing).not.toContain('fire');
    expect(existing).not.toContain('clap');
    expect(existing).not.toContain('laugh');
  });

  it('returns an empty array when there are no reactions', () => {
    expect(getExistingTypes([])).toHaveLength(0);
  });
});
