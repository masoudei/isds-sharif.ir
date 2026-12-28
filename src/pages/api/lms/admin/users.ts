import type { APIRoute } from 'astro';
import { checkOrigin, json, requireAdmin } from '../../../../lib/lms/auth';
import { hashPassword, newId, query } from '../../../../lib/lms/db';

export const POST: APIRoute = async ({ request }) => {
  if (!checkOrigin(request)) return json({ error: 'Invalid origin' }, 403);
  const { user: admin, response } = await requireAdmin(request);
  if (response) return response!;
  const body = await request.json().catch(() => ({}));
  const action = String(body.action || '');
  if (action === 'create') {
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const role = body.role === 'admin' ? 'admin' : 'student';
    if (name.length < 2 || !email || password.length < 8) {
      return json({ error: 'نام، ایمیل و رمز عبور حداقل ۸ کاراکتری لازم است.' }, 400);
    }
    const exists = await query('SELECT id FROM lms_users WHERE email = $1', [email]);
    if (exists.rowCount) return json({ error: 'این ایمیل قبلاً ثبت شده است.' }, 409);
    const inserted = await query(
      `INSERT INTO lms_users (id, name, email, password_hash, role, phone) VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, name, email, role, phone, bio, created_at`,
      [newId(), name, email, await hashPassword(password), role, String(body.phone || '').trim()]
    );
    return json({ user: inserted.rows[0] });
  }
  if (action === 'update') {
    const id = String(body.id || '');
    const existing = await query('SELECT * FROM lms_users WHERE id = $1', [id]);
    if (!existing.rows[0]) return json({ error: 'کاربر پیدا نشد.' }, 404);
    const name = String(body.name ?? existing.rows[0].name).trim();
    const email = String(body.email ?? existing.rows[0].email).trim().toLowerCase();
    const role = body.role === 'admin' ? 'admin' : 'student';
    if (id === admin!.id && role !== 'admin') return json({ error: 'نمی‌توانید نقش مدیریتی خود را حذف کنید.' }, 400);
    if (body.password) {
      if (String(body.password).length < 8) return json({ error: 'رمز عبور جدید حداقل ۸ کاراکتر باشد.' }, 400);
      await query(
        `UPDATE lms_users SET name = $1, email = $2, role = $3, phone = $4, password_hash = $5 WHERE id = $6`,
        [name, email, role, String(body.phone || '').trim(), await hashPassword(String(body.password)), id]
      );
    } else {
      await query(
        `UPDATE lms_users SET name = $1, email = $2, role = $3, phone = $4 WHERE id = $5`,
        [name, email, role, String(body.phone || '').trim(), id]
      );
    }
    return json({ ok: true });
  }
  if (action === 'delete') {
    const id = String(body.id || '');
    if (id === admin!.id) return json({ error: 'نمی‌توانید حساب خودتان را حذف کنید.' }, 400);
    await query('DELETE FROM lms_users WHERE id = $1', [id]);
    return json({ ok: true });
  }
  return json({ error: 'عملیات نامعتبر است.' }, 400);
};
