export function databaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  const { PGHOST, PGPORT, PGDATABASE, PGUSER, PGPASSWORD } = process.env;
  if (!PGDATABASE || !PGUSER) return undefined;

  const url = new URL('postgresql://localhost');
  url.hostname = PGHOST || 'localhost';
  url.port = PGPORT || '5432';
  url.username = encodeURIComponent(PGUSER);
  url.password = encodeURIComponent(PGPASSWORD ?? '');
  url.pathname = '/' + encodeURIComponent(PGDATABASE);
  return url.toString();
}
