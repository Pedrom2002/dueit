import * as categoryService from '@/src/services/categoryService';
import { useFirestoreCRUD } from './useFirestoreCRUD';
import type { Category } from '@/src/types';

/**
 * Provides category CRUD operations with real-time Firestore sync.
 * Delegates to the generic useFirestoreCRUD hook.
 */
export function useCategories() {
  const crud = useFirestoreCRUD<Category>({
    queryKey: 'categories',
    service: {
      fetch: categoryService.fetchCategories,
      subscribe: categoryService.subscribeCategories,
      create: categoryService.createCategory,
      update: categoryService.updateCategory,
      delete: categoryService.deleteCategory,
    },
    errorKeys: {
      create: 'errors.createCategory',
      delete: 'errors.deleteCategory',
    },
  });

  return {
    categories: crud.data,
    isLoading: crud.isLoading,
    createCategory: crud.createMutation,
    updateCategory: crud.updateMutation,
    removeCategory: crud.deleteMutation,
  };
}
