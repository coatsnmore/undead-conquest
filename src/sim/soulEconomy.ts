import type { UnitKind } from '../types';

/**
 * Soul Resource & Horde Upkeep Economy:
 * - Enemies drop collectible 3D Souls on death instead of silent auto-siphoning from across the map.
 * - Picking up Souls fills the Soul Meter AND triggers Soul Siphon HP heal + Mana restore.
 * - Raising a skeleton from a corpse costs Souls (beyond just needing a corpse).
 * - Maintaining a large active horde draws continuous Soul Upkeep; running dry causes excess
 *   skeletons to lose tether HP so players must actively harvest souls to sustain their army.
 */
export const SOUL_ECONOMY = {
  baseMaxSouls: 22,
  maxSoulsPerCap: 0.65,
  startSoulRatio: 0.45,
  raiseSkeletonCost: 1.5,
  freeSkeletonGrace: 5,
  upkeepPerExcessSkeletonSec: 0.14,
  freeLieutenantGrace: 1,
  upkeepPerExcessLieutenantSec: 0.28,
  starveDamagePerSec: 3.6,
  soulPickupRadius: 1.7,
  soulMagnetRadius: 4.8,
  soulMagnetSpeed: 10.5,
  soulLifetimeSec: 22.0,
  soulManaRestorePerPoint: 2.5,
  soulOverflowShieldPerPoint: 10,
} as const;

export const MINION_DEATH_ANIM_DURATION_SEC = 1.2;

export function computeMaxSouls(skeletonCap: number): number {
  return Math.max(18, Math.round(SOUL_ECONOMY.baseMaxSouls + skeletonCap * SOUL_ECONOMY.maxSoulsPerCap));
}

export function computeStartingSouls(skeletonCap: number): number {
  return Math.max(8, Math.round(computeMaxSouls(skeletonCap) * SOUL_ECONOMY.startSoulRatio));
}

/**
 * Soul value dropped when an enemy is slain.
 */
export function getEnemySoulDropValue(kind: UnitKind, isBoss = false): number {
  if (isBoss) return 6;
  if (kind === 'giant' || kind === 'bear' || kind === 'rival_necromancer' || kind === 'champion') {
    return 3;
  }
  if (kind === 'knight' || kind === 'mage' || kind === 'cleric' || kind === 'flying_demon') {
    return 2;
  }
  return 1;
}

/**
 * Spirit Taproot (Roots/Horde Talent) Spirit cost multiplier:
 * - Rank 0: 100% cost (1.0×)
 * - Rank 1 (Tier I): 50% as much Spirit needed (-50%, 0.50×)
 * - Rank 2 (Tier II): 25% as much Spirit needed (-75%, 0.25×)
 */
export function computeSpiritRootsCostMultiplier(spiritRootsRank = 0): number {
  if (spiritRootsRank >= 2) return 0.25;
  if (spiritRootsRank >= 1) return 0.5;
  return 1.0;
}

/**
 * Computes the Spirit (Souls) cost to raise/replenish a skeleton from a corpse,
 * factoring in the Spirit Taproot 2-tier root talent (-50% at Tier I, -75% at Tier II).
 */
export function computeHordeReplenishSpiritCost(spiritRootsRank = 0): number {
  return +(SOUL_ECONOMY.raiseSkeletonCost * computeSpiritRootsCostMultiplier(spiritRootsRank)).toFixed(4);
}

/**
 * Computes continuous Soul upkeep per second for maintaining the current undead horde.
 * First 5 skeletons and first 1 lieutenant are free; larger swarms demand active soul harvesting!
 * Spirit Taproot cuts upkeep by 50% at Tier I and 75% at Tier II.
 */
export function computeHordeSoulUpkeepPerSec(
  skeletonCount: number,
  lieutenantCount: number,
  spiritRootsRank = 0
): number {
  const excessSkels = Math.max(0, skeletonCount - SOUL_ECONOMY.freeSkeletonGrace);
  const excessLts = Math.max(0, lieutenantCount - SOUL_ECONOMY.freeLieutenantGrace);
  const baseUpkeep =
    excessSkels * SOUL_ECONOMY.upkeepPerExcessSkeletonSec +
    excessLts * SOUL_ECONOMY.upkeepPerExcessLieutenantSec;
  return +(baseUpkeep * computeSpiritRootsCostMultiplier(spiritRootsRank)).toFixed(3);
}

export interface SoulMeterStepResult {
  soulsAfter: number;
  upkeepPerSec: number;
  starving: boolean;
}

/**
 * Advances the Soul Meter by `dt` given current horde upkeep.
 * Returns `starving = true` when the Soul Meter is empty while excess horde upkeep is nonzero.
 */
export function stepSoulMeterUpkeep(
  currentSouls: number,
  maxSouls: number,
  skeletonCount: number,
  lieutenantCount: number,
  dt: number,
  spiritRootsRank = 0
): SoulMeterStepResult {
  const upkeepPerSec = computeHordeSoulUpkeepPerSec(skeletonCount, lieutenantCount, spiritRootsRank);
  const next = Math.max(0, Math.min(maxSouls, currentSouls - upkeepPerSec * Math.max(0, dt)));
  return {
    soulsAfter: next,
    upkeepPerSec,
    starving: next <= 0.001 && upkeepPerSec > 0,
  };
}

/**
 * Whether the player can raise a corpse into a new Skeleton (requires cap space AND sufficient Souls).
 */
export function canRaiseCorpseWithSouls(
  skeletonCount: number,
  skeletonCap: number,
  currentSouls: number,
  spiritRootsRank = 0
): boolean {
  const cost = computeHordeReplenishSpiritCost(spiritRootsRank);
  return skeletonCount < skeletonCap && currentSouls >= cost;
}

/**
 * Applies a collected dropped Soul to the Soul Meter; any overflow Souls when the Soul Meter
 * is full regenerate the player's Bone Shield HP up to `maxShieldHp`!
 */
export function computeSoulOverflowShieldGain(
  currentSouls: number,
  maxSouls: number,
  pickedSoulValue: number,
  currentShieldHp: number,
  maxShieldHp: number
): {
  soulsAfter: number;
  overflowSouls: number;
  shieldHpAfter: number;
  shieldGained: number;
} {
  const safeVal = Math.max(0, pickedSoulValue);
  const rawTotal = currentSouls + safeVal;
  const soulsAfter = Math.min(maxSouls, rawTotal);
  const overflowSouls = Math.max(0, rawTotal - maxSouls);
  if (overflowSouls <= 0 || maxShieldHp <= 0 || currentShieldHp >= maxShieldHp) {
    return {
      soulsAfter,
      overflowSouls,
      shieldHpAfter: currentShieldHp,
      shieldGained: 0,
    };
  }
  const potential = overflowSouls * SOUL_ECONOMY.soulOverflowShieldPerPoint;
  const shieldHpAfter = Math.min(maxShieldHp, currentShieldHp + potential);
  return {
    soulsAfter,
    overflowSouls,
    shieldHpAfter,
    shieldGained: +(shieldHpAfter - currentShieldHp).toFixed(3),
  };
}

/**
 * Advances a dropped enemy Soul pickup toward the Necromancer when within magnet range.
 */
export function stepEnemySoulDrop(
  drop: { x: number; z: number; age: number; maxAge: number },
  playerX: number,
  playerZ: number,
  dt: number
): { x: number; z: number; pulling: boolean; collected: boolean; expired: boolean } {
  const nextAge = drop.age + Math.max(0, dt);
  const dx = playerX - drop.x;
  const dz = playerZ - drop.z;
  const dist = Math.hypot(dx, dz);

  if (dist <= SOUL_ECONOMY.soulPickupRadius) {
    return { x: playerX, z: playerZ, pulling: true, collected: true, expired: false };
  }

  if (dist <= SOUL_ECONOMY.soulMagnetRadius) {
    const step = Math.min(dist, SOUL_ECONOMY.soulMagnetSpeed * Math.max(0, dt));
    const nx = drop.x + (dx / Math.max(0.0001, dist)) * step;
    const nz = drop.z + (dz / Math.max(0.0001, dist)) * step;
    const rem = Math.hypot(playerX - nx, playerZ - nz);
    return {
      x: nx,
      z: nz,
      pulling: true,
      collected: rem <= SOUL_ECONOMY.soulPickupRadius * 0.7,
      expired: false,
    };
  }

  return {
    x: drop.x,
    z: drop.z,
    pulling: false,
    collected: false,
    expired: nextAge >= drop.maxAge,
  };
}

export interface MinionSoulFadeSample {
  progress: number;
  done: boolean;
  /** Minion body collapses downward quickly (1 -> 0.08) and tips backward */
  bodyScaleY: number;
  bodyTiltRad: number;
  bodyOpacity: number;
  /** Spectral soul phantom rises upward from the fallen minion and fades away */
  soulY: number;
  soulOpacity: number;
  soulDriftRad: number;
  soulScale: number;
}

/**
 * Pure animation curve for a dying horde minion crumbling while its glowing soul rises and fades away.
 */
export function evaluateMinionSoulFade(elapsedSec: number): MinionSoulFadeSample {
  const dur = MINION_DEATH_ANIM_DURATION_SEC;
  const p = Math.max(0, Math.min(1, elapsedSec / dur));
  const done = elapsedSec >= dur;

  const collapseT = Math.min(1, p / 0.48);
  const bodyScaleY = Math.max(0.06, 1 - collapseT * 0.94);
  const bodyTiltRad = -collapseT * 1.15;
  const bodyOpacity = Math.max(0, 1 - Math.min(1, p / 0.58));

  const soulEase = 1 - Math.pow(1 - p, 1.6);
  const soulY = 0.65 + soulEase * 2.75;
  const soulOpacity = p < 0.15 ? (p / 0.15) * 0.92 : Math.max(0, 0.92 * (1 - (p - 0.15) / 0.85));
  const soulDriftRad = p * Math.PI * 2.2;
  const soulScale = 0.85 + Math.sin(p * Math.PI) * 0.45;

  return {
    progress: p,
    done,
    bodyScaleY,
    bodyTiltRad,
    bodyOpacity,
    soulY,
    soulOpacity,
    soulDriftRad,
    soulScale,
  };
}

/**
 * Deterministic / randomized selector adding flying 3D skulls to random Magic Missile shots.
 * Single bolts have a 45% skull chance; multi-bolt volleys guarantee at least one skull shot.
 */
export function shouldMissileBeSkull(
  shotIndex: number,
  totalBolts: number,
  rng: () => number = Math.random
): boolean {
  if (totalBolts >= 2 && shotIndex === Math.floor(totalBolts / 2)) {
    return rng() < 0.75;
  }
  return rng() < 0.45;
}
