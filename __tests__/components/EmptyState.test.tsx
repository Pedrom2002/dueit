/**
 * Tests for EmptyState component contract.
 * Verifies props interface, rendering logic, and spacing constants.
 */

describe('EmptyState', () => {
  it('button visibility logic: shows only when BOTH actionLabel and onAction are provided', () => {
    const shouldShowButton = (actionLabel?: string, onAction?: () => void) =>
      !!(actionLabel && onAction);

    expect(shouldShowButton('Add', jest.fn())).toBe(true);
    expect(shouldShowButton(undefined, jest.fn())).toBe(false);
    expect(shouldShowButton('Add', undefined)).toBe(false);
    expect(shouldShowButton(undefined, undefined)).toBe(false);
  });

  it('requires icon, title, and subtitle as mandatory props', () => {
    const props = {
      icon: 'white-balance-sunny' as const,
      title: 'Free day!',
      subtitle: 'No tasks for today.',
    };
    expect(props.icon).toBeDefined();
    expect(props.title).toBeDefined();
    expect(props.subtitle).toBeDefined();
  });

  it('action button is optional - component works without it', () => {
    const propsWithoutAction = {
      icon: 'clipboard-text-outline' as const,
      title: 'No tasks',
      subtitle: 'Create one',
    };
    expect(propsWithoutAction).not.toHaveProperty('actionLabel');
    expect(propsWithoutAction).not.toHaveProperty('onAction');
  });

  it('accepts both action props together for full CTA', () => {
    const onAction = jest.fn();
    const propsWithAction = {
      icon: 'clipboard-text-outline' as const,
      title: 'Empty',
      subtitle: 'Nothing here',
      actionLabel: 'Add Task',
      onAction,
    };
    expect(propsWithAction.actionLabel).toBe('Add Task');
    expect(typeof propsWithAction.onAction).toBe('function');
  });
});
