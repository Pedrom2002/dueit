/**
 * Tests for TaskDetailSubtasks component logic.
 *
 * The component manages subtask state via onUpdateSubtasks callbacks.
 * All mutation logic (toggle, delete, add, type toggle, assignee cycle)
 * is extracted as pure functions that mirror the component's useCallback
 * handlers. This avoids the react-native transform limitation in Jest.
 *
 * See TaskCard.test.tsx for the established pure-logic pattern.
 */
import type { Subtask, SubtaskType } from '@/src/types';

// ── Helpers ───────────────────────────────────────────────────────────────────

function makeSub(overrides: Partial<Subtask> = {}): Subtask {
  return {
    id: 'sub-1',
    title: 'Do laundry',
    completed: false,
    sortOrder: 0,
    subtaskType: 'physical',
    ...overrides,
  };
}

// ── Logic extracted from TaskDetailSubtasks handlers ────────────────────────

/** Mirrors handleToggleSubtask (un-complete path). */
function uncompleteSubtask(subtasks: Subtask[], subtaskId: string): Subtask[] {
  return subtasks.map((s) =>
    s.id === subtaskId ? { ...s, completed: false, completionNote: undefined } : s,
  );
}

/** Mirrors handleConfirmSubtaskComplete. */
function completeSubtask(
  subtasks: Subtask[],
  subtaskId: string,
  completionNote: string,
): Subtask[] {
  return subtasks.map((s) =>
    s.id === subtaskId
      ? { ...s, completed: true, completionNote: completionNote.trim() || undefined }
      : s,
  );
}

/** Mirrors handleDeleteSubtask. */
function deleteSubtask(subtasks: Subtask[], subtaskId: string): Subtask[] {
  return subtasks.filter((s) => s.id !== subtaskId);
}

/** Mirrors handleAddSubtask (simplified). */
function addSubtask(
  subtasks: Subtask[],
  title: string,
  subtaskType: SubtaskType = 'physical',
  assignedTo?: string,
): Subtask[] {
  const trimmed = title.trim();
  if (!trimmed || /[<>{}]/.test(trimmed)) return subtasks;
  const newSub: Subtask = {
    id: 'sub-' + Date.now(),
    title: trimmed,
    completed: false,
    sortOrder: subtasks.length,
    subtaskType,
    assignedTo,
  };
  return [...subtasks, newSub];
}

/** Mirrors handleToggleSubtaskType. */
function toggleSubtaskType(subtasks: Subtask[], subtaskId: string): Subtask[] {
  return subtasks.map((s) =>
    s.id === subtaskId
      ? {
          ...s,
          subtaskType: (s.subtaskType === 'mental' ? 'physical' : 'mental') as SubtaskType,
        }
      : s,
  );
}

/** Mirrors handleCycleSubtaskAssignee. */
function cycleSubtaskAssignee(
  subtasks: Subtask[],
  subtaskId: string,
  userId?: string,
  partnerId?: string,
): Subtask[] {
  return subtasks.map((s) => {
    if (s.id !== subtaskId) return s;
    if (!s.assignedTo) return { ...s, assignedTo: userId };
    if (s.assignedTo === userId) return { ...s, assignedTo: partnerId };
    return { ...s, assignedTo: undefined };
  });
}

/** Mirrors completedSubtasks count. */
function countCompleted(subtasks: Subtask[]): number {
  return subtasks.filter((s) => s.completed).length;
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('TaskDetailSubtasks — toggle (un-complete)', () => {
  it('marks a completed subtask as incomplete', () => {
    const subs = [makeSub({ id: 's1', completed: true })];
    const result = uncompleteSubtask(subs, 's1');
    expect(result[0].completed).toBe(false);
  });

  it('clears completionNote when un-completing', () => {
    const subs = [makeSub({ id: 's1', completed: true, completionNote: 'All done' })];
    const result = uncompleteSubtask(subs, 's1');
    expect(result[0].completionNote).toBeUndefined();
  });

  it('does not affect other subtasks', () => {
    const subs = [makeSub({ id: 's1', completed: true }), makeSub({ id: 's2', completed: false })];
    const result = uncompleteSubtask(subs, 's1');
    expect(result[1].completed).toBe(false);
  });
});

describe('TaskDetailSubtasks — toggle (complete with note)', () => {
  it('marks a subtask as completed', () => {
    const subs = [makeSub({ id: 's1', completed: false })];
    const result = completeSubtask(subs, 's1', '');
    expect(result[0].completed).toBe(true);
  });

  it('stores trimmed completion note when provided', () => {
    const subs = [makeSub({ id: 's1' })];
    const result = completeSubtask(subs, 's1', '  Washed with hot water  ');
    expect(result[0].completionNote).toBe('Washed with hot water');
  });

  it('omits completionNote when note is empty', () => {
    const subs = [makeSub({ id: 's1' })];
    const result = completeSubtask(subs, 's1', '');
    expect(result[0].completionNote).toBeUndefined();
  });
});

describe('TaskDetailSubtasks — delete', () => {
  it('removes the target subtask from the array', () => {
    const subs = [makeSub({ id: 's1' }), makeSub({ id: 's2' })];
    const result = deleteSubtask(subs, 's1');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('s2');
  });

  it('leaves the array empty when the only subtask is deleted', () => {
    const subs = [makeSub({ id: 's1' })];
    expect(deleteSubtask(subs, 's1')).toHaveLength(0);
  });

  it('does not mutate the original array', () => {
    const subs = [makeSub({ id: 's1' })];
    const result = deleteSubtask(subs, 's1');
    expect(subs).toHaveLength(1);
    expect(result).toHaveLength(0);
  });
});

describe('TaskDetailSubtasks — add', () => {
  it('appends a new subtask with the given title', () => {
    const result = addSubtask([], 'Clean sink');
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('Clean sink');
    expect(result[0].completed).toBe(false);
  });

  it('trims whitespace from the title', () => {
    const result = addSubtask([], '  Clean sink  ');
    expect(result[0].title).toBe('Clean sink');
  });

  it('rejects an empty title', () => {
    expect(addSubtask([], '')).toHaveLength(0);
    expect(addSubtask([], '   ')).toHaveLength(0);
  });

  it('rejects titles with forbidden characters', () => {
    expect(addSubtask([], '<script>')).toHaveLength(0);
    expect(addSubtask([], '{injection}')).toHaveLength(0);
  });

  it('assigns the correct sortOrder (= current length)', () => {
    const existing = [makeSub({ id: 's1', sortOrder: 0 })];
    const result = addSubtask(existing, 'New task');
    expect(result[1].sortOrder).toBe(1);
  });

  it('stores the provided subtask type', () => {
    const result = addSubtask([], 'Plan meal', 'mental');
    expect(result[0].subtaskType).toBe('mental');
  });
});

describe('TaskDetailSubtasks — type toggle', () => {
  it('switches physical → mental', () => {
    const subs = [makeSub({ id: 's1', subtaskType: 'physical' })];
    expect(toggleSubtaskType(subs, 's1')[0].subtaskType).toBe('mental');
  });

  it('switches mental → physical', () => {
    const subs = [makeSub({ id: 's1', subtaskType: 'mental' })];
    expect(toggleSubtaskType(subs, 's1')[0].subtaskType).toBe('physical');
  });
});

describe('TaskDetailSubtasks — assignee cycle', () => {
  it('cycles undefined → userId', () => {
    const subs = [makeSub({ id: 's1', assignedTo: undefined })];
    const result = cycleSubtaskAssignee(subs, 's1', 'u1', 'u2');
    expect(result[0].assignedTo).toBe('u1');
  });

  it('cycles userId → partnerId', () => {
    const subs = [makeSub({ id: 's1', assignedTo: 'u1' })];
    const result = cycleSubtaskAssignee(subs, 's1', 'u1', 'u2');
    expect(result[0].assignedTo).toBe('u2');
  });

  it('cycles partnerId → undefined', () => {
    const subs = [makeSub({ id: 's1', assignedTo: 'u2' })];
    const result = cycleSubtaskAssignee(subs, 's1', 'u1', 'u2');
    expect(result[0].assignedTo).toBeUndefined();
  });
});

describe('TaskDetailSubtasks — completed count', () => {
  it('counts zero for an empty list', () => {
    expect(countCompleted([])).toBe(0);
  });

  it('counts only completed subtasks', () => {
    const subs = [
      makeSub({ id: 's1', completed: true }),
      makeSub({ id: 's2', completed: false }),
      makeSub({ id: 's3', completed: true }),
    ];
    expect(countCompleted(subs)).toBe(2);
  });

  it('counts all when every subtask is completed', () => {
    const subs = [makeSub({ id: 's1', completed: true }), makeSub({ id: 's2', completed: true })];
    expect(countCompleted(subs)).toBe(2);
  });
});
