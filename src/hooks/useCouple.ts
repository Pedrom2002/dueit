import { useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { getAuth } from 'firebase/auth';
import { useAuthStore } from '@/src/stores/authStore';
import { useToastStore } from '@/src/stores/toastStore';
import { logger } from '@/src/utils/logger';
import * as coupleService from '@/src/services/coupleService';

/**
 * Forces the current Firebase Auth user to pick up the latest custom claims,
 * in particular the `coupleId` claim set by `functions/syncCoupleClaim`.
 * Storage rules gate on this claim, so the refresh MUST happen after pairing.
 */
async function refreshAuthClaims(): Promise<void> {
  const current = getAuth().currentUser;
  if (!current) return;
  try {
    await current.getIdToken(true);
  } catch (err) {
    logger.warn('refreshAuthClaims failed', { error: String(err) });
  }
}

/**
 * Manages couple creation and joining via invite codes.
 *
 * Loads couple and partner data on mount when user has a coupleId.
 * Seeds default categories (i18n-aware) on couple creation.
 *
 * @returns `createCouple` and `joinCouple` mutations
 */
export function useCouple() {
  const { t } = useTranslation();
  const { user, setUser, setCouple, setPartner } = useAuthStore();
  const showToast = useToastStore((s) => s.show);

  useEffect(() => {
    if (!user?.coupleId) return;
    // Load couple and partner in a single parallel call to avoid N+1
    Promise.all([
      coupleService.loadCouple(user.coupleId),
      coupleService.loadPartner(user.coupleId, user.id),
    ])
      .then(([couple, partner]) => {
        if (couple) setCouple(couple);
        if (partner) setPartner(partner);
      })
      .catch(() => showToast(t('errors.generic')));
  }, [user?.coupleId, user?.id, setCouple, setPartner, showToast, t]);

  const createCoupleMutation = useMutation({
    mutationFn: () => {
      if (!user) throw new Error('USER_NOT_AUTHENTICATED');
      return coupleService.createCouple(user.id, t);
    },
    onSuccess: async ({ coupleId }) => {
      const couple = await coupleService.loadCouple(coupleId);
      if (couple) setCouple(couple);
      if (user) setUser({ ...user, coupleId });
      await refreshAuthClaims();
    },
    onError: (err) => {
      logger.error('createCouple failed', err as Error);
      if (__DEV__) console.error('[createCouple]', err);
      showToast(t('errors.createCouple'));
    },
  });

  const joinCoupleMutation = useMutation({
    mutationFn: (inviteCode: string) => {
      if (!user) throw new Error('USER_NOT_AUTHENTICATED');
      return coupleService.joinCouple(user.id, inviteCode);
    },
    onSuccess: async (coupleId) => {
      try {
        const couple = await coupleService.loadCouple(coupleId);
        if (couple) setCouple(couple);
        if (user) setUser({ ...user, coupleId });
        const partner = await coupleService.loadPartner(coupleId, user!.id);
        if (partner) setPartner(partner);
        await refreshAuthClaims();
      } catch (err) {
        logger.error('Failed to load couple data after join', err as Error);
        showToast(t('errors.generic'));
      }
    },
    onError: () => {
      showToast(t('errors.joinCouple'));
    },
  });

  return {
    createCouple: createCoupleMutation,
    joinCouple: joinCoupleMutation,
  };
}
