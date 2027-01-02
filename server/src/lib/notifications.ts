import { inArray } from 'drizzle-orm';
import { db } from '../db/index.js';
import { notifications, users } from '../db/schema.js';
import { sendEmail } from './email.js';
import { env, integrations } from './env.js';

export type NotificationInput = {
  userId: string;
  type:
    | 'application_received'
    | 'application_accepted'
    | 'application_rejected'
    | 'milestone_submitted'
    | 'milestone_approved'
    | 'project_completed';
  title: string;
  message: string;
  link?: string | null;
};

async function dispatchEmails(inputs: NotificationInput[]) {
  if (!integrations.email || inputs.length === 0) return;
  try {
    const ids = [...new Set(inputs.map((i) => i.userId))];
    const recipients = await db
      .select({ id: users.id, email: users.email })
      .from(users)
      .where(inArray(users.id, ids));
    const emailById = new Map(recipients.map((r) => [r.id, r.email]));

    await Promise.allSettled(
      inputs.map((input) => {
        const to = emailById.get(input.userId);
        if (!to) return Promise.resolve();
        const ctaUrl = input.link ? `${env.FRONTEND_URL}${input.link}` : env.FRONTEND_URL;
        return sendEmail({
          to,
          subject: input.title,
          text: input.message,
          ctaLabel: 'Open SideStake',
          ctaUrl,
        });
      }),
    );
  } catch (err) {
    console.error('Failed to dispatch notification emails:', err);
  }
}

export async function createNotification(input: NotificationInput) {
  await createNotifications([input]);
}

export async function createNotifications(inputs: NotificationInput[]) {
  if (inputs.length === 0) return;
  try {
    await db.insert(notifications).values(
      inputs.map((input) => ({
        userId: input.userId,
        type: input.type,
        title: input.title,
        message: input.message,
        link: input.link ?? null,
      })),
    );
  } catch (err) {
    // Non-blocking: notification failures should not break core marketplace transactions
    console.error('Failed to create notifications:', err);
  }

  void dispatchEmails(inputs);
}
