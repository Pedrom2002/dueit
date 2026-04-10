/**
 * Tests for AIQuestionnaire logic.
 *
 * The component is a pure controlled form: it receives `answers` and calls
 * `onChange` with a patched copy on every user interaction.  We test the
 * `update` helper (spread-merge), children chip toggle, pet chip toggle,
 * and workSetup deselect — all without rendering the full component tree.
 */
import { DEFAULT_QUESTIONNAIRE, type QuestionnaireAnswers } from '@/src/validation/aiSchemas';

// ── Mirrors the component's internal `update` helper ──
function update(
  answers: QuestionnaireAnswers,
  partial: Partial<QuestionnaireAnswers>,
): QuestionnaireAnswers {
  return { ...answers, ...partial };
}

// ── Children chip toggle (mirrors the Chip onPress handler) ──
function toggleChildAge(
  answers: QuestionnaireAnswers,
  age: 'baby' | 'toddler' | 'child' | 'teen',
): QuestionnaireAnswers {
  const count = answers.children.filter((c) => c.ageGroup === age).length;
  if (count > 0) {
    const idx = answers.children.findIndex((c) => c.ageGroup === age);
    const next = [...answers.children];
    next.splice(idx, 1);
    return update(answers, { children: next });
  }
  return update(answers, { children: [...answers.children, { ageGroup: age }] });
}

// ── Pet chip toggle ──
function togglePet(
  answers: QuestionnaireAnswers,
  pet: 'dog' | 'cat' | 'other',
): QuestionnaireAnswers {
  const selected = answers.petTypes.includes(pet);
  const petTypes = selected
    ? answers.petTypes.filter((p) => p !== pet)
    : [...answers.petTypes, pet];
  return update(answers, { petTypes });
}

// ── WorkSetup deselect (re-select an already selected chip deselects it) ──
function toggleWorkSetup(
  answers: QuestionnaireAnswers,
  ws: 'both_office' | 'one_home' | 'both_home',
): QuestionnaireAnswers {
  return update(answers, {
    workSetup: answers.workSetup === ws ? '' : ws,
  });
}

describe('AIQuestionnaire — update helper', () => {
  it('merges partial into existing answers', () => {
    const result = update(DEFAULT_QUESTIONNAIRE, { hasChildren: true });
    expect(result.hasChildren).toBe(true);
    expect(result.hasPets).toBe(DEFAULT_QUESTIONNAIRE.hasPets);
  });

  it('preserves unrelated fields when applying partial update', () => {
    const withPets = update(DEFAULT_QUESTIONNAIRE, { hasPets: true, petTypes: ['dog'] });
    const withChildren = update(withPets, { hasChildren: true });
    expect(withChildren.hasPets).toBe(true);
    expect(withChildren.petTypes).toEqual(['dog']);
    expect(withChildren.hasChildren).toBe(true);
  });
});

describe('AIQuestionnaire — children age chip toggle', () => {
  it('adds a child age group when not present', () => {
    const result = toggleChildAge(DEFAULT_QUESTIONNAIRE, 'toddler');
    expect(result.children).toEqual([{ ageGroup: 'toddler' }]);
  });

  it('removes a child age group when already present', () => {
    const withChild = update(DEFAULT_QUESTIONNAIRE, {
      children: [{ ageGroup: 'toddler' }],
    });
    const result = toggleChildAge(withChild, 'toddler');
    expect(result.children).toHaveLength(0);
  });

  it('supports multiple different age groups', () => {
    let answers = DEFAULT_QUESTIONNAIRE;
    answers = toggleChildAge(answers, 'baby');
    answers = toggleChildAge(answers, 'teen');
    expect(answers.children).toHaveLength(2);
    expect(answers.children.map((c) => c.ageGroup)).toContain('baby');
    expect(answers.children.map((c) => c.ageGroup)).toContain('teen');
  });
});

describe('AIQuestionnaire — pet chip toggle', () => {
  it('adds a pet type when not present', () => {
    const result = togglePet(DEFAULT_QUESTIONNAIRE, 'dog');
    expect(result.petTypes).toEqual(['dog']);
  });

  it('removes a pet type that is already selected', () => {
    const withDog = update(DEFAULT_QUESTIONNAIRE, { petTypes: ['dog', 'cat'] });
    const result = togglePet(withDog, 'dog');
    expect(result.petTypes).toEqual(['cat']);
  });
});

describe('AIQuestionnaire — workSetup deselect', () => {
  it('sets workSetup when not currently selected', () => {
    const result = toggleWorkSetup(DEFAULT_QUESTIONNAIRE, 'both_office');
    expect(result.workSetup).toBe('both_office');
  });

  it('clears workSetup when the same option is selected again', () => {
    const withWS = update(DEFAULT_QUESTIONNAIRE, { workSetup: 'both_office' });
    const result = toggleWorkSetup(withWS, 'both_office');
    expect(result.workSetup).toBe('');
  });
});
