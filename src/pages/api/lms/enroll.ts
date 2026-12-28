import type { APIRoute } from 'astro';
import { checkOrigin, json, requireUser } from '../../../lib/lms/auth';
import { newId, query } from '../../../lib/lms/db';

export const POST: APIRoute = async ({ request }) => {
  if (!checkOrigin(request)) return json({ error: 'Invalid origin' }, 403);
  const { user, response } = await requireUser(request);
  if (!user) return response!;
  const body = await request.json().catch(() => ({}));
  const slug = String(body.slug || '').trim();
  const courseId = String(body.courseId || '').trim();
  const courseResult = await query(
    `SELECT id, slug, title, price, payment_link, is_published FROM lms_courses
     WHERE is_published = true AND (id::text = $1 OR slug = $2) LIMIT 1`,
    [courseId, slug]
  );
  const course = courseResult.rows[0];
  if (!course) return json({ error: 'دوره پیدا نشد.' }, 404);
  const existing = await query('SELECT * FROM lms_enrollments WHERE user_id = $1 AND course_id = $2', [user.id, course.id]);
  if (existing.rows[0]) return json({ enrollment: existing.rows[0], course });
  const isFree = Number(course.price) <= 0;
  const inserted = await query(
    `INSERT INTO lms_enrollments (id, user_id, course_id, status)
     VALUES ($1, $2, $3, $4) RETURNING *`,
    [newId(), user.id, course.id, isFree ? 'active' : 'pending_payment']
  );
  return json({ enrollment: inserted.rows[0], course });
};
