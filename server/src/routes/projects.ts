import { and, asc, desc, eq, gte, ilike, lte, or, sql } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../db/index.js';
import {
  applications,
  milestones,
  profiles,
  projects,
  users,
} from '../db/schema.js';
import { requireAuth, requireRole, type AuthEnv } from '../middleware/auth.js';
import {
  createProjectSchema,
  listProjectsQuerySchema,
  updateProjectSchema,
} from '../validators/projects.js';

export const projectRoutes = new Hono<AuthEnv>();

const uuidSchema = z.string().uuid();

// GET /api/projects — public list with search, filters & pagination
projectRoutes.get('/', async (c) => {
  const parsed = listProjectsQuerySchema.safeParse(c.req.query());
  if (!parsed.success) {
    return c.json(
      { error: 'Invalid query parameters', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  const { search, category, stage, equity, status, page, limit } = parsed.data;
  const conditions = [];

  if (status && status !== 'all') {
    conditions.push(eq(projects.status, status));
  }
  if (category && category !== 'all') {
    conditions.push(ilike(projects.category, category));
  }
  if (stage && stage !== 'all') {
    conditions.push(eq(projects.stage, stage));
  }
  if (equity === 'low') {
    conditions.push(gte(projects.equityPct, '0.05'), lte(projects.equityPct, '0.15'));
  } else if (equity === 'mid') {
    conditions.push(gte(projects.equityPct, '0.151'), lte(projects.equityPct, '0.25'));
  } else if (equity === 'high') {
    conditions.push(gte(projects.equityPct, '0.251'));
  }
  if (search) {
    const pattern = `%${search}%`;
    conditions.push(
      or(
        ilike(projects.title, pattern),
        ilike(projects.company, pattern),
        ilike(projects.description, pattern),
        ilike(projects.category, pattern),
      ),
    );
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
  const offset = (page - 1) * limit;

  const [{ count }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(projects)
    .where(whereClause);

  const rows = await db
    .select({
      id: projects.id,
      founderId: projects.founderId,
      title: projects.title,
      company: projects.company,
      category: projects.category,
      stage: projects.stage,
      description: projects.description,
      equityPct: projects.equityPct,
      timeHours: projects.timeHours,
      timeframe: projects.timeframe,
      requirements: projects.requirements,
      deliverables: projects.deliverables,
      deadline: projects.deadline,
      status: projects.status,
      createdAt: projects.createdAt,
      founderName: users.name,
      founderAvatarUrl: profiles.avatarUrl,
      applicantCount: sql<number>`(
        SELECT count(*)::int FROM applications WHERE applications.project_id = ${projects.id}
      )`,
    })
    .from(projects)
    .innerJoin(users, eq(projects.founderId, users.id))
    .leftJoin(profiles, eq(profiles.userId, users.id))
    .where(whereClause)
    .orderBy(desc(projects.createdAt))
    .limit(limit)
    .offset(offset);

  return c.json({
    projects: rows,
    total: count,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(count / limit)),
  });
});

// GET /api/projects/:id — single project with founder info & milestones
projectRoutes.get('/:id', async (c) => {
  const id = c.req.param('id');
  if (!uuidSchema.safeParse(id).success) {
    return c.json({ error: 'Project not found' }, 404);
  }

  const [project] = await db
    .select({
      id: projects.id,
      founderId: projects.founderId,
      title: projects.title,
      company: projects.company,
      category: projects.category,
      stage: projects.stage,
      description: projects.description,
      equityPct: projects.equityPct,
      timeHours: projects.timeHours,
      timeframe: projects.timeframe,
      requirements: projects.requirements,
      deliverables: projects.deliverables,
      deadline: projects.deadline,
      status: projects.status,
      createdAt: projects.createdAt,
      founder: {
        id: users.id,
        name: users.name,
        avatarUrl: profiles.avatarUrl,
        bio: profiles.bio,
        location: profiles.location,
        companyName: profiles.companyName,
        companySize: profiles.companySize,
        industry: profiles.industry,
      },
    })
    .from(projects)
    .innerJoin(users, eq(projects.founderId, users.id))
    .leftJoin(profiles, eq(profiles.userId, users.id))
    .where(eq(projects.id, id))
    .limit(1);

  if (!project) {
    return c.json({ error: 'Project not found' }, 404);
  }

  const projectMilestones = await db
    .select()
    .from(milestones)
    .where(eq(milestones.projectId, id))
    .orderBy(asc(milestones.sortOrder));

  const [{ applicantCount }] = await db
    .select({ applicantCount: sql<number>`count(*)::int` })
    .from(applications)
    .where(eq(applications.projectId, id));

  return c.json({
    project: {
      ...project,
      milestones: projectMilestones,
      applicantCount,
    },
  });
});

// POST /api/projects — founder creates a project + default milestone split
projectRoutes.post('/', requireAuth, requireRole('founder'), async (c) => {
  const body = await c.req.json().catch(() => null);
  const parsed = createProjectSchema.safeParse(body);

  if (!parsed.success) {
    return c.json(
      { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  const user = c.get('user');
  const data = parsed.data;

  const created = await db.transaction(async (tx) => {
    const [project] = await tx
      .insert(projects)
      .values({
        founderId: user.id,
        title: data.title,
        company: data.company,
        category: data.category,
        stage: data.stage,
        description: data.description,
        equityPct: data.equityPct.toFixed(3),
        timeHours: data.timeHours,
        timeframe: data.timeframe,
        requirements: data.requirements,
        deliverables: data.deliverables,
        deadline: data.deadline || null,
        status: 'open',
      })
      .returning();

    const projectMilestones =
      data.milestones && data.milestones.length > 0
        ? data.milestones.map((m, idx) => ({
            projectId: project.id,
            title: m.title,
            timeline: m.timeline,
            equitySharePct: Number(m.equitySharePct).toFixed(2),
            sortOrder: idx,
          }))
        : [
            {
              projectId: project.id,
              title: 'Core setup & initial structure',
              timeline: 'Milestone 1',
              equitySharePct: '40.00',
              sortOrder: 0,
            },
            {
              projectId: project.id,
              title: 'Primary deliverables build',
              timeline: 'Milestone 2',
              equitySharePct: '40.00',
              sortOrder: 1,
            },
            {
              projectId: project.id,
              title: 'Polish, review & handoff',
              timeline: 'Final milestone',
              equitySharePct: '20.00',
              sortOrder: 2,
            },
          ];

    await tx.insert(milestones).values(projectMilestones);

    return project;
  });

  return c.json({ project: created }, 201);
});

// PATCH /api/projects/:id — owning founder only
projectRoutes.patch('/:id', requireAuth, requireRole('founder'), async (c) => {
  const id = c.req.param('id');
  if (!uuidSchema.safeParse(id).success) {
    return c.json({ error: 'Project not found' }, 404);
  }

  const [existing] = await db
    .select({ id: projects.id, founderId: projects.founderId, status: projects.status })
    .from(projects)
    .where(eq(projects.id, id))
    .limit(1);

  if (!existing) {
    return c.json({ error: 'Project not found' }, 404);
  }
  if (existing.founderId !== c.get('user').id) {
    return c.json({ error: 'You can only edit your own projects' }, 403);
  }

  const body = await c.req.json().catch(() => null);
  const parsed = updateProjectSchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  const { milestones: nextMilestones, ...restData } = parsed.data;
  const updates: Record<string, unknown> = { ...restData };
  if (restData.equityPct !== undefined) {
    updates.equityPct = restData.equityPct.toFixed(3);
  }
  if (restData.deadline === '') {
    updates.deadline = null;
  }

  if (nextMilestones && existing.status !== 'open') {
    return c.json(
      { error: 'Milestones can only be edited while the project is still open.' },
      409,
    );
  }

  const updated = await db.transaction(async (tx) => {
    let saved = null;
    if (Object.keys(updates).length > 0) {
      [saved] = await tx
        .update(projects)
        .set(updates)
        .where(eq(projects.id, id))
        .returning();
    } else {
      [saved] = await tx.select().from(projects).where(eq(projects.id, id)).limit(1);
    }

    if (nextMilestones && existing.status === 'open') {
      await tx.delete(milestones).where(eq(milestones.projectId, id));
      await tx.insert(milestones).values(
        nextMilestones.map((m, idx) => ({
          projectId: id,
          title: m.title,
          timeline: m.timeline,
          equitySharePct: Number(m.equitySharePct).toFixed(2),
          sortOrder: idx,
        })),
      );
    }

    return saved;
  });

  return c.json({ project: updated });
});

// DELETE /api/projects/:id — owning founder only
projectRoutes.delete('/:id', requireAuth, requireRole('founder'), async (c) => {
  const id = c.req.param('id');
  if (!uuidSchema.safeParse(id).success) {
    return c.json({ error: 'Project not found' }, 404);
  }

  const [existing] = await db
    .select({ id: projects.id, founderId: projects.founderId, status: projects.status })
    .from(projects)
    .where(eq(projects.id, id))
    .limit(1);

  if (!existing) {
    return c.json({ error: 'Project not found' }, 404);
  }
  if (existing.founderId !== c.get('user').id) {
    return c.json({ error: 'You can only delete your own projects' }, 403);
  }

  await db.delete(projects).where(eq(projects.id, id));
  return c.json({ ok: true });
});
