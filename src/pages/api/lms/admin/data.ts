import type { APIRoute } from 'astro';
import { json, requireAdmin } from '../../../../lib/lms/auth';
import { query } from '../../../../lib/lms/db';

export const GET: APIRoute = async ({ request }) => {
  const { response } = await requireAdmin(request);
  if (response) return response;
  const [users, courses, enrollments, resources, certificates] = await Promise.all([
    query(`SELECT id, name, email, role, phone, bio, created_at FROM lms_users ORDER BY created_at DESC`),
    query(`SELECT * FROM lms_courses ORDER BY created_at DESC`),
    query(`
      SELECT e.*, u.name AS user_name, u.email AS user_email, c.title AS course_title, c.slug AS course_slug
      FROM lms_enrollments e
      JOIN lms_users u ON u.id = e.user_id
      JOIN lms_courses c ON c.id = e.course_id
      ORDER BY e.created_at DESC
    `),
    query(`
      SELECT r.*, c.title AS course_title
      FROM lms_resources r JOIN lms_courses c ON c.id = r.course_id
      ORDER BY r.course_id, r.position, r.created_at
    `),
    query(`
      SELECT cert.*, u.name AS user_name, u.email AS user_email, c.title AS course_title
      FROM lms_certificates cert
      JOIN lms_users u ON u.id = cert.user_id
      JOIN lms_courses c ON c.id = cert.course_id
      ORDER BY cert.issued_at DESC
    `)
  ]);
  return json({
    users: users.rows,
    courses: courses.rows,
    enrollments: enrollments.rows,
    resources: resources.rows,
    certificates: certificates.rows
  });
};
