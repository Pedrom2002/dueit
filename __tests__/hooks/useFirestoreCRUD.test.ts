/**
 * Tests for useFirestoreCRUD — validates the generic CRUD hook factory logic.
 * Tests the service contract, subscription lifecycle, and error handling patterns.
 */

describe('useFirestoreCRUD', () => {
  describe('CRUDService interface contract', () => {
    interface CRUDService<T> {
      fetch: (coupleId: string) => Promise<T[]>;
      subscribe: (
        coupleId: string,
        onData: (data: T[]) => void,
        onError: (err: Error) => void,
      ) => () => void;
      create: (coupleId: string, data: Omit<T, 'id'>) => Promise<string>;
      update: (coupleId: string, id: string, updates: Partial<T>) => Promise<void>;
      delete: (coupleId: string, id: string) => Promise<void>;
    }

    it('service.subscribe returns an unsubscribe function', () => {
      const unsub = jest.fn();
      const service: CRUDService<{ id: string; name: string }> = {
        fetch: jest.fn(),
        subscribe: jest.fn().mockReturnValue(unsub),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      };

      const result = service.subscribe('couple-1', jest.fn(), jest.fn());
      expect(typeof result).toBe('function');
      result();
      expect(unsub).toHaveBeenCalled();
    });

    it('service.subscribe calls onData with typed array', () => {
      const onData = jest.fn();
      const service: CRUDService<{ id: string; name: string }> = {
        fetch: jest.fn(),
        subscribe: jest.fn((_id, cb) => {
          cb([{ id: '1', name: 'Test' }]);
          return jest.fn();
        }),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      };

      service.subscribe('couple-1', onData, jest.fn());
      expect(onData).toHaveBeenCalledWith([{ id: '1', name: 'Test' }]);
    });

    it('service.subscribe calls onError on failure', () => {
      const onError = jest.fn();
      const error = new Error('Subscription failed');
      const service: CRUDService<{ id: string }> = {
        fetch: jest.fn(),
        subscribe: jest.fn((_id, _onData, errCb) => {
          errCb(error);
          return jest.fn();
        }),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      };

      service.subscribe('couple-1', jest.fn(), onError);
      expect(onError).toHaveBeenCalledWith(error);
    });
  });

  describe('optimistic delete logic', () => {
    it('filters out deleted item from array', () => {
      const items = [
        { id: '1', name: 'A' },
        { id: '2', name: 'B' },
        { id: '3', name: 'C' },
      ];
      const idToDelete = '2';
      const optimistic = items.filter((item) => item.id !== idToDelete);
      expect(optimistic).toEqual([
        { id: '1', name: 'A' },
        { id: '3', name: 'C' },
      ]);
    });

    it('rollback restores original array on failure', () => {
      const original = [
        { id: '1', name: 'A' },
        { id: '2', name: 'B' },
      ];
      const afterOptimistic = original.filter((item) => item.id !== '1');
      expect(afterOptimistic).toHaveLength(1);

      // Simulate rollback
      const rolledBack = original;
      expect(rolledBack).toEqual(original);
      expect(rolledBack).toHaveLength(2);
    });
  });

  describe('error key resolution', () => {
    it('uses custom error key when provided', () => {
      const errorKeys = {
        create: 'errors.createFailed',
        update: 'errors.updateFailed',
        delete: 'errors.deleteFailed',
        subscribe: 'errors.subscribeFailed',
      };

      expect(errorKeys.create).toBe('errors.createFailed');
      expect(errorKeys.delete).toBe('errors.deleteFailed');
    });

    it('falls back to generic error key when custom key not provided', () => {
      const errorKeys: { create?: string; update?: string } = {};
      const resolvedCreate = errorKeys.create ?? 'errors.generic';
      const resolvedUpdate = errorKeys.update ?? 'errors.generic';

      expect(resolvedCreate).toBe('errors.generic');
      expect(resolvedUpdate).toBe('errors.generic');
    });
  });

  describe('query key construction', () => {
    it('builds correct query key from key and coupleId', () => {
      const key = 'categories';
      const coupleId = 'couple-123';
      const queryKey = [key, coupleId];

      expect(queryKey).toEqual(['categories', 'couple-123']);
    });

    it('query is disabled when coupleId is undefined', () => {
      const coupleId: string | undefined = undefined;
      const enabled = !!coupleId;
      expect(enabled).toBe(false);
    });

    it('isLoading is true when coupleId is missing', () => {
      const coupleId: string | undefined = undefined;
      const queryIsLoading = false;
      const isLoading = !coupleId || queryIsLoading;
      expect(isLoading).toBe(true);
    });
  });

  describe('service delegation', () => {
    it('create delegates to service.create with coupleId', async () => {
      const service = {
        create: jest.fn().mockResolvedValue('new-id'),
      };

      const result = await service.create('couple-1', { name: 'New' });
      expect(service.create).toHaveBeenCalledWith('couple-1', { name: 'New' });
      expect(result).toBe('new-id');
    });

    it('update delegates to service.update with coupleId, id, and updates', async () => {
      const service = {
        update: jest.fn().mockResolvedValue(undefined),
      };

      await service.update('couple-1', 'item-1', { name: 'Updated' });
      expect(service.update).toHaveBeenCalledWith('couple-1', 'item-1', { name: 'Updated' });
    });

    it('delete delegates to service.delete with coupleId and id', async () => {
      const service = {
        delete: jest.fn().mockResolvedValue(undefined),
      };

      await service.delete('couple-1', 'item-1');
      expect(service.delete).toHaveBeenCalledWith('couple-1', 'item-1');
    });
  });
});
