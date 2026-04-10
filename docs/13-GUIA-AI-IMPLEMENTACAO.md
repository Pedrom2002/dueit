# Guia de Implementação AI - Torg

> Como melhorar a integração AI na app, com código pronto a usar

---

## Estado Actual

- **Modelo**: Firebase AI (Gemini 2.5 Flash)
- **Ficheiros**: `src/services/aiTaskService.ts`, `src/validation/aiSchemas.ts`
- **Componentes**: `AIQuestionnaire.tsx`, `AITaskWizard.tsx`, `AITaskCard.tsx`
- **Dados**: `householdTemplates.ts` (515KB), `householdTemplatesPt.ts` (227KB)
- **Pattern**: Template-first (grounded generation)

---

## 1. Natural Language Quick-Add (Prioridade 1)

### Conceito
O utilizador escreve "limpar casa de banho terça às 10h para a Maria" no QuickAdd e o AI extrai os campos automaticamente.

### Implementação

```typescript
// src/services/nlParserService.ts
import { getAI, getGenerativeModel } from 'firebase/ai';
import firebaseApp from './firebase';

interface ParsedTask {
  title: string;
  dueDate?: string;       // ISO date
  dueTime?: string;       // HH:mm
  assignedTo?: 'me' | 'partner';
  priority?: 'none' | 'low' | 'medium' | 'high' | 'urgent';
  isRecurring?: boolean;
  recurrencePreset?: string;
  recurrenceDaysOfWeek?: number[];
  categoryHint?: string;  // Best guess category name
  confidence: number;     // 0-1
}

// Local regex patterns para evitar chamadas AI em casos simples
const LOCAL_PATTERNS = {
  // Datas relativas
  today: /\b(hoje|today)\b/i,
  tomorrow: /\b(amanhã|tomorrow)\b/i,

  // Dias da semana (PT + EN)
  weekday: /\b(segunda|terça|quarta|quinta|sexta|sábado|domingo|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i,

  // Horário
  time: /\b(\d{1,2})[h:](\d{2})?\b/,

  // Recorrência
  daily: /\b(todos os dias|every day|diariamente|daily)\b/i,
  weekly: /\b(toda semana|every week|semanalmente|weekly)\b/i,
  monthly: /\b(todo mês|every month|mensalmente|monthly)\b/i,

  // Prioridade
  urgent: /\b(urgente|urgent|asap)\b/i,
  high: /\b(importante|important|high priority)\b/i,
};

const WEEKDAY_MAP: Record<string, number> = {
  domingo: 0, sunday: 0,
  segunda: 1, monday: 1,
  terça: 2, tuesday: 2,
  quarta: 3, wednesday: 3,
  quinta: 4, thursday: 4,
  sexta: 5, friday: 5,
  sábado: 6, saturday: 6,
};

/**
 * Tenta fazer parse local primeiro. Se falhar, usa AI.
 * Retorna parsed task ou null se input é simples (sem metadata).
 */
export function tryLocalParse(
  input: string,
  partnerName: string,
): ParsedTask | null {
  const result: ParsedTask = {
    title: input,
    confidence: 0.5,
  };

  let hasMetadata = false;
  let cleanTitle = input;

  // Detectar horário
  const timeMatch = input.match(LOCAL_PATTERNS.time);
  if (timeMatch) {
    const hours = timeMatch[1].padStart(2, '0');
    const minutes = (timeMatch[2] || '00').padStart(2, '0');
    result.dueTime = `${hours}:${minutes}`;
    cleanTitle = cleanTitle.replace(timeMatch[0], '').trim();
    hasMetadata = true;
  }

  // Detectar data
  if (LOCAL_PATTERNS.today.test(input)) {
    result.dueDate = new Date().toISOString().split('T')[0];
    cleanTitle = cleanTitle.replace(LOCAL_PATTERNS.today, '').trim();
    hasMetadata = true;
  } else if (LOCAL_PATTERNS.tomorrow.test(input)) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    result.dueDate = tomorrow.toISOString().split('T')[0];
    cleanTitle = cleanTitle.replace(LOCAL_PATTERNS.tomorrow, '').trim();
    hasMetadata = true;
  }

  // Detectar dia da semana
  const weekdayMatch = input.match(LOCAL_PATTERNS.weekday);
  if (weekdayMatch) {
    const day = WEEKDAY_MAP[weekdayMatch[1].toLowerCase()];
    if (day !== undefined) {
      const now = new Date();
      const daysUntil = (day - now.getDay() + 7) % 7 || 7;
      const targetDate = new Date(now);
      targetDate.setDate(now.getDate() + daysUntil);
      result.dueDate = targetDate.toISOString().split('T')[0];
      cleanTitle = cleanTitle.replace(weekdayMatch[0], '').trim();
      hasMetadata = true;
    }
  }

  // Detectar recorrência
  if (LOCAL_PATTERNS.daily.test(input)) {
    result.isRecurring = true;
    result.recurrencePreset = 'daily';
    cleanTitle = cleanTitle.replace(LOCAL_PATTERNS.daily, '').trim();
    hasMetadata = true;
  } else if (LOCAL_PATTERNS.weekly.test(input)) {
    result.isRecurring = true;
    result.recurrencePreset = 'weekly';
    cleanTitle = cleanTitle.replace(LOCAL_PATTERNS.weekly, '').trim();
    hasMetadata = true;
  } else if (LOCAL_PATTERNS.monthly.test(input)) {
    result.isRecurring = true;
    result.recurrencePreset = 'monthly';
    cleanTitle = cleanTitle.replace(LOCAL_PATTERNS.monthly, '').trim();
    hasMetadata = true;
  }

  // Detectar prioridade
  if (LOCAL_PATTERNS.urgent.test(input)) {
    result.priority = 'urgent';
    cleanTitle = cleanTitle.replace(LOCAL_PATTERNS.urgent, '').trim();
    hasMetadata = true;
  } else if (LOCAL_PATTERNS.high.test(input)) {
    result.priority = 'high';
    cleanTitle = cleanTitle.replace(LOCAL_PATTERNS.high, '').trim();
    hasMetadata = true;
  }

  // Detectar assignee pelo nome do parceiro
  if (partnerName && input.toLowerCase().includes(partnerName.toLowerCase())) {
    result.assignedTo = 'partner';
    cleanTitle = cleanTitle.replace(new RegExp(partnerName, 'gi'), '').trim();
    hasMetadata = true;
  }

  // Limpar título (remover preposições soltas)
  cleanTitle = cleanTitle
    .replace(/\b(para|for|at|às|às|no|na|em)\b\s*/gi, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[,.\s]+|[,.\s]+$/g, '')
    .trim();

  if (!hasMetadata) return null;

  result.title = cleanTitle || input;
  result.confidence = 0.7;

  return result;
}

/**
 * Parse com AI para casos complexos.
 */
export async function aiParse(
  input: string,
  partnerName: string,
  language: string,
): Promise<ParsedTask> {
  if (!firebaseApp) throw new Error('Firebase not initialized');

  const isPt = language.startsWith('pt');
  const today = new Date().toISOString().split('T')[0];

  const prompt = isPt
    ? `Extrai informação estruturada desta descrição de tarefa doméstica.
Nome do parceiro: ${partnerName}
Data de hoje: ${today}
Input: "${input}"

Responde APENAS com JSON:
{"title":"string","dueDate":"YYYY-MM-DD ou null","dueTime":"HH:mm ou null","assignedTo":"me ou partner ou null","priority":"none|low|medium|high|urgent","isRecurring":bool,"recurrencePreset":"daily|weekly|monthly ou null","categoryHint":"string ou null","confidence":0.0-1.0}

Só inclui campos que tens certeza. Confidence indica a tua confiança geral no parse.`
    : `Extract structured data from this household task description.
Partner name: ${partnerName}
Today's date: ${today}
Input: "${input}"

Respond ONLY with JSON:
{"title":"string","dueDate":"YYYY-MM-DD or null","dueTime":"HH:mm or null","assignedTo":"me or partner or null","priority":"none|low|medium|high|urgent","isRecurring":bool,"recurrencePreset":"daily|weekly|monthly or null","categoryHint":"string or null","confidence":0.0-1.0}

Only include fields you are confident about. Confidence indicates your overall parse confidence.`;

  const ai = getAI(firebaseApp);
  const model = getGenerativeModel(ai, { model: 'gemini-2.5-flash' });

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('No JSON in AI response');

  return JSON.parse(jsonMatch[0]) as ParsedTask;
}

/**
 * Parse completo: tenta local primeiro, depois AI.
 */
export async function parseNaturalLanguage(
  input: string,
  partnerName: string,
  language: string,
): Promise<ParsedTask | null> {
  // Se input tem menos de 4 palavras, provavelmente é simples
  if (input.split(/\s+/).length <= 3) {
    return tryLocalParse(input, partnerName);
  }

  // Tentar parse local
  const localResult = tryLocalParse(input, partnerName);
  if (localResult && localResult.confidence >= 0.7) {
    return localResult;
  }

  // Fallback para AI
  try {
    return await aiParse(input, partnerName, language);
  } catch {
    return localResult; // Se AI falhar, usar resultado local
  }
}
```

### Integração com QuickAdd

```typescript
// Em src/components/QuickAdd.tsx, adicionar:
import { parseNaturalLanguage, type ParsedTask } from '@/src/services/nlParserService';

const [parsedPreview, setParsedPreview] = useState<ParsedTask | null>(null);
const [isParsingNL, setIsParsingNL] = useState(false);

// Debounced NL parse enquanto o user escreve
useEffect(() => {
  if (title.length < 10) {
    setParsedPreview(null);
    return;
  }

  const timer = setTimeout(async () => {
    const result = await parseNaturalLanguage(title, partnerName, language);
    if (result) setParsedPreview(result);
  }, 500); // 500ms debounce

  return () => clearTimeout(timer);
}, [title, partnerName, language]);

// Mostrar preview chips abaixo do input quando há parse
{parsedPreview && (
  <View style={styles.parsedPreview}>
    {parsedPreview.dueDate && (
      <Chip icon="calendar" compact>{parsedPreview.dueDate}</Chip>
    )}
    {parsedPreview.dueTime && (
      <Chip icon="clock-outline" compact>{parsedPreview.dueTime}</Chip>
    )}
    {parsedPreview.assignedTo && (
      <Chip icon="account" compact>
        {parsedPreview.assignedTo === 'partner' ? partnerName : userName}
      </Chip>
    )}
    {parsedPreview.isRecurring && (
      <Chip icon="repeat" compact>{parsedPreview.recurrencePreset}</Chip>
    )}
  </View>
)}
```

---

## 2. Pre-Filtrar Template Catalog (Prioridade 2)

### Conceito
Em vez de enviar TODOS os templates ao AI, filtrar por relevância baseado nas respostas do questionário.

```typescript
// Em src/services/aiTaskService.ts, adicionar:

function buildFilteredCatalog(answers?: QuestionnaireAnswers): string {
  const lines: string[] = [];

  for (const cluster of TASK_TEMPLATE_CLUSTERS) {
    // Filtrar clusters irrelevantes
    if (shouldSkipCluster(cluster, answers)) continue;

    const taskList = cluster.tasks
      .map((t) => `${t.id}: ${t.name} (${t.frequency}, ${t.subtasks.length} subtasks)`)
      .join(' | ');
    lines.push(`[${cluster.icon} ${cluster.name}] ${taskList}`);
  }

  return lines.join('\n');
}

function shouldSkipCluster(
  cluster: { name: string; tags?: string[] },
  answers?: QuestionnaireAnswers,
): boolean {
  if (!answers) return false;

  const name = cluster.name.toLowerCase();

  // Sem filhos? Skip child-related
  if (!answers.hasChildren && (name.includes('child') || name.includes('kid') || name.includes('baby'))) {
    return true;
  }

  // Sem pets? Skip pet-related
  if (!answers.hasPets && (name.includes('pet') || name.includes('dog') || name.includes('cat'))) {
    return true;
  }

  // Sem carro? Skip car-related (se soubermos)
  // Pode adicionar mais filtros conforme o questionário expandir

  return false;
}
```

**Impacto**: Reduz tokens enviados ao AI em ~20-40%, melhora relevância.

---

## 3. AI Task Breakdown (Prioridade 3)

### Conceito
O utilizador seleciona uma tarefa existente e pede ao AI para gerar subtarefas.

```typescript
// src/services/aiTaskService.ts - adicionar:

export async function generateSubtasks(
  task: { title: string; description?: string; categoryName?: string },
  language: string,
): Promise<Array<{ title: string; subtaskType: 'mental' | 'physical'; description: string }>> {
  if (!firebaseApp) throw new Error('Firebase not initialized');

  const isPt = language.startsWith('pt');

  const prompt = isPt
    ? `Gera subtarefas para esta tarefa doméstica:

Tarefa: "${task.title}"
${task.description ? `Descrição: "${task.description}"` : ''}
${task.categoryName ? `Categoria: ${task.categoryName}` : ''}

REGRAS:
- Gera entre 3 e 7 subtarefas práticas e específicas
- Cada subtarefas tem: title (ação clara), subtaskType ("mental" para planear/organizar/decidir, "physical" para executar/limpar/transportar), description (como fazer)
- A primeira subtarefa deve ser a preparação/planeamento (mental)
- As subtarefas devem ser na ordem lógica de execução

Responde APENAS com JSON: {"subtasks": [{"title": "string", "subtaskType": "mental|physical", "description": "string"}]}`
    : `Generate subtasks for this household task:

Task: "${task.title}"
${task.description ? `Description: "${task.description}"` : ''}
${task.categoryName ? `Category: ${task.categoryName}` : ''}

RULES:
- Generate 3 to 7 practical, specific subtasks
- Each subtask has: title (clear action), subtaskType ("mental" for planning/organizing/deciding, "physical" for executing/cleaning/transporting), description (how to do it)
- First subtask should be preparation/planning (mental)
- Subtasks should be in logical execution order

Respond ONLY with JSON: {"subtasks": [{"title": "string", "subtaskType": "mental|physical", "description": "string"}]}`;

  const ai = getAI(firebaseApp);
  const model = getGenerativeModel(ai, { model: 'gemini-2.5-flash' });

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('No JSON in AI response');

  const parsed = JSON.parse(jsonMatch[0]);
  return parsed.subtasks;
}
```

### Botão na UI

```typescript
// Em app/task/[id].tsx, adicionar botão:
{task.subtasks.length === 0 && (
  <Button
    mode="outlined"
    icon="robot-outline"
    onPress={handleGenerateSubtasks}
    loading={isGeneratingSubtasks}
    style={{ marginTop: spacing.md }}
  >
    {t('ai.generateSubtasks')}
  </Button>
)}

const handleGenerateSubtasks = async () => {
  setIsGeneratingSubtasks(true);
  try {
    const subtasks = await generateSubtasks(
      { title: task.title, description: task.description, categoryName },
      language,
    );
    await updateTask(coupleId, task.id, {
      subtasks: subtasks.map((s, i) => ({
        id: `sub-${Date.now()}-${i}`,
        ...s,
        completed: false,
      })),
    });
    haptics.success();
  } catch (err) {
    showToast({ message: t('ai.generateError'), type: 'error' });
  } finally {
    setIsGeneratingSubtasks(false);
  }
};
```

---

## 4. Response Caching (Prioridade 4)

### Conceito
Cachear respostas AI localmente para evitar chamadas repetidas.

```typescript
// src/services/aiTaskService.ts - adicionar:
import { createMMKV } from 'react-native-mmkv';

const aiCache = createMMKV({ id: 'torg-ai-cache' });
const CACHE_TTL = 7 * 24 * 60 * 60 * 1000; // 7 dias

function hashString(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return hash.toString(36);
}

function getCachedResponse(cacheKey: string): AITaskSuggestion[] | null {
  const raw = aiCache.getString(cacheKey);
  if (!raw) return null;

  try {
    const { data, timestamp } = JSON.parse(raw);
    if (Date.now() - timestamp > CACHE_TTL) {
      aiCache.delete(cacheKey);
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

function setCachedResponse(cacheKey: string, data: AITaskSuggestion[]): void {
  aiCache.set(cacheKey, JSON.stringify({ data, timestamp: Date.now() }));
}

// No generateTasks, adicionar cache:
export async function generateTasks(params: GenerateTasksParams): Promise<AITaskSuggestion[]> {
  // Gerar cache key baseado nos inputs
  const cacheKey = `ai_${hashString(JSON.stringify({
    questionnaire: params.questionnaire,
    freeText: params.freeText,
    language: params.language,
    categoryIds: params.categories.map(c => c.id).sort(),
  }))}`;

  // Verificar cache
  const cached = getCachedResponse(cacheKey);
  if (cached) return cached;

  // ... chamada AI normal ...

  // Guardar no cache
  setCachedResponse(cacheKey, resolved);

  return resolved;
}
```

---

## 5. PII Sanitization Melhorada (Prioridade 5)

```typescript
// src/services/aiTaskService.ts - substituir sanitizeInput:

function sanitizeInput(text: string): string {
  return text
    .replace(/[<>]/g, '')                                                    // HTML tags
    .replace(/\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g, '[PHONE]')                  // Telefones
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '[EMAIL]')    // Emails
    .replace(/\b\d{4}[-\s]?\d{4}[-\s]?\d{4}[-\s]?\d{4}\b/g, '[CARD]')     // Cartões
    .replace(/\b\d{9}\b/g, '[NIF]')                                          // NIF português
    .slice(0, 1000)
    .trim();
}

// Também sanitizar nomes nos prompts:
function anonymizeNames(
  prompt: string,
  userName: string,
  partnerName: string,
): string {
  // Usar pseudónimos consistentes
  return prompt
    .replace(new RegExp(userName, 'gi'), 'User A')
    .replace(new RegExp(partnerName, 'gi'), 'User B');
}
```

---

## 6. Few-Shot Examples nos Prompts

Adicionar exemplos ao system prompt para melhorar qualidade:

```typescript
const FEW_SHOT_EXAMPLES = `
EXAMPLE INPUT: "We both work from home, have a dog, clean on Saturdays"
EXAMPLE OUTPUT: {"tasks":[
  {"templateId":"tpl-1-0","priority":"medium","assignedTo":"me","isRecurring":true,"recurrencePreset":"weekly","reasoning":"Weekly cleaning routine"},
  {"templateId":"tpl-2-0","priority":"low","isRecurring":true,"recurrencePreset":"daily","reasoning":"Daily pet care"},
  {"title":"Organize home office supplies","priority":"low","isRecurring":true,"recurrencePreset":"monthly","subtasks":[{"title":"Check printer ink levels","subtaskType":"mental","description":"Verify printer cartridge levels"},{"title":"Restock desk supplies","subtaskType":"physical","description":"Replace pens, paper, sticky notes"}],"reasoning":"Work-from-home office maintenance"}
]}`;

// Adicionar ao prompt antes do TEMPLATE CATALOG
```

---

## 7. Negative Instructions no Prompt

```typescript
const NEGATIVE_INSTRUCTIONS = `
DO NOT:
- Suggest more than 3 daily tasks to the same person
- Assign all mental-load tasks to one partner
- Create tasks without clear, actionable titles
- Suggest tasks irrelevant to the household context
- Generate duplicate tasks that overlap with existing templates
- Create more than 30 tasks total
- Include personal information in task titles
`;

// Adicionar ao system prompt
```

---

## 8. Store & Learn from Task Acceptance

### Data Model

```typescript
// src/types/index.ts - adicionar:
export interface AIPreferences {
  acceptedTemplateIds: string[];
  rejectedTemplateIds: string[];
  preferredCategories: Record<string, 'me' | 'partner'>;
  lastQuestionnaire?: QuestionnaireAnswers;
  lastGeneratedAt?: Date;
}
```

### Firestore Storage

```typescript
// src/services/aiPreferencesService.ts
import { doc, getDoc, setDoc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';
import { db } from './firebase';
import type { AIPreferences } from '@/src/types';

const prefsRef = (coupleId: string) =>
  doc(db, 'couples', coupleId, 'settings', 'aiPreferences');

export async function getAIPreferences(coupleId: string): Promise<AIPreferences | null> {
  const snap = await getDoc(prefsRef(coupleId));
  return snap.exists() ? (snap.data() as AIPreferences) : null;
}

export async function trackTaskAccepted(coupleId: string, templateId: string): Promise<void> {
  await setDoc(prefsRef(coupleId), {
    acceptedTemplateIds: arrayUnion(templateId),
  }, { merge: true });
}

export async function trackTaskRejected(coupleId: string, templateId: string): Promise<void> {
  await setDoc(prefsRef(coupleId), {
    rejectedTemplateIds: arrayUnion(templateId),
  }, { merge: true });
}

export async function saveQuestionnaire(
  coupleId: string,
  answers: QuestionnaireAnswers,
): Promise<void> {
  await setDoc(prefsRef(coupleId), {
    lastQuestionnaire: answers,
    lastGeneratedAt: new Date(),
  }, { merge: true });
}
```

### Usar Preferências no Prompt

```typescript
// Em generateTasks, adicionar ao prompt:
const prefs = await getAIPreferences(coupleId);
if (prefs) {
  parts.push(
    '',
    isPt ? 'PREFERÊNCIAS APRENDIDAS:' : 'LEARNED PREFERENCES:',
  );

  if (prefs.rejectedTemplateIds.length > 0) {
    parts.push(
      isPt
        ? `Templates REJEITADOS (não sugerir): ${prefs.rejectedTemplateIds.join(', ')}`
        : `REJECTED templates (do not suggest): ${prefs.rejectedTemplateIds.join(', ')}`,
    );
  }

  if (prefs.acceptedTemplateIds.length > 0) {
    parts.push(
      isPt
        ? `Templates ACEITES (similares são bons): ${prefs.acceptedTemplateIds.slice(-10).join(', ')}`
        : `ACCEPTED templates (similar ones are good): ${prefs.acceptedTemplateIds.slice(-10).join(', ')}`,
    );
  }
}
```

---

## 9. Workload Balance Analysis (AI-Powered)

```typescript
// src/services/aiTaskService.ts - adicionar:

export interface WorkloadInsight {
  summary: string;
  userHours: number;
  partnerHours: number;
  mentalLoadBalance: string;  // "balanced" | "user_heavy" | "partner_heavy"
  suggestions: string[];
}

export async function analyzeWorkload(
  tasks: Array<{ title: string; assignedTo?: string; subtasks: Array<{ subtaskType: string }> }>,
  userName: string,
  partnerName: string,
  language: string,
): Promise<WorkloadInsight> {
  if (!firebaseApp) throw new Error('Firebase not initialized');

  const isPt = language.startsWith('pt');
  const userTasks = tasks.filter(t => t.assignedTo === 'user');
  const partnerTasks = tasks.filter(t => t.assignedTo === 'partner');

  const prompt = isPt
    ? `Analisa a distribuição de tarefas domésticas deste casal esta semana:

Tarefas de User A (${userName}): ${userTasks.length} tarefas
- Mental: ${userTasks.reduce((sum, t) => sum + t.subtasks.filter(s => s.subtaskType === 'mental').length, 0)} subtarefas mentais
- Physical: ${userTasks.reduce((sum, t) => sum + t.subtasks.filter(s => s.subtaskType === 'physical').length, 0)} subtarefas físicas

Tarefas de User B (${partnerName}): ${partnerTasks.length} tarefas
- Mental: ${partnerTasks.reduce((sum, t) => sum + t.subtasks.filter(s => s.subtaskType === 'mental').length, 0)} subtarefas mentais
- Physical: ${partnerTasks.reduce((sum, t) => sum + t.subtasks.filter(s => s.subtaskType === 'physical').length, 0)} subtarefas físicas

Tarefas sem assignar: ${tasks.filter(t => !t.assignedTo).length}

Responde com JSON:
{"summary":"frase curta e positiva sobre o equilíbrio","userHours":number,"partnerHours":number,"mentalLoadBalance":"balanced|user_heavy|partner_heavy","suggestions":["sugestão 1","sugestão 2"]}`
    : `Analyze this couple's household task distribution this week... (EN version)`;

  const ai = getAI(firebaseApp);
  const model = getGenerativeModel(ai, { model: 'gemini-2.5-flash' });
  const result = await model.generateContent(prompt);
  const text = result.response.text();
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('No JSON in AI response');

  return JSON.parse(jsonMatch[0]) as WorkloadInsight;
}
```

---

## 10. Custo Estimado por Feature

| Feature | Chamadas AI/mês (est.) | Custo/mês |
|---------|----------------------|-----------|
| NL Quick-Add | ~100/user | ~$0.05 |
| Task Generation (wizard) | ~5/user | ~$0.01 |
| AI Task Breakdown | ~20/user | ~$0.02 |
| Workload Analysis | ~4/user (semanal) | ~$0.01 |
| Total por utilizador | ~129/user | ~$0.09 |
| 1000 utilizadores | ~129K calls | ~$90 |

**Com cache**: Redução de ~40-60%, ficando em ~$40-55/mês para 1000 utilizadores.

---

## Ordem de Implementação

| # | Feature | Tempo | Impacto |
|---|---------|-------|---------|
| 1 | PII Sanitization melhorada | 15 min | Segurança |
| 2 | Few-shot examples + negative instructions | 20 min | Qualidade AI |
| 3 | Pre-filtrar template catalog | 30 min | Performance/Custo |
| 4 | Response caching com MMKV | 30 min | Performance/Custo |
| 5 | NL Quick-Add (local parser) | 1h | UX |
| 6 | NL Quick-Add (AI fallback) | 30 min | UX |
| 7 | Store/Learn preferences | 45 min | Qualidade AI |
| 8 | AI Task Breakdown | 45 min | Feature |
| 9 | Workload Balance Analysis | 1h | Feature |

**Total**: ~5.5 horas para todas as melhorias AI
