import {
  pgTable,
  pgEnum,
  uuid,
  text,
  integer,
  numeric,
  date,
  boolean,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core';

// Enums
export const userRoleEnum = pgEnum('user_role', ['founder', 'professional']);
export const projectStatusEnum = pgEnum('project_status', [
  'open',
  'in_progress',
  'completed',
]);
export const applicationStatusEnum = pgEnum('application_status', [
  'pending',
  'accepted',
  'rejected',
]);
export const milestoneStatusEnum = pgEnum('milestone_status', [
  'todo',
  'in_review',
  'approved',
]);
export const paymentStatusEnum = pgEnum('payment_status', ['pending', 'paid']);

// Users
export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash'),
  googleId: text('google_id').unique(),
  name: text('name').notNull(),
  role: userRoleEnum('role').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
});

// Sessions
export const sessions = pgTable('sessions', {
  id: text('id').primaryKey(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
});

// Profiles (1:1 extension of users)
export const profiles = pgTable('profiles', {
  userId: uuid('user_id')
    .primaryKey()
    .references(() => users.id, { onDelete: 'cascade' }),
  bio: text('bio'),
  location: text('location'),
  website: text('website'),
  skills: text('skills').array().default([]).notNull(),
  hourlyRate: integer('hourly_rate'),
  availability: text('availability'),
  companyName: text('company_name'),
  companySize: text('company_size'),
  industry: text('industry'),
  avatarUrl: text('avatar_url'),
});

// Projects
export const projects = pgTable('projects', {
  id: uuid('id').defaultRandom().primaryKey(),
  founderId: uuid('founder_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  company: text('company').notNull(),
  category: text('category').notNull(),
  stage: text('stage').notNull(),
  description: text('description').notNull(),
  equityPct: numeric('equity_pct', { precision: 5, scale: 3 }).notNull(),
  timeHours: text('time_hours').notNull(),
  timeframe: text('timeframe').notNull(),
  requirements: text('requirements').array().default([]).notNull(),
  deliverables: text('deliverables').array().default([]).notNull(),
  deadline: date('deadline'),
  status: projectStatusEnum('status').default('open').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
});

// Applications
export const applications = pgTable(
  'applications',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    projectId: uuid('project_id')
      .notNull()
      .references(() => projects.id, { onDelete: 'cascade' }),
    applicantId: uuid('applicant_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    pitch: text('pitch').notNull(),
    status: applicationStatusEnum('status').default('pending').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex('applications_project_applicant_idx').on(
      table.projectId,
      table.applicantId
    ),
  ]
);

// Milestones
export const milestones = pgTable('milestones', {
  id: uuid('id').defaultRandom().primaryKey(),
  projectId: uuid('project_id')
    .notNull()
    .references(() => projects.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  timeline: text('timeline').notNull(),
  equitySharePct: numeric('equity_share_pct', {
    precision: 5,
    scale: 2,
  }).notNull(),
  sortOrder: integer('sort_order').default(0).notNull(),
  status: milestoneStatusEnum('status').default('todo').notNull(),
});

// Payments
export const payments = pgTable('payments', {
  id: uuid('id').defaultRandom().primaryKey(),
  projectId: uuid('project_id')
    .notNull()
    .references(() => projects.id, { onDelete: 'cascade' }),
  payerId: uuid('payer_id')
    .notNull()
    .references(() => users.id, { onDelete: 'restrict' }),
  amountCents: integer('amount_cents').default(2900).notNull(),
  stripeSessionId: text('stripe_session_id'),
  status: paymentStatusEnum('status').default('pending').notNull(),
  paidAt: timestamp('paid_at', { withTimezone: true }),
});

// Notifications
export const notifications = pgTable('notifications', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  type: text('type').notNull(),
  title: text('title').notNull(),
  message: text('message').notNull(),
  link: text('link'),
  isRead: boolean('is_read').default(false).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .defaultNow()
    .notNull(),
});
