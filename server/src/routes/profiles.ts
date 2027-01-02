import { eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { db } from '../db/index.js';
import { profiles, users } from '../db/schema.js';
import { requireAuth, type AuthEnv } from '../middleware/auth.js';
import { updateProfileSchema } from '../validators/profiles.js';

export const profileRoutes = new Hono<AuthEnv>();

// GET /api/profiles/me
profileRoutes.get('/me', requireAuth, async (c) => {
  const authUser = c.get('user');

  const [record] = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
      passwordHash: users.passwordHash,
      bio: profiles.bio,
      location: profiles.location,
      website: profiles.website,
      skills: profiles.skills,
      hourlyRate: profiles.hourlyRate,
      availability: profiles.availability,
      companyName: profiles.companyName,
      companySize: profiles.companySize,
      industry: profiles.industry,
      avatarUrl: profiles.avatarUrl,
    })
    .from(users)
    .leftJoin(profiles, eq(profiles.userId, users.id))
    .where(eq(users.id, authUser.id))
    .limit(1);

  if (!record) {
    return c.json({ error: 'Profile not found' }, 404);
  }

  return c.json({
    user: {
      id: record.id,
      name: record.name,
      email: record.email,
      role: record.role,
      avatarUrl: record.avatarUrl ?? null,
    },
    hasPassword: Boolean(record.passwordHash),
    profile: {
      bio: record.bio ?? '',
      location: record.location ?? '',
      website: record.website ?? '',
      skills: record.skills ?? [],
      hourlyRate: record.hourlyRate ?? null,
      availability: record.availability ?? 'weekends',
      companyName: record.companyName ?? '',
      companySize: record.companySize ?? '2-5',
      industry: record.industry ?? 'SaaS',
      avatarUrl: record.avatarUrl ?? null,
    },
  });
});

// PATCH /api/profiles/me
profileRoutes.patch('/me', requireAuth, async (c) => {
  const authUser = c.get('user');
  const body = await c.req.json().catch(() => null);
  const parsed = updateProfileSchema.safeParse(body);

  if (!parsed.success) {
    return c.json(
      { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  const data = parsed.data;

  const result = await db.transaction(async (tx) => {
    let updatedName = authUser.name;
    if (data.name !== undefined) {
      const [u] = await tx
        .update(users)
        .set({ name: data.name })
        .where(eq(users.id, authUser.id))
        .returning({ name: users.name });
      if (u) updatedName = u.name;
    }

    const profileUpdate: Partial<typeof profiles.$inferInsert> = {};
    if (data.bio !== undefined) profileUpdate.bio = data.bio || null;
    if (data.location !== undefined) profileUpdate.location = data.location || null;
    if (data.website !== undefined) profileUpdate.website = data.website || null;
    if (data.avatarUrl !== undefined) profileUpdate.avatarUrl = data.avatarUrl || null;
    if (data.skills !== undefined) profileUpdate.skills = data.skills;
    if (data.hourlyRate !== undefined) profileUpdate.hourlyRate = data.hourlyRate;
    if (data.availability !== undefined) profileUpdate.availability = data.availability || null;
    if (data.companyName !== undefined) profileUpdate.companyName = data.companyName || null;
    if (data.companySize !== undefined) profileUpdate.companySize = data.companySize || null;
    if (data.industry !== undefined) profileUpdate.industry = data.industry || null;

    const [existingProfile] = await tx
      .select({ userId: profiles.userId })
      .from(profiles)
      .where(eq(profiles.userId, authUser.id))
      .limit(1);

    let savedProfile;
    if (existingProfile) {
      if (Object.keys(profileUpdate).length > 0) {
        [savedProfile] = await tx
          .update(profiles)
          .set(profileUpdate)
          .where(eq(profiles.userId, authUser.id))
          .returning();
      } else {
        [savedProfile] = await tx
          .select()
          .from(profiles)
          .where(eq(profiles.userId, authUser.id))
          .limit(1);
      }
    } else {
      [savedProfile] = await tx
        .insert(profiles)
        .values({ userId: authUser.id, ...profileUpdate })
        .returning();
    }

    return {
      user: {
        ...authUser,
        name: updatedName,
        avatarUrl: savedProfile?.avatarUrl ?? authUser.avatarUrl ?? null,
      },
      profile: {
        bio: savedProfile?.bio ?? '',
        location: savedProfile?.location ?? '',
        website: savedProfile?.website ?? '',
        skills: savedProfile?.skills ?? [],
        hourlyRate: savedProfile?.hourlyRate ?? null,
        availability: savedProfile?.availability ?? 'weekends',
        companyName: savedProfile?.companyName ?? '',
        companySize: savedProfile?.companySize ?? '2-5',
        industry: savedProfile?.industry ?? 'SaaS',
        avatarUrl: savedProfile?.avatarUrl ?? null,
      },
    };
  });

  return c.json(result);
});
