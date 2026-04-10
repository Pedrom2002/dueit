# Guia de Boas Práticas - Expo SDK 55 & React Native 0.83

> Recomendações específicas para o Torg baseadas na stack actual

---

## 1. New Architecture (Fabric + TurboModules)

O Expo SDK 55 com RN 0.83 usa New Architecture por defeito. Todos os packages do Torg já suportam:

| Package | New Arch | Status |
|---------|----------|--------|
| `react-native-reanimated` 4.x | ✓ | OK |
| `react-native-gesture-handler` 2.x | ✓ | OK |
| `react-native-screens` 4.x | ✓ | OK |
| `react-native-mmkv` 4.x | ✓ | OK |
| `@gorhom/bottom-sheet` 5.x | ✓ | OK |
| Firebase Web SDK | ✓ | JS puro |

**Acção**: Verificar que `"newArchEnabled": false` NÃO existe em nenhum ficheiro. Correr `npx expo-doctor` para verificar compatibilidade.

---

## 2. Expo Router v4 - Patterns Recomendados

### 2.1 AuthGate Declarativo (em vez de useEffect)

**Actual** (race conditions possíveis):
```typescript
useEffect(() => {
  if (!isAuthenticated && !inAuthGroup) {
    router.replace('/(auth)/login');
  }
}, [isAuthenticated]);
```

**Recomendado**:
```typescript
import { Redirect } from 'expo-router';

if (!isAuthenticated && !inAuthGroup) {
  return <Redirect href="/(auth)/login" />;
}
```

### 2.2 Typed Routes

Já activado via `typedRoutes: true`. Usar sempre string literals:
```typescript
router.push('/task/abc123');         // ✓ typed
router.push(`/task/${taskId}`);      // ✓ typed via template literal
router.push('/task/' + taskId);      // ✗ not typed
```

### 2.3 Shared Screen Options

Consolidar opções repetidas:
```typescript
const sharedScreenOptions = {
  headerShown: true,
  title: '',
  headerTintColor: theme.colors.primary,
  headerStyle: { backgroundColor: theme.colors.background },
} as const;
```

### 2.4 Group Layout para More/

Criar `app/more/_layout.tsx` para centralizar opções:
```typescript
// app/more/_layout.tsx
import { Stack } from 'expo-router';

export default function MoreLayout() {
  return (
    <Stack screenOptions={{
      headerShown: true,
      headerTintColor: theme.colors.primary,
      headerStyle: { backgroundColor: theme.colors.background },
    }}>
      <Stack.Screen name="calendar" options={{ title: t('more.calendar') }} />
      <Stack.Screen name="shopping" options={{ title: t('more.shopping') }} />
      <Stack.Screen name="notes" options={{ title: t('more.notes') }} />
    </Stack>
  );
}
```

---

## 3. Firebase Web SDK - Optimizações

### 3.1 Auth Persistence com MMKV (CRÍTICO)

`getAuth()` pode usar persistência in-memory no RN, causando logout ao reiniciar.

```typescript
// src/services/firebase.ts
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { MMKV } from 'react-native-mmkv';

const authStorage = new MMKV({ id: 'firebase-auth' });

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence({
    getItem: (key) => authStorage.getString(key) ?? null,
    setItem: (key, value) => authStorage.set(key, value),
    removeItem: (key) => authStorage.delete(key),
  }),
});
```

### 3.2 Firestore Listener com Limite

Adicionar `limit()` ao subscription de tarefas:
```typescript
const q = query(
  tasksRef(coupleId),
  where('status', '!=', 'archived'),
  orderBy('createdAt', 'desc'),
  limit(200) // Safety net
);
```

### 3.3 Batch Size Limit

O Firestore limita batches a 500 operações. O `batchUpdateSortOrder` deve validar:
```typescript
if (updates.length > 500) {
  throw new Error('Batch too large');
}
```

### 3.4 Considerar @react-native-firebase para Produção

O Firebase Web SDK é ~5-10x mais lento que o nativo para auth e ~3-5x para Firestore. Para produção, considerar migrar para `@react-native-firebase/app`:

**Benefícios**:
- Offline persistence nativa (Firestore)
- Auth nativo (mais rápido, biometric support)
- FCM nativo (mais fiável)
- Menor bundle size

**Trade-off**: Requer development build (não funciona em Expo Go).

---

## 4. TanStack Query 5 - Optimizações

### 4.1 Cache Buster por Versão

Quando o modelo de dados muda, o cache persistido pode ser incompatível:
```typescript
// src/providers/QueryProvider.tsx
import { version } from '../../package.json';

persistOptions={{
  persister: mmkvPersister,
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 dias
  buster: version, // Invalidar cache em updates
  dehydrateOptions: {
    shouldDehydrateQuery: (query) => {
      const key = query.queryKey[0] as string;
      return ['tasks', 'categories', 'events'].includes(key);
    },
  },
}}
```

### 4.2 Query Key Factory

Organizar query keys para invalidação precisa:
```typescript
// src/utils/queryKeys.ts
export const queryKeys = {
  tasks: {
    all: (coupleId: string) => ['tasks', coupleId] as const,
    detail: (coupleId: string, taskId: string) => ['tasks', coupleId, taskId] as const,
    today: (coupleId: string) => ['tasks', coupleId, 'today'] as const,
  },
  categories: {
    all: (coupleId: string) => ['categories', coupleId] as const,
  },
  events: {
    all: (coupleId: string) => ['events', coupleId] as const,
  },
  shopping: {
    all: (coupleId: string) => ['shopping', coupleId] as const,
  },
  notes: {
    all: (coupleId: string) => ['notes', coupleId] as const,
  },
} as const;
```

### 4.3 MutationCache para Error Tracking

```typescript
import { MutationCache, QueryClient } from '@tanstack/react-query';

const queryClient = new QueryClient({
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) => {
      logger.error('Mutation failed', error, {
        key: String(mutation.options.mutationKey),
      });
    },
  }),
});
```

---

## 5. Reanimated 4 - Patterns Modernos

### 5.1 CSS Transitions (Novo em v4)

```typescript
import Animated, { CSSTransition } from 'react-native-reanimated';

<Animated.View
  style={[
    styles.taskCard,
    CSSTransition({
      properties: ['opacity', 'transform'],
      duration: '300ms',
      easing: 'ease-out',
    }),
    isCompleted && { opacity: 0.6, transform: [{ scale: 0.98 }] },
  ]}
>
```

### 5.2 Shared Element Transitions

Navegação de task list → task detail com transição suave:
```typescript
// Na lista de tarefas
<Animated.View sharedTransitionTag={`task-${task.id}`}>
  <TaskCard task={task} />
</Animated.View>

// Em task/[id].tsx
<Animated.View sharedTransitionTag={`task-${task.id}`}>
  <TaskDetailHeader task={task} />
</Animated.View>
```

### 5.3 Layout Animations para Listas

```typescript
import Animated, { FadeIn, FadeOut, Layout } from 'react-native-reanimated';

<Animated.View
  entering={FadeIn.duration(200)}
  exiting={FadeOut.duration(150)}
  layout={Layout.springify().damping(15)}
>
  <TaskCard task={task} />
</Animated.View>
```

### 5.4 Performance Tips

- Definir shared values no top-level do componente, nunca dentro de callbacks
- Usar `useAnimatedStyle` em vez de estilos inline animados
- Evitar `runOnJS` em callbacks de animação quando possível - usar worklets
- Para gestures, usar API declarativa: `Gesture.Pan()`, `Gesture.Tap()`

```typescript
// ✓ Correcto (New Architecture)
const tapGesture = Gesture.Tap()
  .onBegin(() => { scale.value = withSpring(0.95); })
  .onFinalize(() => { scale.value = withSpring(1); });

<GestureDetector gesture={tapGesture}>
  <Animated.View style={animatedStyle}>
    {children}
  </Animated.View>
</GestureDetector>

// ✗ Evitar (API antiga)
<TapGestureHandler onHandlerStateChange={...}>
  <Animated.View>
    {children}
  </Animated.View>
</TapGestureHandler>
```

---

## 6. React Native Paper v5 - Extensão de Tema

### 6.1 Cores Custom Type-Safe

```typescript
// src/theme/index.ts
declare global {
  namespace ReactNativePaper {
    interface ThemeColors {
      partnerA: string;
      partnerB: string;
      unassigned: string;
      priorityUrgent: string;
      priorityHigh: string;
      priorityMedium: string;
      priorityLow: string;
      success: string;
      warning: string;
    }
  }
}

// Depois: useTheme().colors.partnerA → type-safe
```

### 6.2 Dynamic Color com Material Color Utilities

```bash
npm install @material/material-color-utilities
```

```typescript
import { argbFromHex, themeFromSourceColor } from '@material/material-color-utilities';

// Gerar palette completa a partir do coral #E8725A
const mdTheme = themeFromSourceColor(argbFromHex('#E8725A'));
// mdTheme.schemes.light / mdTheme.schemes.dark → palette completa
```

---

## 7. Notifications - Boas Práticas

### 7.1 Push Token com Expo Project ID

```typescript
// ✗ ERRADO - usa Firebase project ID
const token = await Notifications.getExpoPushTokenAsync({
  projectId: Constants.expoConfig?.extra?.firebaseProjectId,
});

// ✓ CORRECTO - usa Expo project ID
const token = await Notifications.getExpoPushTokenAsync({
  projectId: Constants.expoConfig?.extra?.eas?.projectId,
});
```

### 7.2 Notification Channels (Android)

Criar canais específicos em vez de um canal "default":
```typescript
if (Platform.OS === 'android') {
  await Notifications.setNotificationChannelAsync('task-reminders', {
    name: 'Lembretes de Tarefas',
    importance: AndroidImportance.HIGH,
    vibrationPattern: [0, 250, 250, 250],
    sound: 'default',
  });
  await Notifications.setNotificationChannelAsync('partner-activity', {
    name: 'Actividade do Parceiro',
    importance: AndroidImportance.DEFAULT,
  });
  await Notifications.setNotificationChannelAsync('general', {
    name: 'Geral',
    importance: AndroidImportance.LOW,
  });
}
```

### 7.3 Timing de Permissão

NÃO pedir permissão no primeiro launch. Pedir quando o utilizador cria a primeira tarefa com reminder:
```typescript
async function ensureNotificationPermissions(): Promise<boolean> {
  const { status } = await Notifications.getPermissionsAsync();
  if (status === 'granted') return true;
  if (status === 'denied') return false; // Não re-pedir
  const { status: newStatus } = await Notifications.requestPermissionsAsync();
  return newStatus === 'granted';
}
```

### 7.4 Persistir Notification IDs com MMKV

Ver doc 15 para o fix completo. O mapa in-memory actual perde referências ao reiniciar.

---

## 8. EAS Build & Update

### 8.1 Configuração Recomendada de eas.json

```json
{
  "cli": { "version": ">= 15.0.0" },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "env": { "USE_FIREBASE_EMULATOR": "true" }
    },
    "preview": {
      "distribution": "internal",
      "channel": "preview"
    },
    "production": {
      "channel": "production",
      "autoIncrement": true
    }
  },
  "submit": {
    "production": {
      "ios": { "appleId": "...", "ascAppId": "..." },
      "android": { "serviceAccountKeyPath": "./google-services-key.json" }
    }
  }
}
```

### 8.2 OTA Updates com expo-updates

```bash
npx expo install expo-updates
```

```typescript
// app.config.ts
plugins: [
  'expo-router',
  'expo-notifications',
  'expo-updates',
],
updates: {
  url: 'https://u.expo.dev/YOUR_PROJECT_ID',
},
runtimeVersion: {
  policy: 'appVersion',
},
```

### 8.3 Workflow de Channels

- `production` → utilizadores finais, updates estáveis
- `preview` → testing interno antes de ir para produção
- Hotfixes: `eas update --channel production --message "Fix task sorting"`

### 8.4 CI/CD para EAS Update

```yaml
# .github/workflows/eas-update.yml
on:
  push:
    branches: [main]
jobs:
  update:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - uses: expo/expo-github-action@v8
        with:
          eas-version: latest
          token: ${{ secrets.EXPO_TOKEN }}
      - run: eas update --channel production --auto
```

---

## 9. Development Build vs Expo Go

### O Torg Precisa de Development Build

O Torg depende de packages que **não funcionam** no Expo Go:

| Package | Expo Go | Dev Build |
|---------|---------|-----------|
| `react-native-mmkv` | ✗ | ✓ |
| `@sentry/react-native` | ✗ | ✓ |
| Firebase Native SDK (futuro) | ✗ | ✓ |

**Como criar development build**:
```bash
# Uma vez (cria o binário):
eas build --profile development --platform ios
eas build --profile development --platform android

# Depois, desenvolvimento normal:
npx expo start --dev-client
```

Development builds têm a mesma experiência que Expo Go (hot reload, dev menu) mas suportam todos os módulos nativos.

### Fallback para Expo Go (Demos)

Se quiser manter Expo Go para demos rápidas, adicionar fallback:
```typescript
// src/utils/storage.ts
let _mmkv: any = null;
try {
  const { MMKV } = require('react-native-mmkv');
  _mmkv = new MMKV({ id: 'torg-store' });
} catch {
  // Fallback in-memory para Expo Go
}
```

---

## 10. Checklist de Acções

- [ ] Verificar que `newArchEnabled: false` não existe em nenhum ficheiro
- [ ] Correr `npx expo-doctor` para verificar compatibilidade
- [ ] Fix: Auth persistence com MMKV (URGENTE)
- [ ] Fix: Push token project ID (URGENTE)
- [ ] Fix: Notification IDs in-memory → MMKV (URGENTE)
- [ ] Criar `app/more/_layout.tsx`
- [ ] Usar `<Redirect>` em vez de `useEffect + router.replace()` no AuthGate
- [ ] Adicionar `buster` à persistência do query cache
- [ ] Configurar EAS Update com `expo-updates`
- [ ] Criar development build para desenvolvimento diário
- [ ] Adicionar notification channels para Android
- [ ] Adiar pedido de permissão de notifications para primeiro reminder
