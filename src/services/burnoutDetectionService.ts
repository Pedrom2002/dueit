/**
 * Burnout Detection Service — Analyzes behavioral signals to detect
 * partner overload risk. Pure scoring engine + AI-powered recommendations.
 *
 * 8 signals scored over a rolling 14-day window, weighted into a composite
 * score that maps to risk levels: low / moderate / high / critical.
 */
import { getAI, getGenerativeModel } from 'firebase/ai';
import { createSafeStorage } from '@/src/utils/storage';
import firebaseApp from './firebase';
import { logger } from '@/src/utils/logger';
import type { Task } from '@/src/types';

// ── Types ────────────────────────────────────────────────────────────────

export type BurnoutRiskLevel = 'low' | 'moderate' | 'high' | 'critical';

export interface BurnoutSignal {
  id: string;
  score: number; // 0.0–1.0
  weight: number;
  data: Record<string, number>;
}

export interface BurnoutAnalysis {
  userId: string;
  compositeScore: number; // 0.0–1.0 weighted
  riskLevel: BurnoutRiskLevel;
  signals: BurnoutSignal[];
  triggeredSignals: BurnoutSignal[]; // score > 0.4
  completedCount14d: number;
  analysisTimestamp: number;
}

export interface BurnoutAIRecommendation {
  summary: string;
  recommendations: string[];
  conversationStarter: string;
}

export interface BurnoutDetectionResult {
  myAnalysis: BurnoutAnalysis | null;
  partnerAnalysis: BurnoutAnalysis | null;
  aiRecommendation: BurnoutAIRecommendation | null;
  isLoadingAI: boolean;
  isInsufficient: boolean;
}

// ── Constants ────────────────────────────────────────────────────────────

const ANALYSIS_WINDOW_DAYS = 14;
const SIGNAL_TRIGGER_THRESHOLD = 0.4;
const DISMISS_TTL = 7 * 24 * 60 * 60 * 1000; // 7 days

const SIGNAL_WEIGHTS: Record<string, number> = {
  volume_overload: 0.2,
  priority_concentration: 0.15,
  mental_load_imbalance: 0.15,
  velocity_drop: 0.15,
  overdue_accumulation: 0.1,
  no_rest_days: 0.1,
  late_night_pattern: 0.05,
  backlog_pressure: 0.1,
};

// ── Cache (MMKV) ────────────────────────────────────────────────────────

const burnoutCache = createSafeStorage({ id: 'dueit-burnout' });
const TTL_24H = 24 * 60 * 60 * 1000;

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

function getCached<T>(key: string, ttl: number): T | null {
  const raw = burnoutCache.getString(key);
  if (!raw) return null;
  try {
    const entry: CacheEntry<T> = JSON.parse(raw);
    if (Date.now() - entry.timestamp > ttl) {
      burnoutCache.delete(key);
      return null;
    }
    return entry.data;
  } catch {
    return null;
  }
}

function setCache<T>(key: string, data: T): void {
  burnoutCache.set(key, JSON.stringify({ data, timestamp: Date.now() }));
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

// ── Dismiss helpers (exported for component use) ─────────────────────────

export function isDismissed(userId: string): boolean {
  const ts = burnoutCache.getNumber(`bo_dismissed_${userId}`);
  if (!ts) return false;
  return Date.now() - ts < DISMISS_TTL;
}

export function dismissBurnoutAlert(userId: string): void {
  burnoutCache.set(`bo_dismissed_${userId}`, Date.now());
}

// ── Helpers ──────────────────────────────────────────────────────────────

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function toDate(d: Date | { toDate(): Date }): Date {
  return d instanceof Date ? d : d.toDate();
}

function getCutoff(days: number): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() - days);
}

// ── Signal scoring functions ─────────────────────────────────────────────

function scoreVolumeOverload(
  completedByUser: number,
  totalCompleted: number,
  hasPartner: boolean,
): BurnoutSignal {
  let score = 0;
  const ratio = totalCompleted > 0 ? completedByUser / totalCompleted : 0;
  if (hasPartner && ratio > 0.65) {
    score = clamp01((ratio - 0.5) / 0.35);
  }
  return {
    id: 'volume_overload',
    score,
    weight: SIGNAL_WEIGHTS.volume_overload,
    data: { percent: Math.round(ratio * 100), myCount: completedByUser, total: totalCompleted },
  };
}

function scorePriorityConcentration(
  userHighPriority: number,
  totalHighPriority: number,
  hasPartner: boolean,
): BurnoutSignal {
  let score = 0;
  const share = totalHighPriority > 0 ? userHighPriority / totalHighPriority : 0;
  if (hasPartner && totalHighPriority >= 3 && share > 0.7) {
    score = clamp01((share - 0.5) / 0.4);
  }
  return {
    id: 'priority_concentration',
    score,
    weight: SIGNAL_WEIGHTS.priority_concentration,
    data: { percent: Math.round(share * 100), myCount: userHighPriority, total: totalHighPriority },
  };
}

function scoreMentalLoadImbalance(
  userMentalSubtasks: number,
  totalMentalSubtasks: number,
  hasPartner: boolean,
): BurnoutSignal {
  let score = 0;
  const share = totalMentalSubtasks > 0 ? userMentalSubtasks / totalMentalSubtasks : 0;
  if (hasPartner && totalMentalSubtasks >= 4 && share > 0.65) {
    score = clamp01((share - 0.5) / 0.35);
  }
  return {
    id: 'mental_load_imbalance',
    score,
    weight: SIGNAL_WEIGHTS.mental_load_imbalance,
    data: {
      percent: Math.round(share * 100),
      myCount: userMentalSubtasks,
      total: totalMentalSubtasks,
    },
  };
}

function scoreVelocityDrop(thisWeekCount: number, lastWeekCount: number): BurnoutSignal {
  let score = 0;
  let dropPercent = 0;
  if (lastWeekCount >= 3) {
    const dropRate = 1 - thisWeekCount / lastWeekCount;
    dropPercent = Math.round(Math.max(0, dropRate) * 100);
    if (dropRate > 0.4) {
      score = clamp01(dropRate);
    }
  }
  return {
    id: 'velocity_drop',
    score,
    weight: SIGNAL_WEIGHTS.velocity_drop,
    data: { percent: dropPercent, thisWeek: thisWeekCount, lastWeek: lastWeekCount },
  };
}

function scoreOverdueAccumulation(overdueCount: number): BurnoutSignal {
  let score = 0;
  if (overdueCount >= 3) {
    score = clamp01(overdueCount / 8);
  }
  return {
    id: 'overdue_accumulation',
    score,
    weight: SIGNAL_WEIGHTS.overdue_accumulation,
    data: { count: overdueCount },
  };
}

function scoreNoRestDays(activeDays: number): BurnoutSignal {
  let score = 0;
  if (activeDays >= 12) {
    score = clamp01((activeDays - 10) / 4);
  }
  return {
    id: 'no_rest_days',
    score,
    weight: SIGNAL_WEIGHTS.no_rest_days,
    data: { count: activeDays },
  };
}

function scoreLateNightPattern(lateNightCount: number, totalCompletions: number): BurnoutSignal {
  let score = 0;
  const ratio = totalCompletions > 0 ? lateNightCount / totalCompletions : 0;
  if (totalCompletions >= 5 && ratio > 0.3) {
    score = clamp01((ratio - 0.15) / 0.55);
  }
  return {
    id: 'late_night_pattern',
    score,
    weight: SIGNAL_WEIGHTS.late_night_pattern,
    data: { percent: Math.round(ratio * 100), lateCount: lateNightCount, total: totalCompletions },
  };
}

function scoreBacklogPressure(createdCount: number, completedCount: number): BurnoutSignal {
  let score = 0;
  const ratio = completedCount > 0 ? createdCount / completedCount : 0;
  if (completedCount >= 3 && ratio > 1.3) {
    score = clamp01((ratio - 1.0) / 1.0);
  }
  return {
    id: 'backlog_pressure',
    score,
    weight: SIGNAL_WEIGHTS.backlog_pressure,
    data: { ratio: Math.round(ratio * 10) / 10, created: createdCount, completed: completedCount },
  };
}

// ── Composite scoring ────────────────────────────────────────────────────

function computeRiskLevel(compositeScore: number): BurnoutRiskLevel {
  if (compositeScore >= 0.75) return 'critical';
  if (compositeScore >= 0.5) return 'high';
  if (compositeScore >= 0.25) return 'moderate';
  return 'low';
}

export function computeBurnoutAnalysis(
  tasks: Task[],
  userId: string,
  partnerId: string | undefined,
): BurnoutAnalysis {
  const now = new Date();
  const cutoff14d = getCutoff(ANALYSIS_WINDOW_DAYS);
  const cutoff7d = getCutoff(7);
  const hasPartner = !!partnerId;

  // ── Completed tasks in 14-day window ──
  const completed14d = tasks.filter(
    (tk) => tk.status === 'completed' && tk.completedAt && toDate(tk.completedAt) >= cutoff14d,
  );
  const completedByUser = completed14d.filter((tk) => tk.completedBy === userId);

  // ── 1. Volume overload ──
  const volumeSignal = scoreVolumeOverload(completedByUser.length, completed14d.length, hasPartner);

  // ── 2. Priority concentration ──
  const highPriorityTasks = completed14d.filter(
    (tk) => tk.priority === 'urgent' || tk.priority === 'high',
  );
  const userHighPriority = highPriorityTasks.filter((tk) => tk.completedBy === userId).length;
  const prioritySignal = scorePriorityConcentration(
    userHighPriority,
    highPriorityTasks.length,
    hasPartner,
  );

  // ── 3. Mental load imbalance ──
  let userMentalSubtasks = 0;
  let totalMentalSubtasks = 0;
  for (const task of completed14d) {
    for (const sub of task.subtasks) {
      if (!sub.completed || sub.subtaskType !== 'mental') continue;
      totalMentalSubtasks++;
      const isMyWork =
        sub.completedBy === userId || (!sub.completedBy && task.completedBy === userId);
      if (isMyWork) userMentalSubtasks++;
    }
  }
  const mentalSignal = scoreMentalLoadImbalance(
    userMentalSubtasks,
    totalMentalSubtasks,
    hasPartner,
  );

  // ── 4. Velocity drop (this week vs last week) ──
  const thisWeekCompleted = completedByUser.filter(
    (tk) => toDate(tk.completedAt!) >= cutoff7d,
  ).length;
  const lastWeekCompleted = completedByUser.filter((tk) => {
    const d = toDate(tk.completedAt!);
    return d >= cutoff14d && d < cutoff7d;
  }).length;
  const velocitySignal = scoreVelocityDrop(thisWeekCompleted, lastWeekCompleted);

  // ── 5. Overdue accumulation ──
  const overdueTasks = tasks.filter(
    (tk) =>
      tk.status !== 'completed' &&
      tk.dueDate &&
      toDate(tk.dueDate) < now &&
      (tk.assignedTo === userId || !tk.assignedTo),
  );
  const overdueSignal = scoreOverdueAccumulation(overdueTasks.length);

  // ── 6. No rest days ──
  const activeDays = new Set<string>();
  for (const tk of completedByUser) {
    const d = toDate(tk.completedAt!);
    activeDays.add(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`);
  }
  const restSignal = scoreNoRestDays(activeDays.size);

  // ── 7. Late-night pattern (after 22:00) ──
  const lateNightCount = completedByUser.filter((tk) => {
    const d = toDate(tk.completedAt!);
    return d.getHours() >= 22;
  }).length;
  const lateNightSignal = scoreLateNightPattern(lateNightCount, completedByUser.length);

  // ── 8. Backlog pressure ──
  const createdInWindow = tasks.filter(
    (tk) => tk.createdBy === userId && toDate(tk.createdAt) >= cutoff14d,
  ).length;
  const backlogSignal = scoreBacklogPressure(createdInWindow, completedByUser.length);

  // ── Composite ──
  const signals: BurnoutSignal[] = [
    volumeSignal,
    prioritySignal,
    mentalSignal,
    velocitySignal,
    overdueSignal,
    restSignal,
    lateNightSignal,
    backlogSignal,
  ];

  const compositeScore = signals.reduce((sum, s) => sum + s.score * s.weight, 0);
  const triggeredSignals = signals.filter((s) => s.score >= SIGNAL_TRIGGER_THRESHOLD);

  return {
    userId,
    compositeScore,
    riskLevel: computeRiskLevel(compositeScore),
    signals,
    triggeredSignals,
    completedCount14d: completedByUser.length,
    analysisTimestamp: Date.now(),
  };
}

// ── AI Recommendation ────────────────────────────────────────────────────

function sanitize(text: string, maxLen = 1000): string {
  let cleaned = text.slice(0, 2000).replace(/[<>{}]/g, '');
  const pii = [
    /\b[\w.+-]+@[\w-]+\.[\w.-]+\b/g,
    /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g,
    /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g,
    /\b\d{9}\b/g,
  ];
  for (const p of pii) cleaned = cleaned.replace(p, '[REDACTED]');
  return cleaned.slice(0, maxLen).trim();
}

function extractJson<T>(text: string): T | null {
  // Try to find JSON in the response
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) return null;
  try {
    return JSON.parse(jsonMatch[0]) as T;
  } catch {
    return null;
  }
}

function formatSignals(signals: BurnoutSignal[]): string {
  return signals
    .map((s) => `- ${s.id}: score=${s.score.toFixed(2)}, data=${JSON.stringify(s.data)}`)
    .join('\n');
}

export async function getAIBurnoutRecommendation(
  myAnalysis: BurnoutAnalysis,
  partnerAnalysis: BurnoutAnalysis | null,
  myName: string,
  partnerName: string,
  lang: string,
): Promise<BurnoutAIRecommendation> {
  const isPt = lang.startsWith('pt');
  const dateKey = new Date().toISOString().slice(0, 10);
  const cacheKey = ck('bo', `${myAnalysis.userId}_${dateKey}_${lang}`);

  const cached = getCached<BurnoutAIRecommendation>(cacheKey, TTL_24H);
  if (cached) return cached;

  const mySignals = formatSignals(myAnalysis.triggeredSignals);
  const partnerSection = partnerAnalysis
    ? `\nPERSON B (${sanitize(partnerName, 50)}):
- Risk level: ${partnerAnalysis.riskLevel} (score: ${partnerAnalysis.compositeScore.toFixed(2)})
- Triggered signals:\n${formatSignals(partnerAnalysis.triggeredSignals)}
- Tasks completed (14d): ${partnerAnalysis.completedCount14d}`
    : '\nSingle user (no partner data).';

  const prompt = `${isPt ? 'Analisa' : 'Analyze'} burnout risk data for a couple managing household tasks together.

PERSON A (${sanitize(myName, 50)}):
- Risk level: ${myAnalysis.riskLevel} (score: ${myAnalysis.compositeScore.toFixed(2)})
- Triggered signals:
${mySignals}
- Tasks completed (14d): ${myAnalysis.completedCount14d}
${partnerSection}

Return JSON only:
{"summary":"2-3 ${isPt ? 'frases descrevendo a situacao com empatia, reconhecendo o esforco' : 'sentences describing the situation warmly, acknowledging effort'}","recommendations":["${isPt ? 'dica concreta 1' : 'actionable tip 1'}","${isPt ? 'dica concreta 2' : 'actionable tip 2'}","${isPt ? 'dica concreta 3' : 'actionable tip 3'}"],"conversationStarter":"${isPt ? 'uma pergunta gentil para discutir equilibrio' : 'a gentle question to discuss workload balance'}"}

Rules:
- NEVER blame or shame. Be warm, empathetic, acknowledge hard work.
- Recommendations must be CONCRETE and actionable (swap specific task types, take a day off, delegate, etc.)
- ${isPt ? 'If single user, focus on self-care and personal workload management' : 'If single user, focus on self-care and personal workload management'}.
- Language: ${isPt ? 'Portuguese (PT-PT)' : 'English'}
- Maximum 100 characters per recommendation.
- Return ONLY valid JSON, no markdown fences.`;

  try {
    const ai = getAI(firebaseApp ?? undefined);
    const model = getGenerativeModel(ai, { model: 'gemini-2.5-flash' });
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const parsed = extractJson<BurnoutAIRecommendation>(text);

    if (
      parsed &&
      typeof parsed.summary === 'string' &&
      Array.isArray(parsed.recommendations) &&
      typeof parsed.conversationStarter === 'string'
    ) {
      setCache(cacheKey, parsed);
      return parsed;
    }

    logger.warn('Burnout AI: invalid response structure', { text: text.slice(0, 200) });
  } catch (err) {
    logger.warn('Burnout AI call failed', err);
  }

  // Fallback
  const fallback: BurnoutAIRecommendation = {
    summary: isPt
      ? 'Detetamos sinais de sobrecarga. Cuida de ti e conversa com o teu parceiro sobre o equilíbrio das tarefas.'
      : 'We detected signs of overload. Take care of yourself and discuss task balance with your partner.',
    recommendations: isPt
      ? [
          'Tira um dia de pausa das tarefas domésticas',
          'Pede ao parceiro para assumir tarefas urgentes esta semana',
          'Delega pelo menos 3 tarefas esta semana',
        ]
      : [
          'Take a day off from household tasks',
          'Ask your partner to handle urgent tasks this week',
          'Delegate at least 3 tasks this week',
        ],
    conversationStarter: isPt
      ? 'Como te tens sentido com a divisão de tarefas ultimamente?'
      : 'How have you been feeling about our task division lately?',
  };
  setCache(cacheKey, fallback);
  return fallback;
}
