/**
 * Jest mock for react-native-argon2.
 * Returns a deterministic 32-byte hex hash for testing.
 */

const mockRawHash = '0'.repeat(64); // 32 bytes as hex

module.exports = {
  __esModule: true,
  default: jest.fn().mockResolvedValue({
    rawHash: mockRawHash,
    encodedHash: `$argon2id$v=19$m=65536,t=3,p=1$${mockRawHash}`,
  }),
};
