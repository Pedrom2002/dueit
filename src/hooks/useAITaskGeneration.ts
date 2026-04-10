import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/src/stores/authStore';
import { useCategories } from '@/src/hooks/useCategories';
import {
  generateTasks,
  matchTemplatesByQuestionnaire,
  type GenerateTasksParams,
} from '@/src/services/aiTaskService';
import type { AITaskSuggestion, QuestionnaireAnswers } from '@/src/validation/aiSchemas';

type AIStatus = 'idle' | 'loading' | 'success' | 'error';

/**
 * Generates AI-powered task suggestions via Gemini 2.5 Flash (Firebase AI).
 * Accepts free-text input or structured questionnaire answers.
 * Suggestions are Zod-validated and grounded on household task templates.
 *
 * @returns `status` — idle | loading | success | error,
 *          `suggestions` — validated task suggestions array,
 *          `error` — error message if generation failed,
 *          `generate` — function to trigger generation
 */
export function useAITaskGeneration() {
  const { i18n } = useTranslation();
  const { user, partner } = useAuthStore();
  const { categories } = useCategories();

  const [status, setStatus] = useState<AIStatus>('idle');
  const [suggestions, setSuggestions] = useState<AITaskSuggestion[]>([]);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(
    async (opts: { freeText?: string; questionnaire?: QuestionnaireAnswers }) => {
      setStatus('loading');
      setError(null);
      setSuggestions([]);

      try {
        const params: GenerateTasksParams = {
          freeText: opts.freeText,
          questionnaire: opts.questionnaire,
          categories,
          userName: user?.displayName ?? 'User',
          partnerName: partner?.displayName ?? 'Partner',
          language: i18n.language,
        };

        const tasks = await generateTasks(params);
        setSuggestions(tasks);
        setStatus('success');
      } catch (err) {
        // Fallback to deterministic matching when AI fails (offline, rate limit, etc.)
        if (opts.questionnaire) {
          const fallbackTasks = matchTemplatesByQuestionnaire(
            opts.questionnaire,
            i18n.language,
            categories,
          );
          if (fallbackTasks.length > 0) {
            setSuggestions(fallbackTasks);
            setStatus('success');
            return;
          }
        }
        setError(err instanceof Error ? err.message : 'Unknown error');
        setStatus('error');
      }
    },
    [categories, user, partner, i18n.language],
  );

  const reset = useCallback(() => {
    setStatus('idle');
    setSuggestions([]);
    setError(null);
  }, []);

  return { status, suggestions, error, generate, reset };
}
