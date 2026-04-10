import { useEffect, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient, type QueryKey } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/src/stores/authStore';
import { useToastStore } from '@/src/stores/toastStore';
import { logger } from '@/src/utils/logger';

interface CRUDService<T, TCreate = Omit<T, 'id' | 'createdAt' | 'updatedAt'>> {
  fetch: (coupleId: string) => Promise<T[]>;
  subscribe: (
    coupleId: string,
    onData: (data: T[]) => void,
    onError: (err: Error) => void,
  ) => () => void;
  create: (coupleId: string, data: TCreate) => Promise<string>;
  update: (coupleId: string, id: string, updates: Partial<T>) => Promise<void>;
  delete: (coupleId: string, id: string) => Promise<void>;
}

interface UseFirestoreCRUDOptions<T, TCreate> {
  queryKey: string;
  service: CRUDService<T, TCreate>;
  errorKeys?: {
    create?: string;
    update?: string;
    delete?: string;
    subscribe?: string;
  };
}

interface FirestoreCRUDResult<T, TCreate> {
  data: T[];
  isLoading: boolean;
  createMutation: ReturnType<typeof useMutation<string, Error, TCreate>>;
  updateMutation: ReturnType<typeof useMutation<void, Error, { id: string; updates: Partial<T> }>>;
  deleteMutation: ReturnType<typeof useMutation<void, Error, string>>;
  create: (data: TCreate) => void;
  update: (params: { id: string; updates: Partial<T> }) => void;
  remove: (id: string) => void;
}

export function useFirestoreCRUD<
  T extends { id: string },
  TCreate = Omit<T, 'id' | 'createdAt' | 'updatedAt'>,
>(options: UseFirestoreCRUDOptions<T, TCreate>): FirestoreCRUDResult<T, TCreate> {
  const { queryKey: key, service, errorKeys } = options;
  const coupleId = useAuthStore((s) => s.couple?.id);
  const queryClient = useQueryClient();
  const { t } = useTranslation();
  const showToast = useToastStore((s) => s.show);

  const queryKey: QueryKey = useMemo(() => [key, coupleId], [key, coupleId]);

  const query = useQuery<T[]>({
    queryKey,
    queryFn: () => service.fetch(coupleId!),
    enabled: !!coupleId,
    initialData: [],
    staleTime: Infinity,
  });

  // Real-time subscription
  useEffect(() => {
    if (!coupleId) return;
    const unsubscribe = service.subscribe(
      coupleId,
      (data) => queryClient.setQueryData(queryKey, data),
      (error) => {
        logger.error(`${key} subscription failed`, error, { coupleId });
        showToast(t(errorKeys?.subscribe ?? 'errors.generic'));
      },
    );
    return unsubscribe;
  }, [coupleId, queryClient, showToast, t, key, errorKeys?.subscribe, queryKey, service]);

  const createMutation = useMutation({
    mutationFn: (data: TCreate) => {
      if (!coupleId) return Promise.reject(new Error('No coupleId'));
      return service.create(coupleId, data);
    },
    onError: () => showToast(t(errorKeys?.create ?? 'errors.generic')),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<T> }) => {
      if (!coupleId) return Promise.reject(new Error('No coupleId'));
      return service.update(coupleId, id, updates);
    },
    onError: () => showToast(t(errorKeys?.update ?? 'errors.generic')),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => {
      if (!coupleId) return Promise.reject(new Error('No coupleId'));
      return service.delete(coupleId, id);
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<T[]>(queryKey);
      queryClient.setQueryData<T[]>(queryKey, (old) => old?.filter((item) => item.id !== id));
      return { previous };
    },
    onError: (_err, _id, context) => {
      if (context?.previous) queryClient.setQueryData(queryKey, context.previous);
      showToast(t(errorKeys?.delete ?? 'errors.generic'));
    },
  });

  return {
    data: query.data ?? [],
    isLoading: !coupleId || query.isLoading,
    createMutation,
    updateMutation,
    deleteMutation,
    create: createMutation.mutate,
    update: updateMutation.mutate,
    remove: deleteMutation.mutate,
  };
}
