// Antigravity PreToolUse safety hook for run_command.
// Flags destructive shell/git operations with force_ask so the developer explicitly approves them.
let raw = '';
for await (const chunk of process.stdin) raw += chunk;

let cmd = '';
try {
  const payload = JSON.parse(raw || '{}');
  cmd = String(payload?.toolCall?.args?.CommandLine ?? '');
} catch {
  cmd = '';
}

const destructivePatterns = [
  /\bgit\s+reset\s+--hard\b/i,
  /\bgit\s+push\s+.*--force\b/i,
  /\bgit\s+clean\s+-f/i,
  /\brm\s+-rf\b/i,
  /Remove-Item\b.*-Recurse.*-Force/i,
];

const matched = destructivePatterns.find((rx) => rx.test(cmd));
if (matched) {
  process.stdout.write(
    JSON.stringify({
      decision: 'force_ask',
      reason: `Destructive command detected (${matched.source}). Requires explicit developer confirmation.`,
    })
  );
} else {
  process.stdout.write(JSON.stringify({ decision: 'allow' }));
}
