import type { UnitKind } from '../types';
import { getBiomeVariantSpec } from './biomeVariants';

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
  soulPriorityHealBase: 10,
  soulPriorityHealSiphonMult: 3,
  soulMeterHealDrainPerSec: 3.5,
} as const;

export const MINION_DEATH_ANIM_DURATION_SEC = 1.2;

export function computeMaxSouls(skeletonCap: number, soulMeterUpgradeBonus = 0): number {
  return (
    Math.max(18, Math.round(SOUL_ECONOMY.baseMaxSouls + skeletonCap * SOUL_ECONOMY.maxSoulsPerCap)) +
    Math.max(0, Math.round(soulMeterUpgradeBonus))
  );
}

export const RIVAL_SOUL_STEAL_TUNING = {
  cooldownSec: 7.5,
  soulsDrainedBase: 2.5,
  soulsDrainedPerSkeleton: 0.25,
  maxSoulsDrainedPerCast: 5.0,
  soulMeterUpgradePerSteal: 4,
  maxSoulMeterUpgradeBonus: 32,
  rivalDamageBuffPerSteal: 5,
} as const;

/**
 * Pure rule for enemy necromancers stealing horde magic from the player & active skeletons:
 * drains stored Souls from the player while permanently stretching & upgrading the Soul Meter capacity!
 */
export function applyRivalHordeMagicSteal(params: {
  currentSouls: number;
  currentUpgradeBonus: number;
  livingSkeletonCount: number;
}): {
  soulsStolen: number;
  newSouls: number;
  upgradeBonusGain: number;
  newUpgradeBonus: number;
  rivalDamageBuff: number;
} {
  const rawDrain = Math.min(
    RIVAL_SOUL_STEAL_TUNING.maxSoulsDrainedPerCast,
    RIVAL_SOUL_STEAL_TUNING.soulsDrainedBase +
      Math.max(0, params.livingSkeletonCount) * RIVAL_SOUL_STEAL_TUNING.soulsDrainedPerSkeleton
  );
  const soulsStolen = Math.min(Math.max(0, params.currentSouls), rawDrain);
  const newSouls = Math.max(0, params.currentSouls - soulsStolen);
  const currentBonus = Math.max(0, Math.round(params.currentUpgradeBonus));
  const remainingRoom = Math.max(0, RIVAL_SOUL_STEAL_TUNING.maxSoulMeterUpgradeBonus - currentBonus);
  const upgradeBonusGain = Math.min(remainingRoom, RIVAL_SOUL_STEAL_TUNING.soulMeterUpgradePerSteal);
  return {
    soulsStolen,
    newSouls,
    upgradeBonusGain,
    newUpgradeBonus: currentBonus + upgradeBonusGain,
    rivalDamageBuff: RIVAL_SOUL_STEAL_TUNING.rivalDamageBuffPerSteal,
  };
}

export function computeStartingSouls(skeletonCap: number): number {
  return Math.max(8, Math.round(computeMaxSouls(skeletonCap) * SOUL_ECONOMY.startSoulRatio));
}

export type EnemySoulTier = 'basic' | 'elite' | 'miniboss' | 'boss';
export type EnemySoulShape = 'wisp' | 'crystal' | 'crown_orb' | 'sovereign_core';

export const SOUL_TIER_VALUES: Record<EnemySoulTier, number> = {
  basic: 1,
  elite: 3,
  miniboss: 5,
  boss: 9,
};

export interface EnemySoulDropSpec {
  tier: EnemySoulTier;
  value: number;
  shape: EnemySoulShape;
  primaryHex: number;
  secondaryHex: number;
  cssColor: string;
  scale: number;
}

/**
 * Classifies any enemy kind into the 4-tier Soul recovery ladder:
 * basic (1) < elite (3) < miniboss (5) < boss (9).
 */
export function getEnemySoulTier(kind: UnitKind, isBoss = false): EnemySoulTier {
  if (
    isBoss ||
    kind === 'champion' ||
    kind === 'squirrel_king' ||
    kind === 'goblin_king' ||
    kind === 'two_headed_ogre' ||
    kind === 'hill_giant_king' ||
    kind === 'lion_king' ||
    kind === 'abyssal_demon' ||
    kind === 'arcane_archmage' ||
    kind === 'dragon_fire' ||
    kind === 'dragon_ice' ||
    kind === 'dragon_lightning' ||
    kind === 'king' ||
    kind === 'king_fire' ||
    kind === 'king_ice' ||
    kind === 'king_lightning' ||
    kind === 'omniking'
  ) {
    return 'boss';
  }
  if (
    kind === 'bear' ||
    kind === 'bear_king' ||
    kind === 'raccoon_king' ||
    kind === 'lightning_eagle' ||
    kind === 'yeti' ||
    kind === 'ogre' ||
    kind === 'orc' ||
    kind === 'hydra' ||
    kind === 'elephant' ||
    kind === 'earth_elemental' ||
    kind === 'rival_necromancer'
  ) {
    return 'miniboss';
  }
  if (
    kind === 'giant' ||
    kind === 'knight' ||
    kind === 'mage' ||
    kind === 'cleric' ||
    kind === 'crossbowman' ||
    kind === 'flying_demon' ||
    kind === 'fire_elemental' ||
    kind === 'polar_bear' ||
    kind === 'spider' ||
    kind === 'troll' ||
    kind === 'gryphon' ||
    kind === 'gargoyle' ||
    kind === 'bison' ||
    kind === 'lion' ||
    kind === 'plains_shaman' ||
    kind === 'hell_hound'
  ) {
    return 'elite';
  }
  const variant = getBiomeVariantSpec(kind);
  if (variant) {
    return variant.tierWeight;
  }
  return 'basic';
}

/**
 * Returns full thematic color, unique 3D shape, scale, and Soul recovery value for any defeated enemy,
 * strictly graded basic < elite < miniboss < boss and visually themed to the character!
 */
export function getEnemySoulDropSpec(kind: UnitKind, isBoss = false): EnemySoulDropSpec {
  const tier = getEnemySoulTier(kind, isBoss);
  const value = SOUL_TIER_VALUES[tier];
  const shape: EnemySoulShape =
    tier === 'boss'
      ? 'sovereign_core'
      : tier === 'miniboss'
        ? 'crown_orb'
        : tier === 'elite'
          ? 'crystal'
          : 'wisp';
  const scale =
    tier === 'boss' ? 1.62 : tier === 'miniboss' ? 1.36 : tier === 'elite' ? 1.12 : 0.86;

  // Character-thematic color palette layered onto the tier identity!
  if (kind === 'king_fire' || kind === 'dragon_fire' || kind === 'fire_elemental' || kind === 'hydra' || kind === 'flying_demon' || kind === 'imp') {
    return { tier, value, shape, primaryHex: 0xff6b24, secondaryHex: 0xffd166, cssColor: '#ff8a47', scale };
  }
  if (kind === 'king_ice' || kind === 'dragon_ice' || kind === 'yeti' || kind === 'polar_bear') {
    return { tier, value, shape, primaryHex: 0x7ce8ff, secondaryHex: 0xe6fbff, cssColor: '#7ce8ff', scale };
  }
  if (kind === 'king_lightning' || kind === 'dragon_lightning' || kind === 'lightning_eagle') {
    return { tier, value, shape, primaryHex: 0xb78cff, secondaryHex: 0x8af0ff, cssColor: '#cfa6ff', scale };
  }
  if (kind === 'goblin_king' || kind === 'ogre' || kind === 'two_headed_ogre' || kind === 'goblin') {
    return { tier, value, shape, primaryHex: kind === 'two_headed_ogre' ? 0xff7c38 : tier === 'boss' ? 0xffd147 : 0x76b843, secondaryHex: 0xffd166, cssColor: kind === 'two_headed_ogre' ? '#ff9457' : tier === 'boss' ? '#ffd166' : '#8fd458', scale };
  }
  if (kind === 'lion_king' || kind === 'lion' || kind === 'bison' || kind === 'elephant' || kind === 'plains_shaman' || kind === 'zebra' || kind === 'monkey') {
    return { tier, value, shape, primaryHex: kind === 'lion_king' ? 0xffc83d : 0xd99b43, secondaryHex: 0xffe494, cssColor: kind === 'lion_king' ? '#ffd166' : '#e6b86a', scale };
  }
  if (kind === 'hill_giant_king' || kind === 'gryphon') {
    return { tier, value, shape, primaryHex: kind === 'hill_giant_king' ? 0xd8be8c : 0xd69e46, secondaryHex: 0xf7e7c4, cssColor: kind === 'hill_giant_king' ? '#e2cba0' : '#f0c06d', scale };
  }
  if (kind === 'gargoyle') {
    return { tier, value, shape, primaryHex: 0x9ca4b4, secondaryHex: 0xffb84d, cssColor: '#c7d0e0', scale };
  }
  if (kind === 'squirrel_king' || kind === 'bear_king' || kind === 'raccoon_king' || kind === 'orc' || kind === 'troll' || kind === 'bear' || kind === 'wolf' || kind === 'squirrel' || kind === 'snake' || kind === 'spider' || kind === 'lumberjack') {
    return { tier, value, shape, primaryHex: tier === 'basic' ? 0x78e08f : kind === 'spider' ? 0x52d681 : 0xffc83d, secondaryHex: 0x8df078, cssColor: tier === 'basic' ? '#78e08f' : '#ffd166', scale };
  }
  if (kind === 'rival_necromancer') {
    return { tier, value, shape, primaryHex: 0xff3864, secondaryHex: 0xdf78ff, cssColor: '#ff5c82', scale };
  }
  if (kind === 'arcane_archmage' || kind === 'mage' || kind === 'bat') {
    return { tier, value, shape, primaryHex: 0xdf78ff, secondaryHex: 0x9cf0ff, cssColor: '#df78ff', scale };
  }
  if (kind === 'omniking' || kind === 'king') {
    return { tier, value, shape, primaryHex: 0xffe07a, secondaryHex: 0xffffff, cssColor: '#ffe07a', scale };
  }
  if (tier === 'boss') {
    return { tier, value, shape, primaryHex: 0xff5252, secondaryHex: 0xffd166, cssColor: '#ff7675', scale };
  }
  if (tier === 'miniboss') {
    return { tier, value, shape, primaryHex: 0xffb830, secondaryHex: 0xffe89e, cssColor: '#ffd166', scale };
  }
  if (tier === 'elite') {
    return { tier, value, shape, primaryHex: 0x9b6eff, secondaryHex: 0xd9b8ff, cssColor: '#c094ff', scale };
  }
  return { tier, value, shape, primaryHex: 0x56f0c8, secondaryHex: 0xc2fff0, cssColor: '#6df2cf', scale };
}

/**
 * Soul value dropped when an enemy is slain (basic=1 < elite=3 < miniboss=5 < boss=9).
 */
export function getEnemySoulDropValue(kind: UnitKind, isBoss = false): number {
  return getEnemySoulDropSpec(kind, isBoss).value;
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
 * Whether the player can raise a corpse into a new Skeleton:
 * requires cap space, sufficient Souls, AND the player must not currently need Souls to heal first!
 */
export function canRaiseCorpseWithSouls(
  skeletonCount: number,
  skeletonCap: number,
  currentSouls: number,
  spiritRootsRank = 0,
  playerNeedsHealing = false
): boolean {
  if (playerNeedsHealing) return false;
  const cost = computeHordeReplenishSpiritCost(spiritRootsRank);
  return skeletonCount < skeletonCap && currentSouls >= cost;
}

/**
 * Computes HP healed per 1.0 Soul point when Souls prioritize healing an injured Necromancer first.
 */
export function computeSoulHealPerPoint(soulSiphonHeal: number): number {
  return Math.max(
    SOUL_ECONOMY.soulPriorityHealBase,
    Math.max(0, soulSiphonHeal) * SOUL_ECONOMY.soulPriorityHealSiphonMult
  );
}

export interface SoulPickupAllocationResult {
  hpAfter: number;
  hpGained: number;
  soulsSpentOnHeal: number;
  soulsAddedToMeter: number;
  soulsAfter: number;
  overflowSouls: number;
  shieldHpAfter: number;
  shieldGained: number;
}

/**
 * Resolves picking up a dropped Soul orb with Heal-First priority:
 * 1. If the Necromancer is injured (`playerHp < playerMaxHp`), collected Souls heal the player FIRST.
 * 2. Any leftover Souls after reaching full HP flow into the Soul Meter (for summoning/sustaining horde).
 * 3. If the Soul Meter is already full, overflow Souls regenerate Bone Shield HP up to `maxShieldHp`.
 */
export function resolveSoulPickupAllocation(params: {
  playerHp: number;
  playerMaxHp: number;
  currentSouls: number;
  maxSouls: number;
  pickedSoulValue: number;
  soulSiphonHeal: number;
  currentShieldHp: number;
  maxShieldHp: number;
}): SoulPickupAllocationResult {
  const safeVal = Math.max(0, params.pickedSoulValue);
  const missingHp = Math.max(0, params.playerMaxHp - params.playerHp);
  const healPerSoul = computeSoulHealPerPoint(params.soulSiphonHeal);

  let soulsSpentOnHeal = 0;
  let hpGained = 0;
  if (missingHp > 0.001 && safeVal > 0) {
    const soulsNeeded = missingHp / healPerSoul;
    soulsSpentOnHeal = Math.min(safeVal, soulsNeeded);
    hpGained = Math.min(missingHp, soulsSpentOnHeal * healPerSoul);
  }

  const hpAfter = Math.min(params.playerMaxHp, params.playerHp + hpGained);
  const soulsForMeter = Math.max(0, safeVal - soulsSpentOnHeal);
  const meterRes = computeSoulOverflowShieldGain(
    params.currentSouls,
    params.maxSouls,
    soulsForMeter,
    params.currentShieldHp,
    params.maxShieldHp
  );

  return {
    hpAfter,
    hpGained: +hpGained.toFixed(3),
    soulsSpentOnHeal: +soulsSpentOnHeal.toFixed(4),
    soulsAddedToMeter: +Math.max(0, meterRes.soulsAfter - params.currentSouls).toFixed(4),
    soulsAfter: meterRes.soulsAfter,
    overflowSouls: meterRes.overflowSouls,
    shieldHpAfter: meterRes.shieldHpAfter,
    shieldGained: meterRes.shieldGained,
  };
}

export interface SoulMeterHealStepResult {
  hpAfter: number;
  hpGained: number;
  soulsAfter: number;
  soulsSpent: number;
  isHealing: boolean;
}

/**
 * Channels stored Souls from the Soul Meter into healing an injured Necromancer FIRST
 * before corpses can consume Souls to summon new skeletons.
 */
export function stepSoulMeterHealFirst(params: {
  playerHp: number;
  playerMaxHp: number;
  currentSouls: number;
  soulSiphonHeal: number;
  dt: number;
}): SoulMeterHealStepResult {
  const missingHp = Math.max(0, params.playerMaxHp - params.playerHp);
  const safeSouls = Math.max(0, params.currentSouls);
  const safeDt = Math.max(0, params.dt);
  if (missingHp <= 0.001 || safeSouls <= 0.0001 || safeDt <= 0) {
    return {
      hpAfter: params.playerHp,
      hpGained: 0,
      soulsAfter: safeSouls,
      soulsSpent: 0,
      isHealing: false,
    };
  }

  const healPerSoul = computeSoulHealPerPoint(params.soulSiphonHeal);
  const maxDrain = SOUL_ECONOMY.soulMeterHealDrainPerSec * safeDt;
  const soulsNeeded = missingHp / healPerSoul;
  const soulsSpent = Math.min(safeSouls, maxDrain, soulsNeeded);
  const hpGained = Math.min(missingHp, soulsSpent * healPerSoul);

  return {
    hpAfter: Math.min(params.playerMaxHp, params.playerHp + hpGained),
    hpGained: +hpGained.toFixed(3),
    soulsAfter: Math.max(0, safeSouls - soulsSpent),
    soulsSpent: +soulsSpent.toFixed(4),
    isHealing: hpGained > 0,
  };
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
