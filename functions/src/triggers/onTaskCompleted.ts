import { onDocumentUpdated } from 'firebase-functions/v2/firestore';
import { logger } from 'firebase-functions/v2';
import { getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';

interface TaskDoc {
  title?: string;
  status?: string;
  completedBy?: string;
  assignedTo?: string;
  createdBy?: string;
}

/**
 * When a task transitions to completed, push the partner. Done server-side
 * so the partner gets the notification even if the completing user is offline.
 */
export const onTaskCompletedNotify = onDocumentUpdated(
  {
    document: 'couples/{coupleId}/tasks/{taskId}',
    region: 'europe-west1',
  },
  async (event) => {
    const before = event.data?.before.data() as TaskDoc | undefined;
    const after = event.data?.after.data() as TaskDoc | undefined;
    if (!before || !after) return;

    const becameCompleted = before.status !== 'completed' && after.status === 'completed';
    if (!becameCompleted) return;

    const coupleId = event.params.coupleId;
    const completedBy = after.completedBy;
    if (!completedBy) return;

    const db = getFirestore();
    const couple = await db.collection('couples').doc(coupleId).get();
    if (!couple.exists) return;
    const coupleData = couple.data() as { user1Id: string; user2Id?: string };
    const partnerId = coupleData.user1Id === completedBy ? coupleData.user2Id : coupleData.user1Id;
    if (!partnerId) return;

    const partner = await db.collection('users').doc(partnerId).get();
    const fcmToken = partner.data()?.fcmToken;
    if (!fcmToken) return;

    try {
      // Data-only payload: no PII in lock-screen previews. The app resolves
      // the task title client-side via taskId when the notification is tapped.
      await getMessaging().send({
        token: fcmToken,
        data: {
          type: 'task_completed',
          taskId: event.params.taskId,
          coupleId,
        },
        android: { priority: 'high' },
        apns: {
          headers: { 'apns-priority': '5' },
          payload: { aps: { 'content-available': 1 } },
        },
      });
    } catch (err) {
      logger.warn('onTaskCompletedNotify: send failed', { error: String(err), partnerId });
    }
  },
);
