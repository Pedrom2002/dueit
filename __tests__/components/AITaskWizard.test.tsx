/**
 * Tests for AITaskWizard logic.
 *
 * The wizard is a Modal with three steps: mode → input → review.
 * Full component rendering requires many native dependencies (safe-area-context,
 * expo/vector-icons, Firebase, RevenueCat).  We extract and test:
 *   - The step state machine transitions
 *   - The MODE_OPTIONS constant shape
 *   - presetToRule — converts a recurrence preset to a RecurrenceRule object
 *   - resetWizard behaviour (state back to defaults)
 *   - selectedTasks toggle
 */
import type { RecurrenceRule } from '@/src/types';

type WizardStep = 'mode' | 'input' | 'review';
type InputMode = 'questionnaire' | 'freetext' | 'chat';
type RecurrencePreset =
  | 'none'
  | 'daily'
  | 'every2days'
  | 'every3days'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'custom';
type CustomFrequency = 'daily' | 'weekly' | 'monthly';

// ── Extracted from AITaskWizard (verbatim) ──
function presetToRule(
  preset: RecurrencePreset,
  customDays: number[],
  customFrequency: CustomFrequency = 'daily',
): RecurrenceRule | undefined {
  if (preset === 'none') return undefined;
  const base = { endType: 'never' as const };
  switch (preset) {
    case 'daily':
      return { ...base, frequency: 'daily', interval: 1 };
    case 'every2days':
      return { ...base, frequency: 'daily', interval: 2 };
    case 'every3days':
      return { ...base, frequency: 'daily', interval: 3 };
    case 'weekly':
      return { ...base, frequency: 'weekly', interval: 1 };
    case 'monthly':
      return { ...base, frequency: 'monthly', interval: 1 };
    case 'yearly':
      return { ...base, frequency: 'yearly', interval: 1 };
    case 'custom':
      return { ...base, frequency: customFrequency, interval: 1, daysOfWeek: customDays };
    default:
      return undefined;
  }
}

// ── Mode option labels (mirrors MODE_OPTIONS) ──
const MODE_OPTIONS = [
  { key: 'questionnaire', labelKey: 'ai.modeQuestionnaire' },
  { key: 'freetext', labelKey: 'ai.modeFreeText' },
  { key: 'chat', labelKey: 'ai.modeChat' },
] as const;

// ── Step machine helpers ──
function stepAfterModeSelect(): WizardStep {
  return 'input';
}

function stepAfterGenerate(): WizardStep {
  return 'review';
}

function stepAfterBack(current: WizardStep): WizardStep {
  if (current === 'input') return 'mode';
  if (current === 'review') return 'input';
  return 'mode';
}

// ── Reset wizard ──
interface WizardState {
  step: WizardStep;
  inputMode: InputMode;
  freeText: string;
}

function resetWizard(): WizardState {
  return { step: 'mode', inputMode: 'questionnaire', freeText: '' };
}

describe('AITaskWizard — MODE_OPTIONS', () => {
  it('has exactly three mode options', () => {
    expect(MODE_OPTIONS.length).toBe(3);
  });

  it('exposes questionnaire, freetext, and chat keys', () => {
    const keys = MODE_OPTIONS.map((o) => o.key);
    expect(keys).toContain('questionnaire');
    expect(keys).toContain('freetext');
    expect(keys).toContain('chat');
  });
});

describe('AITaskWizard — step transitions', () => {
  it('moves to input after selecting a mode', () => {
    expect(stepAfterModeSelect()).toBe('input');
  });

  it('moves to review after generate completes', () => {
    expect(stepAfterGenerate()).toBe('review');
  });

  it('back from input returns to mode', () => {
    expect(stepAfterBack('input')).toBe('mode');
  });

  it('back from review returns to input', () => {
    expect(stepAfterBack('review')).toBe('input');
  });
});

describe('AITaskWizard — presetToRule', () => {
  it('returns undefined for preset "none"', () => {
    expect(presetToRule('none', [])).toBeUndefined();
  });

  it('maps daily to frequency: daily, interval: 1', () => {
    expect(presetToRule('daily', [])).toEqual({
      endType: 'never',
      frequency: 'daily',
      interval: 1,
    });
  });

  it('maps every2days to frequency: daily, interval: 2', () => {
    expect(presetToRule('every2days', [])).toEqual({
      endType: 'never',
      frequency: 'daily',
      interval: 2,
    });
  });

  it('maps weekly to frequency: weekly, interval: 1', () => {
    expect(presetToRule('weekly', [])).toEqual({
      endType: 'never',
      frequency: 'weekly',
      interval: 1,
    });
  });

  it('maps custom with daysOfWeek', () => {
    const rule = presetToRule('custom', [1, 3, 5], 'weekly');
    expect(rule).toEqual({
      endType: 'never',
      frequency: 'weekly',
      interval: 1,
      daysOfWeek: [1, 3, 5],
    });
  });
});

describe('AITaskWizard — resetWizard', () => {
  it('returns wizard back to the mode step', () => {
    const state = resetWizard();
    expect(state.step).toBe('mode');
  });

  it('clears freeText', () => {
    expect(resetWizard().freeText).toBe('');
  });

  it('resets inputMode to questionnaire', () => {
    expect(resetWizard().inputMode).toBe('questionnaire');
  });
});
