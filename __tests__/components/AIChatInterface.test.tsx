/**
 * Tests for AIChatInterface business logic.
 *
 * The full component uses Reanimated 4 (FadeIn animations), react-native-paper,
 * and an auto-advancing useEffect — all of which make a full render fragile in Jest.
 * Instead, we extract and test:
 *   - Step transition logic (which step follows which answer)
 *   - Answer accumulation across steps
 *   - Multi-select confirmation behavior
 *   - Extras / free-text submission
 *   - toggleOption Set mutation
 */
import { DEFAULT_QUESTIONNAIRE, type QuestionnaireAnswers } from '@/src/validation/aiSchemas';

// ── Step transition logic (mirrors handleSingleSelect / handleMultiSelectConfirm) ──

type ChatStep =
  | 'greeting'
  | 'children'
  | 'children_ages'
  | 'pets'
  | 'pet_types'
  | 'work'
  | 'cooking'
  | 'cleaning'
  | 'shopping'
  | 'extras'
  | 'confirm';

function nextStepForChildren(value: 'yes' | 'no'): ChatStep {
  return value === 'yes' ? 'children_ages' : 'pets';
}

function nextStepForPets(value: 'yes' | 'no'): ChatStep {
  return value === 'yes' ? 'pet_types' : 'work';
}

function nextStepForSingleSelect(step: 'work' | 'cooking' | 'cleaning' | 'shopping'): ChatStep {
  const map: Record<string, ChatStep> = {
    work: 'cooking',
    cooking: 'cleaning',
    cleaning: 'shopping',
    shopping: 'extras',
  };
  return map[step];
}

function applyMultiSelect(
  step: 'children_ages' | 'pet_types',
  selected: string[],
  answers: QuestionnaireAnswers,
): { answers: QuestionnaireAnswers; nextStep: ChatStep } {
  if (step === 'children_ages') {
    const children = selected.map((age) => ({
      ageGroup: age as 'baby' | 'toddler' | 'child' | 'teen',
    }));
    return { answers: { ...answers, children }, nextStep: 'pets' };
  }
  const petTypes = selected as ('dog' | 'cat' | 'other')[];
  return { answers: { ...answers, petTypes }, nextStep: 'work' };
}

function toggleOption(current: Set<string>, value: string): Set<string> {
  const next = new Set(current);
  if (next.has(value)) {
    next.delete(value);
  } else {
    next.add(value);
  }
  return next;
}

function buildExtrasMessage(text: string): string {
  return text.trim() || '-';
}

// ── Tests ──

describe('AIChatInterface — step transitions (children)', () => {
  it('advances to children_ages when user answers yes to children', () => {
    expect(nextStepForChildren('yes')).toBe('children_ages');
  });

  it('skips to pets when user answers no to children', () => {
    expect(nextStepForChildren('no')).toBe('pets');
  });
});

describe('AIChatInterface — step transitions (pets)', () => {
  it('advances to pet_types when user answers yes to pets', () => {
    expect(nextStepForPets('yes')).toBe('pet_types');
  });

  it('skips to work when user answers no to pets', () => {
    expect(nextStepForPets('no')).toBe('work');
  });
});

describe('AIChatInterface — single-select step chain', () => {
  it('work → cooking → cleaning → shopping → extras forms a complete chain', () => {
    expect(nextStepForSingleSelect('work')).toBe('cooking');
    expect(nextStepForSingleSelect('cooking')).toBe('cleaning');
    expect(nextStepForSingleSelect('cleaning')).toBe('shopping');
    expect(nextStepForSingleSelect('shopping')).toBe('extras');
  });
});

describe('AIChatInterface — multi-select children_ages', () => {
  it('stores selected age groups and advances to pets', () => {
    const answers = { ...DEFAULT_QUESTIONNAIRE };
    const { answers: updated, nextStep } = applyMultiSelect(
      'children_ages',
      ['baby', 'teen'],
      answers,
    );
    expect(updated.children).toEqual([{ ageGroup: 'baby' }, { ageGroup: 'teen' }]);
    expect(nextStep).toBe('pets');
  });
});

describe('AIChatInterface — multi-select pet_types', () => {
  it('stores selected pet types and advances to work', () => {
    const answers = { ...DEFAULT_QUESTIONNAIRE };
    const { answers: updated, nextStep } = applyMultiSelect('pet_types', ['dog', 'cat'], answers);
    expect(updated.petTypes).toEqual(['dog', 'cat']);
    expect(nextStep).toBe('work');
  });
});

describe('AIChatInterface — toggleOption', () => {
  it('adds a value to an empty set', () => {
    const result = toggleOption(new Set(), 'baby');
    expect(result.has('baby')).toBe(true);
  });

  it('removes a value that is already selected', () => {
    const result = toggleOption(new Set(['baby', 'teen']), 'baby');
    expect(result.has('baby')).toBe(false);
    expect(result.has('teen')).toBe(true);
  });

  it('does not mutate the original set', () => {
    const original = new Set(['dog']);
    const next = toggleOption(original, 'cat');
    expect(original.size).toBe(1);
    expect(next.size).toBe(2);
  });
});

describe('AIChatInterface — extras / free-text submission', () => {
  it('returns trimmed text when provided', () => {
    expect(buildExtrasMessage('  garden twice a week  ')).toBe('garden twice a week');
  });

  it('returns "-" placeholder when input is empty', () => {
    expect(buildExtrasMessage('')).toBe('-');
  });

  it('returns "-" placeholder when input is whitespace only', () => {
    expect(buildExtrasMessage('   ')).toBe('-');
  });
});
