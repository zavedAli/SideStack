import 'dotenv/config';
import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { env } from './lib/env.js';
import { authRoutes } from './routes/auth.js';
import { projectRoutes } from './routes/projects.js';
import { applicationRoutes } from './routes/applications.js';
import { dashboardRoutes } from './routes/dashboards.js';
import { milestoneRoutes } from './routes/milestones.js';
import { professionalRoutes } from './routes/professionals.js';
import { profileRoutes } from './routes/profiles.js';
import { notificationRoutes } from './routes/notifications.js';
import { paymentRoutes, stripeWebhookRoutes } from './routes/payments.js';
import { uploadRoutes } from './routes/uploads.js';

const app = new Hono();

const ALLOWED_PREVIEW_ORIGIN = /^https:\/\/side-stack(-[a-z0-9-]+)?\.vercel\.app$/i;

app.use(
  '/api/*',
  cors({
    origin: (origin) => {
      if (!origin) return env.FRONTEND_URL;
      if (origin === env.FRONTEND_URL) return origin;
      if (ALLOWED_PREVIEW_ORIGIN.test(origin)) return origin;
      return '';
    },
    credentials: true,
  }),
);

app.onError((err, c) => {
  console.error('Unhandled server error:', err);
  return c.json({ error: 'Internal server error' }, 500);
});

app.get('/api/health', (c) => {
  return c.json({ ok: true, timestamp: new Date().toISOString() });
});

app.route('/api/auth', authRoutes);
app.route('/api/projects', projectRoutes);
app.route('/api', applicationRoutes);
app.route('/api/dashboard', dashboardRoutes);
app.route('/api/milestones', milestoneRoutes);
app.route('/api/professionals', professionalRoutes);
app.route('/api/profiles', profileRoutes);
app.route('/api/notifications', notificationRoutes);
app.route('/api/payments', paymentRoutes);
app.route('/api/webhooks', stripeWebhookRoutes);
app.route('/api/uploads', uploadRoutes);

if (!process.env.VERCEL) {
  serve(
    {
      fetch: app.fetch,
      port: env.PORT,
    },
    (info) => {
      console.log(`API server running at http://localhost:${info.port}`);
    },
  );
}

export default app;
