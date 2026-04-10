# TORG - Análise Completa e Roadmap de Melhorias

> Documento gerado a 2026-03-06 | Análise profunda de todas as áreas do projeto

---

## Índice

1. [Resumo Executivo](#1-resumo-executivo)
2. [Estado Actual do Projeto](#2-estado-actual-do-projeto)
3. [Análise de Código](#3-análise-de-código)
4. [Melhorias de UI/UX](#4-melhorias-de-uiux)
5. [Melhorias de AI](#5-melhorias-de-ai)
6. [Funcionalidades a Implementar](#6-funcionalidades-a-implementar)
7. [Arquitetura e Performance](#7-arquitetura-e-performance)
8. [Testes e Qualidade](#8-testes-e-qualidade)
9. [Segurança](#9-segurança)
10. [Gamificação](#10-gamificação)
11. [Monetização](#11-monetização)
12. [Roadmap Priorizado](#12-roadmap-priorizado)

---

## 1. Resumo Executivo

### O que é o Torg
App de gestão de tarefas domésticas para casais, construída com React Native (Expo SDK 55) + Firebase. Foco em distribuição justa de tarefas, sincronização em tempo real, e assistência AI.

### Pontuação Actual por Área

| Área | Pontuação | Comentário |
|------|-----------|------------|
| **Arquitetura** | 9/10 | Excelente separação de responsabilidades, patterns modernos |
| **Qualidade de Código** | 8.5/10 | TypeScript strict, Zod validation, bons patterns |
| **UI/UX** | 6/10 | Funcional mas falta polish, micro-interações e animações |
| **AI Integration** | 7/10 | Base sólida com Gemini, mas faltam features chave |
| **Testes** | 5.5/10 | 37 test files, mas gaps em hooks (50%), components (41%), utils (67%) |
| **Segurança** | 7.5/10 | Firestore rules fortes, mas faltam algumas validações |
| **Offline Support** | 7/10 | Boa base com MMKV + TanStack Query, mas falta conflict resolution |
| **Performance** | 7/10 | Bom mas precisa de paginação e otimizações |
| **Gamificação** | 0/10 | Não implementado |
| **Notificações** | 5/10 | Básico, falta categorização e smart timing |

### Diferenciadores Únicos do Torg (vs Concorrência)
1. **Mental vs Physical subtask tracking** - Nenhum concorrente faz isto
2. **Burnout risk scoring** nos templates - Único no mercado
3. **Couple-first design** com pairing por invite code
4. **Template-grounded AI** - Tarefas curadas, não puramente generativas
5. **i18n completo** PT/EN com suporte para mais línguas

### Gap de Mercado Identificado
Nenhuma app combina simultaneamente:
- Gestão de tarefas robusta (nível Todoist)
- Design couple-first (nível Cupla)
- Categorias domésticas (nível OurHome)
- AI inteligente (nível moderno)

**O Torg pode ser a primeira app a preencher este gap.**

---

## 2. Estado Actual do Projeto

### Stack Tecnológica
| Camada | Tecnologia | Versão | Status |
|--------|-----------|--------|--------|
| Framework | React Native + Expo | 0.83 / SDK 55 | Actualizado |
| Linguagem | TypeScript | 5.9.2 | Strict mode |
| Router | Expo Router | v4+ | Typed routes |
| UI Library | React Native Paper | v5.15 | MD3 |
| State (Client) | Zustand | 5.0.11 | 3 stores |
| State (Server) | TanStack Query | 5.90.21 | Com persistence |
| Forms | React Hook Form + Zod | 7.71 / 4.3 | Validação completa |
| Backend | Firebase (Firestore + Auth + FCM) | 12.10 | Web SDK |
| Storage | MMKV | 4.2 | Encriptado |
| Animações | Reanimated | 4.2.1 | v3+ |
| i18n | i18next | 25.8.14 | PT + EN |
| Monitoring | Sentry | 8.3.0 | Crash reporting |

### Estrutura de Ecrãs Actual
```
app/
├── _layout.tsx          (Root layout + AuthGate)
├── +not-found.tsx       (404)
├── (auth)/
│   ├── _layout.tsx      (Auth layout)
│   ├── login.tsx        (Login)
│   ├── register.tsx     (Registo)
│   └── pairing.tsx      (Emparelhamento)
├── (tabs)/
│   ├── _layout.tsx      (Tab navigation)
│   ├── index.tsx        (Hoje/Today)
│   ├── tasks.tsx        (Tarefas)
│   ├── create.tsx       (Criar)
│   ├── stats.tsx        (Estatísticas)
│   ├── account.tsx      (Conta)
│   └── more.tsx         (Mais)
├── task/
│   ├── [id].tsx         (Detalhe tarefa)
│   └── new.tsx          (Nova tarefa)
└── more/
    └── (sub-screens)
```

### Ficheiros de Dados
- `householdTemplates.ts` (515KB) - Templates EN com clusters de tarefas
- `householdTemplatesPt.ts` (227KB) - Templates PT

---

## 3. Análise de Código

### 3.1 Problemas Identificados por Prioridade

#### CRÍTICOS (Corrigir Imediatamente)
| # | Ficheiro | Problema | Impacto |
|---|---------|---------|---------|
| 1 | `coupleService.ts` | Invite codes nunca expiram no serviço (só nas rules) | Segurança |
| 2 | `offlineMutationQueue.ts` | Sem deduplicação - mutações duplicadas executam 2x | Data corruption |
| 3 | `offlineSync.ts` | Para no primeiro erro - mutações ficam pendentes para sempre | Data loss |
| 4 | `taskService.ts` | Sem paginação - carrega TODAS as tarefas do casal | Performance |
| 5 | `_layout.tsx` | Console.log em AuthGate em cada render | Performance/Segurança |

#### ALTOS (Corrigir em breve)
| # | Ficheiro | Problema | Impacto |
|---|---------|---------|---------|
| 6 | `recurrence.ts` | Recorrência mensal não trata edge case (Jan 31 → Feb 28) | Bug |
| 7 | `recurrence.ts` | Sem validação de `daysOfWeek` (0-6) | Bug potencial |
| 8 | `recurrence.ts` | Sem handling de DST (daylight savings) | Bug potencial |
| 9 | `TaskCard.tsx` | `isOverdue` não considera `dueTime` | UX incorreto |
| 10 | `queryPersister.ts` | Sem limites de tamanho - cache cresce sem controlo | Performance |
| 11 | `dateFormat.ts` | `getCurrentLocale()` chamado em cada formatação | Performance |
| 12 | `aiTaskService.ts` | Template catalog reconstruído em cada chamada | Performance/Custo |

#### MÉDIOS (Melhorar)
| # | Ficheiro | Problema | Impacto |
|---|---------|---------|---------|
| 13 | `schemas.ts` | `safeTextRegex` bloqueia `{}` legítimos em texto | UX |
| 14 | `toastStore.ts` | Sem queue - toasts rápidos sobrescrevem-se | UX |
| 15 | `errors.ts` | Erros não mapeados falham silenciosamente | Debug |
| 16 | `logger.ts` | `JSON.stringify(context)` sem limites de profundidade | Performance |
| 17 | `taskSort.ts` | Cria Date objects em cada comparação | Performance |
| 18 | `tasks.tsx` | Drag-to-reorder não persiste atomicamente no Firestore | Conflito |
| 19 | `darkTheme` | Cores hardcoded em vez de referenciar `colors` object | Manutenção |
| 20 | `theme/index.ts` | Font `'System'` pode não funcionar em todos os Android | Compatibilidade |

### 3.2 Code Quality Metrics
- **TypeScript**: `strict: true` - Excelente
- **Linting**: ESLint + Prettier configurados
- **Pre-commit**: lint-staged (mas sem typecheck)
- **CI/CD**: GitHub Actions com lint, typecheck, test, build
- **Security**: CodeQL scanning semanal

### 3.3 Faltam no TypeScript Config
```json
{
  "compilerOptions": {
    "noUnusedLocals": true,        // Detectar vars não usadas
    "noUnusedParameters": true,     // Detectar params não usados
    "noImplicitReturns": true       // Forçar returns explícitos
  }
}
```

---

## 4. Melhorias de UI/UX

### 4.1 Quick Wins (Baixo Esforço, Alto Impacto)

#### A. Substituir tab "Criar" por FAB (Floating Action Button)
```
ANTES: 5 tabs [Hoje] [Tarefas] [Criar] [Stats] [Conta]
DEPOIS: 4 tabs [Hoje] [Tarefas] [Stats] [Conta] + FAB flutuante
```
- O pattern moderno é um FAB central que abre um bottom sheet
- Liberta espaço no tab bar para "Mais" ou funcionalidades futuras
- Referências: Todoist, Google Tasks, MS To Do

#### B. Haptic Feedback
Adicionar `expo-haptics` para:
- Completar tarefa (success): `Haptics.notificationAsync(Success)`
- Swipe gestures: `Haptics.impactAsync(Light)`
- Erros: `Haptics.notificationAsync(Error)`
- Long press: `Haptics.impactAsync(Medium)`

#### C. Animações de Conclusão
Sequência de animação ao completar tarefa:
1. Circle fill (200ms) com Reanimated
2. Checkmark draw (150ms)
3. Strikethrough no título (200ms)
4. Mini-confetti (300ms) com particles
5. Card slide para secção de concluídos (500ms delay)
6. Haptic feedback simultâneo

#### D. Skeleton Loading
Já têm `SkeletonTaskCard` - usar em todas as listas para eliminar flash de conteúdo vazio.

#### E. Pull-to-Refresh Customizado
Animação custom no pull-to-refresh com branding do Torg.

### 4.2 Melhorias de Design System

#### Cores - Estado Actual vs Recomendado
O design system documenta:
- Primary: Coral Warm `#E8725A`
- Partner A: `#E8725A`, Partner B: `#5BA4C9`
- Backgrounds: Off-white `#FEFAF8` (light), Dark blue `#1A1A2E` (dark)

**Recomendações:**
1. Adicionar gradientes subtis nos headers (Coral → Coral Light)
2. Usar glassmorphism leve em bottom sheets (blur + opacity)
3. Implementar MD3 Dynamic Color - gerar palette a partir da cor primária
4. Adicionar uma cor de "celebration" (dourado/amarelo) para achievements

#### Typography
Inter é uma boa escolha. Recomendações:
- Usar `Inter Variable` para melhor controlo de peso
- Adicionar font weight `600` (semibold) para headers de secção
- Garantir Dynamic Type (iOS) e font scaling (Android)

#### Iconografia
Phosphor Icons é excelente. Consistência a manter:
- 1.5px stroke em todos os ícones
- 24x24dp default, 20x20dp para ícones inline
- Usar variante `fill` para estado activo, `regular` para inactivo

### 4.3 Melhorias por Ecrã

#### Ecrã "Hoje" (Home)
- Adicionar **saudação contextual** com hora do dia ("Bom dia, Maria!")
- Mostrar **weather widget** (temperatura + sugestões contextuais)
- **Ring de progresso** diário mostrando % de tarefas concluídas
- Secção **"Quick Actions"** com ícones para ações frequentes
- **Couple streak counter** visível no topo

#### Ecrã "Tarefas"
- Adicionar **search bar** com sugestões recentes
- **Filtros como chips** horizontais scrolláveis (status, prioridade, assignee)
- **Swipe actions** melhorados com ícones e cores contextuais
- **Agrupamento visual** por secção (Atrasadas → Hoje → Amanhã → Futuro)
- **Badge counter** no tab icon para tarefas atrasadas

#### Task Card
- **Left color strip** indicando prioridade
- **Avatar do assignee** com anel de cor (coral/teal)
- **Progress bar** para subtarefas (3/5 concluídas)
- **Category chip** pequeno e colorido
- **Due date** com formatação relativa ("Amanhã", "Em 3 dias")
- **Swipe left**: Editar, Adiar, Eliminar
- **Swipe right**: Completar com animação

#### Create Screen
- **Quick Add mode** (default): Apenas título + enviar
- **Full mode**: Expandir para campos adicionais com animação
- **Template picker** melhorado com preview de cada template
- **AI Wizard** mais visual com progress steps

#### Stats Screen
- **Partner balance chart**: Barras lado a lado (coral vs teal)
- **Category breakdown**: Donut chart com cores por categoria
- **Weekly trend**: Line chart mostrando tarefas concluídas
- **Mental load indicator**: Comparação visual mental vs physical
- **Insights AI**: Texto gerado por AI com sugestões de melhoria

### 4.4 Dark Mode
O design document especifica dark mode blue-based (`#1A1A2E`), não gray. Verificar que todas as cores estão ajustadas:
- Surface elevation com layers de white overlay (MD3 pattern)
- Accent colors ligeiramente mais saturados no dark mode
- Ícones com opacidade ajustada
- Sombras substituídas por borders subtis

### 4.5 Onboarding Flow
Fluxo recomendado para novos utilizadores:
1. **Welcome** - "Torg - Gerir a casa, juntos" (2s auto-advance)
2. **Create Account** - Email + password (mínimo de campos)
3. **Your Name** - Nome e foto (opcional)
4. **Create or Join** - Criar casal ou inserir código
5. **Categories Setup** - Checkboxes para categorias relevantes
6. **AI Questionnaire** (opcional) - "Queres sugestões inteligentes?"
7. **First Task** - Quick-add para experienciar a app
8. **Done!** - Animação de celebração + "Partilha o código com o/a parceiro/a"

### 4.6 Micro-Interações a Adicionar
1. **Task completion confetti** - Particles animados
2. **Streak flame** - Ícone animado quando streak activo
3. **Assignment flip** - Animação ao trocar assignee
4. **Category scroll** - Parallax subtil nos chips
5. **Empty state illustrations** - Animações Lottie contextuais
6. **Loading states** - Shimmer effect em skeleton cards
7. **Error shake** - Vibração no form quando validação falha
8. **Success pulse** - Pulso verde ao completar acção

---

## 5. Melhorias de AI

### 5.1 Estado Actual
- **Modelo**: Firebase AI (Gemini 2.5 Flash)
- **Funcionalidade**: Geração de tarefas via questionário + templates
- **Componentes**: `AIQuestionnaire`, `AITaskWizard`, `AITaskCard`
- **Serviço**: `aiTaskService.ts` com prompts complexos
- **Templates**: 500KB+ de templates curados como catálogo

### 5.2 Melhorias Prioritárias

#### A. Natural Language Quick-Add (Prioridade 1)
Expandir o `QuickAdd` para interpretar linguagem natural:
```
Input: "limpar casa de banho todas as terças às 10h, para a Maria"
Output:
  - title: "Limpar casa de banho"
  - recurrence: weekly, day 2 (Tuesday)
  - dueTime: "10:00"
  - assignedTo: partner (matched by name "Maria")
  - category: auto-detected → "Casa"
```

**Implementação:**
1. Regex local para casos simples (datas, recorrência)
2. AI fallback para casos complexos
3. Usar Claude Haiku (mais barato) ou Gemini Flash para parsing
4. Preview antes de confirmar: "Vou criar: [task preview]"

#### B. Prompt Caching (Prioridade 2)
O `TEMPLATE_CATALOG` (~3000-5000 tokens) é enviado em cada request. Optimizações:
1. **Pre-filtrar templates** por respostas do questionário (remover clusters irrelevantes)
2. **Cache de prompts** via API (Claude suporta prompt caching com 90% desconto)
3. **Cache local** de respostas AI com MMKV (hash das questionnaire answers como chave)

#### C. AI Task Breakdown (Prioridade 3)
Permitir seleccionar qualquer tarefa existente e pedir ao AI para gerar subtarefas:
```
Tarefa: "Limpar a cozinha"
AI gera:
  ☐ Lavar louça (physical)
  ☐ Limpar bancadas (physical)
  ☐ Varrer chão (physical)
  ☐ Verificar validade dos alimentos (mental)
  ☐ Organizar frigorífico (physical)
```

#### D. Smart Scheduling (Prioridade 4)
Quando uma tarefa nova é criada sem data/hora, AI sugere:
- Baseado na carga actual de cada parceiro
- Baseado no histórico de quando esta categoria é feita
- Baseado em disponibilidade (quem está em casa, quem tem menos tarefas nesse dia)

#### E. Workload Rebalancing (Prioridade 5)
Dashboard AI que analisa distribuição e sugere redistribuição:
```
"Esta semana, a Maria tratou de 80% das tarefas de planeamento.
Considere rodar o planeamento de refeições para o João."
```

#### F. Completion Intelligence (Prioridade 6)
Após completar tarefa, AI pode sugerir:
- Follow-up tasks ("Limpaste a cozinha - queres agendar limpeza profunda do frigorífico?")
- Ajuste de frequência ("Fazes isto a cada 5 dias em vez de semanal. Quer ajustar?")

### 5.3 Optimização de Custos AI

| Operação | Modelo Recomendado | Custo Estimado |
|----------|-------------------|---------------|
| NL Quick-Add parsing | Gemini Flash / Claude Haiku | ~$0.0005/call |
| Categorização automática | Gemini Flash / Claude Haiku | ~$0.0005/call |
| Geração de tarefas (wizard) | Gemini Flash / Claude Sonnet | ~$0.002/call |
| Scheduling complexo | Claude Sonnet / Gemini Flash | ~$0.003/call |
| Task breakdown | Gemini Flash | ~$0.001/call |

**Padrão de custo mínimo:**
```
User Input → Local Processing (templates, regex) → AI Fallback
                    |                                    |
                    v                                    v
             Template Match? --YES--> Grátis (instant)
                    |
                   NO
                    v
             AI Generation ($$, ~1-3s latency)
```

### 5.4 Privacidade AI
1. **Nunca enviar** emails, telefones, moradas, dados financeiros ao AI
2. **Usar pseudónimos**: "User A" e "User B" em vez de nomes reais nos prompts
3. **Filtrar notas sensíveis**: passwords, medical, financial nunca vão ao AI
4. **Opt-out disponível**: utilizadores podem desactivar AI completamente
5. **Preview antes de enviar**: mostrar que dados serão enviados ao AI

---

## 6. Funcionalidades a Implementar

### 6.1 Funcionalidades Essenciais (MVP+)

#### A. Sistema de "Obrigado" / Appreciation
- Botão rápido de "Obrigado" em tarefas completadas pelo parceiro
- Animação de coração/estrela quando recebido
- Contagem mensal de "Obrigados" dados/recebidos
- Notificação: "O João agradeceu por teres feito X"

#### B. Couple Streak Counter
- Dias consecutivos com todas as tarefas diárias completadas
- Ícone de fogo animado no ecrã principal
- Milestones: 7, 14, 30, 60, 100 dias
- Celebração especial em cada milestone
- Reset do streak se um dia é falhado (mas com "freeze" disponível)

#### C. Fairness Dashboard
- Gráfico de barras: tarefas de cada parceiro esta semana
- Separação mental vs physical load
- Tendência semanal (melhorou/piorou)
- AI insight: "A distribuição esta semana está 60/40"
- Sem linguagem de culpa - foco em "contribuição"

#### D. Smart Daily Briefing
- Notificação matinal com resumo do dia
- "Bom dia! Hoje tens 3 tarefas. A Maria tem 2. Boa sorte!"
- Inclui weather se relevante ("Dia de chuva - bom para tarefas indoor")

#### E. Snooze / Adiar
- Swipe action para adiar tarefa
- Opções: 1h, 3h, Amanhã, Próxima semana
- Visual indicator de tarefa adiada

### 6.2 Funcionalidades Diferenciadoras

#### F. Photo Proof of Completion
- Tirar foto ao completar tarefa (opcional)
- Feed visual de tarefas completadas com fotos
- "Before & After" para tarefas de limpeza
- Armazenamento via Firebase Storage

#### G. Voice Task Creation
- "Adicionar: comprar leite" via voz
- Integração com `expo-speech` ou API de speech-to-text
- Funciona mesmo com app em background (Siri Shortcuts / Google Assistant)

#### H. Home Screen Widgets
- Widget de "Hoje" com lista de tarefas
- Widget de "Quick Add"
- Widget de "Streak Counter"
- Implementação via `react-native-widget-kit` ou config plugin

#### I. Calendar Integration
- Sync com Google Calendar / Apple Calendar
- Tarefas com data aparecem no calendário nativo
- Eventos do calendário visíveis na app

#### J. Task Comments / Thread
- Comentários em cada tarefa
- "O leite é da marca X" - contexto para quem vai fazer
- Notificação quando parceiro comenta

#### K. Location-Based Reminders
- "Lembra-me de comprar leite quando estiver perto do supermercado"
- Geofencing com `expo-location`
- Lista de locais guardados (Casa, Trabalho, Supermercado)

### 6.3 Funcionalidades de Longo Prazo

#### L. Shared Budget / Expenses
- Tracking de gastos relacionados com tarefas
- "Quanto gastámos em supermercado este mês?"
- Integração com shopping list

#### M. Household Inventory
- Tracking de items de casa (lâmpadas, pilhas, etc.)
- Alertas quando stock baixo
- Ligação automática a shopping list

#### N. Meal Planning
- Planeamento semanal de refeições
- Geração automática de lista de compras
- Templates de refeições favoritas
- AI suggestions baseadas em preferências

#### O. Maintenance Schedule
- Calendário de manutenção (filtros AC, revisão carro, etc.)
- Lembretes baseados em tempo ou quilometragem
- Templates por tipo de equipamento

---

## 7. Arquitetura e Performance

### 7.1 Optimizações de Performance Críticas

#### A. Paginação de Tarefas
**Problema**: `fetchTasks()` carrega TODAS as tarefas do casal.
**Solução**:
```typescript
// Carregar em chunks de 50
const fetchTasks = async (coupleId: string, lastDoc?: DocumentSnapshot) => {
  let q = query(
    collection(db, `couples/${coupleId}/tasks`),
    orderBy('createdAt', 'desc'),
    limit(50)
  );
  if (lastDoc) q = query(q, startAfter(lastDoc));
  return getDocs(q);
};
```

#### B. Cache de Locale
**Problema**: `getCurrentLocale()` chamado em cada formatação de data.
**Solução**: Cachear o locale em variável de módulo.

#### C. Pre-Sort Timestamps
**Problema**: `smartSort` cria Date objects em cada comparação.
**Solução**: Extrair timestamps antes do sort, ordenar por números.

#### D. Template Catalog Caching
**Problema**: `TEMPLATE_CATALOG` string reconstruída em cada chamada AI.
**Solução**: Gerar uma vez no módulo, exportar como constante.

#### E. Image Optimization
- Usar `expo-image` em vez de `Image` do React Native
- Implementar caching de imagens de avatar
- Usar formatos WebP para assets

### 7.2 Melhorias de Offline

#### A. Conflict Resolution
Implementar "last-write-wins" com timestamps:
```typescript
// No update, verificar updatedAt
if (serverDoc.updatedAt > localDoc.updatedAt) {
  // Servidor tem versão mais recente - merge
  mergeChanges(serverDoc, localDoc);
} else {
  // Local é mais recente - enviar
  await updateDoc(ref, localData);
}
```

#### B. Deduplicação de Mutações
Antes de adicionar à queue, verificar se já existe mutação idêntica.

#### C. Exponential Backoff
Em vez de parar no primeiro erro, implementar retry com backoff:
```
1ª tentativa: imediata
2ª tentativa: 1s delay
3ª tentativa: 4s delay
4ª tentativa: 16s delay
Máximo: 5 tentativas
```

#### D. Sync Status Indicator
Mostrar indicador visual:
- Verde: "Sincronizado"
- Amarelo: "A sincronizar..." (com animação)
- Vermelho: "Offline" (com banner)

### 7.3 Firebase Optimizations

#### A. Composite Indexes
Criar indexes para queries frequentes:
```
couples/{coupleId}/tasks:
  - status ASC, dueDate ASC
  - categoryId ASC, status ASC
  - assignedTo ASC, status ASC, dueDate ASC
  - status ASC, priority DESC, dueDate ASC
```

#### B. Denormalização Estratégica
Guardar `assignedToName` no documento de tarefa para evitar lookups extra.

#### C. Considerar React Native Firebase
Para produção, migrar do Firebase JS SDK para `@react-native-firebase`:
- Offline persistence nativa (mais fiável)
- Auth nativo (mais rápido)
- FCM nativo (mais fiável)
- Melhor performance geral

---

## 8. Testes e Qualidade

### 8.1 Estado Actual dos Testes

| Tipo | Ficheiros | Testes | Cobertura |
|------|-----------|--------|-----------|
| Components | 7 | ~69 | Parcial |
| Services | 0 | 0 | Nenhuma |
| Hooks | 0 | 0 | Nenhuma |
| Utils | 0 | 0 | Nenhuma |
| Validation | 0 | 0 | Nenhuma |
| Integration | 0 | 0 | Nenhuma |
| E2E | 10 flows | ~30 | Parcial |

### 8.2 Testes Críticos em Falta

#### Services (Prioridade 1)
- `taskService` - CRUD, timestamps, stripUndefined
- `coupleService` - Create, join, transaction safety
- `categoryService` - CRUD, default seeding
- `nudgeService` - Rate limiting, delivery

#### Hooks (Prioridade 2)
- `useTasks` - Optimistic updates, rollback, recurrence
- `useCategories` - Real-time sync
- `useCouple` - Lifecycle completo
- `useOfflineSync` - Queue processing, error handling

#### Utils (Prioridade 3)
- `recurrence.ts` - Cálculos de datas, edge cases
- `dateFormat.ts` - Formatação, locales
- `taskSort.ts` - Todas as variantes de sort
- `errors.ts` - Mapeamento de erros
- `inviteCode.ts` - Geração, formatação

#### Integration (Prioridade 4)
- Task lifecycle completo (create → assign → complete → recurrence)
- Couple flow (register → create couple → share code → partner joins)
- Offline flow (create offline → go online → sync)

### 8.3 E2E Tests em Falta
- Fluxo de pairing completo (generate code + join)
- Cenários offline
- Error handling (input inválido, network failure)
- Notificações / nudges
- Estatísticas
- Multi-user concorrente

### 8.4 Configurações a Melhorar

| Ferramenta | Actual | Recomendado |
|-----------|--------|-------------|
| Pre-commit | lint-staged apenas | Adicionar typecheck |
| ESLint | warn no-unused-vars | error + no-console, prefer-const |
| TypeScript | strict: true | + noUnusedLocals, noUnusedParameters |
| CI | npm audit non-blocking | Tornar blocking para high severity |
| Dependencies | --legacy-peer-deps | Resolver conflitos de peer deps |
| Security | Nenhum scanner | Adicionar Dependabot |

---

## 9. Segurança

### 9.1 Firestore Rules - Avaliação: FORTE (4.5/5)

**Pontos Fortes:**
- Acesso couple-scoped em todas as colecções
- Validação de campos obrigatórios
- Campos imutáveis protegidos (createdBy, createdAt, coupleId)
- TTL de 7 dias nos invite codes
- Rate limiting implícito nos nudges

**Melhorias Necessárias:**
1. Validar subcollection access mais rigorously
2. Adicionar rate limiting explícito com `request.time`
3. Adicionar audit logging de operações sensíveis
4. Validar data types mais estritamente (números, datas)

### 9.2 Melhorias de Segurança Pendentes

| # | Melhoria | Prioridade |
|---|---------|-----------|
| 1 | Implementar invite code expiration no serviço (não só rules) | Alta |
| 2 | Adicionar rate limiting no join couple (max 5 tentativas) | Alta |
| 3 | Remover console.log em AuthGate para produção | Alta |
| 4 | Sanitizar PII antes de enviar ao AI | Alta |
| 5 | Adicionar biometric lock (expo-local-authentication) | Média |
| 6 | Implementar GDPR compliance (export/delete data) | Média |
| 7 | Adicionar Dependabot para security updates | Média |
| 8 | Resolver --legacy-peer-deps | Média |
| 9 | Adicionar Content Security Policy headers | Baixa |
| 10 | Implementar certificate pinning para produção | Baixa |

---

## 10. Gamificação

### 10.1 Princípio Fundamental
**Cooperativa, não competitiva.** O casal trabalha junto, não um contra o outro. Nunca usar leaderboards, punições, ou linguagem de culpa.

### 10.2 Features de Gamificação Recomendadas

#### Fase 1: Quick Wins
| Feature | Esforço | Impacto |
|---------|---------|---------|
| Animação de conclusão + haptic | Baixo | Alto |
| Couple streak counter | Baixo | Alto |
| "Obrigado" reaction | Baixo | Alto |
| Confetti quando tudo concluído | Baixo | Médio |
| Sound effects subtis | Baixo | Médio |

#### Fase 2: Engagement
| Feature | Esforço | Impacto |
|---------|---------|---------|
| Achievement badges (10 iniciais) | Médio | Alto |
| Weekly goals com progress bar | Médio | Alto |
| Personal stats dashboard | Médio | Médio |
| Daily/Weekly summaries | Médio | Médio |

#### Fase 3: Retention
| Feature | Esforço | Impacto |
|---------|---------|---------|
| XP / Level system do household | Alto | Alto |
| Unlockable themes | Alto | Médio |
| Seasonal challenges | Alto | Médio |
| Date night rewards | Médio | Médio |

### 10.3 Badges Iniciais Sugeridas
1. **Primeiro Passo** - Completar primeira tarefa
2. **Juntos** - Conectar com parceiro
3. **Clean Sweep** - Completar todas as tarefas de um dia
4. **Semana Perfeita** - 7 dias de streak
5. **Equilibristas** - Distribuição 50/50 numa semana
6. **Madrugador** - Completar tarefa antes das 8h
7. **Mestre da Casa** - 50 tarefas na categoria Casa
8. **Chef** - 20 tarefas na categoria Cozinha
9. **Organizador** - Criar 10 tarefas com recorrência
10. **Agradecido** - Enviar 10 "Obrigados" ao parceiro

---

## 11. Monetização

### 11.1 Modelo Actual Planeado
| Tier | Preço | Funcionalidades |
|------|-------|----------------|
| Free | $0 | Tarefas ilimitadas, 3 categorias, sync, reminders básicos, dark mode |
| Pro | $3.99/mês ou $29.99/ano | Categorias ilimitadas, recorrência, nudges, balance indicator, themes, widgets, stats avançados |
| Lifetime | $79.99-99.99 | Tudo Pro, para sempre |

### 11.2 Recomendações de Monetização

#### A. Ajustar o que é Free vs Pro
**Recomendação:** Ser mais generoso no free tier para ganhar utilizadores:
- **Free**: Tarefas ilimitadas, 6 categorias default, sync, recorrência básica (diária/semanal), dark mode, 1 AI generation/mês
- **Pro**: Categorias custom ilimitadas, recorrência avançada, nudges, AI ilimitado, stats avançados, widgets, themes, photo proof, calendar sync

#### B. Trial Period
- 14 dias (não 7) de trial Pro gratis
- Sem pedir cartão de crédito
- Reminder suave 3 dias antes de acabar

#### C. Couple Pricing
- Uma subscrição Pro cobre o casal inteiro
- "Pague uma vez, os dois usam" - forte selling point

#### D. RevenueCat
Já planeado no doc 05. Implementar para:
- Gestão de subscrições cross-platform
- A/B testing de preços
- Analytics de revenue
- Free tier até $2500/mês de revenue

---

## 12. Roadmap Priorizado

### Sprint 1: Foundations & Bug Fixes (2 semanas)
| # | Task | Área | Esforço |
|---|------|------|---------|
| 1 | Fix recurrence edge cases (month-end, DST) | Bug | Médio |
| 2 | Fix isOverdue to consider dueTime | Bug | Baixo |
| 3 | Add task pagination (50 per load) | Performance | Médio |
| 4 | Cache locale in dateFormat | Performance | Baixo |
| 5 | Cache template catalog | Performance | Baixo |
| 6 | Remove console.log in AuthGate | Security | Baixo |
| 7 | Add invite code expiration in service | Security | Baixo |
| 8 | Fix offline queue deduplication | Bug | Médio |
| 9 | Add exponential backoff to offline sync | Reliability | Médio |
| 10 | Add typecheck to pre-commit | Quality | Baixo |

### Sprint 2: UX Polish (2 semanas)
| # | Task | Área | Esforço |
|---|------|------|---------|
| 11 | Add expo-haptics throughout app | UX | Baixo |
| 12 | Task completion animation sequence | UX | Médio |
| 13 | Replace Create tab with FAB | UX | Médio |
| 14 | Add confetti on all-tasks-complete | UX | Baixo |
| 15 | Improve empty states with illustrations | UX | Médio |
| 16 | Add skeleton loading everywhere | UX | Baixo |
| 17 | Improve dark mode colors | UX | Médio |
| 18 | Add contextual greeting on home | UX | Baixo |
| 19 | Add daily progress ring | UX | Médio |
| 20 | Add sync status indicator | UX | Baixo |

### Sprint 3: Social & Gamification (2 semanas)
| # | Task | Área | Esforço |
|---|------|------|---------|
| 21 | "Thank you" reaction system | Social | Médio |
| 22 | Couple streak counter | Gamification | Médio |
| 23 | Achievement badges (10 iniciais) | Gamification | Alto |
| 24 | Weekly summary notification | Social | Médio |
| 25 | Fairness dashboard in Stats | Feature | Alto |
| 26 | Smart daily briefing notification | Feature | Médio |

### Sprint 4: AI Enhancements (2 semanas)
| # | Task | Área | Esforço |
|---|------|------|---------|
| 27 | NL Quick-Add with AI parsing | AI | Alto |
| 28 | Pre-filter template catalog | AI/Perf | Médio |
| 29 | AI task breakdown for existing tasks | AI | Alto |
| 30 | Response caching with MMKV | AI/Perf | Baixo |
| 31 | PII sanitization enhancement | AI/Security | Baixo |
| 32 | Store & learn from task acceptance | AI | Médio |

### Sprint 5: Quality & Testing (2 semanas)
| # | Task | Área | Esforço |
|---|------|------|---------|
| 33 | Service layer tests (taskService, etc.) | Testing | Alto |
| 34 | Hook tests (useTasks, etc.) | Testing | Alto |
| 35 | Utils tests (recurrence, sort, etc.) | Testing | Médio |
| 36 | Expand E2E tests (pairing, offline) | Testing | Alto |
| 37 | Add Dependabot | Security | Baixo |
| 38 | Resolve --legacy-peer-deps | Quality | Médio |
| 39 | Add Firestore composite indexes | Performance | Baixo |

### Sprint 6: Premium Features (2 semanas)
| # | Task | Área | Esforço |
|---|------|------|---------|
| 40 | Photo proof of completion | Feature | Alto |
| 41 | Task comments/threads | Feature | Alto |
| 42 | Snooze/defer actions | Feature | Médio |
| 43 | Notification channels & smart timing | Feature | Médio |
| 44 | Notification action buttons | Feature | Médio |
| 45 | RevenueCat integration | Monetização | Alto |

### Sprint 7: Advanced Features (2 semanas)
| # | Task | Área | Esforço |
|---|------|------|---------|
| 46 | XP / Level system | Gamification | Alto |
| 47 | Calendar integration | Feature | Alto |
| 48 | Home screen widgets | Feature | Alto |
| 49 | Voice task creation | Feature | Alto |
| 50 | Location-based reminders | Feature | Alto |

### Sprint 8: Launch Prep (2 semanas)
| # | Task | Área | Esforço |
|---|------|------|---------|
| 51 | Performance audit & optimization | Performance | Médio |
| 52 | Security audit final | Security | Médio |
| 53 | App Store metadata & screenshots | Launch | Alto |
| 54 | Play Store metadata & screenshots | Launch | Alto |
| 55 | Privacy policy & terms | Legal | Médio |
| 56 | Beta testing (20 testers, 14 dias) | Testing | Alto |
| 57 | Production EAS build | Launch | Médio |
| 58 | Store submission | Launch | Médio |

---

## Apêndice A: Packages a Adicionar

| Package | Propósito | Prioridade |
|---------|----------|-----------|
| `expo-haptics` | Feedback tátil | Sprint 2 |
| `expo-image` | Imagens otimizadas | Sprint 2 |
| `expo-local-authentication` | Biometric lock | Sprint 6 |
| `expo-speech` | Voice input | Sprint 7 |
| `expo-location` | Location reminders | Sprint 7 |
| `lottie-react-native` | Animações complexas | Sprint 2 |
| `react-native-confetti-cannon` | Confetti effect | Sprint 2 |
| `@revenuecatui/react-native` | Paywall UI | Sprint 6 |
| `react-native-widget-kit` | Home widgets | Sprint 7 |

## Apêndice B: Métricas de Sucesso

| Métrica | Target | Como Medir |
|---------|--------|-----------|
| DAU (Daily Active Users) | 1000 em 3 meses | Firebase Analytics |
| Retention D7 | > 40% | PostHog |
| Retention D30 | > 20% | PostHog |
| Tasks created/user/day | > 2 | Firestore |
| Couple pairing rate | > 60% | Firestore |
| Pro conversion | > 5% | RevenueCat |
| App rating | > 4.5★ | App Store / Play Store |
| Crash-free sessions | > 99.5% | Sentry |
| Average session duration | > 3 min | PostHog |
| NPS Score | > 50 | In-app survey |

## Apêndice C: Recursos e Referências de Design

### Apps para Inspiração Visual
- **Todoist** - Limpo, hierarquia de informação, quick-add
- **Linear** - Animações suaves, keyboard-first, design minimalista
- **Cupla** - Tons quentes, couple-first, ilustrações
- **Apple Reminders** - Simplicidade, integração nativa
- **Notion** - Flexibilidade, blocos de conteúdo
- **Honeydue** - Finanças do casal, tom colaborativo

### Design Systems de Referência
- **Material Design 3** (design.google.com) - Já em uso via RN Paper
- **Apple HIG** - Para comportamento nativo iOS
- **Linear Design** (linear.app/design) - Micro-interações de referência

---

---

## 13. Análise Competitiva Detalhada

### Apps Analisadas em Detalhe

| App | Foco | Visual | Tasks | Couple-fit | AI |
|-----|------|--------|-------|-----------|-----|
| **Todoist** | Produtividade | 9/10 | 10/10 | 2/10 | 7/10 |
| **TickTick** | Produtividade | 8/10 | 10/10 | 2/10 | 5/10 |
| **Sweepy** | Limpeza | 7/10 | 6/10 | 4/10 | 3/10 |
| **Tody** | Limpeza | 7/10 | 7/10 | 3/10 | 4/10 |
| **OurHome** | Família | 5/10 | 5/10 | 6/10 | 0/10 |
| **Cupla** | Casais | 8.5/10 | 4/10 | 9/10 | 0/10 |
| **Cozi** | Família | 4/10 | 5/10 | 5/10 | 0/10 |
| **Any.do** | Produtividade | 8/10 | 8/10 | 3/10 | 6/10 |
| **Fair Play** | Mental Load | 5/10 | 3/10 | 7/10 | 0/10 |
| **TORG (alvo)** | Casais + Casa | 8/10 | 9/10 | 9/10 | 8/10 |

### Insights Chave da Concorrência

#### De Todoist
- **NL Quick-Add** é essencial (regex + AI fallback)
- **AI Task Breakdown** é o feature AI mais popular
- **Smart Filters** via linguagem natural
- O Torg já tem AI mais sofisticada (template-grounded)

#### De Sweepy/Tody
- **Room/Category decay bars** criam urgência sem stress
- **Adaptive frequency** - aprender dos padrões de conclusão
- **Effort scoring** - distribuir esforço ao longo da semana
- Implementar: urgencyScore = daysSinceLastDone / frequencyInDays

#### De OurHome
- **Gamificação cooperativa** funciona para famílias
- Evitar: leaderboards, pontos individuais, verificação
- Adaptar: XP do casal (não individual), streaks conjuntos

#### De Cupla
- **Pairing animation** (dois círculos que se conectam) cria emoção
- **Partner color system** consistente em toda a app
- **Warm language** em notificações e UI
- **Time-of-day gradients** no header
- **Milestone timeline** cria vínculo emocional à app

#### De Fair Play
- **Mental vs Physical tracking** é o maior diferenciador do Torg
- Nenhuma outra app faz isto de forma digital
- Oportunidade de marketing: "A primeira app que torna o trabalho invisível, visível"
- Implementar: Mental Load Dashboard prominente no Stats

### Proposta de Valor Única (One-Liner)
> "Torg: a primeira app que combina gestão de tarefas robusta, design couple-first, e tracking de carga mental - tornando o trabalho invisível da casa, visível."

---

## 14. Estratégia de Notificações

### Tipos de Notificação

| Tipo | Canal Android | Prioridade | Conteúdo Exemplo |
|------|-------------|-----------|-----------------|
| Task Reminder | `task-reminders` | HIGH | "Limpar cozinha vence em 30 min" |
| Overdue Alert | `task-reminders` | HIGH | "Tens 3 tarefas atrasadas" |
| Partner Activity | `partner-activity` | DEFAULT | "Maria completou 'Aspirar'" |
| New Assignment | `partner-activity` | DEFAULT | "Maria atribuiu-te 'Compras'" |
| Nudge | `partner-activity` | DEFAULT | "João lembrou-te de 'Lavar roupa'" |
| Thank You | `partner-activity` | LOW | "Maria agradeceu por 'Cozinhar'" |
| Weekly Summary | `weekly-summary` | LOW | "Esta semana: 23 tarefas! Parabéns!" |
| Achievement | `achievements` | DEFAULT | "Nova conquista: Semana Perfeita!" |
| Streak Milestone | `achievements` | DEFAULT | "30 dias de streak! Imparáveis!" |

### Notification Action Buttons

| Categoria | Botões |
|-----------|--------|
| TASK_REMINDER | [Feito ✓] [Adiar 1h] [Ver] |
| WEEKLY_SUMMARY | [Ver Stats] |
| PARTNER_ACTIVITY | [Obrigado!] |

### Smart Timing Rules
1. **Quiet Hours**: 22:00-08:00 por defeito (configurável)
2. **Batching**: Agrupar partner activity em digest a cada 2h
3. **Escalation**: 1ª reminder suave → 2ª com som → 3ª prominente
4. **Frequency cap**: Max 8 notificações/dia (excluindo reminders)
5. **Permission timing**: Pedir permissão após 1ª tarefa criada, não no onboarding

---

## 15. Métricas de Saúde da App

### North Star Metric
**Tarefas completadas por casal por semana** - mede engagement e valor entregue.

### Dashboard de Métricas

| Categoria | Métrica | Target | Ferramenta |
|-----------|--------|--------|-----------|
| **Acquisition** | Downloads/semana | 200+ (M3) | App Store Connect + Play Console |
| **Activation** | Pairing rate (D1) | > 60% | Firebase Analytics |
| **Engagement** | Tasks/couple/week | > 10 | Firestore aggregate |
| **Engagement** | DAU/MAU ratio | > 30% | PostHog |
| **Retention** | D7 retention | > 40% | PostHog |
| **Retention** | D30 retention | > 20% | PostHog |
| **Revenue** | Pro conversion | > 5% | RevenueCat |
| **Revenue** | MRR | $500 (M6) | RevenueCat |
| **Quality** | Crash-free sessions | > 99.5% | Sentry |
| **Quality** | App rating | > 4.5★ | App Store/Play Store |
| **Satisfaction** | NPS | > 50 | In-app survey |

---

---

## 16. Bugs Críticos Descobertos (Segunda Análise)

> Detalhes completos em `docs/15-BUGS-CRITICOS-DESCOBERTOS.md`

### URGENTES (Podem causar problemas em produção)

| # | Bug | Ficheiro | Impacto |
|---|-----|---------|---------|
| U1 | **Firebase Auth usa persistência in-memory** | `firebase.ts` | Utilizadores deslogados ao reiniciar |
| U2 | **Push token usa Firebase ID em vez de Expo ID** | `useNotifications.ts` | Notifications push não funcionam |
| U3 | **Notification IDs perdidos ao reiniciar** | `notificationScheduler.ts` | Notifications duplicados/orphaned |

### ALTOS (Qualidade de código e manutenção)

| # | Bug | Ficheiro | Impacto |
|---|-----|---------|---------|
| A1 | AuthGate usa useEffect + router.replace | `_layout.tsx` | Race conditions, flickers |
| A2 | useAuth faz 3 reads sequenciais | `useAuth.ts` | Lentidão no login |
| A3 | MMKV sem fallback para Expo Go | Vários | Crash no Expo Go |
| A4 | Task detail screen tem 51KB | `task/[id].tsx` | Lag em dispositivos antigos |
| A5 | Create screen tem 940 linhas | `create.tsx` | Difícil de manter |
| A6 | Today screen tem 735 linhas | `index.tsx` | Difícil de manter |
| A7 | Jest 30.2.0 (versão instável) | `package.json` | Testes imprevisíveis |

### Sprint 0 Proposto (Antes de Tudo)

Corrigir os 3 bugs URGENTES + AuthGate antes de qualquer feature nova:
1. Fix Firebase Auth persistence (~15 min)
2. Fix Push token project ID (~5 min)
3. Persistir notification IDs em MMKV (~20 min)
4. AuthGate declarativo com `<Redirect>` (~15 min)
5. Paralelizar reads no useAuth (~10 min)

**Total Sprint 0: ~1 hora**

---

## 17. Documentação Complementar

| Doc | Conteúdo |
|-----|---------|
| `11-GUIA-CORRECAO-BUGS.md` | 13 bug fixes com código completo |
| `12-GUIA-UI-UX-IMPLEMENTACAO.md` | Haptics, floating tab, TaskCard melhorado, ProgressRing |
| `13-GUIA-AI-IMPLEMENTACAO.md` | NL Quick-Add, template filtering, AI breakdown, caching |
| `14-GUIA-GAMIFICACAO-SOCIAL.md` | Streaks, reactions, confetti, badges, notification channels |
| `15-BUGS-CRITICOS-DESCOBERTOS.md` | Bugs urgentes de auth, notifications, componentes enormes |
| `16-GUIA-TESTING-QUALIDADE.md` | Estratégia de testes, gaps, código de teste, CI fixes |
| `17-GUIA-EXPO-RN-BOAS-PRATICAS.md` | Expo Router v4, Reanimated 4, Firebase, EAS, dev builds |

---

## 18. Roadmap Actualizado (com Sprint 0)

### Sprint 0: Critical Fixes (2-3 dias)
| # | Task | Área | Esforço |
|---|------|------|---------|
| 0.1 | Fix Firebase Auth persistence (MMKV) | **URGENTE** | 15 min |
| 0.2 | Fix Push token project ID | **URGENTE** | 5 min |
| 0.3 | Persistir notification IDs em MMKV | **URGENTE** | 20 min |
| 0.4 | AuthGate declarativo com Redirect | **ALTO** | 15 min |
| 0.5 | Paralelizar useAuth reads | **ALTO** | 10 min |
| 0.6 | Remove console.log em AuthGate | Bug | 1 min |
| 0.7 | Fix safeTextRegex | Bug | 1 min |
| 0.8 | Cache locale em dateFormat | Perf | 5 min |
| 0.9 | Cache template catalog | Perf | 5 min |
| 0.10 | Adicionar query cache buster | Perf | 5 min |

Depois do Sprint 0, continuar com Sprint 1-8 conforme secção 12.

---

*Este documento deve ser revisitado mensalmente e actualizado conforme o progresso do desenvolvimento.*
