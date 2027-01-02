import { generateCodeVerifier, generateState } from 'arctic';
import { eq, or } from 'drizzle-orm';
import { Hono } from 'hono';
import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import { db } from '../db/index.js';
import { profiles, sessions, users } from '../db/schema.js';
import {
  clearSessionCookie,
  createSession,
  hashPassword,
  SESSION_COOKIE_NAME,
  setSessionCookie,
  verifyPassword,
} from '../lib/auth.js';
import { env } from '../lib/env.js';
import { google } from '../lib/google.js';
import { requireAuth, type AuthEnv } from '../middleware/auth.js';
import { loginSchema, signupSchema } from '../validators/auth.js';
import { changePasswordSchema } from '../validators/profiles.js';

const OAUTH_STATE_COOKIE = 'google_oauth_state';
const OAUTH_VERIFIER_COOKIE = 'google_code_verifier';
const OAUTH_ROLE_COOKIE = 'google_oauth_role';

const oauthCookieOptions = {
  httpOnly: true,
  sameSite: 'Lax' as const,
  secure: process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL),
  path: '/',
  maxAge: 60 * 10, // 10 minutes
};

export const authRoutes = new Hono<AuthEnv>();

authRoutes.post('/signup', async (c) => {
  const body = await c.req.json().catch(() => null);
  const parsed = signupSchema.safeParse(body);

  if (!parsed.success) {
    return c.json(
      { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  const { name, email, password, role } = parsed.data;

  const [existing] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existing) {
    return c.json({ error: 'An account with this email already exists' }, 409);
  }

  const passwordHash = await hashPassword(password);

  const user = await db.transaction(async (tx) => {
    const [created] = await tx
      .insert(users)
      .values({ name, email, passwordHash, role })
      .returning({
        id: users.id,
        name: users.name,
        email: users.email,
        role: users.role,
      });

    await tx.insert(profiles).values({ userId: created.id });

    return created;
  });

  const { token, expiresAt } = await createSession(user.id);
  setSessionCookie(c, token, expiresAt);

  return c.json({ user: { ...user, avatarUrl: null } }, 201);
});

authRoutes.post('/login', async (c) => {
  const body = await c.req.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return c.json(
      { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  const { email, password } = parsed.data;

  const [user] = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
      passwordHash: users.passwordHash,
      avatarUrl: profiles.avatarUrl,
    })
    .from(users)
    .leftJoin(profiles, eq(profiles.userId, users.id))
    .where(eq(users.email, email))
    .limit(1);

  if (!user || !user.passwordHash) {
    return c.json({ error: 'Invalid email or password' }, 401);
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    return c.json({ error: 'Invalid email or password' }, 401);
  }

  const { token, expiresAt } = await createSession(user.id);
  setSessionCookie(c, token, expiresAt);

  return c.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatarUrl: user.avatarUrl ?? null,
    },
  });
});

authRoutes.post('/logout', async (c) => {
  const token = getCookie(c, SESSION_COOKIE_NAME);

  if (token) {
    await db.delete(sessions).where(eq(sessions.id, token));
  }

  clearSessionCookie(c);
  return c.json({ ok: true });
});

authRoutes.get('/me', requireAuth, (c) => {
  return c.json({ user: c.get('user') });
});

authRoutes.post('/change-password', requireAuth, async (c) => {
  const authUser = c.get('user');
  const body = await c.req.json().catch(() => null);
  const parsed = changePasswordSchema.safeParse(body);

  if (!parsed.success) {
    return c.json(
      { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  const { currentPassword, newPassword } = parsed.data;

  const [record] = await db
    .select({ passwordHash: users.passwordHash })
    .from(users)
    .where(eq(users.id, authUser.id))
    .limit(1);

  if (!record) {
    return c.json({ error: 'Account not found' }, 404);
  }

  if (record.passwordHash) {
    if (!currentPassword) {
      return c.json({ error: 'Current password is required' }, 400);
    }
    const valid = await verifyPassword(currentPassword, record.passwordHash);
    if (!valid) {
      return c.json({ error: 'Current password is incorrect' }, 401);
    }
  }

  const nextHash = await hashPassword(newPassword);
  await db
    .update(users)
    .set({ passwordHash: nextHash })
    .where(eq(users.id, authUser.id));

  return c.json({ ok: true });
});

authRoutes.delete('/me', requireAuth, async (c) => {
  const authUser = c.get('user');

  await db.delete(users).where(eq(users.id, authUser.id));
  clearSessionCookie(c);

  return c.json({ ok: true });
});

authRoutes.get('/google', (c) => {
  const state = generateState();
  const codeVerifier = generateCodeVerifier();
  const requestedRole = c.req.query('role');
  const role = requestedRole === 'founder' ? 'founder' : 'professional';

  setCookie(c, OAUTH_STATE_COOKIE, state, oauthCookieOptions);
  setCookie(c, OAUTH_VERIFIER_COOKIE, codeVerifier, oauthCookieOptions);
  setCookie(c, OAUTH_ROLE_COOKIE, role, oauthCookieOptions);

  const url = google.createAuthorizationURL(state, codeVerifier, [
    'openid',
    'profile',
    'email',
  ]);

  return c.redirect(url.toString());
});

interface GoogleUserInfo {
  sub: string;
  email: string;
  email_verified?: boolean;
  name?: string;
  picture?: string;
}

authRoutes.get('/google/callback', async (c) => {
  const code = c.req.query('code');
  const state = c.req.query('state');
  const storedState = getCookie(c, OAUTH_STATE_COOKIE);
  const codeVerifier = getCookie(c, OAUTH_VERIFIER_COOKIE);
  const storedRole = getCookie(c, OAUTH_ROLE_COOKIE);
  const role = storedRole === 'founder' ? 'founder' : 'professional';

  const clearTempCookies = () => {
    deleteCookie(c, OAUTH_STATE_COOKIE, { path: '/' });
    deleteCookie(c, OAUTH_VERIFIER_COOKIE, { path: '/' });
    deleteCookie(c, OAUTH_ROLE_COOKIE, { path: '/' });
  };

  if (!code || !state || !storedState || !codeVerifier || state !== storedState) {
    clearTempCookies();
    return c.redirect(`${env.FRONTEND_URL}/login?error=google_state`);
  }

  try {
    const tokens = await google.validateAuthorizationCode(code, codeVerifier);
    const response = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      headers: { Authorization: `Bearer ${tokens.accessToken()}` },
    });

    if (!response.ok) {
      clearTempCookies();
      return c.redirect(`${env.FRONTEND_URL}/login?error=google_profile`);
    }

    const profile = (await response.json()) as GoogleUserInfo;
    const email = profile.email?.toLowerCase();

    if (!profile.sub || !email || !profile.email_verified) {
      clearTempCookies();
      return c.redirect(`${env.FRONTEND_URL}/login?error=google_unverified`);
    }

    const [existing] = await db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        role: users.role,
        googleId: users.googleId,
      })
      .from(users)
      .where(or(eq(users.googleId, profile.sub), eq(users.email, email)))
      .limit(1);

    let user: { id: string; role: 'founder' | 'professional' };

    if (existing) {
      if (!existing.googleId) {
        await db
          .update(users)
          .set({ googleId: profile.sub })
          .where(eq(users.id, existing.id));
      }
      user = { id: existing.id, role: existing.role };
    } else {
      user = await db.transaction(async (tx) => {
        const [created] = await tx
          .insert(users)
          .values({
            name: profile.name?.trim() || email.split('@')[0],
            email,
            googleId: profile.sub,
            passwordHash: null,
            role,
          })
          .returning({ id: users.id, role: users.role });

        await tx.insert(profiles).values({
          userId: created.id,
          avatarUrl: profile.picture || null,
        });

        return created;
      });
    }

    clearTempCookies();

    const { token, expiresAt } = await createSession(user.id);
    setSessionCookie(c, token, expiresAt);

    return c.redirect(`${env.FRONTEND_URL}/dashboard/${user.role}`);
  } catch (err) {
    console.error('Google OAuth callback error:', err);
    clearTempCookies();
    return c.redirect(`${env.FRONTEND_URL}/login?error=google_failed`);
  }
});
