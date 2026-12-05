import { resolvePlayerCharacterName } from '../core/progression';
import type { Difficulty, Faction, KingElement, SkeletonKind, UnitKind, ZombieKingAllyKind } from '../types';

export interface SkeletonBreakdown {
  basic: number;
  archer: number;
  healer: number;
  brute: number;
}

export type RoyalGoldAlert = 'none' | 'mobilized' | 'bounty' | 'retinue';

export interface BossDialogueInfo {
  role: string;
  quote: string;
  colorHex: number;
  colorCss: string;
}

/**
 * Enforces a Wide-Pyramid Horde Power & Distribution Hierarchy (left -> right):
 * basic skeleton (66%) >> skeleton_archer (18%) > skeleton_healer (10%) > skeleton_brute (6%)
 * (optional commandRank from Talent Tree nudges elite shares up slightly while preserving the wide pyramid).
 */
export function pickNextSkeletonKind(b: SkeletonBreakdown, commandRank = 0): SkeletonKind {
  const total = b.basic + b.archer + b.healer + b.brute;
  if (b.basic < 3) return 'skeleton';

  const eliteBoost = Math.min(3, Math.max(0, commandRank)) * 0.02;
  const shareBasic = 0.66 - eliteBoost * 2;
  const shareArcher = 0.18 + eliteBoost * 0.7;
  const shareHealer = 0.1 + eliteBoost * 0.65;
  const shareBrute = 0.06 + eliteBoost * 0.65;

  const nextTotal = total + 1;
  const candidates: Array<{ kind: SkeletonKind; deficit: number; allowed: boolean }> = [
    { kind: 'skeleton', deficit: nextTotal * shareBasic - b.basic, allowed: true },
    { kind: 'skeleton_archer', deficit: nextTotal * shareArcher - b.archer, allowed: b.archer < b.basic },
    { kind: 'skeleton_healer', deficit: nextTotal * shareHealer - b.healer, allowed: b.healer < b.archer },
    { kind: 'skeleton_brute', deficit: nextTotal * shareBrute - b.brute, allowed: b.brute < b.healer },
  ];

  let best: SkeletonKind = 'skeleton';
  let bestDeficit = -Infinity;
  for (const c of candidates) {
    if (c.allowed && c.deficit > bestDeficit) {
      bestDeficit = c.deficit;
      best = c.kind;
    }
  }
  return best;
}

/**
 * Combat target validity including:
 * - 3-way Wild Dire Bear Lone-Bear Rule (lone Bear fights both player & enemy)
 * - 3-way Rogue Dragon Intrusion Rule (Rogue Dragon fights both player & enemy, and both fight it!)
 * - Arcane Archmage "Uprising" Betrayal Rule (corrupted skeletons & non-dragon lieutenants attack loyal player forces)
 */
export function isValidCombatTarget(
  attacker: {
    id: number;
    kind: UnitKind;
    faction: Faction;
    betrayedTimer?: number;
    isRogueDragon?: boolean;
  },
  candidate: {
    id: number;
    dead: boolean;
    faction: Faction;
    betrayedTimer?: number;
  },
  livingBears: number
): boolean {
  if (candidate.dead || candidate.id === attacker.id) return false;

  // Arcane Uprising: corrupted player skeletons & lieutenants temporarily turn against loyal player forces!
  if ((attacker.betrayedTimer ?? 0) > 0) {
    return candidate.faction === 'player' && (candidate.betrayedTimer ?? 0) <= 0;
  }

  // 3-way Rogue Dragon Intrusion: interrupts the siege and attacks BOTH player and town defenders!
  if (
    attacker.isRogueDragon ||
    (attacker.faction === 'wild' &&
      (attacker.kind === 'dragon_fire' ||
        attacker.kind === 'dragon_ice' ||
        attacker.kind === 'dragon_lightning'))
  ) {
    return candidate.faction === 'player' || candidate.faction === 'enemy';
  }

  if (attacker.kind === 'bear') {
    return livingBears <= 1
      ? candidate.faction === 'player' || candidate.faction === 'enemy'
      : candidate.faction === 'player';
  }
  if (attacker.faction === 'player') return candidate.faction !== 'player';
  return candidate.faction !== 'enemy';
}

export function getRoyalGoldAlert(royalGold: number): RoyalGoldAlert {
  if (royalGold >= 100) return 'retinue';
  if (royalGold >= 75) return 'bounty';
  if (royalGold >= 50) return 'mobilized';
  return 'none';
}

/**
 * Canonical Royal Gold Pool accrual rates across difficulties (deliberately slow & steady so
 * players can enjoy fights and collect Souls without the bar racing to 100% every region).
 */
export const ROYAL_GOLD_ACCRUAL: Record<
  Difficulty,
  { perSec: number; perTravel: number; regionStart: number }
> = {
  easy: { perSec: 0.035, perTravel: 1, regionStart: 0 },
  standard: { perSec: 0.08, perTravel: 3, regionStart: 3 },
  hard: { perSec: 0.13, perTravel: 4, regionStart: 6 },
};

/**
 * Guaranteed minimum stolen-gold bounty for slaying any Campaign Boss (50G base, scaling higher for Dragons & Kings).
 */
export const BOSS_KILL_MIN_GOLD = 50;

export function computeBossKillGoldReward(kind: UnitKind): number {
  if (
    kind === 'king' ||
    kind === 'king_fire' ||
    kind === 'king_ice' ||
    kind === 'king_lightning' ||
    kind === 'omniking'
  ) {
    return 90;
  }
  if (kind === 'dragon_fire' || kind === 'dragon_ice' || kind === 'dragon_lightning') {
    return 55;
  }
  if (kind === 'abyssal_demon') {
    return 150;
  }
  if (kind === 'earth_elemental') {
    return 95;
  }
  if (kind === 'two_headed_ogre' || kind === 'hill_giant_king' || kind === 'lion_king') {
    return 75;
  }
  return BOSS_KILL_MIN_GOLD;
}

/**
 * Progressive Endless Mode (Skirmish) difficulty scaling:
 * Every wave ramps enemy HP, Damage, wave tempo, and spawns escalating milestone bosses every 3 waves.
 */
export function computeSkirmishScaling(waveNum: number): {
  hpMult: number;
  dmgMult: number;
  bonusArmor: number;
  waveIntervalSec: number;
  milestoneBossKind: UnitKind | null;
} {
  const w = Math.max(1, Math.floor(waveNum));
  const late = Math.max(0, w - 5);
  const hpMult = +(1 + (w - 1) * 0.16 + Math.pow(late, 1.35) * 0.06).toFixed(3);
  const dmgMult = +(1 + (w - 1) * 0.1 + Math.pow(late, 1.25) * 0.035).toFixed(3);
  const bonusArmor = Math.min(14, Math.floor((w - 1) / 3));
  const waveIntervalSec = +Math.max(9.5, 18 - (w - 1) * 0.55).toFixed(2);

  let milestoneBossKind: UnitKind | null = null;
  if (w >= 3 && w % 3 === 0) {
    const cycle = Math.floor(w / 3);
    if (cycle === 1) milestoneBossKind = 'champion';
    else if (cycle === 2) milestoneBossKind = 'rival_necromancer';
    else if (cycle === 3) milestoneBossKind = 'king_fire';
    else if (cycle === 4) milestoneBossKind = 'king_ice';
    else if (cycle === 5) milestoneBossKind = 'king_lightning';
    else milestoneBossKind = cycle % 2 === 0 ? 'omniking' : (['king_fire', 'king_ice', 'king_lightning'] as const)[cycle % 3];
  }

  return { hpMult, dmgMult, bonusArmor, waveIntervalSec, milestoneBossKind };
}

/**
 * Progressive Boss scaling across Campaign Tiers, Realms, Conquered Towns, Difficulty, and Endless Waves.
 * Ensures bosses scale steadily harder throughout a run rather than plateauing against upgraded player builds.
 */
export function computeBossProgressionScaling(params: {
  realmLevel: number;
  nodeTier: number;
  difficulty: Difficulty;
  conqueredCount?: number;
  skirmishWave?: number;
}): {
  hpMult: number;
  dmgMult: number;
  bonusArmor: number;
  specialCdMult: number;
} {
  const realm = Math.max(1, params.realmLevel);
  const tier = Math.max(0, params.nodeTier);
  const conquered = Math.max(0, params.conqueredCount ?? 0);
  const diffFactor = params.difficulty === 'hard' ? 1.16 : params.difficulty === 'easy' ? 0.88 : 1.0;

  if (params.skirmishWave !== undefined && params.skirmishWave > 0) {
    const milestone = Math.max(1, Math.floor(params.skirmishWave / 3));
    return {
      hpMult: +((1 + (milestone - 1) * 0.24) * diffFactor).toFixed(3),
      dmgMult: +((1 + (milestone - 1) * 0.14) * diffFactor).toFixed(3),
      bonusArmor: Math.min(12, Math.floor(milestone * 1.2)),
      specialCdMult: +Math.max(0.68, 1 - (milestone - 1) * 0.05).toFixed(3),
    };
  }

  const realmCurve = (realm - 1) * 0.12 + Math.pow(realm - 1, 1.35) * 0.022;
  const tierCurve = tier * 0.075;
  const conquestCurve = Math.min(0.45, conquered * 0.015);
  const hpMult = +((1 + realmCurve + tierCurve + conquestCurve) * diffFactor).toFixed(3);
  const dmgMult = +((1 + (realm - 1) * 0.075 + tier * 0.045 + Math.min(0.24, conquered * 0.008)) * diffFactor).toFixed(3);
  const bonusArmor = Math.min(
    12,
    Math.floor((realm - 1) * 0.85 + tier * 0.5 + (params.difficulty === 'hard' ? 2 : 0))
  );
  const specialCdMult = +Math.max(
    0.68,
    1 - (realm - 1) * 0.024 - tier * 0.018 - (params.difficulty === 'hard' ? 0.06 : 0)
  ).toFixed(3);

  return { hpMult, dmgMult, bonusArmor, specialCdMult };
}

/**
 * Computes how many Royal Knights a King Boss (Elemental Kings & Omniking) summons per call,
 * scaling progressively upward with Realm Level, Castle Tier, Difficulty, and Endless Wave!
 */
export function computeKingRoyalKnightSummon(params: {
  realmLevel: number;
  nodeTier: number;
  difficulty: Difficulty;
  isOmniking?: boolean;
  skirmishWave?: number;
}): {
  count: number;
  openingCount: number;
  cooldownSec: number;
  maxActiveKnights: number;
  knightHpMult: number;
  knightDmgMult: number;
} {
  const realm = Math.max(1, params.realmLevel);
  const tier = Math.max(0, params.nodeTier);
  const isEasy = params.difficulty === 'easy';
  const isHard = params.difficulty === 'hard';

  let count: number;
  if (params.skirmishWave !== undefined && params.skirmishWave > 0) {
    count = Math.min(6, Math.max(1, 1 + Math.floor(params.skirmishWave / 4) + (params.isOmniking ? 1 : 0)));
  } else {
    const realmExtra = Math.floor((realm - 1) / 3); // +0 on R1-3, +1 on R4-6, +2 on R7-9, +3 on R10
    const tierExtra = tier >= 6 ? 2 : tier >= 4 ? 1 : 0; // Easy castle=tier2 (+0), Normal=tier4 (+1), Hard=tier6 (+2)
    const diffExtra = isHard ? 1 : 0;
    const omniExtra = params.isOmniking ? 1 : 0;
    const easyCap = isEasy ? 3 : 6;
    count = Math.min(easyCap, Math.max(1, 1 + realmExtra + tierExtra + diffExtra + omniExtra));
  }

  const openingCount = Math.max(1, Math.ceil(count * 0.65));
  const cooldownSec = +Math.max(
    8.5,
    14.5 - (realm - 1) * 0.38 - (isHard ? 1.5 : isEasy ? -1.5 : 0) - (params.isOmniking ? 1.0 : 0)
  ).toFixed(2);
  const maxActiveKnights = Math.min(10, Math.max(2, count * 2));
  const knightHpMult = +(1.22 + (realm - 1) * 0.04 + (isHard ? 0.14 : isEasy ? -0.1 : 0)).toFixed(2);
  const knightDmgMult = +(1.08 + (realm - 1) * 0.025 + (isHard ? 0.08 : 0)).toFixed(2);

  return { count, openingCount, cooldownSec, maxActiveKnights, knightHpMult, knightDmgMult };
}

export function computeUnitScaling(params: {
  faction: Faction;
  difficulty: Difficulty;
  realmLevel: number;
  nodeTier: number | null;
  royalGold: number;
  isCampaign: boolean;
  skirmishWave?: number;
}): { hpMult: number; dmgMult: number } {
  const isHostile = params.faction === 'enemy' || params.faction === 'wild';
  if (!isHostile) return { hpMult: 1, dmgMult: 1 };

  if (!params.isCampaign && params.skirmishWave !== undefined && params.skirmishWave > 0) {
    const sk = computeSkirmishScaling(params.skirmishWave);
    return { hpMult: sk.hpMult, dmgMult: sk.dmgMult };
  }

  const diffHpMult =
    params.difficulty === 'easy' ? 0.76 : params.difficulty === 'hard' ? 1.32 : 1.0;
  const diffDmgMult =
    params.difficulty === 'easy' ? 0.74 : params.difficulty === 'hard' ? 1.28 : 1.0;
  const perTier =
    params.difficulty === 'easy' ? 0.1 : params.difficulty === 'hard' ? 0.18 : 0.15;
  const realmLvl = Math.max(1, params.realmLevel);
  const tierScale = params.nodeTier !== null ? 1 + params.nodeTier * perTier : 1;
  const realmHpScale =
    1 + (realmLvl - 1) * (params.difficulty === 'easy' ? 0.22 : params.difficulty === 'hard' ? 0.34 : 0.28);
  const realmDmgScale =
    1 + (realmLvl - 1) * (params.difficulty === 'easy' ? 0.14 : params.difficulty === 'hard' ? 0.22 : 0.18);

  const rg = params.isCampaign ? params.royalGold : 0;
  const goldHpMult = params.faction === 'enemy' ? (rg >= 75 ? 1.3 : rg >= 50 ? 1.15 : 1) : 1;
  const goldDmgMult = params.faction === 'enemy' ? (rg >= 75 ? 1.25 : rg >= 50 ? 1.15 : 1) : 1;

  return {
    hpMult: diffHpMult * tierScale * realmHpScale * goldHpMult,
    dmgMult: diffDmgMult * (1 + (tierScale - 1) * 0.65) * realmDmgScale * goldDmgMult,
  };
}

export const FOREST_VITALITY_SCALING = {
  /** Forest is teeming with living creatures resisting undeath — making it one of the hardest biomes! */
  hpMult: 1.24,
  dmgMult: 1.14,
  bonusArmor: 1,
} as const;

export function getBiomeEnemyScaling(theme?: string | null): {
  hpMult: number;
  dmgMult: number;
  bonusArmor: number;
} {
  if (theme === 'forest') {
    return {
      hpMult: FOREST_VITALITY_SCALING.hpMult,
      dmgMult: FOREST_VITALITY_SCALING.dmgMult,
      bonusArmor: FOREST_VITALITY_SCALING.bonusArmor,
    };
  }
  return { hpMult: 1, dmgMult: 1, bonusArmor: 0 };
}

export const HORDE_RESILIENCE_TUNING = {
  /** Player horde minions take 22% reduced incoming damage so packs survive skirmishes & AoEs */
  incomingDamageMult: 0.78,
  /** Cap any single incoming hit on a player horde minion to 55% of its max HP (prevents instant AoE wipes) */
  maxSingleHitHpRatio: 0.55,
  /** Campaign per-realm HP & damage scaling so skeletons keep pace with later Realms */
  campaignHpPerRealm: 0.18,
  campaignHpPerTier: 0.08,
  campaignDmgPerRealm: 0.14,
  campaignDmgPerTier: 0.06,
  /** Endless skirmish per-wave horde scaling */
  skirmishHpPerWave: 0.12,
  skirmishDmgPerWave: 0.09,
} as const;

/**
 * Progressive HP, Damage, and Armor scaling for player undead minions so the horde
 * stays formidable across higher Town Tiers, later Realms, and Endless Skirmish waves.
 */
export function computePlayerHordeScaling(params: {
  realmLevel: number;
  nodeTier: number | null;
  isCampaign: boolean;
  skirmishWave?: number;
}): { hpMult: number; dmgMult: number; bonusArmor: number } {
  if (!params.isCampaign && params.skirmishWave !== undefined && params.skirmishWave > 0) {
    const w = Math.max(0, Math.floor(params.skirmishWave) - 1);
    return {
      hpMult: +(1 + w * HORDE_RESILIENCE_TUNING.skirmishHpPerWave).toFixed(3),
      dmgMult: +(1 + w * HORDE_RESILIENCE_TUNING.skirmishDmgPerWave).toFixed(3),
      bonusArmor: Math.min(8, Math.floor(w / 2)),
    };
  }

  const realmOffset = Math.max(0, Math.floor(params.realmLevel) - 1);
  const tierOffset = Math.max(0, Math.floor(params.nodeTier ?? 0));
  const hpMult =
    1 +
    realmOffset * HORDE_RESILIENCE_TUNING.campaignHpPerRealm +
    tierOffset * HORDE_RESILIENCE_TUNING.campaignHpPerTier;
  const dmgMult =
    1 +
    realmOffset * HORDE_RESILIENCE_TUNING.campaignDmgPerRealm +
    tierOffset * HORDE_RESILIENCE_TUNING.campaignDmgPerTier;
  const bonusArmor = Math.min(8, Math.floor(realmOffset / 2) + (tierOffset >= 3 ? 1 : 0));

  return {
    hpMult: +hpMult.toFixed(3),
    dmgMult: +dmgMult.toFixed(3),
    bonusArmor,
  };
}

/**
 * Mitigates incoming damage against friendly undead horde minions (skeletons & lieutenants)
 * and prevents a single AoE/boss blow from one-shotting healthy minions.
 */
export function applyHordeIncomingDamageMitigation(
  rawDamage: number,
  targetMaxHp: number,
  isHordeMinion: boolean
): number {
  if (!isHordeMinion) return rawDamage;
  const mitigated = rawDamage * HORDE_RESILIENCE_TUNING.incomingDamageMult;
  const maxSingleHit = Math.max(1, Math.floor(targetMaxHp * HORDE_RESILIENCE_TUNING.maxSingleHitHpRatio));
  return Math.min(mitigated, maxSingleHit);
}

export function getBossDialogue(kind: UnitKind, bossName: string, playerName?: string): BossDialogueInfo {
  const hero = resolvePlayerCharacterName(playerName);
  switch (kind) {
    case 'dragon_fire':
      return {
        role: 'Fire Dragon Boss',
        quote: `"Kneel before ${bossName}, ${hero} — your legion shall be cinders before dawn!"`,
        colorHex: 0xff6b24,
        colorCss: '#ff8a47',
      };
    case 'dragon_ice':
      return {
        role: 'Ice Dragon Boss',
        quote: `"Centuries of frost sleep beneath my wings, ${hero}. Let your dead bones shatter in eternal winter!"`,
        colorHex: 0x6ec9f0,
        colorCss: '#7ce8ff',
      };
    case 'dragon_lightning':
      return {
        role: 'Storm Dragon Boss',
        quote: `"The sky obeys my voice, ${hero}! Come taste the wrath of a thousand storms!"`,
        colorHex: 0xc094ff,
        colorCss: '#cfa6ff',
      };
    case 'king_fire':
      return {
        role: 'Fire Sovereign',
        quote: `"My crown was forged in hellfire, ${hero}! I shall burn every last skeleton back into ash!"`,
        colorHex: 0xff5a24,
        colorCss: '#ff7b47',
      };
    case 'king_ice':
      return {
        role: 'Frost Sovereign',
        quote: `"No grave-born rabble breaches my frozen citadel, ${hero}. Witness the stillness of absolute cold!"`,
        colorHex: 0x6ec9f0,
        colorCss: '#7ce8ff',
      };
    case 'king_lightning':
      return {
        role: 'Storm Sovereign',
        quote: `"You dare challenge the Storm Throne, ${hero}? My thunder will unmake your dark craft!"`,
        colorHex: 0xb78cff,
        colorCss: '#cfa6ff',
      };
    case 'omniking':
      return {
        role: 'Final Boss · Level 10',
        quote: `"Ten realms have burned, ${hero}, yet Fire, Ice, and Storm all bow to ME. Face the Omniking!"`,
        colorHex: 0xffe07a,
        colorCss: '#ffe07a',
      };
    case 'arcane_archmage':
      return {
        role: 'Rare Temple Archmage · Uprising',
        quote: `"Your own dead shall tear you apart, ${hero}! Rise against your master — UPRISING!"`,
        colorHex: 0xdf58ff,
        colorCss: '#df78ff',
      };
    case 'rival_necromancer':
      return {
        role: 'Rival Necromancer · Special Boss',
        quote: `"There is room for only one Sovereign of Bones, ${hero}! My crimson legion and forbidden spells shall unmake you — ${bossName} commands it!"`,
        colorHex: 0xff3864,
        colorCss: '#ff4d6d',
      };
    case 'squirrel_king':
      return {
        role: 'Squirrel King · Canopy Sovereign',
        quote: `"CHITTER! The canopy belongs to ${bossName}, ${hero}! As long as I draw breath, a thousand claws shall rain from the boughs!"`,
        colorHex: 0xffb824,
        colorCss: '#ffd166',
      };
    case 'goblin_king':
      return {
        role: 'Goblin King · Cavern Warchief',
        quote: `"GRAAAH! Touch one coin of ${bossName}'s cave hoard, ${hero}, and my giant war-axe splits your skull in two!"`,
        colorHex: 0xd9a441,
        colorCss: '#ffd166',
      };
    case 'two_headed_ogre':
      return {
        role: 'Two-Headed Cyclops Ogre · Special Boss',
        quote: `"ONE EYE ON LEFT, ONE EYE ON RIGHT — ${bossName} SMASHES ${hero} BOTH WAYS AT ONCE!"`,
        colorHex: 0xff7c38,
        colorCss: '#ff9457',
      };
    case 'hill_giant_king':
      return {
        role: 'Hill Giant King · Mountain Monarch',
        quote: `"BOW BEFORE THE CRAG CROWN, ${hero}! ${bossName}'s greatclub sweeps armies off this mountain!"`,
        colorHex: 0xd8be8c,
        colorCss: '#e2cba0',
      };
    case 'lion_king':
      return {
        role: 'Lion King · Sovereign of the Dust Plains',
        quote: `"Hear my roar across the dust bowl, ${hero}! On two legs I pronounce your doom — on four I hunt your bones! Pride, tear them apart!"`,
        colorHex: 0xe6a639,
        colorCss: '#ffd166',
      };
    case 'abyssal_demon':
      return {
        role: 'Abyssal Arch-Demon · Lord of the Rift',
        quote: `"Foolish ${hero}! You dared break the arcane seal! My imps and hellhounds will feast upon your marrow!"`,
        colorHex: 0xff2846,
        colorCss: '#ff4757',
      };
    case 'earth_elemental':
      return {
        role: 'Ancient Earth Colossus',
        quote: `"THE BEDROCK WAKES, ${hero}! STONE, THUNDER, AND MAGMA SHALL SHATTER YOUR BONES!"`,
        colorHex: 0xd9a452,
        colorCss: '#d9a452',
      };
    default:
      return {
        role: 'Town Champion',
        quote: `"This town will not fall to ${hero}! By steel and oath, ${bossName} ends your march here!"`,
        colorHex: 0xf2c14e,
        colorCss: '#f2c14e',
      };
  }
}

/**
 * Computes an off-screen spawn radius outside the circular arena perimeter so
 * enemies emerge from beyond the circle and run/fly inward into battle.
 */
export function computeOffscreenSpawnRadius(
  arenaRadius: number,
  extraOffset = 0,
  isFlying = false
): number {
  const baseMargin = isFlying ? 11.5 : 6.0;
  return arenaRadius + baseMargin + Math.max(0, extraOffset);
}

export const TOWN_TELEPORT_DEPART_SEC = 1.25;
export const TOWN_TELEPORT_ARRIVE_SEC = 2.0;

export interface GroundEmergePose {
  /** Vertical offset rising from buried (-1.65) to ground level (0.0) */
  emergeY: number;
  /** Forward crawling tilt that straightens as the undead climb out of the dirt */
  crawlPitch: number;
  /** Alternating clawing/reaching arm motion while crawling from the earth */
  clawArmWave: number;
  /** Intensity of erupting light beam & flying soil clods (1 -> 0) */
  eruptionIntensity: number;
}

/**
 * Pure deterministic ground-eruption pose curve for the 2.0s town arrival animation:
 * The Necromancer & horde erupt from underground amid necromantic light and flying dirt,
 * crawling and clawing upward out of the earth.
 */
export function computeGroundEmergeArrival(progress: number): GroundEmergePose {
  const p = Math.max(0, Math.min(1, progress));
  const easeOut = 1 - Math.pow(1 - p, 2.2);
  const rawY = -1.65 * (1 - easeOut);
  const emergeY = Math.abs(rawY) < 1e-6 ? 0 : rawY;
  // Crawling tilt peaks early while clambering out, then stands upright cleanly by p = 1
  const crawlPitch = (1 - easeOut) * 0.62 + Math.sin(p * Math.PI) * 0.14;
  const clawArmWave = (1 - p) * Math.sin(p * Math.PI * 5.5) * 0.95;
  const eruptionIntensity = Math.max(0, 1 - p * 0.92);
  return {
    emergeY,
    crawlPitch,
    clawArmWave,
    eruptionIntensity,
  };
}

/**
 * Pure deterministic phase calculator for the 2-phase Town-to-Town Horde Teleportation animation:
 * - 'depart': Necromancer & horde spiral into an arcane portal in the previous arena
 * - 'arrive': Arena swaps to the next town and the Necromancer + horde crawl out of erupting earth & light (2.0s)
 */
export function computeTownTeleportPhase(
  elapsedSec: number,
  hasDeparture: boolean
): { phase: 'depart' | 'arrive' | 'done'; progress: number; totalDuration: number } {
  const departDur = hasDeparture ? TOWN_TELEPORT_DEPART_SEC : 0;
  const totalDuration = departDur + TOWN_TELEPORT_ARRIVE_SEC;
  const t = Math.max(0, elapsedSec);

  if (hasDeparture && t < departDur) {
    return {
      phase: 'depart',
      progress: Math.min(1, t / departDur),
      totalDuration,
    };
  }
  if (t < totalDuration) {
    return {
      phase: 'arrive',
      progress: Math.min(1, (t - departDur) / TOWN_TELEPORT_ARRIVE_SEC),
      totalDuration,
    };
  }
  return { phase: 'done', progress: 1, totalDuration };
}

export const DRAGON_ARRIVAL_PHASES = {
  flyInSec: 1.85,
  landSec: 0.9,
  roastSec: 1.9,
  roarSec: 1.55,
} as const;

export const DRAGON_ARRIVAL_TOTAL_SEC =
  DRAGON_ARRIVAL_PHASES.flyInSec +
  DRAGON_ARRIVAL_PHASES.landSec +
  DRAGON_ARRIVAL_PHASES.roastSec +
  DRAGON_ARRIVAL_PHASES.roarSec;

export type DragonArrivalPhaseId = 'fly_in' | 'land' | 'roast' | 'roar' | 'done';

export interface DragonArrivalPhaseState {
  phase: DragonArrivalPhaseId;
  progress: number;
  totalDuration: number;
  dragonY: number;
  pitchRad: number;
  wingFlapFreq: number;
  roasting: boolean;
}

export function isDragonBossKind(kind: UnitKind): boolean {
  return kind === 'dragon_fire' || kind === 'dragon_ice' || kind === 'dragon_lightning';
}

export function isAllyDragonKind(kind: UnitKind): boolean {
  return (
    kind === 'ally_dragon_fire' ||
    kind === 'ally_dragon_ice' ||
    kind === 'ally_dragon_lightning'
  );
}

export function isAllyZombieKingKind(kind: UnitKind): kind is ZombieKingAllyKind {
  return (
    kind === 'ally_king' ||
    kind === 'ally_king_fire' ||
    kind === 'ally_king_ice' ||
    kind === 'ally_king_lightning' ||
    kind === 'ally_omniking' ||
    kind === 'ally_bear_king' ||
    kind === 'ally_raccoon_king' ||
    kind === 'ally_two_headed_ogre' ||
    kind === 'ally_hill_giant_king'
  );
}

/**
 * Tuning & geometry rules for the Hill Giant King's sweeping cone-shaped area club swing
 * (shared by both the enemy Mountain Special Event boss and the recruited allied Giant King!).
 */
export const HILL_GIANT_CLUB_CONE = {
  range: 8.8,
  allyRange: 7.8,
  halfAngleRad: Math.PI * 0.42, // ~151° wide sweeping cone!
  damageMult: 1.35,
  knockback: 4.8,
  cooldownSec: 4.5,
  allyCooldownSec: 5.2,
} as const;

export const LION_KING_TUNING = {
  roarBetrayDurationSec: 7.5,
  roarBetrayRatio: 0.35,
  roarMinTurned: 2,
  roarRadius: 18.0,
  pounceMinRange: 5.5,
  pounceMaxRange: 20.0,
  pouncePeakAlt: 3.4,
  pounceRetreatDist: 7.8,
  summonPrideCount: 3,
  maxPrideLions: 9,
  specialCooldownSec: 4.4,
  prowlSpeedMult: 1.24,
} as const;

export function computeLionKingPosture(
  isTalkingOrRoaring: boolean,
  isRunning: boolean
): { stance: 'bipedal' | 'quadruped'; torsoPitchRad: number } {
  if (isTalkingOrRoaring) {
    return { stance: 'bipedal', torsoPitchRad: 0 };
  }
  if (isRunning) {
    return { stance: 'quadruped', torsoPitchRad: 0.78 };
  }
  return { stance: 'bipedal', torsoPitchRad: 0.1 };
}

export function isTargetInClubCone(
  originX: number,
  originZ: number,
  facingRad: number,
  targetX: number,
  targetZ: number,
  targetRadius: number,
  range: number = HILL_GIANT_CLUB_CONE.range,
  halfAngleRad: number = HILL_GIANT_CLUB_CONE.halfAngleRad
): boolean {
  const dx = targetX - originX;
  const dz = targetZ - originZ;
  const dist = Math.hypot(dx, dz);
  if (dist > range + targetRadius) return false;
  if (dist <= Math.max(0.9, targetRadius + 0.45)) return true;
  const dirX = Math.sin(facingRad);
  const dirZ = Math.cos(facingRad);
  const dot = (dx * dirX + dz * dirZ) / dist;
  const clampedDot = Math.max(-1, Math.min(1, dot));
  const angle = Math.acos(clampedDot);
  const radiusSlack = Math.atan2(targetRadius, Math.max(0.5, dist));
  return angle <= halfAngleRad + radiusSlack;
}

/**
 * Maps any defeated King (Sovereign Kings, Omniking, Bear King, Raccoon King, Squirrel King)
 * to its corresponding Zombified King Lieutenant unit kind so every slain king joins the horde!
 */
export function mapDefeatedKingToAllyKind(
  kind: UnitKind
): ZombieKingAllyKind | 'ally_squirrel_king' | null {
  switch (kind) {
    case 'king':
      return 'ally_king';
    case 'king_fire':
      return 'ally_king_fire';
    case 'king_ice':
      return 'ally_king_ice';
    case 'king_lightning':
      return 'ally_king_lightning';
    case 'omniking':
      return 'ally_omniking';
    case 'bear_king':
      return 'ally_bear_king';
    case 'raccoon_king':
      return 'ally_raccoon_king';
    case 'squirrel_king':
      return 'ally_squirrel_king';
    case 'two_headed_ogre':
      return 'ally_two_headed_ogre';
    case 'hill_giant_king':
      return 'ally_hill_giant_king';
    default:
      return null;
  }
}

/**
 * Only wandering mini-boss animal kings (Bear King & Raccoon King, which have no dedicated boss reward screen)
 * automatically zombify on kill. Squirrel Kings and ALL Sovereign Kings/Bosses MUST ONLY join the horde
 * if explicitly chosen on their post-battle reward screen!
 */
export function shouldAutoZombifyKingOnKill(kind: UnitKind, isBoss = false): boolean {
  if (isBoss) return false;
  return kind === 'bear_king' || kind === 'raccoon_king';
}

export const FOREST_ANIMAL_ENEMY_KINDS: readonly UnitKind[] = [
  'squirrel',
  'snake',
  'spider',
  'wolf',
  'bear',
  'bear_king',
  'raccoon_king',
  'squirrel_king',
];

export function shouldZombifySpiderOnKill(kind: UnitKind): boolean {
  return kind === 'spider';
}

/**
 * Tuning constants for lumbering, slower, slightly disoriented zombie/undead movement & gait.
 */
export const ZOMBIE_LUMBER_TUNING = {
  speedMult: 0.85,
  wanderAngleAmpRad: 0.34,
  wanderFreqHz: 1.65,
  strideFreqMult: 0.72,
  torsoRollAmpRad: 0.17,
  forwardSlouchRad: 0.14,
  limpAsymmetry: 0.55,
} as const;

export function isLumberingUndeadKind(kind: UnitKind): boolean {
  return (
    kind === 'skeleton' ||
    kind === 'skeleton_archer' ||
    kind === 'skeleton_healer' ||
    kind === 'skeleton_brute' ||
    kind === 'skeleton_mage' ||
    kind === 'ally_king' ||
    kind === 'ally_king_fire' ||
    kind === 'ally_king_ice' ||
    kind === 'ally_king_lightning' ||
    kind === 'ally_omniking' ||
    kind === 'ally_bear_king' ||
    kind === 'ally_raccoon_king' ||
    kind === 'ally_two_headed_ogre' ||
    kind === 'ally_hill_giant_king' ||
    kind === 'ally_squirrel_king'
  );
}

/**
 * Computes a slow, limping, slightly disoriented shambling gait for undead/zombie horde units.
 */
export function computeZombieLumberGait(
  elapsedSec: number,
  unitId: number,
  walkPhase: number
): {
  wanderAngleRad: number;
  torsoRollZ: number;
  torsoPitchX: number;
  leftLegX: number;
  rightLegX: number;
  bobY: number;
} {
  const phaseOffset = unitId * 1.93;
  const wanderAngleRad =
    Math.sin(elapsedSec * ZOMBIE_LUMBER_TUNING.wanderFreqHz + phaseOffset) *
      ZOMBIE_LUMBER_TUNING.wanderAngleAmpRad +
    Math.cos(elapsedSec * 0.72 + phaseOffset * 0.6) * 0.12;
  const step = Math.sin(walkPhase);
  return {
    wanderAngleRad,
    torsoRollZ: step * ZOMBIE_LUMBER_TUNING.torsoRollAmpRad,
    torsoPitchX: ZOMBIE_LUMBER_TUNING.forwardSlouchRad + Math.abs(step) * 0.06,
    leftLegX: step * 0.48,
    rightLegX: -step * 0.48 * ZOMBIE_LUMBER_TUNING.limpAsymmetry - 0.12, // Dragging zombie limp!
    bobY: Math.abs(step) * 0.075,
  };
}

/**
 * Maps a Sovereign Region's King element to its corresponding Zombified King Lieutenant kind
 * when chosen as a post-battle King reward.
 */
export function mapKingElementToAllyZombieKind(element: KingElement): ZombieKingAllyKind {
  switch (element) {
    case 'fire':
      return 'ally_king_fire';
    case 'ice':
      return 'ally_king_ice';
    case 'lightning':
      return 'ally_king_lightning';
    case 'omni':
      return 'ally_omniking';
    default:
      return 'ally_king';
  }
}

/**
 * Only tamed Undead Dragon Lieutenants (`ally_dragon_*`) wear golden binding chains around their necks.
 * No dragons (wild or tamed) wear crowns.
 */
export const TAMED_DRAGON_CHAIN_SPEC = {
  goldColor: 0xffc93c,
  darkGoldColor: 0xc98a18,
  collarRings: 2,
  danglingStrands: 3,
  linksPerStrand: 4,
} as const;

export function hasTamedDragonNeckChains(kind: UnitKind): boolean {
  return isAllyDragonKind(kind);
}

/**
 * Tuning constants for Friendly Undead Dragon Lieutenants' Sky-Swoop Fly-Dash ability.
 */
export const ALLY_DRAGON_FLY_DASH = {
  durationSec: 0.85,
  cooldownSec: 7.0,
  minRange: 5.5,
  maxRange: 24.0,
  peakAltitude: 3.8,
  impactRadius: 4.4,
  damageMult: 1.55,
  trailDamageMult: 0.55,
} as const;

/**
 * Tuning constants for Enemy & Rogue Dragons' long-range aerial Jump/Fly Pounce attack:
 * leaps high into the sky and pounces across far longer distances (up to 28m!) onto distant targets.
 */
export const ENEMY_DRAGON_FLY_POUNCE = {
  durationSec: 1.05,
  cooldownSec: 6.2,
  minRange: 5.0,
  maxRange: 28.0,
  peakAltitude: 5.2,
  impactRadius: 5.4,
  damageMult: 1.45,
  trailDamageMult: 0.48,
} as const;

/**
 * Pure deterministic aerial trajectory curve for Dragon Fly-Dash / Sky-Pounce swoops:
 * rises smoothly to peakAltitude mid-flight, noses upward on takeoff and downward on slam.
 */
export function computeFlyDashArc(
  progress: number,
  peakAltitude: number = ALLY_DRAGON_FLY_DASH.peakAltitude
): {
  altitude: number;
  pitchRad: number;
  wingFlapRate: number;
} {
  const p = Math.max(0, Math.min(1, progress));
  return {
    altitude: Math.sin(p * Math.PI) * peakAltitude,
    pitchRad: -Math.cos(p * Math.PI) * 0.36,
    wingFlapRate: 13.5,
  };
}

export function isBearKind(kind: UnitKind): boolean {
  return (
    kind === 'bear' ||
    kind === 'bear_king' ||
    kind === 'polar_bear' ||
    kind === 'ally_bear_king'
  );
}

/**
 * Tuning constants for Bear running charge attacks (Dire Bears, Polar Bears, Bear Kings & Zombified Bear Kings).
 */
export const BEAR_CHARGE_TUNING = {
  cooldownSec: 6.4,
  windupSec: 0.65,
  durationSec: 1.05,
  minRange: 4.5,
  maxRange: 17.5,
  speedMult: 2.55,
  damageMult: 1.45,
  hitRadius: 2.2,
  knockbackDist: 2.6,
} as const;

export type RivalUniqueSpellId = 'bone_prison' | 'soul_rend' | 'plague_nova' | 'wraith_barrage';

export interface RivalUniqueSpellSpec {
  id: RivalUniqueSpellId;
  name: string;
  colorHex: number;
  cssColor: string;
  stealsHordeMagic: boolean;
}

export const RIVAL_UNIQUE_SPELLS: readonly RivalUniqueSpellSpec[] = [
  { id: 'bone_prison', name: 'BONE PRISON!', colorHex: 0xdf58ff, cssColor: '#e890ff', stealsHordeMagic: false },
  { id: 'soul_rend', name: 'SOUL REND SIPHON!', colorHex: 0xff3864, cssColor: '#ff5c82', stealsHordeMagic: true },
  { id: 'plague_nova', name: 'BLIGHT MIASMA!', colorHex: 0x62e688, cssColor: '#78f59a', stealsHordeMagic: false },
  { id: 'wraith_barrage', name: 'WRAITH SKULL VOLLEY!', colorHex: 0xc05cff, cssColor: '#d999ff', stealsHordeMagic: false },
];

export function pickRivalUniqueSpell(cycleIndex: number): RivalUniqueSpellSpec {
  const idx = ((Math.floor(cycleIndex) % RIVAL_UNIQUE_SPELLS.length) + RIVAL_UNIQUE_SPELLS.length) % RIVAL_UNIQUE_SPELLS.length;
  return RIVAL_UNIQUE_SPELLS[idx];
}

/**
 * Tuning constants for Friendly Undead Dragon Lieutenants' sustained Breath of Fire / Elemental Cone attack.
 * Channels a wide volumetric cone in front of the dragon's jaws that repeatedly damages all foes inside the cone.
 */
export const ALLY_DRAGON_BREATH_CONE = {
  cooldownSec: 4.8,
  durationSec: 0.96,
  tickIntervalSec: 0.22,
  range: 10.5,
  triggerRange: 9.8,
  halfAngleRad: 0.56, // ~64 deg full cone arc
  tickDamageMult: 0.52,
  turnRateRadPerSec: 1.15,
  mouthOffsetForward: 1.55,
  mouthHeight: 2.05,
} as const;

/**
 * Computes the world-space jaw origin and cone centerline tip for a dragon facing `facingRad`
 * (using the game's Three.js XZ facing convention where forward = (sin(facing), cos(facing))).
 */
export function computeDragonBreathConeOrigin(
  dragonX: number,
  dragonZ: number,
  facingRad: number,
  range = ALLY_DRAGON_BREATH_CONE.range
): { mouthX: number; mouthY: number; mouthZ: number; tipX: number; tipZ: number } {
  const fx = Math.sin(facingRad);
  const fz = Math.cos(facingRad);
  const mouthX = dragonX + fx * ALLY_DRAGON_BREATH_CONE.mouthOffsetForward;
  const mouthZ = dragonZ + fz * ALLY_DRAGON_BREATH_CONE.mouthOffsetForward;
  return {
    mouthX,
    mouthY: ALLY_DRAGON_BREATH_CONE.mouthHeight,
    mouthZ,
    tipX: mouthX + fx * range,
    tipZ: mouthZ + fz * range,
  };
}

/**
 * Pure geometric cone check for a Friendly Dragon's Breath Cone attack.
 * Uses the game's XZ facing convention (`facingRad = Math.atan2(dx, dz)`, forward = `(sin, cos)`),
 * includes `targetRadius` in both range and angular spread checks, and excludes targets behind the dragon.
 */
export function isTargetInDragonBreathCone(
  originX: number,
  originZ: number,
  facingRad: number,
  targetX: number,
  targetZ: number,
  targetRadius: number,
  range = ALLY_DRAGON_BREATH_CONE.range,
  halfAngleRad = ALLY_DRAGON_BREATH_CONE.halfAngleRad
): boolean {
  const dx = targetX - originX;
  const dz = targetZ - originZ;
  const dist = Math.hypot(dx, dz);
  const r = Math.max(0, targetRadius);

  // Anything overlapping right at the jaws is scorched immediately
  if (dist <= Math.max(0.35, r)) return true;
  if (dist > range + r) return false;

  const targetAngle = Math.atan2(dx, dz);
  const rawDiff = targetAngle - facingRad;
  const angleDiff = Math.abs(Math.atan2(Math.sin(rawDiff), Math.cos(rawDiff)));
  const angularSlack = Math.asin(Math.min(1, r / dist));
  return angleDiff <= halfAngleRad + angularSlack;
}

/**
 * Tuning constants for the Glacial Dominion Rank III Ultimate (`talent_ice >= 3`, Absolute Ice Storm):
 * Enlarges Blizzard Nova's storm radius by +38% (matching Fire Blizzard) so the damage, freeze,
 * chill, targeting reticle, ice spires, and lingering blizzard disc all match 1:1 instead of hitting the whole map.
 */
export const ICE_STORM_ULT_TUNING = {
  radiusMult: 1.38,
  extraZoneDurationSec: 2.0,
  extraSlowDurationSec: 2.0,
  minFreezeDurationSec: 2.0,
  zoneDamageRatio: 0.36,
} as const;

export function computeFrostNovaRadius(baseRadius: number, hasIceStormUlt: boolean): number {
  return baseRadius * (hasIceStormUlt ? ICE_STORM_ULT_TUNING.radiusMult : 1);
}

/**
 * Chain Lightning ("Volt") Mana Siphon tuning:
 * Modest refund (+1 MP per struck foe, max +6 MP) so continuous spam depletes Mana
 * faster than passive regeneration at every tier.
 */
export const CHAIN_LIGHTNING_MANA_SIPHON = {
  perHit: 1,
  maxRefund: 6,
} as const;

export function computeChainLightningManaRefund(hitsDone: number): number {
  return Math.min(
    CHAIN_LIGHTNING_MANA_SIPHON.maxRefund,
    Math.max(0, hitsDone) * CHAIN_LIGHTNING_MANA_SIPHON.perHit
  );
}

export const BOSS_UNIT_KINDS: ReadonlySet<UnitKind> = new Set([
  'champion',
  'squirrel_king',
  'goblin_king',
  'two_headed_ogre',
  'hill_giant_king',
  'lion_king',
  'abyssal_demon',
  'arcane_archmage',
  'rival_necromancer',
  'dragon_fire',
  'dragon_ice',
  'dragon_lightning',
  'king',
  'king_fire',
  'king_ice',
  'king_lightning',
  'omniking',
]);

/**
 * Identifies whether an incoming hit against the player originated from a Boss or boss ability.
 */
export function isBossDamageSource(source?: {
  label?: string;
  kind?: UnitKind;
  isBoss?: boolean;
}): boolean {
  if (!source) return false;
  if (source.isBoss) return true;
  if (source.kind && BOSS_UNIT_KINDS.has(source.kind)) return true;
  const lbl = (source.label ?? '').toLowerCase();
  return (
    lbl.includes('king') ||
    lbl.includes('omniking') ||
    lbl.includes('omnicrown') ||
    lbl.includes('dragon') ||
    lbl.includes('wyrm') ||
    lbl.includes('champion') ||
    lbl.includes('archmage') ||
    lbl.includes('squirrel') ||
    lbl.includes('rival') ||
    lbl.includes('sovereign') ||
    lbl.includes('cataclysm') ||
    lbl.includes('royal') ||
    lbl.includes('warlord')
  );
}

/**
 * Hard player protection invariant: NO single boss hit may deal more damage than the player's full health.
 * Caps boss hits strictly below `playerMaxHp` (`maxHp - 1`) so a full-health Necromancer can never be one-shot.
 */
export function capBossHitDamageToPlayer(
  damage: number,
  playerMaxHp: number,
  isFromBoss: boolean
): number {
  if (!isFromBoss || playerMaxHp <= 1) return damage;
  return Math.min(damage, Math.max(1, Math.floor(playerMaxHp) - 1));
}

/**
 * Selects up to `maxCount` overhead storm clouds currently inside the playable arena
 * for forecasted cloud-to-ground lightning hazards in Lightning towns.
 */
export function pickOverheadCloudStrikeTargets<
  T extends { x: number; y: number; z: number; index: number },
>(clouds: readonly T[], arenaRadius: number, maxCount: number, rng: () => number = Math.random): T[] {
  const limitR = Math.max(2, arenaRadius - 2.0);
  const eligible = clouds.filter((c) => Math.hypot(c.x, c.z) <= limitR);
  if (eligible.length <= maxCount) return [...eligible];
  const pool = [...eligible];
  const picked: T[] = [];
  while (picked.length < maxCount && pool.length > 0) {
    const idx = Math.min(pool.length - 1, Math.floor(rng() * pool.length));
    picked.push(pool.splice(idx, 1)[0]);
  }
  return picked;
}

/**
 * Tuning constants for Rogue Intruder Dragons (Special Event: Dragon Egg Intrusion):
 * Significantly tougher than standard lair dragons, faster special cadence, and armed
 * with a colossal 10.2m telegraphed Cataclysm AoE affecting both player & townsfolk.
 */
export const ROGUE_DRAGON_TUNING = {
  hpMult: 1.42,
  damageMult: 1.28,
  speedMult: 1.14,
  specialCooldownScale: 0.78,
  megaAoeRadius: 11.4,
  megaAoeDelaySec: 1.6,
  megaAoeDamageMult: 1.55,
  goldBounty: 95,
} as const;

/**
 * Scaled-up signature attack radii & damage multipliers for Bosses, Dragons, Kings, and the Omniking.
 * Kings & the Omniking wield truly massive screen-dominating sovereign AoEs.
 */
export const BOSS_ATTACK_TUNING = {
  champion: { slamRadius: 5.0, whirlwindRadius: 7.4, cleaveRadius: 3.1, damageMult: 1.22 },
  squirrelKing: { cycloneRadius: 7.0, acornRadius: 3.2, cleaveRadius: 3.1 },
  archmage: { barrageCount: 5, barrageRadius: 3.6, fallbackRadius: 5.6 },
  dragon: {
    fireBreathRadius: 4.6,
    fireMeteorRadius: 4.0,
    fireWingBuffetRadius: 8.8,
    iceBlizzardRadius: 7.8,
    iceSpikeRadius: 3.8,
    iceNovaRadius: 9.0,
    lightningStrikeRadius: 3.7,
    lightningCrossRadius: 3.8,
    lightningSurgeRadius: 8.6,
    cleaveRadius: 3.6,
    novaDamageMult: 1.25,
  },
  king: {
    fireCataclysmRadius: 11.5,
    fireCrownRadius: 4.6,
    fireRingPillarRadius: 4.2,
    iceWinterRadius: 11.8,
    iceLanceRadius: 4.0,
    iceBastionRadius: 9.2,
    lightningMaelstromRadius: 11.6,
    lightningVolleyRadius: 3.8,
    lightningRingRadius: 4.0,
    classicLargeRadius: 11.2,
    outerFlareRadius: 4.2,
    cataclysmDamageMult: 1.5,
    cleaveRadius: 3.8,
  },
  omniking: {
    cataclysmRadius: 13.5,
    outerEruptionCount: 8,
    outerEruptionRadius: 4.6,
    flameCrownCount: 6,
    flameCrownRadius: 4.8,
    glacialLanceCount: 6,
    glacialLanceRadius: 4.2,
    stormVolleyCount: 8,
    stormVolleyRadius: 4.0,
    cataclysmDamageMult: 1.6,
    cleaveRadius: 4.4,
  },
} as const;

export interface BossCrownSpec {
  tier: 'circlet' | 'coronet' | 'draconic' | 'sovereign' | 'giant_omnicrown';
  crownScale: number;
  bandWidth: number;
  bandHeight: number;
  spireCount: number;
  maxSpireHeight: number;
}

/**
 * Varied-size crowns for humanoid/sovereign bosses — scaling cleanly from Town Champions
 * through Special Bosses, Grand Elemental Kings, up to the GIANT Omniking Crown.
 * Dragons deliberately do NOT wear crowns (tamed Dragons wear golden binding chains around their necks!).
 */
export const BOSS_CROWN_SPECS: Readonly<
  Partial<Record<UnitKind, BossCrownSpec>>
> = {
  champion: {
    tier: 'circlet',
    crownScale: 0.78,
    bandWidth: 0.44,
    bandHeight: 0.12,
    spireCount: 3,
    maxSpireHeight: 0.2,
  },
  squirrel_king: {
    tier: 'coronet',
    crownScale: 0.86,
    bandWidth: 0.42,
    bandHeight: 0.13,
    spireCount: 3,
    maxSpireHeight: 0.26,
  },
  hill_giant_king: {
    tier: 'sovereign',
    crownScale: 1.68,
    bandWidth: 0.66,
    bandHeight: 0.22,
    spireCount: 5,
    maxSpireHeight: 0.56,
  },
  lion_king: {
    tier: 'sovereign',
    crownScale: 1.48,
    bandWidth: 0.54,
    bandHeight: 0.18,
    spireCount: 5,
    maxSpireHeight: 0.48,
  },
  abyssal_demon: {
    tier: 'sovereign',
    crownScale: 1.56,
    bandWidth: 0.58,
    bandHeight: 0.2,
    spireCount: 5,
    maxSpireHeight: 0.6,
  },
  rival_necromancer: {
    tier: 'coronet',
    crownScale: 0.92,
    bandWidth: 0.46,
    bandHeight: 0.13,
    spireCount: 3,
    maxSpireHeight: 0.28,
  },
  arcane_archmage: {
    tier: 'coronet',
    crownScale: 0.98,
    bandWidth: 0.5,
    bandHeight: 0.14,
    spireCount: 5,
    maxSpireHeight: 0.3,
  },
  king: {
    tier: 'sovereign',
    crownScale: 1.52,
    bandWidth: 0.58,
    bandHeight: 0.18,
    spireCount: 5,
    maxSpireHeight: 0.5,
  },
  king_fire: {
    tier: 'sovereign',
    crownScale: 1.56,
    bandWidth: 0.6,
    bandHeight: 0.19,
    spireCount: 5,
    maxSpireHeight: 0.52,
  },
  king_ice: {
    tier: 'sovereign',
    crownScale: 1.58,
    bandWidth: 0.6,
    bandHeight: 0.19,
    spireCount: 5,
    maxSpireHeight: 0.52,
  },
  king_lightning: {
    tier: 'sovereign',
    crownScale: 1.54,
    bandWidth: 0.6,
    bandHeight: 0.19,
    spireCount: 5,
    maxSpireHeight: 0.52,
  },
  omniking: {
    tier: 'giant_omnicrown',
    crownScale: 2.38,
    bandWidth: 0.88,
    bandHeight: 0.28,
    spireCount: 7,
    maxSpireHeight: 0.92,
  },
};

/**
 * Pure deterministic selector for the Dragon Arrival Cutscene victim:
 * targets one of the PLAYER'S HORDE skeletons (never the Necromancer and never permanently
 * deleting persistent Golem/Apprentice/Dragon lieutenants in a scripted intro).
 * Returns null if the player currently has no living skeletons inside the arena.
 */
export function pickDragonIntroHordeVictimId<
  T extends {
    id: number;
    kind: UnitKind;
    faction: Faction;
    dead: boolean;
    x: number;
    z: number;
  },
>(units: readonly T[], maxArenaDist: number): number | null {
  const priority: Partial<Record<UnitKind, number>> = {
    skeleton: 0,
    skeleton_archer: 1,
    skeleton_healer: 2,
    skeleton_brute: 3,
    skeleton_mage: 4,
  };

  let bestId: number | null = null;
  let bestScore = Infinity;

  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    if (u.dead || u.faction !== 'player') continue;
    const prio = priority[u.kind];
    if (prio === undefined) continue;
    const dist = Math.hypot(u.x, u.z);
    if (dist > maxArenaDist) continue;
    const score = prio * 20 + dist;
    if (score < bestScore) {
      bestScore = score;
      bestId = u.id;
    }
  }
  return bestId;
}

/**
 * Computes an unobstructed boss spawn point that is BOTH:
 * 1) Strictly inside the structure-free open arena clearing (radius <= arenaRadius - 7.0)
 *    and biased away from the (+x, +z) isometric camera foreground so NO perimeter cottages,
 *    trees, windmills, watchtowers, or castle walls ever block the camera's view of the boss.
 * 2) Maximally distant ("further away") from the player's current position (>= 15m away).
 */
export function computeClearBossSpawnPos(
  arenaRadius: number,
  playerX: number,
  playerZ: number,
  jitterRad = 0
): { x: number; z: number } {
  const clearRadius = Math.max(12, arenaRadius - 7.2); // 24.8m inside 32m arena -> 7+ meters clear of all perimeter structures!
  // Isometric camera sits at (+26, +31, +26); angles in the back hemisphere (-x / -z) have zero foreground structures
  const candidateAngles = [
    -Math.PI * 0.75, // straight back-center (-x, -z)
    -Math.PI * 0.92, // upper-left (-x, slight -z)
    -Math.PI * 0.58, // upper-right (slight -x, -z)
    Math.PI * 0.88,  // far left (-x, slight +z)
    -Math.PI * 0.38, // far right (+x, -z)
  ];

  let bestX = Math.cos(-Math.PI * 0.75) * clearRadius;
  let bestZ = Math.sin(-Math.PI * 0.75) * clearRadius;
  let bestScore = -Infinity;

  for (const baseA of candidateAngles) {
    const a = baseA + jitterRad;
    const cx = Math.cos(a) * clearRadius;
    const cz = Math.sin(a) * clearRadius;
    const distToPlayer = Math.hypot(cx - playerX, cz - playerZ);
    // Favor points far from the player AND well clear of the (+x, +z) foreground edge
    const camClarityBonus = -(cx + cz) * 0.22;
    const score = distToPlayer + camClarityBonus;
    if (score > bestScore) {
      bestScore = score;
      bestX = cx;
      bestZ = cz;
    }
  }

  return { x: bestX, z: bestZ };
}

/**
 * Pure deterministic phase calculator for the Dragon Fly-In, Landing & NPC Roasting Cutscene:
 * 1. 'fly_in' — Dragon swoops in from high off-screen toward the arena landing zone
 * 2. 'land'   — Heavy seismic touchdown shockwave; dragon locks onto a panicked NPC victim
 * 3. 'roast'  — Dragon blasts a sustained elemental breath stream, roasting the NPC to ash
 * 4. 'roar'   — Dragon rears up and turns toward the Necromancer before battle resumes
 */
export function computeDragonArrivalPhase(elapsedSec: number): DragonArrivalPhaseState {
  const { flyInSec, landSec, roastSec, roarSec } = DRAGON_ARRIVAL_PHASES;
  const totalDuration = DRAGON_ARRIVAL_TOTAL_SEC;
  const t = Math.max(0, elapsedSec);

  if (t < flyInSec) {
    const progress = Math.min(1, t / flyInSec);
    return {
      phase: 'fly_in',
      progress,
      totalDuration,
      dragonY: 14.5 * Math.pow(1 - progress, 1.65),
      pitchRad: 0.42 * (1 - progress),
      wingFlapFreq: 9.5,
      roasting: false,
    };
  }

  const landEnd = flyInSec + landSec;
  if (t < landEnd) {
    const progress = Math.min(1, (t - flyInSec) / landSec);
    return {
      phase: 'land',
      progress,
      totalDuration,
      dragonY: 0,
      pitchRad: -0.14 * Math.sin(progress * Math.PI),
      wingFlapFreq: 5.2,
      roasting: false,
    };
  }

  const roastEnd = landEnd + roastSec;
  if (t < roastEnd) {
    const progress = Math.min(1, (t - landEnd) / roastSec);
    return {
      phase: 'roast',
      progress,
      totalDuration,
      dragonY: 0,
      pitchRad: 0.08,
      wingFlapFreq: 6.4,
      roasting: true,
    };
  }

  if (t < totalDuration) {
    const progress = Math.min(1, (t - roastEnd) / roarSec);
    return {
      phase: 'roar',
      progress,
      totalDuration,
      dragonY: 0,
      pitchRad: -0.18 * Math.sin(progress * Math.PI),
      wingFlapFreq: 7.4,
      roasting: false,
    };
  }

  return {
    phase: 'done',
    progress: 1,
    totalDuration,
    dragonY: 0,
    pitchRad: 0,
    wingFlapFreq: 6.0,
    roasting: false,
  };
}

/**
 * Bone Shield rules: persists indefinitely until broken by incoming damage (no timer expiry).
 * Immortal Aegis Rank 3 Ultimate adds bonus Shield HP and continuously regenerates Shield HP while active.
 */
export const BONE_SHIELD_BASE_HP = 85;
export const BONE_SHIELD_ULT_BONUS_HP = 50;
export const BONE_SHIELD_ULT_REGEN_PER_SEC = 10;

export function computeBoneShieldMaxHp(
  maxHpBonus: number,
  shieldHpBonus: number,
  shieldTalentRank = 0,
  baseHp = BONE_SHIELD_BASE_HP
): number {
  const ultBonus = shieldTalentRank >= 3 ? BONE_SHIELD_ULT_BONUS_HP : 0;
  return Math.max(1, Math.round(baseHp + maxHpBonus * 0.4 + shieldHpBonus + ultBonus));
}

export function stepBoneShieldTick(
  shieldHp: number,
  shieldMaxHp: number,
  dt: number,
  shieldTalentRank = 0
): number {
  if (shieldHp <= 0) return 0;
  if (shieldTalentRank >= 3) {
    return Math.min(shieldMaxHp, shieldHp + BONE_SHIELD_ULT_REGEN_PER_SEC * Math.max(0, dt));
  }
  return shieldHp;
}

export interface BoneShieldDamageResult {
  shieldHpAfter: number;
  absorbed: number;
  remainingDamage: number;
  broke: boolean;
}

export function applyDamageToBoneShield(
  shieldHp: number,
  rawDamage: number
): BoneShieldDamageResult {
  if (shieldHp <= 0 || rawDamage <= 0) {
    return {
      shieldHpAfter: Math.max(0, shieldHp),
      absorbed: 0,
      remainingDamage: Math.max(0, rawDamage),
      broke: false,
    };
  }
  const absorbed = Math.min(shieldHp, rawDamage);
  const shieldHpAfter = Math.max(0, shieldHp - absorbed);
  const remainingDamage = Math.max(0, rawDamage - absorbed);
  return {
    shieldHpAfter,
    absorbed,
    remainingDamage,
    broke: shieldHpAfter <= 0,
  };
}
