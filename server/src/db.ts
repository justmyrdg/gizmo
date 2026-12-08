import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/client.ts';
import { databaseUrl } from './database-url.ts';

const connectionString = databaseUrl();
if (!connectionString) throw new Error('Configure DATABASE_URL or PGDATABASE and PGUSER before starting the API.');

const schema = new URL(connectionString).searchParams.get('schema') ?? undefined;
const adapter = new PrismaPg({ connectionString, max: 10, connectionTimeoutMillis: 5000 }, { schema });
export const db = new PrismaClient({ adapter });
