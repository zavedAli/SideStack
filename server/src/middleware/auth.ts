import { and, eq, gt } from 'drizzle-orm';
import type { MiddlewareHandler } from 'hono';
import { getCookie } from 'hono/cookie';
import { db } from '../db/index.js';
import { sessions, users, profiles } from '../db/schema.js';
import { clearSessionCookie, SESSION_COOKIE_NAME } from '../lib/auth.js';

export type UserRole = 'founder' | 'professional';

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string | null;
};

export type AuthEnv = {
  Variables: {
    user: AuthUser;
    sessionId: string;
  };
};

export const requireAuth: MiddlewareHandler<AuthEnv> = async (c, next) => {
  const token = getCookie(c, SESSION_COOKIE_NAME);

  if (!token) {
    return c.json({ error: 'Authentication required' }, 401);
  }

  const [record] = await db
    .select({
      sessionId: sessions.id,
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
      avatarUrl: profiles.avatarUrl,
    })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .leftJoin(profiles, eq(profiles.userId, users.id))
    .where(and(eq(sessions.id, token), gt(sessions.expiresAt, new Date())))
    .limit(1);

  if (!record) {
    clearSessionCookie(c);
    return c.json({ error: 'Invalid or expired session' }, 401);
  }

  c.set('sessionId', record.sessionId);
  c.set('user', {
    id: record.id,
    name: record.name,
    email: record.email,
    role: record.role,
    avatarUrl: record.avatarUrl ?? null,
  });

  await next();
};

export function requireRole(role: UserRole): MiddlewareHandler<AuthEnv> {
  return async (c, next) => {
    const user = c.get('user');
    if (!user) {
      return c.json({ error: 'Authentication required' }, 401);
    }
    if (user.role !== role) {
      return c.json({ error: 'Forbidden' }, 403);
    }
    await next();
  };
}
