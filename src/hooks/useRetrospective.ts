import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuthStore, selectUser, selectPartner, selectCouple } from '@/src/stores/authStore';
import { useTasks } from '@/src/hooks/useTasks';
import { useCategories } from '@/src/hooks/useCategories';
import { getCoupleXP } from '@/src/services/xpService';
import { getLocalStreak } from '@/src/services/streakService';
import { getUserBadges } from '@/src/services/badgeService';
import {
  generateRetrospective,
  saveRetrospective,
  generateAIInsights,
  loadRetrospective,
  listRetrospectives,
  type Retrospective,
} from '@/src/services/retrospectiveService';
import { useToastStore } from '@/src/stores/toastStore';
import { logger } from '@/src/utils/logger';

export function useRetrospective() {
  const { i18n, t } = useTranslation();
  const user = useAuthStore(selectUser);
  const partner = useAuthStore(selectPartner);
  const couple = useAuthStore(selectCouple);
  const { tasks } = useTasks();
  const { categories } = useCategories();
  const showToast = useToastStore((s) => s.show);

  const [loading, setLoading] = useState(false);
  const [retro, setRetro] = useState<Retrospective | null>(null);
  const [aiInsights, setAiInsights] = useState<string[]>([]);
  const [aiActionItems, setAiActionItems] = useState<string[]>([]);
  const [retroList, setRetroList] = useState<Retrospective[]>([]);

  const generate = useCallback(async () => {
    if (!user || !couple?.id) return;
    setLoading(true);
    try {
      const xpData = getCoupleXP(couple.id);
      const streak = getLocalStreak(user.id);
      const badges = getUserBadges(user.id);
      const unlockedBadgeIds = Object.keys(badges.unlocked);

      const generated = generateRetrospective(
        tasks,
        user.id,
        partner?.id,
        categories,
        0, // XP gained this month (approximate)
        xpData.level,
        xpData.level,
        streak.longestStreak,
        unlockedBadgeIds,
        couple.id,
      );

      await saveRetrospective(couple.id, generated);
      setRetro(generated);

      // Generate AI insights (free)
      const ai = await generateAIInsights(generated, i18n.language);
      setAiInsights(ai.insights);
      setAiActionItems(ai.actionItems);

      // Update Firestore with AI data
      if (ai.insights.length > 0 || ai.actionItems.length > 0) {
        const updated = { ...generated, aiInsights: ai.insights, aiActionItems: ai.actionItems };
        await saveRetrospective(couple.id, updated);
      }
    } catch (err) {
      logger.error('Failed to generate retrospective', err as Error, {});
      showToast(t('errors.generic'));
    } finally {
      setLoading(false);
    }
  }, [user, partner, couple, tasks, categories, i18n.language, showToast, t]);

  const load = useCallback(
    async (monthKey: string) => {
      if (!couple?.id) return;
      setLoading(true);
      try {
        const loaded = await loadRetrospective(couple.id, monthKey);
        if (loaded) {
          setRetro(loaded);
          setAiInsights(loaded.aiInsights ?? []);
          setAiActionItems(loaded.aiActionItems ?? []);
        }
      } catch (err) {
        logger.error('Failed to load retrospective', err as Error, {});
      } finally {
        setLoading(false);
      }
    },
    [couple?.id],
  );

  const loadList = useCallback(async () => {
    if (!couple?.id) return;
    try {
      const list = await listRetrospectives(couple.id);
      setRetroList(list);
    } catch (err) {
      logger.warn('Failed to load retro list', err);
    }
  }, [couple?.id]);

  return { retro, loading, generate, load, loadList, retroList, aiInsights, aiActionItems };
}
