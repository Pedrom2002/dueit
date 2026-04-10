# CONCLUSÕES FINAIS E STACK TECNOLÓGICO RECOMENDADO

## Resumo Executivo

Após pesquisa extensiva de frameworks, backends, UI libraries, concorrência, monetização e deploy, aqui estão as conclusões e a stack recomendada para a app **Torg** - gestor de tarefas para casais.

---

## O GAP NO MERCADO

Existe uma oportunidade clara: **nenhuma app combina gestão de tarefas robusta com uma experiência desenhada para casais**. As apps existentes são:
- Generalistas (Todoist, MS To Do) - potentes mas sem contexto de casal
- Familiares (Cozi, OurHome) - orientadas para famílias com crianças
- De casal (Cupla, Paired) - fracas em gestão de tarefas
- De categoria única (Sweepy) - só limpeza

---

## STACK TECNOLÓGICO FINAL

### Frontend
| Tecnologia | Função | Porquê |
|---|---|---|
| **React Native + Expo SDK 52+** | Framework | Maior ecossistema, Expo simplifica tudo, builds sem Mac |
| **TypeScript** | Linguagem | Type safety, melhor DX, menos bugs |
| **Expo Router v4** | Navegação | File-based routing, deep linking automático |
| **React Native Paper** | UI Components | Material Design 3 completo, dark mode, acessibilidade |
| **Zustand** | Client State | Minimal, rápido, sem boilerplate |
| **TanStack Query** | Server State | Caching, optimistic updates, background sync |
| **React Hook Form + Zod** | Formulários | Performance, validação type-safe |
| **Reanimated v3 + Moti** | Animações | 60fps na UI thread, API declarativa |
| **react-native-draggable-flatlist** | Drag & Drop | Reordenação de tarefas fluida |
| **react-native-mmkv** | Storage Local | 30x mais rápido que AsyncStorage |
| **@expo/vector-icons** | Ícones | 3000+ ícones, zero config |

### Backend
| Tecnologia | Função | Porquê |
|---|---|---|
| **Firebase Firestore** | Base de dados | Real-time sync, offline built-in, $0 para casais |
| **Firebase Auth** | Autenticação | Email, Google, Apple sign-in |
| **Firebase Cloud Messaging** | Push Notifications | Gratuito, ilimitado, standard da indústria |
| **Firebase Cloud Functions** | Server Logic | Pairing do casal, triggers, reminders |

### DevOps & Qualidade
| Tecnologia | Função | Porquê |
|---|---|---|
| **EAS Build + Submit** | CI/CD + Deploy | Builds na cloud, submit automático às stores |
| **EAS Update** | OTA Updates | Corrigir bugs sem store review |
| **Sentry** | Crash Reporting | Best-in-class, free tier generoso |
| **PostHog** | Analytics | Events, funnels, feature flags, free tier |
| **Jest + RNTL** | Unit + Component Tests | Standard da indústria |
| **Maestro** | E2E Tests | YAML-based, mais simples que Detox |

### Monetização
| Tecnologia | Função | Porquê |
|---|---|---|
| **RevenueCat** | Gestão de Subscrições | Abstrai iOS/Android billing, analytics |

---

## PACKAGE.JSON (Dependências Core)

```json
{
  "dependencies": {
    "expo": "~52.0.0",
    "expo-router": "~4.0.0",
    "react-native-paper": "^5.x",
    "react-native-safe-area-context": "^4.x",
    "react-native-screens": "^4.x",
    "react-native-gesture-handler": "^2.x",
    "react-native-reanimated": "^3.x",
    "@react-native-firebase/app": "^20.x",
    "@react-native-firebase/firestore": "^20.x",
    "@react-native-firebase/auth": "^20.x",
    "@react-native-firebase/messaging": "^20.x",
    "zustand": "^5.x",
    "@tanstack/react-query": "^5.x",
    "react-hook-form": "^7.x",
    "@hookform/resolvers": "^3.x",
    "zod": "^3.x",
    "moti": "^0.29.x",
    "react-native-draggable-flatlist": "^4.x",
    "react-native-mmkv": "^3.x",
    "@expo/vector-icons": "^14.x",
    "react-native-purchases": "^8.x",
    "@sentry/react-native": "^6.x"
  }
}
```

---

## ESTRUTURA DE FICHEIROS SUGERIDA

```
app/                          # Expo Router (file-based)
├── _layout.tsx               # Root layout (auth check, providers)
├── (auth)/
│   ├── login.tsx
│   ├── register.tsx
│   └── pair.tsx              # Pairing do casal
├── (tabs)/
│   ├── _layout.tsx           # Tab bar (categorias)
│   ├── index.tsx             # Hoje / Vista geral
│   └── settings.tsx          # Definições
├── category/
│   ├── [id].tsx              # Vista de categoria
│   └── manage.tsx            # Gerir categorias
├── task/
│   ├── [id].tsx              # Detalhe da tarefa
│   └── new.tsx               # Criar tarefa
│
src/
├── components/               # Componentes reutilizáveis
│   ├── TaskCard.tsx
│   ├── TaskList.tsx
│   ├── CategoryTab.tsx
│   └── ...
├── hooks/                    # Custom hooks
│   ├── useTasks.ts
│   ├── useCategories.ts
│   ├── useCouple.ts
│   └── useAuth.ts
├── stores/                   # Zustand stores
│   ├── uiStore.ts
│   └── settingsStore.ts
├── services/                 # Firebase/API services
│   ├── firebase.ts
│   ├── taskService.ts
│   ├── categoryService.ts
│   └── coupleService.ts
├── schemas/                  # Zod schemas
│   ├── taskSchema.ts
│   └── categorySchema.ts
├── types/                    # TypeScript types
│   └── index.ts
├── utils/                    # Utilities
│   └── recurrence.ts
└── constants/
    ├── theme.ts
    └── defaults.ts           # Categorias default
```

---

## MODELO DE DADOS FIRESTORE

```
/users/{userId}
  - displayName, email, coupleId, fcmToken, avatar, timezone

/couples/{coupleId}
  - user1Id, user2Id, inviteCode, status, createdAt

/couples/{coupleId}/categories/{categoryId}
  - name, icon, color, sortOrder, isDefault

/couples/{coupleId}/categories/{categoryId}/subcategories/{subId}
  - name, icon, sortOrder

/couples/{coupleId}/tasks/{taskId}
  - title, description, status, priority
  - dueDate, dueTime, categoryId, subcategoryId
  - createdBy, assignedTo, completedBy, completedAt
  - isRecurring, recurrenceRule
  - sortOrder, createdAt, updatedAt
```

---

## FEATURES DIFERENCIADORES A IMPLEMENTAR

1. **Couple-first:** Pairing é o conceito central, não um add-on
2. **Categorias household:** Tabs pré-definidas (Casa, Crianças, Carro) com subcategorias
3. **Indicador de equilíbrio:** Visualização de tarefas por parceiro/a
4. **Nudges:** Lembrete gentil ao parceiro/a
5. **Resumo semanal:** "Completaram X tarefas juntos!"
6. **Offline-first:** Funciona sem internet (supermercado, metro)
7. **Tarefas recorrentes robustas:** Diário, semanal, mensal, custom

---

## CUSTOS

### Para Lançar: ~$124
- Apple Developer: $99/ano
- Google Play: $25 (único)
- Tudo o resto: Free tiers

### Modelo de Negócio
- **Free:** Tarefas ilimitadas, 3 categorias, sync, reminders básicos
- **Pro:** $3.99/mês ou $29.99/ano (categorias ilimitadas, recorrência, nudges, widgets, stats)
- **Trial:** 7 dias Pro grátis
- **Opcional:** Compra vitalícia $79.99

---

## PRÓXIMOS PASSOS

1. Inicializar projeto Expo com TypeScript
2. Configurar Firebase (Firestore + Auth + FCM)
3. Implementar autenticação e pairing
4. Criar modelo de dados e categorias default
5. Desenvolver ecrãs principais (lista de tarefas, detalhe, criar)
6. Implementar sync em tempo real
7. Adicionar push notifications
8. Implementar tarefas recorrentes
9. Adicionar drag-and-drop para reordenação
10. Integrar RevenueCat para monetização
11. Testes (Jest + RNTL + Maestro)
12. Beta testing (closed test Google Play: 20 testers, 14 dias)
13. Publicar nas stores via EAS Submit

---

## ÍNDICE DOS FICHEIROS DE PESQUISA

| # | Ficheiro | Conteúdo |
|---|---|---|
| 01 | [01-frameworks-cross-platform.md](01-frameworks-cross-platform.md) | React Native vs Flutter vs KMP vs Capacitor |
| 02 | [02-backend-e-sync.md](02-backend-e-sync.md) | Firebase vs Supabase vs Appwrite vs Custom vs AWS vs Convex |
| 03 | [03-ui-navegacao-state-management.md](03-ui-navegacao-state-management.md) | UI libs, Expo Router, Zustand, TanStack Query, animações, drag&drop |
| 04 | [04-concorrencia-e-modelo-dados.md](04-concorrencia-e-modelo-dados.md) | Análise de 10+ apps concorrentes, modelo de dados completo |
| 05 | [05-deploy-monetizacao-testing.md](05-deploy-monetizacao-testing.md) | Stores, EAS, preços, RevenueCat, Sentry, PostHog, Jest, Maestro |
| 06 | [06-CONCLUSOES-E-STACK-FINAL.md](06-CONCLUSOES-E-STACK-FINAL.md) | Este ficheiro - conclusões e stack final |
