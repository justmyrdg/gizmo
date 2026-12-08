import assert from 'node:assert/strict';
import { once } from 'node:events';
import { randomUUID } from 'node:crypto';
import test from 'node:test';
import { app } from '../src/app.ts';
import { db } from '../src/db.ts';

test('accounts, sessions and solve history persist with per-user access', async t => {
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  assert.ok(address && typeof address === 'object');
  const base = 'http://127.0.0.1:' + address.port + '/api';
  const emails = [randomUUID() + '@example.test', randomUUID() + '@example.test'];
  t.after(async () => {
    await new Promise<void>(resolve => server.close(() => resolve()));
    try { await db.user.deleteMany({ where: { email: { in: emails } } }); }
    finally { await db.$disconnect(); }
  });
  const send = (path: string, body?: object, cookie = '') => fetch(base + path, {
    method: body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json', cookie },
    body: body ? JSON.stringify(body) : undefined,
  });

  assert.equal((await send('/solves')).status, 401);
  const sessions: string[] = [];
  for (const email of emails) {
    const credentials = { email, password: randomUUID() };
    const registration = { ...credentials, participated: false };
    assert.equal((await send('/auth/signup', registration)).status, 201);
    assert.equal((await send('/auth/signup', { ...registration, email: email.toUpperCase() })).status, 409);
    assert.equal((await send('/auth/login', { ...credentials, password: 'invalid' })).status, 401);
    const login = await send('/auth/login', credentials);
    assert.equal(login.status, 204);
    const cookie = login.headers.get('set-cookie')!;
    assert.match(cookie, /HttpOnly/i);
    sessions.push(cookie.split(';')[0]);
  }

  const [owner, other] = sessions;
  const solve = { id: randomUUID(), centiseconds: 1205, scramble: "R U R'", category: '3x3' };
  assert.equal((await send('/solves', solve, owner)).status, 201);
  assert.equal((await send('/solves', solve, owner)).status, 200);
  assert.equal((await send('/solves', { ...solve, centiseconds: 1206 }, owner)).status, 409);
  assert.equal((await send('/solves', solve, other)).status, 409);
  assert.equal((await send('/solves', { ...solve, centiseconds: -1 }, owner)).status, 400);
  assert.equal((await send('/solves', { ...solve, id: randomUUID(), centiseconds: null }, owner)).status, 201);
  assert.equal((await (await send('/solves', undefined, owner)).json()).length, 2);
  assert.deepEqual(await (await send('/solves', undefined, other)).json(), []);
  const empty = await (await send('/statistics', undefined, other)).json();
  assert.deepEqual(empty, { count: 0, dnf: 0, average: null, best: null, slowest: null, points: [] });
  const stats = await (await send('/statistics', undefined, owner)).json();
  assert.equal(stats.count, 1);
  assert.equal(stats.dnf, 1);
  assert.equal(stats.average, 12.05);
  assert.equal(stats.best, 12.05);
  assert.equal(stats.points.length, 1);
  assert.equal((await send('/auth/logout', {}, owner)).status, 204);
  assert.equal((await send('/auth/me', undefined, owner)).status, 401);
});
