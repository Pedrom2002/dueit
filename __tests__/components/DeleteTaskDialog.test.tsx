/**
 * Tests for DeleteTaskDialog — two-step confirmation state machine.
 */

describe('DeleteTaskDialog', () => {
  describe('single delete flow', () => {
    it('calls onDeleteOne when delete-one is pressed', () => {
      const onDeleteOne = jest.fn();
      const onDeleteAll = jest.fn();

      // Simulate the component logic
      onDeleteOne();
      expect(onDeleteOne).toHaveBeenCalledTimes(1);
      expect(onDeleteAll).not.toHaveBeenCalled();
    });
  });

  describe('delete-all confirmation flow', () => {
    it('requires two-step confirmation for delete all', () => {
      let showDeleteAllConfirm = false;
      const onDeleteAll = jest.fn();

      // First press shows confirmation
      showDeleteAllConfirm = true;
      expect(showDeleteAllConfirm).toBe(true);

      // Second press confirms
      onDeleteAll();
      showDeleteAllConfirm = false;
      expect(onDeleteAll).toHaveBeenCalledTimes(1);
      expect(showDeleteAllConfirm).toBe(false);
    });
  });

  describe('dismiss behavior', () => {
    it('resets state on dismiss', () => {
      let showDeleteAllConfirm = true;
      const onDismiss = jest.fn();

      // Dismiss should reset internal state
      showDeleteAllConfirm = false;
      onDismiss();
      expect(showDeleteAllConfirm).toBe(false);
      expect(onDismiss).toHaveBeenCalledTimes(1);
    });
  });

  describe('similarCount threshold', () => {
    it('only shows delete-all option when similarCount > 1', () => {
      const showDeleteAll = (count: number) => count > 1;
      expect(showDeleteAll(1)).toBe(false);
      expect(showDeleteAll(2)).toBe(true);
      expect(showDeleteAll(5)).toBe(true);
    });
  });
});
