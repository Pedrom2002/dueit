import { createSafeStorage } from '@/src/utils/storage';

const storage = createSafeStorage({ id: 'dueit-quiet-hours' });
const KEY_START = 'quiet_start';
const KEY_END = 'quiet_end';
const KEY_ENABLED = 'quiet_enabled';

export interface QuietHoursConfig {
  enabled: boolean;
  startHour: number; // 0-23
  startMinute: number; // 0-59
  endHour: number; // 0-23
  endMinute: number; // 0-59
}

const DEFAULT_CONFIG: QuietHoursConfig = {
  enabled: true,
  startHour: 22,
  startMinute: 0,
  endHour: 7,
  endMinute: 0,
};

export function getQuietHoursConfig(): QuietHoursConfig {
  const enabled = storage.getBoolean(KEY_ENABLED);
  if (enabled === undefined) return DEFAULT_CONFIG;

  const start = storage.getString(KEY_START);
  const end = storage.getString(KEY_END);

  const [startHour, startMinute] = (start ?? '22:00').split(':').map(Number);
  const [endHour, endMinute] = (end ?? '07:00').split(':').map(Number);

  return { enabled, startHour, startMinute, endHour, endMinute };
}

export function setQuietHoursConfig(config: QuietHoursConfig): void {
  storage.set(KEY_ENABLED, config.enabled);
  storage.set(
    KEY_START,
    `${String(config.startHour).padStart(2, '0')}:${String(config.startMinute).padStart(2, '0')}`,
  );
  storage.set(
    KEY_END,
    `${String(config.endHour).padStart(2, '0')}:${String(config.endMinute).padStart(2, '0')}`,
  );
}

/**
 * If the proposed notification date falls within quiet hours, returns a new
 * Date pushed forward to the end of quiet hours on the same (or next) day.
 * Otherwise returns the original date unchanged.
 */
export function adjustForQuietHours(date: Date): Date {
  const config = getQuietHoursConfig();
  if (!config.enabled) return date;

  const currentMinutes = date.getHours() * 60 + date.getMinutes();
  const startMinutes = config.startHour * 60 + config.startMinute;
  const endMinutes = config.endHour * 60 + config.endMinute;

  let inQuiet: boolean;

  // Handle overnight ranges (e.g., 22:00 - 07:00)
  if (startMinutes > endMinutes) {
    inQuiet = currentMinutes >= startMinutes || currentMinutes < endMinutes;
  } else {
    inQuiet = currentMinutes >= startMinutes && currentMinutes < endMinutes;
  }

  if (!inQuiet) return date;

  // Build a result date set to the quiet-hours end time
  const result = new Date(date);
  result.setHours(config.endHour, config.endMinute, 0, 0);

  // If the end time is earlier in the day than the current time (overnight
  // case where current time is >= start), push to the next calendar day.
  if (result <= date) {
    result.setDate(result.getDate() + 1);
  }

  return result;
}

/** Returns true if the current time falls within quiet hours. */
export function isQuietHoursActive(now = new Date()): boolean {
  const config = getQuietHoursConfig();
  if (!config.enabled) return false;

  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const startMinutes = config.startHour * 60 + config.startMinute;
  const endMinutes = config.endHour * 60 + config.endMinute;

  // Handle overnight ranges (e.g., 22:00 - 07:00)
  if (startMinutes > endMinutes) {
    return currentMinutes >= startMinutes || currentMinutes < endMinutes;
  }

  return currentMinutes >= startMinutes && currentMinutes < endMinutes;
}
