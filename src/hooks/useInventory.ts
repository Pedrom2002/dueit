import { useFirestoreCRUD } from './useFirestoreCRUD';
import * as inventoryService from '@/src/services/inventoryService';
import type { InventoryItem } from '@/src/types/inventory';

type CreateInventoryItem = Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>;

export function useInventory() {
  const crud = useFirestoreCRUD<InventoryItem, CreateInventoryItem>({
    queryKey: 'inventory',
    service: {
      fetch: inventoryService.fetchInventoryItems,
      subscribe: inventoryService.subscribeInventoryItems,
      create: inventoryService.createInventoryItem,
      update: inventoryService.updateInventoryItem,
      delete: inventoryService.deleteInventoryItem,
    },
    errorKeys: {
      create: 'errors.createItem',
      update: 'errors.updateItem',
      delete: 'errors.deleteItem',
      subscribe: 'errors.generic',
    },
  });

  return {
    items: crud.data,
    isLoading: crud.isLoading,
    createItem: crud.create,
    updateItem: crud.update,
    removeItem: crud.remove,
    createMutation: crud.createMutation,
    updateMutation: crud.updateMutation,
    deleteMutation: crud.deleteMutation,
  };
}
