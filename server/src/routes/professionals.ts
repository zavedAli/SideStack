import { and, desc, eq, ilike, or, sql } from 'drizzle-orm';
import { Hono } from 'hono';
import { db } from '../db/index.js';
import { profiles, users } from '../db/schema.js';

export const professionalRoutes = new Hono();

// GET /api/professionals?search=&skill=&availability=&page=1&limit=6
professionalRoutes.get('/', async (c) => {
  const search = c.req.query('search')?.trim() || '';
  const skill = c.req.query('skill')?.trim() || '';
  const availability = c.req.query('availability')?.trim() || '';
  const page = Math.max(1, Number.parseInt(c.req.query('page') || '1', 10) || 1);
  const limit = Math.min(50, Math.max(1, Number.parseInt(c.req.query('limit') || '6', 10) || 6));
  const offset = (page - 1) * limit;

  const conditions = [eq(users.role, 'professional')];

  if (search) {
    const pattern = `%${search}%`;
    conditions.push(
      or(
        ilike(users.name, pattern),
        ilike(profiles.bio, pattern),
        ilike(profiles.location, pattern),
        sql`EXISTS (
          SELECT 1 FROM unnest(COALESCE(${profiles.skills}, ARRAY[]::text[])) AS s
          WHERE s ILIKE ${pattern}
        )`,
      )!,
    );
  }

  if (skill && skill !== 'all') {
    conditions.push(
      sql`EXISTS (
        SELECT 1 FROM unnest(COALESCE(${profiles.skills}, ARRAY[]::text[])) AS s
        WHERE s ILIKE ${`%${skill}%`}
      )`,
    );
  }

  if (availability && availability !== 'all') {
    conditions.push(eq(profiles.availability, availability));
  }

  const whereClause = and(...conditions);

  const [countRow] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(users)
    .leftJoin(profiles, eq(profiles.userId, users.id))
    .where(whereClause);

  const total = countRow?.count ?? 0;

  const rows = await db
    .select({
      id: users.id,
      name: users.name,
      createdAt: users.createdAt,
      bio: profiles.bio,
      location: profiles.location,
      website: profiles.website,
      skills: profiles.skills,
      hourlyRate: profiles.hourlyRate,
      availability: profiles.availability,
      avatarUrl: profiles.avatarUrl,
      completedProjects: sql<number>`(
        SELECT count(*)::int
        FROM applications a
        INNER JOIN projects p ON p.id = a.project_id
        WHERE a.applicant_id = ${users.id}
          AND a.status = 'accepted'
          AND p.status = 'completed'
      )`,
    })
    .from(users)
    .leftJoin(profiles, eq(profiles.userId, users.id))
    .where(whereClause)
    .orderBy(desc(users.createdAt))
    .limit(limit)
    .offset(offset);

  return c.json({
    professionals: rows.map((row) => ({
      ...row,
      skills: row.skills ?? [],
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  });
});
