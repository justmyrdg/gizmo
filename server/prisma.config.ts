import { existsSync } from 'node:fs';
import { defineConfig } from 'prisma/config';
import { databaseUrl } from './src/database-url.ts';

const envFile = new URL('./.env', import.meta.url);
if (existsSync(envFile)) process.loadEnvFile(envFile);

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: { url: databaseUrl() },
});
