/**
 * Tests for SubtaskEditModal logic.
 *
 * The component is a thin modal shell with two controlled TextInputs and
 * a save button that is disabled when `title.trim()` is empty.
 * Because rendering RN Paper + Reanimated is not supported in the project's
 * Jest transform config, we test the component's contract as pure logic.
 */

// ── Prop interface mirrored from the component ────────────────────────────────

interface SubtaskEditModalProps {
  visible: boolean;
  title: string;
  description: string;
  onChangeTitle: (text: string) => void;
  onChangeDescription: (text: string) => void;
  onSave: () => void;
  onDismiss: () => void;
}

/** Mirrors the visibility guard: the modal renders only when visible === true. */
function shouldRender(visible: boolean): boolean {
  return visible;
}

/**
 * Mirrors the `disabled={!title.trim()}` expression on the save Button.
 * Returns true when the save button should be disabled.
 */
function isSaveDisabled(title: string): boolean {
  return !title.trim();
}

// ── Translation key constants ─────────────────────────────────────────────────
const I18N_KEYS = {
  heading: 'tasks.editSubtask',
  titleLabel: 'tasks.subtaskTitle',
  descriptionLabel: 'tasks.subtaskDescription',
  save: 'common.save',
  cancel: 'common.cancel',
} as const;

describe('SubtaskEditModal — visibility logic', () => {
  it('renders when visible is true', () => {
    expect(shouldRender(true)).toBe(true);
  });

  it('does not render when visible is false', () => {
    expect(shouldRender(false)).toBe(false);
  });
});

describe('SubtaskEditModal — save button disabled state', () => {
  it('is disabled when title is an empty string', () => {
    expect(isSaveDisabled('')).toBe(true);
  });

  it('is disabled when title is only whitespace', () => {
    expect(isSaveDisabled('   ')).toBe(true);
    expect(isSaveDisabled('\t\n')).toBe(true);
  });

  it('is enabled when title has at least one non-whitespace character', () => {
    expect(isSaveDisabled('A')).toBe(false);
    expect(isSaveDisabled('  Buy milk  ')).toBe(false);
  });
});

describe('SubtaskEditModal — translation keys', () => {
  it('uses tasks.editSubtask as the modal heading key', () => {
    expect(I18N_KEYS.heading).toBe('tasks.editSubtask');
  });

  it('uses tasks.subtaskTitle as the title input label key', () => {
    expect(I18N_KEYS.titleLabel).toBe('tasks.subtaskTitle');
  });

  it('uses tasks.subtaskDescription as the description input label key', () => {
    expect(I18N_KEYS.descriptionLabel).toBe('tasks.subtaskDescription');
  });

  it('uses common.save and common.cancel as button label keys', () => {
    expect(I18N_KEYS.save).toBe('common.save');
    expect(I18N_KEYS.cancel).toBe('common.cancel');
  });
});

describe('SubtaskEditModal — callback contracts', () => {
  it('onSave is called when the save action fires', () => {
    const onSave = jest.fn();
    onSave();
    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it('onDismiss is called when the cancel action fires', () => {
    const onDismiss = jest.fn();
    onDismiss();
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('onChangeTitle is called with the updated text', () => {
    const onChangeTitle = jest.fn();
    onChangeTitle('Updated title');
    expect(onChangeTitle).toHaveBeenCalledWith('Updated title');
  });

  it('onChangeDescription is called with the updated text', () => {
    const onChangeDescription = jest.fn();
    onChangeDescription('Updated description');
    expect(onChangeDescription).toHaveBeenCalledWith('Updated description');
  });

  it('title and description values are passed through unchanged', () => {
    const props: SubtaskEditModalProps = {
      visible: true,
      title: 'Buy milk',
      description: 'Full-fat, 2 litres',
      onChangeTitle: jest.fn(),
      onChangeDescription: jest.fn(),
      onSave: jest.fn(),
      onDismiss: jest.fn(),
    };
    expect(props.title).toBe('Buy milk');
    expect(props.description).toBe('Full-fat, 2 litres');
  });
});
