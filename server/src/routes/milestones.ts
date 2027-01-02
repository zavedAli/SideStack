import { and, eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { db } from '../db/index.js';
import { applications, milestones, projects } from '../db/schema.js';
import { createNotification } from '../lib/notifications.js';
import { requireAuth, type AuthEnv } from '../middleware/auth.js';
import { updateMilestoneStatusSchema } from '../validators/profiles.js';

export const milestoneRoutes = new Hono<AuthEnv>();

// PATCH /api/milestones/:id
milestoneRoutes.patch('/:id', requireAuth, async (c) => {
  const user = c.get('user');
  const milestoneId = c.req.param('id');

  if (!/^[0-9a-f-]{36}$/i.test(milestoneId)) {
    return c.json({ error: 'Invalid milestone ID' }, 400);
  }

  const body = await c.req.json().catch(() => null);
  const parsed = updateMilestoneStatusSchema.safeParse(body);

  if (!parsed.success) {
    return c.json(
      { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  const nextStatus = parsed.data.status;

  const [milestone] = await db
    .select({
      id: milestones.id,
      projectId: milestones.projectId,
      title: milestones.title,
      status: milestones.status,
      founderId: projects.founderId,
      projectTitle: projects.title,
      projectStatus: projects.status,
    })
    .from(milestones)
    .innerJoin(projects, eq(milestones.projectId, projects.id))
    .where(eq(milestones.id, milestoneId))
    .limit(1);

  if (!milestone) {
    return c.json({ error: 'Milestone not found' }, 404);
  }

  if (nextStatus === 'in_review') {
    const [acceptedApp] = await db
      .select({ id: applications.id })
      .from(applications)
      .where(
        and(
          eq(applications.projectId, milestone.projectId),
          eq(applications.applicantId, user.id),
          eq(applications.status, 'accepted'),
        ),
      )
      .limit(1);

    if (!acceptedApp) {
      return c.json({ error: 'Only the accepted professional can submit this milestone' }, 403);
    }

    if (milestone.status !== 'todo') {
      return c.json({ error: 'Only todo milestones can be submitted for review' }, 409);
    }

    const [updated] = await db
      .update(milestones)
      .set({ status: 'in_review' })
      .where(eq(milestones.id, milestoneId))
      .returning();

    await createNotification({
      userId: milestone.founderId,
      type: 'milestone_submitted',
      title: 'Milestone ready for review',
      message: `${user.name} submitted "${milestone.title}" for "${milestone.projectTitle}".`,
      link: '/dashboard/founder',
    });

    return c.json({ milestone: updated, projectCompleted: false });
  }

  // nextStatus === 'approved'
  if (milestone.founderId !== user.id) {
    return c.json({ error: 'Only the project founder can approve milestones' }, 403);
  }

  if (milestone.status !== 'in_review') {
    return c.json({ error: 'Only milestones in review can be approved' }, 409);
  }

  const result = await db.transaction(async (tx) => {
    const [updated] = await tx
      .update(milestones)
      .set({ status: 'approved' })
      .where(eq(milestones.id, milestoneId))
      .returning();

    const allMilestones = await tx
      .select({ status: milestones.status })
      .from(milestones)
      .where(eq(milestones.projectId, milestone.projectId));

    const projectCompleted =
      allMilestones.length > 0 && allMilestones.every((m) => m.status === 'approved');

    if (projectCompleted && milestone.projectStatus !== 'completed') {
      await tx
        .update(projects)
        .set({ status: 'completed' })
        .where(eq(projects.id, milestone.projectId));
    }

    return { milestone: updated, projectCompleted };
  });

  const [acceptedPro] = await db
    .select({ applicantId: applications.applicantId })
    .from(applications)
    .where(
      and(
        eq(applications.projectId, milestone.projectId),
        eq(applications.status, 'accepted'),
      ),
    )
    .limit(1);

  if (acceptedPro) {
    await createNotification({
      userId: acceptedPro.applicantId,
      type: result.projectCompleted ? 'project_completed' : 'milestone_approved',
      title: result.projectCompleted ? 'Project completed' : 'Milestone approved',
      message: result.projectCompleted
        ? `All milestones for "${milestone.projectTitle}" are approved. Equity is now earned.`
        : `"${milestone.title}" for "${milestone.projectTitle}" was approved.`,
      link: '/dashboard/professional',
    });
  }

  return c.json(result);
});
