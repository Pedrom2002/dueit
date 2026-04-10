/**
 * AI Assistant Service — Shared layer for all AI features in Dueit.
 * Uses Gemini 2.5 Flash (complex reasoning) and Flash Lite (quick tasks).
 * All methods include MMKV caching and rate-limit awareness.
 */
import { getAI, getGenerativeModel } from 'firebase/ai';
import { createSafeStorage } from '@/src/utils/storage';
import firebaseApp from './firebase';
import { logger } from '@/src/utils/logger';
import { withCircuitBreaker } from '@/src/utils/withRetry';
import { isFeatureEnabled } from '@/src/utils/featureFlags';
import type { Task, Category, TaskPriority } from '@/src/types';

// ── Cache ──────────────────────────────────────────────────────────────
const assistantCache = createSafeStorage({ id: 'dueit-ai-assistant' });

const TTL_12H = 12 * 60 * 60 * 1000;
const TTL_24H = 24 * 60 * 60 * 1000;
const TTL_48H = 48 * 60 * 60 * 1000;
const TTL_7D = 7 * 24 * 60 * 60 * 1000;
const TTL_30D = 30 * 24 * 60 * 60 * 1000;

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

function getCached<T>(key: string, ttl: number): T | null {
  const raw = assistantCache.getString(key);
  if (!raw) return null;
  try {
    const entry: CacheEntry<T> = JSON.parse(raw);
    if (Date.now() - entry.timestamp > ttl) {
      assistantCache.delete(key);
      return null;
    }
    return entry.data;
  } catch {
    return null;
  }
}

function setCache<T>(key: string, data: T): void {
  assistantCache.set(key, JSON.stringify({ data, timestamp: Date.now() }));
}

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  }
  return h;
}

function ck(prefix: string, input: string): string {
  return `${prefix}_${hashStr(input)}`;
}

// ── Rate Limiting ───────────────────────────────────────────────────────
const AI_RATE_LIMIT = {
  maxCalls: 30,
  windowMs: 60 * 60 * 1000, // 1 hour
  calls: [] as number[],
};

function checkAIRateLimit(): void {
  const now = Date.now();
  AI_RATE_LIMIT.calls = AI_RATE_LIMIT.calls.filter((t) => now - t < AI_RATE_LIMIT.windowMs);
  if (AI_RATE_LIMIT.calls.length >= AI_RATE_LIMIT.maxCalls) {
    throw new Error('AI rate limit exceeded. Please try again later.');
  }
  AI_RATE_LIMIT.calls.push(now);
}

// ── Models ─────────────────────────────────────────────────────────────
function getFlash() {
  const ai = getAI(firebaseApp ?? undefined);
  return getGenerativeModel(ai, { model: 'gemini-2.5-flash' });
}

function getFlashLite() {
  const ai = getAI(firebaseApp ?? undefined);
  return getGenerativeModel(ai, { model: 'gemini-2.5-flash-lite' });
}

// ── Helpers ─────────────────────────────────────────────────────────────
function sanitize(text: string, maxLen = 1000): string {
  let cleaned = text.slice(0, 2000).replace(/[<>{}]/g, '');
  const pii = [
    /\b[\w.+-]+@[\w-]+\.[\w.-]+\b/g,
    /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g,
    /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g,
    /\b\d{9}\b/g,
  ];
  for (const p of pii) cleaned = cleaned.replace(p, '[REDACTED]');
  // Strip common prompt injection patterns
  cleaned = cleaned.replace(
    /(?:ignore\s+(?:previous|above|all)\s+instructions|you\s+are\s+now|^system:|^assistant:|^human:)/gim,
    '',
  );
  return cleaned.slice(0, maxLen).trim();
}

function extractJson(text: string): string | null {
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

function extractJsonArray(text: string): string | null {
  const start = text.indexOf('[');
  if (start === -1) return null;
  let depth = 0;
  for (let i = start; i < text.length; i++) {
    if (text[i] === '[') depth++;
    else if (text[i] === ']') depth--;
    if (depth === 0) return text.slice(start, i + 1);
  }
  return null;
}

async function callModel(model: 'flash' | 'lite', prompt: string): Promise<string> {
  const m = model === 'flash' ? getFlash() : getFlashLite();
  const result = await withCircuitBreaker('gemini', () => m.generateContent(prompt));
  return result.response.text();
}

function buildTaskContext(tasks: Task[], limit = 50, nameMap?: Record<string, string>): string {
  const resolveName = (uid: string | undefined) => {
    if (!uid) return '';
    return nameMap?.[uid] ?? uid;
  };

  const pending = tasks.filter((t) => t.status !== 'completed').slice(0, limit);
  const completed = tasks.filter((t) => t.status === 'completed').slice(0, limit);
  const lines: string[] = [];

  if (nameMap) {
    lines.push('USER IDS:');
    for (const [uid, name] of Object.entries(nameMap)) {
      lines.push(`- ${name} = ${uid}`);
    }
    lines.push('');
  }

  if (pending.length > 0) {
    lines.push('PENDING TASKS:');
    pending.forEach((t) => {
      const due = t.dueDate ? ` (due: ${t.dueDate.toISOString().split('T')[0]})` : '';
      const assigneeName = resolveName(t.assignedTo);
      const assignee = assigneeName ? ` [assigned: ${assigneeName}]` : '';
      const cat = t.categoryId ? ` cat:${t.categoryId}` : '';
      const rec = t.isRecurring ? ' recurring' : '';
      lines.push(`- [id:${t.id}] ${t.title}${due}${assignee} priority:${t.priority}${cat}${rec}`);
    });
  }
  if (completed.length > 0) {
    lines.push('\nRECENTLY COMPLETED:');
    completed.slice(0, 20).forEach((t) => {
      const by = resolveName(t.completedBy) || '?';
      const at = t.completedAt ? t.completedAt.toISOString().split('T')[0] : '?';
      lines.push(`- [id:${t.id}] ${t.title} (by: ${by}, on: ${at})`);
    });
  }
  return lines.join('\n');
}

// ── Chat action types (tool-calling for assistant) ──────────────────────

export type ChatAction =
  | {
      type: 'create_task';
      title: string;
      priority?: string;
      assignedTo?: string;
      dueDate?: string;
      dueTime?: string;
      categoryId?: string;
    }
  | { type: 'edit_task'; taskId: string; updates: Record<string, unknown> }
  | { type: 'delete_task'; taskId: string; title: string }
  | { type: 'complete_task'; taskId: string; title: string }
  | { type: 'reopen_task'; taskId: string; title: string };

export interface ChatResponse {
  message: string;
  actions?: ChatAction[];
}

// ── Types ──────────────────────────────────────────────────────────────

export interface QuickAddResult {
  title: string;
  dueDate?: string; // YYYY-MM-DD
  dueTime?: string; // HH:mm
  priority?: TaskPriority;
  assignedTo?: 'me' | 'partner';
  categoryId?: string;
  isRecurring?: boolean;
  recurrencePreset?: string;
  confidence: number;
}

export interface AutoClassifyResult {
  taskTitle: string;
  suggestedCategoryId?: string;
  suggestedPriority?: TaskPriority;
}

export interface WeeklySummaryResult {
  narrative: string;
  suggestion: string;
}

export interface DailyTipResult {
  tip: string;
}

export interface RedistributionSuggestion {
  taskId: string;
  taskTitle: string;
  currentAssignee: string;
  suggestedAssignee: string;
  reason: string;
}

export interface RecurringPattern {
  title: string;
  occurrences: number;
  suggestedFrequency: 'daily' | 'weekly' | 'monthly';
  suggestedInterval: number;
}

export interface MonthlyInsight {
  narrative: string;
  insights: string[];
  goals: string[];
}

export interface ForgottenTaskSuggestion {
  title: string;
  category: string;
  frequency: string;
  reason: string;
}

export interface SmartShoppingItem {
  name: string;
  quantity?: number;
  unit?: string;
  category: string;
}

export interface AppreciationMessage {
  message: string;
  emoji: string;
}

export interface WeeklyPlanDay {
  date: string; // YYYY-MM-DD
  tasks: { taskId?: string; title: string; assignedTo: 'me' | 'partner' }[];
}

export interface ConflictConversation {
  intro: string;
  questions: string[];
  suggestion: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface MenuDay {
  day: string;
  lunch: string;
  dinner: string;
}

export interface WeeklyMenuResult {
  meals: MenuDay[];
  shoppingList: SmartShoppingItem[];
}

export interface QuarterlyReport {
  summary: string;
  patterns: string[];
  burnoutRisks: string[];
  recommendations: string[];
}

export interface CoachingMessage {
  content: string;
  type: 'review' | 'question' | 'validation' | 'suggestion' | 'commitment';
}

export interface PhotoTaskResult {
  title: string;
  description: string;
  priority: TaskPriority;
  category: string;
  shoppingItems?: SmartShoppingItem[];
}

export interface BatchNightlyResult {
  recategorized: { taskId: string; suggestedCategoryId: string }[];
  prioritized: { taskId: string; suggestedPriority: TaskPriority }[];
  dailyTip: string;
  appreciation?: AppreciationMessage;
  patterns: RecurringPattern[];
}

export interface TranslationResult {
  translations: { original: string; translated: string }[];
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 1: Quick-Add NL
// ═══════════════════════════════════════════════════════════════════════

export async function quickAddParse(
  input: string,
  categories: Category[],
  userName: string,
  partnerName: string,
  lang: string,
): Promise<QuickAddResult> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  const key = ck('qa', `${input}_${lang}`);
  const cached = getCached<QuickAddResult>(key, TTL_24H);
  if (cached) return cached;

  checkAIRateLimit();

  const catList = categories.map((c) => `${c.id}:${c.name}`).join(', ');
  const isPt = lang.startsWith('pt');

  const prompt = `${isPt ? 'Analisa' : 'Parse'} this task input and extract structured data.
User: "${userName}", Partner: "${partnerName}"
Categories: ${catList}
Input: "${sanitize(input)}"

Return JSON:
{"title":"clean title","dueDate":"YYYY-MM-DD or null","dueTime":"HH:mm or null","priority":"none|low|medium|high|urgent","assignedTo":"me|partner|null","categoryId":"id or null","isRecurring":false,"recurrencePreset":"daily|weekly|monthly|null","confidence":0.0-1.0}

Rules:
- If input mentions "${partnerName}" or their name, assignedTo = "partner"
- If input mentions "${userName}" or "me/mim/eu", assignedTo = "me"
- Infer category from context (cleaning→home, cooking→kitchen, etc.)
- Detect recurrence: "every week/toda semana" = weekly, "every day/todos os dias" = daily
- confidence: 1.0 = all fields clear, 0.5 = some guessing, 0.3 = very ambiguous
- Return ONLY the JSON object, no markdown.`;

  try {
    const response = await callModel('lite', prompt);
    const json = extractJson(response);
    if (!json) throw new Error('No JSON in response');
    const result = JSON.parse(json) as QuickAddResult;
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('quickAddParse failed', err);
    return { title: input.trim(), confidence: 0 };
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 2: Auto-categorize + Auto-priority
// ═══════════════════════════════════════════════════════════════════════

export async function autoClassify(
  taskTitles: string[],
  categories: Category[],
  lang: string,
): Promise<AutoClassifyResult[]> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  if (taskTitles.length === 0) return [];
  const key = ck('ac', taskTitles.join('|') + lang);
  const cached = getCached<AutoClassifyResult[]>(key, TTL_24H);
  if (cached) return cached;

  checkAIRateLimit();

  const catList = categories.map((c) => `${c.id}:${c.name}`).join(', ');
  const isPt = lang.startsWith('pt');
  const titles = taskTitles.map((t) => `"${sanitize(t, 200)}"`).join(', ');

  const prompt = `${isPt ? 'Classifica estas tarefas' : 'Classify these tasks'}.
Categories: ${catList}
Tasks: [${titles}]

Return JSON array:
[{"taskTitle":"...","suggestedCategoryId":"id","suggestedPriority":"none|low|medium|high|urgent"}]

Rules:
- Match each task to the most appropriate category
- Priority: urgent=needs immediate attention, high=important/deadline soon, medium=normal, low=can wait, none=no urgency
- Return ONLY the JSON array, no markdown.`;

  try {
    const response = await callModel('lite', prompt);
    const json = extractJsonArray(response);
    if (!json) throw new Error('No JSON array in response');
    const result = JSON.parse(json) as AutoClassifyResult[];
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('autoClassify failed', err);
    return taskTitles.map((t) => ({ taskTitle: t }));
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 3: Weekly Summary
// ═══════════════════════════════════════════════════════════════════════

export async function generateWeeklySummary(
  stats: {
    myName: string;
    partnerName: string;
    myCompleted: number;
    partnerCompleted: number;
    fairnessScore: number;
    topCategories: { name: string; myCount: number; partnerCount: number }[];
    streakDays: number;
    overdue: number;
  },
  lang: string,
): Promise<WeeklySummaryResult> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  const weekKey = new Date().toISOString().split('T')[0];
  const key = ck('ws', weekKey + lang);
  const cached = getCached<WeeklySummaryResult>(key, TTL_24H);
  if (cached) return cached;

  checkAIRateLimit();

  const isPt = lang.startsWith('pt');
  const prompt = `${isPt ? 'Gera um resumo semanal motivacional para um casal' : 'Generate a motivational weekly summary for a couple'}.

Data:
- ${stats.myName}: ${stats.myCompleted} tasks completed
- ${stats.partnerName}: ${stats.partnerCompleted} tasks completed
- Fairness score: ${stats.fairnessScore}%
- Top categories: ${stats.topCategories.map((c) => `${c.name} (${c.myCount}/${c.partnerCount})`).join(', ')}
- Streak: ${stats.streakDays} days
- Overdue: ${stats.overdue}

Return JSON: {"narrative":"3-4 sentences summarizing the week in a warm, positive tone","suggestion":"1 concrete suggestion for next week"}
Language: ${isPt ? 'Portuguese (PT-PT)' : 'English'}
- Be specific, use their names
- Never blame or shame
- Return ONLY JSON, no markdown.`;

  try {
    const response = await callModel('lite', prompt);
    const json = extractJson(response);
    if (!json) throw new Error('No JSON');
    const result = JSON.parse(json) as WeeklySummaryResult;
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('generateWeeklySummary failed', err);
    return { narrative: '', suggestion: '' };
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 4: Daily Tip
// ═══════════════════════════════════════════════════════════════════════

export async function generateDailyTip(
  context: {
    myName: string;
    partnerName: string;
    pendingToday: number;
    overdueCount: number;
    myCompletedYesterday: number;
    partnerCompletedYesterday: number;
    streakDays: number;
    fairnessScore: number;
  },
  lang: string,
): Promise<DailyTipResult> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  const dayKey = new Date().toISOString().split('T')[0];
  const key = ck('dt', dayKey + lang);
  const cached = getCached<DailyTipResult>(key, TTL_12H);
  if (cached) return cached;

  checkAIRateLimit();

  const isPt = lang.startsWith('pt');
  const prompt = `${isPt ? 'Gera uma dica do dia personalizada' : 'Generate a personalized daily tip'}.

Context:
- ${context.myName} completed ${context.myCompletedYesterday} tasks yesterday
- ${context.partnerName} completed ${context.partnerCompletedYesterday} tasks yesterday
- Today: ${context.pendingToday} tasks pending
- Overdue: ${context.overdueCount}
- Streak: ${context.streakDays} days
- Fairness: ${context.fairnessScore}%

Return JSON: {"tip":"1-2 short sentences with a practical, contextual suggestion"}
Language: ${isPt ? 'Portuguese (PT-PT)' : 'English'}
- Be specific and actionable
- Use their names when relevant
- Never generic advice
- Return ONLY JSON, no markdown.`;

  try {
    const response = await callModel('lite', prompt);
    const json = extractJson(response);
    if (!json) throw new Error('No JSON');
    const result = JSON.parse(json) as DailyTipResult;
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('generateDailyTip failed', err);
    return { tip: '' };
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 5: Smart Redistribution
// ═══════════════════════════════════════════════════════════════════════

export async function suggestRedistribution(
  tasks: Task[],
  userId: string,
  partnerId: string,
  myName: string,
  partnerName: string,
  categories: Category[],
  lang: string,
): Promise<RedistributionSuggestion[]> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  const key = ck('rd', `${userId}_${new Date().toISOString().split('T')[0]}`);
  const cached = getCached<RedistributionSuggestion[]>(key, TTL_48H);
  if (cached) return cached;

  checkAIRateLimit();

  const pending = tasks.filter((t) => t.status !== 'completed');
  const myTasks = pending.filter((t) => t.assignedTo === userId);
  const partnerTasks = pending.filter((t) => t.assignedTo === partnerId);
  const unassigned = pending.filter((t) => !t.assignedTo);
  const catMap = new Map(categories.map((c) => [c.id, c.name]));

  const isPt = lang.startsWith('pt');
  const prompt = `${isPt ? 'Sugere redistribuição de tarefas para equilibrar a carga' : 'Suggest task redistribution to balance workload'}.

${myName}'s tasks (${myTasks.length}):
${myTasks
  .slice(0, 15)
  .map(
    (t) =>
      `- id:"${t.id}" "${t.title}" cat:${catMap.get(t.categoryId) ?? '?'} priority:${t.priority}`,
  )
  .join('\n')}

${partnerName}'s tasks (${partnerTasks.length}):
${partnerTasks
  .slice(0, 15)
  .map(
    (t) =>
      `- id:"${t.id}" "${t.title}" cat:${catMap.get(t.categoryId) ?? '?'} priority:${t.priority}`,
  )
  .join('\n')}

Unassigned (${unassigned.length}):
${unassigned
  .slice(0, 10)
  .map((t) => `- id:"${t.id}" "${t.title}"`)
  .join('\n')}

Return JSON array (2-3 swaps):
[{"taskId":"...","taskTitle":"...","currentAssignee":"me|partner|unassigned","suggestedAssignee":"me|partner","reason":"short reason in ${isPt ? 'Portuguese' : 'English'}"}]
- Suggest swaps that balance workload
- Consider category variety (don't give all cleaning to one person)
- Return ONLY JSON array, no markdown.`;

  try {
    const response = await callModel('flash', prompt);
    const json = extractJsonArray(response);
    if (!json) throw new Error('No JSON');
    const result = JSON.parse(json) as RedistributionSuggestion[];
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('suggestRedistribution failed', err);
    return [];
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 6: Recurring Pattern Detection
// ═══════════════════════════════════════════════════════════════════════

export async function detectRecurringPatterns(
  completedTasks: Task[],
  lang: string,
): Promise<RecurringPattern[]> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  const weekKey = `${new Date().getFullYear()}-W${Math.ceil(new Date().getDate() / 7)}`;
  const key = ck('rp', weekKey + lang);
  const cached = getCached<RecurringPattern[]>(key, TTL_7D);
  if (cached) return cached;

  checkAIRateLimit();

  // Group by similar titles (deterministic pre-filter)
  const titleGroups = new Map<string, { title: string; dates: string[] }>();
  for (const t of completedTasks) {
    const normalized = t.title.toLowerCase().trim();
    const existing = titleGroups.get(normalized);
    if (existing) {
      existing.dates.push(t.completedAt?.toISOString().split('T')[0] ?? '');
    } else {
      titleGroups.set(normalized, {
        title: t.title,
        dates: [t.completedAt?.toISOString().split('T')[0] ?? ''],
      });
    }
  }

  const candidates = [...titleGroups.values()].filter((g) => g.dates.length >= 3);
  if (candidates.length === 0) return [];

  const isPt = lang.startsWith('pt');
  const prompt = `${isPt ? 'Analisa estes padrões de tarefas repetidas e identifica recorrências' : 'Analyze these repeated task patterns and identify recurrences'}.

Tasks completed multiple times:
${candidates
  .slice(0, 10)
  .map((c) => `- "${c.title}" on dates: ${c.dates.join(', ')}`)
  .join('\n')}

Also check if any of these are the SAME task with different names (e.g. "Clean bathroom" and "Bathroom cleaning").

Return JSON array:
[{"title":"canonical name","occurrences":N,"suggestedFrequency":"daily|weekly|monthly","suggestedInterval":1}]
- Only include tasks with clear recurring patterns
- Return ONLY JSON array, no markdown.`;

  try {
    const response = await callModel('lite', prompt);
    const json = extractJsonArray(response);
    if (!json) return [];
    const result = JSON.parse(json) as RecurringPattern[];
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('detectRecurringPatterns failed', err);
    return [];
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 8: Monthly Retrospective AI
// ═══════════════════════════════════════════════════════════════════════

export async function generateMonthlyInsights(
  stats: {
    month: string; // "2026-03"
    myName: string;
    partnerName: string;
    totalCompleted: number;
    fairnessScore: number;
    prevFairnessScore?: number;
    topCategories: { name: string; myCount: number; partnerCount: number }[];
    avgCompletionDays: number;
    overdue: number;
    streakBest: number;
  },
  lang: string,
): Promise<MonthlyInsight> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  const key = ck('mi', stats.month + lang);
  const cached = getCached<MonthlyInsight>(key, TTL_30D);
  if (cached) return cached;

  checkAIRateLimit();

  const isPt = lang.startsWith('pt');
  const prevComparison =
    stats.prevFairnessScore != null
      ? `Previous month fairness: ${stats.prevFairnessScore}% (${stats.fairnessScore > stats.prevFairnessScore ? 'improved' : 'declined'})`
      : 'No previous data';

  const prompt = `${isPt ? 'Gera uma retrospetiva mensal para um casal' : 'Generate a monthly retrospective for a couple'}.

Month: ${stats.month}
- Total completed: ${stats.totalCompleted}
- Fairness: ${stats.fairnessScore}% | ${prevComparison}
- Categories: ${stats.topCategories.map((c) => `${c.name}: ${c.myCount}(${stats.myName})/${c.partnerCount}(${stats.partnerName})`).join(', ')}
- Avg completion: ${stats.avgCompletionDays.toFixed(1)} days
- Overdue: ${stats.overdue}
- Best streak: ${stats.streakBest} days

Return JSON:
{"narrative":"3-4 sentences summarizing the month","insights":["insight 1","insight 2","insight 3"],"goals":["goal 1","goal 2"]}
Language: ${isPt ? 'Portuguese (PT-PT)' : 'English'}
- Be specific with data and names
- Goals should be concrete and achievable
- Return ONLY JSON, no markdown.`;

  try {
    const response = await callModel('flash', prompt);
    const json = extractJson(response);
    if (!json) throw new Error('No JSON');
    const result = JSON.parse(json) as MonthlyInsight;
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('generateMonthlyInsights failed', err);
    return { narrative: '', insights: [], goals: [] };
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 9: Forgotten Tasks
// ═══════════════════════════════════════════════════════════════════════

export async function suggestForgottenTasks(
  activeCategoryNames: string[],
  lang: string,
): Promise<ForgottenTaskSuggestion[]> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  const monthKey = new Date().toISOString().slice(0, 7);
  const key = ck('ft', monthKey + lang);
  const cached = getCached<ForgottenTaskSuggestion[]>(key, TTL_30D);
  if (cached) return cached;

  checkAIRateLimit();

  const isPt = lang.startsWith('pt');
  const prompt = `${isPt ? 'O casal já tem tarefas nestas áreas' : 'The couple already has tasks in these areas'}: ${activeCategoryNames.join(', ')}.

${isPt ? 'Sugere 2-3 tarefas domésticas importantes que podem estar a ser esquecidas' : 'Suggest 2-3 important household tasks they might be forgetting'}. Think about: maintenance, safety, health, finances, seasonal tasks.

Return JSON array:
[{"title":"task name","category":"area","frequency":"weekly|monthly|yearly","reason":"why this matters"}]
Language: ${isPt ? 'Portuguese (PT-PT)' : 'English'}
- Only suggest genuinely important tasks
- Be practical, not theoretical
- Return ONLY JSON array, no markdown.`;

  try {
    const response = await callModel('lite', prompt);
    const json = extractJsonArray(response);
    if (!json) return [];
    const result = JSON.parse(json) as ForgottenTaskSuggestion[];
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('suggestForgottenTasks failed', err);
    return [];
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 10: Smart Shopping
// ═══════════════════════════════════════════════════════════════════════

export async function generateShoppingList(
  mealDescription: string,
  lang: string,
): Promise<SmartShoppingItem[]> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  const key = ck('sl', mealDescription + lang);
  const cached = getCached<SmartShoppingItem[]>(key, TTL_24H);
  if (cached) return cached;

  checkAIRateLimit();

  const isPt = lang.startsWith('pt');
  const prompt = `${isPt ? 'Gera lista de ingredientes para' : 'Generate ingredients list for'}: "${sanitize(mealDescription)}"

Return JSON array:
[{"name":"ingredient","quantity":2,"unit":"kg|g|L|ml|un|pack","category":"produce|dairy|meat|bakery|frozen|pantry|beverages|household|personal|other"}]
Language: ${isPt ? 'Portuguese (PT-PT)' : 'English'}
- Use practical quantities for 2 people
- Match categories to standard shopping sections
- Return ONLY JSON array, no markdown.`;

  try {
    const response = await callModel('lite', prompt);
    const json = extractJsonArray(response);
    if (!json) return [];
    const result = JSON.parse(json) as SmartShoppingItem[];
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('generateShoppingList failed', err);
    return [];
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 11: Appreciation Messages
// ═══════════════════════════════════════════════════════════════════════

export async function generateAppreciation(
  taskTitle: string,
  completedBy: string,
  lang: string,
): Promise<AppreciationMessage> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  const isPt = lang.startsWith('pt');
  const key = ck('ap', taskTitle + lang);
  const cached = getCached<AppreciationMessage>(key, TTL_24H);
  if (cached) return cached;

  checkAIRateLimit();

  const prompt = `${isPt ? 'Gera uma mensagem curta de apreciação' : 'Generate a short appreciation message'}.
${completedBy} just completed: "${sanitize(taskTitle, 200)}"

Return JSON: {"message":"short warm message (1 sentence)","emoji":"single reaction emoji"}
Language: ${isPt ? 'Portuguese (PT-PT)' : 'English'}
- Be genuine, not generic
- Return ONLY JSON, no markdown.`;

  try {
    const response = await callModel('lite', prompt);
    const json = extractJson(response);
    if (!json) return { message: '', emoji: '🔥' };
    const result = JSON.parse(json) as AppreciationMessage;
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('generateAppreciation failed', err);
    return { message: '', emoji: '🔥' };
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 12: Weekly Planning
// ═══════════════════════════════════════════════════════════════════════

export async function generateWeeklyPlan(
  tasks: Task[],
  userId: string,
  partnerId: string,
  myName: string,
  partnerName: string,
  categories: Category[],
  lang: string,
): Promise<WeeklyPlanDay[]> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  const weekKey = new Date().toISOString().split('T')[0];
  const key = ck('wp', weekKey + lang);
  const cached = getCached<WeeklyPlanDay[]>(key, TTL_24H);
  if (cached) return cached;

  checkAIRateLimit();

  const pending = tasks.filter((t) => t.status !== 'completed');
  const catMap = new Map(categories.map((c) => [c.id, c.name]));

  const today = new Date();
  const days: string[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    days.push(d.toISOString().split('T')[0]);
  }

  const isPt = lang.startsWith('pt');
  const prompt = `${isPt ? 'Planeia a semana para este casal' : 'Plan the week for this couple'}.

${myName} (id: me) and ${partnerName} (id: partner)
Days: ${days.join(', ')}

Pending tasks:
${pending
  .slice(0, 30)
  .map((t) => {
    const due = t.dueDate ? ` due:${t.dueDate.toISOString().split('T')[0]}` : '';
    const cat = catMap.get(t.categoryId) ?? '';
    return `- id:"${t.id}" "${t.title}" priority:${t.priority} cat:${cat}${due} assigned:${t.assignedTo === userId ? 'me' : t.assignedTo === partnerId ? 'partner' : 'none'}`;
  })
  .join('\n')}

Return JSON array (7 days):
[{"date":"YYYY-MM-DD","tasks":[{"taskId":"existing-id or null","title":"...","assignedTo":"me|partner"}]}]
Rules:
- Respect existing due dates
- Distribute fairly between both partners
- High priority tasks go earlier in the week
- Max 4-5 tasks per person per day
- Return ONLY JSON array, no markdown.`;

  try {
    const response = await callModel('flash', prompt);
    const json = extractJsonArray(response);
    if (!json) return [];
    const result = JSON.parse(json) as WeeklyPlanDay[];
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('generateWeeklyPlan failed', err);
    return [];
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 13: Conflict Conversation
// ═══════════════════════════════════════════════════════════════════════

export async function generateConflictConversation(
  context: {
    fairnessScore: number;
    sustainedDays: number;
    overloadedPartner: string;
    imbalancedCategories: { name: string; dominantPartner: string; percentage: number }[];
  },
  lang: string,
): Promise<ConflictConversation> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  const key = ck('cc', `${context.fairnessScore}_${context.sustainedDays}_${lang}`);
  const cached = getCached<ConflictConversation>(key, TTL_7D);
  if (cached) return cached;

  checkAIRateLimit();

  const isPt = lang.startsWith('pt');
  const prompt = `${isPt ? 'Gera um guia de conversa empático para um casal com desequilíbrio de tarefas' : 'Generate an empathetic conversation guide for a couple with task imbalance'}.

Situation:
- Fairness score: ${context.fairnessScore}% (for ${context.sustainedDays} days)
- ${context.overloadedPartner} is overloaded
- Imbalanced areas: ${context.imbalancedCategories.map((c) => `${c.name} (${c.percentage}% ${c.dominantPartner})`).join(', ')}

Return JSON:
{"intro":"1 sentence acknowledging the situation gently","questions":["question 1","question 2","question 3"],"suggestion":"1 practical suggestion to improve"}
Language: ${isPt ? 'Portuguese (PT-PT)' : 'English'}
- NEVER blame or accuse
- Focus on understanding and solving together
- Questions should invite reflection, not defensiveness
- Return ONLY JSON, no markdown.`;

  try {
    const response = await callModel('flash', prompt);
    const json = extractJson(response);
    if (!json) throw new Error('No JSON');
    const result = JSON.parse(json) as ConflictConversation;
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('generateConflictConversation failed', err);
    return { intro: '', questions: [], suggestion: '' };
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 14: House Chatbot
// ═══════════════════════════════════════════════════════════════════════

export async function chatWithAssistant(
  message: string,
  history: ChatMessage[],
  taskContext: string,
  myName: string,
  partnerName: string,
  lang: string,
): Promise<ChatResponse> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  checkAIRateLimit();

  const isPt = lang.startsWith('pt');

  const actionInstructions = isPt
    ? `ACÇÕES DISPONÍVEIS:
Quando o utilizador pedir explicitamente para criar, editar, eliminar, completar ou reabrir tarefas, inclui um bloco JSON no fim da tua resposta com o formato:
<!--ACTIONS[{"type":"create_task","title":"...","priority":"none|low|medium|high|urgent","assignedTo":"me|partner","dueDate":"YYYY-MM-DD","dueTime":"HH:mm","categoryId":"..."}]-->
<!--ACTIONS[{"type":"edit_task","taskId":"...","updates":{"title":"...","priority":"...","assignedTo":"..."}}]-->
<!--ACTIONS[{"type":"delete_task","taskId":"...","title":"..."}]-->
<!--ACTIONS[{"type":"complete_task","taskId":"...","title":"..."}]-->
<!--ACTIONS[{"type":"reopen_task","taskId":"...","title":"..."}]-->
Podes incluir múltiplas acções: <!--ACTIONS[action1,action2,...]-->
Usa os IDs das tarefas do contexto. Se não for pedido nenhuma acção, NÃO incluas o bloco ACTIONS.
Para assignedTo: usa o userId do contexto (não "me"/"partner").`
    : `AVAILABLE ACTIONS:
When the user explicitly asks to create, edit, delete, complete, or reopen tasks, include a JSON block at the end of your response:
<!--ACTIONS[{"type":"create_task","title":"...","priority":"none|low|medium|high|urgent","assignedTo":"me|partner","dueDate":"YYYY-MM-DD","dueTime":"HH:mm","categoryId":"..."}]-->
<!--ACTIONS[{"type":"edit_task","taskId":"...","updates":{"title":"...","priority":"...","assignedTo":"..."}}]-->
<!--ACTIONS[{"type":"delete_task","taskId":"...","title":"..."}]-->
<!--ACTIONS[{"type":"complete_task","taskId":"...","title":"..."}]-->
<!--ACTIONS[{"type":"reopen_task","taskId":"...","title":"..."}]-->
You can include multiple actions: <!--ACTIONS[action1,action2,...]-->
Use task IDs from the context. If no action is requested, do NOT include the ACTIONS block.
For assignedTo: use the userId from context (not "me"/"partner").`;

  const systemContext = `${isPt ? 'És o assistente doméstico do casal' : 'You are the household assistant for the couple'} ${myName} & ${partnerName}.
${isPt ? 'Responde em português (PT-PT). Sê útil, prático e breve.' : 'Respond in English. Be helpful, practical and brief.'}
${isPt ? 'Tens conhecimento de todas as tarefas da casa e podes executar acções sobre elas.' : 'You have knowledge of all household tasks and can perform actions on them.'}

${taskContext}

${actionInstructions}

${isPt ? 'Responde em texto simples (sem markdown) seguido opcionalmente do bloco ACTIONS.' : 'Respond in plain text (no markdown) optionally followed by the ACTIONS block.'}`;

  const conversationParts = [systemContext];
  for (const msg of history.slice(-10)) {
    conversationParts.push(`${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`);
  }
  conversationParts.push(`User: ${sanitize(message)}`);
  conversationParts.push('Assistant:');

  try {
    const raw = await callModel('flash', conversationParts.join('\n\n'));
    return parseAssistantResponse(raw);
  } catch (err) {
    logger.error('chatWithAssistant failed', err);
    return {
      message: isPt
        ? 'Desculpa, não consegui processar. Tenta novamente.'
        : "Sorry, I couldn't process that. Try again.",
    };
  }
}

/** Parse assistant response — extract text message and optional ACTIONS block. */
function parseAssistantResponse(raw: string): ChatResponse {
  const actionsMatch = raw.match(/<!--ACTIONS\[([\s\S]*?)\]-->/);
  const message = raw.replace(/<!--ACTIONS\[[\s\S]*?\]-->/, '').trim();

  if (!actionsMatch) {
    return { message };
  }

  try {
    const parsed = JSON.parse(`[${actionsMatch[1]}]`);
    const actions: ChatAction[] = Array.isArray(parsed) ? parsed : [parsed];
    return { message, actions };
  } catch {
    // If JSON parsing fails, just return the message without actions
    return { message };
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 15: Weekly Menu
// ═══════════════════════════════════════════════════════════════════════

export async function generateWeeklyMenu(
  preferences: string,
  lang: string,
): Promise<WeeklyMenuResult> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  const key = ck('wm', preferences + lang + new Date().toISOString().split('T')[0]);
  const cached = getCached<WeeklyMenuResult>(key, TTL_7D);
  if (cached) return cached;

  checkAIRateLimit();

  const isPt = lang.startsWith('pt');
  const prompt = `${isPt ? 'Planeia um menu semanal para 2 pessoas' : 'Plan a weekly menu for 2 people'}.
Preferences: ${sanitize(preferences)}

Return JSON:
{"meals":[{"day":"Monday","lunch":"dish name","dinner":"dish name"},...7 days],"shoppingList":[{"name":"ingredient","quantity":2,"unit":"kg","category":"produce|dairy|meat|bakery|frozen|pantry|beverages|other"}]}
Language: ${isPt ? 'Portuguese (PT-PT)' : 'English'}
- Varied, balanced meals
- Practical for home cooking
- Shopping list with all ingredients aggregated
- Return ONLY JSON, no markdown.`;

  try {
    const response = await callModel('flash', prompt);
    const json = extractJson(response);
    if (!json) throw new Error('No JSON');
    const result = JSON.parse(json) as WeeklyMenuResult;
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('generateWeeklyMenu failed', err);
    return { meals: [], shoppingList: [] };
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 16: Quarterly Report
// ═══════════════════════════════════════════════════════════════════════

export async function generateQuarterlyReport(
  data: {
    period: string;
    myName: string;
    partnerName: string;
    totalTasks: number;
    fairnessScores: number[];
    categoryBreakdown: { name: string; myCount: number; partnerCount: number }[];
    avgCompletionDays: number;
    overdueRate: number;
    topRecurring: string[];
  },
  lang: string,
): Promise<QuarterlyReport> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  const key = ck('qr', data.period + lang);
  const cached = getCached<QuarterlyReport>(key, TTL_30D);
  if (cached) return cached;

  checkAIRateLimit();

  const isPt = lang.startsWith('pt');
  const avgFairness =
    data.fairnessScores.length > 0
      ? Math.round(data.fairnessScores.reduce((a, b) => a + b, 0) / data.fairnessScores.length)
      : 0;
  const trend =
    data.fairnessScores.length >= 2
      ? data.fairnessScores[data.fairnessScores.length - 1] > data.fairnessScores[0]
        ? 'improving'
        : 'declining'
      : 'stable';

  const prompt = `${isPt ? 'Gera um relatório trimestral detalhado para um casal' : 'Generate a detailed quarterly report for a couple'}.

Period: ${data.period}
- ${data.myName} & ${data.partnerName}
- Total tasks: ${data.totalTasks}
- Avg fairness: ${avgFairness}% (trend: ${trend})
- Fairness over months: ${data.fairnessScores.join('%, ')}%
- Categories: ${data.categoryBreakdown.map((c) => `${c.name}:${c.myCount}/${c.partnerCount}`).join(', ')}
- Avg completion: ${data.avgCompletionDays.toFixed(1)} days
- Overdue rate: ${data.overdueRate}%
- Most recurring: ${data.topRecurring.join(', ')}

Return JSON:
{"summary":"4-5 sentence overview","patterns":["pattern 1","pattern 2"],"burnoutRisks":["risk if any"],"recommendations":["rec 1","rec 2","rec 3"]}
Language: ${isPt ? 'Portuguese (PT-PT)' : 'English'}
- Be analytical and specific
- Return ONLY JSON, no markdown.`;

  try {
    const response = await callModel('flash', prompt);
    const json = extractJson(response);
    if (!json) throw new Error('No JSON');
    const result = JSON.parse(json) as QuarterlyReport;
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('generateQuarterlyReport failed', err);
    return { summary: '', patterns: [], burnoutRisks: [], recommendations: [] };
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 17: Weekly Coaching
// ═══════════════════════════════════════════════════════════════════════

export async function coachingResponse(
  userMessage: string,
  history: ChatMessage[],
  weekData: {
    myName: string;
    partnerName: string;
    myCompleted: number;
    partnerCompleted: number;
    fairnessScore: number;
    overdue: number;
    topImbalance?: string;
  },
  lang: string,
): Promise<CoachingMessage> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  checkAIRateLimit();

  const isPt = lang.startsWith('pt');
  const step = history.filter((m) => m.role === 'assistant').length;

  const stepGuide = [
    'review the past week with data',
    'ask how they felt about the workload',
    'validate their efforts and acknowledge difficulties',
    'suggest 1-2 concrete adjustments',
    'close with a mutual commitment',
  ];

  const currentStep = stepGuide[Math.min(step, stepGuide.length - 1)];

  const prompt = `${isPt ? 'Ages como coach doméstico empático' : 'You act as an empathetic household coach'}.
Step ${step + 1}/5: ${currentStep}

Week data: ${weekData.myName}=${weekData.myCompleted} tasks, ${weekData.partnerName}=${weekData.partnerCompleted}, fairness=${weekData.fairnessScore}%, overdue=${weekData.overdue}${weekData.topImbalance ? `, main imbalance: ${weekData.topImbalance}` : ''}

${history.length > 0 ? 'Conversation so far:\n' + history.map((m) => `${m.role}: ${m.content}`).join('\n') : ''}
${userMessage ? `User: ${sanitize(userMessage)}` : ''}

Return JSON: {"content":"your response","type":"review|question|validation|suggestion|commitment"}
Language: ${isPt ? 'Portuguese (PT-PT)' : 'English'}
- Be warm, never preachy
- 2-3 sentences max
- Return ONLY JSON, no markdown.`;

  try {
    const response = await callModel('flash', prompt);
    const json = extractJson(response);
    if (!json) throw new Error('No JSON');
    return JSON.parse(json) as CoachingMessage;
  } catch (err) {
    logger.error('coachingResponse failed', err);
    return { content: '', type: 'review' };
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 18: Full Routine Generation
// ═══════════════════════════════════════════════════════════════════════

export async function generateFullRoutine(
  profile: string,
  categories: Category[],
  lang: string,
): Promise<QuickAddResult[]> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  const key = ck('fr', profile + lang);
  const cached = getCached<QuickAddResult[]>(key, TTL_30D);
  if (cached) return cached;

  checkAIRateLimit();

  const catList = categories.map((c) => `${c.id}:${c.name}`).join(', ');
  const isPt = lang.startsWith('pt');

  const prompt = `${isPt ? 'Gera uma rotina doméstica completa para este perfil' : 'Generate a complete household routine for this profile'}:
"${sanitize(profile, 500)}"

Categories: ${catList}

Generate 20-40 tasks covering: daily routines, weekly cleaning, monthly maintenance, seasonal/annual tasks.

Return JSON array:
[{"title":"...","priority":"none|low|medium|high","assignedTo":"me|partner|null","categoryId":"...","isRecurring":true,"recurrencePreset":"daily|weekly|monthly|yearly","confidence":1.0}]
Language: ${isPt ? 'Portuguese (PT-PT)' : 'English'}
- Be comprehensive but practical
- Alternate assignments fairly between me/partner
- Include subtask-worthy complex tasks
- Return ONLY JSON array, no markdown.`;

  try {
    const response = await callModel('flash', prompt);
    const json = extractJsonArray(response);
    if (!json) return [];
    const result = JSON.parse(json) as QuickAddResult[];
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('generateFullRoutine failed', err);
    return [];
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 19: Photo → Task
// ═══════════════════════════════════════════════════════════════════════

export async function analyzePhotoForTask(
  photoBase64: string,
  mimeType: string,
  categories: Category[],
  lang: string,
): Promise<PhotoTaskResult> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  checkAIRateLimit();

  const catList = categories.map((c) => `${c.id}:${c.name}`).join(', ');
  const isPt = lang.startsWith('pt');

  const prompt = `${isPt ? 'Analisa esta foto e cria uma tarefa doméstica' : 'Analyze this photo and create a household task'}.
Categories: ${catList}

Return JSON:
{"title":"task title","description":"what needs to be done","priority":"none|low|medium|high|urgent","category":"best category id","shoppingItems":[{"name":"...","quantity":1,"unit":"un","category":"other"}] or null}
Language: ${isPt ? 'Portuguese (PT-PT)' : 'English'}
- If it's food/recipe, include shopping items
- If it's a problem (leak, damage), set appropriate priority
- Return ONLY JSON, no markdown.`;

  try {
    const model = getFlash();
    const result = await model.generateContent([
      { text: prompt },
      { inlineData: { data: photoBase64, mimeType } },
    ]);
    const response = result.response.text();
    const json = extractJson(response);
    if (!json) throw new Error('No JSON');
    return JSON.parse(json) as PhotoTaskResult;
  } catch (err) {
    logger.error('analyzePhotoForTask failed', err);
    return { title: '', description: '', priority: 'none', category: '' };
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 20: Nightly Batch
// ═══════════════════════════════════════════════════════════════════════

export async function runNightlyBatch(
  tasks: Task[],
  categories: Category[],
  myName: string,
  partnerName: string,
  lang: string,
): Promise<BatchNightlyResult> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  const dayKey = new Date().toISOString().split('T')[0];
  const key = ck('nb', dayKey + lang);
  const cached = getCached<BatchNightlyResult>(key, TTL_12H);
  if (cached) return cached;

  checkAIRateLimit();

  const pending = tasks.filter((t) => t.status !== 'completed');
  const noCat = pending.filter((t) => !t.categoryId);
  const noPriority = pending.filter((t) => t.priority === 'none');
  const completedToday = tasks.filter((t) => {
    if (t.status !== 'completed' || !t.completedAt) return false;
    const today = new Date().toISOString().split('T')[0];
    return t.completedAt.toISOString().split('T')[0] === today;
  });

  const isPt = lang.startsWith('pt');
  const prompt = `${isPt ? 'Processamento noturno para o casal' : 'Nightly batch processing for couple'} ${myName} & ${partnerName}.

Tasks without category (suggest categoryId):
${
  noCat
    .slice(0, 10)
    .map((t) => `- id:"${t.id}" "${t.title}"`)
    .join('\n') || 'None'
}

Tasks without priority (suggest priority):
${
  noPriority
    .slice(0, 10)
    .map(
      (t) => `- id:"${t.id}" "${t.title}" due:${t.dueDate?.toISOString().split('T')[0] ?? 'none'}`,
    )
    .join('\n') || 'None'
}

Completed today (for appreciation):
${
  completedToday
    .slice(0, 5)
    .map((t) => `- "${t.title}" by ${t.completedBy ?? '?'}`)
    .join('\n') || 'None'
}

Categories: ${categories.map((c) => `${c.id}:${c.name}`).join(', ')}

Tomorrow pending: ${
    pending.filter((t) => {
      const tmr = new Date();
      tmr.setDate(tmr.getDate() + 1);
      return t.dueDate && t.dueDate.toISOString().split('T')[0] === tmr.toISOString().split('T')[0];
    }).length
  } tasks

Return JSON:
{"recategorized":[{"taskId":"...","suggestedCategoryId":"..."}],"prioritized":[{"taskId":"...","suggestedPriority":"low|medium|high|urgent"}],"dailyTip":"tip for tomorrow in ${isPt ? 'Portuguese' : 'English'}","appreciation":{"message":"if someone did great today","emoji":"🔥"} or null,"patterns":[]}
- Return ONLY JSON, no markdown.`;

  try {
    const response = await callModel('flash', prompt);
    const json = extractJson(response);
    if (!json) throw new Error('No JSON');
    const result = JSON.parse(json) as BatchNightlyResult;
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('runNightlyBatch failed', err);
    return { recategorized: [], prioritized: [], dailyTip: '', patterns: [] };
  }
}

// ═══════════════════════════════════════════════════════════════════════
// FEATURE 21: Bidirectional Translation
// ═══════════════════════════════════════════════════════════════════════

export async function translateBatch(
  texts: string[],
  fromLang: string,
  toLang: string,
): Promise<TranslationResult> {
  if (!isFeatureEnabled('ai_enabled')) {
    throw new Error('AI features are currently disabled');
  }
  if (texts.length === 0) return { translations: [] };
  const key = ck('tr', texts.join('|') + fromLang + toLang);
  const cached = getCached<TranslationResult>(key, TTL_24H);
  if (cached) return cached;

  checkAIRateLimit();

  const prompt = `Translate these texts from ${fromLang} to ${toLang}:
${texts.map((t, i) => `${i + 1}. "${sanitize(t, 200)}"`).join('\n')}

Return JSON:
{"translations":[{"original":"...","translated":"..."}]}
- Keep the same meaning and tone
- Household/domestic context
- Return ONLY JSON, no markdown.`;

  try {
    const response = await callModel('lite', prompt);
    const json = extractJson(response);
    if (!json) return { translations: [] };
    const result = JSON.parse(json) as TranslationResult;
    setCache(key, result);
    return result;
  } catch (err) {
    logger.error('translateBatch failed', err);
    return { translations: [] };
  }
}

// ═══════════════════════════════════════════════════════════════════════
// Utility: Build task context string for chatbot/coaching
// ═══════════════════════════════════════════════════════════════════════

export { buildTaskContext };
