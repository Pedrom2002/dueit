import type { Task } from '@/src/types';

/** Returns the assignee's display name and whether the task is assigned to the current user. */
export function getAssigneeInfo(
  task: Task,
  userId: string,
  userName: string,
  partnerName?: string,
) {
  if (!task.assignedTo) return { name: undefined, isMe: true };
  if (task.assignedTo === userId) return { name: userName, isMe: true };
  return { name: partnerName, isMe: false };
}
