import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { performance } from 'node:perf_hooks';

const root = process.cwd();

const tasks = [
  {
    name: 'tsc',
    args: [resolve(root, 'node_modules/typescript/bin/tsc'), '--noEmit'],
  },
  {
    name: 'tests',
    args: [resolve(root, 'scripts/run-tests.mjs')],
  },
  {
    name: 'vite build',
    args: [resolve(root, 'node_modules/vite/bin/vite.js'), 'build'],
  },
];

function runTask(task) {
  return new Promise((resolveTask) => {
    const start = performance.now();
    const child = spawn(process.execPath, task.args, {
      cwd: root,
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    });

    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (chunk) => {
      stdout += chunk.toString();
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
    });

    child.on('error', (err) => {
      const elapsedMs = performance.now() - start;
      resolveTask({
        name: task.name,
        code: 1,
        elapsedMs,
        stdout,
        stderr: `${stderr}\n${err.message}`.trim(),
      });
    });

    child.on('close', (code) => {
      const elapsedMs = performance.now() - start;
      resolveTask({
        name: task.name,
        code: code ?? 1,
        elapsedMs,
        stdout,
        stderr,
      });
    });
  });
}

function fmtSec(ms) {
  return `${(ms / 1000).toFixed(2)}s`;
}

const totalStart = performance.now();
const results = await Promise.all(tasks.map(runTask));
const totalElapsedMs = performance.now() - totalStart;

let failed = false;

for (const res of results) {
  const ok = res.code === 0;
  if (!ok) failed = true;
  const mark = ok ? '✓' : '✗';
  console.log(`${mark} ${res.name} (${fmtSec(res.elapsedMs)})`);
}

console.log(`Total: ${fmtSec(totalElapsedMs)}`);

if (failed) {
  for (const res of results) {
    if (res.code === 0) continue;
    console.error(`\n--- ${res.name} failed (exit code ${res.code}) ---`);
    if (res.stdout.trim()) {
      console.error(res.stdout.trimEnd());
    }
    if (res.stderr.trim()) {
      console.error(res.stderr.trimEnd());
    }
  }
  process.exit(1);
}
