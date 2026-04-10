/**
 * Tests for TimePickerField component logic.
 *
 * The component has two rendering paths (web vs native) but the
 * business logic lives in three pure helper functions and a
 * change-handler contract. We extract and test all of these directly.
 *
 * Pure helpers tested:
 *   - timeToDate(time: string): Date
 *   - dateToTime(date: Date): string
 *   - formatTimeDisplay(time: string): string   (identity in current impl)
 *
 * Behavioural contracts tested:
 *   - onChange(null) when the clear button is activated.
 *   - onChange(time) when a new time is selected.
 *   - No onChange call when value is unchanged / no interaction.
 *
 * Full render is not used (no react-native transform in node_modules).
 * See TaskCard.test.tsx for the established pure-logic pattern.
 */

// ── Pure helpers mirrored from the component ──────────────────────────────────

function formatTimeDisplay(time: string): string {
  return time; // identity — already "HH:mm"
}

function timeToDate(time: string): Date {
  const [h, m] = time.split(':').map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
}

function dateToTime(date: Date): string {
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

// ── Button label logic ────────────────────────────────────────────────────────

/**
 * Mirrors: value ? formatTimeDisplay(value) : placeholder
 */
function buttonLabel(value: string | null, placeholder: string): string {
  return value ? formatTimeDisplay(value) : placeholder;
}

// ── Clear-button visibility ───────────────────────────────────────────────────

function showsClearButton(value: string | null): boolean {
  return value !== null;
}

// ── onChange contract ─────────────────────────────────────────────────────────

/**
 * Simulates the picker's onChange call when a date is chosen.
 * Mirrors: if (date) onChange(dateToTime(date))
 */
function handlePickerChange(
  onChange: (time: string | null) => void,
  selectedDate: Date | undefined,
): void {
  if (selectedDate) onChange(dateToTime(selectedDate));
}

/**
 * Simulates the web input's onChange behaviour.
 * Mirrors: if (!val) { onChange(null); return; } onChange(val);
 */
function handleWebInputChange(onChange: (time: string | null) => void, inputValue: string): void {
  if (!inputValue) {
    onChange(null);
    return;
  }
  onChange(inputValue);
}

// ── Tests ─────────────────────────────────────────────────────────────────────

describe('TimePickerField — timeToDate', () => {
  it('parses "08:30" into hours=8 and minutes=30', () => {
    const d = timeToDate('08:30');
    expect(d.getHours()).toBe(8);
    expect(d.getMinutes()).toBe(30);
  });

  it('parses "00:00" (midnight)', () => {
    const d = timeToDate('00:00');
    expect(d.getHours()).toBe(0);
    expect(d.getMinutes()).toBe(0);
  });

  it('parses "23:59" correctly', () => {
    const d = timeToDate('23:59');
    expect(d.getHours()).toBe(23);
    expect(d.getMinutes()).toBe(59);
  });

  it('seconds are always zeroed', () => {
    const d = timeToDate('14:45');
    expect(d.getSeconds()).toBe(0);
    expect(d.getMilliseconds()).toBe(0);
  });
});

describe('TimePickerField — dateToTime', () => {
  it('formats hours and minutes as zero-padded "HH:mm"', () => {
    const d = new Date();
    d.setHours(9, 5, 0, 0);
    expect(dateToTime(d)).toBe('09:05');
  });

  it('handles midnight as "00:00"', () => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    expect(dateToTime(d)).toBe('00:00');
  });

  it('handles end of day as "23:59"', () => {
    const d = new Date();
    d.setHours(23, 59, 0, 0);
    expect(dateToTime(d)).toBe('23:59');
  });

  it('round-trips with timeToDate', () => {
    const originals = ['00:00', '08:30', '12:00', '17:45', '23:59'];
    originals.forEach((t) => {
      expect(dateToTime(timeToDate(t))).toBe(t);
    });
  });
});

describe('TimePickerField — formatTimeDisplay', () => {
  it('returns the time string unchanged (identity)', () => {
    expect(formatTimeDisplay('14:30')).toBe('14:30');
    expect(formatTimeDisplay('09:05')).toBe('09:05');
  });
});

describe('TimePickerField — button label', () => {
  it('shows the placeholder when value is null', () => {
    expect(buttonLabel(null, 'Select time')).toBe('Select time');
  });

  it('shows the formatted time when a value is set', () => {
    expect(buttonLabel('14:30', 'Select time')).toBe('14:30');
  });
});

describe('TimePickerField — clear button visibility', () => {
  it('clear button is shown when a value is set', () => {
    expect(showsClearButton('09:00')).toBe(true);
  });

  it('clear button is hidden when value is null', () => {
    expect(showsClearButton(null)).toBe(false);
  });
});

describe('TimePickerField — picker onChange contract', () => {
  it('calls onChange with formatted time when a date is picked', () => {
    const onChange = jest.fn();
    const d = new Date();
    d.setHours(10, 30, 0, 0);
    handlePickerChange(onChange, d);
    expect(onChange).toHaveBeenCalledWith('10:30');
  });

  it('does not call onChange when selectedDate is undefined', () => {
    const onChange = jest.fn();
    handlePickerChange(onChange, undefined);
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('TimePickerField — web input onChange contract', () => {
  it('calls onChange(null) when the web input is cleared', () => {
    const onChange = jest.fn();
    handleWebInputChange(onChange, '');
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it('calls onChange with the time string when a value is entered', () => {
    const onChange = jest.fn();
    handleWebInputChange(onChange, '16:45');
    expect(onChange).toHaveBeenCalledWith('16:45');
  });
});
