# Bugs Críticos Descobertos na Análise Profunda

> Problemas urgentes encontrados na segunda ronda de análise (2026-03-06)

---

## CRÍTICO 1: Firebase Auth Persistence Pode Estar Perdida

**Ficheiro**: `src/services/firebase.ts`
**Problema**: O uso de `getAuth(app)` pode usar persistência em memória no React Native, o que significa que os utilizadores podem ser deslogados ao reiniciar a app.

**Verificação**: Testar se após fechar e reabrir a app, o utilizador permanece autenticado.

**Fix**:
```typescript
// src/services/firebase.ts - substituir getAuth
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { MMKV } from 'react-native-mmkv';

const authStorage = new MMKV({ id: 'firebase-auth' });

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence({
    getItem: (key: string) => authStorage.getString(key) ?? null,
    setItem: (key: string, value: string) => authStorage.set(key, value),
    removeItem: (key: string) => authStorage.delete(key),
  }),
});
```

**Impacto**: Utilizadores potencialmente deslogados a cada reinício da app. **Prioridade máxima.**

---

## CRÍTICO 2: Push Token Usa Firebase Project ID em Vez de Expo Project ID

**Ficheiro**: `src/hooks/useNotifications.ts`
**Problema**: `getExpoPushTokenAsync` recebe o Firebase project ID em vez do Expo project ID. As notificações push podem não funcionar.

**Fix**:
```typescript
// ERRADO:
const tokenData = await Notifications.getExpoPushTokenAsync({
  projectId: Constants.expoConfig?.extra?.firebaseProjectId,
});

// CORRETO:
const tokenData = await Notifications.getExpoPushTokenAsync({
  projectId: Constants.expoConfig?.extra?.eas?.projectId,
});
```

**Verificar**: Em `app.config.ts`, garantir que `extra.eas.projectId` está definido.

---

## CRÍTICO 3: Notification IDs Perdidos ao Reiniciar App

**Ficheiro**: `src/services/notificationScheduler.ts`
**Problema**: O mapa `scheduledNotifications` é in-memory (`new Map()`). Quando a app reinicia, todas as referências aos notifications agendados são perdidas. Resultado: notifications duplicados, impossibilidade de cancelar notifications antigos.

**Fix**:
```typescript
// src/services/notificationScheduler.ts
import { MMKV } from 'react-native-mmkv';

const store = new MMKV({ id: 'notification-ids' });

function getScheduledId(taskId: string): string | undefined {
  return store.getString(`notif:${taskId}`) || undefined;
}

function setScheduledId(taskId: string, notifId: string): void {
  store.set(`notif:${taskId}`, notifId);
}

function removeScheduledId(taskId: string): void {
  store.delete(`notif:${taskId}`);
}

// Substituir scheduledNotifications.get/set/delete por estas funções
```

---

## CRÍTICO 4: useAuth Faz 3 Reads Sequenciais ao Firebase

**Ficheiro**: `src/hooks/useAuth.ts`
**Problema**: Ao detectar um utilizador autenticado, faz 3 reads separados: user doc → couple doc → partner doc. Isto é lento e não atómico.

**Fix**:
```typescript
// Carregar couple + partner em paralelo após ter o user doc
const [coupleData, partnerData] = await Promise.all([
  user.coupleId ? loadCouple(user.coupleId) : null,
  user.coupleId ? loadPartner(user.coupleId, user.id) : null,
]);
```

---

## CRÍTICO 5: useTasks Mistura Lógica de Notifications com CRUD

**Ficheiro**: `src/hooks/useTasks.ts:73-78`
**Problema**: A lógica de scheduling de reminders está dentro do mutation de createTask. Se o scheduling falha, o catch block usa `console.error` em vez de `logger`, e o erro é engolido silenciosamente.

**Fix**:
```typescript
// Separar scheduling de reminders para um efeito dedicado
// E substituir console.error por logger.error
```

---

## ALTO 1: MMKV Não Funciona no Expo Go

**Ficheiro**: Vários (queryPersister, uiStore, offlineMutationQueue)
**Problema**: `react-native-mmkv` requer código nativo e não funciona no Expo Go. A app pode crashar ao iniciar no Expo Go.

**Fix**: Adicionar fallback:
```typescript
// src/utils/storage.ts
let mmkvAvailable = true;
let _mmkv: any = null;

try {
  const { MMKV } = require('react-native-mmkv');
  _mmkv = new MMKV({ id: 'torg-store' });
} catch {
  mmkvAvailable = false;
}

// Fallback in-memory para Expo Go
const memoryStore = new Map<string, string>();
export const storage = mmkvAvailable
  ? _mmkv
  : {
      getString: (key: string) => memoryStore.get(key) ?? null,
      set: (key: string, value: string) => memoryStore.set(key, value),
      delete: (key: string) => memoryStore.delete(key),
      contains: (key: string) => memoryStore.has(key),
    };
```

**Nota**: A recomendação é usar development builds em vez de Expo Go para desenvolvimento diário.

---

## ALTO 2: AuthGate Usa useEffect + router.replace (Race Condition)

**Ficheiro**: `app/_layout.tsx`
**Problema**: O AuthGate usa `useEffect` com `router.replace()` para redirecionamentos. Isto pode causar race conditions e flickers visuais (o ecrã errado aparece brevemente).

**Fix**: Usar `<Redirect>` declarativo:
```typescript
import { Redirect } from 'expo-router';

function AuthGate({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading, user } = useAuthStore();
  const segments = useSegments();

  if (isLoading) return <LoadingScreen />;

  const inAuthGroup = segments[0] === '(auth)';

  if (!isAuthenticated && !inAuthGroup) {
    return <Redirect href="/(auth)/login" />;
  }
  if (isAuthenticated && !user?.coupleId && segments[1] !== 'pairing') {
    return <Redirect href="/(auth)/pairing" />;
  }
  if (isAuthenticated && user?.coupleId && inAuthGroup) {
    return <Redirect href="/(tabs)" />;
  }

  return <>{children}</>;
}
```

---

## ALTO 3: Jest 30.2.0 é Versão Instável/Prerelease

**Ficheiro**: `package.json`
**Problema**: Jest `^30.2.0` é uma versão muito recente e potencialmente instável. Pode causar falhas de teste imprevisíveis.

**Fix**: Considerar downgrade para Jest 29.x estável ou verificar que todos os testes passam consistentemente.

---

## ALTO 4: Task Detail Screen (51KB) - Componente Enorme

**Ficheiro**: `app/task/[id].tsx`
**Problema**: O ficheiro tem ~51KB, o que indica um componente muito grande. Pode causar lag em dispositivos mais antigos e é difícil de manter.

**Fix**: Dividir em sub-componentes:
```
app/task/[id].tsx (orchestrator)
├── TaskDetailHeader.tsx
├── TaskDetailForm.tsx
├── TaskSubtaskManager.tsx
├── TaskRecurrenceEditor.tsx
└── TaskCompletionSection.tsx
```

---

## ALTO 5: Create Screen (940 linhas)

**Ficheiro**: `app/(tabs)/create.tsx`
**Problema**: 940 linhas num único componente. Muito difícil de manter e testar.

**Fix**: Dividir em sub-componentes:
```
create.tsx (orchestrator, ~200 linhas)
├── TaskBasicFields.tsx (título, descrição)
├── TaskScheduling.tsx (data, hora, reminder, recorrência)
├── TaskAssignment.tsx (prioridade, assignee)
├── TaskSubtaskEditor.tsx (subtarefas)
└── TaskTemplateModal.tsx (template picker + AI wizard)
```

---

## ALTO 6: Today Screen (735 linhas)

**Ficheiro**: `app/(tabs)/index.tsx`
**Problema**: Lógica complexa misturada com UI. 735 linhas.

**Fix**: Extrair lógica para hooks customizados e dividir em secções:
```
index.tsx (~200 linhas)
├── TodayGreeting.tsx
├── TodayStatsRow.tsx
├── TodayEventsList.tsx
├── TodayOverdueTasks.tsx
├── TodayTasksList.tsx
├── TodayUpcomingPreview.tsx
├── TodayShoppingCard.tsx
└── TodayPinnedNotes.tsx
```

---

## MÉDIO 1: useNotifications Usa console.warn em Vez de logger

**Ficheiro**: `src/hooks/useNotifications.ts`
**Problema**: Erros logados com `console.warn` em vez do `logger` centralizado, perdendo-se em produção.

---

## MÉDIO 2: Hook CRUD Duplicado (4x)

**Ficheiros**: `useCategories.ts`, `useEvents.ts`, `useNotes.ts`, `useShopping.ts`
**Problema**: Padrão CRUD quase idêntico repetido 4 vezes (~600 linhas duplicadas).

**Fix**: Criar hook factory:
```typescript
// src/hooks/useFirestoreCRUD.ts
function useFirestoreCRUD<T>(config: {
  queryKey: string;
  coupleId: string;
  service: CRUDService<T>;
}) {
  // ... shared CRUD logic
}
```

---

## MÉDIO 3: staleTime: Infinity Sem Revalidação

**Ficheiros**: Hooks com TanStack Query
**Problema**: `staleTime: Infinity` desabilita background refetching. Se o `onSnapshot` falhar silenciosamente, os dados ficam stale para sempre.

**Fix**: Usar `staleTime: 5 * 60 * 1000` (5 minutos) como safety net, mantendo `onSnapshot` como mecanismo primário.

---

## MÉDIO 4: Sem `buster` na Persistência do Query Cache

**Ficheiro**: Query Provider
**Problema**: Quando o modelo de dados muda entre versões da app, o cache persistido pode conter dados incompatíveis.

**Fix**:
```typescript
persistOptions={{
  persister: mmkvPersister,
  maxAge: 1000 * 60 * 60 * 24 * 7,
  buster: APP_VERSION, // Invalidar cache em updates
}}
```

---

## MÉDIO 5: Falta app/more/_layout.tsx

**Ficheiro**: Não existe
**Problema**: Opções de ecrã para as sub-páginas de "More" (calendar, shopping, notes) estão definidas individualmente no root layout, criando duplicação.

**Fix**: Criar `app/more/_layout.tsx` com opções partilhadas.

---

## INFORMACIONAL: E2E Tests Não Integrados no CI

**Ficheiro**: `.github/workflows/ci.yml`
**Problema**: Os 10 flows Maestro E2E existem mas não são executados no CI pipeline. Apenas lint, typecheck e unit tests são verificados.

**Recomendação**: Adicionar execução E2E pelo menos como nightly build.

---

## INFORMACIONAL: Security Audit Non-Blocking no CI

**Ficheiro**: `.github/workflows/ci.yml`
**Problema**: `npm audit --audit-level=high` tem `continue-on-error: true`, ou seja, vulnerabilidades de alta severidade não bloqueiam o merge.

**Recomendação**: Tornar blocking para `high` e `critical`.

---

## Resumo de Prioridades

| Prioridade | Bug | Tempo Estimado |
|------------|-----|---------------|
| **URGENTE** | Firebase Auth Persistence | 15 min |
| **URGENTE** | Push Token Project ID errado | 5 min |
| **URGENTE** | Notification IDs in-memory | 20 min |
| **ALTO** | AuthGate race condition | 15 min |
| **ALTO** | useAuth 3 reads sequenciais | 10 min |
| **ALTO** | MMKV fallback para Expo Go | 20 min |
| **ALTO** | Dividir task/[id].tsx (51KB) | 2h |
| **ALTO** | Dividir create.tsx (940 linhas) | 1.5h |
| **ALTO** | Dividir index.tsx (735 linhas) | 1.5h |
| **MÉDIO** | Hook CRUD factory | 1h |
| **MÉDIO** | Corrigir console.warn → logger | 10 min |
| **MÉDIO** | Adicionar query cache buster | 5 min |
| **MÉDIO** | Criar more/_layout.tsx | 15 min |

**Total para fixes urgentes/altos**: ~6 horas
