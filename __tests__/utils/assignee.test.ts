import { getAssigneeInfo } from '@/src/utils/assignee';
import type { Task } from '@/src/types';

const baseTask: Task = {
  id: 'task-1',
  coupleId: 'couple-1',
  categoryId: 'cat-1',
  title: 'Test',
  status: 'pending',
  priority: 'none',
  createdBy: 'user-1',
  sortOrder: 0,
  isRecurring: false,
  subtasks: [],
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe('getAssigneeInfo', () => {
  it('returns undefined name when no assignee', () => {
    const result = getAssigneeInfo(baseTask, 'user-1', 'Alice');
    expect(result.name).toBeUndefined();
    expect(result.isMe).toBe(true);
  });

  it('returns user name when assigned to self', () => {
    const task = { ...baseTask, assignedTo: 'user-1' };
    const result = getAssigneeInfo(task, 'user-1', 'Alice', 'Bob');
    expect(result.name).toBe('Alice');
    expect(result.isMe).toBe(true);
  });

  it('returns partner name when assigned to partner', () => {
    const task = { ...baseTask, assignedTo: 'user-2' };
    const result = getAssigneeInfo(task, 'user-1', 'Alice', 'Bob');
    expect(result.name).toBe('Bob');
    expect(result.isMe).toBe(false);
  });

  it('handles missing partner name', () => {
    const task = { ...baseTask, assignedTo: 'user-2' };
    const result = getAssigneeInfo(task, 'user-1', 'Alice');
    expect(result.name).toBeUndefined();
    expect(result.isMe).toBe(false);
  });
});
