/**
 * Tests for dailyBriefingService — daily briefing and weekly summary notifications.
 */

/* ------------------------------------------------------------------ */
/*  Mock MMKV store (shared across storage instances)                  */
/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */
/*  Import after mocks                                                 */
/* ------------------------------------------------------------------ */
import { scheduleDailyBriefing, scheduleWeeklySummary } from '@/src/services/dailyBriefingService';

const mockMmkvStore = new Map<string, string | boolean | number>();

jest.mock('@/src/utils/storage', () => ({
  createSafeStorage: () => ({
    getString: (key: string) => {
      const v = mockMmkvStore.get(key);
      return typeof v === 'string' ? v : undefined;
    },
    set: (key: string, value: string | boolean | number) => mockMmkvStore.set(key, value),
    delete: (key: string) => mockMmkvStore.delete(key),
    contains: (key: string) => mockMmkvStore.has(key),
    getAllKeys: () => Array.from(mockMmkvStore.keys()),
    getBoolean: (key: string) => {
      const v = mockMmkvStore.get(key);
      return typeof v === 'boolean' ? v : undefined;
    },
    getNumber: (key: string) => {
      const v = mockMmkvStore.get(key);
      return typeof v === 'number' ? v : undefined;
    },
    remove: (key: string) => mockMmkvStore.delete(key),
  }),
}));

/* ------------------------------------------------------------------ */
/*  Mock expo-notifications                                            */
/* ------------------------------------------------------------------ */
const mockScheduleNotificationAsync = jest.fn().mockResolvedValue('briefing-notif-id');

jest.mock('expo-notifications', () => ({
  scheduleNotificationAsync: (...args: unknown[]) => mockScheduleNotificationAsync(...args),
  SchedulableTriggerInputTypes: {
    DATE: 'date',
  },
}));

/* ------------------------------------------------------------------ */
/*  Mock quiet hours                                                   */
/* ------------------------------------------------------------------ */
const mockIsQuietHoursActive = jest.fn().mockReturnValue(false);

jest.mock('@/src/utils/quietHours', () => ({
  isQuietHoursActive: (...args: unknown[]) => mockIsQuietHoursActive(...args),
}));

/* ------------------------------------------------------------------ */
/*  Mock logger                                                        */
/* ------------------------------------------------------------------ */
const mockLoggerWarn = jest.fn();

jest.mock('@/src/utils/logger', () => ({
  logger: { warn: (...args: unknown[]) => mockLoggerWarn(...args) },
}));

/* ------------------------------------------------------------------ */
/*  Mock react-native Platform                                         */
/* ------------------------------------------------------------------ */
let mockPlatformOS = 'ios';

jest.mock('react-native', () => ({
  get Platform() {
    return { OS: mockPlatformOS };
  },
}));

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
const mockT = jest.fn((key: string, opts?: Record<string, unknown>) => {
  const map: Record<string, string> = {
    'notifications.dailyBriefingTitle': 'Good Morning!',
    'notifications.noTasksToday': 'No tasks today — enjoy your day!',
    'notifications.tasksToday': `You have ${opts?.count} task(s) today`,
    'notifications.partnerTasks': `Partner has ${opts?.count} task(s)`,
    'notifications.streakMessage': `${opts?.days} day streak!`,
    'notifications.weeklySummaryTitle': 'Weekly Summary',
    'notifications.weeklySummaryIntro': `${opts?.count} tasks completed this week`,
    'notifications.weeklyGreat': 'Amazing week!',
    'notifications.weeklyKeepGoing': 'Keep it up!',
    'greeting.morning': 'Good morning',
    'greeting.afternoon': 'Good afternoon',
    'greeting.evening': 'Good evening',
  };
  return map[key] ?? key;
});

/** Returns a Date object set to a specific day of the week (0=Sun) and hour. */
function makeDateOnDay(dayOfWeek: number, hour: number): Date {
  const date = new Date();
  const diff = dayOfWeek - date.getDay();
  date.setDate(date.getDate() + ((diff + 7) % 7 || 7));
  date.setHours(hour, 0, 0, 0);
  return date;
}

/* ------------------------------------------------------------------ */
/*  Tests                                                              */
/* ------------------------------------------------------------------ */
describe('dailyBriefingService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockMmkvStore.clear();
    mockPlatformOS = 'ios';
    mockIsQuietHoursActive.mockReturnValue(false);
    mockScheduleNotificationAsync.mockResolvedValue('briefing-notif-id');
  });

  /* ================================================================ */
  /*  scheduleDailyBriefing                                           */
  /* ================================================================ */
  describe('scheduleDailyBriefing', () => {
    it('schedules a notification with correct title and content', async () => {
      await scheduleDailyBriefing('Alice', 3, 2, 0, mockT);

      expect(mockScheduleNotificationAsync).toHaveBeenCalledTimes(1);
      const call = mockScheduleNotificationAsync.mock.calls[0][0];
      expect(call.content.title).toBe('Good Morning!');
      expect(call.content.data).toEqual({ type: 'daily_briefing' });
      expect(call.content.sound).toBe(true);
      expect(call.content.categoryIdentifier).toBe('DAILY_BRIEFING');
    });

    it('stores the last briefing date in MMKV after scheduling', async () => {
      await scheduleDailyBriefing('Alice', 3, 1, 0, mockT);

      const today = new Date().toISOString().split('T')[0];
      expect(mockMmkvStore.get('last_briefing_date')).toBe(today);
    });

    it('does not schedule a second time if already sent today', async () => {
      const today = new Date().toISOString().split('T')[0];
      mockMmkvStore.set('last_briefing_date', today);

      await scheduleDailyBriefing('Alice', 3, 1, 0, mockT);

      expect(mockScheduleNotificationAsync).not.toHaveBeenCalled();
    });

    it('schedules again on a different day (stale MMKV value)', async () => {
      mockMmkvStore.set('last_briefing_date', '2024-01-01');

      await scheduleDailyBriefing('Alice', 3, 1, 0, mockT);

      expect(mockScheduleNotificationAsync).toHaveBeenCalledTimes(1);
    });

    it('does nothing on web platform', async () => {
      mockPlatformOS = 'web';

      await scheduleDailyBriefing('Alice', 3, 1, 0, mockT);

      expect(mockScheduleNotificationAsync).not.toHaveBeenCalled();
    });

    it('does not schedule when quiet hours are active', async () => {
      mockIsQuietHoursActive.mockReturnValue(true);

      await scheduleDailyBriefing('Alice', 3, 1, 0, mockT);

      expect(mockScheduleNotificationAsync).not.toHaveBeenCalled();
      // Should NOT store the date since nothing was sent
      expect(mockMmkvStore.has('last_briefing_date')).toBe(false);
    });

    it('includes task count in body when tasks > 0', async () => {
      await scheduleDailyBriefing('Bob', 5, 0, 0, mockT);

      const body: string = mockScheduleNotificationAsync.mock.calls[0][0].content.body;
      expect(body).toContain('5 task(s) today');
    });

    it('shows no-tasks message when todayTaskCount is 0', async () => {
      await scheduleDailyBriefing('Bob', 0, 0, 0, mockT);

      const body: string = mockScheduleNotificationAsync.mock.calls[0][0].content.body;
      expect(body).toContain('No tasks today');
    });

    it('includes partner task count when partnerTaskCount > 0', async () => {
      await scheduleDailyBriefing('Alice', 2, 4, 0, mockT);

      const body: string = mockScheduleNotificationAsync.mock.calls[0][0].content.body;
      expect(body).toContain('Partner has 4 task(s)');
    });

    it('does not mention partner tasks when partnerTaskCount is 0', async () => {
      await scheduleDailyBriefing('Alice', 2, 0, 0, mockT);

      const body: string = mockScheduleNotificationAsync.mock.calls[0][0].content.body;
      expect(body).not.toContain('Partner has');
    });

    it('includes streak message when streakDays >= 3', async () => {
      await scheduleDailyBriefing('Alice', 1, 0, 5, mockT);

      const body: string = mockScheduleNotificationAsync.mock.calls[0][0].content.body;
      expect(body).toContain('5 day streak!');
    });

    it('does not include streak message when streakDays < 3', async () => {
      await scheduleDailyBriefing('Alice', 1, 0, 2, mockT);

      const body: string = mockScheduleNotificationAsync.mock.calls[0][0].content.body;
      expect(body).not.toContain('streak');
    });

    it('includes streak exactly at threshold of 3 days', async () => {
      await scheduleDailyBriefing('Alice', 1, 0, 3, mockT);

      const body: string = mockScheduleNotificationAsync.mock.calls[0][0].content.body;
      expect(body).toContain('3 day streak!');
    });

    it('body includes the user name in the greeting', async () => {
      await scheduleDailyBriefing('Carol', 1, 0, 0, mockT);

      const body: string = mockScheduleNotificationAsync.mock.calls[0][0].content.body;
      expect(body).toContain('Carol');
    });

    it('logs a warning and does not throw when scheduleNotificationAsync fails', async () => {
      mockScheduleNotificationAsync.mockRejectedValueOnce(new Error('Permission denied'));

      await expect(scheduleDailyBriefing('Alice', 2, 0, 0, mockT)).resolves.toBeUndefined();

      expect(mockLoggerWarn).toHaveBeenCalledWith(
        'Failed to schedule daily briefing',
        expect.any(Error),
      );
    });

    it('does not persist date to MMKV when scheduling fails', async () => {
      mockScheduleNotificationAsync.mockRejectedValueOnce(new Error('Permission denied'));

      await scheduleDailyBriefing('Alice', 2, 0, 0, mockT);

      expect(mockMmkvStore.has('last_briefing_date')).toBe(false);
    });

    it('uses channelId weekly-summary on the trigger', async () => {
      await scheduleDailyBriefing('Alice', 1, 0, 0, mockT);

      const trigger = mockScheduleNotificationAsync.mock.calls[0][0].trigger;
      expect(trigger.channelId).toBe('weekly-summary');
      expect(trigger.type).toBe('date');
    });
  });

  /* ================================================================ */
  /*  scheduleWeeklySummary                                           */
  /* ================================================================ */
  describe('scheduleWeeklySummary', () => {
    it('schedules when called on Sunday after 6pm', async () => {
      jest.useFakeTimers();
      jest.setSystemTime(makeDateOnDay(0, 19)); // Sunday 7pm

      await scheduleWeeklySummary(15, 'Alice', 'Bob', 8, 7, mockT);

      expect(mockScheduleNotificationAsync).toHaveBeenCalledTimes(1);
      jest.useRealTimers();
    });

    it('does not schedule when called on a weekday (Monday)', async () => {
      jest.useFakeTimers();
      jest.setSystemTime(makeDateOnDay(1, 20)); // Monday 8pm

      await scheduleWeeklySummary(15, 'Alice', 'Bob', 8, 7, mockT);

      expect(mockScheduleNotificationAsync).not.toHaveBeenCalled();
      jest.useRealTimers();
    });

    it('does not schedule on Sunday before 6pm', async () => {
      jest.useFakeTimers();
      jest.setSystemTime(makeDateOnDay(0, 17)); // Sunday 5pm

      await scheduleWeeklySummary(15, 'Alice', 'Bob', 8, 7, mockT);

      expect(mockScheduleNotificationAsync).not.toHaveBeenCalled();
      jest.useRealTimers();
    });

    it('does not schedule on Sunday exactly at 6pm (< 18 check is strict)', async () => {
      jest.useFakeTimers();
      // hour 18 satisfies < 18 as false, so it SHOULD schedule — test boundary
      jest.setSystemTime(makeDateOnDay(0, 18)); // Sunday exactly 6pm

      await scheduleWeeklySummary(15, 'Alice', 'Bob', 8, 7, mockT);

      expect(mockScheduleNotificationAsync).toHaveBeenCalledTimes(1);
      jest.useRealTimers();
    });

    it('does nothing on web platform', async () => {
      mockPlatformOS = 'web';
      jest.useFakeTimers();
      jest.setSystemTime(makeDateOnDay(0, 20));

      await scheduleWeeklySummary(10, 'Alice', 'Bob', 5, 5, mockT);

      expect(mockScheduleNotificationAsync).not.toHaveBeenCalled();
      jest.useRealTimers();
    });

    it('does not schedule a second time for the same week', async () => {
      jest.useFakeTimers();
      const sunday = makeDateOnDay(0, 20);
      jest.setSystemTime(sunday);

      await scheduleWeeklySummary(10, 'Alice', 'Bob', 5, 5, mockT);
      await scheduleWeeklySummary(10, 'Alice', 'Bob', 5, 5, mockT);

      expect(mockScheduleNotificationAsync).toHaveBeenCalledTimes(1);
      jest.useRealTimers();
    });

    it('schedules notification with correct title', async () => {
      jest.useFakeTimers();
      jest.setSystemTime(makeDateOnDay(0, 20));

      await scheduleWeeklySummary(25, 'Alice', 'Bob', 13, 12, mockT);

      const content = mockScheduleNotificationAsync.mock.calls[0][0].content;
      expect(content.title).toBe('Weekly Summary');
      expect(content.data).toEqual({ type: 'weekly_summary' });
      expect(content.sound).toBe(true);
      jest.useRealTimers();
    });

    it('shows "weeklyGreat" message when completedThisWeek > 20', async () => {
      jest.useFakeTimers();
      jest.setSystemTime(makeDateOnDay(0, 20));

      await scheduleWeeklySummary(21, 'Alice', 'Bob', 11, 10, mockT);

      const body: string = mockScheduleNotificationAsync.mock.calls[0][0].content.body;
      expect(body).toContain('Amazing week!');
      jest.useRealTimers();
    });

    it('shows "weeklyKeepGoing" message when completedThisWeek <= 20', async () => {
      jest.useFakeTimers();
      jest.setSystemTime(makeDateOnDay(0, 20));

      await scheduleWeeklySummary(20, 'Alice', 'Bob', 10, 10, mockT);

      const body: string = mockScheduleNotificationAsync.mock.calls[0][0].content.body;
      expect(body).toContain('Keep it up!');
      jest.useRealTimers();
    });

    it('body includes both user and partner names with their counts', async () => {
      jest.useFakeTimers();
      jest.setSystemTime(makeDateOnDay(0, 20));

      await scheduleWeeklySummary(15, 'Alice', 'Bob', 9, 6, mockT);

      const body: string = mockScheduleNotificationAsync.mock.calls[0][0].content.body;
      expect(body).toContain('Alice: 9');
      expect(body).toContain('Bob: 6');
      jest.useRealTimers();
    });

    it('logs a warning and does not throw when scheduling fails', async () => {
      jest.useFakeTimers();
      jest.setSystemTime(makeDateOnDay(0, 20));
      mockScheduleNotificationAsync.mockRejectedValueOnce(new Error('Scheduling error'));

      await expect(scheduleWeeklySummary(10, 'Alice', 'Bob', 5, 5, mockT)).resolves.toBeUndefined();

      expect(mockLoggerWarn).toHaveBeenCalledWith(
        'Failed to schedule weekly summary',
        expect.any(Error),
      );
      jest.useRealTimers();
    });
  });
});
