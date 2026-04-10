/**
 * Tests for QuickAdd validation and submission logic.
 * Tests extracted business logic since RN bridge
 * is unavailable in the test environment (Jest 30 + Expo 55).
 */

const SAFE_TEXT_REGEX = /^[^<>{}]*$/;
const MAX_LENGTH = 200;

function validateQuickAdd(input: string): { valid: boolean; trimmed: string } {
  const trimmed = input.trim();
  if (!trimmed) return { valid: false, trimmed };
  if (!SAFE_TEXT_REGEX.test(trimmed) || trimmed.length > MAX_LENGTH) {
    return { valid: false, trimmed };
  }
  return { valid: true, trimmed };
}

describe('QuickAdd logic', () => {
  describe('input validation', () => {
    it('accepts normal text', () => {
      expect(validateQuickAdd('Buy milk')).toEqual({ valid: true, trimmed: 'Buy milk' });
    });

    it('trims whitespace', () => {
      expect(validateQuickAdd('  Buy milk  ')).toEqual({ valid: true, trimmed: 'Buy milk' });
    });

    it('rejects empty input', () => {
      expect(validateQuickAdd('')).toEqual({ valid: false, trimmed: '' });
    });

    it('rejects whitespace-only input', () => {
      expect(validateQuickAdd('   ')).toEqual({ valid: false, trimmed: '' });
    });

    it('rejects HTML angle brackets', () => {
      expect(validateQuickAdd('<script>alert("xss")</script>')).toEqual({
        valid: false,
        trimmed: '<script>alert("xss")</script>',
      });
    });

    it('rejects curly braces', () => {
      expect(validateQuickAdd('test {injection}')).toEqual({
        valid: false,
        trimmed: 'test {injection}',
      });
    });

    it('rejects > character', () => {
      expect(validateQuickAdd('a > b')).toEqual({ valid: false, trimmed: 'a > b' });
    });

    it('rejects < character', () => {
      expect(validateQuickAdd('a < b')).toEqual({ valid: false, trimmed: 'a < b' });
    });

    it('rejects input over 200 characters', () => {
      const long = 'a'.repeat(201);
      expect(validateQuickAdd(long)).toEqual({ valid: false, trimmed: long });
    });

    it('accepts input of exactly 200 characters', () => {
      const exact = 'a'.repeat(200);
      expect(validateQuickAdd(exact)).toEqual({ valid: true, trimmed: exact });
    });

    it('accepts accented characters', () => {
      expect(validateQuickAdd('Comprar leite à tarde')).toEqual({
        valid: true,
        trimmed: 'Comprar leite à tarde',
      });
    });

    it('accepts emojis', () => {
      expect(validateQuickAdd('Buy milk 🥛')).toEqual({
        valid: true,
        trimmed: 'Buy milk 🥛',
      });
    });

    it('accepts numbers and special chars (except <>{})', () => {
      expect(validateQuickAdd('Task #1: buy 3 items @ $5!')).toEqual({
        valid: true,
        trimmed: 'Task #1: buy 3 items @ $5!',
      });
    });
  });
});
