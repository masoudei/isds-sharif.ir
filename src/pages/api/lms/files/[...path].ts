import type { APIRoute } from 'astro';
import { getCurrentUser, json } from '../../../../lib/lms/auth';
import { query } from '../../../../lib/lms/db';
import { readUpload } from '../../../../lib/lms/files';

export const GET: APIRoute = async ({ request, params }) => {
  const filePath = String(params.path || '');
  if (!filePath) return json({ error: 'File not found' }, 404);
  const resource = await query(
    `SELECT r.file_path, r.mime_type, r.title, r.course_id FROM lms_resources r WHERE r.file_path = $1`,
    [filePath]
  );
  const certificate = await query(
    `SELECT file_path, title, user_id, course_id FROM lms_certificates WHERE file_path = $1`,
    [filePath]
  );
  const user = await getCurrentUser(request);
  if (!user) return json({ error: 'ابتدا وارد شوید.' }, 401);
  if (resource.rows[0]) {
    let allowed = user.role === 'admin';
    if (!allowed) {
      const enrollment = await query(
        `SELECT id FROM lms_enrollments WHERE user_id = $1 AND course_id = $2 AND status = 'active'`,
        [user.id, resource.rows[0].course_id]
      );
      allowed = Boolean(enrollment.rows[0]);
    }
    if (!allowed) return json({ error: 'دسترسی به این فایل ندارید.' }, 403);
    try {
      const data = await readUpload(resource.rows[0].file_path);
      return new Response(data, {
        headers: {
          'content-type': resource.rows[0].mime_type || 'application/octet-stream',
          'content-disposition': `inline; filename*=UTF-8''${encodeURIComponent(resource.rows[0].title || 'file')}`
        }
      });
    } catch {
      return json({ error: 'File not found' }, 404);
    }
  }
  if (certificate.rows[0]) {
    const allowed = user.role === 'admin' || certificate.rows[0].user_id === user.id;
    if (!allowed) return json({ error: 'دسترسی به این گواهی ندارید.' }, 403);
    try {
      const data = await readUpload(certificate.rows[0].file_path);
      return new Response(data, {
        headers: {
          'content-type': 'application/pdf',
          'content-disposition': `inline; filename*=UTF-8''${encodeURIComponent(certificate.rows[0].title || 'certificate')}`
        }
      });
    } catch {
      return json({ error: 'File not found' }, 404);
    }
  }
  return json({ error: 'File not found' }, 404);
};
