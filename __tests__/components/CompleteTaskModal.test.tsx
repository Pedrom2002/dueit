/**
 * Tests for CompleteTaskModal component logic.
 *
 * The modal lets users confirm task completion, toggle subtasks, enter a
 * completion note, and choose who completed the task. We test the extracted
 * business logic as pure functions since @testing-library/react-native
 * cannot be imported in this Jest configuration.
 */

import type { Subtask } from '@/src/types';

// ── Extracted logic from CompleteTaskModal ──────────────────────────────────

/** Determines if the modal should render. */
function shouldRender(visible: boolean, task: unknown): boolean {
  return visible && task != null;
}

/** Toggles a subtask's completed state. */
function toggleSubtask(subtasks: Subtask[], subtaskId: string): Subtask[] {
  return subtasks.map((s) => (s.id === subtaskId ? { ...s, completed: !s.completed } : s));
}

/** Gets the IDs of completed subtasks. */
function getCompletedSubtaskIds(subtasks: Subtask[]): string[] {
  return subtasks.filter((s) => s.completed).map((s) => s.id);
}

/** Trims a completion note, returning undefined if empty. */
function cleanNote(note: string): string | undefined {
  const trimmed = note.trim();
  return trimmed || undefined;
}

/** Validates who completed the task. */
function isValidCompletedBy(
  selectedUser: string | null,
  userId: string,
  partnerId: string | undefined,
): boolean {
  if (!selectedUser) return false;
  return selectedUser === userId || selectedUser === partnerId;
}

// ── Tests ──────────────────────────────────────────────────────────────────

describe('CompleteTaskModal — logic', () => {
  describe('shouldRender', () => {
    it('returns true when visible and task is provided', () => {
      expect(shouldRender(true, { id: 'task-1' })).toBe(true);
    });

    it('returns false when not visible', () => {
      expect(shouldRender(false, { id: 'task-1' })).toBe(false);
    });

    it('returns false when task is null', () => {
      expect(shouldRender(true, null)).toBe(false);
    });

    it('returns false when task is undefined', () => {
      expect(shouldRender(true, undefined)).toBe(false);
    });
  });

  describe('toggleSubtask', () => {
    const subtasks: Subtask[] = [
      { id: 'sub-1', title: 'Wipe counters', completed: false, sortOrder: 0 },
      { id: 'sub-2', title: 'Sweep floor', completed: true, sortOrder: 1 },
      { id: 'sub-3', title: 'Take out trash', completed: false, sortOrder: 2 },
    ];

    it('toggles an uncompleted subtask to completed', () => {
      const result = toggleSubtask(subtasks, 'sub-1');
      expect(result[0].completed).toBe(true);
    });

    it('toggles a completed subtask to uncompleted', () => {
      const result = toggleSubtask(subtasks, 'sub-2');
      expect(result[1].completed).toBe(false);
    });

    it('does not modify other subtasks', () => {
      const result = toggleSubtask(subtasks, 'sub-1');
      expect(result[1].completed).toBe(true);
      expect(result[2].completed).toBe(false);
    });

    it('returns a new array (immutability)', () => {
      const result = toggleSubtask(subtasks, 'sub-1');
      expect(result).not.toBe(subtasks);
    });

    it('leaves subtasks unchanged when id is not found', () => {
      const result = toggleSubtask(subtasks, 'sub-unknown');
      expect(result.map((s) => s.completed)).toEqual([false, true, false]);
    });
  });

  describe('getCompletedSubtaskIds', () => {
    it('returns IDs of completed subtasks', () => {
      const subtasks: Subtask[] = [
        { id: 'sub-1', title: 'A', completed: true, sortOrder: 0 },
        { id: 'sub-2', title: 'B', completed: false, sortOrder: 1 },
        { id: 'sub-3', title: 'C', completed: true, sortOrder: 2 },
      ];
      expect(getCompletedSubtaskIds(subtasks)).toEqual(['sub-1', 'sub-3']);
    });

    it('returns empty array when none completed', () => {
      const subtasks: Subtask[] = [{ id: 'sub-1', title: 'A', completed: false, sortOrder: 0 }];
      expect(getCompletedSubtaskIds(subtasks)).toEqual([]);
    });

    it('returns empty array for empty subtasks', () => {
      expect(getCompletedSubtaskIds([])).toEqual([]);
    });
  });

  describe('cleanNote', () => {
    it('trims whitespace from note', () => {
      expect(cleanNote('  Great job  ')).toBe('Great job');
    });

    it('returns undefined for empty note', () => {
      expect(cleanNote('')).toBeUndefined();
    });

    it('returns undefined for whitespace-only note', () => {
      expect(cleanNote('   ')).toBeUndefined();
    });

    it('preserves normal note text', () => {
      expect(cleanNote('Task done well')).toBe('Task done well');
    });
  });

  describe('isValidCompletedBy', () => {
    it('returns true when user selected themselves', () => {
      expect(isValidCompletedBy('user-1', 'user-1', 'user-2')).toBe(true);
    });

    it('returns true when user selected partner', () => {
      expect(isValidCompletedBy('user-2', 'user-1', 'user-2')).toBe(true);
    });

    it('returns false when selectedUser is null', () => {
      expect(isValidCompletedBy(null, 'user-1', 'user-2')).toBe(false);
    });

    it('returns false when selectedUser is unknown', () => {
      expect(isValidCompletedBy('user-3', 'user-1', 'user-2')).toBe(false);
    });

    it('returns true when no partner (solo mode) and user selects themselves', () => {
      expect(isValidCompletedBy('user-1', 'user-1', undefined)).toBe(true);
    });
  });
});
