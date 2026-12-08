import express from 'express';
import rateLimit from 'express-rate-limit';
import * as auth from './controllers/auth.ts';
import * as solves from './controllers/solves.ts';

export const api = express.Router();
api.use((_req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
api.use((req, res, next) => {
  if (req.method === 'POST' && !req.is('application/json')) {
    res.status(415).json({ error: 'Expected a JSON request.' });
    return;
  }
  next();
}, express.json({ limit: '8kb' }));

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 50, standardHeaders: 'draft-7',
  legacyHeaders: false, message: { error: 'Too many attempts. Try again later.' } });
api.post('/auth/signup', authLimiter, auth.signup);
api.post('/auth/login', authLimiter, auth.login);
api.post('/auth/logout', auth.logout);
api.use(auth.requireSession);
api.get('/auth/me', (_req, res) => { res.json(res.locals.user); });
api.get('/solves', solves.history);
api.post('/solves', solves.create);
api.get('/statistics', solves.statistics);
api.use((_req, res) => { res.status(404).json({ error: 'Unknown API endpoint.' }); });
