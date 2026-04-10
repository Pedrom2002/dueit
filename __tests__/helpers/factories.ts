import type { Task, User, Couple, Category, Subtask } from '@/src/types';

let _idCounter = 0;

function uniqueId(prefix = 'id'): string {
  return `${prefix}-${++_idCounter}`;
}

/** Reset the ID counter between test suites if needed. */
export function resetFactoryIds(): void {
  _idCounter = 0;
}

export function buildUser(overrides: Partial<User> = {}): User {
  const id = overrides.id ?? uniqueId('user');
  return {
    id,
    email: `${id}@test.com`,
    displayName: 'Test User',
    timezone: 'UTC',
    createdAt: new Date('2026-01-01'),
    ...overrides,
  };
}

export function buildCouple(overrides: Partial<Couple> = {}): Couple {
  return {
    id: uniqueId('couple'),
    user1Id: 'user-1',
    inviteCode: 'ABCD1234EFGH',
    status: 'active',
    createdAt: new Date('2026-01-01'),
    ...overrides,
  };
}

export function buildTask(overrides: Partial<Task> = {}): Task {
  return {
    id: uniqueId('task'),
    coupleId: 'couple-1',
    categoryId: 'cat-1',
    title: 'Test Task',
    description: '',
    status: 'pending',
    priority: 'none',
    createdBy: 'user-1',
    sortOrder: 0,
    isRecurring: false,
    subtasks: [],
    createdAt: new Date('2026-01-15'),
    updatedAt: new Date('2026-01-15'),
    ...overrides,
  };
}

export function buildSubtask(overrides: Partial<Subtask> = {}): Subtask {
  return {
    id: uniqueId('subtask'),
    title: 'Test Subtask',
    completed: false,
    sortOrder: 0,
    ...overrides,
  };
}

export function buildCategory(overrides: Partial<Category> = {}): Category {
  return {
    id: uniqueId('cat'),
    name: 'Test Category',
    icon: '📋',
    color: '#6366F1',
    coupleId: 'couple-1',
    sortOrder: 0,
    isDefault: false,
    createdAt: new Date('2026-01-01'),
    ...overrides,
  };
}
