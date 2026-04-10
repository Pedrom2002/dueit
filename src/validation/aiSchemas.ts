import { z } from 'zod';
import { safeTextRegex } from './schemas';

/** Schema for a single AI-generated task suggestion. */
export const aiTaskSchema = z.object({
  templateId: z.string().optional(),
  title: z.string().max(200).regex(safeTextRegex).default(''),
  categoryId: z.string().optional(),
  priority: z.enum(['none', 'low', 'medium', 'high', 'urgent']),
  assignedTo: z.enum(['me', 'partner']).optional(),
  dueTime: z
    .string()
    .regex(/^\d{2}:\d{2}$/)
    .optional(),
  isRecurring: z.boolean(),
  recurrencePreset: z
    .string()
    .transform((v) => {
      const valid = [
        'daily',
        'every2days',
        'every3days',
        'weekly',
        'monthly',
        'yearly',
        'custom',
      ] as const;
      type Preset = (typeof valid)[number];
      return valid.includes(v as Preset) ? (v as Preset) : undefined;
    })
    .optional(),
  recurrenceDaysOfWeek: z.array(z.number().int().min(0).max(6)).max(7).optional(),
  customFrequency: z.enum(['daily', 'weekly', 'monthly']).optional(),
  subtasks: z
    .array(
      z.object({
        title: z.string().min(1).max(200),
        subtaskType: z.enum(['mental', 'physical']),
        description: z.string().max(500).optional(),
      }),
    )
    .default([]),
  reasoning: z.string().max(500).regex(safeTextRegex).optional(),
});

/** Schema for the full AI response (array of tasks). */
export const aiResponseSchema = z.object({
  tasks: z.array(aiTaskSchema).min(1).max(30),
});

export type AITaskSuggestion = z.infer<typeof aiTaskSchema>;
export type AIResponse = z.infer<typeof aiResponseSchema>;

/** Questionnaire answers structure. */
export interface QuestionnaireAnswers {
  hasChildren: boolean;
  children: { ageGroup: 'baby' | 'toddler' | 'child' | 'teen' }[];
  hasPets: boolean;
  petTypes: ('dog' | 'cat' | 'other')[];
  workSetup: 'both_office' | 'one_home' | 'both_home' | '';
  cooking: 'me' | 'partner' | 'both' | 'alternate' | '';
  specialMealNights: string;
  cleaningDay: number | null; // 0-6 or null
  cleaningFrequency: 'daily' | 'weekly' | 'biweekly' | '';
  shoppingDay: number | null;
  shoppingFrequency: 'weekly' | 'biweekly' | 'monthly' | '';
  kidsActivities: string;
  otherRoutines: string;
  // Extended questions for better template coverage
  housingType: 'apartment' | 'house' | 'house_garden' | '';
  hasGarden: boolean;
  hasCar: boolean;
  hasElderly: boolean;
  elderlyDetails: string;
  laundryFrequency: 'daily' | 'every2days' | 'weekly' | '';
  hasReligiousPractice: boolean;
  financialAdmin: 'me' | 'partner' | 'both' | '';
  healthCheckups: boolean;
  digitalManagement: boolean;
}

export const DEFAULT_QUESTIONNAIRE: QuestionnaireAnswers = {
  hasChildren: false,
  children: [],
  hasPets: false,
  petTypes: [],
  workSetup: '',
  cooking: '',
  specialMealNights: '',
  cleaningDay: null,
  cleaningFrequency: '',
  shoppingDay: null,
  shoppingFrequency: '',
  kidsActivities: '',
  otherRoutines: '',
  housingType: '',
  hasGarden: false,
  hasCar: false,
  hasElderly: false,
  elderlyDetails: '',
  laundryFrequency: '',
  hasReligiousPractice: false,
  financialAdmin: '',
  healthCheckups: false,
  digitalManagement: false,
};
