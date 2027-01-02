import { and, desc, eq } from 'drizzle-orm';
import { Hono } from 'hono';
import Stripe from 'stripe';
import { z } from 'zod';
import { db } from '../db/index.js';
import { payments, projects } from '../db/schema.js';
import { env, integrations } from '../lib/env.js';
import { requireAuth, requireRole, type AuthEnv } from '../middleware/auth.js';

const COMPLETION_FEE_CENTS = 2900;

function getStripe() {
  if (!env.STRIPE_SECRET_KEY) return null;
  return new Stripe(env.STRIPE_SECRET_KEY);
}

const checkoutSchema = z.object({
  projectId: z.string().uuid('Invalid project ID'),
});

export const paymentRoutes = new Hono<AuthEnv>();

// GET /api/payments — current user's payment history
paymentRoutes.get('/', requireAuth, async (c) => {
  const user = c.get('user');

  const rows = await db
    .select({
      id: payments.id,
      projectId: payments.projectId,
      projectTitle: projects.title,
      amountCents: payments.amountCents,
      status: payments.status,
      paidAt: payments.paidAt,
    })
    .from(payments)
    .innerJoin(projects, eq(payments.projectId, projects.id))
    .where(eq(payments.payerId, user.id))
    .orderBy(desc(payments.paidAt));

  return c.json({
    configured: integrations.stripe,
    payments: rows,
  });
});

// POST /api/payments/checkout — create Stripe Checkout session ($29 completion fee)
paymentRoutes.post('/checkout', requireAuth, requireRole('founder'), async (c) => {
  const stripe = getStripe();
  if (!stripe) {
    return c.json(
      { error: 'Stripe is not configured yet. Add STRIPE_SECRET_KEY to server/.env.' },
      503,
    );
  }

  const body = await c.req.json().catch(() => null);
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  const user = c.get('user');
  const { projectId } = parsed.data;

  const [project] = await db
    .select({
      id: projects.id,
      title: projects.title,
      founderId: projects.founderId,
      status: projects.status,
    })
    .from(projects)
    .where(eq(projects.id, projectId))
    .limit(1);

  if (!project) {
    return c.json({ error: 'Project not found' }, 404);
  }
  if (project.founderId !== user.id) {
    return c.json({ error: 'Only the project founder can pay the completion fee' }, 403);
  }

  const [alreadyPaid] = await db
    .select({ id: payments.id })
    .from(payments)
    .where(and(eq(payments.projectId, projectId), eq(payments.status, 'paid')))
    .limit(1);

  if (alreadyPaid) {
    return c.json({ error: 'Completion fee has already been paid for this project.' }, 409);
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    customer_email: user.email,
    line_items: [
      {
        price_data: {
          currency: 'usd',
          unit_amount: COMPLETION_FEE_CENTS,
          product_data: {
            name: 'SideStake Completion Fee',
            description: `Flat $29 fee for completed project "${project.title}"`,
          },
        },
        quantity: 1,
      },
    ],
    metadata: {
      projectId: project.id,
      payerId: user.id,
    },
    success_url: `${env.FRONTEND_URL}/settings?tab=billing&payment=success`,
    cancel_url: `${env.FRONTEND_URL}/settings?tab=billing&payment=cancelled`,
  });

  await db.insert(payments).values({
    projectId: project.id,
    payerId: user.id,
    amountCents: COMPLETION_FEE_CENTS,
    stripeSessionId: session.id,
    status: 'pending',
  });

  return c.json({ url: session.url, sessionId: session.id });
});

export const stripeWebhookRoutes = new Hono();

// POST /api/webhooks/stripe — idempotent webhook handler
stripeWebhookRoutes.post('/stripe', async (c) => {
  const stripe = getStripe();
  if (!stripe || !env.STRIPE_WEBHOOK_SECRET) {
    return c.json({ error: 'Stripe webhook is not configured' }, 503);
  }

  const signature = c.req.header('stripe-signature');
  if (!signature) {
    return c.json({ error: 'Missing stripe-signature header' }, 400);
  }

  const rawBody = await c.req.text();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Stripe signature verification failed:', err);
    return c.json({ error: 'Invalid Stripe webhook signature' }, 400);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const projectId = session.metadata?.projectId;
    const payerId = session.metadata?.payerId;

    await db.transaction(async (tx) => {
      const [existing] = await tx
        .select({ id: payments.id, status: payments.status })
        .from(payments)
        .where(eq(payments.stripeSessionId, session.id))
        .limit(1);

      if (existing) {
        if (existing.status !== 'paid') {
          await tx
            .update(payments)
            .set({ status: 'paid', paidAt: new Date() })
            .where(eq(payments.id, existing.id));
        }
      } else if (projectId && payerId) {
        await tx.insert(payments).values({
          projectId,
          payerId,
          amountCents: session.amount_total ?? COMPLETION_FEE_CENTS,
          stripeSessionId: session.id,
          status: 'paid',
          paidAt: new Date(),
        });
      }
    });
  }

  return c.json({ received: true });
});
