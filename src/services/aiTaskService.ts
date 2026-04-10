import { z } from 'zod';
import { getAI, getGenerativeModel } from 'firebase/ai';
import { createSafeStorage } from '@/src/utils/storage';
import firebaseApp from './firebase';
import { TASK_TEMPLATE_CLUSTERS } from '@/src/data/householdTemplates';
import {
  TASK_NAMES_PT,
  SUBTASK_TITLES_PT,
  SUBTASK_DESCRIPTIONS_PT,
} from '@/src/data/householdTemplatesPt';
import type { Category } from '@/src/types';
import {
  aiResponseSchema,
  type AITaskSuggestion,
  type QuestionnaireAnswers,
} from '@/src/validation/aiSchemas';

// MMKV cache for AI responses (24h TTL)
const aiCache = createSafeStorage({ id: 'dueit-ai-cache' });
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

function getCached<T>(key: string): T | null {
  const raw = aiCache.getString(key);
  if (!raw) return null;
  try {
    const entry: CacheEntry<T> = JSON.parse(raw);
    if (Date.now() - entry.timestamp > CACHE_TTL) {
      aiCache.delete(key);
      return null;
    }
    return entry.data;
  } catch {
    return null;
  }
}

function setCache<T>(key: string, data: T): void {
  aiCache.set(key, JSON.stringify({ data, timestamp: Date.now() }));
}

function cacheKey(prefix: string, input: string): string {
  // Simple hash for cache key
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = ((hash << 5) - hash + input.charCodeAt(i)) | 0;
  }
  return `${prefix}_${hash}`;
}

// Build a compact catalog of all available templates for the AI prompt.
function buildTemplateCatalog(): string {
  const lines: string[] = [];
  for (const cluster of TASK_TEMPLATE_CLUSTERS) {
    if (cluster.tasks.length === 0) continue;

    const taskList = cluster.tasks
      .map((t) => `${t.id}: ${t.name} (${t.frequency}, ${t.subtasks.length} subtasks)`)
      .join(' | ');
    lines.push(`[${cluster.icon} ${cluster.name}] ${taskList}`);
  }
  return lines.join('\n');
}

// Lazily cached template catalog
let _cachedCatalog: string | null = null;

function getTemplateCatalog(): string {
  if (_cachedCatalog) return _cachedCatalog;
  _cachedCatalog = buildTemplateCatalog();
  return _cachedCatalog;
}

const SYSTEM_PROMPT_PT = `És um assistente de organização doméstica para casais. Geras tarefas estruturadas em JSON com base na descrição da rotina familiar.

REGRA PRINCIPAL - PRIORIDADE A TEMPLATES:
- Tens uma base de dados de templates de tarefas domésticas (CATÁLOGO abaixo)
- PRIMEIRO procura no catálogo templates que correspondam ao que o utilizador precisa
- Para templates encontrados, usa templateId com o ID exato (ex: "tpl-1-0") e NÃO incluas subtasks (serão carregadas automaticamente)
- SÓ cria tarefas novas (sem templateId) se NÃO existir template adequado
- Para tarefas novas, TODAS as subtarefas DEVEM ter description detalhada explicando o que fazer

REGRAS GERAIS:
- Responde APENAS com JSON válido, sem markdown nem texto extra
- Cada tarefa deve ter título claro e conciso em português
- Usa categoryId APENAS dos IDs fornecidos, ou omite o campo
- Para tarefas recorrentes, define isRecurring: true e recurrencePreset adequado
- Para dias específicos da semana, usa recurrencePreset: "custom" com recurrenceDaysOfWeek (0=Dom, 1=Seg, ..., 6=Sáb) e customFrequency: "weekly"
- assignedTo: "me" para o utilizador, "partner" para o parceiro/a, ou omite para qualquer um
- dueTime no formato "HH:mm" (24h) quando aplicável
- Subtarefas com subtaskType: "mental" (planear, organizar, decidir) ou "physical" (executar, limpar, transportar)
- Prioridade: "none", "low", "medium", "high", "urgent"
- reasoning: frase curta a explicar porque sugeriste esta tarefa
- Gera entre 1 e 30 tarefas relevantes

INSTRUÇÕES NEGATIVAS (NUNCA violar):
- NÃO atribuas mais de 3 tarefas diárias à mesma pessoa
- NÃO cries tarefas que impliquem desequilíbrio de carga mental (ex: todo o planeamento/organização para uma só pessoa)
- NÃO geres tarefas com descrições vagas como "ajudar em casa" ou "fazer coisas"
- NÃO sugiras tarefas que possam ser consideradas controladoras ou condescendentes
- NÃO repitas tarefas que já existam na lista do utilizador (ver TAREFAS EXISTENTES abaixo, se fornecido)`;

const SYSTEM_PROMPT_EN = `You are a household organization assistant for couples. Generate structured JSON tasks based on the family routine description.

MAIN RULE - TEMPLATES FIRST:
- You have a database of household task templates (CATALOG below)
- FIRST search the catalog for templates that match the user's needs
- For matching templates, use templateId with the exact ID (e.g., "tpl-1-0") and do NOT include subtasks (they will be loaded automatically)
- ONLY create new tasks (without templateId) if NO suitable template exists
- For new tasks, ALL subtasks MUST have a detailed description explaining what to do

GENERAL RULES:
- Respond ONLY with valid JSON, no markdown or extra text
- Each task must have a clear, concise title in English
- Use categoryId ONLY from the provided IDs, or omit the field
- For recurring tasks, set isRecurring: true and appropriate recurrencePreset
- For specific weekdays, use recurrencePreset: "custom" with recurrenceDaysOfWeek (0=Sun, 1=Mon, ..., 6=Sat) and customFrequency: "weekly"
- assignedTo: "me" for the user, "partner" for their partner, or omit for anyone
- dueTime in "HH:mm" (24h) format when applicable
- Subtasks with subtaskType: "mental" (plan, organize, decide) or "physical" (execute, clean, transport)
- Priority: "none", "low", "medium", "high", "urgent"
- reasoning: short sentence explaining why you suggested this task
- Generate between 1 and 30 relevant tasks

NEGATIVE INSTRUCTIONS (NEVER violate):
- Do NOT assign more than 3 daily tasks to the same person
- Do NOT create tasks that imply mental-load imbalance (e.g., all planning/organizing to one person)
- Do NOT generate tasks with vague descriptions like "help around the house"
- Do NOT suggest tasks that could be considered controlling or patronizing
- Do NOT repeat tasks that already exist in the user's task list (see EXISTING TASKS below, if provided)`;

const OUTPUT_SCHEMA = `{
  "tasks": [
    {
      "templateId": "string (optional - exact template ID like 'tpl-1-0' when matching a template from the catalog)",
      "title": "string (for new tasks only, ignored when templateId is set)",
      "categoryId": "string (optional)",
      "priority": "none|low|medium|high|urgent",
      "assignedTo": "me|partner (optional)",
      "dueTime": "HH:mm (optional)",
      "isRecurring": true/false,
      "recurrencePreset": "daily|every2days|every3days|weekly|monthly|yearly|custom (optional)",
      "recurrenceDaysOfWeek": [0-6] (optional, for custom),
      "customFrequency": "daily|weekly|monthly (optional, for custom)",
      "subtasks": [{ "title": "string", "subtaskType": "mental|physical", "description": "string (REQUIRED for new tasks)" }],
      "reasoning": "string (optional)"
    }
  ]
}`;

function buildCategoryContext(categories: Category[]): string {
  if (categories.length === 0) return 'No categories available.';
  return categories.map((c) => `- ${c.id}: ${c.icon} ${c.name}`).join('\n');
}

function buildQuestionnaireContext(answers: QuestionnaireAnswers, isPt: boolean): string {
  const lines: string[] = [];

  if (answers.hasChildren && answers.children.length > 0) {
    const ages = answers.children.map((c) => c.ageGroup).join(', ');
    lines.push(
      isPt
        ? `Filhos: ${answers.children.length} (${ages})`
        : `Children: ${answers.children.length} (${ages})`,
    );
  }

  if (answers.hasPets && answers.petTypes.length > 0) {
    lines.push(
      isPt ? `Animais: ${answers.petTypes.join(', ')}` : `Pets: ${answers.petTypes.join(', ')}`,
    );
  }

  if (answers.workSetup) {
    const workLabels: Record<string, [string, string]> = {
      both_office: ['Ambos trabalham no escritório', 'Both work at office'],
      one_home: ['Um trabalha em casa', 'One works from home'],
      both_home: ['Ambos trabalham em casa', 'Both work from home'],
    };
    const [pt, en] = workLabels[answers.workSetup] ?? ['', ''];
    if (pt) lines.push(isPt ? `Trabalho: ${pt}` : `Work: ${en}`);
  }

  if (answers.cooking) {
    const cookLabels: Record<string, [string, string]> = {
      me: ['Eu cozinho', 'I cook'],
      partner: ['Parceiro/a cozinha', 'Partner cooks'],
      both: ['Ambos cozinham', 'Both cook'],
      alternate: ['Alternamos', 'We alternate'],
    };
    const [pt, en] = cookLabels[answers.cooking] ?? ['', ''];
    if (pt) lines.push(isPt ? `Cozinha: ${pt}` : `Cooking: ${en}`);
  }

  if (answers.specialMealNights) {
    lines.push(
      isPt
        ? `Refeições especiais: ${answers.specialMealNights}`
        : `Special meals: ${answers.specialMealNights}`,
    );
  }

  const dayNames = isPt
    ? ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']
    : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  if (answers.cleaningDay !== null) {
    lines.push(
      isPt
        ? `Dia de limpeza: ${dayNames[answers.cleaningDay]}`
        : `Cleaning day: ${dayNames[answers.cleaningDay]}`,
    );
  }
  if (answers.cleaningFrequency) {
    lines.push(
      isPt
        ? `Frequência limpeza: ${answers.cleaningFrequency}`
        : `Cleaning frequency: ${answers.cleaningFrequency}`,
    );
  }

  if (answers.shoppingDay !== null) {
    lines.push(
      isPt
        ? `Dia de compras: ${dayNames[answers.shoppingDay]}`
        : `Shopping day: ${dayNames[answers.shoppingDay]}`,
    );
  }
  if (answers.shoppingFrequency) {
    lines.push(
      isPt
        ? `Frequência compras: ${answers.shoppingFrequency}`
        : `Shopping frequency: ${answers.shoppingFrequency}`,
    );
  }

  if (answers.kidsActivities) {
    lines.push(
      isPt
        ? `Atividades dos filhos: ${answers.kidsActivities}`
        : `Kids activities: ${answers.kidsActivities}`,
    );
  }

  if (answers.housingType) {
    const housingLabels: Record<string, [string, string]> = {
      apartment: ['Apartamento', 'Apartment'],
      house: ['Moradia sem jardim', 'House without garden'],
      house_garden: ['Moradia com jardim', 'House with garden'],
    };
    const [pt, en] = housingLabels[answers.housingType] ?? ['', ''];
    if (pt) lines.push(isPt ? `Habitação: ${pt}` : `Housing: ${en}`);
  }

  if (answers.hasCar) {
    lines.push(isPt ? 'Tem carro (incluir manutenção auto)' : 'Has car (include car maintenance)');
  }

  if (answers.laundryFrequency) {
    const laundryLabels: Record<string, [string, string]> = {
      daily: ['Diária', 'Daily'],
      every2days: ['A cada 2 dias', 'Every 2 days'],
      weekly: ['Semanal', 'Weekly'],
    };
    const [pt, en] = laundryLabels[answers.laundryFrequency] ?? ['', ''];
    if (pt) lines.push(isPt ? `Roupa: ${pt}` : `Laundry: ${en}`);
  }

  if (answers.financialAdmin) {
    const finLabels: Record<string, [string, string]> = {
      me: ['Eu trato das finanças', 'I manage finances'],
      partner: ['Parceiro/a trata das finanças', 'Partner manages finances'],
      both: ['Ambos tratam das finanças', 'Both manage finances'],
    };
    const [pt, en] = finLabels[answers.financialAdmin] ?? ['', ''];
    if (pt) lines.push(isPt ? `Finanças: ${pt}` : `Finances: ${en}`);
  }

  if (answers.hasElderly) {
    lines.push(isPt ? 'Cuida de idosos/pais' : 'Cares for elderly parents');
    if (answers.elderlyDetails) {
      lines.push(
        isPt
          ? `Detalhes idosos: ${answers.elderlyDetails}`
          : `Elderly details: ${answers.elderlyDetails}`,
      );
    }
  }

  if (answers.healthCheckups) {
    lines.push(isPt ? 'Quer lembretes de check-ups médicos' : 'Wants medical checkup reminders');
  }

  if (answers.digitalManagement) {
    lines.push(
      isPt
        ? 'Quer gestão digital (passwords, backups, subscrições)'
        : 'Wants digital management (passwords, backups, subscriptions)',
    );
  }

  if (answers.hasReligiousPractice) {
    lines.push(isPt ? 'Tem prática religiosa/espiritual' : 'Has religious/spiritual practice');
  }

  if (answers.otherRoutines) {
    lines.push(
      isPt
        ? `Outras rotinas: ${answers.otherRoutines}`
        : `Other routines: ${answers.otherRoutines}`,
    );
  }

  return lines.join('\n');
}

/** Extracts the outermost JSON object from text using balanced-braces matching. */
function extractJsonObject(text: string): string | null {
  const start = text.indexOf('{');
  if (start === -1) return null;
  let depth = 0;
  for (let i = start; i < text.length; i++) {
    if (text[i] === '{') depth++;
    else if (text[i] === '}') depth--;
    if (depth === 0) return text.slice(start, i + 1);
  }
  return null;
}

// PII patterns to strip from user input before sending to AI
const PII_PATTERNS = [
  /\b[\w.+-]+@[\w-]+\.[\w.-]+\b/g, // email
  /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g, // phone
  /\b\d{3}[-.]?\d{2}[-.]?\d{4}\b/g, // SSN-like
  /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, // card numbers
  /\b\d{9}\b/g, // Portuguese NIF (tax identification number)
];

// Rate limiting: max 10 AI calls per 5-minute window (ring buffer — O(1) amortized)
const AI_RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000;
const AI_RATE_LIMIT_MAX_CALLS = 10;
const _aiCallRing = new Int32Array(AI_RATE_LIMIT_MAX_CALLS); // timestamps stored as delta from _ringEpoch
let _ringHead = 0;
let _ringSize = 0;
let _ringEpoch = 0; // set on first call to keep Int32 values small

/** Resets the rate limiter (for testing only). */
export function _resetAIRateLimit(): void {
  _ringHead = 0;
  _ringSize = 0;
  _ringEpoch = 0;
}

function checkAIRateLimit(): void {
  const now = Date.now();
  if (_ringEpoch === 0) _ringEpoch = now;
  const nowDelta = now - _ringEpoch;

  // Evict expired entries from the tail of the ring
  while (_ringSize > 0) {
    const tailIdx = (_ringHead - _ringSize + AI_RATE_LIMIT_MAX_CALLS) % AI_RATE_LIMIT_MAX_CALLS;
    if (nowDelta - _aiCallRing[tailIdx] > AI_RATE_LIMIT_WINDOW_MS) {
      _ringSize--;
    } else {
      break;
    }
  }

  if (_ringSize >= AI_RATE_LIMIT_MAX_CALLS) {
    throw new Error('AI_RATE_LIMIT_EXCEEDED');
  }

  _aiCallRing[_ringHead] = nowDelta;
  _ringHead = (_ringHead + 1) % AI_RATE_LIMIT_MAX_CALLS;
  _ringSize++;
}

function sanitizeInput(text: string): string {
  // Truncate FIRST to prevent DoS via large string regex processing
  let cleaned = text.slice(0, 2000);
  cleaned = cleaned.replace(/[<>{}]/g, '');
  for (const pattern of PII_PATTERNS) {
    cleaned = cleaned.replace(pattern, '[REDACTED]');
  }
  return cleaned.slice(0, 1000).trim();
}

export interface GenerateTasksParams {
  freeText?: string;
  questionnaire?: QuestionnaireAnswers;
  categories: Category[];
  userName: string;
  partnerName: string;
  language: string;
  existingTaskTitles?: string[];
}

// Module-level cached template map (built once)
const _templateMap = new Map<string, (typeof TASK_TEMPLATE_CLUSTERS)[0]['tasks'][0]>();
for (const cluster of TASK_TEMPLATE_CLUSTERS) {
  for (const t of cluster.tasks) {
    _templateMap.set(t.id, t);
  }
}

/** Resolve templateId references: replace AI suggestion with full template data including subtasks. */
function resolveTemplates(tasks: AITaskSuggestion[], isPt: boolean): AITaskSuggestion[] {
  const templateMap = _templateMap;

  return tasks.map((task) => {
    if (!task.templateId) return task;

    const template = templateMap.get(task.templateId);
    if (!template) return task;

    const title = isPt && TASK_NAMES_PT[template.id] ? TASK_NAMES_PT[template.id] : template.name;

    const subtasks = template.subtasks.map((st) => ({
      title: isPt && SUBTASK_TITLES_PT[st.title] ? SUBTASK_TITLES_PT[st.title] : st.title,
      subtaskType: st.type,
      description:
        isPt && SUBTASK_DESCRIPTIONS_PT[st.description]
          ? SUBTASK_DESCRIPTIONS_PT[st.description]
          : st.description,
    }));

    return {
      ...task,
      title,
      priority: task.priority || template.suggestedPriority,
      subtasks,
    };
  });
}

// ---------------------------------------------------------------------------
// Deterministic template matching (offline fallback for questionnaire)
// Maps structured questionnaire signals → relevant cluster IDs
// ---------------------------------------------------------------------------

// Clusters that always apply to any household
const UNIVERSAL_CLUSTER_IDS = [1, 7, 8, 9, 10, 11, 12, 13, 15, 18, 20, 21, 23, 24, 25];

interface ClusterRule {
  clusterIds: number[];
  match: (a: QuestionnaireAnswers) => boolean;
}

const QUESTIONNAIRE_RULES: ClusterRule[] = [
  // Children-related clusters
  { clusterIds: [2, 3, 4, 5, 6, 31, 33], match: (a) => a.hasChildren && a.children.length > 0 },
  // Teenager-specific
  {
    clusterIds: [32],
    match: (a) => a.hasChildren && a.children.some((c) => c.ageGroup === 'teen'),
  },
  // Baby/newborn-specific
  {
    clusterIds: [27],
    match: (a) => a.hasChildren && a.children.some((c) => c.ageGroup === 'baby'),
  },
  // Pets
  { clusterIds: [16], match: (a) => a.hasPets && a.petTypes.length > 0 },
  // Work from home
  { clusterIds: [34], match: (a) => a.workSetup === 'one_home' || a.workSetup === 'both_home' },
  // Car
  { clusterIds: [19], match: (a) => a.hasCar },
  // Garden (house with garden)
  { clusterIds: [23], match: (a) => a.housingType === 'house_garden' },
  // Elderly care
  { clusterIds: [36], match: (a) => a.hasElderly },
  // Health checkups
  { clusterIds: [14], match: (a) => a.healthCheckups },
  // Digital management
  { clusterIds: [17], match: (a) => a.digitalManagement },
  // Religious practice
  { clusterIds: [38], match: (a) => a.hasReligiousPractice },
  // Social & hospitality (always relevant for couples)
  { clusterIds: [22, 28], match: () => true },
];

/**
 * Deterministic template matching based on structured questionnaire answers.
 * Used as offline fallback when AI is unavailable.
 * Only processes structured fields; free-text fields are ignored.
 */
export function matchTemplatesByQuestionnaire(
  answers: QuestionnaireAnswers,
  language: string,
  categories?: Category[],
): AITaskSuggestion[] {
  const isPt = language.startsWith('pt');

  // Collect matching cluster IDs
  const matchedIds = new Set<number>(UNIVERSAL_CLUSTER_IDS);
  for (const rule of QUESTIONNAIRE_RULES) {
    if (rule.match(answers)) {
      for (const id of rule.clusterIds) matchedIds.add(id);
    }
  }

  // Build category set for filtering
  const categoryIds = categories ? new Set(categories.map((c) => c.id)) : null;

  // Select up to 2 representative tasks per matched cluster
  const suggestions: AITaskSuggestion[] = [];
  for (const cluster of TASK_TEMPLATE_CLUSTERS) {
    if (!matchedIds.has(cluster.id)) continue;

    const selected = cluster.tasks.slice(0, 2);
    for (const template of selected) {
      const title = isPt && TASK_NAMES_PT[template.id] ? TASK_NAMES_PT[template.id] : template.name;

      const subtasks = template.subtasks.map((st) => ({
        title: isPt && SUBTASK_TITLES_PT[st.title] ? SUBTASK_TITLES_PT[st.title] : st.title,
        subtaskType: st.type,
        description:
          isPt && SUBTASK_DESCRIPTIONS_PT[st.description]
            ? SUBTASK_DESCRIPTIONS_PT[st.description]
            : st.description,
      }));

      // Map template recurrence to suggestion format
      const recurrenceMap: Record<string, string> = {
        daily: 'daily',
        weekly: 'weekly',
        monthly: 'monthly',
        yearly: 'yearly',
      };

      suggestions.push({
        templateId: template.id,
        title,
        priority: template.suggestedPriority,
        isRecurring: template.suggestedRecurrence !== null,
        recurrencePreset: template.suggestedRecurrence
          ? (recurrenceMap[template.suggestedRecurrence] as AITaskSuggestion['recurrencePreset'])
          : undefined,
        subtasks,
        categoryId: undefined,
      });
    }
  }

  // Filter invalid categoryIds if categories provided
  if (categoryIds) {
    return suggestions.map((s) => ({
      ...s,
      categoryId: s.categoryId && categoryIds.has(s.categoryId) ? s.categoryId : undefined,
    }));
  }

  return suggestions;
}

export async function generateTasks(params: GenerateTasksParams): Promise<AITaskSuggestion[]> {
  if (!firebaseApp) throw new Error('Firebase not initialized');
  checkAIRateLimit();

  const isPt = params.language.startsWith('pt');
  const systemPrompt = isPt ? SYSTEM_PROMPT_PT : SYSTEM_PROMPT_EN;

  const parts: string[] = [
    systemPrompt,
    '',
    isPt ? 'ESQUEMA DE SAÍDA:' : 'OUTPUT SCHEMA:',
    OUTPUT_SCHEMA,
    '',
    isPt
      ? 'CATÁLOGO DE TEMPLATES (usa templateId quando aplicável):'
      : 'TEMPLATE CATALOG (use templateId when applicable):',
    getTemplateCatalog(),
    '',
    isPt ? 'CATEGORIAS DISPONÍVEIS:' : 'AVAILABLE CATEGORIES:',
    buildCategoryContext(params.categories),
    '',
    isPt
      ? `UTILIZADOR: ${sanitizeInput(params.userName)}`
      : `USER: ${sanitizeInput(params.userName)}`,
    isPt
      ? `PARCEIRO/A: ${sanitizeInput(params.partnerName)}`
      : `PARTNER: ${sanitizeInput(params.partnerName)}`,
    isPt
      ? `DATA DE HOJE: ${new Date().toISOString().split('T')[0]}`
      : `TODAY: ${new Date().toISOString().split('T')[0]}`,
  ];

  if (params.questionnaire) {
    const ctx = buildQuestionnaireContext(params.questionnaire, isPt);
    if (ctx) {
      parts.push('', isPt ? 'CONTEXTO DO QUESTIONÁRIO:' : 'QUESTIONNAIRE CONTEXT:', ctx);
    }
  }

  // Few-shot example
  parts.push(
    '',
    isPt ? 'EXEMPLO DE RESPOSTA:' : 'EXAMPLE RESPONSE:',
    `{"tasks":[{"templateId":"tpl-1-0","priority":"medium","isRecurring":true,"recurrencePreset":"weekly","assignedTo":"me"},{"title":"${isPt ? 'Organizar armário da entrada' : 'Organize entryway closet'}","priority":"low","isRecurring":false,"subtasks":[{"title":"${isPt ? 'Retirar tudo' : 'Remove everything'}","subtaskType":"physical","description":"${isPt ? 'Tirar todos os itens do armário' : 'Take all items out of closet'}"}],"reasoning":"${isPt ? 'Manter organização' : 'Maintain organization'}"}]}`,
  );

  if (params.existingTaskTitles && params.existingTaskTitles.length > 0) {
    const titles = params.existingTaskTitles.slice(0, 50).join(', ');
    parts.push(
      '',
      isPt ? 'TAREFAS EXISTENTES (NÃO repetir):' : 'EXISTING TASKS (do NOT repeat):',
      titles,
    );
  }

  if (params.freeText) {
    parts.push(
      '',
      isPt ? 'DESCRIÇÃO DO UTILIZADOR:' : 'USER DESCRIPTION:',
      sanitizeInput(params.freeText),
    );
  }

  const fullPrompt = parts.join('\n');

  // Check cache first
  const key = cacheKey('gen', fullPrompt);
  const cached = getCached<AITaskSuggestion[]>(key);
  if (cached) return cached;

  const ai = getAI(firebaseApp);
  const model = getGenerativeModel(ai, { model: 'gemini-2.5-flash' });

  const result = await model.generateContent(fullPrompt);
  const text = result.response.text();

  // Extract the outermost JSON object from response (handle markdown code blocks)
  // Use a balanced-braces approach to avoid matching incomplete objects
  const jsonMatch = extractJsonObject(text);
  if (!jsonMatch) throw new Error('No JSON found in AI response');

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonMatch);
  } catch {
    throw new Error('Invalid JSON in AI response');
  }
  const validated = aiResponseSchema.parse(parsed);

  // Resolve template references and filter invalid categoryIds
  const categoryIds = new Set(params.categories.map((c) => c.id));
  const resolved = resolveTemplates(validated.tasks, isPt);

  const final = resolved.map((task) => ({
    ...task,
    categoryId: task.categoryId && categoryIds.has(task.categoryId) ? task.categoryId : undefined,
  }));

  setCache(key, final);
  return final;
}

export interface SubtaskSuggestion {
  title: string;
  description: string;
  subtaskType: 'mental' | 'physical';
}

/**
 * Generates subtask suggestions for a given task title/description using AI.
 */
export async function generateSubtasks(
  taskTitle: string,
  taskDescription: string | undefined,
  language: string,
): Promise<SubtaskSuggestion[]> {
  if (!firebaseApp) throw new Error('Firebase not initialized');
  checkAIRateLimit();

  const isPt = language.startsWith('pt');
  const prompt = isPt
    ? `Gera subtarefas detalhadas para a tarefa: "${sanitizeInput(taskTitle)}"${taskDescription ? `\nDescrição: ${sanitizeInput(taskDescription)}` : ''}

Responde APENAS com JSON: {"subtasks": [{"title": "string", "description": "string", "subtaskType": "mental|physical"}]}
Gera entre 2 e 8 subtarefas. Cada subtarefa deve ter description explicando o que fazer.`
    : `Generate detailed subtasks for the task: "${sanitizeInput(taskTitle)}"${taskDescription ? `\nDescription: ${sanitizeInput(taskDescription)}` : ''}

Respond ONLY with JSON: {"subtasks": [{"title": "string", "description": "string", "subtaskType": "mental|physical"}]}
Generate between 2 and 8 subtasks. Each subtask must have a description explaining what to do.`;

  // Check cache
  const key = cacheKey('sub', prompt);
  const cached = getCached<SubtaskSuggestion[]>(key);
  if (cached) return cached;

  const ai = getAI(firebaseApp);
  const model = getGenerativeModel(ai, { model: 'gemini-2.5-flash' });

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  const jsonStr = extractJsonObject(text);
  if (!jsonStr) throw new Error('No JSON found in AI response');

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonStr);
  } catch {
    throw new Error('Invalid JSON in AI response');
  }
  // Validate AI response with Zod
  const subtaskResponseSchema = z.object({
    subtasks: z
      .array(
        z.object({
          title: z.string().min(1).max(200),
          description: z.string().max(500).default(''),
          subtaskType: z.enum(['mental', 'physical']),
        }),
      )
      .max(8),
  });
  const validated = subtaskResponseSchema.parse(parsed);
  const subtasks = validated.subtasks;

  setCache(key, subtasks);
  return subtasks;
}

export interface WorkloadBreakdown {
  user: number;
  partner: number;
  balanceScore: number; // 0-100, 100 = perfectly balanced
}

export interface WorkloadAnalysis {
  totalTasks: number;
  userTasks: number;
  partnerTasks: number;
  balanceScore: number; // 0-100, 100 = perfectly balanced
  suggestion: string;
  mental: WorkloadBreakdown;
  physical: WorkloadBreakdown;
}

// Deterministic suggestion messages based on balance score ranges
const WORKLOAD_SUGGESTIONS_PT: Record<string, string> = {
  empty: 'Ainda não há tarefas. Comecem a adicionar!',
  balanced: 'Distribuição equilibrada!',
  slight: 'Ligeiro desequilíbrio. Considerem redistribuir algumas tarefas.',
  moderate: 'Desequilíbrio moderado. Tentem dividir melhor as tarefas.',
  heavy: 'Desequilíbrio significativo. Redistribuam as tarefas para mais equilíbrio.',
  extreme: 'Distribuição muito desigual. Uma pessoa está sobrecarregada.',
};

const WORKLOAD_SUGGESTIONS_EN: Record<string, string> = {
  empty: 'No tasks yet. Start adding some!',
  balanced: 'Balanced distribution!',
  slight: 'Slight imbalance. Consider redistributing some tasks.',
  moderate: 'Moderate imbalance. Try to split tasks more evenly.',
  heavy: 'Significant imbalance. Redistribute tasks for better balance.',
  extreme: 'Very uneven distribution. One person is overloaded.',
};

function getWorkloadSuggestionKey(balanceScore: number, totalTasks: number): string {
  if (totalTasks === 0) return 'empty';
  if (balanceScore >= 80) return 'balanced';
  if (balanceScore >= 60) return 'slight';
  if (balanceScore >= 40) return 'moderate';
  if (balanceScore >= 20) return 'heavy';
  return 'extreme';
}

/**
 * Analyzes the workload distribution between partners.
 * Fully deterministic — no AI call needed.
 */
interface WorkloadTask {
  title: string;
  assignedTo?: string;
  priority: string;
  status: string;
  subtasks?: { subtaskType?: 'mental' | 'physical'; assignedTo?: string }[];
}

function computeBalanceScore(a: number, b: number): number {
  const total = a + b;
  if (total === 0) return 50;
  return Math.round((Math.min(a, b) / Math.max(a, b, 1)) * 100);
}

/**
 * Counts mental/physical subtasks per person across active tasks.
 * A subtask inherits its parent task's assignedTo if it has no own assignedTo.
 */
function countSubtasksByType(
  activeTasks: WorkloadTask[],
  userId: string | undefined,
): { mental: WorkloadBreakdown; physical: WorkloadBreakdown } {
  let userMental = 0;
  let partnerMental = 0;
  let userPhysical = 0;
  let partnerPhysical = 0;

  for (const task of activeTasks) {
    if (!task.subtasks) continue;
    for (const st of task.subtasks) {
      // Subtask assignedTo falls back to parent task assignedTo
      const owner = st.assignedTo ?? task.assignedTo;
      const isUser = owner === userId || !owner;

      if (st.subtaskType === 'mental') {
        if (isUser) userMental++;
        else partnerMental++;
      } else if (st.subtaskType === 'physical') {
        if (isUser) userPhysical++;
        else partnerPhysical++;
      }
    }
  }

  return {
    mental: {
      user: userMental,
      partner: partnerMental,
      balanceScore: computeBalanceScore(userMental, partnerMental),
    },
    physical: {
      user: userPhysical,
      partner: partnerPhysical,
      balanceScore: computeBalanceScore(userPhysical, partnerPhysical),
    },
  };
}

export function analyzeWorkload(
  tasks: WorkloadTask[],
  _userName: string,
  _partnerName: string,
  language: string,
  userId?: string,
): WorkloadAnalysis {
  const isPt = language.startsWith('pt');
  const activeTasks = tasks.filter((t) => t.status === 'pending');
  const userTasks = activeTasks.filter((t) => t.assignedTo === userId || !t.assignedTo).length;
  const partnerTasks = activeTasks.filter((t) => t.assignedTo && t.assignedTo !== userId).length;
  const total = activeTasks.length;
  const balanceScore = computeBalanceScore(userTasks, partnerTasks);

  const suggestionKey = getWorkloadSuggestionKey(balanceScore, total);
  const suggestions = isPt ? WORKLOAD_SUGGESTIONS_PT : WORKLOAD_SUGGESTIONS_EN;
  const suggestion = suggestions[suggestionKey];

  const { mental, physical } = countSubtasksByType(activeTasks, userId);

  return {
    totalTasks: total,
    userTasks,
    partnerTasks,
    balanceScore,
    suggestion,
    mental,
    physical,
  };
}
