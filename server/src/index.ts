import 'dotenv/config';
import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { env } from './lib/env.js';
import { authRoutes } from './routes/auth.js';

const app = new Hono();

app.use(
  '/api/*',
  cors({
    origin: env.FRONTEND_URL,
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
