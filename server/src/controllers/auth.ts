import type { RequestHandler, CookieOptions } from 'express';
import { z } from 'zod';
import * as accounts from '../models/accounts.ts';

const cookie = 'gizmotwist_session';
const options: CookieOptions = { httpOnly: true, sameSite: 'lax', path: '/',
  secure: process.env.NODE_ENV === 'production' };
const credentials = z.object({
  email: z.string().trim().max(254).email().toLowerCase(),
  password: z.string().min(1).max(128),
});
const registration = credentials.extend({ password: z.string().min(8).max(128), participated: z.boolean() });

export const signup: RequestHandler = async (req, res) => {
  const { email, password, participated } = registration.parse(req.body);
  if (!await accounts.register(email, password, participated)) {
    res.status(409).json({ error: 'Email address already used.' });
    return;
  }
  res.status(201).json({ registered: true });
};

export const login: RequestHandler = async (req, res) => {
  const { email, password } = credentials.parse(req.body);
  const token = await accounts.authenticate(email, password);
  if (!token) {
    res.status(401).json({ error: 'Incorrect email address or password.' });
    return;
  }
  res.cookie(cookie, token, { ...options, maxAge: accounts.sessionLifetime }).sendStatus(204);
};

export const requireSession: RequestHandler = async (req, res, next) => {
  const token = req.cookies[cookie];
  const user = typeof token === 'string' && /^[0-9a-f]{64}$/.test(token) && await accounts.sessionUser(token);
  if (!user) {
    res.status(401).json({ error: 'Please sign in.' });
    return;
  }
  res.locals.user = user;
  next();
};

export const logout: RequestHandler = async (req, res) => {
  if (typeof req.cookies[cookie] === 'string') await accounts.revoke(req.cookies[cookie]);
  res.clearCookie(cookie, options).sendStatus(204);
};
