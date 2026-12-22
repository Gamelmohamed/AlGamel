import crypto from 'crypto';

export function isAdminAuthorized(req: Request): boolean {
  const expected = (process.env.ADMIN_PASSWORD || 'Gamel010**').trim();
  const token = (req.headers.get('x-admin-token') || '').trim();
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
