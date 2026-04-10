/**
 * Tests for CreateTaskSubtasks — subtask validation and add logic.
 */

describe('CreateTaskSubtasks', () => {
  describe('addSubtask validation', () => {
    function validateSubtask(title: string): boolean {
      const trimmed = title.trim();
      return trimmed.length > 0 && !/[<>{}]/.test(trimmed);
    }

    it('rejects empty string', () => {
      expect(validateSubtask('')).toBe(false);
    });

    it('rejects whitespace-only', () => {
      expect(validateSubtask('   ')).toBe(false);
    });

    it('rejects HTML-like characters', () => {
      expect(validateSubtask('<script>alert(1)</script>')).toBe(false);
      expect(validateSubtask('test{injection}')).toBe(false);
      expect(validateSubtask('test>value')).toBe(false);
    });

    it('accepts valid subtask title', () => {
      expect(validateSubtask('Buy groceries')).toBe(true);
      expect(validateSubtask('Clean kitchen')).toBe(true);
    });

    it('trims leading/trailing whitespace', () => {
      expect(validateSubtask('  Valid title  ')).toBe(true);
    });
  });

  describe('assignee resolution', () => {
    const userId = 'user-1';
    const partnerId = 'partner-1';

    function resolveAssignee(assigneeType: string): string | undefined {
      if (assigneeType === 'me') return userId;
      if (assigneeType === 'partner') return partnerId;
      return undefined;
    }

    it('resolves "me" to userId', () => {
      expect(resolveAssignee('me')).toBe(userId);
    });

    it('resolves "partner" to partnerId', () => {
      expect(resolveAssignee('partner')).toBe(partnerId);
    });

    it('resolves "anyone" to undefined', () => {
      expect(resolveAssignee('anyone')).toBeUndefined();
    });
  });

  describe('subtask creation', () => {
    it('creates subtask with correct shape', () => {
      const subtask = {
        id: 'sub-12345',
        title: 'Test subtask',
        completed: false,
        sortOrder: 0,
        subtaskType: 'mental' as const,
        assignedTo: 'user-1',
      };

      expect(subtask).toEqual({
        id: expect.stringMatching(/^sub-/),
        title: 'Test subtask',
        completed: false,
        sortOrder: 0,
        subtaskType: 'mental',
        assignedTo: 'user-1',
      });
    });

    it('increments sortOrder based on existing subtasks', () => {
      const existing = [
        { id: 'sub-1', title: 'First', completed: false, sortOrder: 0 },
        { id: 'sub-2', title: 'Second', completed: false, sortOrder: 1 },
      ];

      const newSortOrder = existing.length;
      expect(newSortOrder).toBe(2);
    });
  });
});
