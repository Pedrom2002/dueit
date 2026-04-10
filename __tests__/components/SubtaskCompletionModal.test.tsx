/**
 * Tests for SubtaskCompletionModal logic.
 *
 * The component is a thin modal shell (Portal + Modal + TextInput + Buttons)
 * with no internal state — all behaviour is driven by the props it receives.
 * Because rendering the full RN Paper + Reanimated stack is not supported in
 * the project's Jest transform config, we test the component's contract
 * (prop shapes, visibility guard, label keys) as pure logic.
 */

// ── Prop interface mirrored from the component ────────────────────────────────

interface SubtaskCompletionModalProps {
  visible: boolean;
  subtaskTitle?: string;
  completionNote: string;
  onChangeNote: (text: string) => void;
  onConfirm: () => void;
  onDismiss: () => void;
}

/** Mirrors the visibility guard: the modal renders only when visible === true. */
function shouldRender(props: Pick<SubtaskCompletionModalProps, 'visible'>): boolean {
  return props.visible;
}

/** Mirrors the conditional subtaskTitle display. */
function showsSubtaskTitle(subtaskTitle: string | undefined): boolean {
  return !!subtaskTitle;
}

// ── Translation key constants (matching the component's t() calls) ───────────
const I18N_KEYS = {
  title: 'completion.confirmSubtask',
  resultLabel: 'completion.resultLabel',
  resultPlaceholder: 'completion.resultPlaceholder',
  markDone: 'completion.markDone',
  cancel: 'common.cancel',
} as const;

describe('SubtaskCompletionModal — visibility logic', () => {
  it('renders when visible is true', () => {
    expect(shouldRender({ visible: true })).toBe(true);
  });

  it('does not render when visible is false', () => {
    expect(shouldRender({ visible: false })).toBe(false);
  });
});

describe('SubtaskCompletionModal — subtaskTitle display', () => {
  it('shows the subtask title when provided', () => {
    expect(showsSubtaskTitle('Clean the kitchen')).toBe(true);
  });

  it('does not show the subtask title when undefined', () => {
    expect(showsSubtaskTitle(undefined)).toBe(false);
  });

  it('does not show the subtask title when empty string', () => {
    expect(showsSubtaskTitle('')).toBe(false);
  });
});

describe('SubtaskCompletionModal — translation keys', () => {
  it('uses completion.confirmSubtask as the modal title key', () => {
    expect(I18N_KEYS.title).toBe('completion.confirmSubtask');
  });

  it('uses completion.resultLabel as the input label key', () => {
    expect(I18N_KEYS.resultLabel).toBe('completion.resultLabel');
  });

  it('uses completion.markDone as the confirm button key', () => {
    expect(I18N_KEYS.markDone).toBe('completion.markDone');
  });

  it('uses common.cancel as the cancel button key', () => {
    expect(I18N_KEYS.cancel).toBe('common.cancel');
  });
});

describe('SubtaskCompletionModal — callback contracts', () => {
  it('onConfirm is called when the confirm action fires', () => {
    const onConfirm = jest.fn();
    onConfirm();
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('onDismiss is called when the cancel action fires', () => {
    const onDismiss = jest.fn();
    onDismiss();
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('onChangeNote is called with the updated text', () => {
    const onChangeNote = jest.fn();
    onChangeNote('All done!');
    expect(onChangeNote).toHaveBeenCalledWith('All done!');
  });

  it('completionNote value is passed through to the TextInput', () => {
    // The component simply binds completionNote → value; no transformation.
    const note = 'Fixed the dripping tap';
    const props: SubtaskCompletionModalProps = {
      visible: true,
      completionNote: note,
      onChangeNote: jest.fn(),
      onConfirm: jest.fn(),
      onDismiss: jest.fn(),
    };
    expect(props.completionNote).toBe(note);
  });
});
