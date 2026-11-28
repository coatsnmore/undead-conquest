import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { preview } from 'vite';

const root = process.cwd();
const distHtml = resolve(root, 'dist', 'index.html');

if (!existsSync(distHtml)) {
  console.error('SMOKE FAIL: dist/index.html missing — run `npm run build` first.');
  process.exit(1);
}

// 1) Static production bundle integrity checks (fast, zero browser overhead)
const html = readFileSync(distHtml, 'utf8');
if (!html.includes('Undead Conquest') || !html.includes('id="game-canvas"')) {
  console.error('SMOKE FAIL: dist/index.html is missing expected title or #game-canvas mount.');
  process.exit(1);
}
const assetMatches = [...html.matchAll(/(?:src|href)="(\.?\/assets\/[^"]+)"/g)].map((m) =>
  m[1].replace(/^\./, '')
);
if (assetMatches.length < 2) {
  console.error('SMOKE FAIL: expected bundled JS and CSS assets in dist/index.html.');
  process.exit(1);
}
for (const asset of assetMatches) {
  const full = resolve(root, 'dist', asset.replace(/^\//, ''));
  if (!existsSync(full)) {
    console.error(`SMOKE FAIL: referenced asset missing on disk: ${asset}`);
    process.exit(1);
  }
}
console.log(`✓ Static bundle verified (${assetMatches.length} assets present in dist/)`);

// 2) Fast live Vite preview HTTP probe on ephemeral port (<0.5s, no headless browser!)
const server = await preview({
  root,
  logLevel: 'silent',
  preview: {
    host: '127.0.0.1',
    port: 0,
    strictPort: false,
    open: false,
  },
});

try {
  const addr = server.httpServer.address();
  if (!addr || typeof addr === 'string') {
    throw new Error('Preview server failed to bind an ephemeral port.');
  }
  const url = `http://127.0.0.1:${addr.port}/`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Preview root returned HTTP ${res.status}`);
  const body = await res.text();
  if (!body.includes('Undead Conquest')) {
    throw new Error('Preview server HTML did not contain "Undead Conquest"');
  }
  for (const asset of assetMatches) {
    const aRes = await fetch(`http://127.0.0.1:${addr.port}${asset}`);
    if (!aRes.ok) throw new Error(`Asset ${asset} returned HTTP ${aRes.status}`);
  }
  console.log(`✓ Live preview HTTP check passed at ${url} (HTML + ${assetMatches.length} assets = 200 OK)`);
} finally {
  server.httpServer.closeAllConnections?.();
  server.httpServer.close();
}
