import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Reads stdin (required by Antigravity hook contract) and summarizes ideas.md queue at SessionStart.
let raw = '';
for await (const chunk of process.stdin) raw += chunk;

let repoRoot = resolve(process.cwd(), '..');
try {
  const payload = JSON.parse(raw || '{}');
  if (Array.isArray(payload.workspacePaths) && payload.workspacePaths[0]) {
    repoRoot = payload.workspacePaths[0];
  }
} catch {
  // fall back to parent of .agents/
}

const ideasPath = resolve(repoRoot, 'ideas.md');
let message = 'Software Factory active: run `npm run verify` before finishing edits.';

if (existsSync(ideasPath)) {
  const text = readFileSync(ideasPath, 'utf8');
  const countSection = (header) => {
    const idx = text.indexOf(header);
    if (idx === -1) return 0;
    const after = text.slice(idx + header.length);
    const nextHeader = after.search(/\r?\n## /);
    const body = nextHeader === -1 ? after : after.slice(0, nextHeader);
    return body
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.startsWith('- ') && l.length > 2 && !l.includes('(none currently blocked)'))
      .length;
  };
  const openIdeas = countSection('## Ideas');
  const blocked = countSection('## Blocked');
  message = `Software Factory status: ${openIdeas} item(s) in ideas.md ## Ideas, ${blocked} in ## Blocked. Verification gate: \`npm run verify\`.`;
}

process.stdout.write(
  JSON.stringify({
    injectSteps: [
      {
        systemMessage: {
          systemMessage: message,
        },
      },
    ],
  })
);
