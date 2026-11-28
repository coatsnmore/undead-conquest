import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { build } from 'esbuild';

const root = process.cwd();
const outDir = resolve(root, '.tmp-tests');
const outFile = resolve(outDir, 'invariants.mjs');

mkdirSync(outDir, { recursive: true });

try {
  await build({
    entryPoints: [resolve(root, 'tests/invariants.test.ts')],
    bundle: true,
    platform: 'node',
    format: 'esm',
    external: ['three'],
    outfile: outFile,
  });

  execFileSync(process.execPath, ['--test', outFile], { stdio: 'inherit' });
} finally {
  rmSync(outDir, { recursive: true, force: true });
}
