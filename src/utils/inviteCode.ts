// Generate a cryptographically strong invite code
// 12 chars, alphanumeric, excludes ambiguous characters (0/O, 1/I/L)
import QuickCrypto from 'react-native-quick-crypto';

const SAFE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

export function generateInviteCode(): string {
  const length = 12;
  const array = QuickCrypto.randomBytes(length);
  return Array.from(array, (byte) => SAFE_CHARS[byte % SAFE_CHARS.length]).join('');
}

// Format code for display: "ABCD-EFGH-JKLM"
export function formatInviteCode(code: string): string {
  return code.replace(/(.{4})/g, '$1-').slice(0, -1);
}

// Clean code input: remove dashes, convert to uppercase
export function cleanInviteCode(input: string): string {
  return input
    .replace(/[^A-Z0-9]/gi, '')
    .toUpperCase()
    .slice(0, 12);
}
