import { UNIT_STATS, type Difficulty } from '../types';
import { computeUnitScaling } from './hordeRules';
import { computeCampaignWaveCounts } from './waves';

export interface DifficultyScorecard {
  difficulty: Difficulty;
  townsPerRealm: number;
  totalBattles: number;
  realm1Threat: number;
  realm5Threat: number;
  realm10Threat: number;
  avgWaveTtkSec: number;
  estimatedRunMinutes: number;
}

/**
 * Pure, testable Difficulty Balance Function:
 * Computes effective Threat Index T(realm, tier, difficulty, royalGold) from
 * wave unit Effective HP (accounting for armor mitigation) and raw wave DPS.
 */
export function computeWaveThreatMetrics(params: {
  difficulty: Difficulty;
  realmLevel: number;
  nodeTier: number;
  waveIndex: number;
  royalGold: number;
}): { effectiveHp: number; rawDps: number; threatIndex: number } {
  const { hpMult, dmgMult } = computeUnitScaling({
    faction: 'enemy',
    difficulty: params.difficulty,
    realmLevel: params.realmLevel,
    nodeTier: params.nodeTier,
    royalGold: params.royalGold,
    isCampaign: true,
  });

  const counts = computeCampaignWaveCounts(
    params.nodeTier,
    params.waveIndex,
    params.realmLevel,
    params.royalGold,
    params.difficulty
  );

  const pairs: Array<[keyof typeof UNIT_STATS, number]> = [
    ['militia', counts.militia],
    ['knight', counts.knights],
    ['cleric', counts.clerics],
    ['mage', counts.mages],
    ['archer', counts.archers],
    ['crossbowman', counts.crossbowmen],
    ['giant', counts.giants],
  ];

  let effectiveHp = 0;
  let rawDps = 0;
  for (const [kind, qty] of pairs) {
    if (qty <= 0) continue;
    const s = UNIT_STATS[kind];
    const unitHp = s.maxHp * hpMult;
    const armorFactor = 1 + s.armor * 0.04;
    effectiveHp += unitHp * armorFactor * qty;
    rawDps += ((s.damage * dmgMult) / s.attackCooldown) * qty;
  }

  // Composite Threat Index (geometric mean of Effective HP and DPS, normalized)
  const threatIndex = Math.round(Math.sqrt(effectiveHp * Math.max(1, rawDps)));
  return {
    effectiveHp: Math.round(effectiveHp),
    rawDps: +rawDps.toFixed(1),
    threatIndex,
  };
}

/**
 * Computes full-run difficulty & pacing scorecard (target sweet spot: Easy ~18-24m, Normal ~32-40m, Hard ~48-60m).
 */
export function computeDifficultyScorecard(difficulty: Difficulty): DifficultyScorecard {
  const townsPerRealm = difficulty === 'easy' ? 3 : difficulty === 'hard' ? 7 : 5;
  const totalBattles = townsPerRealm * 10;
  const midTier = Math.floor(townsPerRealm / 2);

  const r1 = computeWaveThreatMetrics({ difficulty, realmLevel: 1, nodeTier: 0, waveIndex: 2, royalGold: 15 });
  const r5 = computeWaveThreatMetrics({ difficulty, realmLevel: 5, nodeTier: midTier, waveIndex: 2, royalGold: 30 });
  const r10 = computeWaveThreatMetrics({ difficulty, realmLevel: 10, nodeTier: townsPerRealm - 1, waveIndex: 3, royalGold: 45 });

  // Expected mid-run player AoE + skeleton swarm + lieutenant effective DPS
  // (Hard earns +40% more town upgrades per realm across 7 tiers, keeping wave clear snappy!)
  const midPlayerDps = difficulty === 'easy' ? 640 : difficulty === 'hard' ? 760 : 620;
  const avgWaveTtkSec = +(r5.effectiveHp / midPlayerDps).toFixed(1);

  // Average seconds per battle (overlapping waves + boss climax + map/reward selection)
  const wavesPerBattle = difficulty === 'easy' ? 2.2 : difficulty === 'hard' ? 3.5 : 3.0;
  const avgBattleSec = wavesPerBattle * Math.min(13.5, Math.max(7, avgWaveTtkSec * 0.48)) + 10;
  const estimatedRunMinutes = +((totalBattles * avgBattleSec) / 60).toFixed(1);

  return {
    difficulty,
    townsPerRealm,
    totalBattles,
    realm1Threat: r1.threatIndex,
    realm5Threat: r5.threatIndex,
    realm10Threat: r10.threatIndex,
    avgWaveTtkSec,
    estimatedRunMinutes,
  };
}
