import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { createServer } from 'node:net';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { MongoClient } from 'mongodb';

function executable() {
  if (process.env.MONGODB_LOCAL_BIN) return process.env.MONGODB_LOCAL_BIN;
  if (process.platform !== 'win32') return 'mongod';
  const root = join(process.env.ProgramFiles || 'C:/Program Files', 'MongoDB', 'Server');
  if (existsSync(root)) {
    const versions = readdirSync(root).sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
    for (const version of versions) {
      const bin = join(root, version, 'bin', 'mongod.exe');
      if (existsSync(bin)) return bin;
    }
  }
  return 'mongod.exe';
}

async function freePort() {
  const listener = createServer().listen(0, '127.0.0.1');
  await once(listener, 'listening');
  const port = listener.address().port;
  await new Promise(resolve => listener.close(resolve));
  return port;
}

export async function startLocalMongo(dataDir) {
  mkdirSync(dataDir, { recursive: true });
  const port = await freePort();
  const uri = 'mongodb://127.0.0.1:' + port;
  const log = join(dataDir, 'mongodb.log');
  const child = spawn(executable(), [
    '--bind_ip', '127.0.0.1', '--port', String(port), '--dbpath', dataDir,
    '--logpath', log, '--logappend',
  ], { windowsHide: true, stdio: 'ignore' });

  let startupError;
  child.on('error', error => { startupError = error; });

  async function stop() {
    if (!child.pid || child.exitCode !== null || child.signalCode !== null) return;
    const exited = once(child, 'exit');
    child.kill();
    await exited;
  }

  try {
    for (let attempt = 0; attempt < 30; attempt++) {
      if (startupError) throw startupError;
      if (child.exitCode !== null) break;

      const connection = new MongoClient(uri, { serverSelectionTimeoutMS: 400 });
      try {
        await connection.db('admin').command({ ping: 1 });
        return { uri, stop };
      } catch {
        await delay(125);
      } finally {
        await connection.close();
      }
    }
    throw new Error('MongoDB did not start. Check ' + log + '.');
  } catch (error) {
    await stop();
    if (error.code === 'ENOENT') {
      throw new Error('MongoDB executable not found. Install MongoDB or set MONGODB_LOCAL_BIN.');
    }
    throw error;
  }
}
