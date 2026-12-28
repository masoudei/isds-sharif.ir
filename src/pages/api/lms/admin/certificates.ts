import type { APIRoute } from 'astro';
import { checkOrigin, json, requireAdmin } from '../../../../lib/lms/auth';
import { newId, query } from '../../../../lib/lms/db';
import { deleteUpload, saveUpload } from '../../../../lib/lms/files';

export const POST: APIRoute = async ({ request }) => {
  if (!checkOrigin(request)) return json({ error: 'Invalid origin' }, 403);
  const { response } = await requireAdmin(request);
  if (response) return response!;
  const form = await request.formData();
  const userId = String(form.get('userId') || '').trim();
  const courseId = String(form.get('courseId') || '').trim();
  const title = String(form.get('title') || '').trim();
  const file = form.get('file');
  if (!userId || !courseId) return json({ error: 'کاربر و دوره را انتخاب کنید.' }, 400);
  if (!(file instanceof File) || file.size === 0) return json({ error: 'فایل گواهی را انتخاب کنید.' }, 400);
  const existing = await query('SELECT * FROM lms_certificates WHERE user_id = $1 AND course_id = $2', [userId, courseId]);
  const saved = await saveUpload(file, 'certificates');
  try {
    if (existing.rows[0]) {
      await query(
        `UPDATE lms_certificates SET title = $1, file_path = $2, issued_at = now() WHERE id = $3`,
        [title || existing.rows[0].title || 'گواهی پایان دوره', saved.filePath, existing.rows[0].id]
      );
      await deleteUpload(existing.rows[0].file_path);
    } else {
      await query(
        `INSERT INTO lms_certificates (id, user_id, course_id, title, file_path) VALUES ($1, $2, $3, $4, $5)`,
        [newId(), userId, courseId, title || 'گواهی پایان دوره', saved.filePath]
      );
    }
  } catch (err) {
    await deleteUpload(saved.filePath);
    throw err;
  }
  return json({ ok: true });
};

export const DELETE: APIRoute = async ({ request }) => {
  if (!checkOrigin(request)) return json({ error: 'Invalid origin' }, 403);
  const { response } = await requireAdmin(request);
  if (response) return response!;
  const body = await request.json().catch(() => ({}));
  const existing = await query('SELECT file_path FROM lms_certificates WHERE id = $1', [String(body.id || '')]);
  if (!existing.rows[0]) return json({ error: 'گواهی پیدا نشد.' }, 404);
  await query('DELETE FROM lms_certificates WHERE id = $1', [body.id]);
  await deleteUpload(existing.rows[0].file_path);
  return json({ ok: true });
};
