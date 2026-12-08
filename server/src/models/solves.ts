import { db } from '../db.ts';

export interface SolveInput {
  id: string;
  category: string;
  centiseconds: number | null;
  scramble: string;
}

export async function save(userId: number, solve: SolveInput) {
  const data = { userId, ...solve };
  const inserted = await db.solve.createMany({ data, skipDuplicates: true });
  if (inserted.count) return 201;
  const matching = await db.solve.findFirst({ where: data, select: { id: true } });
  return matching ? 200 : 409;
}

export async function history(userId: number, category: string) {
  const rows = await db.solve.findMany({
    where: { userId, category },
    select: { id: true, centiseconds: true, scramble: true, recordedAt: true },
    orderBy: [{ recordedAt: 'desc' }, { id: 'desc' }],
  });
  return rows.map(({ recordedAt, ...solve }) => ({ ...solve, date: recordedAt }));
}

export async function statistics(userId: number, category: string) {
  const where = { userId, category };
  const [summary, times] = await db.$transaction([
    db.solve.aggregate({
      where, _count: { _all: true, centiseconds: true },
      _min: { centiseconds: true }, _max: { centiseconds: true }, _avg: { centiseconds: true },
    }),
    db.solve.findMany({
      where: { ...where, centiseconds: { not: null } },
      select: { recordedAt: true, centiseconds: true },
      orderBy: [{ recordedAt: 'asc' }, { id: 'asc' }],
    }),
  ], { isolationLevel: 'RepeatableRead' });
  const seconds = (value: number | null) => value === null ? null : value / 100;
  return {
    count: summary._count.centiseconds,
    dnf: summary._count._all - summary._count.centiseconds,
    best: seconds(summary._min.centiseconds),
    slowest: seconds(summary._max.centiseconds),
    average: seconds(summary._avg.centiseconds),
    points: times.map(row => ({ date: row.recordedAt, seconds: seconds(row.centiseconds) })),
  };
}
