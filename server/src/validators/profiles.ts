import { z } from 'zod';

const optionalUrl = z
  .string()
  .trim()
  .max(300)
  .refine(
    (val) => val === '' || /^https?:\/\/.+/i.test(val),
    'Website must start with http:// or https://',
  )
  .optional()
  .nullable();

const optionalAvatarUrl = z
  .string()
  .trim()
  .max(1_500_000, 'Image is too large (max ~1 MB)')
  .refine(
    (val) =>
      val === '' ||
      /^https?:\/\/.+/i.test(val) ||
      /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(val),
    'Avatar must be a JPG, PNG, or WebP image',
  )
  .optional()
  .nullable();

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100).optional(),
  bio: z.string().trim().max(1000).optional().nullable(),
  location: z.string().trim().max(120).optional().nullable(),
  website: optionalUrl,
  avatarUrl: optionalAvatarUrl,
  skills: z.array(z.string().trim().min(1).max(40)).max(20).optional(),
  hourlyRate: z.coerce.number().int().min(0).max(2000).optional().nullable(),
  availability: z.string().trim().max(60).optional().nullable(),
  companyName: z.string().trim().max(120).optional().nullable(),
  companySize: z.string().trim().max(40).optional().nullable(),
  industry: z.string().trim().max(80).optional().nullable(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().optional(),
  newPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must include at least one uppercase letter')
    .regex(/[0-9]/, 'Password must include at least one number'),
});

export const updateMilestoneStatusSchema = z.object({
  status: z.enum(['in_review', 'approved']),
});
