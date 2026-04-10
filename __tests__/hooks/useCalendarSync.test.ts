/**
 * Tests for useCalendarSync hook.
 */

import { renderHook, act } from '@testing-library/react-native';
import { useCalendarSync } from '@/src/hooks/useCalendarSync';
import { logger } from '@/src/utils/logger';
import type { Task } from '@/src/types';

const mockRequestPermissions = jest.fn();
const mockGetCalendars = jest.fn();
const mockCreateCalendar = jest.fn();
const mockCreateEvent = jest.fn();
const mockUpdateEvent = jest.fn();
const mockDeleteEvent = jest.fn();
const mockGetDefaultCalendar = jest.fn();

jest.mock(
  'expo-calendar',
  () => ({
    requestCalendarPermissionsAsync: (...args: unknown[]) => mockRequestPermissions(...args),
    getCalendarsAsync: (...args: unknown[]) => mockGetCalendars(...args),
    createCalendarAsync: (...args: unknown[]) => mockCreateCalendar(...args),
    createEventAsync: (...args: unknown[]) => mockCreateEvent(...args),
    updateEventAsync: (...args: unknown[]) => mockUpdateEvent(...args),
    deleteEventAsync: (...args: unknown[]) => mockDeleteEvent(...args),
    getDefaultCalendarAsync: (...args: unknown[]) => mockGetDefaultCalendar(...args),
    EntityTypes: { EVENT: 'event' },
    CalendarType: { LOCAL: 'local' },
    CalendarAccessLevel: { OWNER: 'owner' },
  }),
  { virtual: true },
);

jest.mock('react-native', () => ({
  Platform: { OS: 'android' },
}));

// Shared store that can be cleared between tests
const mockStore = new Map<string, string | boolean | number>();

jest.mock('@/src/utils/storage', () => ({
  createSafeStorage: () => ({
    getString: (key: string) => mockStore.get(key) as string | undefined,
    getBoolean: (key: string) => mockStore.get(key) as boolean | undefined,
    getNumber: (key: string) => mockStore.get(key) as number | undefined,
    set: (key: string, value: string | boolean | number) => mockStore.set(key, value),
    delete: (key: string) => mockStore.delete(key),
    contains: (key: string) => mockStore.has(key),
    getAllKeys: () => Array.from(mockStore.keys()),
    remove: (key: string) => mockStore.delete(key),
  }),
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { warn: jest.fn() },
}));

const makeTask = (overrides: Partial<Task> = {}): Task => ({
  id: 'task-1',
  coupleId: 'couple-1',
  categoryId: 'cat-1',
  title: 'Test task',
  status: 'pending',
  priority: 'medium',
  dueDate: new Date(2025, 5, 15),
  createdBy: 'user-1',
  sortOrder: 0,
  isRecurring: false,
  subtasks: [],
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});

describe('useCalendarSync', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockStore.clear();
  });

  it('returns initial state', () => {
    const { result } = renderHook(() => useCalendarSync());

    expect(result.current.isSyncing).toBe(false);
    expect(result.current.requestPermission).toBeInstanceOf(Function);
    expect(result.current.syncTask).toBeInstanceOf(Function);
    expect(result.current.unsyncTask).toBeInstanceOf(Function);
    expect(result.current.syncAllTasks).toBeInstanceOf(Function);
  });

  it('syncAllTasks returns 0 when permission denied', async () => {
    mockRequestPermissions.mockResolvedValue({ status: 'denied' });

    const { result } = renderHook(() => useCalendarSync());
    let count = 0;
    await act(async () => {
      count = await result.current.syncAllTasks([makeTask()]);
    });

    expect(count).toBe(0);
  });

  it('syncAllTasks skips completed tasks', async () => {
    mockRequestPermissions.mockResolvedValue({ status: 'granted' });
    mockGetCalendars.mockResolvedValue([]);
    mockCreateCalendar.mockResolvedValue('cal-1');
    mockCreateEvent.mockResolvedValue('event-1');

    const { result } = renderHook(() => useCalendarSync());
    let count = 0;
    await act(async () => {
      count = await result.current.syncAllTasks([
        makeTask({ status: 'completed' }),
        makeTask({ id: 'task-2', status: 'pending' }),
      ]);
    });

    expect(count).toBe(1); // only the pending task
  });

  it('syncAllTasks skips tasks without dueDate', async () => {
    mockRequestPermissions.mockResolvedValue({ status: 'granted' });
    mockGetCalendars.mockResolvedValue([]);
    mockCreateCalendar.mockResolvedValue('cal-1');

    const { result } = renderHook(() => useCalendarSync());
    let count = 0;
    await act(async () => {
      count = await result.current.syncAllTasks([makeTask({ dueDate: undefined })]);
    });

    expect(count).toBe(0);
  });

  describe('requestPermission', () => {
    it('returns true when permission is granted', async () => {
      mockRequestPermissions.mockResolvedValue({ status: 'granted' });

      const { result } = renderHook(() => useCalendarSync());
      let granted = false;
      await act(async () => {
        granted = await result.current.requestPermission();
      });

      expect(granted).toBe(true);
    });
  });

  describe('syncTask', () => {
    it('returns early when task has no dueDate', async () => {
      const { result } = renderHook(() => useCalendarSync());

      await act(async () => {
        await result.current.syncTask(makeTask({ dueDate: undefined }));
      });

      expect(mockCreateEvent).not.toHaveBeenCalled();
      expect(mockUpdateEvent).not.toHaveBeenCalled();
    });

    it('creates new event when no existing event', async () => {
      mockGetCalendars.mockResolvedValue([]);
      mockCreateCalendar.mockResolvedValue('cal-1');
      mockCreateEvent.mockResolvedValue('event-new');

      const { result } = renderHook(() => useCalendarSync());
      await act(async () => {
        await result.current.syncTask(makeTask({ dueTime: '14:30' }));
      });

      expect(mockCreateEvent).toHaveBeenCalledTimes(1);
      const eventArgs = mockCreateEvent.mock.calls[0];
      expect(eventArgs[0]).toBe('cal-1');
      expect(eventArgs[1].title).toBe('Test task');
      // Check that dueTime is parsed correctly: 14:30
      const startDate: Date = eventArgs[1].startDate;
      expect(startDate.getHours()).toBe(14);
      expect(startDate.getMinutes()).toBe(30);
    });

    it('creates event with default time when no dueTime', async () => {
      mockGetCalendars.mockResolvedValue([]);
      mockCreateCalendar.mockResolvedValue('cal-1');
      mockCreateEvent.mockResolvedValue('event-new');

      const { result } = renderHook(() => useCalendarSync());
      await act(async () => {
        await result.current.syncTask(makeTask({ dueTime: undefined }));
      });

      expect(mockCreateEvent).toHaveBeenCalledTimes(1);
      const startDate: Date = mockCreateEvent.mock.calls[0][1].startDate;
      expect(startDate.getHours()).toBe(9);
      expect(startDate.getMinutes()).toBe(0);
    });

    it('creates event with alarm when reminderMinutesBefore is set', async () => {
      mockGetCalendars.mockResolvedValue([]);
      mockCreateCalendar.mockResolvedValue('cal-1');
      mockCreateEvent.mockResolvedValue('event-new');

      const { result } = renderHook(() => useCalendarSync());
      await act(async () => {
        await result.current.syncTask(makeTask({ reminderMinutesBefore: 15 }));
      });

      const eventConfig = mockCreateEvent.mock.calls[0][1];
      expect(eventConfig.alarms).toEqual([{ relativeOffset: -15 }]);
    });

    it('creates event with empty alarms when no reminder', async () => {
      mockGetCalendars.mockResolvedValue([]);
      mockCreateCalendar.mockResolvedValue('cal-1');
      mockCreateEvent.mockResolvedValue('event-new');

      const { result } = renderHook(() => useCalendarSync());
      await act(async () => {
        await result.current.syncTask(makeTask({ reminderMinutesBefore: undefined }));
      });

      const eventConfig = mockCreateEvent.mock.calls[0][1];
      expect(eventConfig.alarms).toEqual([]);
    });

    it('updates existing event when sync map has entry', async () => {
      mockGetCalendars.mockResolvedValue([]);
      mockCreateCalendar.mockResolvedValue('cal-1');
      mockCreateEvent.mockResolvedValue('existing-event-id');
      mockUpdateEvent.mockResolvedValue(undefined);

      const { result } = renderHook(() => useCalendarSync());

      // First sync creates the event and stores the mapping
      await act(async () => {
        await result.current.syncTask(makeTask());
      });

      expect(mockCreateEvent).toHaveBeenCalledTimes(1);

      // Verify the mapping was stored
      expect(mockStore.get('cal_event:task-1')).toBe('existing-event-id');

      // For the second call, calendar is already cached and verified
      mockGetCalendars.mockResolvedValue([{ id: 'cal-1' }]);

      // Second sync should update (same task ID means existing event in map)
      await act(async () => {
        await result.current.syncTask(makeTask({ title: 'Updated title' }));
      });

      expect(mockUpdateEvent).toHaveBeenCalledTimes(1);
      expect(mockUpdateEvent.mock.calls[0][0]).toBe('existing-event-id');
      expect(mockUpdateEvent.mock.calls[0][1].title).toBe('Updated title');
    });

    it('returns early when getOrCreateCalendar returns null', async () => {
      mockGetCalendars.mockResolvedValue([]);
      mockCreateCalendar.mockRejectedValue(new Error('Cannot create calendar'));

      const { result } = renderHook(() => useCalendarSync());
      await act(async () => {
        await result.current.syncTask(makeTask());
      });

      expect(mockCreateEvent).not.toHaveBeenCalled();
      expect(mockUpdateEvent).not.toHaveBeenCalled();
    });

    it('logs warning when sync fails', async () => {
      mockGetCalendars.mockResolvedValue([]);
      mockCreateCalendar.mockResolvedValue('cal-1');
      mockCreateEvent.mockRejectedValue(new Error('Event creation failed'));

      const { result } = renderHook(() => useCalendarSync());
      await act(async () => {
        await result.current.syncTask(makeTask());
      });

      expect(logger.warn).toHaveBeenCalledWith(
        'Failed to sync task to calendar',
        expect.objectContaining({ taskId: 'task-1' }),
      );
    });
  });

  describe('unsyncTask', () => {
    it('returns early when no event is mapped', async () => {
      const { result } = renderHook(() => useCalendarSync());
      await act(async () => {
        await result.current.unsyncTask('non-existent-task');
      });

      expect(mockDeleteEvent).not.toHaveBeenCalled();
    });

    it('deletes event and cleans up storage', async () => {
      // Pre-populate the sync map directly
      mockStore.set('cal_event:task-1', 'event-to-delete');
      mockDeleteEvent.mockResolvedValue(undefined);

      const { result } = renderHook(() => useCalendarSync());

      await act(async () => {
        await result.current.unsyncTask('task-1');
      });

      expect(mockDeleteEvent).toHaveBeenCalledWith('event-to-delete');
      expect(mockStore.has('cal_event:task-1')).toBe(false);
    });

    it('cleans up storage even when deleteEvent throws', async () => {
      // Pre-populate the sync map directly
      mockStore.set('cal_event:task-1', 'event-already-deleted');
      mockDeleteEvent.mockRejectedValue(new Error('Event not found'));

      const { result } = renderHook(() => useCalendarSync());

      await act(async () => {
        await result.current.unsyncTask('task-1');
      });

      expect(mockDeleteEvent).toHaveBeenCalledWith('event-already-deleted');
      // Storage should still be cleaned up in the catch block
      expect(mockStore.has('cal_event:task-1')).toBe(false);
    });
  });

  describe('getOrCreateCalendar', () => {
    it('returns cached calendar ID when it still exists', async () => {
      // First create a calendar to populate cache
      mockGetCalendars.mockResolvedValue([]);
      mockCreateCalendar.mockResolvedValue('cached-cal-id');
      mockCreateEvent.mockResolvedValue('event-1');

      const { result } = renderHook(() => useCalendarSync());

      // First sync creates the calendar
      await act(async () => {
        await result.current.syncTask(makeTask());
      });

      // Now the calendar is cached; verify it on second call
      mockGetCalendars.mockResolvedValue([{ id: 'cached-cal-id' }]);
      mockCreateEvent.mockResolvedValue('event-2');

      await act(async () => {
        await result.current.syncTask(makeTask({ id: 'task-2' }));
      });

      // createCalendar should only be called once (from the first sync)
      expect(mockCreateCalendar).toHaveBeenCalledTimes(1);
    });

    it('creates new calendar when cached ID no longer exists', async () => {
      // First create a calendar to populate cache
      mockGetCalendars.mockResolvedValue([]);
      mockCreateCalendar.mockResolvedValue('old-cal-id');
      mockCreateEvent.mockResolvedValue('event-1');

      const { result } = renderHook(() => useCalendarSync());

      await act(async () => {
        await result.current.syncTask(makeTask());
      });

      // Calendar was deleted - cached ID no longer valid
      mockGetCalendars.mockResolvedValue([{ id: 'different-cal' }]);
      mockCreateCalendar.mockResolvedValue('new-cal-id');
      mockCreateEvent.mockResolvedValue('event-2');

      await act(async () => {
        await result.current.syncTask(makeTask({ id: 'task-2' }));
      });

      expect(mockCreateCalendar).toHaveBeenCalledTimes(2);
    });

    it('creates new calendar when getCalendarsAsync throws', async () => {
      // First create a calendar to populate cache
      mockGetCalendars.mockResolvedValue([]);
      mockCreateCalendar.mockResolvedValue('first-cal');
      mockCreateEvent.mockResolvedValue('event-1');

      const { result } = renderHook(() => useCalendarSync());

      await act(async () => {
        await result.current.syncTask(makeTask());
      });

      // getCalendarsAsync throws - cached ID can't be verified
      mockGetCalendars.mockRejectedValue(new Error('Calendar access error'));
      mockCreateCalendar.mockResolvedValue('new-cal');
      mockCreateEvent.mockResolvedValue('event-2');

      await act(async () => {
        await result.current.syncTask(makeTask({ id: 'task-2' }));
      });

      expect(mockCreateCalendar).toHaveBeenCalledTimes(2);
    });
  });
});
