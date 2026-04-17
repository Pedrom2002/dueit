import { z } from 'zod';

/**
 * Blocks HTML/script injection and Unicode direction overrides.
 * Covers `<`, `>`, `&lt;`, `&gt;`, `&#60;`, `&#62;`, `&#x3c;`, `&#x3e;`,
 * and Unicode bidi control characters (U+200E–U+200F, U+202A–U+202E, U+2066–U+2069).
 */
export const safeTextRegex =
  /^(?!.*(&lt;|&gt;|&#60;|&#62;|&#x3[cCeE];))[^<>\u200E\u200F\u202A-\u202E\u2066-\u2069]*$/;

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: 'validation.titleRequired' })
    .max(200, { message: 'validation.titleMaxLength' })
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' }),
  description: z
    .string()
    .max(2000, { message: 'validation.descriptionMaxLength' })
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' })
    .optional()
    .or(z.literal('')),
  priority: z.enum(['none', 'low', 'medium', 'high', 'urgent']),
  categoryId: z.string().optional(),
  subcategoryId: z.string().optional(),
  assignedTo: z.string().optional(),
});

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: 'validation.nameRequired' })
    .max(50, { message: 'validation.nameMaxLength' })
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' }),
  icon: z.string().max(10).regex(safeTextRegex, { message: 'validation.invalidCharacters' }),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, { message: 'validation.invalidColor' }),
});

export const subcategorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: 'validation.nameRequired' })
    .max(50, { message: 'validation.nameMaxLength' })
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' }),
  icon: z.string().max(10).regex(safeTextRegex, { message: 'validation.invalidCharacters' }),
});

export const loginSchema = z.object({
  email: z.string().trim().email({ message: 'validation.invalidEmail' }),
  password: z.string().min(1, { message: 'validation.passwordRequired' }).max(128),
});

/** Top 40 worst passwords — short list, cheap to check, catches the low-
 * hanging fruit. For a fuller check we could call HaveIBeenPwned's
 * k-anonymity API on blur, but this stops the dictionary attacks that
 * kill accounts within minutes of a signup. */
const COMMON_PASSWORDS = new Set([
  '12345678',
  '123456789',
  '1234567890',
  'password',
  'password1',
  'password123',
  'qwerty',
  'qwerty123',
  'qwertyuiop',
  'abc123',
  'abc12345',
  '1q2w3e4r',
  '1qaz2wsx',
  'iloveyou',
  'admin',
  'admin123',
  'welcome',
  'welcome1',
  'monkey',
  'dragon',
  'letmein',
  'sunshine',
  'princess',
  'football',
  'baseball',
  'trustno1',
  'superman',
  'batman',
  '111111',
  '12121212',
  '87654321',
  'zaq12wsx',
  'pass1234',
  'changeme',
  'starwars',
  'master',
  '000000',
  '654321',
  'passw0rd',
  'p@ssw0rd',
]);

export const registerSchema = z.object({
  email: z.string().trim().email({ message: 'validation.invalidEmail' }),
  password: z
    .string()
    .min(8, { message: 'validation.passwordMinLength' })
    .max(128)
    .refine((pw) => /[a-zA-Z]/.test(pw) && /\d/.test(pw), {
      message: 'validation.passwordNeedsLetterAndDigit',
    })
    .refine((pw) => !COMMON_PASSWORDS.has(pw.toLowerCase()), {
      message: 'validation.passwordTooCommon',
    }),
  displayName: z.string().trim().min(1, { message: 'validation.nameRequired' }).max(100),
});

/** Schema for QuickAdd title validation (reused from taskSchema title). */
export const quickAddSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: 'validation.titleRequired' })
    .max(200, { message: 'validation.titleMaxLength' })
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' }),
});

export const inviteCodeSchema = z.string().regex(/^[A-Z0-9]{12}$/, 'Invalid invite code format');

// Validate a Firestore document ID (safe characters only)
export const firestoreIdSchema = z.string().regex(/^[a-zA-Z0-9_-]{1,128}$/, 'Invalid document ID');

export const eventSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: 'validation.titleRequired' })
    .max(200, { message: 'validation.titleMaxLength' })
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' }),
  description: z
    .string()
    .max(2000, { message: 'validation.descriptionMaxLength' })
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' })
    .optional()
    .or(z.literal('')),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, { message: 'validation.invalidColor' }),
  assignedTo: z.string().max(128).optional(),
});

export const shoppingItemSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: 'validation.nameRequired' })
    .max(200, { message: 'validation.titleMaxLength' })
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' }),
  quantity: z.number().min(0).optional(),
  unit: z
    .string()
    .max(20)
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' })
    .optional(),
  category: z.enum([
    'produce',
    'dairy',
    'meat',
    'bakery',
    'frozen',
    'pantry',
    'beverages',
    'household',
    'personal',
    'other',
  ]),
});

export const noteSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: 'validation.titleRequired' })
    .max(200, { message: 'validation.titleMaxLength' })
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' }),
  content: z
    .string()
    .max(10000, { message: 'validation.contentMaxLength' })
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' })
    .optional()
    .or(z.literal('')),
  category: z.enum([
    'general',
    'passwords',
    'contacts',
    'insurance',
    'medical',
    'financial',
    'household',
    'travel',
    'other',
  ]),
});

export const subtaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: 'validation.titleRequired' })
    .max(200, { message: 'validation.titleMaxLength' })
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' }),
  description: z
    .string()
    .max(500)
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' })
    .optional(),
  subtaskType: z.enum(['mental', 'physical']).optional(),
  assignedTo: z.string().max(128).optional(),
});

export const recurrenceRuleSchema = z
  .object({
    frequency: z.enum(['daily', 'weekly', 'monthly', 'yearly']),
    interval: z.number().int().min(1).max(365),
    daysOfWeek: z.array(z.number().int().min(0).max(6)).max(7).optional(),
    dayOfMonth: z.number().int().min(1).max(31).optional(),
    endType: z.enum(['never', 'on_date', 'after_count']),
    endDate: z.date().optional(),
    endCount: z.number().int().min(1).max(1000).optional(),
  })
  .refine((data) => data.endType !== 'after_count' || data.endCount != null, {
    message: 'validation.endCountRequired',
    path: ['endCount'],
  })
  .refine((data) => data.endType !== 'on_date' || data.endDate != null, {
    message: 'validation.endDateRequired',
    path: ['endDate'],
  });

/** Schema for subtask arrays embedded in tasks. Max 50 subtasks to prevent DoS. */
export const subtasksArraySchema = z.array(subtaskSchema).max(50).optional();

export const commentSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, { message: 'validation.commentRequired' })
    .max(2000, { message: 'validation.commentMaxLength' })
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' }),
});

export type CommentInput = z.infer<typeof commentSchema>;

export const retrospectiveSchema = z.object({
  highlights: z
    .string()
    .max(5000, { message: 'validation.contentMaxLength' })
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' })
    .optional()
    .or(z.literal('')),
  improvements: z
    .string()
    .max(5000, { message: 'validation.contentMaxLength' })
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' })
    .optional()
    .or(z.literal('')),
  gratitude: z
    .string()
    .max(5000, { message: 'validation.contentMaxLength' })
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' })
    .optional()
    .or(z.literal('')),
});

export type RetrospectiveInput = z.infer<typeof retrospectiveSchema>;

export type TaskInput = z.infer<typeof taskSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;
export type EventInput = z.infer<typeof eventSchema>;
export type ShoppingItemInput = z.infer<typeof shoppingItemSchema>;
export type NoteInput = z.infer<typeof noteSchema>;
export type SubtaskInput = z.infer<typeof subtaskSchema>;
export type RecurrenceRuleInput = z.infer<typeof recurrenceRuleSchema>;
