# Pesquisa: UI, Navegação e State Management

## 1. Bibliotecas de UI

### React Native Paper (RECOMENDADO)
- **Material Design 3** completo (Material You)
- ~13k+ stars no GitHub, mantido pela Callstack
- Dark mode built-in via `Provider`
- Componentes ideais para task manager: Cards, FABs, Lists, Chips, Dialogs, Searchbar, SegmentedButtons
- Suporte Expo first-class
- Acessibilidade excelente
- **Fit para a app:** Perfeito. Material Design é o design language de apps de produtividade (Google Tasks, Todoist)

### Gluestack UI v2
- Sucessor do NativeBase (deprecated)
- Abordagem copy-paste similar ao shadcn/ui
- Baseado em NativeWind (Tailwind CSS para RN)
- Mais flexível em design mas requer mais trabalho
- Comunidade menor, menos battle-tested

### Tamagui
- Universal (web + native) com otimizações compile-time
- Performance excelente (zero runtime overhead)
- Curva de aprendizagem elevada, setup complexo
- Bom se quiseres web + mobile com o mesmo código

### NativeBase - **DEPRECATED. Não usar.**

### React Native Elements - Manutenção lenta, não recomendado para novos projetos em 2025+.

---

## 2. Navegação

### Expo Router (RECOMENDADO)
- **File-based routing** inspirado no Next.js
- Routing automático baseado na estrutura de ficheiros
- Deep linking automático (crucial para abrir tarefas a partir de notificações)
- TypeScript typed routes
- Layouts built-in (`_layout.tsx`)
- Suporte web built-in

**Estrutura sugerida para a app:**
```
app/
  _layout.tsx              (root layout - auth check)
  (auth)/
    login.tsx              (login screen)
    register.tsx           (register screen)
    pair.tsx               (couple pairing screen)
  (tabs)/
    _layout.tsx            (tab bar com categorias)
    index.tsx              (vista geral / hoje)
    casa.tsx               (categoria Casa)
    criancas.tsx           (categoria Crianças)
    carro.tsx              (categoria Carro)
    settings.tsx           (definições)
  task/
    [id].tsx               (detalhe da tarefa - rota dinâmica)
    new.tsx                (criar tarefa)
  category/
    [id].tsx               (detalhe da categoria)
    manage.tsx             (gerir categorias)
```

### React Navigation v7
- O fundamento por trás do Expo Router
- API dinâmica mais flexível
- Necessário se não usares Expo
- Mais configuração manual

---

## 3. State Management

### Opção A (RECOMENDADA): Zustand + TanStack Query

**Zustand** para estado do cliente/UI:
- ~1KB bundle, API minimalista com hooks
- Sem providers, sem boilerplate
- Funciona fora de componentes React
- Middleware: persist (MMKV), devtools, immer
- Excelente TypeScript support

```typescript
// Exemplo: store para UI state
import { create } from 'zustand';

interface UIStore {
  selectedCategory: string | null;
  filterBy: 'all' | 'mine' | 'partner' | 'unassigned';
  setCategory: (id: string | null) => void;
  setFilter: (filter: UIStore['filterBy']) => void;
}

const useUIStore = create<UIStore>((set) => ({
  selectedCategory: null,
  filterBy: 'all',
  setCategory: (id) => set({ selectedCategory: id }),
  setFilter: (filter) => set({ filterBy: filter }),
}));
```

**TanStack Query** para estado do servidor:
- Best-in-class para server data (caching, background refetch, stale-while-revalidate)
- Optimistic updates para UX instantânea
- Offline support via `persistQueryClient`
- Cache invalidation automática

### Opção B: Legend State (se abordagem local-first)
- Observable-based com sync engine built-in
- Suporta Firebase e Supabase nativamente
- Extremamente rápido (fine-grained reactivity)
- Persistência built-in
- Comunidade muito menor

### Não Recomendados:
- **Redux Toolkit:** Demasiado boilerplate para esta app. Over-engineering.
- **Jotai:** Bom mas menos ecossistema que Zustand.

---

## 4. Formulários e Validação

### React Hook Form + Zod (RECOMENDADO)

Standard da indústria. Performance excelente (uncontrolled components = menos re-renders).

```typescript
import { z } from 'zod';

const taskSchema = z.object({
  title: z.string().min(1, 'Título obrigatório').max(200),
  description: z.string().optional(),
  dueDate: z.date().optional(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  categoryId: z.string(),
  subcategoryId: z.string().optional(),
  assignedTo: z.string().optional(), // null = sem atribuição
});

type TaskFormData = z.infer<typeof taskSchema>; // Types auto-gerados
```

---

## 5. Animações

### React Native Reanimated v3 + Moti (RECOMENDADO)

**Reanimated v3:** Animações na UI thread (60/120fps). Worklets, shared values, layout animations. Essencial para gestos de swipe e drag-and-drop.

**Moti:** API declarativa sobre o Reanimated (inspirada em Framer Motion). Perfeita para animações comuns.

```typescript
import { MotiView, AnimatePresence } from 'moti';

// Task aparece/desaparece com animação
<AnimatePresence>
  {tasks.map(task => (
    <MotiView
      key={task.id}
      from={{ opacity: 0, translateY: -20 }}
      animate={{ opacity: 1, translateY: 0 }}
      exit={{ opacity: 0, translateY: -20 }}
    >
      <TaskCard task={task} />
    </MotiView>
  ))}
</AnimatePresence>
```

---

## 6. Ícones e Temas

### Ícones: `@expo/vector-icons` (RECOMENDADO)
- 3000+ ícones incluindo MaterialCommunityIcons, Ionicons, FontAwesome
- Zero configuração com Expo
- Complementar com `phosphor-react-native` para ícones modernos

### Dark Mode: React Native Paper Theme
```typescript
import { MD3DarkTheme, MD3LightTheme, PaperProvider } from 'react-native-paper';
import { useColorScheme } from 'react-native';

const lightTheme = { ...MD3LightTheme, colors: { ...MD3LightTheme.colors, primary: '#6750A4' } };
const darkTheme = { ...MD3DarkTheme, colors: { ...MD3DarkTheme.colors, primary: '#D0BCFF' } };

function App() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;
  return <PaperProvider theme={theme}>...</PaperProvider>;
}
```

---

## 7. Drag and Drop (Reordenar Tarefas)

### react-native-draggable-flatlist (RECOMENDADO)
- ~2k+ stars, construída sobre Reanimated + Gesture Handler
- Drop-in replacement para FlatList
- 60fps drag animations
- Auto-scrolling nas bordas
- Decorators visuais (Scale, Shadow, Opacity)

```typescript
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist';

function TaskList({ tasks, onReorder }) {
  const renderItem = ({ item, drag, isActive }) => (
    <ScaleDecorator>
      <TouchableOpacity onLongPress={drag} disabled={isActive}>
        <TaskCard task={item} />
      </TouchableOpacity>
    </ScaleDecorator>
  );

  return (
    <DraggableFlatList
      data={tasks}
      onDragEnd={({ data }) => onReorder(data)}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
    />
  );
}
```

---

## 8. Armazenamento Local

### react-native-mmkv (RECOMENDADO)
- ~6k+ stars, baseado em MMKV da WeChat
- 30x mais rápido que AsyncStorage
- Encriptação built-in
- Perfeito para Zustand persist middleware
- Usado como cache local complementar ao Firestore
