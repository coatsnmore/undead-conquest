import type { TownTheme, UnitKind } from '../types';

export type BossSoulTheme =
  | 'fire'
  | 'ice'
  | 'lightning'
  | 'omni'
  | 'necromancer'
  | 'arcane'
  | 'squirrel'
  | 'champion';

export type BossSoulExplosionKind =
  | 'fire'
  | 'ice'
  | 'lightning'
  | 'omni'
  | 'necro_absorb'
  | 'arcane'
  | 'squirrel'
  | 'warlord';

export interface BossSoulSpec {
  theme: BossSoulTheme;
  explosionKind: BossSoulExplosionKind;
  label: string;
  pickupToast: string;
  primaryHex: number;
  secondaryHex: number;
  cssColor: string;
  orbScale: number;
  pickupRadius: number;
  magnetRadius: number;
  /** True for Rival Necromancer souls: streams straight into the player with extra arcane/necrotic magic! */
  autoAbsorbStream: boolean;
  /** True ONLY for Elemental Kings and The Omniking — claiming a King Soul is the sole way to earn Talent Points! */
  isKingSoul: boolean;
  /** Boss souls NEVER despawn — the round waits until the player claims the soul. */
  neverDespawns: true;
}

export function isKingBossKind(kind: UnitKind): boolean {
  return (
    kind === 'king' ||
    kind === 'king_fire' ||
    kind === 'king_ice' ||
    kind === 'king_lightning' ||
    kind === 'omniking'
  );
}

/**
 * Talent Points are strictly rewarded ONLY upon claiming a King's Soul (Elemental King or Omniking).
 */
export function shouldRewardTalentPointOnSoulPickup(spec: Pick<BossSoulSpec, 'isKingSoul'>): boolean {
  return Boolean(spec.isKingSoul);
}

export interface BossSoulPickupStep {
  x: number;
  z: number;
  dist: number;
  pulling: boolean;
  streamingAutoAbsorb: boolean;
  collected: boolean;
}

/**
 * Resolves the thematic Boss Soul visual, pickup explosion, and absorption behavior for any defeated boss.
 */
export function resolveBossSoulSpec(
  bossKind: UnitKind,
  townTheme?: TownTheme,
  bossName?: string
): BossSoulSpec {
  const shortName = bossName && bossName.trim().length > 0 ? bossName.trim() : null;

  if (bossKind === 'omniking') {
    return {
      theme: 'omni',
      explosionKind: 'omni',
      label: shortName ? `${shortName}'s Omnisoul` : 'Omniking Tri-Elemental Soul',
      pickupToast: 'OMNISOUL CLAIMED!',
      primaryHex: 0xffe07a,
      secondaryHex: 0xff6b24,
      cssColor: '#ffe07a',
      orbScale: 1.45,
      pickupRadius: 2.35,
      magnetRadius: 4.5,
      autoAbsorbStream: false,
      isKingSoul: isKingBossKind(bossKind),
      neverDespawns: true,
    };
  }

  if (bossKind === 'rival_necromancer') {
    return {
      theme: 'necromancer',
      explosionKind: 'necro_absorb',
      label: shortName ? `${shortName}'s Necrotic Soul` : 'Rival Necromancer Soul',
      pickupToast: 'NECROMANCER SOUL ABSORBED! (+ARCANE SURGE)',
      primaryHex: 0x62e688,
      secondaryHex: 0xdf58ff,
      cssColor: '#78f5a2',
      orbScale: 1.24,
      pickupRadius: 2.5,
      magnetRadius: 6.4,
      autoAbsorbStream: true,
      isKingSoul: isKingBossKind(bossKind),
      neverDespawns: true,
    };
  }

  if (bossKind === 'abyssal_demon') {
    return {
      theme: 'fire',
      explosionKind: 'fire',
      label: shortName ? `${shortName}'s Abyssal Soul` : 'Abyssal Arch-Demon Soul',
      pickupToast: 'ABYSSAL DEMON SOUL CLAIMED!',
      primaryHex: 0xff2846,
      secondaryHex: 0xff9436,
      cssColor: '#ff4757',
      orbScale: 1.4,
      pickupRadius: 2.35,
      magnetRadius: 4.4,
      autoAbsorbStream: false,
      isKingSoul: false,
      neverDespawns: true,
    };
  }

  if (bossKind === 'king_fire' || bossKind === 'dragon_fire') {
    return {
      theme: 'fire',
      explosionKind: 'fire',
      label: bossKind === 'king_fire' ? 'Flame Sovereign Soul' : 'Pyre Wyrm Soul',
      pickupToast: 'INFERNAL SOUL CLAIMED!',
      primaryHex: 0xff6b24,
      secondaryHex: 0xffd166,
      cssColor: '#ff8a3d',
      orbScale: bossKind === 'king_fire' ? 1.32 : 1.22,
      pickupRadius: 2.25,
      magnetRadius: 4.1,
      autoAbsorbStream: false,
      isKingSoul: isKingBossKind(bossKind),
      neverDespawns: true,
    };
  }

  if (bossKind === 'king_ice' || bossKind === 'dragon_ice') {
    return {
      theme: 'ice',
      explosionKind: 'ice',
      label: bossKind === 'king_ice' ? 'Glacial Sovereign Soul' : 'Frost Wyrm Soul',
      pickupToast: 'GLACIAL SOUL CLAIMED!',
      primaryHex: 0x7ce8ff,
      secondaryHex: 0xdff8ff,
      cssColor: '#7ce8ff',
      orbScale: bossKind === 'king_ice' ? 1.32 : 1.22,
      pickupRadius: 2.25,
      magnetRadius: 4.1,
      autoAbsorbStream: false,
      isKingSoul: isKingBossKind(bossKind),
      neverDespawns: true,
    };
  }

  if (bossKind === 'king_lightning' || bossKind === 'dragon_lightning') {
    return {
      theme: 'lightning',
      explosionKind: 'lightning',
      label: bossKind === 'king_lightning' ? 'Storm Sovereign Soul' : 'Tempest Wyrm Soul',
      pickupToast: 'TEMPEST SOUL CLAIMED!',
      primaryHex: 0xb78cff,
      secondaryHex: 0x8af0ff,
      cssColor: '#c9a4ff',
      orbScale: bossKind === 'king_lightning' ? 1.32 : 1.22,
      pickupRadius: 2.25,
      magnetRadius: 4.1,
      autoAbsorbStream: false,
      isKingSoul: isKingBossKind(bossKind),
      neverDespawns: true,
    };
  }

  if (bossKind === 'arcane_archmage') {
    return {
      theme: 'arcane',
      explosionKind: 'arcane',
      label: 'Archmage Arcane Soul',
      pickupToast: 'ARCANE SOUL CLAIMED!',
      primaryHex: 0xdf58ff,
      secondaryHex: 0x7ce8ff,
      cssColor: '#e47dff',
      orbScale: 1.18,
      pickupRadius: 2.2,
      magnetRadius: 4.3,
      autoAbsorbStream: false,
      isKingSoul: isKingBossKind(bossKind),
      neverDespawns: true,
    };
  }

  if (bossKind === 'squirrel_king') {
    return {
      theme: 'squirrel',
      explosionKind: 'squirrel',
      label: 'Squirrel King Golden Soul',
      pickupToast: 'GOLDEN ACORN SOUL CLAIMED!',
      primaryHex: 0xffd166,
      secondaryHex: 0x8df078,
      cssColor: '#ffd166',
      orbScale: 1.08,
      pickupRadius: 2.15,
      magnetRadius: 3.9,
      autoAbsorbStream: false,
      isKingSoul: isKingBossKind(bossKind),
      neverDespawns: true,
    };
  }

  if (bossKind === 'two_headed_ogre') {
    return {
      theme: 'fire',
      explosionKind: 'fire',
      label: 'Twin-Cyclops Ogre Soul',
      pickupToast: 'TWIN-HEADED OGRE SOUL CLAIMED!',
      primaryHex: 0xff7c38,
      secondaryHex: 0x8fd458,
      cssColor: '#ff9457',
      orbScale: 1.18,
      pickupRadius: 2.2,
      magnetRadius: 4.2,
      autoAbsorbStream: false,
      isKingSoul: false,
      neverDespawns: true,
    };
  }

  if (bossKind === 'hill_giant_king') {
    return {
      theme: 'champion',
      explosionKind: 'warlord',
      label: 'Hill Giant King Crag-Soul',
      pickupToast: 'HILL GIANT KING SOUL CLAIMED!',
      primaryHex: 0xd8be8c,
      secondaryHex: 0xffe4a3,
      cssColor: '#e2cba0',
      orbScale: 1.24,
      pickupRadius: 2.25,
      magnetRadius: 4.3,
      autoAbsorbStream: false,
      isKingSoul: false,
      neverDespawns: true,
    };
  }

  if (bossKind === 'lion_king') {
    return {
      theme: 'champion',
      explosionKind: 'warlord',
      label: 'Lion King Golden Mane Soul',
      pickupToast: 'LION KING SOUL CLAIMED!',
      primaryHex: 0xffc83d,
      secondaryHex: 0xffe494,
      cssColor: '#ffd166',
      orbScale: 1.22,
      pickupRadius: 2.25,
      magnetRadius: 4.3,
      autoAbsorbStream: false,
      isKingSoul: false,
      neverDespawns: true,
    };
  }

  // Town Champions / Standard Kings inherit elemental fire/ice/lightning town flavor if present
  if (townTheme === 'fire') {
    return {
      theme: 'fire',
      explosionKind: 'fire',
      label: shortName ? `${shortName}'s Ember Soul` : 'Cinder Champion Soul',
      pickupToast: 'EMBER SOUL CLAIMED!',
      primaryHex: 0xff7b29,
      secondaryHex: 0xffcf5c,
      cssColor: '#ff8a3d',
      orbScale: 1.1,
      pickupRadius: 2.15,
      magnetRadius: 3.9,
      autoAbsorbStream: false,
      isKingSoul: isKingBossKind(bossKind),
      neverDespawns: true,
    };
  }
  if (townTheme === 'ice') {
    return {
      theme: 'ice',
      explosionKind: 'ice',
      label: shortName ? `${shortName}'s Frost Soul` : 'Frost Champion Soul',
      pickupToast: 'FROST SOUL CLAIMED!',
      primaryHex: 0x7ce8ff,
      secondaryHex: 0xc8f7ff,
      cssColor: '#7ce8ff',
      orbScale: 1.1,
      pickupRadius: 2.15,
      magnetRadius: 3.9,
      autoAbsorbStream: false,
      isKingSoul: isKingBossKind(bossKind),
      neverDespawns: true,
    };
  }
  if (townTheme === 'lightning') {
    return {
      theme: 'lightning',
      explosionKind: 'lightning',
      label: shortName ? `${shortName}'s Storm Soul` : 'Storm Champion Soul',
      pickupToast: 'STORM SOUL CLAIMED!',
      primaryHex: 0xb78cff,
      secondaryHex: 0x8af0ff,
      cssColor: '#c9a4ff',
      orbScale: 1.1,
      pickupRadius: 2.15,
      magnetRadius: 3.9,
      autoAbsorbStream: false,
      isKingSoul: isKingBossKind(bossKind),
      neverDespawns: true,
    };
  }
  if (townTheme === 'temple') {
    return {
      theme: 'arcane',
      explosionKind: 'arcane',
      label: shortName ? `${shortName}'s Sanctum Soul` : 'Sanctum Warden Soul',
      pickupToast: 'SANCTUM SOUL CLAIMED!',
      primaryHex: 0xd08cff,
      secondaryHex: 0x8af0ff,
      cssColor: '#df9cff',
      orbScale: 1.1,
      pickupRadius: 2.15,
      magnetRadius: 4.0,
      autoAbsorbStream: false,
      isKingSoul: isKingBossKind(bossKind),
      neverDespawns: true,
    };
  }

  return {
    theme: 'champion',
    explosionKind: 'warlord',
    label: shortName ? `${shortName}'s Boss Soul` : 'Warlord Boss Soul',
    pickupToast: 'BOSS SOUL CLAIMED!',
    primaryHex: 0xf4c56a,
    secondaryHex: 0xe05246,
    cssColor: '#ffd166',
    orbScale: 1.12,
    pickupRadius: 2.15,
    magnetRadius: 3.9,
    autoAbsorbStream: false,
    isKingSoul: isKingBossKind(bossKind),
      neverDespawns: true,
  };
}

/**
 * Advances a waiting Boss Soul pickup toward the Necromancer once within magnet range.
 * Boss souls NEVER despawn — they remain until the player physically claims them.
 */
export function stepBossSoulPickup(
  soul: { x: number; z: number; collected: boolean },
  playerX: number,
  playerZ: number,
  spec: BossSoulSpec,
  dt: number
): BossSoulPickupStep {
  if (soul.collected) {
    return {
      x: soul.x,
      z: soul.z,
      dist: 0,
      pulling: false,
      streamingAutoAbsorb: false,
      collected: true,
    };
  }

  const dx = playerX - soul.x;
  const dz = playerZ - soul.z;
  const dist = Math.hypot(dx, dz);

  if (dist <= spec.pickupRadius) {
    return {
      x: playerX,
      z: playerZ,
      dist: 0,
      pulling: true,
      streamingAutoAbsorb: spec.autoAbsorbStream,
      collected: true,
    };
  }

  if (dist <= spec.magnetRadius) {
    // Rival Necromancer souls stream dramatically & automatically toward the player!
    const pullSpeed = spec.autoAbsorbStream ? 11.8 : 7.8;
    const step = Math.min(dist, pullSpeed * Math.max(0, dt));
    const nx = soul.x + (dx / Math.max(0.0001, dist)) * step;
    const nz = soul.z + (dz / Math.max(0.0001, dist)) * step;
    const rem = Math.hypot(playerX - nx, playerZ - nz);
    return {
      x: nx,
      z: nz,
      dist: rem,
      pulling: true,
      streamingAutoAbsorb: spec.autoAbsorbStream,
      collected: rem <= spec.pickupRadius * 0.65,
    };
  }

  return {
    x: soul.x,
    z: soul.z,
    dist,
    pulling: false,
    streamingAutoAbsorb: false,
    collected: false,
  };
}

/**
 * Town round completion invariants:
 * - A Boss Soul remains sealed until ALL currently spawned hostile enemies are dead.
 * - A town round never ends until BOTH all currently spawned enemies are dead AND the Boss Soul is claimed.
 */
export function canUnsealBossSoul(remainingSpawnedEnemies: number): boolean {
  return remainingSpawnedEnemies <= 0;
}

export function canEndTownRound(
  remainingSpawnedEnemies: number,
  bossSoulCollected: boolean
): boolean {
  return remainingSpawnedEnemies <= 0 && bossSoulCollected;
}
