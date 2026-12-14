import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import compression from 'compression';
import express from 'express';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const isProduction =
  process.env.NODE_ENV === 'production' ||
  process.argv.includes('--production');
const port = Number.parseInt(process.env.PORT ?? '3000', 10);
const host = process.env.HOST ?? '127.0.0.1';

const app = express();

app.disable('x-powered-by');
app.use(compression());
app.use(express.json({ limit: '32kb' }));

app.use((request, response, next) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('X-Frame-Options', 'SAMEORIGIN');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.setHeader(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=()',
  );
  next();
});

app.get('/api/health', (request, response) => {
  response.json({
    ok: true,
    service: 'hancok',
    env: isProduction ? 'production' : 'development',
    uptime: Number(process.uptime().toFixed(3)),
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/subscribe', (request, response) => {
  const email =
    typeof request.body?.email === 'string' ? request.body.email.trim() : '';
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!isValid) {
    response.status(422).json({
      ok: false,
      error: 'A valid email address is required.',
    });
    return;
  }

  // Foundation stub. Replace with the real provider in the newsletter phase.
  response.status(202).json({
    ok: true,
    message: 'Subscription received.',
  });
});

app.use('/api', (request, response) => {
  response.status(404).json({ ok: false, error: 'API route not found.' });
});

function listen(server) {
  return new Promise((resolve, reject) => {
    const onError = (error) => {
      server.off('listening', onListening);
      reject(error);
    };

    const onListening = () => {
      server.off('error', onError);
      resolve();
    };

    server.once('error', onError);
    server.once('listening', onListening);
    server.listen(port, host);
  });
}

async function startDevelopment() {
  const { createServer: createViteServer } = await import('vite');
  const server = http.createServer(app);

  const vite = await createViteServer({
    server: {
      middlewareMode: true,
      hmr: { server },
    },
    appType: 'spa',
    clearScreen: false,
    logLevel: 'info',
  });

  app.use(vite.middlewares);

  app.use((error, request, response, next) => {
    if (response.headersSent) {
      next(error);
      return;
    }

    console.error('[hancok] Request failed:', error);
    response.status(500).json({ ok: false, error: 'Internal server error.' });
  });

  await listen(server);

  console.log(`\n  Hancok dev server\n  → http://${host}:${port}\n`);

  const shutdown = async (signal) => {
    console.log(`\n[hancok] ${signal} received, shutting down.`);
    await vite.close();
    server.close(() => process.exit(0));
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

async function startProduction() {
  const distDir = path.join(projectRoot, 'dist');
  const indexFile = path.join(distDir, 'index.html');

  if (!fs.existsSync(indexFile)) {
    throw new Error(
      'Production build not found. Run "npm run build" before "npm start".',
    );
  }

  app.use(
    '/assets',
    express.static(path.join(distDir, 'assets'), {
      immutable: true,
      maxAge: '1y',
      fallthrough: true,
    }),
  );

  app.use(
    express.static(distDir, {
      index: false,
      maxAge: 0,
      etag: true,
    }),
  );

  app.use((request, response, next) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      next();
      return;
    }

    response.setHeader('Cache-Control', 'no-cache');
    response.sendFile(indexFile);
  });

  app.use((request, response) => {
    response.status(404).send('Not found');
  });

  app.use((error, request, response, next) => {
    if (response.headersSent) {
      next(error);
      return;
    }

    console.error('[hancok] Request failed:', error);
    response.status(500).send('Internal server error.');
  });

  const server = http.createServer(app);
  await listen(server);

  console.log(`\n  Hancok production server\n  → http://${host}:${port}\n`);

  const shutdown = (signal) => {
    console.log(`\n[hancok] ${signal} received, shutting down.`);
    server.close(() => process.exit(0));
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

async function main() {
  if (isProduction) {
    await startProduction();
  } else {
    await startDevelopment();
  }
}

main().catch((error) => {
  if (error?.code === 'EADDRINUSE') {
    console.error(
      `[hancok] Port ${port} is already in use. Set PORT to a free port.`,
    );
  } else {
    console.error('[hancok] Failed to start:', error);
  }

  process.exitCode = 1;
});
