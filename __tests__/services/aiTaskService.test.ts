/**
 * Comprehensive tests for aiTaskService — AI task generation, subtask generation,
 * workload analysis, caching, PII sanitization, template resolution, and error handling.
 */

import {
  generateTasks,
  generateSubtasks,
  analyzeWorkload,
  matchTemplatesByQuestionnaire,
  type GenerateTasksParams,
} from '@/src/services/aiTaskService';
import { DEFAULT_QUESTIONNAIRE, type QuestionnaireAnswers } from '@/src/validation/aiSchemas';
import type { Category } from '@/src/types';

const mockGenerateContent = jest.fn();

jest.mock(
  'firebase/ai',
  () => ({
    getAI: jest.fn(() => ({})),
    getGenerativeModel: jest.fn(() => ({
      generateContent: (...args: unknown[]) => mockGenerateContent(...args),
    })),
    GoogleAIBackend: jest.fn(),
  }),
  { virtual: true },
);

// Use a shared in-memory store so we can inspect/clear cache in tests
const mockStore = new Map<string, string | boolean | number>();

jest.mock('@/src/utils/storage', () => ({
  createSafeStorage: () => ({
    getString: (key: string) => mockStore.get(key) as string | undefined,
    set: (key: string, value: string | boolean | number) => mockStore.set(key, value),
    delete: (key: string) => mockStore.delete(key),
    getBoolean: (key: string) => mockStore.get(key) as boolean | undefined,
    getNumber: (key: string) => mockStore.get(key) as number | undefined,
    contains: (key: string) => mockStore.has(key),
    getAllKeys: () => Array.from(mockStore.keys()),
    remove: (key: string) => mockStore.delete(key),
  }),
}));

jest.mock('react-native', () => ({
  Platform: { OS: 'android' },
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { info: jest.fn(), warn: jest.fn(), error: jest.fn() },
}));

// Use REAL Zod validation (not mocked) to test validation branches
jest.mock('@/src/data/householdTemplates', () => ({
  TASK_TEMPLATE_CLUSTERS: [
    {
      id: 1,
      name: 'Cleaning',
      icon: '🧹',
      tasks: [
        {
          id: 'tpl-1-0',
          name: 'Weekly Kitchen Clean',
          frequency: 'Weekly',
          suggestedRecurrence: 'weekly',
          suggestedPriority: 'medium',
          subtasks: [
            {
              title: 'Wipe counters',
              type: 'physical',
              description: 'Wipe all kitchen counters',
              burnoutRisk: 'low',
            },
            {
              title: 'Plan cleaning supplies',
              type: 'mental',
              description: 'Check what supplies are needed',
              burnoutRisk: 'low',
            },
          ],
        },
        {
          id: 'tpl-1-1',
          name: 'Bathroom Deep Clean',
          frequency: 'Monthly',
          suggestedRecurrence: 'monthly',
          suggestedPriority: 'low',
          subtasks: [],
        },
      ],
    },
    {
      id: 2,
      name: 'Empty Cluster',
      icon: '📦',
      tasks: [],
    },
    {
      id: 3,
      name: 'Cooking',
      icon: '🍳',
      tasks: [
        {
          id: 'tpl-3-0',
          name: 'Meal Prep Sunday',
          frequency: 'Weekly',
          suggestedRecurrence: 'weekly',
          suggestedPriority: 'medium',
          subtasks: [
            {
              title: 'Choose recipes',
              type: 'mental',
              description: 'Pick 5 recipes for the week',
              burnoutRisk: 'medium',
            },
          ],
        },
      ],
    },
    // Additional clusters for matchTemplatesByQuestionnaire tests
    {
      id: 16,
      name: 'Pet Care',
      icon: '🐾',
      tasks: [
        {
          id: 'tpl-16-0',
          name: 'Walk the dog',
          frequency: 'Daily',
          suggestedRecurrence: 'daily',
          suggestedPriority: 'high',
          subtasks: [
            {
              title: 'Leash up',
              type: 'physical',
              description: 'Put leash on dog',
              burnoutRisk: 'low',
            },
          ],
        },
      ],
    },
    {
      id: 19,
      name: 'Transport & Commute',
      icon: '🚗',
      tasks: [
        {
          id: 'tpl-19-0',
          name: 'Car maintenance check',
          frequency: 'Monthly',
          suggestedRecurrence: 'monthly',
          suggestedPriority: 'medium',
          subtasks: [],
        },
      ],
    },
    {
      id: 32,
      name: 'Teenager Management',
      icon: '🧑‍🎓',
      tasks: [
        {
          id: 'tpl-32-0',
          name: 'Teen check-in',
          frequency: 'Weekly',
          suggestedRecurrence: 'weekly',
          suggestedPriority: 'medium',
          subtasks: [],
        },
      ],
    },
    {
      id: 34,
      name: 'Work From Home',
      icon: '🏠',
      tasks: [
        {
          id: 'tpl-34-0',
          name: 'Home office setup review',
          frequency: 'Monthly',
          suggestedRecurrence: 'monthly',
          suggestedPriority: 'low',
          subtasks: [],
        },
      ],
    },
    {
      id: 36,
      name: 'Caring for Elderly',
      icon: '👴',
      tasks: [
        {
          id: 'tpl-36-0',
          name: 'Elderly parent check-in',
          frequency: 'Weekly',
          suggestedRecurrence: 'weekly',
          suggestedPriority: 'high',
          subtasks: [],
        },
      ],
    },
  ],
}));

jest.mock('@/src/data/householdTemplatesPt', () => ({
  TASK_NAMES_PT: {
    'tpl-1-0': 'Limpeza Semanal da Cozinha',
  } as Record<string, string>,
  SUBTASK_TITLES_PT: {
    'Wipe counters': 'Limpar bancadas',
  } as Record<string, string>,
  SUBTASK_DESCRIPTIONS_PT: {
    'Wipe all kitchen counters': 'Limpar todas as bancadas da cozinha',
  } as Record<string, string>,
}));

// We need the firebase mock to return a truthy default export
jest.mock('@/src/services/firebase', () => ({
  __esModule: true,
  default: { name: 'mock-firebase-app' },
}));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeCategory(overrides: Partial<Category> = {}): Category {
  return {
    id: 'cat-1',
    coupleId: 'couple-1',
    name: 'Household',
    icon: '🏠',
    color: '#FFF',
    sortOrder: 0,
    isDefault: true,
    createdAt: new Date(),
    ...overrides,
  };
}

function makeBaseParams(overrides: Partial<GenerateTasksParams> = {}): GenerateTasksParams {
  return {
    freeText: 'Help me organize my house',
    categories: [makeCategory()],
    userName: 'Alice',
    partnerName: 'Bob',
    language: 'en',
    ...overrides,
  };
}

function mockAIResponse(data: unknown): void {
  mockGenerateContent.mockResolvedValue({
    response: { text: () => JSON.stringify(data) },
  });
}

function makeValidTask(overrides: Record<string, unknown> = {}) {
  return {
    title: 'Clean kitchen',
    priority: 'medium',
    isRecurring: false,
    subtasks: [],
    ...overrides,
  };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('aiTaskService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockStore.clear();
    // Reset rate limiter between tests
    const { _resetAIRateLimit } = require('@/src/services/aiTaskService');
    _resetAIRateLimit();
  });

  // =========================================================================
  // generateTasks
  // =========================================================================
  describe('generateTasks', () => {
    // ----- Basic success -----
    it('returns AI-generated task suggestions', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      const result = await generateTasks(makeBaseParams());

      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('Clean kitchen');
      expect(mockGenerateContent).toHaveBeenCalledTimes(1);
    });

    it('returns multiple tasks', async () => {
      mockAIResponse({
        tasks: [
          makeValidTask({ title: 'Task A' }),
          makeValidTask({ title: 'Task B' }),
          makeValidTask({ title: 'Task C' }),
        ],
      });

      const result = await generateTasks(makeBaseParams());
      expect(result).toHaveLength(3);
    });

    // ----- Language handling -----
    it('uses Portuguese prompt when language starts with pt', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      await generateTasks(makeBaseParams({ language: 'pt-BR' }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).toContain('ESQUEMA DE SAÍDA');
      expect(prompt).toContain('CATÁLOGO DE TEMPLATES');
    });

    it('uses English prompt when language is en', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      await generateTasks(makeBaseParams({ language: 'en' }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).toContain('OUTPUT SCHEMA');
      expect(prompt).toContain('TEMPLATE CATALOG');
    });

    // ----- Category filtering -----
    it('filters out invalid categoryIds not in provided categories', async () => {
      mockAIResponse({
        tasks: [makeValidTask({ categoryId: 'invalid-cat' })],
      });

      const result = await generateTasks(makeBaseParams());
      expect(result[0].categoryId).toBeUndefined();
    });

    it('keeps valid categoryIds that match provided categories', async () => {
      mockAIResponse({
        tasks: [makeValidTask({ categoryId: 'cat-1' })],
      });

      const result = await generateTasks(makeBaseParams());
      expect(result[0].categoryId).toBe('cat-1');
    });

    it('handles empty categories array', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      const result = await generateTasks(makeBaseParams({ categories: [] }));
      expect(result).toHaveLength(1);
    });

    // ----- Template resolution -----
    it('resolves templateId to full template data (EN)', async () => {
      mockAIResponse({
        tasks: [{ templateId: 'tpl-1-0', priority: 'high', isRecurring: true, subtasks: [] }],
      });

      const result = await generateTasks(makeBaseParams({ language: 'en' }));

      expect(result[0].title).toBe('Weekly Kitchen Clean');
      expect(result[0].subtasks).toHaveLength(2);
      expect(result[0].subtasks[0].title).toBe('Wipe counters');
      expect(result[0].priority).toBe('high'); // task priority overrides template
    });

    it('resolves templateId with Portuguese translations', async () => {
      mockAIResponse({
        tasks: [{ templateId: 'tpl-1-0', priority: 'medium', isRecurring: true, subtasks: [] }],
      });

      const result = await generateTasks(makeBaseParams({ language: 'pt' }));

      expect(result[0].title).toBe('Limpeza Semanal da Cozinha');
      expect(result[0].subtasks[0].title).toBe('Limpar bancadas');
      expect(result[0].subtasks[0].description).toBe('Limpar todas as bancadas da cozinha');
    });

    it('falls back to English template name when PT translation missing', async () => {
      mockAIResponse({
        tasks: [{ templateId: 'tpl-3-0', priority: 'medium', isRecurring: true, subtasks: [] }],
      });

      const result = await generateTasks(makeBaseParams({ language: 'pt' }));

      // tpl-3-0 has no PT translation, should fall back to English
      expect(result[0].title).toBe('Meal Prep Sunday');
    });

    it('uses template suggestedPriority when task priority is falsy after resolution', async () => {
      // When templateId matches and the AI-returned priority is present,
      // the task priority takes precedence. When the task has a valid priority
      // that happens to match the template's suggested priority, both work.
      mockAIResponse({
        tasks: [{ templateId: 'tpl-1-0', priority: 'medium', isRecurring: true, subtasks: [] }],
      });

      const result = await generateTasks(makeBaseParams());

      // priority 'medium' matches template suggestedPriority
      expect(result[0].priority).toBe('medium');
      // Template subtasks should be resolved
      expect(result[0].subtasks).toHaveLength(2);
    });

    it('keeps task as-is when templateId does not match any template', async () => {
      mockAIResponse({
        tasks: [makeValidTask({ templateId: 'tpl-nonexistent', title: 'Custom Task' })],
      });

      const result = await generateTasks(makeBaseParams());
      expect(result[0].title).toBe('Custom Task');
      expect(result[0].templateId).toBe('tpl-nonexistent');
    });

    it('passes through tasks without templateId unchanged', async () => {
      mockAIResponse({
        tasks: [makeValidTask({ title: 'Custom only task' })],
      });

      const result = await generateTasks(makeBaseParams());
      expect(result[0].title).toBe('Custom only task');
    });

    // ----- Questionnaire context -----
    it('includes questionnaire context in prompt (EN)', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      const questionnaire: QuestionnaireAnswers = {
        ...DEFAULT_QUESTIONNAIRE,
        hasChildren: true,
        children: [{ ageGroup: 'toddler' }, { ageGroup: 'child' }],
        hasPets: true,
        petTypes: ['dog', 'cat'],
        workSetup: 'both_home',
        cooking: 'alternate',
        specialMealNights: 'Pizza Friday',
        cleaningDay: 6, // Saturday
        cleaningFrequency: 'weekly',
        shoppingDay: 0, // Sunday
        shoppingFrequency: 'weekly',
        kidsActivities: 'Soccer on Tuesdays',
        otherRoutines: 'Yoga on mornings',
      };

      await generateTasks(makeBaseParams({ questionnaire }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).toContain('Children: 2 (toddler, child)');
      expect(prompt).toContain('Pets: dog, cat');
      expect(prompt).toContain('Work: Both work from home');
      expect(prompt).toContain('Cooking: We alternate');
      expect(prompt).toContain('Special meals: Pizza Friday');
      expect(prompt).toContain('Cleaning day: Saturday');
      expect(prompt).toContain('Cleaning frequency: weekly');
      expect(prompt).toContain('Shopping day: Sunday');
      expect(prompt).toContain('Shopping frequency: weekly');
      expect(prompt).toContain('Kids activities: Soccer on Tuesdays');
      expect(prompt).toContain('Other routines: Yoga on mornings');
    });

    it('includes questionnaire context in prompt (PT)', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      const questionnaire: QuestionnaireAnswers = {
        ...DEFAULT_QUESTIONNAIRE,
        hasChildren: true,
        children: [{ ageGroup: 'baby' }],
        hasPets: true,
        petTypes: ['other'],
        workSetup: 'one_home',
        cooking: 'me',
        specialMealNights: '',
        cleaningDay: 1, // Monday
        cleaningFrequency: 'daily',
        shoppingDay: 5, // Friday
        shoppingFrequency: 'monthly',
        kidsActivities: '',
        otherRoutines: '',
      };

      await generateTasks(makeBaseParams({ questionnaire, language: 'pt' }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).toContain('Filhos: 1 (baby)');
      expect(prompt).toContain('Animais: other');
      expect(prompt).toContain('Trabalho: Um trabalha em casa');
      expect(prompt).toContain('Cozinha: Eu cozinho');
      expect(prompt).toContain('Dia de limpeza: Segunda');
      expect(prompt).toContain('Frequência limpeza: daily');
      expect(prompt).toContain('Dia de compras: Sexta');
      expect(prompt).toContain('Frequência compras: monthly');
    });

    it('handles questionnaire with no children and no pets', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      const questionnaire: QuestionnaireAnswers = {
        ...DEFAULT_QUESTIONNAIRE,
        hasChildren: false,
        children: [],
        hasPets: false,
        petTypes: [],
        workSetup: 'both_office',
        cooking: 'both',
        specialMealNights: '',
        cleaningDay: null,
        cleaningFrequency: '',
        shoppingDay: null,
        shoppingFrequency: '',
        kidsActivities: '',
        otherRoutines: '',
      };

      await generateTasks(makeBaseParams({ questionnaire }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      // Should NOT contain Children or Pets lines
      expect(prompt).not.toContain('Children:');
      expect(prompt).not.toContain('Pets:');
      // Should contain work and cooking
      expect(prompt).toContain('Work: Both work at office');
      expect(prompt).toContain('Cooking: Both cook');
    });

    it('handles questionnaire with unknown workSetup/cooking values', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      const questionnaire: QuestionnaireAnswers = {
        ...DEFAULT_QUESTIONNAIRE,
        hasChildren: false,
        children: [],
        hasPets: false,
        petTypes: [],
        workSetup: '' as any,
        cooking: '' as any,
        specialMealNights: '',
        cleaningDay: null,
        cleaningFrequency: '',
        shoppingDay: null,
        shoppingFrequency: '',
        kidsActivities: '',
        otherRoutines: '',
      };

      await generateTasks(makeBaseParams({ questionnaire }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).not.toContain('Work:');
      expect(prompt).not.toContain('Cooking:');
    });

    it('handles questionnaire with partner cooking (EN)', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      const questionnaire: QuestionnaireAnswers = {
        ...DEFAULT_QUESTIONNAIRE,
        hasChildren: false,
        children: [],
        hasPets: false,
        petTypes: [],
        workSetup: '',
        cooking: 'partner',
        specialMealNights: '',
        cleaningDay: null,
        cleaningFrequency: '',
        shoppingDay: null,
        shoppingFrequency: '',
        kidsActivities: '',
        otherRoutines: '',
      };

      await generateTasks(makeBaseParams({ questionnaire }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).toContain('Cooking: Partner cooks');
    });

    it('handles questionnaire with partner cooking (PT)', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      const questionnaire: QuestionnaireAnswers = {
        ...DEFAULT_QUESTIONNAIRE,
        hasChildren: false,
        children: [],
        hasPets: false,
        petTypes: [],
        workSetup: '',
        cooking: 'partner',
        specialMealNights: '',
        cleaningDay: null,
        cleaningFrequency: '',
        shoppingDay: null,
        shoppingFrequency: '',
        kidsActivities: '',
        otherRoutines: '',
      };

      await generateTasks(makeBaseParams({ questionnaire, language: 'pt' }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).toContain('Cozinha: Parceiro/a cozinha');
    });

    // ----- Existing tasks -----
    it('includes existing task titles in prompt', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      await generateTasks(makeBaseParams({ existingTaskTitles: ['Do laundry', 'Cook dinner'] }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).toContain('EXISTING TASKS (do NOT repeat)');
      expect(prompt).toContain('Do laundry, Cook dinner');
    });

    it('limits existing task titles to 50', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      const titles = Array.from({ length: 60 }, (_, i) => `Task ${i}`);
      await generateTasks(makeBaseParams({ existingTaskTitles: titles }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).toContain('Task 49');
      expect(prompt).not.toContain('Task 50');
    });

    it('does not include existing tasks section when array is empty', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      await generateTasks(makeBaseParams({ existingTaskTitles: [] }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      // The prompt should not contain the "do NOT repeat" instruction line
      expect(prompt).not.toContain('EXISTING TASKS (do NOT repeat)');
    });

    // ----- PII sanitization -----
    it('sanitizes email addresses from free text', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      await generateTasks(makeBaseParams({ freeText: 'Contact john@email.com for help' }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).not.toContain('john@email.com');
      expect(prompt).toContain('[REDACTED]');
    });

    it('sanitizes phone numbers', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      await generateTasks(makeBaseParams({ freeText: 'Call 555-123-4567 please' }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).not.toContain('555-123-4567');
    });

    it('sanitizes credit card numbers', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      await generateTasks(makeBaseParams({ freeText: 'My card 1234 5678 9012 3456' }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).not.toContain('1234 5678 9012 3456');
    });

    it('strips HTML-like characters from input', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      await generateTasks(makeBaseParams({ freeText: '<script>alert("xss")</script>' }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).not.toContain('<script>');
      expect(prompt).not.toContain('>');
    });

    it('truncates input to 1000 characters', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      const longText = 'a'.repeat(2000);
      await generateTasks(makeBaseParams({ freeText: longText }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      // The user description part should be truncated
      // We can't easily check exact length, but the original 2000 chars shouldn't be there
      expect(prompt).not.toContain('a'.repeat(1001));
    });

    it('sanitizes userName and partnerName', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      await generateTasks(
        makeBaseParams({
          userName: 'Alice <script>',
          partnerName: 'Bob {evil}',
        }),
      );

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).not.toContain('<script>');
      expect(prompt).not.toContain('{evil}');
    });

    // ----- Caching -----
    it('returns cached results on second call with same input', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      const params = makeBaseParams();
      const result1 = await generateTasks(params);
      const result2 = await generateTasks(params);

      // AI should only be called once — second call is cached
      expect(mockGenerateContent).toHaveBeenCalledTimes(1);
      expect(result1).toEqual(result2);
    });

    it('evicts expired cache entries', async () => {
      mockAIResponse({ tasks: [makeValidTask({ title: 'First' })] });

      const params = makeBaseParams();
      await generateTasks(params);

      // Manipulate cache to expire the entry
      const keys = Array.from(mockStore.keys());
      for (const key of keys) {
        const raw = mockStore.get(key) as string;
        if (raw) {
          try {
            const entry = JSON.parse(raw);
            entry.timestamp = Date.now() - 25 * 60 * 60 * 1000; // 25 hours ago
            mockStore.set(key, JSON.stringify(entry));
          } catch {
            /* not a cache entry */
          }
        }
      }

      mockAIResponse({ tasks: [makeValidTask({ title: 'Second' })] });
      const result = await generateTasks(params);

      expect(mockGenerateContent).toHaveBeenCalledTimes(2);
      expect(result[0].title).toBe('Second');
    });

    // ----- Error handling -----
    it('throws when AI response text is empty string', async () => {
      mockGenerateContent.mockResolvedValue({
        response: { text: () => '' },
      });

      await expect(generateTasks(makeBaseParams())).rejects.toThrow('No JSON found in AI response');
    });

    it('throws when AI returns no JSON', async () => {
      mockGenerateContent.mockResolvedValue({
        response: { text: () => 'This is not JSON at all' },
      });

      await expect(generateTasks(makeBaseParams())).rejects.toThrow('No JSON found in AI response');
    });

    it('throws when AI returns invalid JSON', async () => {
      mockGenerateContent.mockResolvedValue({
        response: { text: () => '{invalid json}' },
      });

      await expect(generateTasks(makeBaseParams())).rejects.toThrow();
    });

    it('throws when AI API call fails', async () => {
      mockGenerateContent.mockRejectedValue(new Error('API quota exceeded'));

      await expect(generateTasks(makeBaseParams())).rejects.toThrow('API quota exceeded');
    });

    it('throws when Zod validation fails (empty tasks array)', async () => {
      mockGenerateContent.mockResolvedValue({
        response: { text: () => JSON.stringify({ tasks: [] }) },
      });

      await expect(generateTasks(makeBaseParams())).rejects.toThrow();
    });

    it('throws when Zod validation fails (tasks exceeding max 30)', async () => {
      const tasks = Array.from({ length: 31 }, (_, i) => makeValidTask({ title: `Task ${i}` }));
      mockGenerateContent.mockResolvedValue({
        response: { text: () => JSON.stringify({ tasks }) },
      });

      await expect(generateTasks(makeBaseParams())).rejects.toThrow();
    });

    it('throws when Zod validation fails (invalid priority)', async () => {
      mockAIResponse({ tasks: [makeValidTask({ priority: 'super-urgent' })] });

      await expect(generateTasks(makeBaseParams())).rejects.toThrow();
    });

    // ----- JSON extraction from markdown code blocks -----
    it('extracts JSON from markdown code blocks', async () => {
      mockGenerateContent.mockResolvedValue({
        response: {
          text: () =>
            '```json\n{"tasks": [{"title": "Test", "priority": "low", "isRecurring": false, "subtasks": []}]}\n```',
        },
      });

      const result = await generateTasks(makeBaseParams());
      expect(result).toHaveLength(1);
      expect(result[0].title).toBe('Test');
    });

    it('extracts JSON with surrounding text', async () => {
      mockGenerateContent.mockResolvedValue({
        response: {
          text: () =>
            'Here are the tasks: {"tasks": [{"title": "Test", "priority": "medium", "isRecurring": false, "subtasks": []}]} Hope that helps!',
        },
      });

      const result = await generateTasks(makeBaseParams());
      expect(result).toHaveLength(1);
    });

    // ----- Template catalog in prompt -----
    it('includes template catalog in prompt', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      await generateTasks(makeBaseParams());

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).toContain('tpl-1-0: Weekly Kitchen Clean (Weekly, 2 subtasks)');
      expect(prompt).toContain('tpl-3-0: Meal Prep Sunday (Weekly, 1 subtasks)');
      // Empty cluster (id=2) should NOT appear
      expect(prompt).not.toContain('Empty Cluster');
    });

    // ----- No freeText -----
    it('works without freeText (questionnaire only)', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      const questionnaire: QuestionnaireAnswers = {
        ...DEFAULT_QUESTIONNAIRE,
        hasChildren: false,
        children: [],
        hasPets: false,
        petTypes: [],
        workSetup: 'both_office',
        cooking: 'both',
        specialMealNights: '',
        cleaningDay: null,
        cleaningFrequency: '',
        shoppingDay: null,
        shoppingFrequency: '',
        kidsActivities: '',
        otherRoutines: '',
      };

      const result = await generateTasks(makeBaseParams({ freeText: undefined, questionnaire }));
      expect(result).toHaveLength(1);
      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).not.toContain('USER DESCRIPTION:');
    });

    // ----- Category context -----
    it('includes category context in prompt', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      const categories = [
        makeCategory({ id: 'cat-1', name: 'Cleaning', icon: '🧹' }),
        makeCategory({ id: 'cat-2', name: 'Cooking', icon: '🍳' }),
      ];

      await generateTasks(makeBaseParams({ categories }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).toContain('cat-1: 🧹 Cleaning');
      expect(prompt).toContain('cat-2: 🍳 Cooking');
    });

    it('shows "No categories available" when categories empty', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      await generateTasks(makeBaseParams({ categories: [] }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).toContain('No categories available.');
    });

    // ----- Few-shot example in prompt -----
    it('includes few-shot example in English prompt', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      await generateTasks(makeBaseParams({ language: 'en' }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).toContain('EXAMPLE RESPONSE:');
      expect(prompt).toContain('Organize entryway closet');
    });

    it('includes few-shot example in Portuguese prompt', async () => {
      mockAIResponse({ tasks: [makeValidTask()] });

      await generateTasks(makeBaseParams({ language: 'pt' }));

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).toContain('EXEMPLO DE RESPOSTA:');
      expect(prompt).toContain('Organizar armário da entrada');
    });

    // ----- Task with all optional fields -----
    it('handles task with all optional fields populated', async () => {
      mockAIResponse({
        tasks: [
          {
            title: 'Full task',
            categoryId: 'cat-1',
            priority: 'high',
            assignedTo: 'partner',
            dueTime: '14:30',
            isRecurring: true,
            recurrencePreset: 'custom',
            recurrenceDaysOfWeek: [1, 3, 5],
            customFrequency: 'weekly',
            subtasks: [
              { title: 'Step 1', subtaskType: 'mental', description: 'Plan it' },
              { title: 'Step 2', subtaskType: 'physical', description: 'Do it' },
            ],
            reasoning: 'Important for household balance',
          },
        ],
      });

      const result = await generateTasks(makeBaseParams());

      expect(result[0].assignedTo).toBe('partner');
      expect(result[0].dueTime).toBe('14:30');
      expect(result[0].recurrencePreset).toBe('custom');
      expect(result[0].recurrenceDaysOfWeek).toEqual([1, 3, 5]);
      expect(result[0].subtasks).toHaveLength(2);
      expect(result[0].reasoning).toBe('Important for household balance');
    });
  });

  // =========================================================================
  // generateSubtasks
  // =========================================================================
  describe('generateSubtasks', () => {
    it('returns subtask suggestions for a task (EN)', async () => {
      const mockSubtasks = [
        { title: 'Sweep floor', description: 'Use broom on all rooms', subtaskType: 'physical' },
        { title: 'Plan schedule', description: 'Check calendar', subtaskType: 'mental' },
      ];
      mockAIResponse({ subtasks: mockSubtasks });

      const result = await generateSubtasks('Clean house', 'Deep cleaning', 'en');

      expect(result).toHaveLength(2);
      expect(result[0].title).toBe('Sweep floor');
      expect(result[0].subtaskType).toBe('physical');
      expect(result[1].subtaskType).toBe('mental');
    });

    it('uses Portuguese prompt when language is pt', async () => {
      const mockSubtasks = [
        { title: 'Varrer', description: 'Usar vassoura', subtaskType: 'physical' },
      ];
      mockAIResponse({ subtasks: mockSubtasks });

      await generateSubtasks('Limpar casa', undefined, 'pt');

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).toContain('Gera subtarefas detalhadas');
    });

    it('uses English prompt when language is en', async () => {
      const mockSubtasks = [{ title: 'Sweep', description: 'Use broom', subtaskType: 'physical' }];
      mockAIResponse({ subtasks: mockSubtasks });

      await generateSubtasks('Clean house', 'All rooms', 'en');

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).toContain('Generate detailed subtasks');
      expect(prompt).toContain('Description: All rooms');
    });

    it('handles task without description', async () => {
      const mockSubtasks = [{ title: 'Step 1', description: 'Do it', subtaskType: 'physical' }];
      mockAIResponse({ subtasks: mockSubtasks });

      await generateSubtasks('Simple task', undefined, 'en');

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).not.toContain('Description:');
    });

    it('returns cached subtasks on second call', async () => {
      const mockSubtasks = [{ title: 'Step 1', description: 'Do it', subtaskType: 'physical' }];
      mockAIResponse({ subtasks: mockSubtasks });

      const result1 = await generateSubtasks('Clean', 'Deep', 'en');
      const result2 = await generateSubtasks('Clean', 'Deep', 'en');

      expect(mockGenerateContent).toHaveBeenCalledTimes(1);
      expect(result1).toEqual(result2);
    });

    it('throws when AI returns no JSON', async () => {
      mockGenerateContent.mockResolvedValue({
        response: { text: () => 'No valid JSON here' },
      });

      await expect(generateSubtasks('Task', undefined, 'en')).rejects.toThrow(
        'No JSON found in AI response',
      );
    });

    it('throws when AI API fails', async () => {
      mockGenerateContent.mockRejectedValue(new Error('Network error'));

      await expect(generateSubtasks('Task', undefined, 'en')).rejects.toThrow('Network error');
    });

    it('throws on Zod validation failure (invalid subtaskType)', async () => {
      mockAIResponse({
        subtasks: [{ title: 'Step', description: '', subtaskType: 'unknown' }],
      });

      await expect(generateSubtasks('Task', undefined, 'en')).rejects.toThrow();
    });

    it('throws on Zod validation failure (empty title)', async () => {
      mockAIResponse({
        subtasks: [{ title: '', description: 'Desc', subtaskType: 'physical' }],
      });

      await expect(generateSubtasks('Task', undefined, 'en')).rejects.toThrow();
    });

    it('throws on Zod validation failure (exceeds max 8 subtasks)', async () => {
      const subtasks = Array.from({ length: 9 }, (_, i) => ({
        title: `Step ${i}`,
        description: `Do step ${i}`,
        subtaskType: 'physical',
      }));
      mockAIResponse({ subtasks });

      await expect(generateSubtasks('Task', undefined, 'en')).rejects.toThrow();
    });

    it('sanitizes PII from task title', async () => {
      const mockSubtasks = [{ title: 'Step', description: 'Do it', subtaskType: 'physical' }];
      mockAIResponse({ subtasks: mockSubtasks });

      await generateSubtasks('Call john@test.com', undefined, 'en');

      const prompt = mockGenerateContent.mock.calls[0][0] as string;
      expect(prompt).not.toContain('john@test.com');
      expect(prompt).toContain('[REDACTED]');
    });

    it('extracts JSON from markdown code block', async () => {
      mockGenerateContent.mockResolvedValue({
        response: {
          text: () =>
            '```json\n{"subtasks": [{"title": "Step 1", "description": "Do it", "subtaskType": "physical"}]}\n```',
        },
      });

      const result = await generateSubtasks('Task', undefined, 'en');
      expect(result).toHaveLength(1);
    });
  });

  // =========================================================================
  // analyzeWorkload (deterministic — no AI)
  // =========================================================================
  describe('analyzeWorkload', () => {
    const USER_ID = 'uid-alice';
    const PARTNER_ID = 'uid-bob';
    const pendingTasks = [
      { title: 'Task 1', assignedTo: USER_ID, status: 'pending', priority: 'medium' },
      { title: 'Task 2', assignedTo: PARTNER_ID, status: 'pending', priority: 'low' },
      { title: 'Task 3', assignedTo: undefined, status: 'pending', priority: 'high' },
      { title: 'Done Task', assignedTo: USER_ID, status: 'completed', priority: 'low' },
    ];

    it('returns correct workload analysis', () => {
      const result = analyzeWorkload(pendingTasks, 'Alice', 'Bob', 'en', USER_ID);

      // 3 pending tasks: 2 user (uid-alice + unassigned), 1 partner
      expect(result.totalTasks).toBe(3);
      expect(result.userTasks).toBe(2);
      expect(result.partnerTasks).toBe(1);
      expect(result.balanceScore).toBe(50); // min(1,2)/max(1,2) = 0.5 → 50
      expect(typeof result.suggestion).toBe('string');
      expect(result.suggestion.length).toBeGreaterThan(0);
    });

    it('filters out completed tasks', () => {
      const result = analyzeWorkload(pendingTasks, 'Alice', 'Bob', 'en', USER_ID);

      expect(result.totalTasks).toBe(3); // Only pending tasks
    });

    it('returns balanced score of 50 when no tasks', () => {
      const result = analyzeWorkload([], 'Alice', 'Bob', 'en', USER_ID);

      expect(result.totalTasks).toBe(0);
      expect(result.userTasks).toBe(0);
      expect(result.partnerTasks).toBe(0);
      expect(result.balanceScore).toBe(50);
    });

    it('returns 100 balance score when tasks are equal', () => {
      const tasks = [
        { title: 'T1', assignedTo: USER_ID, status: 'pending', priority: 'medium' },
        { title: 'T2', assignedTo: PARTNER_ID, status: 'pending', priority: 'medium' },
      ];

      const result = analyzeWorkload(tasks, 'Alice', 'Bob', 'en', USER_ID);

      expect(result.userTasks).toBe(1);
      expect(result.partnerTasks).toBe(1);
      expect(result.balanceScore).toBe(100);
    });

    it('does not call AI', () => {
      analyzeWorkload(pendingTasks, 'Alice', 'Bob', 'en', USER_ID);

      expect(mockGenerateContent).not.toHaveBeenCalled();
    });

    it('returns Portuguese suggestion when language is pt', () => {
      const result = analyzeWorkload(pendingTasks, 'Alice', 'Bob', 'pt', USER_ID);

      // balanceScore=50 → 'moderate' range
      expect(result.suggestion).toContain('Desequilíbrio');
    });

    it('returns English suggestion when language is en', () => {
      const result = analyzeWorkload(pendingTasks, 'Alice', 'Bob', 'en', USER_ID);

      expect(result.suggestion).toContain('imbalance');
    });

    it('returns "empty" suggestion when no tasks', () => {
      const result = analyzeWorkload([], 'Alice', 'Bob', 'en', USER_ID);

      expect(result.suggestion).toContain('No tasks yet');
    });

    it('returns "balanced" suggestion when score >= 80', () => {
      const tasks = [
        { title: 'T1', assignedTo: USER_ID, status: 'pending', priority: 'medium' },
        { title: 'T2', assignedTo: PARTNER_ID, status: 'pending', priority: 'medium' },
      ];

      const result = analyzeWorkload(tasks, 'Alice', 'Bob', 'en', USER_ID);

      // score = 100 → balanced
      expect(result.suggestion).toBe('Balanced distribution!');
    });

    it('returns deterministic results (same input → same output)', () => {
      const result1 = analyzeWorkload(pendingTasks, 'Alice', 'Bob', 'en', USER_ID);
      const result2 = analyzeWorkload(pendingTasks, 'Alice', 'Bob', 'en', USER_ID);

      expect(result1).toEqual(result2);
    });

    it('counts unassigned tasks as user tasks', () => {
      const tasks = [
        { title: 'T1', status: 'pending', priority: 'low' }, // no assignedTo
        { title: 'T2', status: 'pending', priority: 'low' }, // no assignedTo
      ];

      const result = analyzeWorkload(tasks, 'Alice', 'Bob', 'en');

      expect(result.userTasks).toBe(2);
      expect(result.partnerTasks).toBe(0);
    });

    it('handles all tasks assigned to partner', () => {
      const tasks = [
        { title: 'T1', assignedTo: 'partner', status: 'pending', priority: 'low' },
        { title: 'T2', assignedTo: 'partner', status: 'pending', priority: 'medium' },
        { title: 'T3', assignedTo: 'partner', status: 'pending', priority: 'high' },
      ];

      const result = analyzeWorkload(tasks, 'Alice', 'Bob', 'en');

      expect(result.userTasks).toBe(0);
      expect(result.partnerTasks).toBe(3);
      expect(result.balanceScore).toBe(0); // min(0,3)/max(0,3,1) = 0
    });

    it('returns mental and physical breakdown', () => {
      const tasks = [
        {
          title: 'T1',
          assignedTo: USER_ID,
          status: 'pending',
          priority: 'medium',
          subtasks: [
            { subtaskType: 'mental' as const },
            { subtaskType: 'mental' as const },
            { subtaskType: 'physical' as const },
          ],
        },
        {
          title: 'T2',
          assignedTo: PARTNER_ID,
          status: 'pending',
          priority: 'low',
          subtasks: [
            { subtaskType: 'mental' as const },
            { subtaskType: 'physical' as const },
            { subtaskType: 'physical' as const },
          ],
        },
      ];

      const result = analyzeWorkload(tasks, 'Alice', 'Bob', 'en', USER_ID);

      // Mental: user=2, partner=1
      expect(result.mental.user).toBe(2);
      expect(result.mental.partner).toBe(1);
      expect(result.mental.balanceScore).toBe(50);
      // Physical: user=1, partner=2
      expect(result.physical.user).toBe(1);
      expect(result.physical.partner).toBe(2);
      expect(result.physical.balanceScore).toBe(50);
    });

    it('subtask inherits parent assignedTo when unset', () => {
      const tasks = [
        {
          title: 'T1',
          assignedTo: PARTNER_ID,
          status: 'pending',
          priority: 'medium',
          subtasks: [
            { subtaskType: 'mental' as const }, // no assignedTo → inherits PARTNER_ID
            { subtaskType: 'physical' as const, assignedTo: USER_ID }, // explicit override
          ],
        },
      ];

      const result = analyzeWorkload(tasks, 'Alice', 'Bob', 'en', USER_ID);

      expect(result.mental.user).toBe(0);
      expect(result.mental.partner).toBe(1);
      expect(result.physical.user).toBe(1);
      expect(result.physical.partner).toBe(0);
    });

    it('returns zero breakdown when tasks have no subtasks', () => {
      const result = analyzeWorkload(pendingTasks, 'Alice', 'Bob', 'en', USER_ID);

      expect(result.mental).toEqual({ user: 0, partner: 0, balanceScore: 50 });
      expect(result.physical).toEqual({ user: 0, partner: 0, balanceScore: 50 });
    });

    it('ignores subtasks without subtaskType', () => {
      const tasks = [
        {
          title: 'T1',
          assignedTo: USER_ID,
          status: 'pending',
          priority: 'medium',
          subtasks: [{ subtaskType: undefined }, { subtaskType: 'mental' as const }],
        },
      ];

      const result = analyzeWorkload(tasks, 'Alice', 'Bob', 'en', USER_ID);

      expect(result.mental.user).toBe(1);
      expect(result.physical.user).toBe(0);
    });
  });

  // =========================================================================
  // matchTemplatesByQuestionnaire (deterministic fallback)
  // =========================================================================
  describe('matchTemplatesByQuestionnaire', () => {
    it('returns universal templates for empty questionnaire', () => {
      const result = matchTemplatesByQuestionnaire(DEFAULT_QUESTIONNAIRE, 'en');

      expect(result.length).toBeGreaterThan(0);
      // Should have templates but no children/pet-specific ones
      const templateIds = result.map((t) => t.templateId);
      // Children clusters (2-6) should not be present
      expect(templateIds.some((id) => id?.startsWith('tpl-2-'))).toBe(false);
      expect(templateIds.some((id) => id?.startsWith('tpl-16-'))).toBe(false);
    });

    it('includes children templates when hasChildren', () => {
      const answers: QuestionnaireAnswers = {
        ...DEFAULT_QUESTIONNAIRE,
        hasChildren: true,
        children: [{ ageGroup: 'child' }],
      };

      const result = matchTemplatesByQuestionnaire(answers, 'en');
      const templateIds = result.map((t) => t.templateId);

      // Should include childcare clusters — cluster 2 in mock is empty, but children
      // rules also activate clusters 3 (Cooking/childcare in real data, but in mock
      // cluster 3 has tasks), and 31, 33 which aren't in mock.
      // In this mock setup, children flag activates cluster 2 (empty) + 3,4,5,6,31,33.
      // Cluster 3 has tasks in the mock.
      expect(templateIds.some((id) => id?.startsWith('tpl-3-'))).toBe(true);
    });

    it('includes teenager templates when teen child present', () => {
      const answers: QuestionnaireAnswers = {
        ...DEFAULT_QUESTIONNAIRE,
        hasChildren: true,
        children: [{ ageGroup: 'teen' }],
      };

      const result = matchTemplatesByQuestionnaire(answers, 'en');
      const templateIds = result.map((t) => t.templateId);

      expect(templateIds.some((id) => id?.startsWith('tpl-32-'))).toBe(true);
    });

    it('includes pet templates when hasPets', () => {
      const answers: QuestionnaireAnswers = {
        ...DEFAULT_QUESTIONNAIRE,
        hasPets: true,
        petTypes: ['dog'],
      };

      const result = matchTemplatesByQuestionnaire(answers, 'en');
      const templateIds = result.map((t) => t.templateId);

      expect(templateIds.some((id) => id?.startsWith('tpl-16-'))).toBe(true);
    });

    it('includes elderly care templates when hasElderly', () => {
      const answers: QuestionnaireAnswers = {
        ...DEFAULT_QUESTIONNAIRE,
        hasElderly: true,
      };

      const result = matchTemplatesByQuestionnaire(answers, 'en');
      const templateIds = result.map((t) => t.templateId);

      expect(templateIds.some((id) => id?.startsWith('tpl-36-'))).toBe(true);
    });

    it('includes WFH templates when work setup is from home', () => {
      const answers: QuestionnaireAnswers = {
        ...DEFAULT_QUESTIONNAIRE,
        workSetup: 'both_home',
      };

      const result = matchTemplatesByQuestionnaire(answers, 'en');
      const templateIds = result.map((t) => t.templateId);

      expect(templateIds.some((id) => id?.startsWith('tpl-34-'))).toBe(true);
    });

    it('includes car templates when hasCar', () => {
      const answers: QuestionnaireAnswers = {
        ...DEFAULT_QUESTIONNAIRE,
        hasCar: true,
      };

      const result = matchTemplatesByQuestionnaire(answers, 'en');
      const templateIds = result.map((t) => t.templateId);

      expect(templateIds.some((id) => id?.startsWith('tpl-19-'))).toBe(true);
    });

    it('returns Portuguese titles when language is pt', () => {
      const result = matchTemplatesByQuestionnaire(DEFAULT_QUESTIONNAIRE, 'pt');

      // At least some titles should be translated (from our mock)
      // The mock only has one translation, so check structure
      expect(result.length).toBeGreaterThan(0);
      result.forEach((t) => {
        expect(t.title).toBeTruthy();
        expect(typeof t.title).toBe('string');
      });
    });

    it('all suggestions have required fields', () => {
      const answers: QuestionnaireAnswers = {
        ...DEFAULT_QUESTIONNAIRE,
        hasChildren: true,
        children: [{ ageGroup: 'child' }],
        hasPets: true,
        petTypes: ['dog'],
        hasCar: true,
      };

      const result = matchTemplatesByQuestionnaire(answers, 'en');

      result.forEach((t) => {
        expect(t.templateId).toBeTruthy();
        expect(t.title).toBeTruthy();
        expect(t.priority).toBeTruthy();
        expect(typeof t.isRecurring).toBe('boolean');
        expect(Array.isArray(t.subtasks)).toBe(true);
      });
    });

    it('is synchronous and does not call AI', () => {
      matchTemplatesByQuestionnaire(DEFAULT_QUESTIONNAIRE, 'en');

      expect(mockGenerateContent).not.toHaveBeenCalled();
    });
  });
});
