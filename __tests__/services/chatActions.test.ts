/**
 * Tests for the AI chat action system:
 * - parseAssistantResponse (extracting actions from AI text)
 * - ChatAction types and structure
 */

// We need to access the private parseAssistantResponse function.
// Since it's not exported, we test it through chatWithAssistant indirectly,
// and also test the exported types and buildTaskContext.

import { chatWithAssistant, buildTaskContext } from '@/src/services/aiAssistantService';
import type { Task } from '@/src/types';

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

jest.mock('@/src/utils/logger', () => ({
  logger: { info: jest.fn(), warn: jest.fn(), error: jest.fn() },
}));

jest.mock('@/src/utils/featureFlags', () => ({
  isFeatureEnabled: () => true,
}));

jest.mock('@/src/utils/withRetry', () => ({
  withCircuitBreaker: (_name: string, fn: () => Promise<unknown>) => fn(),
}));

// Reset rate limiter between tests
beforeEach(() => {
  jest.clearAllMocks();
  mockStore.clear();
  // Reset the rate limiter module state
  try {
    const mod = require('@/src/services/aiAssistantService');
    mod._resetAIRateLimit?.();
  } catch {
    /* ignore */
  }
});

describe('buildTaskContext', () => {
  it('includes task IDs in the context', () => {
    const tasks = [
      {
        id: 'task-1',
        title: 'Clean kitchen',
        status: 'pending',
        priority: 'high',
        categoryId: 'cat-1',
      } as Task,
      {
        id: 'task-2',
        title: 'Buy groceries',
        status: 'completed',
        priority: 'none',
        completedBy: 'user-1',
        completedAt: new Date('2026-03-15'),
      } as Task,
    ];

    const context = buildTaskContext(tasks);
    expect(context).toContain('[id:task-1]');
    expect(context).toContain('[id:task-2]');
    expect(context).toContain('Clean kitchen');
    expect(context).toContain('Buy groceries');
    expect(context).toContain('cat:cat-1');
  });

  it('marks recurring tasks', () => {
    const tasks = [
      {
        id: 'task-r',
        title: 'Weekly cleaning',
        status: 'pending',
        priority: 'medium',
        isRecurring: true,
      } as Task,
    ];
    const context = buildTaskContext(tasks);
    expect(context).toContain('recurring');
  });

  it('handles empty task list', () => {
    const context = buildTaskContext([]);
    expect(context).toBe('');
  });
});

describe('chatWithAssistant', () => {
  it('returns message with actions when AI includes ACTIONS block', async () => {
    const aiResponse =
      'Pronto, vou criar essa tarefa para ti!\n<!--ACTIONS[{"type":"create_task","title":"Aspirar a sala","priority":"medium"}]-->';
    mockGenerateContent.mockResolvedValueOnce({
      response: { text: () => aiResponse },
    });

    const result = await chatWithAssistant(
      'Cria uma tarefa para aspirar a sala',
      [],
      '',
      'João',
      'Ana',
      'pt',
    );

    expect(result.message).toBe('Pronto, vou criar essa tarefa para ti!');
    expect(result.actions).toHaveLength(1);
    expect(result.actions![0]).toEqual({
      type: 'create_task',
      title: 'Aspirar a sala',
      priority: 'medium',
    });
  });

  it('returns message without actions for plain text response', async () => {
    const aiResponse = 'Tens 5 tarefas pendentes. A mais urgente é limpar a cozinha.';
    mockGenerateContent.mockResolvedValueOnce({
      response: { text: () => aiResponse },
    });

    const result = await chatWithAssistant(
      'Quais são as minhas tarefas?',
      [],
      '',
      'João',
      'Ana',
      'pt',
    );

    expect(result.message).toBe('Tens 5 tarefas pendentes. A mais urgente é limpar a cozinha.');
    expect(result.actions).toBeUndefined();
  });

  it('handles multiple actions', async () => {
    const aiResponse =
      'Feito! Completei uma e eliminei a outra.\n<!--ACTIONS[{"type":"complete_task","taskId":"t-1","title":"Compras"},{"type":"delete_task","taskId":"t-2","title":"Duplicada"}]-->';
    mockGenerateContent.mockResolvedValueOnce({
      response: { text: () => aiResponse },
    });

    const result = await chatWithAssistant(
      'Marca compras como feita e elimina a duplicada',
      [],
      '',
      'João',
      'Ana',
      'pt',
    );

    expect(result.actions).toHaveLength(2);
    expect(result.actions![0].type).toBe('complete_task');
    expect(result.actions![1].type).toBe('delete_task');
  });

  it('gracefully handles malformed ACTIONS JSON', async () => {
    const aiResponse = 'Aqui está!\n<!--ACTIONS[invalid json}]-->';
    mockGenerateContent.mockResolvedValueOnce({
      response: { text: () => aiResponse },
    });

    const result = await chatWithAssistant('Faz algo', [], '', 'João', 'Ana', 'pt');

    expect(result.message).toBe('Aqui está!');
    expect(result.actions).toBeUndefined();
  });

  it('returns error message on API failure', async () => {
    mockGenerateContent.mockRejectedValueOnce(new Error('API down'));

    const result = await chatWithAssistant('Olá', [], '', 'João', 'Ana', 'pt');

    expect(result.message).toContain('Desculpa');
    expect(result.actions).toBeUndefined();
  });
});
