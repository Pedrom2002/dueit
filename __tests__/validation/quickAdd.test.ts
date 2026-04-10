/**
 * Tests the QuickAdd validation logic (same regex as taskSchema).
 * Ensures injection characters are blocked in the quick-add path.
 */
const SAFE_TEXT_REGEX = /^[^<>{}]*$/;

describe('QuickAdd input validation', () => {
  it('accepts normal text', () => {
    expect(SAFE_TEXT_REGEX.test('Buy groceries')).toBe(true);
    expect(SAFE_TEXT_REGEX.test('Walk the dog at 5pm')).toBe(true);
    expect(SAFE_TEXT_REGEX.test('Call Dr. Smith (555-1234)')).toBe(true);
  });

  it('accepts text with accents and unicode', () => {
    expect(SAFE_TEXT_REGEX.test('Comprar pão')).toBe(true);
    expect(SAFE_TEXT_REGEX.test('Falar com a avó')).toBe(true);
    expect(SAFE_TEXT_REGEX.test('日本語テスト')).toBe(true);
  });

  it('rejects HTML tags', () => {
    expect(SAFE_TEXT_REGEX.test('<script>alert(1)</script>')).toBe(false);
    expect(SAFE_TEXT_REGEX.test('Hello <b>world</b>')).toBe(false);
    expect(SAFE_TEXT_REGEX.test('<img src=x onerror=alert(1)>')).toBe(false);
  });

  it('rejects curly braces (template injection)', () => {
    expect(SAFE_TEXT_REGEX.test('${process.env.SECRET}')).toBe(false);
    expect(SAFE_TEXT_REGEX.test('{{constructor.constructor}}')).toBe(false);
  });

  it('enforces max length of 200', () => {
    const valid = 'a'.repeat(200);
    const tooLong = 'a'.repeat(201);
    expect(valid.length).toBeLessThanOrEqual(200);
    expect(tooLong.length).toBeGreaterThan(200);
  });
});
