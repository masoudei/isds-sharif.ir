import { randomBytes } from 'node:crypto';
import type { AstroCookies } from 'astro';
import { ensureLmsDb, hashPassword, newId, query, sha256, verifyPassword, type LmsUser } from './db';

export const SESSION_COOKIE = 'lms_session';
const SESSION_DAYS = 7;

function parseCookies(header: string | null) {
  const map = new Map<string, string>();
  if (!header) return map;
  for (const part of header.split(';')) {
    const index = part.indexOf('=');
    if (index < 0) continue;
    map.set(part.slice(0, index).trim(), decodeURIComponent(part.slice(index + 1).trim()));
  }
  return map;
}

export function getCookie(request: Request, name: string) {
  return parseCookies(request.headers.get('cookie')).get(name) || '';
}

export async function createSession(userId: string, cookies: AstroCookies) {
  await ensureLmsDb();
  const token = randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await query(
    'INSERT INTO lms_sessions (token_hash, user_id, expires_at) VALUES ($1, $2, $3)',
    [sha256(token), userId, expires]
  );
  cookies.set(SESSION_COOKIE, token, {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.COOKIE_SECURE === 'true',
    maxAge: SESSION_DAYS * 24 * 60 * 60
  });
}

export async function destroySession(request: Request, cookies: AstroCookies) {
  const token = getCookie(request, SESSION_COOKIE);
  if (token) await query('DELETE FROM lms_sessions WHERE token_hash = $1', [sha256(token)]);
  cookies.delete(SESSION_COOKIE, { path: '/' });
}

export async function getCurrentUser(request: Request): Promise<LmsUser | null> {
  const token = getCookie(request, SESSION_COOKIE);
  if (!token) return null;
  await ensureLmsDb();
  const result = await query<LmsUser>(
    `SELECT u.id, u.name, u.email, u.role, u.phone, u.bio, u.avatar_url, u.created_at
     FROM lms_sessions s JOIN lms_users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [sha256(token)]
  );
  return result.rows[0] || null;
}

export async function requireUser(request: Request) {
  const user = await getCurrentUser(request);
  if (!user) return { user: null, response: json({ error: 'برای ادامه ابتدا وارد شوید.' }, 401) };
  return { user, response: null };
}

export async function requireAdmin(request: Request) {
  const { user, response } = await requireUser(request);
  if (!user) return { user: null, response };
  if (user.role !== 'admin') return { user: null, response: json({ error: 'دسترسی مدیریتی لازم است.' }, 403) };
  return { user, response: null };
}

export async function registerUser(input: { name?: string; email?: string; password?: string; phone?: string }) {
  await ensureLmsDb();
  const name = String(input.name || '').trim();
  const email = String(input.email || '').trim().toLowerCase();
  const password = String(input.password || '');
  const phone = String(input.phone || '').trim();
  if (name.length < 2) return { error: 'نام باید حداقل ۲ کاراکتر باشد.', status: 400 };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'ایمیل معتبر وارد کنید.', status: 400 };
  if (password.length < 8) return { error: 'رمز عبور باید حداقل ۸ کاراکتر باشد.', status: 400 };
  const exists = await query('SELECT id FROM lms_users WHERE email = $1', [email]);
  if (exists.rowCount) return { error: 'این ایمیل قبلاً ثبت شده است.', status: 409 };
  const id = newId();
  const hash = await hashPassword(password);
  await query(
    `INSERT INTO lms_users (id, name, email, password_hash, phone) VALUES ($1, $2, $3, $4, $5)`,
    [id, name, email, hash, phone]
  );
  return { user: { id, name, email, role: 'student' as const, phone, bio: '', avatar_url: '', created_at: new Date().toISOString() } };
}

export async function loginUser(emailInput: string, password: string) {
  await ensureLmsDb();
  const email = String(emailInput || '').trim().toLowerCase();
  const userRow = await query<LmsUser & { password_hash: string }>(
    'SELECT * FROM lms_users WHERE email = $1',
    [email]
  );
  const row = userRow.rows[0];
  if (!row || !(await verifyPassword(String(password || ''), row.password_hash))) {
    return { error: 'ایمیل یا رمز عبور نادرست است.', status: 401 };
  }
  return {
    user: {
      id: row.id, name: row.name, email: row.email, role: row.role,
      phone: row.phone || '', bio: row.bio || '', avatar_url: row.avatar_url || '', created_at: row.created_at
    }
  };
}

export function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' }
  });
}

export function checkOrigin(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const allowed = new Set<string>();
    const add = (value: string | null | undefined) => {
      if (!value) return;
      for (const part of value.split(',')) {
        const trimmed = part.trim();
        if (!trimmed) continue;
        try {
          allowed.add(new URL(trimmed).host.toLowerCase());
        } catch {
          allowed.add(trimmed.toLowerCase());
        }
      }
    };
    add(request.url);
    add(process.env.SITE_URL);
    add(process.env.ALLOWED_ORIGINS);
    add(request.headers.get('host'));
    add(request.headers.get('x-forwarded-host'));
    return allowed.has(originHost);
  } catch {
    return false;
  }
}
