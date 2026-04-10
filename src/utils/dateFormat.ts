import i18next from 'i18next';

/** Map of supported language codes to locale identifiers for Intl formatters. */
const LOCALE_MAP: Record<string, string> = {
  pt: 'pt-BR',
  en: 'en-US',
};

/** Cached locale string, invalidated on language change. */
let _cachedLocale: string | null = null;

i18next.on('languageChanged', () => {
  _cachedLocale = null;
});

/** Returns the current locale identifier based on i18next language (cached). */
function getCurrentLocale(): string {
  if (_cachedLocale) return _cachedLocale;
  _cachedLocale = LOCALE_MAP[i18next.language] ?? 'en-US';
  return _cachedLocale;
}

/** Formats a date for display using the current i18n locale. */
export function formatDate(date: Date): string {
  return date.toLocaleDateString(getCurrentLocale(), {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/** Formats a date showing only day and month (short form). */
export function formatDateShort(date: Date): string {
  return date.toLocaleDateString(getCurrentLocale(), {
    day: 'numeric',
    month: 'short',
  });
}

/** Formats a time for display using the current i18n locale. */
export function formatTime(date: Date): string {
  return date.toLocaleTimeString(getCurrentLocale(), {
    hour: '2-digit',
    minute: '2-digit',
  });
}

/** Formats a relative date (e.g., "Today", "Yesterday", "3 days ago"). */
export function formatRelativeDate(date: Date, t: (key: string) => string): string {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.floor((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays < -1) return `${Math.abs(diffDays)}d ${t('tasks.overdue').toLowerCase()}`;
  if (diffDays === -1) return t('tasks.overdue');
  if (diffDays === 0) return t('tasks.dueToday');
  if (diffDays === 1) return t('tasks.dueTomorrow');
  return formatDateShort(date);
}
