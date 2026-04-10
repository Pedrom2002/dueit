import { firestoreIdSchema } from '@/src/validation/schemas';

describe('firestoreIdSchema', () => {
  it('accepts valid document IDs', () => {
    expect(firestoreIdSchema.safeParse('abc123').success).toBe(true);
    expect(firestoreIdSchema.safeParse('ABC-def_123').success).toBe(true);
    expect(firestoreIdSchema.safeParse('a').success).toBe(true);
  });

  it('rejects empty strings', () => {
    expect(firestoreIdSchema.safeParse('').success).toBe(false);
  });

  it('rejects IDs with invalid characters', () => {
    expect(firestoreIdSchema.safeParse('a/b').success).toBe(false);
    expect(firestoreIdSchema.safeParse('a.b').success).toBe(false);
    expect(firestoreIdSchema.safeParse('<script>').success).toBe(false);
    expect(firestoreIdSchema.safeParse('a b').success).toBe(false);
  });

  it('rejects IDs exceeding 128 characters', () => {
    const longId = 'a'.repeat(129);
    expect(firestoreIdSchema.safeParse(longId).success).toBe(false);
  });

  it('accepts IDs at exactly 128 characters', () => {
    const maxId = 'a'.repeat(128);
    expect(firestoreIdSchema.safeParse(maxId).success).toBe(true);
  });
});
