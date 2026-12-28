import type { APIRoute } from 'astro';
import { checkOrigin, json, requireAdmin } from '../../../../lib/lms/auth';
import { query } from '../../../../lib/lms/db';

export const POST: APIRoute = async ({ request }) => {
  if (!checkOrigin(request)) return json({ error: 'Invalid origin' }, 403);
  const { response } = await requireAdmin(request);
  if (response) return response!;
  const body = await request.json().catch(() => ({}));
  const id = String(body.id || '').trim();
  const action = String(body.action || '');
  const statusMap: Record<string, string> = {
    approve: 'active',
    reject: 'rejected',
    reset: 'pending_payment'
  };
  if (action === 'delete') {
    await query('DELETE FROM lms_enrollments WHERE id = $1', [id]);
    return json({ ok: true });
  }
  const status = statusMap[action];
  if (!status || !id) return json({ error: 'عملیات نامعتبر است.' }, 400);
  const updated = await query(
    'UPDATE lms_enrollments SET status = $1, updated_at = now() WHERE id = $2 RETURNING *',
    [status, id]
  );
  if (!updated.rows[0]) return json({ error: 'ثبت‌نام پیدا نشد.' }, 404);
  return json({ enrollment: updated.rows[0] });
};
