import { Resend } from 'resend';
import { env, integrations } from './env.js';

let resendClient: Resend | null = null;

function getResend() {
  if (!integrations.email || !env.RESEND_API_KEY) return null;
  if (!resendClient) {
    resendClient = new Resend(env.RESEND_API_KEY);
  }
  return resendClient;
}

export async function sendEmail({
  to,
  subject,
  text,
  ctaLabel,
  ctaUrl,
}: {
  to: string;
  subject: string;
  text: string;
  ctaLabel?: string;
  ctaUrl?: string;
}) {
  const client = getResend();
  if (!client || !env.EMAIL_FROM) {
    return { sent: false, reason: 'not_configured' as const };
  }

  const html = `
    <div style="font-family: system-ui, -apple-system, sans-serif; color: #131B2B; max-width: 520px; margin: 0 auto; padding: 24px;">
      <p style="font-size: 14px; font-weight: 700; letter-spacing: -0.01em; margin: 0 0 16px;">SideStake</p>
      <h1 style="font-size: 20px; font-weight: 700; margin: 0 0 12px;">${escapeHtml(subject)}</h1>
      <p style="font-size: 15px; line-height: 1.5; color: #334155; margin: 0 0 24px;">${escapeHtml(text)}</p>
      ${
        ctaUrl && ctaLabel
          ? `<a href="${escapeHtml(ctaUrl)}" style="display: inline-block; background: #2F4A63; color: #ffffff; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-size: 14px; font-weight: 600;">${escapeHtml(ctaLabel)}</a>`
          : ''
      }
      <p style="font-size: 12px; color: #64748b; margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 12px;">
        You received this email because of activity on your SideStake account.
      </p>
    </div>
  `;

  try {
    await client.emails.send({
      from: env.EMAIL_FROM,
      to,
      subject,
      text: ctaUrl ? `${text}\n\n${ctaUrl}` : text,
      html,
    });
    return { sent: true as const };
  } catch (err) {
    console.error('Resend email error:', err);
    return { sent: false, reason: 'error' as const };
  }
}

function escapeHtml(str: string) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
