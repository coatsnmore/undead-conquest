import type { Difficulty, Faction, SkeletonKind, UnitKind } from '../types';

export interface SkeletonBreakdown {
  basic: number;
  archer: number;
  healer: number;
  brute: number;
}

export type RoyalGoldAlert = 'none' | 'mobilized' | 'bounty';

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
  if (royalGold >= 75) return 'bounty';
  if (royalGold >= 50) return 'mobilized';
  return 'none';
}

export function computeUnitScaling(params: {
  faction: Faction;
  difficulty: Difficulty;
  realmLevel: number;
  nodeTier: number | null;
  royalGold: number;
  isCampaign: boolean;
}): { hpMult: number; dmgMult: number } {
  const isHostile = params.faction === 'enemy' || params.faction === 'wild';
  if (!isHostile) return { hpMult: 1, dmgMult: 1 };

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

export function getBossDialogue(kind: UnitKind, bossName: string): BossDialogueInfo {
  switch (kind) {
    case 'dragon_fire':
      return {
        role: 'Fire Dragon Boss',
        quote: `"Kneel before ${bossName}, little bone-mage — your legion shall be cinders before dawn!"`,
        colorHex: 0xff6b24,
        colorCss: '#ff8a47',
      };
    case 'dragon_ice':
      return {
        role: 'Ice Dragon Boss',
        quote: `"Centuries of frost sleep beneath my wings. Let your dead bones shatter in eternal winter!"`,
        colorHex: 0x6ec9f0,
        colorCss: '#7ce8ff',
      };
    case 'dragon_lightning':
      return {
        role: 'Storm Dragon Boss',
        quote: `"The sky obeys my voice, necromancer! Come taste the wrath of a thousand storms!"`,
        colorHex: 0xc094ff,
        colorCss: '#cfa6ff',
      };
    case 'king_fire':
      return {
        role: 'Fire Sovereign',
        quote: `"My crown was forged in hellfire! I shall burn every last skeleton back into ash!"`,
        colorHex: 0xff5a24,
        colorCss: '#ff7b47',
      };
    case 'king_ice':
      return {
        role: 'Frost Sovereign',
        quote: `"No grave-born rabble breaches my frozen citadel. Witness the stillness of absolute cold!"`,
        colorHex: 0x6ec9f0,
        colorCss: '#7ce8ff',
      };
    case 'king_lightning':
      return {
        role: 'Storm Sovereign',
        quote: `"You dare challenge the Storm Throne? My thunder will unmake your dark craft!"`,
        colorHex: 0xb78cff,
        colorCss: '#cfa6ff',
      };
    case 'omniking':
      return {
        role: 'Final Boss · Level 10',
        quote: `"Ten realms have burned, yet Fire, Ice, and Storm all bow to ME. Face the Omniking!"`,
        colorHex: 0xffe07a,
        colorCss: '#ffe07a',
      };
    case 'arcane_archmage':
      return {
        role: 'Rare Temple Archmage · Uprising',
        quote: `"Your own dead shall tear you apart, usurper! Rise against your master — UPRISING!"`,
        colorHex: 0xdf58ff,
        colorCss: '#df78ff',
      };
    case 'rival_necromancer':
      return {
        role: 'Rival Necromancer · Special Boss',
        quote: `"There is room for only one Sovereign of Bones! My crimson legion and forbidden spells shall unmake you, ${bossName} commands it!"`,
        colorHex: 0xff3864,
        colorCss: '#ff4d6d',
      };
    case 'squirrel_king':
      return {
        role: 'Squirrel King · Canopy Sovereign',
        quote: `"CHITTER! The canopy belongs to ${bossName}! As long as I draw breath, a thousand claws shall rain from the boughs!"`,
        colorHex: 0xffb824,
        colorCss: '#ffd166',
      };
    default:
      return {
        role: 'Town Champion',
        quote: `"This town will not fall to the dead! By steel and oath, ${bossName} ends your march here!"`,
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
export const TOWN_TELEPORT_ARRIVE_SEC = 1.5;

/**
 * Pure deterministic phase calculator for the 2-phase Town-to-Town Horde Teleportation animation:
 * - 'depart': Necromancer & horde spiral into an arcane portal in the previous arena
 * - 'arrive': Arena swaps to the next town and the Necromancer + horde materialize from portal beams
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

/**
 * Tuning constants for Friendly Undead Dragon Lieutenants' Sky-Swoop Fly-Dash ability.
 */
export const ALLY_DRAGON_FLY_DASH = {
  durationSec: 0.78,
  cooldownSec: 7.2,
  minRange: 5.5,
  maxRange: 17.5,
  peakAltitude: 3.4,
  impactRadius: 4.4,
  damageMult: 1.55,
  trailDamageMult: 0.55,
} as const;

/**
 * Pure deterministic aerial trajectory curve for a Friendly Dragon's Fly-Dash swoop:
 * rises smoothly to peakAltitude mid-flight, noses upward on takeoff and downward on slam.
 */
export function computeFlyDashArc(progress: number): {
  altitude: number;
  pitchRad: number;
  wingFlapRate: number;
} {
  const p = Math.max(0, Math.min(1, progress));
  return {
    altitude: Math.sin(p * Math.PI) * ALLY_DRAGON_FLY_DASH.peakAltitude,
    pitchRad: -Math.cos(p * Math.PI) * 0.34,
    wingFlapRate: 12.5,
  };
}

/**
 * Tuning constants for Rogue Intruder Dragons (Special Event: Dragon Egg Intrusion):
 * Significantly tougher than standard lair dragons, faster special cadence, and armed
 * with a colossal 10.2m telegraphed Cataclysm AoE affecting both player & townsfolk.
 */
export const ROGUE_DRAGON_TUNING = {
  hpMult: 1.38,
  damageMult: 1.24,
  speedMult: 1.12,
  specialCooldownScale: 0.82,
  megaAoeRadius: 10.2,
  megaAoeDelaySec: 1.55,
  megaAoeDamageMult: 1.48,
  goldBounty: 95,
} as const;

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
