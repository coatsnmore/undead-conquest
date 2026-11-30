import fs from 'node:fs';
import path from 'node:path';

const VALID_LEVELS = new Set(['patch', 'minor', 'major']);

function parseSemver(version) {
  const m = /^(\d+)\.(\d+)\.(\d+)$/.exec(String(version).trim());
  if (!m) throw new Error(`Invalid semantic version: "${version}"`);
  return { major: Number(m[1]), minor: Number(m[2]), patch: Number(m[3]) };
}

function nextSemver(current, level) {
  const { major, minor, patch } = parseSemver(current);
  if (level === 'major') return `${major + 1}.0.0`;
  if (level === 'minor') return `${major}.${minor + 1}.0`;
  return `${major}.${minor}.${patch + 1}`;
}

const args = process.argv.slice(2);
const level = (args.find((a) => !a.startsWith('--')) ?? '').toLowerCase();
const confirmedMajor = args.includes('--confirm-major');

if (!VALID_LEVELS.has(level)) {
  console.error('Usage: node scripts/bump-version.mjs <patch|minor|major> [--confirm-major]');
  process.exit(1);
}

if (level === 'major' && !confirmedMajor) {
  console.error(
    'ERROR: MAJOR version increments (game engine or core mechanic overhauls) require explicit developer consent.\n' +
      'Ask the developer first (or defer to ## Blocked in ideas.md), then re-run with --confirm-major.'
  );
  process.exit(2);
}

const rootDir = process.cwd();
const pkgPath = path.join(rootDir, 'package.json');
const versionTsPath = path.join(rootDir, 'src', 'version.ts');

const pkgRaw = fs.readFileSync(pkgPath, 'utf8');
const pkg = JSON.parse(pkgRaw);
const prevVersion = pkg.version;
const nextVersion = nextSemver(prevVersion, level);

const updatedPkg = pkgRaw.replace(
  /("version"\s*:\s*")(\d+\.\d+\.\d+)(")/,
  `$1${nextVersion}$3`
);
if (updatedPkg === pkgRaw) {
  console.error('Failed to update "version" field in package.json');
  process.exit(1);
}

const versionTsRaw = fs.readFileSync(versionTsPath, 'utf8');
const updatedVersionTs = versionTsRaw.replace(
  /(export const APP_VERSION = ')(\d+\.\d+\.\d+)(';)/,
  `$1${nextVersion}$3`
);
if (updatedVersionTs === versionTsRaw) {
  console.error('Failed to update APP_VERSION in src/version.ts');
  process.exit(1);
}

fs.writeFileSync(pkgPath, updatedPkg, 'utf8');
fs.writeFileSync(versionTsPath, updatedVersionTs, 'utf8');
console.log(`✓ Version bumped: ${prevVersion} -> ${nextVersion} (${level})`);
