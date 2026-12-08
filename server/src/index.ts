import { app } from './app.ts';
import { db } from './db.ts';

// Verify the application schema is available before accepting requests.
await db.user.findFirst({ select: { id: true } });
const port = Number(process.env.PORT ?? 5637);
const server = app.listen(port, process.env.HOST ?? '127.0.0.1', () => console.log('API listening on port', port));
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => server.close(() => { void db.$disconnect(); }));
}
