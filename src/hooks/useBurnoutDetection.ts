import { useMemo, useDeferredValue } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useAuthStore, selectUser, selectPartner } from '@/src/stores/authStore';
import { useTasks } from './useTasks';
import {
  computeBurnoutAnalysis,
  getAIBurnoutRecommendation,
  type BurnoutDetectionResult,
} from '@/src/services/burnoutDetectionService';

const MIN_TASKS = 10;
const AI_STALE_TIME = 24 * 60 * 60 * 1000; // 24h

/**
 * Reactive hook that computes burnout risk for both partners
 * and fetches AI-powered recommendations when risk is moderate+.
 */
export function useBurnoutDetection(): BurnoutDetectionResult {
  const user = useAuthStore(selectUser);
  const partner = useAuthStore(selectPartner);
  const { i18n } = useTranslation();
  const { tasks: rawTasks } = useTasks();
  const tasks = useDeferredValue(rawTasks);

  const { myAnalysis, partnerAnalysis, isInsufficient } = useMemo(() => {
    if (!user?.id) {
      return { myAnalysis: null, partnerAnalysis: null, isInsufficient: true };
    }

    const my = computeBurnoutAnalysis(tasks, user.id, partner?.id);

    if (my.completedCount14d < MIN_TASKS) {
      return { myAnalysis: my, partnerAnalysis: null, isInsufficient: true };
    }

    const theirs = partner?.id ? computeBurnoutAnalysis(tasks, partner.id, user.id) : null;

    return { myAnalysis: my, partnerAnalysis: theirs, isInsufficient: false };
  }, [tasks, user?.id, partner?.id]);

  const needsAI = !isInsufficient && myAnalysis && myAnalysis.riskLevel !== 'low';

  const aiQuery = useQuery({
    queryKey: [
      'burnout-ai',
      user?.id,
      myAnalysis?.riskLevel,
      myAnalysis?.compositeScore.toFixed(1),
    ],
    queryFn: () =>
      getAIBurnoutRecommendation(
        myAnalysis!,
        partnerAnalysis,
        user!.displayName,
        partner?.displayName ?? '',
        i18n.language,
      ),
    enabled: !!needsAI,
    staleTime: AI_STALE_TIME,
    retry: 1,
  });

  return {
    myAnalysis: myAnalysis ?? null,
    partnerAnalysis: partnerAnalysis ?? null,
    aiRecommendation: aiQuery.data ?? null,
    isLoadingAI: aiQuery.isLoading && !!needsAI,
    isInsufficient,
  };
}
