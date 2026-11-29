export function isAdminAuthorized(req: Request): boolean {
  const token = req.headers.get('x-admin-token') || '';
  const expected = process.env.ADMIN_PASSWORD || 'algamel-admin-2026';
  return token === expected;
}
