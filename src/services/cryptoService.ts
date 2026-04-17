/**
 * Client-side encryption service for sensitive Firestore fields.
 *
 * v1 (legacy): AES-256-GCM with PBKDF2-derived keys.
 * v2 (current): AES-256-GCM with Argon2id-derived keys + application pepper.
 *
 * The shared key is derived from the invite code (shared secret) + a random salt
 * stored on the couple document + a pepper baked into the app config.
 * Both partners derive the same key independently.
 *
 * Encrypted fields are stored as JSON envelopes: { v, iv, ct, tag }
 * Plaintext values (pre-migration) are detected and returned as-is on read.
 */
import QuickCrypto from 'react-native-quick-crypto';
import argon2 from 'react-native-argon2';
import Constants from 'expo-constants';
import { createSafeStorage, type MMKVLike } from '@/src/utils/storage';
import { logger } from '@/src/utils/logger';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const ALGORITHM = 'aes-256-gcm';
const IV_BYTES = 12;
const KEY_BYTES = 32;

// -- Argon2id parameter sets, keyed by KDF version --
// Each set is frozen forever: `couple.keyVerifier` was derived with a specific
// set and must keep verifying. New couples use the newest set (current).
// To upgrade, add a new entry here, bump CURRENT_KDF_VERSION, and run the
// migration described in docs/SECURITY.md.
const ARGON2_PARAMS = {
  2: { iterations: 4, memory: 65536, parallelism: 1, hashLength: KEY_BYTES }, // 64 MiB
  3: { iterations: 4, memory: 131072, parallelism: 2, hashLength: KEY_BYTES }, // 128 MiB, p=2
} as const;

// -- Legacy PBKDF2 parameters (kept for v1 decryption) --
const PBKDF2_ITERATIONS = 100_000;
const PBKDF2_DIGEST = 'sha256';

// -- Envelope versions --
const ENVELOPE_VERSION_LEGACY = 1; // PBKDF2
const ENVELOPE_VERSION_CURRENT = 2; // Argon2id + pepper (unchanged — ciphertexts are
// key-only; KDF version lives on the couple doc).

const KEY_VERIFIER_PLAINTEXT = '__dueit_key_ok__';

// -- KDF version identifiers (stored on couple doc) --
export const KDF_VERSION_PBKDF2 = 1;
export const KDF_VERSION_ARGON2 = 2;
export const KDF_VERSION_ARGON2_V3 = 3;
export const CURRENT_KDF_VERSION = KDF_VERSION_ARGON2_V3;
export type KdfVersion =
  | typeof KDF_VERSION_PBKDF2
  | typeof KDF_VERSION_ARGON2
  | typeof KDF_VERSION_ARGON2_V3;

// ---------------------------------------------------------------------------
// Pepper
// ---------------------------------------------------------------------------

function getPepper(): string {
  const pepper = Constants.expoConfig?.extra?.encryptionPepper ?? '';
  if (!pepper) {
    logger.warn('[Crypto] ENCRYPTION_PEPPER is not set — key derivation weakened');
  }
  return pepper;
}

// ---------------------------------------------------------------------------
// Storage
// ---------------------------------------------------------------------------

let _keyStorage: MMKVLike | null = null;

function getKeyStorage(): MMKVLike {
  if (!_keyStorage) {
    _keyStorage = createSafeStorage({ id: 'dueit-encryption-keys' });
  }
  return _keyStorage;
}

// ---------------------------------------------------------------------------
// Encrypted envelope type
// ---------------------------------------------------------------------------

interface EncryptedEnvelope {
  /** Schema version: 1 = PBKDF2, 2 = Argon2id */
  v: number;
  /** Base64-encoded 12-byte IV */
  iv: string;
  /** Base64-encoded ciphertext */
  ct: string;
  /** Base64-encoded 16-byte auth tag */
  tag: string;
}

// ---------------------------------------------------------------------------
// Key derivation — Argon2id (v2, current)
// ---------------------------------------------------------------------------

/** Generates a random 32-byte salt, returned as base64. */
export function generateCoupleSalt(): string {
  const salt = QuickCrypto.randomBytes(KEY_BYTES);
  return Buffer.from(salt).toString('base64');
}

async function deriveKeyArgon2(
  inviteCode: string,
  saltBase64: string,
  params: (typeof ARGON2_PARAMS)[keyof typeof ARGON2_PARAMS],
): Promise<Buffer> {
  const pepper = getPepper();
  const password = inviteCode + pepper;

  const result = await argon2(password, saltBase64, {
    mode: 'argon2id',
    iterations: params.iterations,
    memory: params.memory,
    parallelism: params.parallelism,
    hashLength: params.hashLength,
  });
  return Buffer.from(result.rawHash, 'hex');
}

/**
 * Derives a 256-bit key using the CURRENT Argon2id parameter set.
 * Use `deriveKeyForVersion` when you need to match a couple's stored kdfVersion.
 *
 * password = inviteCode + pepper
 * salt     = coupleSalt from Firestore
 */
export async function deriveKey(inviteCode: string, saltBase64: string): Promise<Buffer> {
  return deriveKeyArgon2(inviteCode, saltBase64, ARGON2_PARAMS[KDF_VERSION_ARGON2_V3]);
}

// ---------------------------------------------------------------------------
// Key derivation — PBKDF2 (v1, legacy — used only for migration/recovery)
// ---------------------------------------------------------------------------

/** Derives a key using the legacy PBKDF2 algorithm (no pepper). */
export function deriveKeyLegacy(inviteCode: string, saltBase64: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const salt = Buffer.from(saltBase64, 'base64');
    QuickCrypto.pbkdf2(
      inviteCode,
      salt,
      PBKDF2_ITERATIONS,
      KEY_BYTES,
      PBKDF2_DIGEST,
      (err, derivedKey) => {
        if (err || !derivedKey) return reject(err ?? new Error('PBKDF2 failed'));
        resolve(Buffer.from(derivedKey));
      },
    );
  });
}

/**
 * Derives a key using the algorithm indicated by the couple's kdfVersion.
 * Must be an exact match — v2 and v3 produce different keys from the same
 * inputs. New couples are created at CURRENT_KDF_VERSION.
 */
export async function deriveKeyForVersion(
  inviteCode: string,
  saltBase64: string,
  kdfVersion: KdfVersion = CURRENT_KDF_VERSION,
): Promise<Buffer> {
  if (kdfVersion === KDF_VERSION_PBKDF2) {
    return deriveKeyLegacy(inviteCode, saltBase64);
  }
  const params = ARGON2_PARAMS[kdfVersion];
  if (!params) {
    throw new Error(`Unknown kdfVersion: ${kdfVersion}`);
  }
  return deriveKeyArgon2(inviteCode, saltBase64, params);
}

// ---------------------------------------------------------------------------
// Encrypt / Decrypt
// ---------------------------------------------------------------------------

/** Encrypts plaintext with AES-256-GCM. Returns a JSON envelope string (v2). */
export function encrypt(plaintext: string, key: Buffer): string {
  const iv = QuickCrypto.randomBytes(IV_BYTES);
  const cipher = QuickCrypto.createCipheriv(ALGORITHM, key, iv);

  const encrypted = Buffer.concat([
    cipher.update(plaintext, 'utf8') as unknown as Buffer,
    cipher.final() as unknown as Buffer,
  ]);
  const tag = cipher.getAuthTag();

  const envelope: EncryptedEnvelope = {
    v: ENVELOPE_VERSION_CURRENT,
    iv: Buffer.from(iv).toString('base64'),
    ct: Buffer.from(encrypted).toString('base64'),
    tag: Buffer.from(tag).toString('base64'),
  };
  return JSON.stringify(envelope);
}

/** Decrypts an encrypted envelope string. Supports both v1 and v2 envelopes. */
export function decrypt(envelopeStr: string, key: Buffer): string {
  const envelope: EncryptedEnvelope = JSON.parse(envelopeStr);
  if (envelope.v !== ENVELOPE_VERSION_LEGACY && envelope.v !== ENVELOPE_VERSION_CURRENT) {
    throw new Error(`Unsupported encryption version: ${envelope.v}`);
  }

  const iv = Buffer.from(envelope.iv, 'base64');
  const ct = Buffer.from(envelope.ct, 'base64');
  const tag = Buffer.from(envelope.tag, 'base64');

  const decipher = QuickCrypto.createDecipheriv(ALGORITHM, key, iv);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  decipher.setAuthTag(tag as any);

  const decrypted = Buffer.concat([
    decipher.update(ct) as unknown as Buffer,
    decipher.final() as unknown as Buffer,
  ]);
  return decrypted.toString('utf8');
}

// ---------------------------------------------------------------------------
// Envelope detection (for backward-compat with unencrypted data)
// ---------------------------------------------------------------------------

/** Checks if a string value is an encrypted envelope. */
export function isEncryptedEnvelope(value: string): boolean {
  if (!value || value.length < 10) return false;
  try {
    // Fast check before full parse
    if (!value.startsWith('{"v":')) return false;
    const parsed = JSON.parse(value);
    return (
      typeof parsed === 'object' &&
      parsed !== null &&
      typeof parsed.v === 'number' &&
      typeof parsed.iv === 'string' &&
      typeof parsed.ct === 'string' &&
      typeof parsed.tag === 'string'
    );
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// Key verifier (stored on couple doc to validate re-derived keys)
// ---------------------------------------------------------------------------

/**
 * Creates an HMAC-SHA256 verifier for the encryption key.
 * Preferred over encrypting known plaintext because it doesn't reveal encryption patterns.
 */
export function createKeyVerifier(key: Buffer): string {
  const hmac = QuickCrypto.createHmac('sha256', key);
  hmac.update(KEY_VERIFIER_PLAINTEXT);
  return Buffer.from(hmac.digest()).toString('base64');
}

/**
 * Validates a key by recomputing the HMAC verifier and comparing.
 * Uses constant-time comparison to prevent timing attacks.
 */
export function validateKeyVerifier(verifier: string, key: Buffer): boolean {
  try {
    const expected = Buffer.from(verifier, 'base64');
    const hmac = QuickCrypto.createHmac('sha256', key);
    hmac.update(KEY_VERIFIER_PLAINTEXT);
    const actual = Buffer.from(hmac.digest());
    if (expected.length !== actual.length) return false;
    return QuickCrypto.timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// MMKV key storage
// ---------------------------------------------------------------------------

/** Stores the derived encryption key in MMKV for the given couple. */
export function storeKey(coupleId: string, key: Buffer): void {
  getKeyStorage().set(`key_${coupleId}`, key.toString('base64'));
}

/** Loads the encryption key from MMKV. Returns null if not found. */
export function loadKey(coupleId: string): Buffer | null {
  const stored = getKeyStorage().getString(`key_${coupleId}`);
  if (!stored) return null;
  return Buffer.from(stored, 'base64');
}

/** Removes the encryption key from MMKV. */
export function clearKey(coupleId: string): void {
  getKeyStorage().delete(`key_${coupleId}`);
}

/** Returns true if an encryption key is available for the couple. */
export function hasKey(coupleId: string): boolean {
  return getKeyStorage().contains(`key_${coupleId}`);
}

// ---------------------------------------------------------------------------
// Field-level helpers (used by service files)
// ---------------------------------------------------------------------------

/**
 * Encrypts a field value if a key is available.
 * @param value - The plaintext field value (skips undefined/empty).
 * @param coupleId - Used to look up the encryption key from MMKV.
 * @returns The encrypted envelope string, or the original value if undefined/empty.
 * @throws {Error} If no encryption key is available (refuses to store plaintext).
 */
export function encryptField(value: string | undefined, coupleId: string): string | undefined {
  if (value === undefined || value === '') return value;
  const key = loadKey(coupleId);
  if (!key) {
    logger.warn('[Crypto] No encryption key available — refusing to store plaintext');
    throw new Error('ENCRYPTION_KEY_UNAVAILABLE');
  }
  return encrypt(value, key);
}

/**
 * Decrypts a field value if it's an encrypted envelope.
 * Returns plaintext as-is for backward compatibility with pre-encryption data.
 * @param value - The possibly-encrypted field value.
 * @param coupleId - Used to look up the decryption key from MMKV.
 * @returns Decrypted plaintext, original plaintext, or raw ciphertext if key unavailable.
 * @throws {Error} If decryption fails (e.g. wrong key, corrupted data).
 */
export function decryptField(value: string | undefined, coupleId: string): string | undefined {
  if (value === undefined || value === '') return value;
  if (!isEncryptedEnvelope(value)) return value; // plaintext, pre-migration
  const key = loadKey(coupleId);
  if (!key) {
    logger.warn('[Crypto] No encryption key to decrypt field — returning raw ciphertext');
    return value;
  }
  try {
    return decrypt(value, key);
  } catch (err) {
    logger.error('[Crypto] Decryption failed', err);
    throw err;
  }
}
