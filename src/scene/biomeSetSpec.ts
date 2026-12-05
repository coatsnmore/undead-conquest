import type { TownTheme } from '../types';

export type SceneThemeId = 'default' | TownTheme;

export type HarmfulTerrainChannelKind = 'magma_river' | 'frozen_river';

export interface TerrainChannelSpec {
  kind: HarmfulTerrainChannelKind;
  label: string;
  halfWidth: number;
  /** X offset keeping the channel curving cleanly clear of the (0, 0) Starting Graveyard spawn! */
  baseOffsetX: number;
  curveAmp: number;
  curveFreq: number;
  tickIntervalSec: number;
  baseDamagePerTick: number;
  statusEffect: 'burn' | 'chill';
  statusDurationSec: number;
  primaryHex: number;
  accentHex: number;
  cssColor: string;
}

/**
 * Harmful environmental river channels that cut directly through the playable arena:
 * - Fire: Molten Magma Stream cascading down a volcanic mountainside through the map
 * - Ice: Glistening Frozen River running through the map
 * Both curve cleanly around the (0, 0) Starting Graveyard so the player never spawns in damage.
 */
export const HARMFUL_TERRAIN_CHANNELS: Partial<Record<SceneThemeId, TerrainChannelSpec>> = {
  fire: {
    kind: 'magma_river',
    label: 'Magma River',
    halfWidth: 2.25,
    baseOffsetX: 9.2,
    curveAmp: 4.8,
    curveFreq: 0.115,
    tickIntervalSec: 0.65,
    baseDamagePerTick: 12,
    statusEffect: 'burn',
    statusDurationSec: 2.8,
    primaryHex: 0xff4d14,
    accentHex: 0xffcf48,
    cssColor: '#ff7b29',
  },
  ice: {
    kind: 'frozen_river',
    label: 'Frozen River',
    halfWidth: 2.45,
    baseOffsetX: -9.2,
    curveAmp: 5.0,
    curveFreq: 0.11,
    tickIntervalSec: 0.72,
    baseDamagePerTick: 10,
    statusEffect: 'chill',
    statusDurationSec: 2.4,
    primaryHex: 0x3ec5f0,
    accentHex: 0xcff8ff,
    cssColor: '#7ce8ff',
  },
};

export interface BiomeGroundTextureSpec {
  patchCount: number;
  extraGrassTufts: number;
  extraRocks: number;
  lavaPools: number;
  iceDrifts: number;
  arcaneSlabs: number;
  stormPuddles: number;
}

/**
 * Per-biome 3D ground texture density specifications ensuring every level has distinct tactile detail:
 * extra grass in forest, extra rocks in mountain, molten lava pools in fire, frost drifts in ice, etc.
 */
export const BIOME_GROUND_TEXTURE_SPECS: Record<SceneThemeId, BiomeGroundTextureSpec> = {
  forest: {
    patchCount: 34,
    extraGrassTufts: 64,
    extraRocks: 10,
    lavaPools: 0,
    iceDrifts: 0,
    arcaneSlabs: 0,
    stormPuddles: 0,
  },
  mountain: {
    patchCount: 32,
    extraGrassTufts: 8,
    extraRocks: 52,
    lavaPools: 0,
    iceDrifts: 8,
    arcaneSlabs: 0,
    stormPuddles: 0,
  },
  cave: {
    patchCount: 32,
    extraGrassTufts: 0,
    extraRocks: 44,
    lavaPools: 0,
    iceDrifts: 0,
    arcaneSlabs: 0,
    stormPuddles: 8,
  },
  fire: {
    patchCount: 32,
    extraGrassTufts: 0,
    extraRocks: 22,
    lavaPools: 18,
    iceDrifts: 0,
    arcaneSlabs: 0,
    stormPuddles: 0,
  },
  ice: {
    patchCount: 30,
    extraGrassTufts: 0,
    extraRocks: 14,
    lavaPools: 0,
    iceDrifts: 30,
    arcaneSlabs: 0,
    stormPuddles: 0,
  },
  temple: {
    patchCount: 30,
    extraGrassTufts: 0,
    extraRocks: 12,
    lavaPools: 0,
    iceDrifts: 0,
    arcaneSlabs: 24,
    stormPuddles: 0,
  },
  lightning: {
    patchCount: 30,
    extraGrassTufts: 6,
    extraRocks: 16,
    lavaPools: 0,
    iceDrifts: 0,
    arcaneSlabs: 0,
    stormPuddles: 24,
  },
  neutral: {
    patchCount: 28,
    extraGrassTufts: 22,
    extraRocks: 16,
    lavaPools: 0,
    iceDrifts: 0,
    arcaneSlabs: 0,
    stormPuddles: 0,
  },
  omni: {
    patchCount: 34,
    extraGrassTufts: 0,
    extraRocks: 18,
    lavaPools: 10,
    iceDrifts: 10,
    arcaneSlabs: 10,
    stormPuddles: 8,
  },
  default: {
    patchCount: 28,
    extraGrassTufts: 18,
    extraRocks: 16,
    lavaPools: 0,
    iceDrifts: 0,
    arcaneSlabs: 0,
    stormPuddles: 0,
  },
};

export interface BiomeSceneSetSpec {
  theme: SceneThemeId;
  setName: string;
  landmarks: readonly string[];
  hasHarmfulChannel: boolean;
}

export const BIOME_SCENE_SETS: Record<SceneThemeId, BiomeSceneSetSpec> = {
  forest: {
    theme: 'forest',
    setName: 'Overgrown Old Temple Ruins',
    landmarks: ['Ancient Ruined Temple Columns', 'Mossy Sanctuary Archway', 'Cracked Vine Obelisks', 'Dense Woodland Grass'],
    hasHarmfulChannel: false,
  },
  temple: {
    theme: 'temple',
    setName: 'Grand Arcane Library Sanctum',
    landmarks: ['Towering Gothic Bookshelves', 'Inner Library Alcoves', 'Levitating Grimoires', 'Hexagram Floor'],
    hasHarmfulChannel: false,
  },
  fire: {
    theme: 'fire',
    setName: 'Volcanic Mountainside & Magma Stream',
    landmarks: ['Erupting Volcanic Mountainside', 'Cascading Magma Waterfall', 'Flowing Magma River', 'Molten Lava Pools'],
    hasHarmfulChannel: true,
  },
  ice: {
    theme: 'ice',
    setName: 'Glacial Gorge & Frozen River',
    landmarks: ['Winding Frozen River', 'Ice-Bank Snowdrifts', 'Glacier Crystal Spires', 'Frost Cracks'],
    hasHarmfulChannel: true,
  },
  mountain: {
    theme: 'mountain',
    setName: 'Highland Granite Crags',
    landmarks: ['Snow-Capped Peaks', 'Alpine Mine Bastions', 'Granite Boulder Fields'],
    hasHarmfulChannel: false,
  },
  cave: {
    theme: 'cave',
    setName: 'Goblin Cavern Encampment',
    landmarks: ['Painted Cave Drawings', 'Goblin Hide Tents', 'Crude Weapon Racks', 'Rotten Food Heaps'],
    hasHarmfulChannel: false,
  },
  lightning: {
    theme: 'lightning',
    setName: 'Storm-Wracked Citadel Spire',
    landmarks: ['Overhead Storm Clouds', 'Copper Lightning Pylons', 'Rain-Slick Slate'],
    hasHarmfulChannel: false,
  },
  neutral: {
    theme: 'neutral',
    setName: 'Borderland Village Square',
    landmarks: ['Timber Market Stalls', 'Hay Bales & Fences', 'Cobble Roads'],
    hasHarmfulChannel: false,
  },
  omni: {
    theme: 'omni',
    setName: 'Omnicrown Cataclysm Sanctuary',
    landmarks: ['Shattered Celestial Ruins', 'Tri-Elemental Perimeter', 'Obsidian Monoliths'],
    hasHarmfulChannel: false,
  },
  default: {
    theme: 'default',
    setName: 'Moonlit Crypt Clearing',
    landmarks: ['Starting Graveyard', 'Gothic Watchtowers'],
    hasHarmfulChannel: false,
  },
};

export const CASTLE_RUINS_SET_SPEC = {
  ruinClusterCount: 10,
  brokenArchCount: 4,
  toppledPillarCount: 6,
} as const;

export const ICE_LIGHT_SNOW_SPEC = {
  lightFlakeCount: 145,
  mistPuffCount: 24,
  driftSpeedMin: 0.72,
  driftSpeedMax: 1.55,
  windSwayX: 1.35,
} as const;

export function getHarmfulTerrainChannelSpec(theme: SceneThemeId): TerrainChannelSpec | null {
  return HARMFUL_TERRAIN_CHANNELS[theme] ?? null;
}

/**
 * Smooth meandering center-X coordinate along the Z axis for a Fire Magma River or Ice Frozen River.
 */
export function getTerrainChannelCenterX(spec: TerrainChannelSpec, z: number): number {
  return spec.baseOffsetX + Math.sin(z * spec.curveFreq) * spec.curveAmp;
}

/**
 * Pure collision check determining whether a world point `(x, z)` is standing inside a harmful
 * Fire Magma River or Ice Frozen River (always excluding the (0, 0) Starting Graveyard spawn buffer).
 */
export function evaluateHarmfulTerrainChannel(
  theme: SceneThemeId,
  x: number,
  z: number,
  arenaRadius = 32,
  unitRadius = 0.55
): { spec: TerrainChannelSpec; centerX: number; distFromCenter: number } | null {
  const spec = getHarmfulTerrainChannelSpec(theme);
  if (!spec) return null;
  // Keep the starting graveyard center safe
  if (Math.hypot(x, z) < 5.0) return null;
  if (Math.hypot(x, z) > arenaRadius + 1.5) return null;
  const centerX = getTerrainChannelCenterX(spec, z);
  const distFromCenter = Math.abs(x - centerX);
  if (distFromCenter <= spec.halfWidth + unitRadius * 0.45) {
    return { spec, centerX, distFromCenter };
  }
  return null;
}

/**
 * Samples polyline centerpoints along the river/magma channel across the arena diameter
 * for rendering smooth connected 3D water/magma ribbon segments and bank rocks.
 */
export function sampleTerrainChannelWaypoints(
  spec: TerrainChannelSpec,
  arenaRadius: number,
  segments = 24
): Array<{ x: number; z: number; angle: number; insideArena: boolean }> {
  const pts: Array<{ x: number; z: number; angle: number; insideArena: boolean }> = [];
  const zMin = -(arenaRadius + 9);
  const zMax = arenaRadius + 9;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const z = zMin + (zMax - zMin) * t;
    const x = getTerrainChannelCenterX(spec, z);
    const dxDz = spec.curveAmp * spec.curveFreq * Math.cos(z * spec.curveFreq);
    const angle = Math.atan2(dxDz, 1);
    pts.push({
      x,
      z,
      angle,
      insideArena: Math.hypot(x, z) <= arenaRadius + 2.5,
    });
  }
  return pts;
}
