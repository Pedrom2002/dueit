import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/src/stores/authStore';
import { useToastStore } from '@/src/stores/toastStore';
import { useFirestoreCRUD } from './useFirestoreCRUD';
import * as shoppingService from '@/src/services/shoppingService';
import type { ShoppingItem } from '@/src/types';

type ShoppingCreate = Omit<ShoppingItem, 'id' | 'createdAt' | 'updatedAt'>;

/**
 * Provides shopping item CRUD operations with real-time Firestore sync.
 * Delegates standard CRUD to useFirestoreCRUD and adds domain-specific
 * mutations for toggleCheck and clearCompleted.
 */
export function useShopping() {
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const { user, couple } = useAuthStore();
  const showToast = useToastStore((s) => s.show);
  const coupleId = couple?.id;

  const crud = useFirestoreCRUD<ShoppingItem, ShoppingCreate>({
    queryKey: 'shopping',
    service: {
      fetch: shoppingService.fetchShoppingItems,
      subscribe: shoppingService.subscribeShoppingItems,
      create: shoppingService.createShoppingItem,
      update: () => Promise.resolve(), // no update in shopping service
      delete: shoppingService.deleteShoppingItem,
    },
    errorKeys: {
      create: 'errors.createShoppingItem',
      delete: 'errors.deleteShoppingItem',
    },
  });

  const queryKey = ['shopping', coupleId];

  const toggleCheck = useMutation({
    mutationFn: ({ itemId, checked }: { itemId: string; checked: boolean }) =>
      shoppingService.toggleItemCheck(coupleId!, itemId, checked, user!.id),
    onMutate: async ({ itemId, checked }) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<ShoppingItem[]>(queryKey);
      queryClient.setQueryData<ShoppingItem[]>(queryKey, (old) =>
        old?.map((i) =>
          i.id === itemId ? { ...i, checked, checkedBy: checked ? user?.id : undefined } : i,
        ),
      );
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(queryKey, context.previous);
      showToast(t('errors.generic'));
    },
  });

  const clearCompleted = useMutation({
    mutationFn: () => {
      const items = queryClient.getQueryData<ShoppingItem[]>(queryKey) ?? [];
      return shoppingService.clearCompleted(coupleId!, items);
    },
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<ShoppingItem[]>(queryKey);
      queryClient.setQueryData<ShoppingItem[]>(queryKey, (old) => old?.filter((i) => !i.checked));
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(queryKey, context.previous);
      showToast(t('errors.generic'));
    },
  });

  return {
    items: crud.data,
    isLoading: crud.isLoading,
    addItem: crud.createMutation,
    toggleCheck,
    removeItem: crud.deleteMutation,
    clearCompleted,
  };
}
