import express from 'express';
import type { ErrorRequestHandler } from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { fileURLToPath } from 'node:url';
import { ZodError } from 'zod';
import { api } from './routes.ts';

export const app = express();
app.disable('x-powered-by');
const production = process.env.NODE_ENV === 'production';
app.use(helmet({
  strictTransportSecurity: production,
  contentSecurityPolicy: { directives: {
    styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
    fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
    upgradeInsecureRequests: production ? [] : null,
  } },
}));
app.use('/api', cookieParser(), api);
const webDir = fileURLToPath(new URL('../../www/', import.meta.url));
app.use(express.static(webDir));
app.get('/{*path}', (req, res, next) => {
  if (req.accepts('html') && !req.path.split('/').pop()?.includes('.')) {
    res.sendFile('index.html', { root: webDir });
  } else next();
});
const errors: ErrorRequestHandler = (err, _req, res, next) => {
  if (res.headersSent) return next(err);
  if (err instanceof ZodError) {
    res.status(400).json({ error: 'Invalid ' + err.issues[0].path.join('.') + '.' });
    return;
  }
  if (err.status === 400 || err.status === 413) {
    res.status(err.status).json({ error: 'Invalid request body.' });
    return;
  }
  console.error('Request failed', err.code ?? err.name);
  res.status(500).json({ error: 'The server could not complete the request.' });
};
app.use(errors);
