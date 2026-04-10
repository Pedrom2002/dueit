// Jest setup for React Native
// Global mocks that need to run before all test files

// Reanimated worklet initialization stub
global.__reanimatedWorkletInit = () => {};

// Default mock for cryptoService — encrypt/decrypt pass through transparently.
// Individual tests can override with jest.mock('@/src/services/cryptoService', ...).
jest.mock('@/src/services/cryptoService', () => ({
  KDF_VERSION_PBKDF2: 1,
  KDF_VERSION_ARGON2: 2,
  encryptField: jest.fn((value) => value),
  decryptField: jest.fn((value) => value),
  generateCoupleSalt: jest.fn(() => 'bW9ja3NhbHQ='),
  deriveKey: jest.fn(() => Promise.resolve(Buffer.alloc(32))),
  deriveKeyLegacy: jest.fn(() => Promise.resolve(Buffer.alloc(32))),
  deriveKeyForVersion: jest.fn(() => Promise.resolve(Buffer.alloc(32))),
  encrypt: jest.fn((plaintext) => JSON.stringify({ v: 1, iv: 'mock', ct: 'mock', tag: 'mock' })),
  decrypt: jest.fn((envelope) => 'decrypted'),
  isEncryptedEnvelope: jest.fn(() => false),
  createKeyVerifier: jest.fn(() => 'mock-verifier'),
  validateKeyVerifier: jest.fn(() => true),
  storeKey: jest.fn(),
  loadKey: jest.fn(() => Buffer.alloc(32)),
  clearKey: jest.fn(),
  hasKey: jest.fn(() => true),
}));
