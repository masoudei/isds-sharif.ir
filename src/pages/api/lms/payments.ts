import type { APIRoute } from 'astro';
import { checkOrigin, json, requireUser } from '../../../lib/lms/auth';
import { query } from '../../../lib/lms/db';

export const POST: APIRoute = async ({ request }) => {
  if (!checkOrigin(request)) return json({ error: 'Invalid origin' }, 403);
  const { user, response } = await requireUser(request);
  if (!user) return response!;
  const body = await request.json().catch(() => ({}));
  const enrollmentId = String(body.enrollmentId || '').trim();
  const reference = String(body.reference || '').trim();
  if (!enrollmentId) return json({ error: 'شناسه ثبت‌نام نامعتبر است.' }, 400);
  if (reference.length < 3) return json({ error: 'کد پیگیری پرداخت را وارد کنید.' }, 400);
  const result = await query(
    `UPDATE lms_enrollments SET status = 'pending_approval', payment_reference = $1, updated_at = now()
     WHERE id = $2 AND user_id = $3 AND status IN ('pending_payment', 'pending_approval') RETURNING *`,
    [reference, enrollmentId, user.id]
  );
  if (!result.rows[0]) return json({ error: 'ثبت‌نام در انتظار پرداخت پیدا نشد.' }, 404);
  return json({ enrollment: result.rows[0] });
};
