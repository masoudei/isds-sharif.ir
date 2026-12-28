import type { APIRoute } from 'astro';
import { checkOrigin, json, requireAdmin } from '../../../../lib/lms/auth';
import { newId, query } from '../../../../lib/lms/db';
import { deleteUpload, saveUpload } from '../../../../lib/lms/files';

export const POST: APIRoute = async ({ request }) => {
  if (!checkOrigin(request)) return json({ error: 'Invalid origin' }, 403);
  const { response } = await requireAdmin(request);
  if (response) return response!;
  const form = await request.formData();
  const courseId = String(form.get('courseId') || '').trim();
  const title = String(form.get('title') || '').trim();
  const kindInput = String(form.get('kind') || 'file').trim();
  const url = String(form.get('url') || '').trim();
  const description = String(form.get('description') || '').trim();
  if (!courseId) return json({ error: 'دوره را انتخاب کنید.' }, 400);
  const course = await query('SELECT id FROM lms_courses WHERE id = $1', [courseId]);
  if (!course.rows[0]) return json({ error: 'دوره پیدا نشد.' }, 404);
  const files = form.getAll('files').filter((entry): entry is File => entry instanceof File && entry.size > 0);
  if (files.length === 0 && !url && !description) {
    return json({ error: 'فایل، لینک یا متن درس را وارد کنید.' }, 400);
  }
  if (files.length === 0 && kindInput !== 'link' && kindInput !== 'lesson') {
    return json({ error: 'حداقل یک فایل انتخاب کنید.' }, 400);
  }
  if ((kindInput === 'link' || kindInput === 'lesson') && files.length === 0) {
    const inserted = await query(
      `INSERT INTO lms_resources (id, course_id, title, kind, url, description)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [newId(), courseId, title || (kindInput === 'link' ? 'لینک دوره' : 'درس دوره'), kindInput, url, description]
    );
    return json({ resources: inserted.rows });
  }
  const created = [];
  for (const [index, file] of files.entries()) {
    const saved = await saveUpload(file, 'resources');
    const resourceTitle = files.length === 1 && title ? title : title ? `${title} — ${file.name}` : file.name;
    const kind = kindInput === 'video' || saved.mimeType.startsWith('video/') ? 'video' : 'file';
    const inserted = await query(
      `INSERT INTO lms_resources (id, course_id, title, kind, file_path, mime_type, size_bytes, description, position)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
      [newId(), courseId, resourceTitle, kindInput === 'mixed' && saved.mimeType.startsWith('video/') ? 'video' : kind,
        saved.filePath, saved.mimeType, saved.sizeBytes, description, index]
    );
    created.push(inserted.rows[0]);
  }
  return json({ resources: created });
};

export const DELETE: APIRoute = async ({ request }) => {
  if (!checkOrigin(request)) return json({ error: 'Invalid origin' }, 403);
  const { response } = await requireAdmin(request);
  if (response) return response!;
  const body = await request.json().catch(() => ({}));
  const id = String(body.id || '').trim();
  const existing = await query('SELECT file_path FROM lms_resources WHERE id = $1', [id]);
  if (!existing.rows[0]) return json({ error: 'منبع پیدا نشد.' }, 404);
  await query('DELETE FROM lms_resources WHERE id = $1', [id]);
  await deleteUpload(existing.rows[0].file_path);
  return json({ ok: true });
};
