import { createSafeStorage } from '@/src/utils/storage';
import type { Task } from '@/src/types';

const storage = createSafeStorage({ id: 'dueit-conflict' });

const SNAPSHOTS_KEY = 'daily_snapshots';
const DISMISSED_KEY = 'banner_dismissed_date';
const MAX_HISTORY_DAYS = 30;

// --- Types ---

interface DailySnapshot {
  date: string; // "YYYY-MM-DD"
  fairnessScore: number;
  myCount: number;
  partnerCount: number;
  categoryBreakdown: Record<string, { my: number; partner: number }>;
}

export type ConflictLevel = 'none' | 'mild' | 'moderate' | 'severe';

export interface ConflictState {
  level: ConflictLevel;
  sustainedDays: number;
  overloadedPartner: 'me' | 'partner' | null;
  imbalancedCategories: {
    name: string;
    icon: string;
    dominantPartner: string;
    percentage: number;
  }[];
  suggestions: { taskId: string; title: string; reason: string }[];
  conversationStarters: string[];
}

// --- Helpers ---

function todayStr(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function getSnapshots(): DailySnapshot[] {
  const raw = storage.getString(SNAPSHOTS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveSnapshots(snapshots: DailySnapshot[]): void {
  // Keep only last MAX_HISTORY_DAYS
  const trimmed = snapshots.slice(-MAX_HISTORY_DAYS);
  storage.set(SNAPSHOTS_KEY, JSON.stringify(trimmed));
}

function computeFairnessScore(myCount: number, partnerCount: number): number {
  const total = myCount + partnerCount;
  if (total === 0) return 100;
  return Math.round(100 - (Math.abs(myCount - partnerCount) / total) * 100);
}

function classifyLevel(fairnessScore: number): ConflictLevel {
  if (fairnessScore >= 70) return 'none';
  if (fairnessScore >= 60) return 'mild';
  if (fairnessScore >= 40) return 'moderate';
  return 'severe';
}

// --- Public API ---

/**
 * Record today's snapshot from completed tasks (rolling 7 days).
 * Should be called on task completion and on app foreground.
 */
export function recordDailySnapshot(
  tasks: Task[],
  userId: string,
  partnerId: string | undefined,
  categories: { id: string; name: string; icon: string }[],
): void {
  const today = todayStr();
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);

  const completedRecently = tasks.filter(
    (tk) => tk.status === 'completed' && tk.completedAt && tk.completedAt >= weekAgo,
  );

  const myCount = completedRecently.filter((tk) => tk.completedBy === userId).length;
  const partnerCount = partnerId
    ? completedRecently.filter((tk) => tk.completedBy === partnerId).length
    : 0;

  const categoryBreakdown: Record<string, { my: number; partner: number }> = {};
  for (const cat of categories) {
    const catTasks = completedRecently.filter((tk) => tk.categoryId === cat.id);
    const my = catTasks.filter((tk) => tk.completedBy === userId).length;
    const partner = partnerId ? catTasks.filter((tk) => tk.completedBy === partnerId).length : 0;
    if (my + partner > 0) {
      categoryBreakdown[cat.id] = { my, partner };
    }
  }

  const fairnessScore = computeFairnessScore(myCount, partnerCount);

  const snapshots = getSnapshots().filter((s) => s.date !== today);
  snapshots.push({ date: today, fairnessScore, myCount, partnerCount, categoryBreakdown });
  saveSnapshots(snapshots);
}

/**
 * Analyze conflict state from stored snapshots.
 */
export function analyzeConflict(
  tasks: Task[],
  userId: string,
  partnerId: string | undefined,
  myName: string,
  partnerName: string,
  categories: { id: string; name: string; icon: string }[],
  conversationStarterKeys: string[],
): ConflictState {
  const snapshots = getSnapshots();
  const total = tasks.filter((tk) => tk.status === 'completed').length;

  // Not enough data
  if (total < 5 || !partnerId || snapshots.length === 0) {
    return {
      level: 'none',
      sustainedDays: 0,
      overloadedPartner: null,
      imbalancedCategories: [],
      suggestions: [],
      conversationStarters: [],
    };
  }

  // Use latest snapshot
  const latest = snapshots[snapshots.length - 1];
  const level = classifyLevel(latest.fairnessScore);

  // Count sustained days at current level or worse
  let sustainedDays = 0;
  for (let i = snapshots.length - 1; i >= 0; i--) {
    const snapLevel = classifyLevel(snapshots[i].fairnessScore);
    if (snapLevel === 'none') break;
    sustainedDays++;
  }

  const overloadedPartner: 'me' | 'partner' | null =
    latest.myCount > latest.partnerCount
      ? 'me'
      : latest.partnerCount > latest.myCount
        ? 'partner'
        : null;

  // Find imbalanced categories
  const imbalancedCategories: ConflictState['imbalancedCategories'] = [];
  for (const cat of categories) {
    const data = latest.categoryBreakdown[cat.id];
    if (!data || data.my + data.partner < 2) continue;
    const total = data.my + data.partner;
    const myPct = data.my / total;
    const partnerPct = data.partner / total;
    if (myPct > 0.7) {
      imbalancedCategories.push({
        name: cat.name,
        icon: cat.icon,
        dominantPartner: myName,
        percentage: Math.round(myPct * 100),
      });
    } else if (partnerPct > 0.7) {
      imbalancedCategories.push({
        name: cat.name,
        icon: cat.icon,
        dominantPartner: partnerName,
        percentage: Math.round(partnerPct * 100),
      });
    }
  }

  // Suggest reassignment of overloaded partner's unassigned or assigned-to-them pending tasks
  const suggestions: ConflictState['suggestions'] = [];
  if (level !== 'none' && overloadedPartner) {
    const overloadedId = overloadedPartner === 'me' ? userId : partnerId;
    const pendingForOverloaded = tasks
      .filter(
        (tk) => tk.status !== 'completed' && (tk.assignedTo === overloadedId || !tk.assignedTo),
      )
      .slice(0, 3);

    for (const tk of pendingForOverloaded) {
      suggestions.push({
        taskId: tk.id,
        title: tk.title,
        reason: overloadedPartner === 'me' ? 'reassign_to_partner' : 'reassign_to_me',
      });
    }
  }

  // Conversation starters only for moderate/severe
  const conversationStarters =
    level === 'moderate' || level === 'severe' ? conversationStarterKeys : [];

  return {
    level,
    sustainedDays,
    overloadedPartner,
    imbalancedCategories,
    suggestions,
    conversationStarters,
  };
}

/** Check if the mild banner was dismissed today. */
export function isBannerDismissedToday(): boolean {
  return storage.getString(DISMISSED_KEY) === todayStr();
}

/** Dismiss the mild banner for today. */
export function dismissBannerForToday(): void {
  storage.set(DISMISSED_KEY, todayStr());
}
