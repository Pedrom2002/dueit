/**
 * Tests for nlParserService — natural language task input parser.
 *
 * Known bug documented in these tests:
 *   WEEKDAYS_PT has 9 entries: ['domingo','segunda','terça','terca','quarta',
 *   'quinta','sexta','sábado','sabado']. The formula `i <= 1 ? i : i - 1`
 *   is intended to collapse the duplicate terça/terca into a single slot, but
 *   it is off-by-one:
 *     - 'terça' (i=2)  → 2-1=1  → maps to MONDAY  (bug, should be Tuesday=2)
 *     - 'terca' (i=3)  → 3-1=2  → maps to Tuesday  (accidentally correct)
 *     - 'quarta'...'sábado' happen to produce correct targets despite the formula
 *     - 'sabado' (i=8) → 8-1=7  → day 7 is invalid (no such weekday)
 */

import { parseNaturalLanguageTask } from '@/src/services/nlParserService';

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

/** Returns the next occurrence of the given weekday (0=Sun) from today. */
function nextWeekday(dayOfWeek: number): Date {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  const currentDay = date.getDay();
  let daysAhead = dayOfWeek - currentDay;
  if (daysAhead <= 0) daysAhead += 7;
  date.setDate(date.getDate() + daysAhead);
  return date;
}

/** Returns today with time zeroed out. */
function today(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Returns tomorrow with time zeroed out. */
function tomorrow(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 1);
  return d;
}

/* ------------------------------------------------------------------ */
/*  Tests                                                              */
/* ------------------------------------------------------------------ */
describe('parseNaturalLanguageTask', () => {
  /* ================================================================ */
  /*  Basic title extraction                                           */
  /* ================================================================ */
  describe('basic title extraction', () => {
    it('returns the full input as title when nothing special is found', () => {
      const result = parseNaturalLanguageTask('Buy groceries');
      expect(result.title).toBe('Buy groceries');
      expect(result.dueDate).toBeUndefined();
      expect(result.dueTime).toBeUndefined();
      expect(result.priority).toBeUndefined();
      expect(result.assignedTo).toBeUndefined();
    });

    it('returns the trimmed input as title for whitespace-only input', () => {
      const result = parseNaturalLanguageTask('   ');
      // remaining after trim is empty so title falls back to input.trim() = ''
      expect(result.title).toBe('');
    });

    it('returns empty string title for completely empty input', () => {
      const result = parseNaturalLanguageTask('');
      expect(result.title).toBe('');
    });

    it('preserves multi-word title text that is not a keyword', () => {
      const result = parseNaturalLanguageTask('Call the dentist office');
      expect(result.title).toBe('Call the dentist office');
    });
  });

  /* ================================================================ */
  /*  Time parsing                                                     */
  /* ================================================================ */
  describe('time parsing', () => {
    it('parses 24-hour time with colon (14:30)', () => {
      const result = parseNaturalLanguageTask('Meeting at 14:30');
      expect(result.dueTime).toBe('14:30');
      expect(result.title).not.toContain('14:30');
    });

    it('parses Portuguese "às" prefix with 24h time', () => {
      const result = parseNaturalLanguageTask('Reunião às 09:00');
      expect(result.dueTime).toBe('09:00');
    });

    it('does NOT parse "as" (without accent) as a time prefix — only "às"/"at" trigger the prefix regex', () => {
      // The TIME_RE regex matches `às?` (à followed by optional s) and `at`.
      // Plain "as" without the accent does not match, so no time is extracted.
      const result = parseNaturalLanguageTask('Reunião as 14:00');
      expect(result.dueTime).toBeUndefined();
    });

    it('parses 24h time written with "h" separator (14h30)', () => {
      const result = parseNaturalLanguageTask('Dentist às 14h30');
      expect(result.dueTime).toBe('14:30');
    });

    it('parses 12-hour AM time (9am)', () => {
      const result = parseNaturalLanguageTask('Wake up 9am');
      expect(result.dueTime).toBe('09:00');
    });

    it('parses 12-hour PM time (3pm) and converts to 24h', () => {
      const result = parseNaturalLanguageTask('Pick up kids 3pm');
      expect(result.dueTime).toBe('15:00');
    });

    it('handles 12pm correctly (noon → 12:00)', () => {
      const result = parseNaturalLanguageTask('Lunch at 12pm');
      expect(result.dueTime).toBe('12:00');
    });

    it('handles 12am correctly (midnight → 00:00)', () => {
      const result = parseNaturalLanguageTask('Midnight snack 12am');
      expect(result.dueTime).toBe('00:00');
    });

    it('removes the time token from the resulting title but not standalone prepositions', () => {
      // TIME_12H_RE matches "3pm" (no "at" prefix captured), so only "3pm" is
      // stripped. The preposition "at" is left in the remaining string and
      // becomes part of the title after cleanup.
      const result = parseNaturalLanguageTask('Call John at 3pm tomorrow');
      expect(result.title).not.toMatch(/3pm/i);
      // "at" remains because TIME_12H_RE only removes the matched "3pm" token
      expect(result.dueTime).toBe('15:00');
    });
  });

  /* ================================================================ */
  /*  Priority parsing                                                 */
  /* ================================================================ */
  describe('priority parsing', () => {
    it('parses "urgente" as urgent priority', () => {
      const result = parseNaturalLanguageTask('Fix bug urgente');
      expect(result.priority).toBe('urgent');
    });

    it('parses "urgent" (EN) as urgent priority', () => {
      const result = parseNaturalLanguageTask('Deploy urgent');
      expect(result.priority).toBe('urgent');
    });

    it('parses "!!!" as urgent priority', () => {
      const result = parseNaturalLanguageTask('Fix server !!!');
      expect(result.priority).toBe('urgent');
    });

    it('parses "!!" as high priority', () => {
      const result = parseNaturalLanguageTask('Review PR !!');
      expect(result.priority).toBe('high');
    });

    it('parses "alta" as high priority', () => {
      const result = parseNaturalLanguageTask('Comprar presente alta');
      expect(result.priority).toBe('high');
    });

    it('parses "high" (EN) as high priority', () => {
      const result = parseNaturalLanguageTask('Submit report high');
      expect(result.priority).toBe('high');
    });

    it('parses "!" as medium priority', () => {
      const result = parseNaturalLanguageTask('Reply to email !');
      expect(result.priority).toBe('medium');
    });

    it('parses "baixa" as low priority', () => {
      const result = parseNaturalLanguageTask('Clean garage baixa');
      expect(result.priority).toBe('low');
    });

    it('parses "low" (EN) as low priority', () => {
      const result = parseNaturalLanguageTask('Organize photos low');
      expect(result.priority).toBe('low');
    });
  });

  /* ================================================================ */
  /*  Relative date parsing                                            */
  /* ================================================================ */
  describe('relative date parsing', () => {
    it('parses "hoje" (PT) as today', () => {
      const result = parseNaturalLanguageTask('Comprar leite hoje');
      expect(result.dueDate).toEqual(today());
    });

    it('parses "amanhã" (PT with accent) as tomorrow', () => {
      const result = parseNaturalLanguageTask('Pagar conta amanhã');
      expect(result.dueDate).toEqual(tomorrow());
    });

    it('parses "amanha" (PT without accent) as tomorrow', () => {
      const result = parseNaturalLanguageTask('Pagar conta amanha');
      expect(result.dueDate).toEqual(tomorrow());
    });

    it('parses "today" (EN) as today', () => {
      const result = parseNaturalLanguageTask('Buy milk today');
      expect(result.dueDate).toEqual(today());
    });

    it('parses "tomorrow" (EN) as tomorrow', () => {
      const result = parseNaturalLanguageTask('Call dentist tomorrow');
      expect(result.dueDate).toEqual(tomorrow());
    });

    it('parses "tmr" as tomorrow', () => {
      const result = parseNaturalLanguageTask('Call dentist tmr');
      expect(result.dueDate).toEqual(tomorrow());
    });

    it('parses "tmrw" as tomorrow', () => {
      const result = parseNaturalLanguageTask('Go jogging tmrw');
      expect(result.dueDate).toEqual(tomorrow());
    });

    it('removes the relative date keyword from the title', () => {
      const result = parseNaturalLanguageTask('Buy milk today');
      expect(result.title).not.toContain('today');
    });
  });

  /* ================================================================ */
  /*  Weekday names — EN (works correctly)                            */
  /* ================================================================ */
  describe('weekday names — EN (correct behavior)', () => {
    it('parses "sunday" as the next Sunday', () => {
      const result = parseNaturalLanguageTask('Church sunday');
      expect(result.dueDate).toEqual(nextWeekday(0));
    });

    it('parses "monday" as the next Monday', () => {
      const result = parseNaturalLanguageTask('Meeting monday');
      expect(result.dueDate).toEqual(nextWeekday(1));
    });

    it('parses "wednesday" as the next Wednesday', () => {
      const result = parseNaturalLanguageTask('Gym wednesday');
      expect(result.dueDate).toEqual(nextWeekday(3));
    });

    it('parses "friday" as the next Friday', () => {
      const result = parseNaturalLanguageTask('Pizza friday');
      expect(result.dueDate).toEqual(nextWeekday(5));
    });

    it('parses "saturday" as the next Saturday', () => {
      const result = parseNaturalLanguageTask('Hiking saturday');
      expect(result.dueDate).toEqual(nextWeekday(6));
    });
  });

  /* ================================================================ */
  /*  Weekday names — PT (all correct with Map-based lookup)          */
  /* ================================================================ */
  describe('weekday names — PT', () => {
    it('parses "domingo" as Sunday', () => {
      const result = parseNaturalLanguageTask('Descansar domingo');
      expect(result.dueDate).toEqual(nextWeekday(0));
    });

    it('parses "segunda" as Monday', () => {
      const result = parseNaturalLanguageTask('Reunião segunda');
      expect(result.dueDate).toEqual(nextWeekday(1));
    });

    it('parses "terça" as Tuesday', () => {
      const result = parseNaturalLanguageTask('Academia terça');
      expect(result.dueDate).toEqual(nextWeekday(2));
    });

    it('parses "terca" (no accent) as Tuesday', () => {
      const result = parseNaturalLanguageTask('Academia terca');
      expect(result.dueDate).toEqual(nextWeekday(2));
    });

    it('parses "quarta" as Wednesday', () => {
      const result = parseNaturalLanguageTask('Supermercado quarta');
      expect(result.dueDate).toEqual(nextWeekday(3));
    });

    it('parses "sexta" as Friday', () => {
      const result = parseNaturalLanguageTask('Happy hour sexta');
      expect(result.dueDate).toEqual(nextWeekday(5));
    });

    it('parses "sábado" as Saturday', () => {
      const result = parseNaturalLanguageTask('Faxina sábado');
      expect(result.dueDate).toEqual(nextWeekday(6));
    });

    it('parses "sabado" (no accent) as Saturday', () => {
      const result = parseNaturalLanguageTask('Faxina sabado');
      expect(result.dueDate).toEqual(nextWeekday(6));
    });
  });

  /* ================================================================ */
  /*  Absolute date parsing                                            */
  /* ================================================================ */
  describe('absolute date parsing (DD/MM heuristic)', () => {
    it('parses EU format DD/MM when first number > 12', () => {
      // 15/03 → day=15, month=3 (March)
      const result = parseNaturalLanguageTask('Dentist 15/03');
      expect(result.dueDate).toBeDefined();
      expect(result.dueDate!.getDate()).toBe(15);
      expect(result.dueDate!.getMonth()).toBe(2); // March = index 2
    });

    it('parses ambiguous date 03/15 using heuristic (b=15 > 12, so day=15, month=3)', () => {
      // a=3, b=15 → a <= 12, so [day, month] = [b, a] = [15, 3] (March 15)
      const result = parseNaturalLanguageTask('Meeting 03/15');
      expect(result.dueDate).toBeDefined();
      expect(result.dueDate!.getDate()).toBe(15);
      expect(result.dueDate!.getMonth()).toBe(2); // March
    });

    it('uses current year when year is not specified', () => {
      const result = parseNaturalLanguageTask('Birthday 20/07');
      expect(result.dueDate?.getFullYear()).toBe(new Date().getFullYear());
    });

    it('parses 2-digit year (DD/MM/YY)', () => {
      const result = parseNaturalLanguageTask('Event 25/12/26');
      expect(result.dueDate?.getFullYear()).toBe(2026);
      expect(result.dueDate?.getMonth()).toBe(11); // December
    });

    it('parses 4-digit year (DD/MM/YYYY)', () => {
      const result = parseNaturalLanguageTask('Event 25/12/2027');
      expect(result.dueDate?.getFullYear()).toBe(2027);
    });

    it('removes the date token from the resulting title', () => {
      const result = parseNaturalLanguageTask('Doctor 15/03');
      expect(result.title).not.toContain('15/03');
    });
  });

  /* ================================================================ */
  /*  Assignee parsing                                                 */
  /* ================================================================ */
  describe('assignee parsing', () => {
    it('parses "@me" as assignedTo "me"', () => {
      const result = parseNaturalLanguageTask('Do laundry @me');
      expect(result.assignedTo).toBe('me');
    });

    it('parses "@partner" as assignedTo "partner"', () => {
      const result = parseNaturalLanguageTask('Cook dinner @partner');
      expect(result.assignedTo).toBe('partner');
    });

    it('parses "para mim" (PT) as assignedTo "me"', () => {
      const result = parseNaturalLanguageTask('Lavar roupa para mim');
      expect(result.assignedTo).toBe('me');
    });

    it('parses "for me" (EN) as assignedTo "me"', () => {
      const result = parseNaturalLanguageTask('Buy coffee for me');
      expect(result.assignedTo).toBe('me');
    });

    it('parses "para ele" (PT) as assignedTo "partner"', () => {
      const result = parseNaturalLanguageTask('Buscar roupa para ele');
      expect(result.assignedTo).toBe('partner');
    });

    it('parses "for partner" (EN) as assignedTo "partner"', () => {
      const result = parseNaturalLanguageTask('Book restaurant for partner');
      expect(result.assignedTo).toBe('partner');
    });

    it('removes the assignee token from the title', () => {
      const result = parseNaturalLanguageTask('Do dishes @me');
      expect(result.title).not.toContain('@me');
    });
  });

  /* ================================================================ */
  /*  Combined input with multiple fields                             */
  /* ================================================================ */
  describe('combined inputs', () => {
    it('extracts time, priority, and date from a PT sentence', () => {
      const result = parseNaturalLanguageTask('Comprar leite amanhã às 10:00 urgente');
      expect(result.title).toBe('Comprar leite');
      expect(result.dueDate).toEqual(tomorrow());
      expect(result.dueTime).toBe('10:00');
      expect(result.priority).toBe('urgent');
    });

    it('extracts time, date, and assignee from an EN sentence', () => {
      // TIME_RE matches "at 3pm" (prefix "at\s*" + digits + am/pm), so the
      // full "at 3pm" token is stripped, leaving a clean title.
      const result = parseNaturalLanguageTask('Buy milk tomorrow at 3:00pm for me');
      expect(result.dueDate).toEqual(tomorrow());
      expect(result.dueTime).toBe('15:00');
      expect(result.assignedTo).toBe('me');
      expect(result.title).toBe('Buy milk');
    });

    it('handles all four fields simultaneously', () => {
      const result = parseNaturalLanguageTask('Pay bills tomorrow at 9am !! @partner');
      expect(result.dueDate).toEqual(tomorrow());
      expect(result.dueTime).toBe('09:00');
      expect(result.priority).toBe('high');
      expect(result.assignedTo).toBe('partner');
      expect(result.title).toBeTruthy();
    });

    it('cleans up extra whitespace/dashes from the extracted title', () => {
      const result = parseNaturalLanguageTask('Buy coffee today !');
      expect(result.title).not.toMatch(/^\s|\s$|^[-–]/);
    });
  });
});
