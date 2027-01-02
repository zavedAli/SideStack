import { z } from 'zod';

export const applySchema = z.object({
  pitch: z
    .string()
    .trim()
    .min(10, 'Write at least 10 characters explaining why you are a good fit.')
    .max(2000, 'Pitch must be 2000 characters or fewer.'),
});

export const updateApplicationStatusSchema = z.object({
  status: z.enum(['accepted', 'rejected']),
});
