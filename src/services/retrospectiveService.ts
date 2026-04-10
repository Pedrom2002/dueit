import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  query,
  orderBy,
  limit,
} from 'firebase/firestore';
import { getAI, getGenerativeModel } from 'firebase/ai';
import firebaseApp, { db } from '@/src/services/firebase';
import { createSafeStorage } from '@/src/utils/storage';
import { logger } from '@/src/utils/logger';
import { withRetry } from '@/src/utils/withRetry';
import type { Task, Category } from '@/src/types';

const storage = createSafeStorage({ id: 'dueit-retro' });
const LAST_PROMPT_KEY = 'lastRetroPromptMonth';
const AI_CACHE_PREFIX = 'retro_ai_';
const AI_CACHE_TTL = 24 * 60 * 60 * 1000; // 24h

export interface Retrospective {
  id: string;
  coupleId: string;
  monthKey: string;
  generatedAt: Date;
  generatedBy: string;
  summary: {
    totalTasks: number;
    myCompleted: number;
    partnerCompleted: number;
    fairnessScore: number;
    weeklyFairness: number[];
  };
  categoryBreakdown: {
    name: string;
    icon: string;
    myCount: number;
    partnerCount: number;
  }[];
  gamification: {
    xpGained: number;
    levelStart: number;
    levelEnd: number;
    streakBest: number;
    badgesUnlocked: string[];
  };
  aiInsights?: string[];
  aiActionItems?: string[];
}

function monthKeyFromDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function previousMonthKey(): string {
  const d = new Date();
  d.setMonth(d.getMonth() - 1);
  return monthKeyFromDate(d);
}

/** Check if we should show the retro prompt. */
export function shouldShowRetroPrompt(): boolean {
  const now = new Date();
  if (now.getDate() < 2) return false; // Wait until at least 2nd of month
  const currentMonth = monthKeyFromDate(now);
  const lastPrompted = storage.getString(LAST_PROMPT_KEY);
  return lastPrompted !== currentMonth;
}

/** Mark that we showed the retro prompt this month. */
export function markRetroPrompted(): void {
  storage.set(LAST_PROMPT_KEY, monthKeyFromDate(new Date()));
}

/** Get the month key for the previous month. */
export function getPreviousMonthKey(): string {
  return previousMonthKey();
}

/** Generate retrospective data from tasks. */
export function generateRetrospective(
  tasks: Task[],
  userId: string,
  partnerId: string | undefined,
  categories: Category[],
  xpGained: number,
  levelStart: number,
  levelEnd: number,
  streakBest: number,
  badgesUnlocked: string[],
  coupleId: string,
): Retrospective {
  const monthKey = previousMonthKey();
  const [year, month] = monthKey.split('-').map(Number);
  const monthStart = new Date(year, month - 1, 1);
  const monthEnd = new Date(year, month, 0, 23, 59, 59);

  const completedInMonth = tasks.filter(
    (tk) =>
      tk.status === 'completed' &&
      tk.completedAt &&
      tk.completedAt >= monthStart &&
      tk.completedAt <= monthEnd,
  );

  const myCompleted = completedInMonth.filter((tk) => tk.completedBy === userId).length;
  const partnerCompleted = partnerId
    ? completedInMonth.filter((tk) => tk.completedBy === partnerId).length
    : 0;
  const total = myCompleted + partnerCompleted;
  const fairnessScore =
    total > 0 ? Math.round(100 - (Math.abs(myCompleted - partnerCompleted) / total) * 100) : 100;

  // Weekly fairness (4 weeks)
  const weeklyFairness: number[] = [];
  for (let w = 0; w < 4; w++) {
    const weekStart = new Date(year, month - 1, 1 + w * 7);
    const weekEnd = new Date(year, month - 1, Math.min(1 + (w + 1) * 7, monthEnd.getDate() + 1));
    const weekTasks = completedInMonth.filter(
      (tk) => tk.completedAt! >= weekStart && tk.completedAt! < weekEnd,
    );
    const wMy = weekTasks.filter((tk) => tk.completedBy === userId).length;
    const wPartner = partnerId ? weekTasks.filter((tk) => tk.completedBy === partnerId).length : 0;
    const wTotal = wMy + wPartner;
    weeklyFairness.push(
      wTotal > 0 ? Math.round(100 - (Math.abs(wMy - wPartner) / wTotal) * 100) : 100,
    );
  }

  // Category breakdown
  const categoryBreakdown = categories
    .map((cat) => {
      const catTasks = completedInMonth.filter((tk) => tk.categoryId === cat.id);
      const myCount = catTasks.filter((tk) => tk.completedBy === userId).length;
      const partnerCount = partnerId
        ? catTasks.filter((tk) => tk.completedBy === partnerId).length
        : 0;
      return { name: cat.name, icon: cat.icon, myCount, partnerCount };
    })
    .filter((c) => c.myCount + c.partnerCount > 0)
    .sort((a, b) => b.myCount + b.partnerCount - (a.myCount + a.partnerCount));

  return {
    id: monthKey,
    coupleId,
    monthKey,
    generatedAt: new Date(),
    generatedBy: userId,
    summary: { totalTasks: total, myCompleted, partnerCompleted, fairnessScore, weeklyFairness },
    categoryBreakdown,
    gamification: { xpGained, levelStart, levelEnd, streakBest, badgesUnlocked },
  };
}

/** Save retrospective to Firestore. */
export async function saveRetrospective(coupleId: string, retro: Retrospective): Promise<void> {
  if (!db) return;
  await withRetry(
    () =>
      setDoc(doc(db, 'couples', coupleId, 'retrospectives', retro.monthKey), {
        ...retro,
        generatedAt: retro.generatedAt,
      }),
    'Save retrospective',
  );
}

/** Load a specific retrospective. */
export async function loadRetrospective(
  coupleId: string,
  monthKey: string,
): Promise<Retrospective | null> {
  if (!db) return null;
  try {
    const snap = await getDoc(doc(db, 'couples', coupleId, 'retrospectives', monthKey));
    if (snap.exists()) {
      const data = snap.data() as Retrospective;
      return {
        ...data,
        generatedAt:
          (data.generatedAt as unknown as { toDate: () => Date }).toDate?.() ??
          new Date(data.generatedAt),
      };
    }
  } catch (err) {
    logger.warn('Failed to load retrospective', err);
  }
  return null;
}

/** List all retrospectives (most recent first). */
export async function listRetrospectives(coupleId: string): Promise<Retrospective[]> {
  if (!db) return [];
  try {
    const q = query(
      collection(db, 'couples', coupleId, 'retrospectives'),
      orderBy('monthKey', 'desc'),
      limit(12),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Retrospective;
      return {
        ...data,
        generatedAt:
          (data.generatedAt as unknown as { toDate: () => Date }).toDate?.() ??
          new Date(data.generatedAt),
      };
    });
  } catch (err) {
    logger.warn('Failed to list retrospectives', err);
    return [];
  }
}

/** Generate AI insights for a retrospective (free for all). */
export async function generateAIInsights(
  retro: Retrospective,
  language: string,
): Promise<{ insights: string[]; actionItems: string[] }> {
  const cacheKey = `${AI_CACHE_PREFIX}${retro.monthKey}`;
  const cached = storage.getString(cacheKey);
  if (cached) {
    try {
      const entry = JSON.parse(cached);
      if (Date.now() - entry.timestamp < AI_CACHE_TTL) {
        return entry.data;
      }
    } catch {}
  }

  try {
    if (!firebaseApp) return { insights: [], actionItems: [] };
    const ai = getAI(firebaseApp);
    const model = getGenerativeModel(ai, { model: 'gemini-2.5-flash' });

    const prompt = `Analyze this couple's household task retrospective for ${retro.monthKey} and provide insights in ${language === 'pt' ? 'Portuguese' : 'English'}.

Data:
- Total tasks: ${retro.summary.totalTasks}
- Partner A completed: ${retro.summary.myCompleted}
- Partner B completed: ${retro.summary.partnerCompleted}
- Fairness score: ${retro.summary.fairnessScore}%
- Weekly fairness trend: ${retro.summary.weeklyFairness.join(', ')}%
- Top categories: ${retro.categoryBreakdown
      .slice(0, 5)
      .map((c) => `${c.name} (A:${c.myCount} B:${c.partnerCount})`)
      .join(', ')}
- XP gained: ${retro.gamification.xpGained}
- Streak best: ${retro.gamification.streakBest}

Respond in JSON format:
{
  "insights": ["insight1", "insight2", "insight3"],
  "actionItems": ["action1", "action2", "action3"]
}

Rules:
- 3 insights about patterns, balance, and progress
- 3 actionable suggestions for next month
- Keep each item under 100 characters
- Be encouraging and constructive
- No personal names, use "Partner A" and "Partner B"`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON in response');

    const parsed = JSON.parse(jsonMatch[0]) as { insights: string[]; actionItems: string[] };
    const data = {
      insights: parsed.insights?.slice(0, 5) ?? [],
      actionItems: parsed.actionItems?.slice(0, 5) ?? [],
    };

    storage.set(cacheKey, JSON.stringify({ data, timestamp: Date.now() }));
    return data;
  } catch (err) {
    logger.warn('AI insights generation failed', err);
    return { insights: [], actionItems: [] };
  }
}
