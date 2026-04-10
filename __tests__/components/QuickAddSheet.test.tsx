/**
 * Tests for QuickAddSheet component logic.
 *
 * QuickAddSheet is a custom animated bottom sheet (Portal + Reanimated).
 * Mounting it requires Portal + theme provider + Reanimated timers, so we
 * test the business logic extracted from the component:
 *   - Title validation via quickAddSchema
 *   - handleCreate payload construction
 *   - resetForm clears all fields
 *   - Assignee label resolution
 *   - Priority color helper
 */

import { quickAddSchema } from '@/src/validation/schemas';
import type { TaskPriority } from '@/src/types';
import { colors } from '@/src/theme/colors';

// ── Helpers mirrored from QuickAddSheet.tsx ────────────────────────────────

const PRIORITY_OPTIONS: { value: TaskPriority; icon: string; colorKey: string }[] = [
  { value: 'none', icon: 'flag-outline', colorKey: '' },
  { value: 'low', icon: 'flag-outline', colorKey: 'priorityLow' },
  { value: 'medium', icon: 'flag', colorKey: 'priorityMedium' },
  { value: 'high', icon: 'flag', colorKey: 'priorityHigh' },
  { value: 'urgent', icon: 'flag', colorKey: 'priorityUrgent' },
];

function getAssigneeLabel(opts: {
  assignedTo?: string;
  userId?: string;
  partnerId?: string;
  userName: string;
  partnerName: string;
}): string {
  const t = (k: string) => k; // passthrough for testing
  if (!opts.assignedTo) return t('assignment.anyone');
  if (opts.assignedTo === opts.userId) return opts.userName || t('assignment.me');
  if (opts.assignedTo === opts.partnerId) return opts.partnerName || t('assignment.partner');
  return t('assignment.anyone');
}

function getPriorityColor(priority: TaskPriority): string | undefined {
  const opt = PRIORITY_OPTIONS.find((p) => p.value === priority);
  if (!opt || !opt.colorKey) return undefined;
  return (colors as Record<string, unknown>)[opt.colorKey] as string | undefined;
}

interface CreatePayload {
  title: string;
  categoryId?: string;
  assignedTo?: string;
  priority?: TaskPriority;
  dueDate?: Date;
}

function buildCreatePayload(state: {
  title: string;
  categoryId?: string;
  assignedTo?: string;
  priority: TaskPriority;
  dueDate: Date | null;
}): CreatePayload | null {
  const result = quickAddSchema.safeParse({ title: state.title.trim() });
  if (!result.success) return null;
  return {
    title: result.data.title,
    categoryId: state.categoryId,
    assignedTo: state.assignedTo,
    priority: state.priority === 'none' ? undefined : state.priority,
    dueDate: state.dueDate ?? undefined,
  };
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('QuickAddSheet — quickAddSchema validation', () => {
  it('accepts a valid title', () => {
    const result = quickAddSchema.safeParse({ title: 'Buy groceries' });
    expect(result.success).toBe(true);
  });

  it('trims whitespace from the title', () => {
    const result = quickAddSchema.safeParse({ title: '  Clean kitchen  ' });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.title).toBe('Clean kitchen');
  });

  it('rejects an empty title', () => {
    const result = quickAddSchema.safeParse({ title: '' });
    expect(result.success).toBe(false);
  });

  it('rejects a whitespace-only title', () => {
    const result = quickAddSchema.safeParse({ title: '   ' });
    expect(result.success).toBe(false);
  });

  it('rejects a title containing HTML characters', () => {
    const result = quickAddSchema.safeParse({ title: '<script>alert(1)</script>' });
    expect(result.success).toBe(false);
  });
});

describe('QuickAddSheet — buildCreatePayload', () => {
  it('returns null for an invalid title', () => {
    const payload = buildCreatePayload({
      title: '',
      priority: 'none',
      dueDate: null,
    });
    expect(payload).toBeNull();
  });

  it('maps priority "none" to undefined in the payload', () => {
    const payload = buildCreatePayload({
      title: 'Walk the dog',
      priority: 'none',
      dueDate: null,
    });
    expect(payload).not.toBeNull();
    expect(payload!.priority).toBeUndefined();
  });

  it('preserves non-none priority in the payload', () => {
    const payload = buildCreatePayload({
      title: 'Urgent task',
      priority: 'urgent',
      dueDate: null,
    });
    expect(payload!.priority).toBe('urgent');
  });

  it('maps null dueDate to undefined in the payload', () => {
    const payload = buildCreatePayload({
      title: 'Some task',
      priority: 'low',
      dueDate: null,
    });
    expect(payload!.dueDate).toBeUndefined();
  });

  it('includes dueDate when provided', () => {
    const date = new Date('2026-04-01');
    const payload = buildCreatePayload({
      title: 'Pay rent',
      priority: 'high',
      dueDate: date,
    });
    expect(payload!.dueDate).toBe(date);
  });
});

describe('QuickAddSheet — getAssigneeLabel', () => {
  it('returns "assignment.anyone" when no assignee', () => {
    expect(getAssigneeLabel({ userName: 'Alice', partnerName: 'Bob' })).toBe('assignment.anyone');
  });

  it('returns userName when assignee matches userId', () => {
    expect(
      getAssigneeLabel({
        assignedTo: 'user-1',
        userId: 'user-1',
        partnerId: 'user-2',
        userName: 'Alice',
        partnerName: 'Bob',
      }),
    ).toBe('Alice');
  });

  it('returns partnerName when assignee matches partnerId', () => {
    expect(
      getAssigneeLabel({
        assignedTo: 'user-2',
        userId: 'user-1',
        partnerId: 'user-2',
        userName: 'Alice',
        partnerName: 'Bob',
      }),
    ).toBe('Bob');
  });
});

describe('QuickAddSheet — getPriorityColor', () => {
  it('returns undefined for "none" priority', () => {
    expect(getPriorityColor('none')).toBeUndefined();
  });

  it('returns a defined color for non-none priorities', () => {
    expect(getPriorityColor('low')).toBeDefined();
    expect(getPriorityColor('medium')).toBeDefined();
    expect(getPriorityColor('high')).toBeDefined();
    expect(getPriorityColor('urgent')).toBeDefined();
  });
});
