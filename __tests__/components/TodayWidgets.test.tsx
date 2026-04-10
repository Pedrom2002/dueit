/**
 * Tests for TodayWidgets component logic.
 *
 * TodayWidgets.tsx exports three components:
 *   - TodayEventsList  — horizontal list of CalendarEvents for today
 *   - ShoppingReminder — card summarising pending shopping items
 *   - PinnedNotesList  — horizontal list of pinned SharedNotes
 *
 * All three components depend on the full RN + Paper + vector-icons stack which
 * cannot be rendered hermetically without transformIgnorePatterns.  Following
 * the established project convention (TaskCard.test.tsx, AIChatInterface.test.tsx)
 * we extract and test the pure presentation / filtering logic:
 *   - Empty-guard rules (return null when collection is empty)
 *   - Item-count display and ellipsis truncation (ShoppingReminder)
 *   - Completion-percentage calculation (todayCompleted / todayTotal)
 *   - Assignee label selection (userName vs partnerName)
 *   - Time formatting for events (time + endTime, time only, allDay)
 *   - Note title fallback when title is empty
 */

import type { CalendarEvent, SharedNote } from '@/src/types';

// ─────────────────────────────────────────────────────────────────────────────
// Helpers / fixtures
// ─────────────────────────────────────────────────────────────────────────────

function makeEvent(overrides: Partial<CalendarEvent> = {}): CalendarEvent {
  return {
    id: 'evt-1',
    coupleId: 'couple-1',
    title: 'Doctor appointment',
    date: new Date('2026-03-08'),
    color: '#FF6B6B',
    createdBy: 'user-1',
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  };
}

function makeNote(overrides: Partial<SharedNote> = {}): SharedNote {
  return {
    id: 'note-1',
    coupleId: 'couple-1',
    title: 'WiFi Password',
    content: 'hunter2',
    category: 'passwords',
    pinned: true,
    createdBy: 'user-1',
    updatedBy: 'user-1',
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Completion percentage — mirrors ProgressRing / stats widget logic
// ─────────────────────────────────────────────────────────────────────────────

describe('TodayWidgets — completion percentage', () => {
  function calcPercent(completed: number, total: number): number {
    if (total === 0) return 0;
    return Math.round((completed / total) * 100);
  }

  it('returns 0 when total is 0 (avoids division-by-zero)', () => {
    expect(calcPercent(0, 0)).toBe(0);
  });

  it('returns 0 when nothing is completed', () => {
    expect(calcPercent(0, 5)).toBe(0);
  });

  it('returns 100 when all tasks are completed', () => {
    expect(calcPercent(5, 5)).toBe(100);
  });

  it('rounds 1/3 to 33', () => {
    expect(calcPercent(1, 3)).toBe(33);
  });

  it('computes 75% for 3 of 4 completed', () => {
    expect(calcPercent(3, 4)).toBe(75);
  });

  it('handles a single task completed out of two', () => {
    expect(calcPercent(1, 2)).toBe(50);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// TodayEventsList — empty guard
// ─────────────────────────────────────────────────────────────────────────────

describe('TodayEventsList — empty-guard rule', () => {
  function shouldRender(events: CalendarEvent[]): boolean {
    // Mirrors: if (events.length === 0) return null;
    return events.length > 0;
  }

  it('returns false (no render) for an empty events array', () => {
    expect(shouldRender([])).toBe(false);
  });

  it('returns true when at least one event exists', () => {
    expect(shouldRender([makeEvent()])).toBe(true);
  });

  it('returns true for multiple events', () => {
    expect(shouldRender([makeEvent({ id: 'e1' }), makeEvent({ id: 'e2' })])).toBe(true);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// TodayEventsList — event time display logic
// ─────────────────────────────────────────────────────────────────────────────

describe('TodayEventsList — event time label', () => {
  function formatEventTime(event: Pick<CalendarEvent, 'time' | 'endTime'>): string | 'allDay' {
    // Mirrors the JSX branches:
    //   {event.time ? `${event.time}${event.endTime ? ` - ${event.endTime}` : ''}` : t('calendar.allDay')}
    if (!event.time) return 'allDay';
    return event.endTime ? `${event.time} - ${event.endTime}` : event.time;
  }

  it('returns "allDay" when event has no time', () => {
    expect(formatEventTime({ time: undefined, endTime: undefined })).toBe('allDay');
  });

  it('returns the time string alone when there is no endTime', () => {
    expect(formatEventTime({ time: '09:00', endTime: undefined })).toBe('09:00');
  });

  it('returns "start - end" when both time and endTime are set', () => {
    expect(formatEventTime({ time: '09:00', endTime: '10:30' })).toBe('09:00 - 10:30');
  });

  it('handles edge-case time values like midnight', () => {
    expect(formatEventTime({ time: '00:00', endTime: '01:00' })).toBe('00:00 - 01:00');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// TodayEventsList — assignee label selection
// ─────────────────────────────────────────────────────────────────────────────

describe('TodayEventsList — assignee label', () => {
  const userId = 'user-1';
  const userName = 'Alice';
  const partnerName = 'Bob';

  function resolveAssigneeLabel(assignedTo?: string): string | null {
    // Mirrors: assignedTo === userId ? userName : partnerName (or null if undefined)
    if (!assignedTo) return null;
    return assignedTo === userId ? userName : partnerName;
  }

  it('returns null when event has no assignee', () => {
    expect(resolveAssigneeLabel(undefined)).toBeNull();
  });

  it('returns userName when event is assigned to the current user', () => {
    expect(resolveAssigneeLabel('user-1')).toBe('Alice');
  });

  it('returns partnerName when event is assigned to a different user', () => {
    expect(resolveAssigneeLabel('partner-99')).toBe('Bob');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// ShoppingReminder — empty-guard rule
// ─────────────────────────────────────────────────────────────────────────────

describe('ShoppingReminder — empty-guard rule', () => {
  function shouldRender(items: { name: string }[]): boolean {
    // Mirrors: if (items.length === 0) return null;
    return items.length > 0;
  }

  it('returns false for an empty items array', () => {
    expect(shouldRender([])).toBe(false);
  });

  it('returns true for one item', () => {
    expect(shouldRender([{ name: 'Milk' }])).toBe(true);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// ShoppingReminder — inline item preview (up to 3 names + ellipsis)
// ─────────────────────────────────────────────────────────────────────────────

describe('ShoppingReminder — inline preview text', () => {
  function buildPreview(items: { name: string }[]): string {
    // Mirrors: items.slice(0, 3).map(i => i.name).join(', ') + (items.length > 3 ? '...' : '')
    return (
      items
        .slice(0, 3)
        .map((i) => i.name)
        .join(', ') + (items.length > 3 ? '...' : '')
    );
  }

  it('shows a single item name without ellipsis', () => {
    expect(buildPreview([{ name: 'Milk' }])).toBe('Milk');
  });

  it('joins exactly 3 item names without ellipsis', () => {
    expect(buildPreview([{ name: 'A' }, { name: 'B' }, { name: 'C' }])).toBe('A, B, C');
  });

  it('truncates to 3 names and appends "..." when more than 3 items', () => {
    expect(buildPreview([{ name: 'A' }, { name: 'B' }, { name: 'C' }, { name: 'D' }])).toBe(
      'A, B, C...',
    );
  });

  it('still appends "..." with 5 or more items', () => {
    const items = [{ name: '1' }, { name: '2' }, { name: '3' }, { name: '4' }, { name: '5' }];
    expect(buildPreview(items)).toBe('1, 2, 3...');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// PinnedNotesList — empty-guard rule
// ─────────────────────────────────────────────────────────────────────────────

describe('PinnedNotesList — empty-guard rule', () => {
  function shouldRender(notes: SharedNote[]): boolean {
    // Mirrors: if (notes.length === 0) return null;
    return notes.length > 0;
  }

  it('returns false for an empty notes array', () => {
    expect(shouldRender([])).toBe(false);
  });

  it('returns true for one note', () => {
    expect(shouldRender([makeNote()])).toBe(true);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// PinnedNotesList — note title fallback
// ─────────────────────────────────────────────────────────────────────────────

describe('PinnedNotesList — note title fallback', () => {
  const NEW_NOTE_KEY = 'notes.newNote';

  function resolveNoteTitle(title: string): string {
    // Mirrors: {note.title || t('notes.newNote')}
    return title || NEW_NOTE_KEY;
  }

  it('returns the real title when one is set', () => {
    expect(resolveNoteTitle('WiFi Password')).toBe('WiFi Password');
  });

  it('falls back to the i18n key when title is an empty string', () => {
    expect(resolveNoteTitle('')).toBe(NEW_NOTE_KEY);
  });

  it('shows a whitespace-only title as-is (truthy string)', () => {
    // Whitespace is truthy, so the component renders it directly
    expect(resolveNoteTitle('   ')).toBe('   ');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// PinnedNotesList — note content presence
// ─────────────────────────────────────────────────────────────────────────────

describe('PinnedNotesList — note content rendering', () => {
  function hasContent(content?: string): boolean {
    // Mirrors: {note.content ? <Text>...</Text> : null}
    return Boolean(content);
  }

  it('does not render content area when content is absent', () => {
    expect(hasContent(undefined)).toBe(false);
  });

  it('does not render content area when content is empty string', () => {
    expect(hasContent('')).toBe(false);
  });

  it('renders content area when content is present', () => {
    expect(hasContent('Remember this')).toBe(true);
  });
});
