import { useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuthStore, selectUser, selectPartner } from '@/src/stores/authStore';
import { useCategories } from '@/src/hooks/useCategories';
import {
  recordDailySnapshot,
  analyzeConflict,
  isBannerDismissedToday,
  type ConflictState,
} from '@/src/services/conflictPreventionService';
import type { Task } from '@/src/types';

/**
 * Monitors fairness and returns conflict state for display.
 * Records daily snapshot on mount and when tasks change.
 */
export function useConflictPrevention(tasks: Task[]): ConflictState & { dismissed: boolean } {
  const { t } = useTranslation();
  const user = useAuthStore(selectUser);
  const partner = useAuthStore(selectPartner);
  const { categories } = useCategories();

  const userId = user?.id;
  const partnerId = partner?.id;
  const myName = user?.displayName ?? t('assignment.me');
  const partnerName = partner?.displayName ?? t('assignment.partner');

  // Record snapshot whenever tasks change
  useEffect(() => {
    if (!userId) return;
    recordDailySnapshot(tasks, userId, partnerId, categories);
  }, [tasks, userId, partnerId, categories]);

  const conversationStarters = useMemo(
    () => [
      t('conflict.starter1'),
      t('conflict.starter2'),
      t('conflict.starter3'),
      t('conflict.starter4'),
      t('conflict.starter5'),
    ],
    [t],
  );

  const state = useMemo(() => {
    if (!userId) {
      return {
        level: 'none' as const,
        sustainedDays: 0,
        overloadedPartner: null,
        imbalancedCategories: [],
        suggestions: [],
        conversationStarters: [],
      };
    }
    return analyzeConflict(
      tasks,
      userId,
      partnerId,
      myName,
      partnerName,
      categories,
      conversationStarters,
    );
  }, [tasks, userId, partnerId, myName, partnerName, categories, conversationStarters]);

  const dismissed = state.level === 'mild' && isBannerDismissedToday();

  return { ...state, dismissed };
}
