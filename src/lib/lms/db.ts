import pg from 'pg';
import { randomBytes, randomUUID, scrypt as scryptCb, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
import { courses } from '../../data/site';

const { Pool } = pg;
const scrypt = promisify(scryptCb);

const connectionString =
  process.env.DATABASE_URL ||
  `postgres://${process.env.CMS_PG_USER || process.env.POSTGRES_USER || 'studiocms'}:${process.env.CMS_PG_PASSWORD || process.env.POSTGRES_PASSWORD || 'studiocms'}@${process.env.CMS_PG_HOST || 'localhost'}:${process.env.CMS_PG_PORT || 5432}/${process.env.CMS_PG_DATABASE || process.env.POSTGRES_DB || 'studiocms'}`;

const globalForDb = globalThis as unknown as { __lmsPool?: InstanceType<typeof Pool>; __lmsReady?: Promise<void> };

export function getPool() {
  if (!globalForDb.__lmsPool) {
    globalForDb.__lmsPool = new Pool({ connectionString, max: 10 });
  }
  return globalForDb.__lmsPool;
}

export async function query<T extends pg.QueryResultRow = pg.QueryResultRow>(text: string, params: unknown[] = []) {
  await ensureLmsDb();
  return getPool().query<T>(text, params);
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString('hex');
  const derived = (await scrypt(password, salt, 64)) as Buffer;
  return `${salt}:${derived.toString('hex')}`;
}

export async function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const derived = (await scrypt(password, salt, 64)) as Buffer;
  const expected = Buffer.from(hash, 'hex');
  return expected.length === derived.length && timingSafeEqual(expected, derived);
}

export function sha256(value: string) {
  return createHash('sha256').update(value).digest('hex');
}

export function newId() {
  return randomUUID();
}

function parsePrice(cost: string) {
  const digits = (cost || '')
    .replace(/[۰-۹٠-٩]/g, (ch) => {
      const fa = '۰۱۲۳۴۵۶۷۸۹'.indexOf(ch);
      return String(fa >= 0 ? fa : '٠١٢٣٤٥٦٧٨٩'.indexOf(ch));
    })
    .replace(/[^\d]/g, '');
  return digits ? Number(digits) : 0;
}

async function seedCatalogCourses(client: pg.PoolClient) {
  for (const course of courses) {
    const price = parsePrice(course.cost);
    await client.query(
      `INSERT INTO lms_courses (id, slug, title, title_en, description, image_url, price, payment_link, is_published)
       VALUES ($1, $2, $3, $4, $5, $6, $7, '', true)
       ON CONFLICT (slug) DO NOTHING`,
      [newId(), course.slug, course.title, course.titleEn || '', course.summary || '', course.image || '', price]
    );
  }
}

export function ensureLmsDb() {
  if (!globalForDb.__lmsReady) {
    globalForDb.__lmsReady = (async () => {
      const client = await getPool().connect();
      try {
        await client.query('BEGIN');
        await client.query(`
          CREATE TABLE IF NOT EXISTS lms_users (
            id uuid PRIMARY KEY,
            name text NOT NULL,
            email text NOT NULL UNIQUE,
            password_hash text NOT NULL,
            role text NOT NULL DEFAULT 'student',
            phone text DEFAULT '',
            bio text DEFAULT '',
            avatar_url text DEFAULT '',
            created_at timestamptz NOT NULL DEFAULT now()
          );
          CREATE TABLE IF NOT EXISTS lms_sessions (
            token_hash text PRIMARY KEY,
            user_id uuid NOT NULL REFERENCES lms_users(id) ON DELETE CASCADE,
            expires_at timestamptz NOT NULL,
            created_at timestamptz NOT NULL DEFAULT now()
          );
          CREATE TABLE IF NOT EXISTS lms_courses (
            id uuid PRIMARY KEY,
            slug text NOT NULL UNIQUE,
            title text NOT NULL,
            title_en text DEFAULT '',
            description text DEFAULT '',
            image_url text DEFAULT '',
            price bigint NOT NULL DEFAULT 0,
            payment_link text DEFAULT '',
            is_published boolean NOT NULL DEFAULT true,
            created_at timestamptz NOT NULL DEFAULT now()
          );
          CREATE TABLE IF NOT EXISTS lms_resources (
            id uuid PRIMARY KEY,
            course_id uuid NOT NULL REFERENCES lms_courses(id) ON DELETE CASCADE,
            title text NOT NULL,
            kind text NOT NULL DEFAULT 'file',
            file_path text DEFAULT '',
            url text DEFAULT '',
            mime_type text DEFAULT '',
            size_bytes bigint DEFAULT 0,
            description text DEFAULT '',
            position integer NOT NULL DEFAULT 0,
            created_at timestamptz NOT NULL DEFAULT now()
          );
          CREATE TABLE IF NOT EXISTS lms_enrollments (
            id uuid PRIMARY KEY,
            user_id uuid NOT NULL REFERENCES lms_users(id) ON DELETE CASCADE,
            course_id uuid NOT NULL REFERENCES lms_courses(id) ON DELETE CASCADE,
            status text NOT NULL DEFAULT 'pending_payment',
            payment_reference text DEFAULT '',
            created_at timestamptz NOT NULL DEFAULT now(),
            updated_at timestamptz NOT NULL DEFAULT now(),
            UNIQUE (user_id, course_id)
          );
          CREATE TABLE IF NOT EXISTS lms_certificates (
            id uuid PRIMARY KEY,
            user_id uuid NOT NULL REFERENCES lms_users(id) ON DELETE CASCADE,
            course_id uuid NOT NULL REFERENCES lms_courses(id) ON DELETE CASCADE,
            title text NOT NULL,
            file_path text NOT NULL,
            issued_at timestamptz NOT NULL DEFAULT now(),
            UNIQUE (user_id, course_id)
          );
        `);
        await seedCatalogCourses(client);
        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK');
        globalForDb.__lmsReady = undefined;
        throw err;
      } finally {
        client.release();
      }

      const adminEmail = (process.env.ADMIN_EMAIL || 'admin@isds.local').toLowerCase();
      const adminPassword = process.env.ADMIN_PASSWORD;
      const adminName = process.env.ADMIN_NAME || 'ISDS Admin';
      const existing = await getPool().query('SELECT id FROM lms_users WHERE email = $1', [adminEmail]);
      if (existing.rowCount === 0) {
        if (!adminPassword) throw new Error('ADMIN_PASSWORD must be set in .env');
        const hash = await hashPassword(adminPassword);
        await getPool().query(
          `INSERT INTO lms_users (id, name, email, password_hash, role) VALUES ($1, $2, $3, $4, 'admin')`,
          [newId(), adminName, adminEmail, hash]
        );
      }
    })();
  }
  return globalForDb.__lmsReady;
}

export interface LmsUser {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'admin';
  phone: string;
  bio: string;
  avatar_url: string;
  created_at: string;
}
