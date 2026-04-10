/**
 * Safe MMKV wrapper that falls back to in-memory storage when MMKV
 * is unavailable (e.g., in Expo Go where native modules aren't linked).
 */

export interface MMKVLike {
  getString(key: string): string | undefined;
  getBoolean(key: string): boolean | undefined;
  getNumber(key: string): number | undefined;
  set(key: string, value: string | boolean | number): void;
  delete(key: string): void;
  remove(key: string): void; // alias for delete (MMKV compat)
  contains(key: string): boolean;
  getAllKeys(): string[];
}

let _mmkvAvailable: boolean | null = null;

function isMMKVAvailable(): boolean {
  if (_mmkvAvailable !== null) return _mmkvAvailable;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { createMMKV } = require('react-native-mmkv');
    const test = createMMKV({ id: '__test__' });
    test.set('__probe__', 'ok');
    test.delete('__probe__');
    _mmkvAvailable = true;
  } catch {
    _mmkvAvailable = false;
  }
  return _mmkvAvailable;
}

class InMemoryStorage implements MMKVLike {
  private store = new Map<string, string | boolean | number>();

  getString(key: string): string | undefined {
    const v = this.store.get(key);
    return typeof v === 'string' ? v : undefined;
  }

  getBoolean(key: string): boolean | undefined {
    const v = this.store.get(key);
    return typeof v === 'boolean' ? v : undefined;
  }

  getNumber(key: string): number | undefined {
    const v = this.store.get(key);
    return typeof v === 'number' ? v : undefined;
  }

  set(key: string, value: string | boolean | number): void {
    this.store.set(key, value);
  }

  delete(key: string): void {
    this.store.delete(key);
  }

  remove(key: string): void {
    this.store.delete(key);
  }

  contains(key: string): boolean {
    return this.store.has(key);
  }

  getAllKeys(): string[] {
    return Array.from(this.store.keys());
  }
}

/**
 * Creates an MMKV storage instance with automatic fallback to in-memory
 * storage when MMKV native module is unavailable.
 */
export function createSafeStorage(opts: { id: string }): MMKVLike {
  if (isMMKVAvailable()) {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { createMMKV } = require('react-native-mmkv');
    return createMMKV(opts);
  }

  if (!__DEV__) {
    // In production, MMKV must be available for secure storage
    throw new Error(
      `[Storage] MMKV unavailable in production for "${opts.id}" — cannot store sensitive data securely`,
    );
  }

  console.warn(`[Storage] MMKV unavailable, using in-memory fallback for "${opts.id}"`);
  return new InMemoryStorage();
}
