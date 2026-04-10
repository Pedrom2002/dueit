import { z } from 'zod';

const safeTextRegex = /^[^<>{}]*$/;

export const inventoryCategorySchema = z.enum([
  'kitchen',
  'bedroom',
  'bathroom',
  'living_room',
  'laundry',
  'garage',
  'garden',
  'storage',
  'office',
  'other',
]);

export const itemConditionSchema = z.enum(['new', 'good', 'fair', 'poor']);

export const inventoryItemSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(200)
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' }),
  description: z
    .string()
    .max(500)
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' })
    .optional(),
  category: inventoryCategorySchema,
  location: z.string().max(100).optional(),
  quantity: z.number().int().min(1).max(99999),
  unit: z.string().max(20).optional(),
  purchasePrice: z.number().min(0).optional(),
  currency: z.string().max(3).optional(),
  condition: itemConditionSchema,
  maintenanceSchedule: z.string().max(200).optional(),
  notes: z
    .string()
    .max(1000)
    .regex(safeTextRegex, { message: 'validation.invalidCharacters' })
    .optional(),
  tags: z.array(z.string().max(50)).max(10).optional(),
});
