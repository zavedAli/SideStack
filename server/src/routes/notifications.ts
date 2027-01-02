import { and, desc, eq, sql } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../db/index.js';
import { notifications } from '../db/schema.js';
import { requireAuth, type AuthEnv } from '../middleware/auth.js';

export const notificationRoutes = new Hono<AuthEnv>();
const uuidSchema = z.string().uuid();

// GET /api/notifications — latest 30 + unread count
notificationRoutes.get('/', requireAuth, async (c) => {
  const user = c.get('user');

  const rows = await db
    .select({
      id: notifications.id,
      type: notifications.type,
      title: notifications.title,
      message: notifications.message,
      link: notifications.link,
      isRead: notifications.isRead,
      createdAt: notifications.createdAt,
    })
    .from(notifications)
    .where(eq(notifications.userId, user.id))
    .orderBy(desc(notifications.createdAt))
    .limit(30);

  const [{ unreadCount }] = await db
    .select({ unreadCount: sql<number>`count(*)::int` })
    .from(notifications)
    .where(and(eq(notifications.userId, user.id), eq(notifications.isRead, false)));

  return c.json({
    notifications: rows,
    unreadCount: unreadCount ?? 0,
  });
});

// PATCH /api/notifications/:id/read
notificationRoutes.patch('/:id/read', requireAuth, async (c) => {
  const user = c.get('user');
  const id = c.req.param('id');

  if (!uuidSchema.safeParse(id).success) {
    return c.json({ error: 'Notification not found' }, 404);
  }

  const [updated] = await db
    .update(notifications)
    .set({ isRead: true })
    .where(and(eq(notifications.id, id), eq(notifications.userId, user.id)))
    .returning();

  if (!updated) {
    return c.json({ error: 'Notification not found' }, 404);
  }

  return c.json({ notification: updated });
});

// POST /api/notifications/read-all
notificationRoutes.post('/read-all', requireAuth, async (c) => {
  const user = c.get('user');

  await db
    .update(notifications)
    .set({ isRead: true })
    .where(and(eq(notifications.userId, user.id), eq(notifications.isRead, false)));

  return c.json({ ok: true });
});
