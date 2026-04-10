import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/src/services/firebase';
import { useAuthStore } from '@/src/stores/authStore';
import { useRouter } from 'expo-router';
import { logger } from '@/src/utils/logger';
import { createSafeStorage } from '@/src/utils/storage';
import type { EventSubscription } from 'expo-modules-core';

const notifStorage = createSafeStorage({ id: 'notification-permission' });
const PERMISSION_GRANTED_KEY = 'notif_permission_granted';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

async function registerForPushNotifications(): Promise<string | null> {
  if (!Device.isDevice) {
    if (__DEV__) console.log('Push notifications require a physical device');
    return null;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    return null;
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('task-reminders', {
      name: 'Task Reminders',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      sound: 'default',
    });
    await Notifications.setNotificationChannelAsync('partner-activity', {
      name: 'Partner Activity',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
    await Notifications.setNotificationChannelAsync('achievements', {
      name: 'Achievements',
      importance: Notifications.AndroidImportance.DEFAULT,
      sound: 'default',
    });
    await Notifications.setNotificationChannelAsync('weekly-summary', {
      name: 'Weekly Summary',
      importance: Notifications.AndroidImportance.LOW,
    });
  }

  // Setup notification action categories
  await Notifications.setNotificationCategoryAsync('TASK_REMINDER', [
    { identifier: 'MARK_DONE', buttonTitle: 'Mark done', options: { opensAppToForeground: false } },
    { identifier: 'SNOOZE_1H', buttonTitle: 'Snooze 1h', options: { opensAppToForeground: false } },
    { identifier: 'VIEW', buttonTitle: 'View', options: { opensAppToForeground: true } },
  ]);
  await Notifications.setNotificationCategoryAsync('DAILY_BRIEFING', [
    { identifier: 'VIEW', buttonTitle: 'View tasks', options: { opensAppToForeground: true } },
  ]);
  await Notifications.setNotificationCategoryAsync('WEEKLY_SUMMARY', [
    { identifier: 'VIEW', buttonTitle: 'View stats', options: { opensAppToForeground: true } },
  ]);
  await Notifications.setNotificationCategoryAsync('PARTNER_ACTIVITY', [
    { identifier: 'REACT', buttonTitle: 'React ❤️', options: { opensAppToForeground: true } },
    { identifier: 'VIEW', buttonTitle: 'View', options: { opensAppToForeground: true } },
  ]);

  // Use the Expo project ID from EAS config, falling back to the slug-based project ID
  const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;

  const tokenData = await Notifications.getExpoPushTokenAsync({
    projectId,
  });
  return tokenData.data;
}

/**
 * Request notification permission and register for push notifications.
 * Checks MMKV storage to avoid re-requesting if already granted.
 * Can be called externally (e.g., after first task creation).
 */
export async function requestNotificationPermission(): Promise<void> {
  if (notifStorage.getBoolean(PERMISSION_GRANTED_KEY)) return;

  const user = useAuthStore.getState().user;
  if (!user?.id) return;

  try {
    const token = await registerForPushNotifications();
    if (token) {
      notifStorage.set(PERMISSION_GRANTED_KEY, true);
      await updateDoc(doc(db, 'users', user.id), { expoPushToken: token });
    }
  } catch (err) {
    logger.warn('Push notification setup failed', err);
  }
}

/**
 * Pre-loaded service modules to avoid dynamic imports inside listeners.
 * Resolved once at first access, then cached for the app lifetime.
 */
let _taskServicePromise: Promise<typeof import('@/src/services/taskService')> | null = null;
let _snoozePromise: Promise<typeof import('@/src/utils/snooze')> | null = null;

function getTaskService() {
  if (!_taskServicePromise) _taskServicePromise = import('@/src/services/taskService');
  return _taskServicePromise;
}
function getSnoozeUtil() {
  if (!_snoozePromise) _snoozePromise = import('@/src/utils/snooze');
  return _snoozePromise;
}

export function useNotifications() {
  const router = useRouter();
  const { user } = useAuthStore();
  const responseListener = useRef<EventSubscription | null>(null);
  const processingRef = useRef(false);

  useEffect(() => {
    if (!user?.id) return;

    // Pre-warm lazy imports so they're ready when a notification fires
    getTaskService();
    getSnoozeUtil();

    responseListener.current = Notifications.addNotificationResponseReceivedListener(
      async (response) => {
        // Guard against duplicate handling from rapid taps
        if (processingRef.current) return;
        processingRef.current = true;
        try {
          const data = response.notification.request.content.data;
          const actionId = response.actionIdentifier;
          const taskId = typeof data?.taskId === 'string' ? data.taskId : null;
          const notifType = typeof data?.type === 'string' ? data.type : null;

          if (actionId === 'MARK_DONE' && taskId) {
            const svc = await getTaskService();
            const coupleId = useAuthStore.getState().couple?.id;
            const userId = useAuthStore.getState().user?.id;
            if (coupleId && userId) {
              await svc
                .toggleTaskComplete(coupleId, taskId, userId, 'pending')
                .catch((err) => logger.warn('Notification action failed', err));
            }
            return;
          }

          if (actionId === 'REACT' && taskId) {
            router.push(`/task/${taskId}`);
            return;
          }

          if (actionId === 'SNOOZE_1H' && taskId) {
            const { computeSnooze } = await getSnoozeUtil();
            const { date, time } = computeSnooze('1h');
            const svc = await getTaskService();
            const coupleId = useAuthStore.getState().couple?.id;
            if (coupleId) {
              await svc
                .updateTask(coupleId, taskId, { dueDate: date, dueTime: time })
                .catch((err) => logger.warn('Notification action failed', err));
            }
            return;
          }

          // Default tap or VIEW action → navigate
          if (notifType === 'weekly_summary') {
            router.push('/(tabs)/stats' as never);
          } else if (taskId) {
            router.push(`/task/${taskId}`);
          }
        } finally {
          processingRef.current = false;
        }
      },
    );

    return () => {
      responseListener.current?.remove();
    };
  }, [user?.id, router]);
}
