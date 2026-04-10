/**
 * Tests for createFormStore - Zustand store managing task creation form prefill state.
 */
import { useCreateFormStore } from '@/src/stores/createFormStore';
import type { TaskTemplate } from '@/src/data/householdTemplates';

const mockTemplate: TaskTemplate = {
  id: 'tpl-1-0',
  name: 'Annual Household Calendar Setup',
  frequency: 'Annual',
  suggestedRecurrence: 'yearly',
  suggestedPriority: 'low',
  subtasks: [
    {
      title: 'Enter all fixed dates',
      type: 'physical',
      description: 'Every confirmed date in the shared calendar',
      burnoutRisk: 'high',
    },
  ],
};

const anotherTemplate: TaskTemplate = {
  id: 'tpl-2-1',
  name: 'Weekly Kitchen Clean',
  frequency: 'Weekly',
  suggestedRecurrence: 'weekly',
  suggestedPriority: 'medium',
  subtasks: [],
};

describe('createFormStore', () => {
  beforeEach(() => {
    useCreateFormStore.setState({ prefillTemplate: null });
  });

  describe('default state', () => {
    it('starts with prefillTemplate=null', () => {
      expect(useCreateFormStore.getState().prefillTemplate).toBeNull();
    });
  });

  describe('setPrefillTemplate()', () => {
    it('sets a template', () => {
      useCreateFormStore.getState().setPrefillTemplate(mockTemplate);
      expect(useCreateFormStore.getState().prefillTemplate).toBe(mockTemplate);
    });

    it('stores the full template object', () => {
      useCreateFormStore.getState().setPrefillTemplate(mockTemplate);
      const template = useCreateFormStore.getState().prefillTemplate;
      expect(template?.id).toBe('tpl-1-0');
      expect(template?.name).toBe('Annual Household Calendar Setup');
      expect(template?.suggestedRecurrence).toBe('yearly');
      expect(template?.suggestedPriority).toBe('low');
    });

    it('replaces an existing template with a new one', () => {
      useCreateFormStore.getState().setPrefillTemplate(mockTemplate);
      useCreateFormStore.getState().setPrefillTemplate(anotherTemplate);
      const template = useCreateFormStore.getState().prefillTemplate;
      expect(template?.id).toBe('tpl-2-1');
      expect(template?.name).toBe('Weekly Kitchen Clean');
    });

    it('can set template to null explicitly', () => {
      useCreateFormStore.getState().setPrefillTemplate(mockTemplate);
      useCreateFormStore.getState().setPrefillTemplate(null);
      expect(useCreateFormStore.getState().prefillTemplate).toBeNull();
    });

    it('stores subtasks on the template', () => {
      useCreateFormStore.getState().setPrefillTemplate(mockTemplate);
      const template = useCreateFormStore.getState().prefillTemplate;
      expect(template?.subtasks).toHaveLength(1);
      expect(template?.subtasks[0].title).toBe('Enter all fixed dates');
    });
  });

  describe('clear()', () => {
    it('resets prefillTemplate to null', () => {
      useCreateFormStore.getState().setPrefillTemplate(mockTemplate);
      useCreateFormStore.getState().clear();
      expect(useCreateFormStore.getState().prefillTemplate).toBeNull();
    });

    it('clear on already-null state is a no-op', () => {
      useCreateFormStore.getState().clear();
      expect(useCreateFormStore.getState().prefillTemplate).toBeNull();
    });
  });

  describe('set then clear cycle', () => {
    it('set, clear, set works correctly', () => {
      useCreateFormStore.getState().setPrefillTemplate(mockTemplate);
      expect(useCreateFormStore.getState().prefillTemplate?.id).toBe('tpl-1-0');

      useCreateFormStore.getState().clear();
      expect(useCreateFormStore.getState().prefillTemplate).toBeNull();

      useCreateFormStore.getState().setPrefillTemplate(anotherTemplate);
      expect(useCreateFormStore.getState().prefillTemplate?.id).toBe('tpl-2-1');
    });

    it('multiple clears in a row leave state as null', () => {
      useCreateFormStore.getState().setPrefillTemplate(mockTemplate);
      useCreateFormStore.getState().clear();
      useCreateFormStore.getState().clear();
      useCreateFormStore.getState().clear();
      expect(useCreateFormStore.getState().prefillTemplate).toBeNull();
    });
  });
});
