/**
 * Tests for notificationScheduler service.
 * Verifies scheduling, cancellation, edge cases (past dates, missing fields,
 * quiet hours, web platform), and storage of notification IDs.
 */

import type { Task } from '@/src/types';

/* ------------------------------------------------------------------ */
/*  Import after mocks                                                 */
/* ------------------------------------------------------------------ */
import { scheduleTaskReminder, cancelTaskReminder } from '@/src/services/notificationScheduler';

/* ------------------------------------------------------------------ */
/*  Mock MMKV store (shared across storage instances)                  */
/* ------------------------------------------------------------------ */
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
const mockScheduleNotificationAsync = jest.fn().mockResolvedValue('notif-id-123');
const mockCancelScheduledNotificationAsync = jest.fn().mockResolvedValue(undefined);

jest.mock('expo-notifications', () => ({
  scheduleNotificationAsync: (...args: unknown[]) => mockScheduleNotificationAsync(...args),
  cancelScheduledNotificationAsync: (...args: unknown[]) =>
    mockCancelScheduledNotificationAsync(...args),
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
const mockT = jest.fn((key: string, opts?: Record<string, string>) => {
  if (key === 'notifications.taskDueTitle') return 'Task Due';
  if (key === 'notifications.taskDueBody') return `${opts?.task} is due at ${opts?.time}`;
  return key;
});

/** Creates a minimal valid task with reminder fields populated. */
function makeTask(overrides: Partial<Task> = {}): Task {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);

  return {
    id: 'task-1',
    coupleId: 'couple-1',
    categoryId: 'cat-1',
    title: 'Buy groceries',
    status: 'pending',
    priority: 'medium',
    dueDate: tomorrow,
    dueTime: '14:30',
    reminderMinutesBefore: 15,
    createdBy: 'user-1',
    sortOrder: 0,
    isRecurring: false,
    subtasks: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  };
}

/* ------------------------------------------------------------------ */
/*  Tests                                                              */
/* ------------------------------------------------------------------ */
describe('notificationScheduler', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockMmkvStore.clear();
    mockPlatformOS = 'ios';
    mockIsQuietHoursActive.mockReturnValue(false);
    mockScheduleNotificationAsync.mockResolvedValue('notif-id-123');
  });

  /* ================================================================ */
  /*  scheduleTaskReminder                                            */
  /* ================================================================ */
  describe('scheduleTaskReminder', () => {
    it('schedules a notification with correct content for a valid task', async () => {
      const task = makeTask();
      await scheduleTaskReminder(task, mockT);

      expect(mockScheduleNotificationAsync).toHaveBeenCalledTimes(1);
      const call = mockScheduleNotificationAsync.mock.calls[0][0];
      expect(call.content).toEqual({
        title: 'Task Due',
        body: 'Buy groceries is due at 14:30',
        data: { taskId: 'task-1' },
        sound: true,
        categoryIdentifier: 'TASK_REMINDER',
      });
      expect(call.trigger).toEqual({
        type: 'date',
        date: expect.any(Date),
        channelId: 'task-reminders',
      });
    });

    it('stores the notification ID in MMKV storage', async () => {
      const task = makeTask();
      await scheduleTaskReminder(task, mockT);

      expect(mockMmkvStore.get('notif:task-1')).toBe('notif-id-123');
    });

    it('cancels existing reminder before scheduling a new one', async () => {
      // Pre-populate a stored notification ID
      mockMmkvStore.set('notif:task-1', 'old-notif-id');

      const task = makeTask();
      await scheduleTaskReminder(task, mockT);

      expect(mockCancelScheduledNotificationAsync).toHaveBeenCalledWith('old-notif-id');
      // New notification should still be scheduled
      expect(mockScheduleNotificationAsync).toHaveBeenCalledTimes(1);
      expect(mockMmkvStore.get('notif:task-1')).toBe('notif-id-123');
    });

    it('computes trigger date correctly (dueTime minus reminderMinutesBefore)', async () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);

      const task = makeTask({
        dueDate: tomorrow,
        dueTime: '10:00',
        reminderMinutesBefore: 30,
      });

      await scheduleTaskReminder(task, mockT);

      const triggerDate: Date = mockScheduleNotificationAsync.mock.calls[0][0].trigger.date;
      expect(triggerDate.getHours()).toBe(9);
      expect(triggerDate.getMinutes()).toBe(30);
    });

    /* -------------------------------------------------------------- */
    /*  Missing fields → no scheduling                                 */
    /* -------------------------------------------------------------- */
    it('does not schedule when dueDate is missing', async () => {
      const task = makeTask({ dueDate: undefined });
      await scheduleTaskReminder(task, mockT);

      expect(mockScheduleNotificationAsync).not.toHaveBeenCalled();
    });

    it('does not schedule when dueTime is missing', async () => {
      const task = makeTask({ dueTime: undefined });
      await scheduleTaskReminder(task, mockT);

      expect(mockScheduleNotificationAsync).not.toHaveBeenCalled();
    });

    it('does not schedule when reminderMinutesBefore is missing', async () => {
      const task = makeTask({ reminderMinutesBefore: undefined });
      await scheduleTaskReminder(task, mockT);

      expect(mockScheduleNotificationAsync).not.toHaveBeenCalled();
    });

    /* -------------------------------------------------------------- */
    /*  Edge cases                                                     */
    /* -------------------------------------------------------------- */
    it('does not schedule when trigger date is in the past', async () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      yesterday.setHours(0, 0, 0, 0);

      const task = makeTask({ dueDate: yesterday, dueTime: '08:00' });
      await scheduleTaskReminder(task, mockT);

      expect(mockScheduleNotificationAsync).not.toHaveBeenCalled();
    });

    it('does not schedule when quiet hours are active at trigger time', async () => {
      mockIsQuietHoursActive.mockReturnValue(true);

      const task = makeTask();
      await scheduleTaskReminder(task, mockT);

      expect(mockScheduleNotificationAsync).not.toHaveBeenCalled();
    });

    it('does nothing on web platform', async () => {
      mockPlatformOS = 'web';

      const task = makeTask();
      await scheduleTaskReminder(task, mockT);

      expect(mockScheduleNotificationAsync).not.toHaveBeenCalled();
      expect(mockCancelScheduledNotificationAsync).not.toHaveBeenCalled();
    });

    it('logs a warning when scheduleNotificationAsync throws', async () => {
      mockScheduleNotificationAsync.mockRejectedValueOnce(new Error('Notification error'));

      const task = makeTask();
      await scheduleTaskReminder(task, mockT);

      expect(mockLoggerWarn).toHaveBeenCalledWith(
        'Failed to schedule notification',
        expect.any(Error),
      );
      // Should not throw
    });

    it('does not store notification ID when scheduling fails', async () => {
      mockScheduleNotificationAsync.mockRejectedValueOnce(new Error('Notification error'));

      const task = makeTask();
      await scheduleTaskReminder(task, mockT);

      expect(mockMmkvStore.has('notif:task-1')).toBe(false);
    });

    it('handles reminderMinutesBefore = 0 (at due time)', async () => {
      const task = makeTask({ reminderMinutesBefore: 0 });
      await scheduleTaskReminder(task, mockT);

      expect(mockScheduleNotificationAsync).toHaveBeenCalledTimes(1);
      const triggerDate: Date = mockScheduleNotificationAsync.mock.calls[0][0].trigger.date;
      expect(triggerDate.getHours()).toBe(14);
      expect(triggerDate.getMinutes()).toBe(30);
    });

    it('passes task title and dueTime to t() for the notification body', async () => {
      const task = makeTask({ title: 'Wash dishes', dueTime: '18:00' });
      // Need a future date so it actually schedules
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);
      task.dueDate = tomorrow;

      await scheduleTaskReminder(task, mockT);

      expect(mockT).toHaveBeenCalledWith('notifications.taskDueTitle');
      expect(mockT).toHaveBeenCalledWith('notifications.taskDueBody', {
        task: 'Wash dishes',
        time: '18:00',
      });
    });
  });

  /* ================================================================ */
  /*  cancelTaskReminder                                              */
  /* ================================================================ */
  describe('cancelTaskReminder', () => {
    it('cancels notification and removes stored ID', async () => {
      mockMmkvStore.set('notif:task-1', 'notif-abc');

      await cancelTaskReminder('task-1');

      expect(mockCancelScheduledNotificationAsync).toHaveBeenCalledWith('notif-abc');
      expect(mockMmkvStore.has('notif:task-1')).toBe(false);
    });

    it('does nothing when no notification is stored for the task', async () => {
      await cancelTaskReminder('task-nonexistent');

      expect(mockCancelScheduledNotificationAsync).not.toHaveBeenCalled();
    });

    it('still removes stored ID when cancelScheduledNotificationAsync throws', async () => {
      mockMmkvStore.set('notif:task-1', 'notif-expired');
      mockCancelScheduledNotificationAsync.mockRejectedValueOnce(new Error('Already fired'));

      await cancelTaskReminder('task-1');

      // Should not throw and should clean up storage
      expect(mockMmkvStore.has('notif:task-1')).toBe(false);
    });

    it('does nothing on web platform', async () => {
      mockPlatformOS = 'web';
      mockMmkvStore.set('notif:task-1', 'notif-abc');

      await cancelTaskReminder('task-1');

      expect(mockCancelScheduledNotificationAsync).not.toHaveBeenCalled();
      // Storage should NOT be cleaned on web (early return before storage check)
      expect(mockMmkvStore.has('notif:task-1')).toBe(true);
    });
  });
});
