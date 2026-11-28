import type { Difficulty } from '../types';

export interface WaveCounts {
  militia: number;
  knights: number;
  clerics: number;
  mages: number;
  archers: number;
  crossbowmen: number;
  giants: number;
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
  return {
    militia: 10 + Math.min(12, waveNum * 2),
    knights: 2 + Math.min(5, Math.floor(waveNum / 2)),
    clerics: 1 + Math.min(3, Math.floor(waveNum / 2)),
    mages: 2 + Math.min(6, waveNum),
    archers: 2 + Math.min(4, Math.floor(waveNum / 2)),
    crossbowmen: waveNum >= 2 ? 1 + Math.min(3, Math.floor(waveNum / 2)) : 0,
    giants: waveNum >= 2 ? 1 + (waveNum >= 5 ? 1 : 0) : 0,
  };
}
