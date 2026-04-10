/**
 * Jest mock for react-native-quick-crypto.
 * Provides minimal stubs so cryptoService can be imported in tests.
 */

const mockCipherUpdate = jest.fn().mockReturnValue(Buffer.from('encrypted'));
const mockCipherFinal = jest.fn().mockReturnValue(Buffer.alloc(0));
const mockGetAuthTag = jest.fn().mockReturnValue(Buffer.alloc(16));

const mockDecipherUpdate = jest.fn().mockReturnValue(Buffer.from('decrypted'));
const mockDecipherFinal = jest.fn().mockReturnValue(Buffer.alloc(0));
const mockSetAuthTag = jest.fn();

module.exports = {
  __esModule: true,
  default: {
    randomBytes: jest.fn((size) => {
      const buf = Buffer.alloc(size);
      for (let i = 0; i < size; i++) buf[i] = Math.floor(Math.random() * 256);
      return buf;
    }),
    pbkdf2: jest.fn((_password, _salt, _iterations, _keylen, _digest, callback) => {
      callback(null, Buffer.alloc(32));
    }),
    createCipheriv: jest.fn(() => ({
      update: mockCipherUpdate,
      final: mockCipherFinal,
      getAuthTag: mockGetAuthTag,
    })),
    createDecipheriv: jest.fn(() => ({
      update: mockDecipherUpdate,
      final: mockDecipherFinal,
      setAuthTag: mockSetAuthTag,
    })),
  },
};
