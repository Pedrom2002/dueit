# Análise Profunda de UI/UX dos Concorrentes

---

## 1. TODOIST

### Design System
- Design custom, minimalista e moderno
- Cores: Vermelho #DB4035 (primário/brand), fundos brancos limpos, accent colors por projeto
- Tipografia: System fonts (SF Pro iOS, Roboto Android), hierarquia clara
- Ícones: Outline style, 1.5-2px stroke, consistentes

### Navegação
- **Bottom tab bar** com 5 tabs: Hoje, Inbox, Busca, Procurar, Notificações
- Sidebar/drawer acessível por swipe ou hamburger com todos os projetos
- Deep linking para projetos e tarefas

### Pontos Fortes do UI
1. **Quick Add bar** sempre visível no fundo - criar tarefa em <3 segundos
2. **Natural language parsing** excelente ("comprar leite amanhã p3" → tarefa com data e prioridade)
3. **Prioridades visuais com cores** (P1 vermelho, P2 laranja, P3 azul, P4 sem cor) - scanning instantâneo
4. **Subtarefas ilimitadas** com indentação visual clara
5. **Labels (etiquetas) com cores** para cross-categorização
6. **Filtros poderosos** com query language própria
7. **Animações de conclusão** satisfatórias (checkmark com particle effect)
8. **Board view** (tipo Kanban) além de lista - flexibilidade de visualização
9. **Drag-and-drop** fluido para reordenar tarefas
10. **Temas** incluindo AMOLED dark mode verdadeiro (#000000)
11. **Widgets** para iOS e Android bem desenhados

### Pontos Fracos do UI
1. **Colaboração sente-se "colada"** - partilhar projetos não tem dashboard de "quem faz o quê"
2. **Sem conceito de casal/household** - é uma ferramenta genérica de produtividade
3. **Comentários em tarefas** são funcionais mas o UI é básico
4. **Onboarding** pode ser overwhelming para utilizadores casuais - muitas features
5. **Free tier muito limitado** visualmente (5 projetos, sem labels personalizadas)
6. **Sem calendar view integrado** no mobile (só no desktop)
7. **Atribuição de tarefas** requer projeto partilhado - setup friction
8. **Sem indicação de quem completou** uma tarefa partilhada

### Score UI/UX
- **Visual Design:** 9/10
- **Interações:** 9/10
- **Para casais:** 4/10

---

## 2. MICROSOFT TO DO

### Design System
- **Fluent Design System 2** da Microsoft
- Cores: Azul #2564CF (primário), backgrounds brancos, gray surfaces
- Cada lista pode ter tema (cores + imagens de fundo no header)
- Tipografia: Segoe UI → Roboto (Android) / SF Pro (iOS)
- Ícones: Fluent UI Icons, outline (filled quando ativo)

### Navegação
- **Bottom tab bar** (4-5 tabs): My Day, Home, Planned, Search
- **Sidebar/drawer** com todas as listas e smart lists
- Padrão híbrido (tabs + drawer) - alguma redundância

### Pontos Fortes do UI
1. **"My Day"** - conceito único de planeamento diário com vista limpa que reinicia
2. **Suggestions panel** inteligente para preencher o My Day (tarefas atrasadas, importantes, recentes)
3. **Temas por lista** com cores e imagens de fundo - personalização agradável
4. **Checkbox animation** satisfatória (stroke draw-in, strikethrough wipe)
5. **Completamente gratuito** sem paywall - raro no mercado
6. **Natural language parsing** para datas ("call dentist next friday")
7. **Gestos swipe**: direita → Add to My Day, esquerda → Delete
8. **Multi-select via long-press** para operações em bulk
9. **Steps (subtarefas)** com progresso "X of Y" na lista
10. **Integração Microsoft 365** (Outlook, Teams, Planner)

### Pontos Fracos do UI
1. **Steps limitadas a 1 nível** - sem sub-subtarefas, sem datas em steps
2. **Sem calendar view** - Planned é lista cronológica plana
3. **Sem tags/labels** - só listas e estrela (Important)
4. **My Day reinicia diariamente** - frustrante para quem quer persistência
5. **Dark mode em cinzento escuro** (#1F1F1F) - sem AMOLED preto verdadeiro
6. **Search básica** - sem filtros por data, prioridade ou lista
7. **Listas partilhadas limitadas** - sem atribuição clara, sem "quem completou"
8. **Sort limitada** em smart lists - sem drag-sort manual
9. **Completed tasks acumulam** sem auto-archive
10. **Sidebar fica longa** com muitas listas

### Score UI/UX
- **Visual Design:** 8.5/10
- **Interações:** 7/10
- **Para casais:** 3/10

---

## 3. ANY.DO

### Design System
- Design minimalista e clean, estética premium
- Cores: Fundo branco dominante, azul accent, gradientes suaves
- Tipografia: Sans-serif limpa, espaçamento generoso
- "Less is more" como filosofia - interface extremamente reduzida

### Navegação
- Bottom tab bar + full-screen modal para criação de tarefas
- Calendar integrado como tab principal

### Pontos Fortes do UI
1. **"Moment"** - ritual de planeamento diário guiado (review de tarefas uma a uma)
2. **Calendar view integrado** no mobile - ver tarefas como eventos
3. **UI extremamente limpa** - menos cluttered que qualquer concorrente
4. **Full-screen task creation** imersiva e focada
5. **Location-based reminders** (lembrar ao chegar ao supermercado)
6. **Onboarding guiado** excelente - nunca se sente overwhelming
7. **Grocery list** com categorias automáticas (frutas, lacticínios, etc.)
8. **Animações suaves** e transições bem polidas

### Pontos Fracos do UI
1. **Demasiado minimalista** para power users - faltam features visíveis
2. **Muitas features atrás de paywall** - free tier frustrante
3. **Organização limitada** - sem sub-projetos ou hierarquia profunda
4. **Colaboração básica** - partilha de listas sem gestão de equipa
5. **Personalização limitada** - poucas opções de cores/temas
6. **Sem board/kanban view**
7. **Problemas de sync** reportados frequentemente
8. **Preço alto** para o que oferece ($6/mês)

### Score UI/UX
- **Visual Design:** 8/10
- **Interações:** 8/10 (Moment é excelente)
- **Para casais:** 3/10

---

## 4. TICKTICK

### Design System
- Design funcional com alta densidade de informação
- Cores: Azul #4772FA (primário), theme colors personalizáveis
- Tipografia: System fonts, hierarquia com peso e tamanho
- Abordagem: máximo de features com organização razoável

### Navegação
- Bottom tab bar + drawer para listas/folders
- 5+ tabs configuráveis pelo utilizador

### Pontos Fortes do UI
1. **Feature-richest** de todos - Pomodoro timer, habit tracker, Eisenhower matrix, calendar
2. **Calendar view completo** (dia, semana, mês) com tarefas integradas
3. **5 prioridades** com cores distintas (vs 4 do Todoist)
4. **Kanban/board view** para gestão visual
5. **Subtarefas com 2 níveis** de profundidade
6. **Timer Pomodoro** built-in para focus sessions
7. **Habit tracker** com streaks e estatísticas
8. **Eisenhower matrix** (urgente/importante) como vista alternativa
9. **AMOLED dark mode** verdadeiro
10. **Custom smart lists** com filtros avançados
11. **Duration/time blocking** em tarefas
12. **Widgets** muito customizáveis

### Pontos Fracos do UI
1. **Interface overwhelming** - demasiadas features visíveis ao mesmo tempo
2. **Curva de aprendizagem elevada** - discovery de features é difícil
3. **UI sente-se "busy"** comparado com Todoist ou Any.do
4. **Colaboração limitada** - similar ao Todoist (funcional mas genérica)
5. **Design inconsistente** entre plataformas (Android vs iOS)
6. **Settings page enorme** - dezenas de opções
7. **Sem conceito de household/família**
8. **Notificações podem ser spam** com tantas features ativas

### Score UI/UX
- **Visual Design:** 7/10
- **Interações:** 8/10 (pela riqueza de features)
- **Para casais:** 3/10

---

## 5. COZI FAMILY ORGANIZER

### Design System
- Design datado (estética ~2015-2018)
- Cores: Verde #4CAF50 (brand/header), branco, cinzento claro
- Tipografia: System fonts, tamanhos generosos para scannability
- Ícones: Outline simples, standard, sem personalidade

### Navegação
- **Bottom tab bar** com 5 tabs: Calendar, To Do, Lists, Journal, Recipes
- Hamburger menu para settings

### Pontos Fortes do UI
1. **Calendário familiar** é best-in-class - cor por membro, agenda view excelente
2. **Color-per-person** consistente em toda a app - modelo mental forte
3. **Simplicidade extrema** - até avós conseguem usar
4. **Shopping list** com sync real-time prática para supermercado
5. **Recipe box** com integração ingredientes → lista de compras
6. **Zero friction** para adicionar membros (conta única partilhada)
7. **Vista agenda** do calendário ideal para pais ocupados

### Pontos Fracos do UI
1. **Visual design datado** - parece uma app de 2015, erode confiança
2. **Sem dark mode** - lacuna grave em 2025
3. **To-do lists demasiado básicas** - sem datas, prioridades, subtarefas ou reminders
4. **Anúncios banner** na versão free são intrusivos
5. **Sem contas individuais** - uma conta para todos, sem privacidade
6. **Notificações limitadas** - reminders por email (não push) no free tier
7. **Sem gestos modernos** - sem swipe, sem drag-and-drop
8. **Sem personalização** - não dá para mudar cores ou temas
9. **Problemas de sync** reportados
10. **Sem widgets** úteis

### Score UI/UX
- **Visual Design:** 4/10
- **Interações:** 5/10
- **Para casais/famílias:** 6/10 (calendário é bom, resto é fraco)

---

## 6. OURHOME

### Design System
- Design funcional, mais moderno que Cozi mas não cutting-edge
- Cores: Azul (brand), gold/yellow para gamificação, verde para completados
- Tipografia: System fonts, hierarchy clara
- Ícones: Ligeiramente mais ilustrativos (broom, dish, etc.)

### Navegação
- **Bottom tab bar** (4-5 tabs): Tasks, Calendar, Lists, Rewards, More

### Pontos Fortes do UI
1. **Gamificação com pontos** - genuinamente motiva (especialmente crianças)
2. **Task cards** com avatar do assignee, pontos, due date - informação densa mas organizada
3. **Rewards shop** - conceito envolvente (acumular pontos → trocar por recompensas)
4. **Verification workflow** - pais aprovam conclusão antes de dar pontos
5. **Contas individuais** por membro com login próprio
6. **Role-based views** (parent vs child) - menos cognitive load
7. **Recurrence robusta** - diário, semanal, dias específicos
8. **Progress visual** por membro da família

### Pontos Fracos do UI
1. **Calendário fraco** vs Cozi - muitas famílias precisam de 2a app
2. **UI cluttered** com muitas tarefas ativas - falta filtragem boa
3. **Gamificação infantiliza** para casais adultos (pontos/recompensas)
4. **Design "utilitário"** - funcional mas não bonito
5. **Sem dark mode** nativo
6. **Bugs e problemas de sync** reportados
7. **Categorização rígida** - pouca customização
8. **Sem web app** - só mobile
9. **Free vs premium** confuso - não é claro o que é pago

### Score UI/UX
- **Visual Design:** 5/10
- **Interações:** 6/10
- **Para casais:** 5/10 (gamificação não encaixa para adultos)

---

## 7. CUPLA (App de Casal)

### Design System
- Design "modern wellness" inspirado em Headspace/Calm
- Cores: Coral/salmon #FF6B6B (primário), cremes quentes, teal e lavender como accents
- Tipografia: Rounded sans-serif (Nunito/Poppins style), generosa em line-height
- Ícones: Custom line-art com cantos arredondados, 2px stroke
- Overall: Quente, íntimo, sem ser piegas

### Pontos Fortes do UI
1. **Pairing flow lindo** - dois círculos que se juntam com animação ao conectar
2. **Avatar no task card** - círculo pequeno do parceiro atribuído, dashed-circle para "sem atribuição"
3. **Cor por parceiro** como left-border accent subtil nos cards
4. **Micro-celebração** ao completar tarefa (confetti sutil)
5. **Linguagem quente** nas notificações: "Tu e o João têm 3 coisas para resolver hoje"
6. **Sem leaderboard ou score** - decisão deliberada anti-competição
7. **Empty states** com ilustrações de casais abstratos
8. **Gradientes que mudam** com a hora do dia (mais quentes à noite)
9. **Milestones timeline** visual bonito do relacionamento

### Pontos Fracos do UI
1. **Gestão de tarefas muito básica** vs Todoist/TickTick
2. **Sem recorrência** em tarefas
3. **Equipa pequena** = updates lentos, bugs demoram a corrigir
4. **Algumas features gimmicky** (milestones) vs utilidade prática
5. **Sem prioridades** nas tarefas
6. **Sem subtarefas**
7. **Categorização limitada** de tarefas

### Score UI/UX
- **Visual Design:** 8.5/10
- **Interações:** 7/10
- **Para casais:** 8/10 (melhor contexto, mas features fracas)

---

## 8. PAIRED (App de Relacionamento)

### Design System
- Cores: Roxo #6C5CE7 (primário), gradientes para rosa/peach, cards brancos
- Tipografia: Geometric sans-serif (Circular style), números grandes e bold
- Ilustrações: Vectores abstratos de casais sem rosto (inclusivos)
- Card-based UI: Tudo são cards - perguntas, quizzes, cursos

### Pontos Fortes do UI
1. **Daily question reveal** - ver resposta do parceiro lado a lado é o momento de delight
2. **Split layout** - resposta de cada parceiro em cores diferentes
3. **Match animation** quando respostas coincidem
4. **Avatars lado a lado** no header com heart-link entre eles
5. **Framing positivo** - respostas diferentes são "interessante!" não "errado"
6. **Espaço completamente privado** - sem social, sem sharing externo

### Pontos Fracos do UI
1. **NÃO é gestor de tarefas** - foco é comunicação/wellness
2. **Caro** (~$70/ano)
3. **Pode sentir-se repetitivo** após meses de uso
4. **Conteúdo é o produto** - sem o conteúdo, o UI é vazio

### Relevância para Torg: Baixa (não é concorrente direto). Mas o padrão de **split-view por parceiro** e **framing positivo** são boas inspirações.

---

## 9. HONEYDUE (Finanças de Casal)

### Relevância: O UI de partilha de responsabilidades é transferível.

### Padrões UI Relevantes para Torg
1. **Split bar visual** - barra horizontal dividida em 2 cores mostrando proporção de responsabilidade
2. **Emoji reactions** em items - forma leve de comunicar sobre tarefas partilhadas
3. **Color-per-partner** consistente em toda a app
4. **Notificações informativas, não judgmentais** ("O João completou as compras" vs "Tens 3 tarefas atrasadas")
5. **Privacidade granular** - reconhece que "partilhado" não significa "sem limites"

---

## 10. BETWEEN (App de Casal Coreana)

### Padrões UI Relevantes para Torg
1. **D-Day counter** - contador de dias do relacionamento (culturalmente significativo)
2. **Shared timeline/memories** - feed cronológico de momentos
3. **Cover photo do casal** - personalização emocional do espaço partilhado
4. **Weather/time greetings** no home screen
5. **"On this day" memories** - prompts nostálgicos

---

## TABELA COMPARATIVA FINAL

| App | Visual | Interações | Couple-fit | Tarefas | Offline | Dark Mode |
|-----|--------|-----------|------------|---------|---------|-----------|
| **Todoist** | 9/10 | 9/10 | 4/10 | 10/10 | Sim | AMOLED |
| **MS To Do** | 8.5/10 | 7/10 | 3/10 | 6/10 | Sim | Cinzento |
| **Any.do** | 8/10 | 8/10 | 3/10 | 6/10 | Parcial | Sim |
| **TickTick** | 7/10 | 8/10 | 3/10 | 10/10 | Sim | AMOLED |
| **Cozi** | 4/10 | 5/10 | 6/10 | 3/10 | Não | Não |
| **OurHome** | 5/10 | 6/10 | 5/10 | 7/10 | Não | Não |
| **Cupla** | 8.5/10 | 7/10 | 8/10 | 4/10 | Não | Parcial |
| **Paired** | 8/10 | 7/10 | 9/10 | 0/10 | Não | Sim |

### Conclusão da Análise

**Nenhuma app pontua alto simultaneamente em Visual + Tarefas + Couple-fit.**

- Apps com **boas tarefas** (Todoist, TickTick) são genéricas e frias para casais
- Apps com **bom couple-fit** (Cupla, Paired) têm tarefas fracas ou inexistentes
- Apps **familiares** (Cozi, OurHome) têm design datado e gamificação inadequada para adultos

**O Torg pode ser o primeiro a combinar os 3**: Visual moderno e quente (inspirado em Cupla) + Gestão de tarefas robusta (inspirada em Todoist) + Design couple-first nativo.
