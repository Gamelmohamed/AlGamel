import crypto from 'crypto';

export function isAdminAuthorized(req: Request): boolean {
  const expected = process.env.ADMIN_PASSWORD?.trim();
  if (!expected) {
    // Fail closed if ADMIN_PASSWORD is not configured in the environment
    return false;
  }
  const token = (req.headers.get('x-admin-token') || '').trim();
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
