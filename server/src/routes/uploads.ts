import { randomUUID } from 'node:crypto';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { Hono } from 'hono';
import { z } from 'zod';
import { env, integrations } from '../lib/env.js';
import { requireAuth, type AuthEnv } from '../middleware/auth.js';

const AVATAR_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const DELIVERABLE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
  'application/zip',
  'text/plain',
  'text/markdown',
]);

const EXT_BY_TYPE: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'application/pdf': 'pdf',
  'application/zip': 'zip',
  'text/plain': 'txt',
  'text/markdown': 'md',
};

const presignSchema = z.object({
  purpose: z.enum(['avatar', 'deliverable']),
  contentType: z.string().min(1),
  sizeBytes: z.coerce.number().int().positive(),
});

function getR2Client() {
  if (!integrations.r2) return null;
  return new S3Client({
    region: 'auto',
    endpoint: `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: env.R2_ACCESS_KEY_ID!,
      secretAccessKey: env.R2_SECRET_ACCESS_KEY!,
    },
  });
}

export const uploadRoutes = new Hono<AuthEnv>();

// GET /api/uploads/status
uploadRoutes.get('/status', requireAuth, (c) => {
  return c.json({ configured: integrations.r2 });
});

// POST /api/uploads/presign
uploadRoutes.post('/presign', requireAuth, async (c) => {
  const client = getR2Client();
  if (!client || !env.R2_BUCKET_NAME || !env.R2_PUBLIC_URL) {
    return c.json(
      { error: 'Cloudflare R2 is not configured yet. Add R2_* env vars to server/.env.' },
      503,
    );
  }

  const body = await c.req.json().catch(() => null);
  const parsed = presignSchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
      400,
    );
  }

  const { purpose, contentType, sizeBytes } = parsed.data;
  const maxBytes = purpose === 'avatar' ? 5 * 1024 * 1024 : 25 * 1024 * 1024;
  const allowed = purpose === 'avatar' ? AVATAR_TYPES : DELIVERABLE_TYPES;

  if (!allowed.has(contentType)) {
    return c.json({ error: `Unsupported file type: ${contentType}` }, 400);
  }
  if (sizeBytes > maxBytes) {
    return c.json(
      { error: `File exceeds max size of ${purpose === 'avatar' ? '5 MB' : '25 MB'}` },
      400,
    );
  }

  const user = c.get('user');
  const ext = EXT_BY_TYPE[contentType] || 'bin';
  const key = `${purpose}s/${user.id}/${randomUUID()}.${ext}`;

  const command = new PutObjectCommand({
    Bucket: env.R2_BUCKET_NAME,
    Key: key,
    ContentType: contentType,
    ContentLength: sizeBytes,
  });

  const uploadUrl = await getSignedUrl(client, command, { expiresIn: 300 });
  const basePublic = env.R2_PUBLIC_URL.replace(/\/+$/, '');

  return c.json({
    uploadUrl,
    publicUrl: `${basePublic}/${key}`,
    key,
    expiresIn: 300,
  });
});
