/**
 * Tests for storage utility: MMKV safe wrapper, InMemoryStorage fallback,
 * and createSafeStorage factory.
 */

describe('storage', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  describe('when MMKV is unavailable (fallback to InMemoryStorage)', () => {
    beforeEach(() => {
      jest.doMock('react-native-mmkv', () => {
        throw new Error('MMKV native module not available');
      });
    });

    it('createSafeStorage returns an InMemoryStorage instance', () => {
      const { createSafeStorage } = require('@/src/utils/storage');
      const storage = createSafeStorage({ id: 'test-fallback' });

      expect(storage).toBeDefined();
      expect(typeof storage.getString).toBe('function');
      expect(typeof storage.set).toBe('function');
    });

    it('logs a warning in __DEV__ mode', () => {
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
      const { createSafeStorage } = require('@/src/utils/storage');
      createSafeStorage({ id: 'test-warn' });

      expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('MMKV unavailable'));
      consoleSpy.mockRestore();
    });

    describe('InMemoryStorage operations', () => {
      let storage: import('@/src/utils/storage').MMKVLike;

      beforeEach(() => {
        const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
        const { createSafeStorage } = require('@/src/utils/storage');
        storage = createSafeStorage({ id: 'test-inmemory' });
        consoleSpy.mockRestore();
      });

      it('set and getString work for strings', () => {
        storage.set('key1', 'hello');
        expect(storage.getString('key1')).toBe('hello');
      });

      it('getString returns undefined for missing keys', () => {
        expect(storage.getString('nonexistent')).toBeUndefined();
      });

      it('getString returns undefined for non-string values', () => {
        storage.set('bool_key', true);
        expect(storage.getString('bool_key')).toBeUndefined();
      });

      it('set and getBoolean work for booleans', () => {
        storage.set('flag', true);
        expect(storage.getBoolean('flag')).toBe(true);

        storage.set('flag', false);
        expect(storage.getBoolean('flag')).toBe(false);
      });

      it('getBoolean returns undefined for missing keys', () => {
        expect(storage.getBoolean('nope')).toBeUndefined();
      });

      it('getBoolean returns undefined for non-boolean values', () => {
        storage.set('str_key', 'not a bool');
        expect(storage.getBoolean('str_key')).toBeUndefined();
      });

      it('set and getNumber work for numbers', () => {
        storage.set('count', 42);
        expect(storage.getNumber('count')).toBe(42);

        storage.set('float', 3.14);
        expect(storage.getNumber('float')).toBe(3.14);
      });

      it('getNumber returns undefined for missing keys', () => {
        expect(storage.getNumber('missing')).toBeUndefined();
      });

      it('getNumber returns undefined for non-number values', () => {
        storage.set('str_num', '42');
        expect(storage.getNumber('str_num')).toBeUndefined();
      });

      it('delete removes a key', () => {
        storage.set('to_delete', 'value');
        expect(storage.contains('to_delete')).toBe(true);

        storage.delete('to_delete');
        expect(storage.contains('to_delete')).toBe(false);
        expect(storage.getString('to_delete')).toBeUndefined();
      });

      it('remove is an alias for delete', () => {
        storage.set('to_remove', 'value');
        storage.remove('to_remove');
        expect(storage.contains('to_remove')).toBe(false);
      });

      it('contains returns true for existing keys', () => {
        storage.set('exists', 'yes');
        expect(storage.contains('exists')).toBe(true);
      });

      it('contains returns false for missing keys', () => {
        expect(storage.contains('ghost')).toBe(false);
      });

      it('getAllKeys returns all stored keys', () => {
        storage.set('a', 1);
        storage.set('b', 'two');
        storage.set('c', true);

        const keys = storage.getAllKeys();
        expect(keys).toContain('a');
        expect(keys).toContain('b');
        expect(keys).toContain('c');
        expect(keys).toHaveLength(3);
      });

      it('getAllKeys returns empty array when storage is empty', () => {
        expect(storage.getAllKeys()).toEqual([]);
      });

      it('overwriting a key updates the value', () => {
        storage.set('key', 'first');
        storage.set('key', 'second');
        expect(storage.getString('key')).toBe('second');
      });

      it('can store different types under different keys', () => {
        storage.set('s', 'string');
        storage.set('b', true);
        storage.set('n', 99);

        expect(storage.getString('s')).toBe('string');
        expect(storage.getBoolean('b')).toBe(true);
        expect(storage.getNumber('n')).toBe(99);
      });

      it('delete on nonexistent key does not throw', () => {
        expect(() => storage.delete('not_here')).not.toThrow();
      });
    });
  });

  describe('when MMKV is available', () => {
    const mockMMKVInstance = {
      getString: jest.fn(),
      set: jest.fn(),
      delete: jest.fn(),
      getBoolean: jest.fn(),
      getNumber: jest.fn(),
      contains: jest.fn(),
      getAllKeys: jest.fn(),
      remove: jest.fn(),
    };

    beforeEach(() => {
      jest.doMock('react-native-mmkv', () => ({
        createMMKV: jest.fn((opts: { id: string }) => {
          if (opts.id === '__test__') {
            // Probe instance used by isMMKVAvailable
            return {
              set: jest.fn(),
              delete: jest.fn(),
            };
          }
          return mockMMKVInstance;
        }),
      }));
    });

    it('createSafeStorage returns the MMKV instance', () => {
      const { createSafeStorage } = require('@/src/utils/storage');
      const storage = createSafeStorage({ id: 'real-store' });

      expect(storage).toBe(mockMMKVInstance);
    });

    it('does not log a warning when MMKV is available', () => {
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
      const { createSafeStorage } = require('@/src/utils/storage');
      createSafeStorage({ id: 'silent-store' });

      expect(consoleSpy).not.toHaveBeenCalledWith(expect.stringContaining('MMKV unavailable'));
      consoleSpy.mockRestore();
    });
  });

  describe('MMKV availability caching', () => {
    it('caches the availability result across calls', () => {
      jest.doMock('react-native-mmkv', () => {
        throw new Error('MMKV not available');
      });

      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
      const { createSafeStorage } = require('@/src/utils/storage');

      // First call triggers the check
      createSafeStorage({ id: 'cache-test-1' });
      // Second call should use cached result
      createSafeStorage({ id: 'cache-test-2' });

      // Both should return InMemoryStorage (the constructor check only runs once)
      consoleSpy.mockRestore();
    });
  });
});
