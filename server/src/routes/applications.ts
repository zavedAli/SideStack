import { and, eq, ne } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../db/index.js';
import { applications, projects } from '../db/schema.js';
import { createNotification, createNotifications } from '../lib/notifications.js';
import { requireAuth, requireRole, type AuthEnv } from '../middleware/auth.js';
import {
  applySchema,
  updateApplicationStatusSchema,
} from '../validators/applications.js';

export const applicationRoutes = new Hono<AuthEnv>();

const uuidSchema = z.string().uuid();

// POST /api/projects/:id/apply — professional applies to an open project
applicationRoutes.post(
  '/projects/:id/apply',
  requireAuth,
  requireRole('professional'),
  async (c) => {
    const projectId = c.req.param('id');
    if (!uuidSchema.safeParse(projectId).success) {
      return c.json({ error: 'Project not found' }, 404);
    }

    const body = await c.req.json().catch(() => null);
    const parsed = applySchema.safeParse(body);
    if (!parsed.success) {
      return c.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        400,
      );
    }

    const [project] = await db
      .select({
        id: projects.id,
        status: projects.status,
        title: projects.title,
        founderId: projects.founderId,
      })
      .from(projects)
      .where(eq(projects.id, projectId))
      .limit(1);

    if (!project) {
      return c.json({ error: 'Project not found' }, 404);
    }
    if (project.status !== 'open') {
      return c.json({ error: 'This project is no longer accepting applications.' }, 409);
    }

    const user = c.get('user');

    const [existing] = await db
      .select({ id: applications.id })
      .from(applications)
      .where(
        and(
          eq(applications.projectId, projectId),
          eq(applications.applicantId, user.id),
        ),
      )
      .limit(1);

    if (existing) {
      return c.json({ error: 'You have already applied to this project.' }, 409);
    }

    const [created] = await db
      .insert(applications)
      .values({
        projectId,
        applicantId: user.id,
        pitch: parsed.data.pitch,
        status: 'pending',
      })
      .returning();

    await createNotification({
      userId: project.founderId,
      type: 'application_received',
      title: 'New application received',
      message: `${user.name} applied to "${project.title}".`,
      link: '/dashboard/founder',
    });

    return c.json({ application: created }, 201);
  },
);

// PATCH /api/applications/:id — owning founder accepts or rejects
applicationRoutes.patch(
  '/applications/:id',
  requireAuth,
  requireRole('founder'),
  async (c) => {
    const id = c.req.param('id');
    if (!uuidSchema.safeParse(id).success) {
      return c.json({ error: 'Application not found' }, 404);
    }

    const body = await c.req.json().catch(() => null);
    const parsed = updateApplicationStatusSchema.safeParse(body);
    if (!parsed.success) {
      return c.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        400,
      );
    }

    const user = c.get('user');

    const [record] = await db
      .select({
        id: applications.id,
        projectId: applications.projectId,
        applicantId: applications.applicantId,
        status: applications.status,
        founderId: projects.founderId,
        projectTitle: projects.title,
      })
      .from(applications)
      .innerJoin(projects, eq(applications.projectId, projects.id))
      .where(eq(applications.id, id))
      .limit(1);

    if (!record) {
      return c.json({ error: 'Application not found' }, 404);
    }
    if (record.founderId !== user.id) {
      return c.json({ error: 'Only the project founder can review applications.' }, 403);
    }

    let autoRejectedIds: string[] = [];

    const updated = await db.transaction(async (tx) => {
      const [app] = await tx
        .update(applications)
        .set({ status: parsed.data.status })
        .where(eq(applications.id, id))
        .returning();

      if (parsed.data.status === 'accepted') {
        const rejectedRows = await tx
          .update(applications)
          .set({ status: 'rejected' })
          .where(
            and(
              eq(applications.projectId, record.projectId),
              ne(applications.id, id),
              eq(applications.status, 'pending'),
            ),
          )
          .returning({ applicantId: applications.applicantId });

        autoRejectedIds = rejectedRows.map((r) => r.applicantId);

        await tx
          .update(projects)
          .set({ status: 'in_progress' })
          .where(eq(projects.id, record.projectId));
      }

      return app;
    });

    if (parsed.data.status === 'accepted') {
      await createNotifications([
        {
          userId: record.applicantId,
          type: 'application_accepted',
          title: 'Application accepted',
          message: `You were selected for "${record.projectTitle}".`,
          link: '/dashboard/professional',
        },
        ...autoRejectedIds.map((applicantId) => ({
          userId: applicantId,
          type: 'application_rejected' as const,
          title: 'Application update',
          message: `Another professional was selected for "${record.projectTitle}".`,
          link: '/dashboard/professional',
        })),
      ]);
    } else {
      await createNotification({
        userId: record.applicantId,
        type: 'application_rejected',
        title: 'Application declined',
        message: `Your application for "${record.projectTitle}" was not selected.`,
        link: '/dashboard/professional',
      });
    }

    return c.json({ application: updated });
  },
);
