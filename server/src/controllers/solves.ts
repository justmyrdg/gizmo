import type { RequestHandler } from 'express';
import { z } from 'zod';
import * as solves from '../models/solves.ts';

const category = z.enum(['2x2', '3x3', '4x4']);
const input = z.object({ id: z.uuid(), category, scramble: z.string().trim().min(1).max(2048),
  centiseconds: z.number().int().min(0).max(2147483647).nullable() }).strict();

export const create: RequestHandler = async (req, res) => {
  const status = await solves.save(res.locals.user.id, input.parse(req.body));
  if (status === 409) res.status(status).json({ error: 'Solve identifier already used.' });
  else res.status(status).json({ id: req.body.id });
};
export const history: RequestHandler = async (req, res) => {
  res.json(await solves.history(res.locals.user.id, category.parse(req.query['category'] ?? '3x3')));
};
export const statistics: RequestHandler = async (req, res) => {
  res.json(await solves.statistics(res.locals.user.id, category.parse(req.query['category'] ?? '3x3')));
};
