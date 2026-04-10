# UI/UX Design do Torg - Documento de Design

## Visão

**"A potência do Todoist com o calor do Cupla."**

O Torg é um gestor de tarefas couple-first: nasceu para casais, não adaptado depois. O design deve transmitir **parceria, organização e calma** - nunca pressão, competição ou frieza corporativa.

---

## 1. IDENTIDADE VISUAL

### 1.1 Paleta de Cores

**Primária:**
```
Coral Quente    #E8725A  (brand principal - botões, FAB, accents primários)
Coral Escuro    #D4604A  (pressed state, hover)
Coral Claro     #FFF0ED  (backgrounds subtis, badges)
```

**Parceiro A / Parceiro B:**
```
Parceiro A      #E8725A  (coral - o mesmo do brand)
Parceiro B      #5BA4C9  (teal/azul suave - complementar)
Ambos/Sem attr. #8B8B9E  (cinzento neutro)
```

**Fundos:**
```
Background      #FEFAF8  (off-white quente, NUNCA branco puro)
Surface/Cards   #FFFFFF  (branco nos cards para contraste)
Dark BG         #1A1A2E  (dark mode - azul escuro, não cinzento)
Dark Surface    #252540  (dark mode cards)
```

**Semânticas:**
```
Sucesso/Done    #4CAF7A  (verde suave)
Alerta/Overdue  #E85A5A  (vermelho suave)
Warning         #F5A623  (amber)
Info            #5BA4C9  (teal)
```

**Prioridades:**
```
Urgente         #E85A5A  (vermelho)
Alta            #F5A623  (amber/laranja)
Média           #5BA4C9  (azul)
Baixa           #8B8B9E  (cinzento)
Sem prioridade  Sem indicador visual
```

### 1.2 Tipografia

**Font: Inter** (ou system fonts como fallback)
- Geométrica, limpa, excelente legibilidade em mobile
- Suporta português com todos os acentos
- Open source, sem custos de licença

```
Heading 1 (Títulos ecrã)    Inter SemiBold   24sp   Tracking -0.5
Heading 2 (Secções)         Inter SemiBold   18sp   Tracking -0.3
Body (Texto normal)         Inter Regular    16sp   Line-height 1.5
Body Small (Metadata)       Inter Regular    14sp   Line-height 1.4
Caption (Datas, labels)     Inter Medium     12sp   Line-height 1.3  Uppercase
Button                      Inter SemiBold   14sp   Tracking 0.5
```

### 1.3 Iconografia

**Phosphor Icons** (complementar a @expo/vector-icons)
- Estilo: Regular (outline) por default, Fill quando ativo/selecionado
- Stroke: 1.5px
- Tamanho: 24x24dp (toolbar), 20x20dp (inline)
- Consistência: mesmo estilo em TODA a app

### 1.4 Formas e Espaçamento

```
Border Radius (Cards)       16px   (generoso, quente)
Border Radius (Buttons)     12px
Border Radius (Chips/Tags)  20px   (pill shape)
Border Radius (Avatars)     50%    (circular)
Border Radius (Inputs)      12px

Card Padding                16px
Screen Padding              20px horizontal
Spacing entre cards         12px
Spacing entre secções       24px

Sombras (Cards):
  - Light: 0 2px 8px rgba(0,0,0,0.06)
  - Elevated: 0 4px 16px rgba(0,0,0,0.10)
  - Dark mode: sem sombras, usar border 1px rgba(255,255,255,0.08)
```

### 1.5 Dark Mode

Não é inversão simples. É um redesign com personalidade:
```
Background:     #1A1A2E  (azul escuro profundo, não cinzento)
Surface:        #252540  (cards)
Surface 2:      #2D2D50  (elevated)
Text Primary:   #F0EDE8  (off-white quente, não branco puro)
Text Secondary: #9E9EB0
Dividers:       rgba(255,255,255,0.08)
Coral accent:   #F0866E  (ligeiramente mais claro para contraste)
Teal accent:    #6BB8D6  (ligeiramente mais claro)
```

---

## 2. NAVEGAÇÃO E ARQUITECTURA

### 2.1 Estrutura Principal

```
┌─────────────────────────────┐
│  Header: "Torg" + Avatars   │  ← Logo + avatares do casal no topo
├─────────────────────────────┤
│  Category Tabs (scrollable) │  ← Tabs horizontais: Tudo | Casa | Crianças | Carro | +
├─────────────────────────────┤
│                             │
│                             │
│     Task List Content       │  ← Lista de tarefas da categoria selecionada
│                             │
│                             │
│                             │
├─────────────────────────────┤
│  [+] FAB (Floating Action)  │  ← Botão coral flutuante para criar tarefa
├─────────────────────────────┤
│  🏠  📋  ➕  📊  ⚙️       │  ← Bottom tab bar
│  Hoje  Tarefas  Add  Stats  Conta│
└─────────────────────────────┘
```

### 2.2 Bottom Tab Bar (5 tabs)

| Tab | Ícone | Nome | Função |
|-----|-------|------|--------|
| 1 | Sun/Calendar | **Hoje** | Tarefas de hoje + overdue (inspirado no My Day) |
| 2 | CheckSquare | **Tarefas** | Todas as tarefas por categoria (tabs horizontais) |
| 3 | PlusCircle | **Criar** | Quick-add (abre bottom sheet) - tab central destacada |
| 4 | ChartBar | **Nós** | Estatísticas do casal, equilíbrio, resumo semanal |
| 5 | User | **Conta** | Perfil, settings, pairing, subscrição |

**O tab central (Criar)** é ligeiramente elevado e em coral - ponto focal de ação.

### 2.3 Category Tabs (Horizontais)

Na tab "Tarefas", os category tabs são chips scrolláveis horizontalmente:

```
[ Tudo ]  [ 🏠 Casa ]  [ 👶 Crianças ]  [ 🚗 Carro ]  [ 💰 Finanças ]  [ + ]
```

- Tab ativa: fundo coral, texto branco
- Tabs inativas: fundo transparente, texto cinzento
- Último item é sempre "+" para criar nova categoria
- Long-press numa tab → opções (editar, eliminar, reordenar)
- As subcategorias aparecem como filtro dentro de cada categoria

### 2.4 Subcategorias

Ao entrar numa categoria, aparece uma segunda fila de chips (subcategorias):

```
[ 🏠 Casa ] selecionado →
  [ Todas ]  [ 🧹 Limpeza ]  [ 🔧 Manutenção ]  [ 💡 Contas ]  [ 🛒 Compras ]
```

---

## 3. ECRÃS PRINCIPAIS

### 3.1 Ecrã "Hoje" (Home)

```
┌─────────────────────────────────┐
│  Bom dia, João! ☀️              │  ← Saudação contextual (hora do dia)
│  Tu e a Maria têm 7 tarefas    │  ← Resumo do dia
│  hoje.                          │
├─────────────────────────────────┤
│  ┌─ ATRASADAS (2) ───────────┐ │  ← Secção vermelha suave
│  │ ○ Pagar conta da luz  ⚡  │ │     Circulo = checkbox
│  │   Vence há 2 dias  [👤M]  │ │     Avatar pequeno = assignee
│  │ ○ Levar carro à revisão   │ │
│  │   Vence há 1 dia   [👤J]  │ │
│  └────────────────────────────┘ │
│                                 │
│  ┌─ HOJE (5) ────────────────┐ │  ← Secção principal
│  │ ○ Comprar leite       [👤] │ │     Sem avatar = qualquer um
│  │ ○ Aspirar sala     🔴[👤M] │ │     🔴 = prioridade alta
│  │ ○ Buscar crianças  🟡[👤J] │ │     🟡 = prioridade média
│  │ ○ Pagar ginásio       [👤] │ │
│  │ ✓ Lavar roupa      ✅[👤M] │ │     ✅ = completada (strikethrough, opacity reduzida)
│  └────────────────────────────┘ │
│                                 │
│  ┌─ AMANHÃ (3) ──────────────┐ │  ← Preview do dia seguinte (colapsável)
│  │ ○ Consulta dentista  [👤J] │ │
│  │ ○ Compras semanais   [👤]  │ │
│  │ ○ Limpar garagem     [👤M] │ │
│  └────────────────────────────┘ │
└─────────────────────────────────┘
```

**Detalhes:**
- Saudação muda: "Bom dia" / "Boa tarde" / "Boa noite" + nome do utilizador
- Frase de contexto: "Tu e a [parceiro/a] têm X tarefas hoje"
- Secções: Atrasadas (vermelho suave) → Hoje → Amanhã (preview colapsável)
- Tarefas completadas ficam no fundo com opacity reduzida e strikethrough

### 3.2 Task Card (Componente Core)

```
┌──────────────────────────────────────┐
│  ○  Aspirar a sala toda              │  ← Checkbox + Título
│     🏠 Casa > Limpeza   📅 Hoje     │  ← Categoria + Data
│     🔴 Alta              👤 Maria    │  ← Prioridade + Avatar assignee
└──────────────────────────────────────┘
```

**Variações do card:**
- **Mínimo** (lista compacta): só checkbox + título + avatar
- **Normal** (default): checkbox + título + metadata row (categoria, data, prioridade, avatar)
- **Expandido** (detalhe inline): adiciona descrição e subtarefas

**Interações no card:**
- **Tap no checkbox**: marca como completa (animação: círculo preenche com verde, checkmark desenha-se, confetti sutil)
- **Tap no card**: abre detalhe (bottom sheet ou página)
- **Swipe direita**: quick-complete (fundo verde com checkmark)
- **Swipe esquerda**: opções (editar, adiar, eliminar)
- **Long press**: multi-select mode (vibração háptica)

### 3.3 Quick Add (Bottom Sheet)

Ao tocar no "+" central ou no FAB:

```
┌──────────────────────────────────────┐
│  ─────  (drag handle)                │
│                                      │
│  O que precisam de fazer?            │  ← Input grande, auto-focus
│  ______________________________      │
│                                      │
│  [📅 Data]  [🏠 Cat.]  [👤 Quem]   │  ← Quick-action chips
│  [🔴 Prio]  [🔄 Repet.] [📝 Nota]  │
│                                      │
│              [ Criar Tarefa ]        │  ← Botão coral
└──────────────────────────────────────┘
```

**Princípio:** Criar tarefa em <3 segundos. Só o título é obrigatório. Tudo o resto é opcional e settable depois.

**Flow mínimo:** Tap "+" → escrever título → Enter/Tap "Criar" → tarefa criada na categoria ativa.

**Flow detalhado:** Tap "+" → escrever título → tap chips para adicionar data/categoria/assignee → "Criar".

### 3.4 Task Detail (Página Completa)

```
┌──────────────────────────────────────┐
│  ←  Aspirar a sala toda        ✏️   │  ← Back + título editável
├──────────────────────────────────────┤
│                                      │
│  Status: ○ Pendente                  │
│                                      │
│  📝 Descrição                        │
│  Aspirar sala, corredor e quartos.   │
│  Não esquecer debaixo do sofá.       │
│                                      │
│  ─────────────────────────────       │
│                                      │
│  📅 Data       Hoje, 4 Mar          │
│  🔔 Lembrete   30 min antes         │
│  🔄 Repetição  Todas as semanas     │
│  🔴 Prioridade Alta                  │
│  🏠 Categoria  Casa > Limpeza       │
│  👤 Atribuído  Maria                │
│                                      │
│  ─────────────────────────────       │
│                                      │
│  Subtarefas (2/4)                    │
│  ✓ Sala                              │
│  ✓ Corredor                          │
│  ○ Quartos                           │
│  ○ Debaixo do sofá                   │
│  + Adicionar subtarefa               │
│                                      │
│  ─────────────────────────────       │
│                                      │
│  Histórico                           │
│  👤J criou · há 3 dias              │
│  👤M atribuiu a si · há 2 dias      │
│  👤M completou "Sala" · há 1 dia    │
│                                      │
│  ─────────────────────────────       │
│                                      │
│  [ 🗑️ Eliminar ]                    │  ← Vermelho, no fundo
└──────────────────────────────────────┘
```

### 3.5 Ecrã "Nós" (Estatísticas do Casal)

```
┌──────────────────────────────────────┐
│  Esta Semana                         │
│                                      │
│  ┌────────────────────────────────┐  │
│  │  João: 8 tarefas  ████████    │  │  ← Barra coral
│  │  Maria: 11 tarefas ███████████│  │  ← Barra teal
│  │                                │  │
│  │  "Boa equipa! 💪"             │  │  ← Mensagem positiva SEMPRE
│  └────────────────────────────────┘  │
│                                      │
│  Completadas esta semana: 19         │
│  Pendentes: 7                        │
│                                      │
│  ─────────────────────────────       │
│                                      │
│  Por Categoria                       │
│  🏠 Casa        ██████ 8            │
│  👶 Crianças    ████ 5              │
│  🚗 Carro       ██ 2                │
│  💰 Finanças    ████ 4              │
│                                      │
│  ─────────────────────────────       │
│                                      │
│  Histórico (semanas)                 │
│  ┌───────────────────────────┐       │
│  │  📊 Gráfico de barras     │       │
│  │  empilhadas por semana    │       │
│  └───────────────────────────┘       │
└──────────────────────────────────────┘
```

**IMPORTANTE:** O tom é SEMPRE positivo e colaborativo:
- "Boa equipa!" / "Grande semana!" / "Estão a dar conta do recado!"
- NUNCA "O João fez menos que a Maria" ou linguagem comparativa negativa
- O objetivo é celebrar o progresso conjunto, não criar competição

### 3.6 Ecrã de Pairing (Onboarding)

```
Ecrã 1: Bem-vindo ao Torg
┌──────────────────────────────────────┐
│                                      │
│         [Ilustração de casal]        │
│                                      │
│    Organizem a vida a dois,          │
│    juntos.                           │
│                                      │
│    [ Começar ]                       │
└──────────────────────────────────────┘

Ecrã 2: Como queres usar?
┌──────────────────────────────────────┐
│                                      │
│    ○ Individual (só eu)              │
│    ● Em casal (eu + parceiro/a)      │
│                                      │
│    [ Continuar ]                     │
└──────────────────────────────────────┘

Ecrã 3: Cria o teu espaço
┌──────────────────────────────────────┐
│                                      │
│    O teu nome: [________]            │
│                                      │
│    [ Criar Espaço ]                  │
│                                      │
└──────────────────────────────────────┘

Ecrã 4: Convida o teu parceiro/a
┌──────────────────────────────────────┐
│                                      │
│    Partilha este código:             │
│                                      │
│    ┌──────────────────┐              │
│    │   ABCD-1234      │  📋 Copiar  │
│    └──────────────────┘              │
│                                      │
│    Ou partilha via:                  │
│    [WhatsApp] [SMS] [Outro]          │
│                                      │
│    O código expira em 7 dias.        │
│                                      │
│    [ Continuar sem parceiro/a ]      │  ← Skip (pode adicionar depois)
└──────────────────────────────────────┘

Ecrã 5 (Parceiro B): Juntar-se
┌──────────────────────────────────────┐
│                                      │
│    O [Nome] convidou-te!             │
│                                      │
│         ○ ─── ○                      │  ← Dois círculos
│                                      │
│    Código: [________]                │
│                                      │
│    [ Juntar-me ]                     │
│                                      │
│         ●━━━━━●                      │  ← Animação: conectados!
│    Estão conectados! 🎉             │
│                                      │
└──────────────────────────────────────┘
```

### 3.7 Categorias Default (Setup Inicial)

Após pairing, escolha de categorias:

```
┌──────────────────────────────────────┐
│                                      │
│  Que áreas da vida querem organizar? │
│  (podem alterar depois)              │
│                                      │
│  ☑ 🏠 Casa                          │
│  ☑ 👶 Crianças                      │
│  ☑ 🚗 Carro                         │
│  ☐ 💰 Finanças                      │
│  ☐ ❤️ Saúde                         │
│  ☐ ✈️ Lazer                         │
│  ☐ + Criar personalizada            │
│                                      │
│  [ Começar! ]                        │
└──────────────────────────────────────┘
```

---

## 4. GESTOS E INTERAÇÕES

### 4.1 Swipe Actions

| Gesto | Ação | Visual |
|-------|------|--------|
| Swipe → (direita) | Completar tarefa | Fundo verde + ícone ✓ |
| Swipe ← (esquerda) | Menu rápido | Fundo com opções: Editar, Adiar, Eliminar |
| Long press | Multi-select | Vibração háptica, checkboxes aparecem |
| Long press + drag | Reordenar | Card levanta com sombra, outros movem-se |
| Pull down | Refresh/sync | Spinner coral |

### 4.2 Animação de Conclusão (Momento Chave)

Esta é a animação mais importante da app. Deve ser **satisfatória**:

1. Tap no checkbox
2. Círculo preenche com verde (200ms, ease-out)
3. Checkmark desenha-se dentro do círculo (150ms, stroke animation)
4. Texto faz strikethrough da esquerda para a direita (200ms)
5. Mini-confetti/sparkle ao redor do checkbox (300ms, fade-out)
6. Card desliza para a secção "Completadas" após 500ms delay
7. Vibração háptica leve (10ms)

Se o parceiro completou: notificação com "[Nome] completou [tarefa]! 🎉"

### 4.3 Assignment Interaction

Ao tocar no avatar/assignee de uma tarefa:

```
┌──────────────────────┐
│  Quem faz isto?      │
│                      │
│  ○ 👤 João           │
│  ● 👤 Maria          │
│  ○ 👥 Qualquer um    │
│                      │
└──────────────────────┘
```

- Três opções sempre: Eu, Parceiro/a, Qualquer um
- "Qualquer um" = disponível para ambos, primeiro a pegar faz
- Avatar muda instantaneamente com micro-animação

### 4.4 Nudge (Lembrete ao Parceiro)

Se uma tarefa atribuída ao parceiro está atrasada, aparece um botão discreto:

```
┌──────────────────────────────────────┐
│  ○ Pagar conta da luz                │
│    Atrasada há 2 dias  👤 João       │
│    [ 👋 Lembrar o João ]            │  ← Botão subtil, tom amigável
└──────────────────────────────────────┘
```

O nudge envia notificação: "A Maria lembrou-te gentilmente: Pagar conta da luz 😊"

- Limite: 1 nudge por tarefa por dia (anti-spam)
- Tom: Sempre gentil, nunca agressivo

---

## 5. EMPTY STATES

Cada empty state tem ilustração + mensagem + CTA:

### Lista vazia (categoria)
```
    [Ilustração: casa organizada]

    Nada por aqui! 🎉
    A casa está em ordem.

    [ + Adicionar tarefa ]
```

### Hoje vazio
```
    [Ilustração: casal relaxado no sofá]

    Dia livre! Aproveitem.
    Não têm tarefas para hoje.

    [ Planear amanhã ]
```

### Sem parceiro
```
    [Ilustração: um círculo + círculo tracejado]

    Melhor a dois!
    Convida o teu parceiro/a para
    organizarem tudo juntos.

    [ Convidar ]
```

### Primeira tarefa
```
    [Ilustração: checklist com sparkles]

    Vamos a isso!
    Criem a primeira tarefa juntos.

    [ + Criar primeira tarefa ]
```

---

## 6. NOTIFICAÇÕES

### Tom e Linguagem

**Positivo e colaborativo:**
- "Tu e a Maria têm 5 tarefas hoje. Vamos a isso! 💪"
- "O João completou 'Aspirar a sala'. Grande! 🎉"
- "Lembrete: 'Pagar ginásio' vence amanhã"
- "Resumo semanal: completaram 23 tarefas juntos! 🏆"

**NUNCA:**
- "Tens 3 tarefas atrasadas" (culpa)
- "O João só completou 2 tarefas esta semana" (comparação)
- "A Maria atribuiu-te uma tarefa" (hierarquia patrão/empregado)

### Tipos de Notificação

| Tipo | Trigger | Exemplo |
|------|---------|---------|
| Lembrete | X min antes da due date | "Lembrete: Buscar crianças às 17h" |
| Conclusão parceiro | Parceiro completa tarefa | "A Maria completou 'Compras'! 🎉" |
| Nova tarefa | Parceiro cria tarefa atribuída a ti | "O João adicionou 'Levar carro à revisão' para ti" |
| Nudge | Parceiro envia lembrete | "A Maria lembrou: Pagar conta da luz 😊" |
| Resumo diário | Manhã (configurável) | "Bom dia! Hoje: 4 tarefas pendentes" |
| Resumo semanal | Domingo (configurável) | "Esta semana: 19 tarefas completadas! 💪" |

---

## 7. ACESSIBILIDADE

- **Dynamic Type / Font Scaling**: toda a tipografia escala com settings do sistema
- **Touch targets**: mínimo 48x48dp em todos os interativos
- **Contraste**: WCAG 2.1 AA em ambos os temas (light e dark)
- **VoiceOver/TalkBack**: labels semânticos em todos os elementos
- **Reduzir animações**: respeitar `prefers-reduced-motion` do sistema
- **Color não como único indicador**: prioridades têm cor + ícone/texto

---

## 8. PRINCÍPIOS DE DESIGN (Resumo)

1. **Couple-first, não couple-bolted-on**: Tudo é desenhado para dois desde o início
2. **Positivo, nunca punitivo**: Celebrar progresso, não apontar falhas
3. **Quick-add <3s**: Criar tarefa deve ser instantâneo, detalhes são opcionais
4. **Cor = identidade**: Cada parceiro tem uma cor consistente em toda a app
5. **Quente, não frio**: Cores coral/teal, cantos arredondados, off-white backgrounds
6. **Offline-first**: Tudo funciona sem internet, sync é transparente
7. **Simples primeiro**: Mostrar o mínimo, revelar complexidade progressivamente
8. **Dark mode com personalidade**: Azul escuro profundo, não cinzento genérico

---

## 9. INSPIRAÇÕES VISUAIS

| O quê | De onde |
|-------|---------|
| Quick-add bar persistente | Todoist |
| Prioridades com cores | Todoist |
| My Day / vista "Hoje" | Microsoft To Do |
| Color-per-partner com avatares | Cupla |
| Tom quente e couple-friendly | Cupla + Paired |
| Animação de conclusão satisfatória | Microsoft To Do + Todoist |
| Swipe gestures | Apple Reminders |
| Category tabs horizontais scrolláveis | Material Design 3 |
| Dark mode azul profundo | Linear App |
| Estatísticas sem competição | Honeydue (adaptado) |
| Bottom sheet para criação | Any.do |
| Chip-based filters | Material Design 3 |

---

## 10. ANTI-PADRÕES (O que NÃO fazer)

| Não fazer | Porquê | Visto em |
|-----------|--------|----------|
| Leaderboard de tarefas | Cria competição tóxica no casal | OurHome |
| Pontos/gamificação | Infantiliza adultos | OurHome |
| Anúncios banner | Destroi a experiência | Cozi |
| Design datado | Erode confiança | Cozi |
| Sem dark mode | Inaceitável em 2025+ | Cozi, OurHome |
| Linguagem de "chefe/empregado" | Não é work management | Apps corporativas |
| Forçar setup complexo | O parceiro menos entusiasta desiste | - |
| Notificações de culpa | "Tens X atrasadas" gera ansiedade | Apps genéricas |
| Uma conta para dois | Sem identidade individual | Cozi |
| Calendar como feature central | O foco é tarefas, não agenda | Cozi |
