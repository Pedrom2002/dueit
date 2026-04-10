/**
 * Tests for centralized error utility functions.
 */
import type { TFunction } from 'i18next';
import {
  getFirebaseErrorCode,
  getAuthErrorMessage,
  getServiceErrorMessage,
} from '@/src/utils/errors';

const mockT = ((key: string) => {
  const map: Record<string, string> = {
    'auth.invalidCredentials': 'Invalid credentials',
    'auth.emailInUse': 'Email in use',
    'auth.weakPassword': 'Weak password',
    'auth.invalidEmail': 'Invalid email',
    'pairing.invalidCode': 'Invalid code',
    'pairing.alreadyPaired': 'Already paired',
    'nudge.limitReached': 'Rate limited',
    'errors.generic': 'Something went wrong',
  };
  return map[key] ?? key;
}) as unknown as TFunction;

describe('error utilities', () => {
  describe('getFirebaseErrorCode', () => {
    it('extracts code from Firebase error object', () => {
      expect(getFirebaseErrorCode({ code: 'auth/invalid-credential' })).toBe(
        'auth/invalid-credential',
      );
    });

    it('returns undefined for plain Error', () => {
      expect(getFirebaseErrorCode(new Error('test'))).toBeUndefined();
    });

    it('returns undefined for null', () => {
      expect(getFirebaseErrorCode(null)).toBeUndefined();
    });

    it('returns undefined for string', () => {
      expect(getFirebaseErrorCode('error')).toBeUndefined();
    });
  });

  describe('getAuthErrorMessage', () => {
    it('maps invalid-credential to invalidCredentials', () => {
      expect(getAuthErrorMessage({ code: 'auth/invalid-credential' }, mockT)).toBe(
        'Invalid credentials',
      );
    });

    it('maps user-not-found to invalidCredentials', () => {
      expect(getAuthErrorMessage({ code: 'auth/user-not-found' }, mockT)).toBe(
        'Invalid credentials',
      );
    });

    it('maps wrong-password to invalidCredentials', () => {
      expect(getAuthErrorMessage({ code: 'auth/wrong-password' }, mockT)).toBe(
        'Invalid credentials',
      );
    });

    it('maps email-already-in-use to emailInUse', () => {
      expect(getAuthErrorMessage({ code: 'auth/email-already-in-use' }, mockT)).toBe(
        'Email in use',
      );
    });

    it('maps weak-password to weakPassword', () => {
      expect(getAuthErrorMessage({ code: 'auth/weak-password' }, mockT)).toBe('Weak password');
    });

    it('returns generic for unknown error codes', () => {
      expect(getAuthErrorMessage({ code: 'auth/unknown' }, mockT)).toBe('Something went wrong');
    });

    it('returns generic for non-Firebase errors', () => {
      expect(getAuthErrorMessage(new Error('test'), mockT)).toBe('Something went wrong');
    });
  });

  describe('getServiceErrorMessage', () => {
    it('maps INVALID_CODE to invalidCode', () => {
      expect(getServiceErrorMessage(new Error('INVALID_CODE'), mockT)).toBe('Invalid code');
    });

    it('maps ALREADY_PAIRED to alreadyPaired', () => {
      expect(getServiceErrorMessage(new Error('ALREADY_PAIRED'), mockT)).toBe('Already paired');
    });

    it('maps RATE_LIMITED to limitReached', () => {
      expect(getServiceErrorMessage(new Error('RATE_LIMITED'), mockT)).toBe('Rate limited');
    });

    it('returns generic for unknown errors', () => {
      expect(getServiceErrorMessage(new Error('unknown'), mockT)).toBe('Something went wrong');
    });

    it('returns generic for non-Error values', () => {
      expect(getServiceErrorMessage('string error', mockT)).toBe('Something went wrong');
    });
  });
});
