import type { APIRoute } from 'astro';
import { checkOrigin, json, requireAdmin } from '../../../../lib/lms/auth';
import { newId, query } from '../../../../lib/lms/db';
import { deleteUpload } from '../../../../lib/lms/files';

function normalizeSlug(value: string) {
  return value.trim().toLowerCase().replace(/[^a-z0-9\u0600-\u06FF-]+/g, '-').replace(/^-+|-+$/g, '');
}

export const POST: APIRoute = async ({ request }) => {
  if (!checkOrigin(request)) return json({ error: 'Invalid origin' }, 403);
  const { response } = await requireAdmin(request);
  if (response) return response!;
  const body = await request.json().catch(() => ({}));
  const action = String(body.action || '');
  if (action === 'create') {
    const title = String(body.title || '').trim();
    if (title.length < 2) return json({ error: 'عنوان دوره را وارد کنید.' }, 400);
    const slug = normalizeSlug(String(body.slug || `course-${Date.now()}`));
    if (!slug) return json({ error: 'نامک (slug) معتبر نیست.' }, 400);
    const exists = await query('SELECT id FROM lms_courses WHERE slug = $1', [slug]);
    if (exists.rowCount) return json({ error: 'این نامک قبلاً استفاده شده است.' }, 409);
    const inserted = await query(
      `INSERT INTO lms_courses (id, slug, title, title_en, description, image_url, price, payment_link, is_published)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
      [
        newId(), slug, title, String(body.title_en || '').trim(), String(body.description || '').trim(),
        String(body.image_url || '').trim(), Math.max(0, Number(body.price) || 0),
        String(body.payment_link || '').trim(), body.is_published !== false
      ]
    );
    return json({ course: inserted.rows[0] });
  }
  if (action === 'update') {
    const id = String(body.id || '');
    const existing = await query('SELECT * FROM lms_courses WHERE id = $1', [id]);
    if (!existing.rows[0]) return json({ error: 'دوره پیدا نشد.' }, 404);
    const title = String(body.title ?? existing.rows[0].title).trim();
    if (title.length < 2) return json({ error: 'عنوان دوره را وارد کنید.' }, 400);
    const slug = normalizeSlug(String(body.slug ?? existing.rows[0].slug));
    if (!slug) return json({ error: 'نامک (slug) معتبر نیست.' }, 400);
    await query(
      `UPDATE lms_courses SET slug = $1, title = $2, title_en = $3, description = $4, image_url = $5,
       price = $6, payment_link = $7, is_published = $8 WHERE id = $9`,
      [
        slug, title, String(body.title_en ?? existing.rows[0].title_en ?? '').trim(),
        String(body.description ?? existing.rows[0].description ?? '').trim(),
        String(body.image_url ?? existing.rows[0].image_url ?? '').trim(),
        Math.max(0, Number(body.price ?? existing.rows[0].price) || 0),
        String(body.payment_link ?? existing.rows[0].payment_link ?? '').trim(),
        body.is_published !== false, id
      ]
    );
    return json({ ok: true });
  }
  if (action === 'delete') {
    const id = String(body.id || '');
    const resources = await query(`SELECT file_path FROM lms_resources WHERE course_id = $1 AND file_path <> ''`, [id]);
    const certificates = await query(`SELECT file_path FROM lms_certificates WHERE course_id = $1`, [id]);
    await query('DELETE FROM lms_courses WHERE id = $1', [id]);
    for (const row of [...resources.rows, ...certificates.rows]) await deleteUpload(row.file_path);
    return json({ ok: true });
  }
  return json({ error: 'عملیات نامعتبر است.' }, 400);
};
