/**
 * Dedicated tests for the cryptoService module.
 * Overrides the default jest.setup.js pass-through mock with
 * controlled implementations to test actual crypto logic.
 */

// Override the global mock from jest.setup.js
jest.mock('react-native-quick-crypto', () => {
  const crypto = require('crypto');
  return {
    randomBytes: (n: number) => crypto.randomBytes(n),
    createCipheriv: (alg: string, key: Buffer, iv: Buffer) => crypto.createCipheriv(alg, key, iv),
    createDecipheriv: (alg: string, key: Buffer, iv: Buffer) =>
      crypto.createDecipheriv(alg, key, iv),
    createHmac: (alg: string, key: Buffer) => crypto.createHmac(alg, key),
    timingSafeEqual: (a: Buffer, b: Buffer) => crypto.timingSafeEqual(a, b),
    pbkdf2: (
      password: string,
      salt: Buffer,
      iterations: number,
      keyLen: number,
      digest: string,
      cb: Function,
    ) => {
      crypto.pbkdf2(password, salt, iterations, keyLen, digest, cb);
    },
  };
});

jest.mock('react-native-argon2', () => {
  // Simple mock that returns a deterministic hash for testing
  return jest.fn((password: string, salt: string, _opts: unknown) => {
    const crypto = require('crypto');
    const hash = crypto
      .createHash('sha256')
      .update(password + salt)
      .digest('hex');
    return Promise.resolve({ rawHash: hash.slice(0, 64), encodedHash: '' });
  });
});

jest.mock('expo-constants', () => ({
  expoConfig: {
    extra: {
      encryptionPepper: 'test-pepper-value-for-unit-tests',
    },
  },
}));

// Mock MMKV storage
const mockStorage = new Map<string, string | boolean>();
jest.mock('@/src/utils/storage', () => ({
  createSafeStorage: () => ({
    set: (key: string, value: string | boolean) => mockStorage.set(key, value),
    getString: (key: string) => mockStorage.get(key) as string | undefined,
    getBoolean: (key: string) => mockStorage.get(key) as boolean | undefined,
    delete: (key: string) => mockStorage.delete(key),
    contains: (key: string) => mockStorage.has(key),
  }),
}));

jest.mock('@/src/utils/logger', () => ({
  logger: { warn: jest.fn(), error: jest.fn(), info: jest.fn() },
}));

// Undo the global mock from jest.setup.js so we test the real module
jest.unmock('@/src/services/cryptoService');

// Must require AFTER mocks are set up
const cryptoService = require('@/src/services/cryptoService');

describe('cryptoService', () => {
  const TEST_KEY = Buffer.alloc(32, 'test-key-material-for-aes256gcm');
  const COUPLE_ID = 'test-couple-123';

  beforeEach(() => {
    mockStorage.clear();
  });

  describe('generateCoupleSalt', () => {
    it('returns a base64 string', () => {
      const salt = cryptoService.generateCoupleSalt();
      expect(typeof salt).toBe('string');
      const decoded = Buffer.from(salt, 'base64');
      expect(decoded.length).toBe(32);
    });

    it('returns unique values on each call', () => {
      const salt1 = cryptoService.generateCoupleSalt();
      const salt2 = cryptoService.generateCoupleSalt();
      expect(salt1).not.toBe(salt2);
    });
  });

  describe('encrypt / decrypt roundtrip', () => {
    it('encrypts and decrypts a simple string', () => {
      const plaintext = 'Hello, World!';
      const envelope = cryptoService.encrypt(plaintext, TEST_KEY);
      const decrypted = cryptoService.decrypt(envelope, TEST_KEY);
      expect(decrypted).toBe(plaintext);
    });

    it('encrypts and decrypts unicode text', () => {
      const plaintext = 'Olá mundo! 🌍 日本語 العربية';
      const envelope = cryptoService.encrypt(plaintext, TEST_KEY);
      const decrypted = cryptoService.decrypt(envelope, TEST_KEY);
      expect(decrypted).toBe(plaintext);
    });

    it('encrypts and decrypts empty string', () => {
      const envelope = cryptoService.encrypt('', TEST_KEY);
      const decrypted = cryptoService.decrypt(envelope, TEST_KEY);
      expect(decrypted).toBe('');
    });

    it('produces different ciphertext for same plaintext (random IV)', () => {
      const plaintext = 'same text';
      const envelope1 = cryptoService.encrypt(plaintext, TEST_KEY);
      const envelope2 = cryptoService.encrypt(plaintext, TEST_KEY);
      expect(envelope1).not.toBe(envelope2);
    });

    it('fails decryption with wrong key', () => {
      const plaintext = 'secret data';
      const envelope = cryptoService.encrypt(plaintext, TEST_KEY);
      const wrongKey = Buffer.alloc(32, 'wrong-key-material-for-testing!');
      expect(() => cryptoService.decrypt(envelope, wrongKey)).toThrow();
    });
  });

  describe('isEncryptedEnvelope', () => {
    it('returns true for valid envelope', () => {
      const envelope = cryptoService.encrypt('test', TEST_KEY);
      expect(cryptoService.isEncryptedEnvelope(envelope)).toBe(true);
    });

    it('returns false for plain text', () => {
      expect(cryptoService.isEncryptedEnvelope('just a plain string')).toBe(false);
    });

    it('returns false for empty string', () => {
      expect(cryptoService.isEncryptedEnvelope('')).toBe(false);
    });

    it('returns false for short string', () => {
      expect(cryptoService.isEncryptedEnvelope('short')).toBe(false);
    });

    it('returns false for non-envelope JSON', () => {
      expect(cryptoService.isEncryptedEnvelope('{"name":"test"}')).toBe(false);
    });

    it('returns false for malformed JSON', () => {
      expect(cryptoService.isEncryptedEnvelope('{"v":not json')).toBe(false);
    });
  });

  describe('createKeyVerifier / validateKeyVerifier', () => {
    it('creates a verifier that validates with correct key', () => {
      const verifier = cryptoService.createKeyVerifier(TEST_KEY);
      expect(cryptoService.validateKeyVerifier(verifier, TEST_KEY)).toBe(true);
    });

    it('fails validation with wrong key', () => {
      const verifier = cryptoService.createKeyVerifier(TEST_KEY);
      const wrongKey = Buffer.alloc(32, 'wrong-key-material-for-testing!');
      expect(cryptoService.validateKeyVerifier(verifier, wrongKey)).toBe(false);
    });

    it('fails validation with corrupted verifier', () => {
      expect(cryptoService.validateKeyVerifier('corrupted-data', TEST_KEY)).toBe(false);
    });
  });

  describe('MMKV key storage', () => {
    it('stores and loads a key', () => {
      cryptoService.storeKey(COUPLE_ID, TEST_KEY);
      const loaded = cryptoService.loadKey(COUPLE_ID);
      expect(loaded).not.toBeNull();
      expect(Buffer.compare(loaded!, TEST_KEY)).toBe(0);
    });

    it('returns null for missing key', () => {
      expect(cryptoService.loadKey('nonexistent')).toBeNull();
    });

    it('hasKey returns true after storing', () => {
      cryptoService.storeKey(COUPLE_ID, TEST_KEY);
      expect(cryptoService.hasKey(COUPLE_ID)).toBe(true);
    });

    it('hasKey returns false before storing', () => {
      expect(cryptoService.hasKey(COUPLE_ID)).toBe(false);
    });

    it('clearKey removes the stored key', () => {
      cryptoService.storeKey(COUPLE_ID, TEST_KEY);
      cryptoService.clearKey(COUPLE_ID);
      expect(cryptoService.loadKey(COUPLE_ID)).toBeNull();
      expect(cryptoService.hasKey(COUPLE_ID)).toBe(false);
    });
  });

  describe('encryptField / decryptField', () => {
    beforeEach(() => {
      cryptoService.storeKey(COUPLE_ID, TEST_KEY);
    });

    it('encrypts and decrypts a field value', () => {
      const encrypted = cryptoService.encryptField('sensitive data', COUPLE_ID);
      expect(encrypted).not.toBe('sensitive data');
      expect(cryptoService.isEncryptedEnvelope(encrypted!)).toBe(true);
      const decrypted = cryptoService.decryptField(encrypted, COUPLE_ID);
      expect(decrypted).toBe('sensitive data');
    });

    it('returns undefined for undefined input', () => {
      expect(cryptoService.encryptField(undefined, COUPLE_ID)).toBeUndefined();
      expect(cryptoService.decryptField(undefined, COUPLE_ID)).toBeUndefined();
    });

    it('returns empty string for empty input', () => {
      expect(cryptoService.encryptField('', COUPLE_ID)).toBe('');
      expect(cryptoService.decryptField('', COUPLE_ID)).toBe('');
    });

    it('decryptField passes through plaintext (backward compat)', () => {
      expect(cryptoService.decryptField('plain text value', COUPLE_ID)).toBe('plain text value');
    });

    it('encryptField throws when no key available', () => {
      mockStorage.clear();
      expect(() => cryptoService.encryptField('data', 'no-key-couple')).toThrow(
        'ENCRYPTION_KEY_UNAVAILABLE',
      );
    });

    it('decryptField returns raw ciphertext when no key available', () => {
      const encrypted = cryptoService.encryptField('data', COUPLE_ID);
      mockStorage.clear();
      expect(cryptoService.decryptField(encrypted, 'no-key-couple')).toBe(encrypted);
    });
  });

  describe('envelope format', () => {
    it('produces envelope with version 2', () => {
      const envelope = JSON.parse(cryptoService.encrypt('test', TEST_KEY));
      expect(envelope.v).toBe(2);
      expect(typeof envelope.iv).toBe('string');
      expect(typeof envelope.ct).toBe('string');
      expect(typeof envelope.tag).toBe('string');
    });
  });

  describe('deriveKey', () => {
    it('derives a 32-byte key', async () => {
      const salt = cryptoService.generateCoupleSalt();
      const key = await cryptoService.deriveKey('TESTCODE1234', salt);
      expect(Buffer.isBuffer(key)).toBe(true);
      expect(key.length).toBe(32);
    });

    it('derives different keys for different invite codes', async () => {
      const salt = cryptoService.generateCoupleSalt();
      const key1 = await cryptoService.deriveKey('TESTCODE1234', salt);
      const key2 = await cryptoService.deriveKey('OTHERCODE567', salt);
      expect(Buffer.compare(key1, key2)).not.toBe(0);
    });
  });

  describe('deriveKeyLegacy (PBKDF2)', () => {
    it('derives a 32-byte key', async () => {
      const salt = cryptoService.generateCoupleSalt();
      const key = await cryptoService.deriveKeyLegacy('TESTCODE1234', salt);
      expect(Buffer.isBuffer(key)).toBe(true);
      expect(key.length).toBe(32);
    });
  });

  describe('deriveKeyForVersion', () => {
    it('uses Argon2 for version 2', async () => {
      const salt = cryptoService.generateCoupleSalt();
      const key = await cryptoService.deriveKeyForVersion('CODE12345678', salt, 2);
      expect(key.length).toBe(32);
    });

    it('uses PBKDF2 for version 1', async () => {
      const salt = cryptoService.generateCoupleSalt();
      const key = await cryptoService.deriveKeyForVersion('CODE12345678', salt, 1);
      expect(key.length).toBe(32);
    });

    it('defaults to Argon2 when no version specified', async () => {
      const salt = cryptoService.generateCoupleSalt();
      const key = await cryptoService.deriveKeyForVersion('CODE12345678', salt);
      expect(key.length).toBe(32);
    });
  });
});
