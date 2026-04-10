# Guia de Correção de Bugs e Melhorias Críticas

> Referência rápida para corrigir os problemas identificados na análise

---

## BUG 1: Recorrência Mensal - Edge Case Month-End

**Ficheiro**: `src/utils/recurrence.ts:38-39`
**Problema**: `setMonth()` pode criar datas inválidas. Jan 31 + 1 mês = Mar 3 (em vez de Feb 28).

**Fix**:
```typescript
case 'monthly': {
  const targetMonth = next.getMonth() + rule.interval;
  const originalDay = next.getDate();

  // Set to day 1 first to avoid overflow
  next.setDate(1);
  next.setMonth(targetMonth);

  // Get last day of target month
  const lastDayOfMonth = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate();

  // Use original day or last day of month, whichever is smaller
  next.setDate(Math.min(originalDay, lastDayOfMonth));
  break;
}
```

---

## BUG 2: isOverdue Não Considera dueTime

**Ficheiro**: `src/components/TaskCard.tsx:60`
**Problema**: `task.dueDate < new Date()` compara apenas a data, não a hora. Uma tarefa "hoje às 18:00" aparece como overdue às 08:00.

**Fix**:
```typescript
function isTaskOverdue(task: Task): boolean {
  if (!task.dueDate || task.status === 'completed') return false;

  const now = new Date();

  // If task has specific time, compare with full datetime
  if (task.dueTime) {
    const [hours, minutes] = task.dueTime.split(':').map(Number);
    const dueDateTime = new Date(task.dueDate);
    dueDateTime.setHours(hours, minutes, 0, 0);
    return dueDateTime < now;
  }

  // If no time, compare just the date (end of day)
  const dueEndOfDay = new Date(task.dueDate);
  dueEndOfDay.setHours(23, 59, 59, 999);
  return dueEndOfDay < now;
}

// Usage in TaskCard:
const isOverdue = isTaskOverdue(task);
```

---

## BUG 3: Offline Queue - Sem Deduplicação

**Ficheiro**: `src/utils/offlineMutationQueue.ts:21-30`
**Problema**: Se o utilizador clica "completar" 2 vezes offline, a mesma mutação é enqueued 2 vezes.

**Fix**:
```typescript
export function enqueueMutation(mutation: Omit<PendingMutation, 'id' | 'timestamp'>): void {
  const queue = getQueue();

  // Deduplicate: check for same type + taskId combination
  const isDuplicate = queue.some(
    (existing) =>
      existing.type === mutation.type &&
      existing.taskId === mutation.taskId &&
      existing.coupleId === mutation.coupleId
  );

  if (isDuplicate) {
    // For updates, replace the existing one with newer payload
    if (mutation.type === 'update') {
      const filtered = queue.filter(
        (m) => !(m.type === 'update' && m.taskId === mutation.taskId)
      );
      const entry: PendingMutation = {
        ...mutation,
        id: `mut-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        timestamp: Date.now(),
      };
      filtered.push(entry);
      storage.set(QUEUE_KEY, JSON.stringify(filtered));
    }
    // For toggle/delete, skip duplicate
    return;
  }

  const entry: PendingMutation = {
    ...mutation,
    id: `mut-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    timestamp: Date.now(),
  };
  queue.push(entry);
  storage.set(QUEUE_KEY, JSON.stringify(queue));
}
```

---

## BUG 4: Offline Sync - Para no Primeiro Erro

**Ficheiro**: `src/hooks/useOfflineSync.ts:51-53`
**Problema**: O `break` na linha 53 faz com que toda a queue pare se uma mutação falha.

**Fix**:
```typescript
async function processQueue() {
  const queue = getQueue();
  if (queue.length === 0) return;

  logger.info('Processing offline mutation queue', { count: queue.length });

  const MAX_RETRIES = 3;
  const failedMutations: string[] = [];

  for (const mutation of queue) {
    let retries = 0;
    let success = false;

    while (retries < MAX_RETRIES && !success) {
      try {
        switch (mutation.type) {
          case 'create':
            await taskService.createTask(mutation.coupleId, mutation.payload as Parameters<typeof taskService.createTask>[1]);
            break;
          case 'update':
            if (mutation.taskId) {
              await taskService.updateTask(mutation.coupleId, mutation.taskId, mutation.payload);
            }
            break;
          case 'delete':
            if (mutation.taskId) {
              await taskService.deleteTask(mutation.coupleId, mutation.taskId);
            }
            break;
          case 'toggle':
            if (mutation.taskId) {
              await taskService.toggleTaskComplete(
                mutation.coupleId,
                mutation.taskId,
                mutation.payload.completedBy ?? '',
                mutation.payload.status ?? 'pending',
              );
            }
            break;
        }
        success = true;
        removeMutation(mutation.id);
      } catch (err) {
        retries++;
        if (retries < MAX_RETRIES) {
          // Exponential backoff: 1s, 4s, 16s
          await new Promise(r => setTimeout(r, Math.pow(4, retries) * 250));
        } else {
          logger.error('Failed to sync offline mutation after retries', err, {
            mutationId: mutation.id,
            type: mutation.type
          });
          failedMutations.push(mutation.id);
          // Continue to next mutation instead of breaking
        }
      }
    }
  }

  if (failedMutations.length > 0) {
    logger.warn('Some mutations failed to sync', { count: failedMutations.length });
    // Optionally notify user
  }
}
```

---

## BUG 5: Task Pagination Missing

**Ficheiro**: `src/services/taskService.ts:65-69`
**Problema**: `fetchTasks()` carrega TODAS as tarefas sem limite.

**Fix**:
```typescript
import { limit, startAfter, type DocumentSnapshot } from 'firebase/firestore';

const PAGE_SIZE = 50;

/** Fetches tasks for a couple with pagination. */
export async function fetchTasks(
  coupleId: string,
  lastDoc?: DocumentSnapshot
): Promise<{ tasks: Task[]; lastDoc: DocumentSnapshot | null; hasMore: boolean }> {
  let q = query(
    tasksRef(coupleId),
    orderBy('createdAt', 'desc'),
    limit(PAGE_SIZE + 1) // Fetch one extra to know if there's more
  );

  if (lastDoc) {
    q = query(q, startAfter(lastDoc));
  }

  const snapshot = await getDocs(q);
  const docs = snapshot.docs;
  const hasMore = docs.length > PAGE_SIZE;

  // Trim to PAGE_SIZE
  const tasks = docs
    .slice(0, PAGE_SIZE)
    .map((d) => docToTask(d.id, d.data()));

  return {
    tasks,
    lastDoc: docs.length > 0 ? docs[Math.min(docs.length - 1, PAGE_SIZE - 1)] : null,
    hasMore
  };
}
```

**Nota**: Isto requer actualizar `useTasks.ts` para usar `useInfiniteQuery` do TanStack Query.

---

## BUG 6: Console.log em AuthGate (Produção)

**Ficheiro**: `app/_layout.tsx:54`
**Problema**: `console.log('[AuthGate]', ...)` mostra dados do user em produção.

**Fix**:
```typescript
// Substituir:
console.log('[AuthGate]', { isAuthenticated, inAuthGroup, inPairing, coupleId: user?.coupleId, segments });

// Por:
if (__DEV__) {
  console.log('[AuthGate]', { isAuthenticated, inAuthGroup, inPairing, coupleId: user?.coupleId, segments });
}
```

Ou melhor, usar o logger centralizado:
```typescript
logger.info('[AuthGate] Route change', { isAuthenticated, inAuthGroup, inPairing, hasCoupleId: !!user?.coupleId });
```

---

## BUG 7: Template Catalog Caching

**Ficheiro**: `src/services/aiTaskService.ts:9-18`
**Problema**: `buildTemplateCatalog()` é chamado no module scope (linha 20), mas `resolveTemplates()` reconstrói o templateMap em cada chamada.

**Fix - resolveTemplates**:
```typescript
// Create template map once at module level
const templateMap = new Map<string, (typeof TASK_TEMPLATE_CLUSTERS)[0]['tasks'][0]>();
for (const cluster of TASK_TEMPLATE_CLUSTERS) {
  for (const t of cluster.tasks) {
    templateMap.set(t.id, t);
  }
}

function resolveTemplates(tasks: AITaskSuggestion[], isPt: boolean): AITaskSuggestion[] {
  return tasks.map((task) => {
    if (!task.templateId) return task;
    const template = templateMap.get(task.templateId);
    if (!template) return task;
    // ... rest unchanged
  });
}
```

---

## BUG 8: Locale Caching em dateFormat

**Ficheiro**: `src/utils/dateFormat.ts`
**Problema**: `getCurrentLocale()` é chamado em cada formatação.

**Fix**:
```typescript
let cachedLocale: string | null = null;

function getCurrentLocale(): string {
  if (cachedLocale) return cachedLocale;
  cachedLocale = i18next.language.startsWith('pt') ? 'pt-PT' : 'en-US';
  return cachedLocale;
}

// Clear cache when language changes
i18next.on('languageChanged', () => {
  cachedLocale = null;
});
```

---

## BUG 9: safeTextRegex Demasiado Restritivo

**Ficheiro**: `src/validation/schemas.ts`
**Problema**: `/^[^<>{}]*$/` bloqueia `{}` legítimos em texto.

**Fix**:
```typescript
// Apenas bloquear tags HTML, não curly braces
const safeTextRegex = /^[^<>]*$/;
```

Ou melhor, usar sanitização em vez de rejeição:
```typescript
function sanitizeText(text: string): string {
  return text.replace(/[<>]/g, '');
}
```

---

## BUG 10: daysOfWeek Validation Missing

**Ficheiro**: `src/utils/recurrence.ts:18`
**Problema**: `daysOfWeek` aceita qualquer número, sem validar range 0-6.

**Fix**:
```typescript
if (rule.daysOfWeek && rule.daysOfWeek.length > 0) {
  // Validate day range
  const validDays = rule.daysOfWeek.filter(d => d >= 0 && d <= 6);
  if (validDays.length === 0) return null;

  const days = validDays;
  // ... rest unchanged
}
```

---

## PERFORMANCE 1: taskSort Pre-Extract Timestamps

**Ficheiro**: `src/utils/taskSort.ts`
**Problema**: Cria Date objects em cada comparação do sort.

**Fix**:
```typescript
export function sortTasks(tasks: Task[], sortBy: SortOption): Task[] {
  if (sortBy === 'smart') {
    // Pre-extract timestamps for sorting
    const taskWithTime = tasks.map(t => ({
      task: t,
      dueTime: t.dueDate?.getTime() ?? Infinity,
    }));

    taskWithTime.sort((a, b) => {
      // Priority first
      const pA = PRIORITY_ORDER[a.task.priority];
      const pB = PRIORITY_ORDER[b.task.priority];
      if (pA !== pB) return pA - pB;

      // Then date
      if (a.dueTime !== b.dueTime) return a.dueTime - b.dueTime;

      return a.task.title.localeCompare(b.task.title);
    });

    return taskWithTime.map(t => t.task);
  }
  // ... rest unchanged
}
```

---

## PERFORMANCE 2: Query Cache Size Limit

**Ficheiro**: `src/utils/queryPersister.ts`
**Problema**: Cache sem limite de tamanho.

**Fix**:
```typescript
const MAX_CACHE_SIZE = 5 * 1024 * 1024; // 5MB limit

export function createMMKVPersister() {
  return {
    persistClient: (client: PersistedClient) => {
      const serialized = JSON.stringify(client);
      if (serialized.length > MAX_CACHE_SIZE) {
        // Evict oldest entries
        logger.warn('Query cache exceeds size limit, clearing');
        storage.delete(CACHE_KEY);
        return;
      }
      storage.set(CACHE_KEY, serialized);
    },
    // ... rest unchanged
  };
}
```

---

## SECURITY 1: PII Sanitization para AI

**Ficheiro**: `src/services/aiTaskService.ts:156-158`
**Problema**: `sanitizeInput()` não filtra PII.

**Fix**:
```typescript
function sanitizeInput(text: string): string {
  return text
    .replace(/[<>]/g, '')  // Remove HTML tags
    .replace(/\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g, '[PHONE]')     // Phone numbers
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '[EMAIL]')  // Emails
    .replace(/\b\d{4}[-\s]?\d{4}[-\s]?\d{4}[-\s]?\d{4}\b/g, '[CARD]')   // Credit cards
    .slice(0, 1000)
    .trim();
}
```

---

## Ordem de Implementação Recomendada

1. **BUG 6** - Console.log em produção (1 min)
2. **BUG 9** - safeTextRegex (1 min)
3. **BUG 8** - Locale caching (5 min)
4. **BUG 7** - Template catalog caching (5 min)
5. **BUG 10** - daysOfWeek validation (5 min)
6. **BUG 2** - isOverdue fix (10 min)
7. **BUG 1** - Recurrence month-end (15 min)
8. **BUG 3** - Queue deduplication (15 min)
9. **BUG 4** - Offline sync retry (20 min)
10. **SECURITY 1** - PII sanitization (5 min)
11. **PERFORMANCE 1** - Sort optimization (15 min)
12. **PERFORMANCE 2** - Cache size limit (10 min)
13. **BUG 5** - Task pagination (45 min - requires hook changes)

**Total estimado**: ~2.5 horas para todos os fixes
