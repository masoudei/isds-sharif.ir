import type { APIRoute } from 'astro';
import { checkOrigin, createSession, json, loginUser } from '../../../../lib/lms/auth';

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!checkOrigin(request)) return json({ error: 'Invalid origin' }, 403);
  const body = await request.json().catch(() => ({}));
  const result = await loginUser(body.email, body.password);
  if ('error' in result) return json({ error: result.error }, result.status || 400);
  await createSession(result.user!.id, cookies);
  return json({ user: result.user });
};
