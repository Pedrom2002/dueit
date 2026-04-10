# Guia de Testing e Qualidade - Torg

> Estratégia completa de testes, cobertura actual e plano de melhoria

---

## 1. Estado Actual dos Testes

### Cobertura por Categoria

| Categoria | Total Ficheiros | Testados | Cobertura | Prioridade |
|-----------|----------------|----------|-----------|-----------|
| **Components** | 17 | 7 | 41% | Alta |
| **Hooks** | 12 | 6 | 50% | Alta |
| **Services** | 10 | 6 | 60% | Média |
| **Stores** | 3 | 3 | 100% | - |
| **Utils** | 9 | 6 | 67% | Média |
| **Validation** | 2 | 3 | 100%+ | - |
| **i18n** | 2 | 2 | 100% | - |
| **Integration** | - | 3 | - | Alta |
| **E2E (Maestro)** | - | 10 | - | Média |

### Ficheiros de Teste Existentes (37 total)

```
__tests__/
├── components/
│   ├── AssigneeAvatar.test.tsx
│   ├── CategoryChips.test.tsx
│   ├── EmptyState.test.tsx
│   ├── ErrorBoundary.test.tsx
│   ├── GlobalSnackbar.test.tsx
│   ├── QuickAdd.test.tsx
│   └── TaskCard.test.tsx
├── hooks/
│   ├── useAuth.test.ts
│   ├── useCategories.test.ts
│   ├── useCouple.test.ts
│   ├── useNetworkState.test.ts
│   └── useTasks.test.ts
├── services/
│   ├── categoryService.test.ts
│   ├── categoryServiceLogic.test.ts
│   ├── coupleService.test.ts
│   ├── firebaseInit.test.ts
│   ├── nudgeService.test.ts
│   ├── taskService.test.ts
│   └── taskServiceLogic.test.ts
├── stores/
│   ├── authStore.test.ts
│   ├── toastStore.test.ts
│   └── uiStore.test.ts
├── utils/
│   ├── assignee.test.ts
│   ├── dateFormat.test.ts
│   ├── errors.test.ts
│   ├── inviteCode.test.ts
│   ├── logger.test.ts
│   └── recurrence.test.ts
├── validation/
│   ├── firestoreId.test.ts
│   ├── quickAdd.test.ts
│   └── schemas.test.ts
├── i18n/
│   ├── accessibility.test.ts
│   └── completeness.test.ts
└── integration/
    ├── couplingFlow.test.ts
    ├── offlineFlow.test.ts
    └── taskLifecycle.test.ts
```

### E2E Tests (Maestro)

```
e2e/flows/
├── auth/
│   ├── login.yaml
│   ├── logout.yaml
│   └── register.yaml
├── categories/
│   └── filter.yaml
├── settings/
│   └── theme-language.yaml
└── tasks/
    ├── complete-task.yaml
    ├── create-task.yaml
    ├── delete-task.yaml
    ├── edit-task.yaml
    └── quick-add.yaml
```

---

## 2. Gaps de Cobertura

### Componentes NÃO Testados (10)
| Componente | Risco | Complexidade |
|-----------|-------|-------------|
| `AIQuestionnaire.tsx` | Alto | Alta |
| `AITaskCard.tsx` | Médio | Baixa |
| `AITaskWizard.tsx` | Alto | Alta |
| `CompleteTaskModal.tsx` | Alto | Média |
| `DatePickerField.tsx` | Médio | Média |
| `TimePickerField.tsx` | Médio | Média |
| `OfflineBanner.tsx` | Baixo | Baixa |
| `SortSelector.tsx` | Baixo | Baixa |
| `SkeletonTaskCard.tsx` | Baixo | Baixa |
| `TaskTemplatePicker.tsx` | Médio | Alta |

### Hooks NÃO Testados (6)
| Hook | Risco | Motivo |
|------|-------|--------|
| `useAITaskGeneration.ts` | Alto | Lógica AI complexa |
| `useEvents.ts` | Médio | CRUD padrão |
| `useNotifications.ts` | Alto | Push tokens, permissions |
| `useOfflineSync.ts` | **Crítico** | Sync queue, retry logic |
| `useNotes.ts` | Baixo | CRUD padrão |
| `useShopping.ts` | Médio | CRUD + toggle/clear |

### Services NÃO Testados (4)
| Service | Risco | Motivo |
|---------|-------|--------|
| `aiTaskService.ts` | Alto | AI prompts, JSON parsing |
| `eventService.ts` | Médio | CRUD padrão |
| `noteService.ts` | Baixo | CRUD padrão |
| `shoppingService.ts` | Médio | Batch operations |

### Utils NÃO Testados (3)
| Util | Risco | Motivo |
|------|-------|--------|
| `offlineMutationQueue.ts` | **Crítico** | Queue integrity |
| `queryPersister.ts` | Alto | Cache persistence |
| `taskSort.ts` | Médio | Sorting correctness |

---

## 3. Testes Prioritários a Criar

### Prioridade 1: Offline & Sync (CRÍTICO)

```typescript
// __tests__/utils/offlineMutationQueue.test.ts

import { enqueueMutation, getQueue, removeMutation, clearQueue } from '@/src/utils/offlineMutationQueue';

describe('offlineMutationQueue', () => {
  beforeEach(() => clearQueue());

  it('should enqueue a mutation', () => {
    enqueueMutation({ type: 'create', coupleId: 'c1', payload: { title: 'Test' } });
    expect(getQueue()).toHaveLength(1);
  });

  it('should generate unique IDs', () => {
    enqueueMutation({ type: 'create', coupleId: 'c1', payload: {} });
    enqueueMutation({ type: 'create', coupleId: 'c1', payload: {} });
    const queue = getQueue();
    expect(queue[0].id).not.toBe(queue[1].id);
  });

  it('should remove mutation by ID', () => {
    enqueueMutation({ type: 'create', coupleId: 'c1', payload: {} });
    const [mutation] = getQueue();
    removeMutation(mutation.id);
    expect(getQueue()).toHaveLength(0);
  });

  it('should handle corrupt JSON gracefully', () => {
    // Simular dados corrompidos no MMKV
    storage.set(QUEUE_KEY, 'invalid json');
    expect(getQueue()).toEqual([]);
  });

  // TESTE PARA O BUG DE DEDUPLICAÇÃO
  it('should NOT duplicate identical toggle mutations', () => {
    // Após implementar o fix do Bug 3
    enqueueMutation({ type: 'toggle', coupleId: 'c1', taskId: 't1', payload: {} });
    enqueueMutation({ type: 'toggle', coupleId: 'c1', taskId: 't1', payload: {} });
    expect(getQueue()).toHaveLength(1);
  });

  it('should replace update mutations for same task', () => {
    enqueueMutation({ type: 'update', coupleId: 'c1', taskId: 't1', payload: { title: 'A' } });
    enqueueMutation({ type: 'update', coupleId: 'c1', taskId: 't1', payload: { title: 'B' } });
    expect(getQueue()).toHaveLength(1);
    expect(getQueue()[0].payload.title).toBe('B');
  });
});
```

### Prioridade 2: Recurrence Edge Cases

```typescript
// __tests__/utils/recurrence.test.ts - ADICIONAR:

describe('computeNextDueDate - edge cases', () => {
  it('should handle Jan 31 + 1 month = Feb 28 (non-leap year)', () => {
    const jan31 = new Date(2027, 0, 31);
    const rule: RecurrenceRule = { frequency: 'monthly', interval: 1, endType: 'never' };
    const result = computeNextDueDate(jan31, rule);
    expect(result?.getDate()).toBe(28);
    expect(result?.getMonth()).toBe(1); // February
  });

  it('should handle Jan 31 + 1 month = Feb 29 (leap year)', () => {
    const jan31 = new Date(2028, 0, 31); // 2028 is leap year
    const rule: RecurrenceRule = { frequency: 'monthly', interval: 1, endType: 'never' };
    const result = computeNextDueDate(jan31, rule);
    expect(result?.getDate()).toBe(29);
    expect(result?.getMonth()).toBe(1);
  });

  it('should handle Mar 31 + 1 month = Apr 30', () => {
    const mar31 = new Date(2027, 2, 31);
    const rule: RecurrenceRule = { frequency: 'monthly', interval: 1, endType: 'never' };
    const result = computeNextDueDate(mar31, rule);
    expect(result?.getDate()).toBe(30);
    expect(result?.getMonth()).toBe(3);
  });

  it('should validate daysOfWeek range 0-6', () => {
    const today = new Date(2027, 0, 4); // Monday
    const rule: RecurrenceRule = {
      frequency: 'weekly', interval: 1, endType: 'never',
      daysOfWeek: [7, 8, -1], // invalid days
    };
    const result = computeNextDueDate(today, rule);
    expect(result).toBeNull(); // No valid days
  });

  it('should return null when end date is passed', () => {
    const today = new Date(2027, 0, 1);
    const rule: RecurrenceRule = {
      frequency: 'daily', interval: 1,
      endType: 'on_date', endDate: new Date(2027, 0, 1),
    };
    const result = computeNextDueDate(today, rule);
    expect(result).toBeNull();
  });
});
```

### Prioridade 3: Task Sort

```typescript
// __tests__/utils/taskSort.test.ts

import { sortTasks } from '@/src/utils/taskSort';
import type { Task } from '@/src/types';

const makeTask = (overrides: Partial<Task>): Task => ({
  id: 'test',
  coupleId: 'c1',
  title: 'Test',
  status: 'pending',
  priority: 'none',
  createdBy: 'u1',
  subtasks: [],
  isRecurring: false,
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});

describe('sortTasks', () => {
  it('smart sort: urgent before low priority', () => {
    const tasks = [
      makeTask({ id: '1', priority: 'low', title: 'Low' }),
      makeTask({ id: '2', priority: 'urgent', title: 'Urgent' }),
    ];
    const sorted = sortTasks(tasks, 'smart');
    expect(sorted[0].priority).toBe('urgent');
  });

  it('smart sort: same priority, earlier due date first', () => {
    const tasks = [
      makeTask({ id: '1', priority: 'high', dueDate: new Date(2027, 5, 15) }),
      makeTask({ id: '2', priority: 'high', dueDate: new Date(2027, 5, 10) }),
    ];
    const sorted = sortTasks(tasks, 'smart');
    expect(sorted[0].id).toBe('2');
  });

  it('due date sort: tasks without date go last', () => {
    const tasks = [
      makeTask({ id: '1', title: 'No date' }),
      makeTask({ id: '2', dueDate: new Date(2027, 0, 1), title: 'Has date' }),
    ];
    const sorted = sortTasks(tasks, 'dueDate');
    expect(sorted[0].id).toBe('2');
  });

  it('title sort: alphabetical', () => {
    const tasks = [
      makeTask({ id: '1', title: 'Zebra' }),
      makeTask({ id: '2', title: 'Apple' }),
    ];
    const sorted = sortTasks(tasks, 'title');
    expect(sorted[0].title).toBe('Apple');
  });
});
```

### Prioridade 4: AI Task Service

```typescript
// __tests__/services/aiTaskService.test.ts

import { sanitizeInput } from '@/src/services/aiTaskService';

describe('sanitizeInput', () => {
  it('should remove HTML tags', () => {
    expect(sanitizeInput('<script>alert("xss")</script>')).not.toContain('<');
  });

  it('should truncate to 1000 characters', () => {
    const longString = 'a'.repeat(2000);
    expect(sanitizeInput(longString).length).toBeLessThanOrEqual(1000);
  });

  it('should remove phone numbers (after PII fix)', () => {
    expect(sanitizeInput('Call me at 912345678')).toContain('[PHONE]');
  });

  it('should remove email addresses (after PII fix)', () => {
    expect(sanitizeInput('Email me at test@example.com')).toContain('[EMAIL]');
  });
});

describe('resolveTemplates', () => {
  it('should resolve valid template IDs', () => {
    const tasks = [{ templateId: 'tpl-1-0', priority: 'medium' }];
    const resolved = resolveTemplates(tasks, false);
    expect(resolved[0].title).toBeDefined();
    expect(resolved[0].subtasks.length).toBeGreaterThan(0);
  });

  it('should return task as-is for unknown template ID', () => {
    const tasks = [{ templateId: 'tpl-unknown', title: 'Original', priority: 'low' }];
    const resolved = resolveTemplates(tasks, false);
    expect(resolved[0].title).toBe('Original');
  });
});
```

### Prioridade 5: Query Persister

```typescript
// __tests__/utils/queryPersister.test.ts

describe('dateReviver', () => {
  it('should revive ISO date strings to Date objects', () => {
    const json = '{"date":"2027-01-15T10:30:00.000Z"}';
    const parsed = JSON.parse(json, dateReviver);
    expect(parsed.date).toBeInstanceOf(Date);
  });

  it('should not revive non-date strings', () => {
    const json = '{"name":"2027-not-a-date"}';
    const parsed = JSON.parse(json, dateReviver);
    expect(typeof parsed.name).toBe('string');
  });

  it('should handle nested objects', () => {
    const json = '{"task":{"dueDate":"2027-01-15T10:30:00.000Z"}}';
    const parsed = JSON.parse(json, dateReviver);
    expect(parsed.task.dueDate).toBeInstanceOf(Date);
  });
});
```

---

## 4. Problemas na Configuração de Testes

### Jest Config Issues

| Problema | Fix |
|---------|-----|
| Jest `^30.2.0` instável | Considerar `^29.7.0` ou verificar estabilidade |
| `setupFiles: []` vazio | Adicionar setup para mocks globais |
| Sem `collectCoverageFrom` | Adicionar pattern de ficheiros |
| Sem `testEnvironment` explícito | Definir `jsdom` ou `node` |
| Coverage threshold 85% não validado | Adicionar ao CI pipeline |

**Fix para jest.config.js**:
```javascript
module.exports = {
  // ... existing config ...

  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/index.ts',
    '!src/data/**', // Templates são dados estáticos
  ],

  coverageReporters: ['text', 'text-summary', 'lcov', 'html'],

  setupFilesAfterSetup: ['<rootDir>/__tests__/setup.ts'],
};
```

### Pre-Commit Issues

**Actual**:
```bash
# .husky/pre-commit
npx lint-staged  # Apenas lint + format
```

**Recomendado**:
```bash
# .husky/pre-commit
npx lint-staged
npx jest --bail --onlyChanged  # Correr testes dos ficheiros alterados
```

### CI Pipeline Issues

| Problema | Fix |
|---------|-----|
| `npm audit` com `continue-on-error: true` | Remover para high/critical |
| Coverage artifact não analisado | Adicionar step de verificação |
| E2E tests não executados | Adicionar job nightly |
| Apenas build web verificado | Adicionar build check iOS/Android |

---

## 5. Mocks Necessários

### Mock Factory para Firestore

```typescript
// __mocks__/firebase/firestore.ts
export const mockDoc = jest.fn();
export const mockGetDoc = jest.fn();
export const mockSetDoc = jest.fn();
export const mockUpdateDoc = jest.fn();
export const mockDeleteDoc = jest.fn();
export const mockCollection = jest.fn();
export const mockQuery = jest.fn();
export const mockGetDocs = jest.fn();
export const mockOnSnapshot = jest.fn();
export const mockWriteBatch = jest.fn(() => ({
  set: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  commit: jest.fn().mockResolvedValue(undefined),
}));

// Helper para criar mock snapshots
export function createMockSnapshot(docs: Array<{ id: string; data: () => any }>) {
  return {
    docs,
    empty: docs.length === 0,
    size: docs.length,
    forEach: (cb: any) => docs.forEach(cb),
  };
}

// Helper para criar mock doc snapshot
export function createMockDocSnapshot(id: string, data: any) {
  return {
    id,
    data: () => data,
    exists: () => data !== null,
    ref: { id },
  };
}
```

### Mock para MMKV

```typescript
// __mocks__/react-native-mmkv.ts
const stores = new Map<string, Map<string, string>>();

export class MMKV {
  private store: Map<string, string>;

  constructor(config?: { id?: string }) {
    const id = config?.id ?? 'default';
    if (!stores.has(id)) stores.set(id, new Map());
    this.store = stores.get(id)!;
  }

  getString(key: string): string | undefined { return this.store.get(key); }
  set(key: string, value: string): void { this.store.set(key, value); }
  delete(key: string): void { this.store.delete(key); }
  contains(key: string): boolean { return this.store.has(key); }
  clearAll(): void { this.store.clear(); }
}

// Reset all stores between tests
export function resetMMKVStores() { stores.clear(); }
```

---

## 6. Estratégia de E2E

### Flows Existentes ✓
- Login, Logout, Register
- Create, Edit, Delete, Complete task
- Quick add
- Category filter
- Theme/Language toggle

### Flows em Falta (Prioridade)

| Flow | Prioridade | Descrição |
|------|-----------|-----------|
| Pairing completo | Alta | Create couple + Share code + Partner joins |
| Offline task creation | Alta | Criar task offline → ir online → verificar sync |
| Subtask management | Média | Adicionar, completar, reordenar subtarefas |
| Recurrence | Média | Criar tarefa recorrente → completar → verificar next |
| Error handling | Média | Input inválido, network failure |
| AI task generation | Baixa | Wizard → Questionário → Seleccionar tarefas |
| Nudge flow | Baixa | Enviar nudge → Verificar rate limiting |
| Stats verification | Baixa | Completar tarefas → Verificar estatísticas |

### Exemplo E2E: Pairing Flow

```yaml
# e2e/flows/pairing/create-and-join.yaml
appId: com.torg.app
---
# User 1: Create couple
- launchApp: { clearState: true }
- tapOn: { id: "auth-email-input" }
- inputText: "user1@test.com"
- tapOn: { id: "auth-password-input" }
- inputText: "Test1234!"
- tapOn: { id: "auth-submit-button" }
- assertVisible: { id: "pairing-screen", timeout: 5000 }
- tapOn: { id: "create-couple-button" }
- assertVisible: { id: "invite-code-display", timeout: 5000 }
- copyTextFrom: { id: "invite-code-display" }
```

---

## 7. Plano de Implementação

### Fase 1: Fixes Urgentes (1 semana)
1. Adicionar `collectCoverageFrom` ao jest.config.js
2. Criar testes para `offlineMutationQueue.ts` (CRÍTICO)
3. Adicionar edge cases ao `recurrence.test.ts`
4. Criar testes para `taskSort.ts`
5. Criar testes para `queryPersister.ts`

### Fase 2: Cobertura de Hooks (1 semana)
1. Testar `useOfflineSync` (CRÍTICO)
2. Testar `useNotifications`
3. Testar `useAITaskGeneration`
4. Testar `useShopping` e `useEvents`

### Fase 3: Cobertura de Components (1 semana)
1. Testar `CompleteTaskModal` (ALTO)
2. Testar `AITaskWizard` (ALTO)
3. Testar `DatePickerField` e `TimePickerField`
4. Testar `TaskTemplatePicker`

### Fase 4: Integração e CI (1 semana)
1. Integrar E2E no CI (nightly)
2. Tornar security audit blocking
3. Adicionar pre-commit test hook
4. Implementar coverage reporting no PR

### Meta de Cobertura

| Fase | Components | Hooks | Services | Utils | Total |
|------|-----------|-------|----------|-------|-------|
| Actual | 41% | 50% | 60% | 67% | 55% |
| Fase 1 | 41% | 50% | 60% | **90%** | 60% |
| Fase 2 | 41% | **83%** | 60% | 90% | 70% |
| Fase 3 | **76%** | 83% | 60% | 90% | 78% |
| Fase 4 | 76% | 83% | **80%** | 90% | **82%** |
