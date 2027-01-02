import { z } from 'zod';

export const milestoneInputSchema = z.object({
  title: z.string().trim().min(2, 'Milestone title must be at least 2 characters').max(120),
  timeline: z.string().trim().min(1, 'Milestone timeline is required').max(60),
  equitySharePct: z.coerce
    .number()
    .finite()
    .min(1, 'Each milestone share must be at least 1%')
    .max(100, 'Each milestone share cannot exceed 100%'),
});

const milestonesArraySchema = z
  .array(milestoneInputSchema)
  .min(1, 'Add at least 1 milestone')
  .max(10, 'Maximum 10 milestones allowed')
  .refine(
    (items) => {
      const total = items.reduce((sum, item) => sum + Number(item.equitySharePct), 0);
      return Math.abs(total - 100) < 0.01;
    },
    'Milestone equity shares must add up to 100%',
  );

export const createProjectSchema = z.object({
  title: z.string().trim().min(3, 'Title must be at least 3 characters').max(120),
  company: z.string().trim().min(2, 'Company name is required').max(100),
  category: z.string().trim().min(2, 'Select a category').max(50),
  stage: z.enum(['Idea', 'MVP', 'Revenue']).default('MVP'),
  description: z.string().trim().min(20, 'Description must be at least 20 characters').max(4000),
  equityPct: z.coerce
    .number()
    .finite()
    .min(0.05, 'Equity must be at least 0.05%')
    .max(10, 'Equity cannot exceed 10%'),
  timeHours: z.string().trim().min(1, 'Estimated hours are required').max(40),
  timeframe: z.string().trim().min(1, 'Select a timeframe').max(40),
  requirements: z.array(z.string().trim().min(1)).max(20).default([]),
  deliverables: z.array(z.string().trim().min(1)).max(20).default([]),
  deadline: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD format')
    .optional()
    .or(z.literal('')),
  milestones: milestonesArraySchema.optional(),
});

export const updateProjectSchema = createProjectSchema.partial().extend({
  status: z.enum(['open', 'in_progress', 'completed']).optional(),
});

export const listProjectsQuerySchema = z.object({
  search: z.string().trim().optional(),
  category: z.string().trim().optional(),
  stage: z.string().trim().optional(),
  equity: z.enum(['all', 'low', 'mid', 'high']).default('all'),
  status: z.enum(['all', 'open', 'in_progress', 'completed']).default('open'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});
