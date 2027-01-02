import { asc, desc, eq, inArray, sql } from 'drizzle-orm';
import { Hono } from 'hono';
import { db } from '../db/index.js';
import { applications, milestones, profiles, projects, users } from '../db/schema.js';
import { requireAuth, requireRole, type AuthEnv } from '../middleware/auth.js';

export const dashboardRoutes = new Hono<AuthEnv>();

// GET /api/dashboard/founder
dashboardRoutes.get('/founder', requireAuth, requireRole('founder'), async (c) => {
  const user = c.get('user');

  const founderProjects = await db
    .select({
      id: projects.id,
      title: projects.title,
      company: projects.company,
      category: projects.category,
      stage: projects.stage,
      equityPct: projects.equityPct,
      timeHours: projects.timeHours,
      timeframe: projects.timeframe,
      status: projects.status,
      createdAt: projects.createdAt,
      applicantCount: sql<number>`(
        SELECT count(*)::int FROM applications WHERE applications.project_id = ${projects.id}
      )`,
    })
    .from(projects)
    .where(eq(projects.founderId, user.id))
    .orderBy(desc(projects.createdAt));

  const projectIds = founderProjects.map((p) => p.id);

  const receivedApplications =
    projectIds.length === 0
      ? []
      : await db
          .select({
            id: applications.id,
            projectId: applications.projectId,
            projectTitle: projects.title,
            projectEquityPct: projects.equityPct,
            pitch: applications.pitch,
            status: applications.status,
            createdAt: applications.createdAt,
            applicantId: users.id,
            applicantName: users.name,
            applicantEmail: users.email,
            applicantAvatarUrl: profiles.avatarUrl,
          })
          .from(applications)
          .innerJoin(projects, eq(applications.projectId, projects.id))
          .innerJoin(users, eq(applications.applicantId, users.id))
          .leftJoin(profiles, eq(profiles.userId, users.id))
          .where(inArray(applications.projectId, projectIds))
          .orderBy(desc(applications.createdAt));

  const projectMilestones =
    projectIds.length === 0
      ? []
      : await db
          .select({
            id: milestones.id,
            projectId: milestones.projectId,
            title: milestones.title,
            timeline: milestones.timeline,
            equitySharePct: milestones.equitySharePct,
            sortOrder: milestones.sortOrder,
            status: milestones.status,
          })
          .from(milestones)
          .where(inArray(milestones.projectId, projectIds))
          .orderBy(asc(milestones.sortOrder));

  const milestonesByProject = new Map<string, typeof projectMilestones>();
  for (const m of projectMilestones) {
    const list = milestonesByProject.get(m.projectId) ?? [];
    list.push(m);
    milestonesByProject.set(m.projectId, list);
  }

  const applicantCountByProject = new Map<string, number>();
  for (const app of receivedApplications) {
    applicantCountByProject.set(
      app.projectId,
      (applicantCountByProject.get(app.projectId) ?? 0) + 1,
    );
  }

  const projectsWithMilestones = founderProjects.map((p) => ({
    ...p,
    applicantCount: applicantCountByProject.get(p.id) ?? 0,
    milestones: milestonesByProject.get(p.id) ?? [],
  }));

  const activeProjects = founderProjects.filter(
    (p) => p.status === 'open' || p.status === 'in_progress',
  ).length;
  const completedProjects = founderProjects.filter((p) => p.status === 'completed').length;
  const totalEquityGiven = founderProjects
    .filter((p) => p.status === 'in_progress' || p.status === 'completed')
    .reduce((sum, p) => sum + Number(p.equityPct), 0);
  const totalApplicants = receivedApplications.length;

  return c.json({
    stats: {
      totalProjects: founderProjects.length,
      activeProjects,
      completedProjects,
      totalEquityGiven: `${parseFloat(totalEquityGiven.toFixed(3))}%`,
      totalApplicants,
    },
    projects: projectsWithMilestones,
    applications: receivedApplications,
  });
});

// GET /api/dashboard/professional
dashboardRoutes.get(
  '/professional',
  requireAuth,
  requireRole('professional'),
  async (c) => {
    const user = c.get('user');

    const myApplications = await db
      .select({
        id: applications.id,
        projectId: applications.projectId,
        pitch: applications.pitch,
        status: applications.status,
        createdAt: applications.createdAt,
        projectTitle: projects.title,
        company: projects.company,
        category: projects.category,
        stage: projects.stage,
        equityPct: projects.equityPct,
        timeHours: projects.timeHours,
        timeframe: projects.timeframe,
        projectStatus: projects.status,
      })
      .from(applications)
      .innerJoin(projects, eq(applications.projectId, projects.id))
      .where(eq(applications.applicantId, user.id))
      .orderBy(desc(applications.createdAt));

    const openProjects = await db
      .select({
        id: projects.id,
        title: projects.title,
        company: projects.company,
        category: projects.category,
        stage: projects.stage,
        equityPct: projects.equityPct,
        timeHours: projects.timeHours,
        timeframe: projects.timeframe,
        createdAt: projects.createdAt,
      })
      .from(projects)
      .where(eq(projects.status, 'open'))
      .orderBy(desc(projects.createdAt))
      .limit(12);

    const acceptedProjectIds = myApplications
      .filter((a) => a.status === 'accepted')
      .map((a) => a.projectId);

    const appMilestones =
      acceptedProjectIds.length === 0
        ? []
        : await db
            .select({
              id: milestones.id,
              projectId: milestones.projectId,
              title: milestones.title,
              timeline: milestones.timeline,
              equitySharePct: milestones.equitySharePct,
              sortOrder: milestones.sortOrder,
              status: milestones.status,
            })
            .from(milestones)
            .where(inArray(milestones.projectId, acceptedProjectIds))
            .orderBy(asc(milestones.sortOrder));

    const milestonesByProject = new Map<string, typeof appMilestones>();
    for (const m of appMilestones) {
      const list = milestonesByProject.get(m.projectId) ?? [];
      list.push(m);
      milestonesByProject.set(m.projectId, list);
    }

    const applicationsWithMilestones = myApplications.map((a) => ({
      ...a,
      milestones: a.status === 'accepted' ? (milestonesByProject.get(a.projectId) ?? []) : [],
    }));

    const appliedIds = new Set(myApplications.map((a) => a.projectId));
    const availableProjects = openProjects.filter((p) => !appliedIds.has(p.id));

    const activeStakes = myApplications.filter(
      (a) => a.status === 'accepted' && a.projectStatus !== 'completed',
    );
    const completedStakes = myApplications.filter(
      (a) => a.status === 'accepted' && a.projectStatus === 'completed',
    );
    const pendingApps = myApplications.filter((a) => a.status === 'pending');

    const totalEarned = completedStakes.reduce((sum, a) => sum + Number(a.equityPct), 0);
    const totalActiveEquity = activeStakes.reduce((sum, a) => sum + Number(a.equityPct), 0);

    return c.json({
      stats: {
        totalEarned: `${parseFloat(totalEarned.toFixed(3))}%`,
        activeEquity: `${parseFloat(totalActiveEquity.toFixed(3))}%`,
        activeProjects: activeStakes.length,
        completedProjects: completedStakes.length,
        pendingApplications: pendingApps.length,
      },
      availableProjects,
      applications: applicationsWithMilestones,
    });
  },
);
