import { z } from 'zod';

export const createReportSchema = z.object({
  categoryId: z.string().uuid('Invalid category'),
  title: z
    .string()
    .min(5, 'Title must be at least 5 characters')
    .max(200, 'Title is too long')
    .trim(),
  description: z
    .string()
    .max(2000, 'Description is too long')
    .optional()
    .nullable()
    .transform((v) => (v && v.trim() ? v.trim() : null)),
  latitude: z.coerce
    .number()
    .min(-90, 'Invalid latitude')
    .max(90, 'Invalid latitude'),
  longitude: z.coerce
    .number()
    .min(-180, 'Invalid longitude')
    .max(180, 'Invalid longitude'),
  address: z
    .string()
    .max(500)
    .optional()
    .nullable()
    .transform((v) => (v && v.trim() ? v.trim() : null)),
  photoUrl: z
    .string()
    .url('Photo must be a valid URL')
    .max(500)
    .optional()
    .nullable()
    .or(z.literal(''))
    .transform((v) => (v && v.trim() ? v.trim() : null)),
  priority: z
    .enum(['low', 'medium', 'high', 'critical'])
    .optional()
    .default('medium'),
});
