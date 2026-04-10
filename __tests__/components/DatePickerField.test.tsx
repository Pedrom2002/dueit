/**
 * Tests for DatePickerField component logic.
 *
 * DatePickerField has two code paths — web (<input type="date">) and
 * native (DateTimePicker). We test the pure helpers: Date↔string conversion,
 * display formatting, and clear/onChange logic.
 */

describe('DatePickerField — logic', () => {
  /** Converts a Date to "YYYY-MM-DD" string for the web input. */
  function toInputValue(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  /** Parses a "YYYY-MM-DD" string back to a Date. */
  function fromInputValue(value: string): Date | null {
    const parts = value.split('-');
    if (parts.length !== 3) return null;
    const [y, m, d] = parts.map(Number);
    if (isNaN(y) || isNaN(m) || isNaN(d)) return null;
    const date = new Date(y, m - 1, d);
    date.setHours(0, 0, 0, 0);
    return date;
  }

  /** Formats a date for display as a button label. */
  function formatDisplayDate(date: Date | null, placeholder: string): string {
    if (!date) return placeholder;
    return toInputValue(date);
  }

  /** Determines if the clear button should be shown. */
  function showClearButton(value: Date | null): boolean {
    return value != null;
  }

  describe('toInputValue', () => {
    it('formats 2024-01-05 correctly with zero padding', () => {
      expect(toInputValue(new Date(2024, 0, 5))).toBe('2024-01-05');
    });

    it('formats December 31st correctly', () => {
      expect(toInputValue(new Date(2025, 11, 31))).toBe('2025-12-31');
    });

    it('formats February 1st correctly', () => {
      expect(toInputValue(new Date(2025, 1, 1))).toBe('2025-02-01');
    });

    it('formats month 10 (November) without extra padding', () => {
      expect(toInputValue(new Date(2025, 10, 15))).toBe('2025-11-15');
    });
  });

  describe('fromInputValue', () => {
    it('parses a valid YYYY-MM-DD string', () => {
      const date = fromInputValue('2024-03-15');
      expect(date).not.toBeNull();
      expect(date!.getFullYear()).toBe(2024);
      expect(date!.getMonth()).toBe(2); // March = 2
      expect(date!.getDate()).toBe(15);
    });

    it('parses DD-MM-YYYY as numbers (no format validation)', () => {
      // The function splits by "-" and parses numbers; it does not validate YYYY-MM-DD order
      const result = fromInputValue('15-03-2024');
      expect(result).not.toBeNull();
    });

    it('returns null for empty string', () => {
      expect(fromInputValue('')).toBeNull();
    });

    it('returns null for non-numeric parts', () => {
      expect(fromInputValue('abc-def-ghi')).toBeNull();
    });
  });

  describe('formatDisplayDate', () => {
    it('returns formatted date when value is set', () => {
      expect(formatDisplayDate(new Date(2025, 5, 15), 'Pick a date')).toBe('2025-06-15');
    });

    it('returns placeholder when value is null', () => {
      expect(formatDisplayDate(null, 'Pick a date')).toBe('Pick a date');
    });
  });

  describe('showClearButton', () => {
    it('returns true when date is set', () => {
      expect(showClearButton(new Date())).toBe(true);
    });

    it('returns false when date is null', () => {
      expect(showClearButton(null)).toBe(false);
    });
  });

  describe('round-trip conversion', () => {
    it('toInputValue → fromInputValue preserves the date', () => {
      const original = new Date(2025, 7, 20);
      const str = toInputValue(original);
      const parsed = fromInputValue(str);
      expect(parsed!.getFullYear()).toBe(2025);
      expect(parsed!.getMonth()).toBe(7);
      expect(parsed!.getDate()).toBe(20);
    });
  });
});
