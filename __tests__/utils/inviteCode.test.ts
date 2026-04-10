import { generateInviteCode, formatInviteCode, cleanInviteCode } from '@/src/utils/inviteCode';

describe('generateInviteCode', () => {
  it('generates a 12-character code', () => {
    const code = generateInviteCode();
    expect(code).toHaveLength(12);
  });

  it('only uses safe characters (no 0/O/1/I/L)', () => {
    const SAFE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
    for (let i = 0; i < 50; i++) {
      const code = generateInviteCode();
      for (const char of code) {
        expect(SAFE_CHARS).toContain(char);
      }
    }
  });

  it('generates unique codes', () => {
    const codes = new Set(Array.from({ length: 100 }, () => generateInviteCode()));
    expect(codes.size).toBe(100);
  });
});

describe('formatInviteCode', () => {
  it('formats code with dashes every 4 chars', () => {
    expect(formatInviteCode('ABCDEFGHJKLM')).toBe('ABCD-EFGH-JKLM');
  });

  it('handles short codes', () => {
    expect(formatInviteCode('ABCD')).toBe('ABCD');
  });
});

describe('cleanInviteCode', () => {
  it('removes dashes and uppercases', () => {
    expect(cleanInviteCode('abcd-efgh-jklm')).toBe('ABCDEFGHJKLM');
  });

  it('strips non-alphanumeric characters', () => {
    expect(cleanInviteCode('AB CD!EF@GH')).toBe('ABCDEFGH');
  });

  it('truncates to 12 characters', () => {
    expect(cleanInviteCode('ABCDEFGHJKLMNOP')).toBe('ABCDEFGHJKLM');
  });
});
