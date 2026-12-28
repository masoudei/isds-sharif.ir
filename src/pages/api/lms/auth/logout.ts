import type { APIRoute } from 'astro';
import { checkOrigin, destroySession, json } from '../../../../lib/lms/auth';

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!checkOrigin(request)) return json({ error: 'Invalid origin' }, 403);
  await destroySession(request, cookies);
  return json({ ok: true });
};
