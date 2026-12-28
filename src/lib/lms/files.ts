import { mkdir, writeFile, readFile, unlink } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

export function uploadRoot() {
  return path.resolve(process.env.LMS_UPLOAD_DIR || path.join(process.cwd(), 'uploads'));
}

export function safeExt(name: string) {
  const ext = path.extname(name || '').toLowerCase().replace(/[^.a-z0-9]/g, '');
  return ext.length > 1 && ext.length <= 12 ? ext : '';
}

export async function saveUpload(file: File, folder: 'resources' | 'certificates') {
  const dir = path.join(uploadRoot(), folder);
  await mkdir(dir, { recursive: true });
  const storedName = `${randomUUID()}${safeExt(file.name)}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(dir, storedName), buffer);
  return {
    filePath: `${folder}/${storedName}`,
    mimeType: file.type || 'application/octet-stream',
    sizeBytes: buffer.length
  };
}

export async function readUpload(filePath: string) {
  const resolved = path.resolve(uploadRoot(), filePath);
  const root = uploadRoot();
  if (!resolved.startsWith(root + path.sep)) throw new Error('Invalid path');
  return readFile(resolved);
}

export async function deleteUpload(filePath: string) {
  if (!filePath) return;
  try {
    const resolved = path.resolve(uploadRoot(), filePath);
    if (!resolved.startsWith(uploadRoot() + path.sep)) return;
    await unlink(resolved);
  } catch {
    // File already removed — nothing to do.
  }
}
