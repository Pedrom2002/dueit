import type { TaskPriority } from '@/src/types';

export interface ParsedTask {
  title: string;
  dueDate?: Date;
  dueTime?: string;
  priority?: TaskPriority;
  assignedTo?: string;
}

/** Escape special regex characters to prevent ReDoS attacks. */
function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Priority keywords (PT + EN)
const PRIORITY_MAP: Record<string, TaskPriority> = {
  urgente: 'urgent',
  urgent: 'urgent',
  '!!!': 'urgent',
  '!3': 'urgent',
  alta: 'high',
  high: 'high',
  importante: 'high',
  '!!': 'high',
  '!2': 'high',
  média: 'medium',
  media: 'medium',
  medium: 'medium',
  '!': 'medium',
  '!1': 'medium',
  baixa: 'low',
  low: 'low',
};

// Relative date keywords
const RELATIVE_DAYS_PT: Record<string, number> = {
  hoje: 0,
  amanhã: 1,
  amanha: 1,
};
const RELATIVE_DAYS_EN: Record<string, number> = {
  today: 0,
  tomorrow: 1,
  tmr: 1,
  tmrw: 1,
};

const WEEKDAY_PT_MAP = new Map<string, number>([
  ['domingo', 0],
  ['segunda', 1],
  ['terça', 2],
  ['terca', 2],
  ['quarta', 3],
  ['quinta', 4],
  ['sexta', 5],
  ['sábado', 6],
  ['sabado', 6],
]);
const WEEKDAY_EN_MAP = new Map<string, number>([
  ['sunday', 0],
  ['monday', 1],
  ['tuesday', 2],
  ['wednesday', 3],
  ['thursday', 4],
  ['friday', 5],
  ['saturday', 6],
]);
const ALL_WEEKDAY_NAMES = [...WEEKDAY_PT_MAP.keys(), ...WEEKDAY_EN_MAP.keys()];

// Time regex: "às 14:30", "at 2pm", "14h30", "3:00pm"
const TIME_RE = /(?:às?\s*|at\s*)(\d{1,2})[h:](\d{2})(?:\s*(am|pm))?/i;
const TIME_12H_RE = /(\d{1,2})\s*(am|pm)/i;

function parseTime(input: string): { time: string; cleaned: string } | null {
  let match = input.match(TIME_RE);
  if (match) {
    let hours = parseInt(match[1], 10);
    const minutes = match[2];
    const ampm = match[3]?.toLowerCase();
    if (ampm === 'pm' && hours < 12) hours += 12;
    if (ampm === 'am' && hours === 12) hours = 0;
    return {
      time: `${String(hours).padStart(2, '0')}:${minutes}`,
      cleaned: input.replace(match[0], '').trim(),
    };
  }

  match = input.match(TIME_12H_RE);
  if (match) {
    let hours = parseInt(match[1], 10);
    const ampm = match[2].toLowerCase();
    if (ampm === 'pm' && hours < 12) hours += 12;
    if (ampm === 'am' && hours === 12) hours = 0;
    return {
      time: `${String(hours).padStart(2, '0')}:00`,
      cleaned: input.replace(match[0], '').trim(),
    };
  }

  return null;
}

function parsePriority(input: string): { priority: TaskPriority; cleaned: string } | null {
  const lower = input.toLowerCase();
  for (const [keyword, priority] of Object.entries(PRIORITY_MAP)) {
    const escaped = escapeRegExp(keyword);
    // Use word boundaries for alphabetic keywords to prevent substring matches
    // (e.g. "media" inside "multimedia"). For symbol keywords (!, !!, !!!) use includes.
    const isAlpha = /^[a-záàâãéèêíïóôõúç]+$/i.test(keyword);
    const matched = isAlpha ? new RegExp(`\\b${escaped}\\b`).test(lower) : lower.includes(keyword);
    if (matched) {
      return { priority, cleaned: input.replace(new RegExp(escaped, 'gi'), '').trim() };
    }
  }
  return null;
}

function parseRelativeDate(input: string): { date: Date; cleaned: string } | null {
  const lower = input.toLowerCase();
  const allRelative = { ...RELATIVE_DAYS_PT, ...RELATIVE_DAYS_EN };

  for (const [keyword, daysOffset] of Object.entries(allRelative)) {
    if (lower.includes(keyword)) {
      const date = new Date();
      date.setDate(date.getDate() + daysOffset);
      date.setHours(0, 0, 0, 0);
      return { date, cleaned: input.replace(new RegExp(escapeRegExp(keyword), 'gi'), '').trim() };
    }
  }

  // Try weekday names
  for (const dayName of ALL_WEEKDAY_NAMES) {
    if (lower.includes(dayName)) {
      const targetDay = WEEKDAY_PT_MAP.get(dayName) ?? WEEKDAY_EN_MAP.get(dayName)!;

      const date = new Date();
      const currentDay = date.getDay();
      let daysAhead = targetDay - currentDay;
      if (daysAhead <= 0) daysAhead += 7;
      date.setDate(date.getDate() + daysAhead);
      date.setHours(0, 0, 0, 0);
      return { date, cleaned: input.replace(new RegExp(escapeRegExp(dayName), 'gi'), '').trim() };
    }
  }

  // Try absolute date patterns: "15/03", "03/15", "15 mar"
  const dateSlashRe = /(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?/;
  const dateMatch = input.match(dateSlashRe);
  if (dateMatch) {
    const a = parseInt(dateMatch[1], 10);
    const b = parseInt(dateMatch[2], 10);
    const yearStr = dateMatch[3];
    const year = yearStr
      ? yearStr.length === 2
        ? 2000 + parseInt(yearStr, 10)
        : parseInt(yearStr, 10)
      : new Date().getFullYear();

    // Heuristic: if first number > 12, it's day/month (EU format)
    const [day, month] = a > 12 ? [a, b] : [b, a];
    const date = new Date(year, month - 1, day);
    date.setHours(0, 0, 0, 0);
    if (!isNaN(date.getTime())) {
      return { date, cleaned: input.replace(dateMatch[0], '').trim() };
    }
  }

  return null;
}

function parseAssignee(input: string): { assignedTo: string; cleaned: string } | null {
  const patterns = [
    { re: /\b(?:para mim|for me|meu|my)\b/i, value: 'me' },
    { re: /\b(?:para (?:ele|ela|parceiro|parceira)|for (?:partner|him|her))\b/i, value: 'partner' },
    { re: /@me\b/i, value: 'me' },
    { re: /@partner\b/i, value: 'partner' },
  ];

  for (const { re, value } of patterns) {
    if (re.test(input)) {
      return { assignedTo: value, cleaned: input.replace(re, '').trim() };
    }
  }
  return null;
}

/**
 * Parses a natural language string into a structured task object.
 * Supports PT and EN, extracts: date, time, priority, assignee.
 *
 * Examples:
 * - "Comprar leite amanhã às 10:00 !urgente" → title: "Comprar leite", dueDate: tomorrow, dueTime: "10:00", priority: "urgent"
 * - "Buy milk tomorrow at 3pm for me" → title: "Buy milk", dueDate: tomorrow, dueTime: "15:00", assignedTo: "me"
 */
export function parseNaturalLanguageTask(input: string): ParsedTask {
  let remaining = input.trim();
  let dueDate: Date | undefined;
  let dueTime: string | undefined;
  let priority: TaskPriority | undefined;
  let assignedTo: string | undefined;

  // Extract in order: time, priority, assignee, date
  const timeResult = parseTime(remaining);
  if (timeResult) {
    dueTime = timeResult.time;
    remaining = timeResult.cleaned;
  }

  const priorityResult = parsePriority(remaining);
  if (priorityResult) {
    priority = priorityResult.priority;
    remaining = priorityResult.cleaned;
  }

  const assigneeResult = parseAssignee(remaining);
  if (assigneeResult) {
    assignedTo = assigneeResult.assignedTo;
    remaining = assigneeResult.cleaned;
  }

  const dateResult = parseRelativeDate(remaining);
  if (dateResult) {
    dueDate = dateResult.date;
    remaining = dateResult.cleaned;
  }

  // Clean up remaining title
  const title = remaining
    .replace(/\s{2,}/g, ' ')
    .replace(/^[-–,\s]+|[-–,\s]+$/g, '')
    .trim();

  return {
    title: title || input.trim(),
    ...(dueDate && { dueDate }),
    ...(dueTime && { dueTime }),
    ...(priority && { priority }),
    ...(assignedTo && { assignedTo }),
  };
}
