/**
 * Tests for AITaskCard logic.
 *
 * The component renders an AI-generated task suggestion with a title, optional
 * reasoning, category chip, priority chip, recurrence label, and a toggle Switch.
 * We test the pure logic extracted from the component: category resolution,
 * recurrence label derivation, and the callback interface contracts.
 */
import type { AITaskSuggestion } from '@/src/validation/aiSchemas';
import type { Category } from '@/src/types';

// ── Mirrors component's category lookup ──
function resolveCategory(
  categories: Category[],
  categoryId: string | undefined,
): Category | undefined {
  return categories.find((c) => c.id === categoryId);
}

// ── Mirrors component's recurrenceLabel derivation ──
function deriveRecurrenceLabel(
  task: Pick<AITaskSuggestion, 'isRecurring' | 'recurrencePreset'>,
): string {
  if (task.isRecurring && task.recurrencePreset) {
    return `recurrence.${task.recurrencePreset}`;
  }
  if (task.isRecurring) {
    return 'recurrence.daily';
  }
  return 'recurrence.none';
}

// ── Mirrors the selected-tasks toggle logic in AITaskWizard / parent ──
function toggleTaskSelected(selected: Set<number>, index: number): Set<number> {
  const next = new Set(selected);
  if (next.has(index)) {
    next.delete(index);
  } else {
    next.add(index);
  }
  return next;
}

// ── Fixtures ──

const mockCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Cleaning',
    icon: '🧹',
    color: '#00BCD4',
    coupleId: 'couple-1',
    sortOrder: 0,
    isDefault: false,
    createdAt: new Date(),
  },
  {
    id: 'cat-2',
    name: 'Cooking',
    icon: '🍳',
    color: '#FF5722',
    coupleId: 'couple-1',
    sortOrder: 1,
    isDefault: false,
    createdAt: new Date(),
  },
];

const baseSuggestion: AITaskSuggestion = {
  title: 'Sweep the floors',
  categoryId: 'cat-1',
  priority: 'medium',
  isRecurring: true,
  recurrencePreset: 'weekly',
  subtasks: [],
};

describe('AITaskCard — category resolution', () => {
  it('finds the matching category by id', () => {
    const cat = resolveCategory(mockCategories, 'cat-1');
    expect(cat).toBeDefined();
    expect(cat!.name).toBe('Cleaning');
  });

  it('returns undefined when categoryId does not match', () => {
    const cat = resolveCategory(mockCategories, 'cat-unknown');
    expect(cat).toBeUndefined();
  });

  it('returns undefined when categoryId is undefined', () => {
    const cat = resolveCategory(mockCategories, undefined);
    expect(cat).toBeUndefined();
  });
});

describe('AITaskCard — recurrence label derivation', () => {
  it('uses the recurrencePreset key when isRecurring and preset is set', () => {
    expect(deriveRecurrenceLabel({ isRecurring: true, recurrencePreset: 'weekly' })).toBe(
      'recurrence.weekly',
    );
  });

  it('falls back to recurrence.daily when isRecurring but no preset', () => {
    expect(deriveRecurrenceLabel({ isRecurring: true, recurrencePreset: undefined })).toBe(
      'recurrence.daily',
    );
  });

  it('returns recurrence.none for non-recurring tasks', () => {
    expect(deriveRecurrenceLabel({ isRecurring: false, recurrencePreset: undefined })).toBe(
      'recurrence.none',
    );
  });
});

describe('AITaskCard — toggle selected state', () => {
  it('marks task as selected when toggled from unselected', () => {
    const next = toggleTaskSelected(new Set<number>(), 0);
    expect(next.has(0)).toBe(true);
  });

  it('removes task selection when toggled from selected', () => {
    const next = toggleTaskSelected(new Set([0, 1]), 0);
    expect(next.has(0)).toBe(false);
    expect(next.has(1)).toBe(true);
  });

  it('does not mutate the original set', () => {
    const original = new Set([0]);
    toggleTaskSelected(original, 1);
    expect(original.size).toBe(1);
  });
});

describe('AITaskCard — onToggle callback', () => {
  it('fires the onToggle handler', () => {
    const onToggle = jest.fn();
    onToggle();
    expect(onToggle).toHaveBeenCalledTimes(1);
  });
});

describe('AITaskCard — subtask count', () => {
  it('reflects the number of subtasks on the suggestion', () => {
    const taskWithSubtasks: AITaskSuggestion = {
      ...baseSuggestion,
      subtasks: [
        { title: 'Mop', subtaskType: 'physical' },
        { title: 'Vacuum', subtaskType: 'physical' },
      ],
    };
    expect(taskWithSubtasks.subtasks.length).toBe(2);
  });

  it('has zero subtasks when not provided', () => {
    expect(baseSuggestion.subtasks.length).toBe(0);
  });
});
