import express from 'express';
import { extname, join } from 'node:path';
import { handleError } from './middleware/errors.js';
import { createApiRouter } from './routes/api.routes.js';

export function createApp({ db, verifyToken, allowedOrigins = [], frontendDir }) {
  const app = express();
  app.disable('x-powered-by');
  app.use('/api', (req, res, next) => {
    const origin = req.get('origin');
    const allowed = origin && allowedOrigins.includes(origin);
    res.vary('Origin');
    res.set('Cache-Control', 'no-store');
    if (allowed) {
      res.set('Access-Control-Allow-Origin', origin);
      res.set('Access-Control-Allow-Headers', 'Authorization, Content-Type');
      res.set('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
    }
    if (req.method === 'OPTIONS') return res.sendStatus(allowed ? 204 : 403);
    next();
  });
  app.use('/api', express.json({ limit: '96kb' }), createApiRouter(db, verifyToken));
  if (frontendDir) {
    app.use(express.static(frontendDir));
    app.get('/{*frontendPath}', (req, res, next) => {
      if (extname(req.path) || !req.accepts('html')) return next();
      res.sendFile(join(frontendDir, 'index.html'));
    });
  }
  app.use(handleError);
  return app;
}
