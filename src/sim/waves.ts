import type { Difficulty, TownTheme } from '../types';

export interface WaveCounts {
  militia: number;
  knights: number;
  clerics: number;
  mages: number;
  archers: number;
  crossbowmen: number;
  giants: number;
}

export interface ThemedWaveExtras {
  bats: number;
  flyingDemons: number;
  imps: number;
  wolves: number;
  chickens: number;
  rivalAcolytes: number;
}

/**
 * Computes defender wave composition for a campaign town wave, including
 * Difficulty (Easy / Normal / Hard), Realm scaling, late-tier Mage surges,
 * Giants, and Royal Gold Pool punishments.
 */
export function computeCampaignWaveCounts(
  tier: number,
  waveIndex: number,
  realmLevel: number,
  royalGold: number,
  difficulty: Difficulty = 'standard'
): WaveCounts {
  const realmLvl = Math.max(1, realmLevel);
  const realmBonus = Math.floor((realmLvl - 1) / 3);
  const isEasy = difficulty === 'easy';
  const isHard = difficulty === 'hard';

  const baseMilitia = 8 + tier * 2 + waveIndex * 2 + Math.min(6, realmBonus * 2);
  const militia = Math.max(5, Math.round(baseMilitia * (isEasy ? 0.78 : isHard ? 1.22 : 1.0)));

  const knights = Math.max(
    0,
    (tier >= 1 || waveIndex >= 2 ? 1 + tier + Math.floor(waveIndex / 2) : 0) +
      Math.min(4, realmBonus) +
      (isHard ? 1 : isEasy ? -1 : 0)
  );
  const clerics = Math.max(
    0,
    (tier >= 1 ? 1 + Math.floor((tier + waveIndex) / 2) : waveIndex >= 2 ? 1 : 0) +
      Math.min(2, Math.floor(realmBonus / 2)) +
      (isHard ? 1 : 0) -
      (isEasy && waveIndex === 1 ? 1 : 0)
  );
  const lateTierMageSurge = tier >= 2 ? (tier - 1) * 2 : 0;
  const mages = Math.max(
    1,
    1 +
      Math.floor((tier + waveIndex) / 2) +
      lateTierMageSurge +
      Math.min(4, Math.floor(realmLvl / 2)) +
      (royalGold >= 75 ? 1 : 0) +
      (isHard ? 1 : 0) -
      (isEasy ? 1 : 0)
  );
  const archers = Math.max(
    1,
    1 + tier + Math.floor(waveIndex / 2) + (isHard ? 1 : 0) - (isEasy ? 1 : 0)
  );
  const crossbowmen = Math.max(
    0,
    (tier >= 2 || realmLvl >= 2 ? 1 + Math.floor((tier + waveIndex) / 2) : 0) +
      (royalGold >= 50 ? 2 : 0) +
      (isHard && tier >= 1 ? 1 : 0) -
      (isEasy ? 1 : 0)
  );
  const giants = Math.max(
    0,
    (tier >= 2 || (tier >= 1 && realmLvl >= 2) ? 1 + (tier >= 4 && waveIndex >= 2 ? 1 : 0) : 0) +
      (royalGold >= 75 ? 1 : 0) +
      (isHard && tier >= 2 ? 1 : 0) -
      (isEasy && realmLvl <= 2 ? 1 : 0)
  );

  return { militia, knights, clerics, mages, archers, crossbowmen, giants };
}

export function computeSkirmishWaveCounts(waveNum: number): WaveCounts {
  const w = Math.max(1, waveNum);
  return {
    militia: Math.min(38, 10 + w * 2 + Math.floor(Math.max(0, w - 4) * 0.75)),
    knights: Math.min(16, 2 + Math.floor(w * 0.75)),
    clerics: Math.min(8, 1 + Math.floor(w * 0.45)),
    mages: Math.min(16, 2 + Math.floor(w * 0.9)),
    archers: Math.min(12, 2 + Math.floor(w * 0.6)),
    crossbowmen: w >= 2 ? Math.min(10, 1 + Math.floor(w * 0.55)) : 0,
    giants: w >= 2 ? Math.min(8, 1 + Math.floor((w - 1) / 2)) : 0,
  };
}

/**
 * Computes theme-specific ambient/flying/pack creatures for campaign town waves:
 * - Arcane Temples: Bats (flying, off-screen toward player)
 * - Mountains: Flying Demons (flying, off-screen toward player)
 * - Forests: Imps & Wolves
 * - Neutral Villages (towns): Chickens!
 * - Late tiers / higher realms: occasional Rival Necromancer acolyte enemy with their own mini-horde!
 */
export function computeThemedWaveExtras(params: {
  theme: TownTheme;
  tier: number;
  waveIndex: number;
  realmLevel: number;
  difficulty: Difficulty;
  isRivalEvent?: boolean;
}): ThemedWaveExtras {
  const { theme, tier, waveIndex, realmLevel, difficulty, isRivalEvent } = params;
  const isEasy = difficulty === 'easy';
  const isHard = difficulty === 'hard';
  const diffDelta = isHard ? 1 : isEasy ? -1 : 0;

  const bats =
    theme === 'temple'
      ? Math.max(2, 3 + Math.floor((tier + waveIndex) / 2) + Math.min(3, Math.floor(realmLevel / 3)) + diffDelta)
      : 0;

  const flyingDemons =
    theme === 'mountain'
      ? Math.max(1, 1 + Math.floor((tier + waveIndex) / 2) + Math.min(2, Math.floor(realmLevel / 3)) + (isHard ? 1 : 0))
      : 0;

  const imps =
    theme === 'forest'
      ? Math.max(1, 2 + Math.floor(waveIndex / 2) + Math.min(2, Math.floor(tier / 2)) + diffDelta)
      : 0;

  const wolves =
    theme === 'forest'
      ? Math.max(2, 2 + Math.floor((tier + waveIndex) / 2) + (isHard ? 1 : 0))
      : 0;

  // Village chickens scurry out during neutral town battles (and occasionally in early non-wild towns)
  const chickens =
    theme === 'neutral'
      ? waveIndex === 1
        ? 5
        : 3
      : 0;

  // Rival Necromancer also appears as an elite enemy in higher tiers/realms (wave 2+),
  // separate from the full Rival Necromancer Special Boss Event!
  const rivalAcolytes =
    !isRivalEvent &&
    waveIndex === 2 &&
    (tier >= 2 || realmLevel >= 2) &&
    (theme === 'neutral' || theme === 'temple' || theme === 'mountain' || isHard)
      ? 1
      : 0;

  return { bats, flyingDemons, imps, wolves, chickens, rivalAcolytes };
}
