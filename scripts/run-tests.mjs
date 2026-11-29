import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { build } from 'esbuild';

const root = process.cwd();
const testsDir = resolve(root, 'tests');
const outDir = resolve(root, '.tmp-tests');

const entryPoints = readdirSync(testsDir)
  .filter((f) => f.endsWith('.test.ts'))
  .sort()
  .map((f) => resolve(testsDir, f));

if (entryPoints.length === 0) {
  console.error('No tests/*.test.ts files found.');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

try {
  await build({
    entryPoints,
    bundle: true,
    platform: 'node',
    format: 'esm',
    external: ['three'],
    outdir: outDir,
    outExtension: { '.js': '.mjs' },
  });

  const builtFiles = entryPoints.map((ep) =>
    resolve(outDir, `${basename(ep, '.ts')}.mjs`)
  );

  execFileSync(process.execPath, ['--test', ...builtFiles], { stdio: 'inherit' });
} finally {
  rmSync(outDir, { recursive: true, force: true });
}
