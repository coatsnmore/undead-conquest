import { appendFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

/**
 * Dev-server telemetry sink: appends structured JSONL gameplay events from
 * `POST /__telemetry` straight into `.telemetry/events.jsonl` so coding agents
 * can inspect live playtest signals directly from disk.
 */
function telemetrySinkPlugin(): Plugin {
  return {
    name: 'necro-telemetry-sink',
    configureServer(server) {
      server.middlewares.use('/__telemetry', (req, res, next) => {
        if (req.method !== 'POST') {
          next();
          return;
        }
        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
        });
        req.on('end', () => {
          try {
            const dir = resolve(process.cwd(), '.telemetry');
            mkdirSync(dir, { recursive: true });
            appendFileSync(resolve(dir, 'events.jsonl'), body, 'utf8');
            res.statusCode = 204;
            res.end();
          } catch {
            res.statusCode = 500;
            res.end();
          }
        });
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [telemetrySinkPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});
