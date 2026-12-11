import { once } from 'node:events';
import { access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { loadEnvFile } from 'node:process';
import { fileURLToPath } from 'node:url';
import { applicationDefault, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { createApp } from './app.js';
import { connectDatabase } from './config/database.js';
import { startLocalMongo } from './config/local-mongo.js';

try {
  loadEnvFile('.env.server');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

const local = process.argv.includes('--local');
const serveFrontend = process.argv.includes('--serve-fe');
const port = Number(process.env.PORT || 3001);
const host = process.env.HOST || '127.0.0.1';
const name = process.env.MONGODB_DB_NAME || 'interview_intelligence';
const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
let mongo, connection, server;

async function shutdown() {
  if (server?.listening) await new Promise(resolveClose => server.close(resolveClose));
  await connection?.client.close();
  await mongo?.stop();
}

try {
  const configuredUri = process.env.MONGODB_URI?.trim();
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be between 1 and 65535.');
  if (!local && (!configuredUri || !projectId)) {
    throw new Error('Set MONGODB_URI and FIREBASE_PROJECT_ID before starting the production API.');
  }

  let frontendDir;
  if (serveFrontend) {
    frontendDir = fileURLToPath(new URL('../../FE/dist/', import.meta.url));
    await access(resolve(frontendDir, 'index.html')).catch(() => {
      throw new Error('Build the React frontend in FE before using --serve-fe.');
    });
  }
  if (!configuredUri) mongo = await startLocalMongo(resolve('.mongo-dev'));
  connection = await connectDatabase(configuredUri || mongo.uri, name);
  const auth = projectId && getAuth(initializeApp({ projectId, credential: applicationDefault() }));
  const verifyToken = auth ? token => auth.verifyIdToken(token) : undefined;
  const allowedOrigins = (process.env.CLIENT_ORIGINS || '').split(',').map(origin => origin.trim()).filter(Boolean);
  const app = createApp({ db: connection.db, verifyToken, allowedOrigins, frontendDir });

  server = app.listen(port, host);
  await once(server, 'listening');
  console.log('CE2 API listening on http://' + host + ':' + port);
  if (!auth) console.log('Public routes are available. Set FIREBASE_PROJECT_ID for authenticated routes.');
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, () => shutdown().catch(() => { process.exitCode = 1; }));
  }
} catch (error) {
  const startupMessage = connection || !error.name.startsWith('Mongo')
    ? error.message
    : 'MongoDB connection failed. Check your connection settings.';
  console.error(startupMessage);
  await shutdown();
  process.exitCode = 1;
}
