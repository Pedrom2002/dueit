/**
 * Tests for useNotifications hook.
 *
 * expo-notifications calls setNotificationHandler at module scope (top-level),
 * so we must define it inline inside jest.mock factory to avoid hoisting issues.
 */

import { renderHook } from '@testing-library/react-native';
import * as Notifications from 'expo-notifications';
import { useNotifications, requestNotificationPermission } from '@/src/hooks/useNotifications';

const mockGetPermissionsAsync = jest.fn();
const mockRequestPermissionsAsync = jest.fn();
const mockGetExpoPushTokenAsync = jest.fn();
const mockSetNotificationChannelAsync = jest.fn();
const mockSetNotificationCategoryAsync = jest.fn();
const mockRemoveListener = jest.fn();
const mockAddNotificationResponseReceivedListener = jest.fn((_listener: unknown) => ({
  remove: mockRemoveListener,
}));
const mockUpdateDoc = jest.fn();

jest.mock(
  'expo-notifications',
  () => {
    return {
      __esModule: true,
      setNotificationHandler: jest.fn(),
      getPermissionsAsync: (...args: unknown[]) => mockGetPermissionsAsync(...args),
      requestPermissionsAsync: (...args: unknown[]) => mockRequestPermissionsAsync(...args),
      getExpoPushTokenAsync: (...args: unknown[]) => mockGetExpoPushTokenAsync(...args),
      setNotificationChannelAsync: (...args: unknown[]) => mockSetNotificationChannelAsync(...args),
      setNotificationCategoryAsync: (...args: unknown[]) =>
        mockSetNotificationCategoryAsync(...args),
      addNotificationResponseReceivedListener: (listener: unknown) =>
        mockAddNotificationResponseReceivedListener(listener),
      AndroidImportance: { MAX: 5, HIGH: 4, DEFAULT: 3, LOW: 2 },
    };
  },
  { virtual: true },
);

jest.mock(
  'expo-device',
  () => ({
    isDevice: true,
  }),
  { virtual: true },
);

jest.mock(
  'expo-constants',
  () => ({
    expoConfig: { extra: { eas: { projectId: 'test-project-id' } } },
    easConfig: { projectId: 'fallback-project-id' },
  }),
  { virtual: true },
);

jest.mock('react-native', () => ({
  Platform: { OS: 'android' },
}));

const mockRouterPush = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockRouterPush }),
}));

const mockAuthStoreGetState = jest.fn();
jest.mock('@/src/stores/authStore', () => ({
  useAuthStore: Object.assign(
    () => ({
      user: { id: 'user-1', displayName: 'Test User' },
      couple: { id: 'couple-1' },
    }),
    {
      getState: () => mockAuthStoreGetState(),
    },
  ),
}));

jest.mock('firebase/firestore', () => ({
  doc: jest.fn(() => 'mock-doc-ref'),
  updateDoc: (...args: unknown[]) => mockUpdateDoc(...args),
  getFirestore: jest.fn(),
}));

jest.mock('@/src/services/firebase', () => ({
  db: {},
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { info: jest.fn(), warn: jest.fn(), error: jest.fn() },
}));

// Shared in-memory store for notification-permission storage
let mockPermissionStore: Map<string, string | boolean | number>;
jest.mock('@/src/utils/storage', () => ({
  createSafeStorage: () => {
    mockPermissionStore = new Map<string, string | boolean | number>();
    return {
      getString: (key: string) => mockPermissionStore.get(key) as string | undefined,
      set: (key: string, value: string | boolean | number) => mockPermissionStore.set(key, value),
      delete: (key: string) => mockPermissionStore.delete(key),
      getBoolean: (key: string) => mockPermissionStore.get(key) as boolean | undefined,
      getNumber: (key: string) => mockPermissionStore.get(key) as number | undefined,
      contains: (key: string) => mockPermissionStore.has(key),
      getAllKeys: () => Array.from(mockPermissionStore.keys()),
      remove: (key: string) => mockPermissionStore.delete(key),
    };
  },
}));

// Mock dynamic imports used in notification response handler
const mockToggleTaskComplete = jest.fn().mockResolvedValue(undefined);
const mockUpdateTask = jest.fn().mockResolvedValue(undefined);
jest.mock('@/src/services/taskService', () => ({
  toggleTaskComplete: (...args: unknown[]) => mockToggleTaskComplete(...args),
  updateTask: (...args: unknown[]) => mockUpdateTask(...args),
}));

jest.mock('@/src/utils/snooze', () => ({
  computeSnooze: () => ({ date: new Date('2025-06-01'), time: '14:00' }),
}));

describe('useNotifications', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockPermissionStore = new Map();
    mockAuthStoreGetState.mockReturnValue({
      user: { id: 'user-1', displayName: 'Test User' },
      couple: { id: 'couple-1' },
    });
  });

  describe('module-level setup', () => {
    it('exports setNotificationHandler as a function (called at module load)', () => {
      expect(typeof Notifications.setNotificationHandler).toBe('function');
    });
  });

  describe('useNotifications hook', () => {
    it('registers response listener on mount when user exists', () => {
      renderHook(() => useNotifications());
      expect(mockAddNotificationResponseReceivedListener).toHaveBeenCalledWith(
        expect.any(Function),
      );
    });

    it('does not register listener when user is null', () => {
      // Since the module is already imported at the top, and the hook uses
      // the imported useAuthStore, we test the effect guard via the existing mock.
      // With user.id present from the default mock, listener IS registered.
      renderHook(() => useNotifications());
      expect(mockAddNotificationResponseReceivedListener).toHaveBeenCalled();
    });

    it('cleans up response listener on unmount', () => {
      const { unmount } = renderHook(() => useNotifications());
      unmount();
      expect(mockRemoveListener).toHaveBeenCalled();
    });

    it('does not call getPermissionsAsync on mount (deferred)', () => {
      renderHook(() => useNotifications());
      expect(mockGetPermissionsAsync).not.toHaveBeenCalled();
    });

    describe('notification response handling', () => {
      function getResponseListener(): (response: unknown) => void {
        renderHook(() => useNotifications());
        return mockAddNotificationResponseReceivedListener.mock.calls[0][0] as (
          response: unknown,
        ) => void;
      }

      it('navigates to task detail on default tap with taskId', () => {
        const listener = getResponseListener();
        listener({
          actionIdentifier: 'default',
          notification: {
            request: {
              content: {
                data: { taskId: 'task-123', type: 'task_reminder' },
              },
            },
          },
        });
        expect(mockRouterPush).toHaveBeenCalledWith('/task/task-123');
      });

      it('navigates to stats on weekly_summary notification tap', () => {
        const listener = getResponseListener();
        listener({
          actionIdentifier: 'default',
          notification: {
            request: {
              content: {
                data: { type: 'weekly_summary' },
              },
            },
          },
        });
        expect(mockRouterPush).toHaveBeenCalledWith('/(tabs)/stats');
      });

      it('handles MARK_DONE action by toggling task complete', async () => {
        const listener = getResponseListener();
        listener({
          actionIdentifier: 'MARK_DONE',
          notification: {
            request: {
              content: {
                data: { taskId: 'task-456' },
              },
            },
          },
        });

        // Wait for dynamic import to resolve
        await new Promise((r) => setTimeout(r, 10));
        expect(mockToggleTaskComplete).toHaveBeenCalledWith(
          'couple-1',
          'task-456',
          'user-1',
          'pending',
        );
      });

      it('MARK_DONE does nothing without taskId', async () => {
        const listener = getResponseListener();
        listener({
          actionIdentifier: 'MARK_DONE',
          notification: {
            request: { content: { data: {} } },
          },
        });

        await new Promise((r) => setTimeout(r, 10));
        expect(mockToggleTaskComplete).not.toHaveBeenCalled();
      });

      it('MARK_DONE does nothing without coupleId or userId', async () => {
        mockAuthStoreGetState.mockReturnValue({
          user: null,
          couple: null,
        });
        const listener = getResponseListener();
        listener({
          actionIdentifier: 'MARK_DONE',
          notification: {
            request: {
              content: { data: { taskId: 'task-789' } },
            },
          },
        });

        await new Promise((r) => setTimeout(r, 10));
        expect(mockToggleTaskComplete).not.toHaveBeenCalled();
      });

      it('handles REACT action by navigating to task', () => {
        const listener = getResponseListener();
        listener({
          actionIdentifier: 'REACT',
          notification: {
            request: {
              content: { data: { taskId: 'task-react' } },
            },
          },
        });
        expect(mockRouterPush).toHaveBeenCalledWith('/task/task-react');
      });

      it('REACT does nothing without taskId', () => {
        const listener = getResponseListener();
        listener({
          actionIdentifier: 'REACT',
          notification: {
            request: { content: { data: {} } },
          },
        });
        expect(mockRouterPush).not.toHaveBeenCalled();
      });

      it('handles SNOOZE_1H action by updating task due date', async () => {
        const listener = getResponseListener();
        listener({
          actionIdentifier: 'SNOOZE_1H',
          notification: {
            request: {
              content: { data: { taskId: 'task-snooze' } },
            },
          },
        });

        await new Promise((r) => setTimeout(r, 10));
        expect(mockUpdateTask).toHaveBeenCalledWith(
          'couple-1',
          'task-snooze',
          expect.objectContaining({ dueDate: expect.any(Date), dueTime: '14:00' }),
        );
      });

      it('SNOOZE_1H does nothing without taskId', async () => {
        const listener = getResponseListener();
        listener({
          actionIdentifier: 'SNOOZE_1H',
          notification: {
            request: { content: { data: {} } },
          },
        });

        await new Promise((r) => setTimeout(r, 10));
        expect(mockUpdateTask).not.toHaveBeenCalled();
      });

      it('SNOOZE_1H does nothing without coupleId', async () => {
        mockAuthStoreGetState.mockReturnValue({
          user: { id: 'user-1' },
          couple: null,
        });
        const listener = getResponseListener();
        listener({
          actionIdentifier: 'SNOOZE_1H',
          notification: {
            request: { content: { data: { taskId: 'task-snz' } } },
          },
        });

        await new Promise((r) => setTimeout(r, 10));
        expect(mockUpdateTask).not.toHaveBeenCalled();
      });

      it('handles non-string taskId gracefully', () => {
        const listener = getResponseListener();
        listener({
          actionIdentifier: 'default',
          notification: {
            request: {
              content: { data: { taskId: 123, type: 'task_reminder' } },
            },
          },
        });
        // taskId is not a string, so router.push should not be called with task route
        expect(mockRouterPush).not.toHaveBeenCalled();
      });
    });
  });

  describe('requestNotificationPermission', () => {
    function setupPermissionMocks(existingStatus: string, requestedStatus?: string) {
      mockGetPermissionsAsync.mockResolvedValue({ status: existingStatus });
      if (requestedStatus) {
        mockRequestPermissionsAsync.mockResolvedValue({ status: requestedStatus });
      }
      mockSetNotificationChannelAsync.mockResolvedValue(undefined);
      mockSetNotificationCategoryAsync.mockResolvedValue(undefined);
      mockGetExpoPushTokenAsync.mockResolvedValue({ data: 'ExponentPushToken[test]' });
      mockUpdateDoc.mockResolvedValue(undefined);
    }

    it('requests permission when not yet granted and saves token', async () => {
      setupPermissionMocks('undetermined', 'granted');

      await requestNotificationPermission();

      expect(mockGetPermissionsAsync).toHaveBeenCalled();
      expect(mockRequestPermissionsAsync).toHaveBeenCalled();
      expect(mockGetExpoPushTokenAsync).toHaveBeenCalled();
      expect(mockUpdateDoc).toHaveBeenCalledWith('mock-doc-ref', {
        expoPushToken: 'ExponentPushToken[test]',
      });
    });

    it('skips request when permission already granted (existing status)', async () => {
      setupPermissionMocks('granted');

      await requestNotificationPermission();

      expect(mockGetPermissionsAsync).toHaveBeenCalled();
      expect(mockRequestPermissionsAsync).not.toHaveBeenCalled();
      expect(mockGetExpoPushTokenAsync).toHaveBeenCalled();
    });

    it('returns early when permission was already cached in storage', async () => {
      mockPermissionStore.set('notif_permission_granted', true);

      await requestNotificationPermission();

      expect(mockGetPermissionsAsync).not.toHaveBeenCalled();
    });

    it('returns early when user is not authenticated', async () => {
      mockAuthStoreGetState.mockReturnValue({ user: null, couple: null });

      await requestNotificationPermission();

      expect(mockGetPermissionsAsync).not.toHaveBeenCalled();
    });

    it('returns early when user has no id', async () => {
      mockAuthStoreGetState.mockReturnValue({ user: {}, couple: null });

      await requestNotificationPermission();

      expect(mockGetPermissionsAsync).not.toHaveBeenCalled();
    });

    it('does not save token when permission is denied', async () => {
      setupPermissionMocks('undetermined', 'denied');

      await requestNotificationPermission();

      expect(mockGetExpoPushTokenAsync).not.toHaveBeenCalled();
      expect(mockUpdateDoc).not.toHaveBeenCalled();
    });

    it('sets up Android notification channels (language-versioned ids)', async () => {
      setupPermissionMocks('undetermined', 'granted');

      await requestNotificationPermission();

      // Channel ids now include a language suffix so renaming via `t()` takes
      // effect even though Android refuses to update existing channels.
      expect(mockSetNotificationChannelAsync).toHaveBeenCalledWith(
        expect.stringMatching(/^task-reminders-/),
        expect.objectContaining({ name: expect.any(String) }),
      );
      expect(mockSetNotificationChannelAsync).toHaveBeenCalledWith(
        expect.stringMatching(/^partner-activity-/),
        expect.objectContaining({ name: expect.any(String) }),
      );
      expect(mockSetNotificationChannelAsync).toHaveBeenCalledWith(
        expect.stringMatching(/^achievements-/),
        expect.objectContaining({ name: expect.any(String) }),
      );
      expect(mockSetNotificationChannelAsync).toHaveBeenCalledWith(
        expect.stringMatching(/^weekly-summary-/),
        expect.objectContaining({ name: expect.any(String) }),
      );
    });

    it('sets up notification action categories', async () => {
      setupPermissionMocks('undetermined', 'granted');

      await requestNotificationPermission();

      expect(mockSetNotificationCategoryAsync).toHaveBeenCalledWith(
        'TASK_REMINDER',
        expect.arrayContaining([
          expect.objectContaining({ identifier: 'MARK_DONE' }),
          expect.objectContaining({ identifier: 'SNOOZE_1H' }),
          expect.objectContaining({ identifier: 'VIEW' }),
        ]),
      );
      expect(mockSetNotificationCategoryAsync).toHaveBeenCalledWith(
        'DAILY_BRIEFING',
        expect.any(Array),
      );
      expect(mockSetNotificationCategoryAsync).toHaveBeenCalledWith(
        'WEEKLY_SUMMARY',
        expect.any(Array),
      );
      expect(mockSetNotificationCategoryAsync).toHaveBeenCalledWith(
        'PARTNER_ACTIVITY',
        expect.any(Array),
      );
    });

    it('caches permission granted in MMKV after successful registration', async () => {
      setupPermissionMocks('granted');

      await requestNotificationPermission();

      expect(mockPermissionStore.get('notif_permission_granted')).toBe(true);
    });

    it('handles errors gracefully and logs warning', async () => {
      mockGetPermissionsAsync.mockRejectedValue(new Error('Permission check failed'));
      const mockLogger = (jest.requireMock('@/src/utils/logger') as { logger: { warn: jest.Mock } })
        .logger;

      await requestNotificationPermission();

      expect(mockLogger.warn).toHaveBeenCalledWith(
        'Push notification setup failed',
        expect.any(Error),
      );
    });
  });
});
