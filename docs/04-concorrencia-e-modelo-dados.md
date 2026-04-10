# Pesquisa: Análise de Concorrência e Modelo de Dados

## 1. ANÁLISE DE CONCORRÊNCIA

### 1.1 Apps Generalistas de Tarefas

#### Todoist
- **O que faz bem:** Input de linguagem natural para datas ("todos os segunda-feiras"), task entry muito rápida, UI limpa, sync cross-platform excelente, filtros poderosos, integrações (Google Calendar, Slack)
- **O que os users reclamam:** Free tier limitado (5 projetos), reminders só no plano pago, partilha de projetos sente-se "colada" (sem dashboard de "quem é responsável"), sem conceito de "casal/household"
- **Preço:** Free (limitado) / Pro ~$5/mês / Business ~$8/user/mês

#### Microsoft To Do
- **O que faz bem:** Completamente gratuito, integração Microsoft/Outlook, "My Day" para planeamento diário, smart lists, UI simples
- **O que os users reclamam:** Colaboração muito limitada, sem atribuição de tarefas em listas partilhadas, sem prioridades (apenas estrela), sem listas aninhadas, sem labels, busca básica
- **Preço:** Gratuito

#### Any.do
- **O que faz bem:** Calendar integrado, "Moment" para planeamento diário, lista de compras, reminders baseados em localização
- **O que os users reclamam:** Muitas features atrás de paywall, free muito limitado, problemas de sync, suporte ao cliente fraco
- **Preço:** Free (básico) / Premium ~$6/mês

---

### 1.2 Apps Familiares

#### Cozi Family Organizer
- **O que faz bem:** Desenhada para famílias, calendário partilhado com cores por pessoa, listas de compras com sync real-time, muito popular (milhões de famílias), simples de usar
- **O que os users reclamam:** UI datada/antiquada, anúncios intrusivos, tarefas muito básicas (sem prioridades, sem subtarefas, sem recorrência), sem atribuição de tarefas, performance fraca
- **Preço:** Free (com anúncios) / Gold ~$39/ano

#### OurHome
- **O que faz bem:** Gamificação com pontos, atribuição clara de tarefas, rotação de tarefas, progresso visual por membro
- **O que os users reclamam:** Desenhada para famílias com crianças (pontos/recompensas parecem infantis para adultos), UI cluttered, problemas de sync
- **Preço:** Free (básico) / Premium ~$5/mês

---

### 1.3 Apps de Casal

#### Cupla
- **O que faz bem:** Específica para casais, combina tarefas + calendário + milestones do relacionamento, pairing nativo
- **O que os users reclamam:** Gestão de tarefas muito básica vs apps dedicadas, sem recorrência, equipa pequena com updates lentos, features gimmicky
- **Preço:** Free + Premium ~$5-8/mês

#### Paired
- **O que faz bem:** Wellness do relacionamento, perguntas diárias, cursos de experts, UI bonita
- **O que os users reclamam:** NÃO É um gestor de tarefas - foco é comunicação/relacionamento, caro
- **Preço:** Free (limitado) / Premium ~$70/ano

---

### 1.4 Apps de Limpeza/Casa

#### Sweepy / Tody
- Específicas para limpeza doméstica
- Bom conceito mas limitadas a uma categoria
- Não resolvem a gestão geral de tarefas

---

## GAP NO MERCADO

**Nenhuma app combina com sucesso:**
1. Gestão de tarefas robusta (nível Todoist) +
2. Design couple-first (nível Cupla) +
3. Categorias específicas de household (nível OurHome/Sweepy)

**Apps existentes são:**
- Generalistas de produtividade (potentes mas sem contexto de casal)
- Familiares (orientadas para famílias com crianças, tarefas básicas)
- De casal/relacionamento (fracas em gestão prática de tarefas)
- De categoria única (só limpeza, só compras)

---

## 2. MODELO DE DADOS

### 2.1 Categorias Hierárquicas (Tabs)

**Máximo 2 níveis** (Categoria > Subcategoria). Mais profundo é confuso em mobile.

```
Categoria (Tab de topo)
├── id: UUID
├── name: string ("Casa", "Crianças", "Carro")
├── icon: string (emoji ou referência de ícone)
├── color: string (#hex para distinção visual)
├── sort_order: integer
├── couple_id: UUID
├── is_default: boolean (sistema vs criada pelo user)
├── created_at: timestamp
│
└── Subcategoria
    ├── id: UUID
    ├── category_id: UUID
    ├── name: string ("Limpeza", "Manutenção", "Contas")
    ├── icon: string
    ├── sort_order: integer
    ├── created_at: timestamp
```

**Categorias default sugeridas (Portugal):**

| Categoria (Tab) | Subcategorias |
|---|---|
| Casa | Limpeza, Manutenção, Contas, Compras, Organização |
| Crianças | Escola, Saúde, Atividades, Roupas |
| Carro | Manutenção, Documentos, Combustível |
| Finanças | Contas a pagar, Investimentos, Orçamento |
| Saúde | Consultas, Medicamentos, Exercício |
| Lazer | Viagens, Passeios, Eventos |

---

### 2.2 Sistema de Pairing (Casal)

```
User
├── id: UUID
├── email: string (unique)
├── name: string
├── avatar_url: string?
├── push_token: string?
├── timezone: string
├── created_at: timestamp

Couple
├── id: UUID
├── user_1_id: UUID (FK → User)
├── user_2_id: UUID? (nullable até paired)
├── invite_code: string (unique, ex: "ABCD-1234")
├── status: enum (pending, active, dissolved)
├── created_at: timestamp

CoupleInvitation
├── id: UUID
├── couple_id: UUID
├── inviter_id: UUID
├── invite_code: string
├── status: enum (pending, accepted, expired, cancelled)
├── expires_at: timestamp (7 dias)
```

**Fluxo de pairing:**
1. User A regista-se → cria Couple com invite code
2. Partilha código via SMS/WhatsApp
3. User B regista-se → introduz código
4. Sistema valida → liga User B ao Couple
5. Ambos veem dados partilhados
6. Códigos expiram em 7 dias
7. Um utilizador só pode estar num casal de cada vez

---

### 2.3 Tarefa (Entidade Principal)

```
Task
├── id: UUID
├── couple_id: UUID
├── category_id: UUID
├── subcategory_id: UUID? (opcional)
├── title: string (max 200 chars)
├── description: string? (texto longo, opcional)
├── status: enum (pending, in_progress, completed)
├── priority: enum (none, low, medium, high, urgent)
├── due_date: date? (opcional)
├── due_time: time? (separado de date para flexibilidade)
├── created_by: UUID (quem criou)
├── assigned_to: UUID? (null = sem atribuição = "qualquer um")
├── completed_by: UUID? (quem completou)
├── completed_at: timestamp?
├── sort_order: integer
├── created_at: timestamp
├── updated_at: timestamp
│
├── is_recurring: boolean
├── recurrence_rule: object? (ver abaixo)

RecurrenceRule (sub-documento ou coleção separada)
├── frequency: enum (daily, weekly, monthly, yearly)
├── interval: integer (a cada N períodos)
├── days_of_week: integer[] (ex: [1,3,5] para Seg/Qua/Sex)
├── day_of_month: integer?
├── end_type: enum (never, on_date, after_count)
├── end_date: date?
├── end_count: integer?

TaskReminder
├── id: UUID
├── task_id: UUID
├── remind_at: timestamp (tempo absoluto)
├── offset_minutes: integer? (-30 = 30 min antes do due)
├── is_sent: boolean

TaskHistory (auditoria - importante para casais!)
├── id: UUID
├── task_id: UUID
├── user_id: UUID
├── action: enum (created, updated, completed, reopened, assigned)
├── field_changed: string?
├── old_value: string?
├── new_value: string?
├── created_at: timestamp
```

**Notas de design:**
- `due_date` e `due_time` separados: permite tarefas "o dia todo" (só date) ou com hora específica
- Tarefas recorrentes: guardar a regra e gerar instâncias (permite modificar uma sem quebrar a série)
- `TaskHistory` para accountability no casal ("quem completou isto?")
- `assigned_to` null = "qualquer um dos dois" (estado válido para tarefas partilhadas)
- Usar soft deletes (`deleted_at: timestamp?`) em vez de hard deletes

---

## 3. FEATURES DIFERENCIADORES

### 3.1 Atribuição para Casais
- Três estados: **Eu**, **Parceiro/a**, **Qualquer um**
- Avatar/iniciais visíveis no card da tarefa
- Vistas: "As minhas", "Do/a parceiro/a", "Partilhadas", "Todas"
- **Indicador de equilíbrio**: balanço simples de tarefas completadas por cada um (semanal/mensal)

### 3.2 Nudges ao Parceiro/a
- Notificação gentil ao parceiro ("João ainda não completou 'Pagar conta da luz' - enviar lembrete?")
- Feature única de apps de casal integrada na gestão de tarefas

### 3.3 Resumo Semanal
- "Esta semana: completaste 12 tarefas, parceiro/a completou 9. Bom trabalho de equipa!"
- Tom positivo e colaborativo (evitar tom competitivo)

### 3.4 Tarefas Recorrentes Robustas
- Diário, semanal (dias específicos), mensal, anual, personalizado
- "Cada 2 semanas à segunda-feira", "dia 15 de cada mês"
- Modificar uma ocorrência vs toda a série

### 3.5 Busca e Filtros
- Busca full-text em títulos e descrições
- Filtros: status, atribuição, prioridade, data, categoria
- Combinação de filtros (AND)
- Guardar filtros favoritos
- Ordenação: data, prioridade, recente, alfabético, manual
