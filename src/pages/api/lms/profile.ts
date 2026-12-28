import type { APIRoute } from 'astro';
import { checkOrigin, json, requireUser } from '../../../lib/lms/auth';
import { hashPassword, query } from '../../../lib/lms/db';

export const POST: APIRoute = async ({ request }) => {
  if (!checkOrigin(request)) return json({ error: 'Invalid origin' }, 403);
  const { user, response } = await requireUser(request);
  if (!user) return response!;
  const body = await request.json().catch(() => ({}));
  const name = String(body.name ?? user.name).trim();
  const phone = String(body.phone ?? user.phone ?? '').trim();
  const bio = String(body.bio ?? user.bio ?? '').trim();
  if (name.length < 2) return json({ error: 'نام باید حداقل ۲ کاراکتر باشد.' }, 400);
  if (body.password) {
    const password = String(body.password);
    if (password.length < 8) return json({ error: 'رمز عبور جدید باید حداقل ۸ کاراکتر باشد.' }, 400);
    await query('UPDATE lms_users SET name = $1, phone = $2, bio = $3, password_hash = $4 WHERE id = $5', [
      name, phone, bio, await hashPassword(password), user.id
    ]);
  } else {
    await query('UPDATE lms_users SET name = $1, phone = $2, bio = $3 WHERE id = $4', [name, phone, bio, user.id]);
  }
  return json({ ok: true, user: { ...user, name, phone, bio } });
};
