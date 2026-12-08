import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { db } from '../db.ts';

const derive = (password: string, salt: string) => new Promise<Buffer>((resolve, reject) => {
  scrypt(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 },
    (err, key) => err ? reject(err) : resolve(key));
});

export async function register(email: string, password: string, participated: boolean) {
  const salt = randomBytes(16).toString('hex');
  const key = await derive(password, salt);
  const result = await db.user.createMany({
    data: { email, passwordHash: salt + ':' + key.toString('hex'), participated },
    skipDuplicates: true,
  });
  return result.count === 1;
}

const digest = (token: string) => createHash('sha256').update(token).digest('hex');
export const sessionLifetime = 7 * 24 * 60 * 60 * 1000;

export async function authenticate(email: string, password: string) {
  const user = await db.user.findUnique({ where: { email }, select: { id: true, passwordHash: true } });
  const [salt, hash] = (user?.passwordHash ?? ('0:' + '0'.repeat(128))).split(':');
  const key = await derive(password, salt);
  if (!timingSafeEqual(key, Buffer.from(hash, 'hex')) || !user) return null;

  const token = randomBytes(32).toString('hex');
  const now = new Date();
  await db.$transaction([
    db.session.deleteMany({ where: { expiresAt: { lte: now } } }),
    db.session.create({ data: {
      tokenHash: digest(token), userId: user.id, expiresAt: new Date(now.getTime() + sessionLifetime),
    } }),
  ]);
  return token;
}

export async function sessionUser(token: string) {
  const session = await db.session.findUnique({
    where: { tokenHash: digest(token), expiresAt: { gt: new Date() } },
    select: { user: { select: { id: true, email: true, participated: true } } },
  });
  if (!session) return null;
  return { ...session.user, username: session.user.email.split('@')[0] };
}

export async function revoke(token: string) {
  await db.session.deleteMany({ where: { tokenHash: digest(token) } });
}
