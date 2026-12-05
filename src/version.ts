/**
 * Canonical application version displayed on the Main Menu, Settings Menu, Pause Menu, and Game Over Menu.
 * Kept strictly in sync with `package.json` ("version") via `scripts/bump-version.mjs` and guarded by `tests/seams.test.ts`.
 */
export const APP_VERSION = '0.20.0';
export const APP_VERSION_LABEL = `v${APP_VERSION}`;

export type SemverBumpLevel = 'patch' | 'minor' | 'major';

export interface ParsedSemver {
  major: number;
  minor: number;
  patch: number;
}

export function parseSemver(version: string): ParsedSemver {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version.trim());
  if (!match) {
    throw new Error(`Invalid semantic version: "${version}"`);
  }
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
  };
}

export function computeNextVersion(current: string, level: SemverBumpLevel): string {
  const { major, minor, patch } = parseSemver(current);
  if (level === 'major') return `${major + 1}.0.0`;
  if (level === 'minor') return `${major}.${minor + 1}.0`;
  return `${major}.${minor}.${patch + 1}`;
}
