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
  plains: {
    patchCount: 36,
    extraGrassTufts: 46,
    extraRocks: 18,
    lavaPools: 0,
    iceDrifts: 0,
    arcaneSlabs: 0,
    stormPuddles: 0,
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
  plains: {
    theme: 'plains',
    setName: 'Dust Bowl Savanna Flats',
    landmarks: ['Flat-Top Acacia Trees', 'Sun-Bleached Bone Mound', 'Sandstone Outcrops', 'Swirling Dust Bowl Funnel'],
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

export interface AncientForestTreeSpec {
  /** World center (x, z) positioned inside the playable Forest arena yet clear of the (0, 0) spawn graveyard. */
  centerX: number;
  centerZ: number;
  /** Outer solid trunk barrier radius (m). */
  outerRadius: number;
  /** Inner hollowed-out walkable cavity radius (m). */
  innerRadius: number;
  /** Distance from center within which the tree turns mostly transparent so the player sees inside clearly. */
  canopyFadeRadius: number;
  /** Opacity when the player is inside the hollowed ancient tree (mostly transparent!). */
  insideOpacity: number;
  /** Center angles (radians) of the two opposite wide arched root-doorways forming tactical choke points. */
  doorwayAngles: readonly [number, number];
  /** Half-width angular opening of each doorway (radians). */
  doorwayHalfAngleRad: number;
}

/**
 * Single colossal hollowed-out Ancient Tree present in every Forest level:
 * - Solid gnarled bark walls act as physical barriers & tactical choke points
 * - Two wide arched root-openings let units & the Necromancer enter and fight inside the hollow trunk
 * - Becomes mostly transparent (opacity 0.18) whenever the player steps inside!
 */
export const FOREST_ANCIENT_TREE_SPEC: AncientForestTreeSpec = {
  centerX: -8.0,
  centerZ: -6.0,
  outerRadius: 6.4,
  innerRadius: 3.9,
  canopyFadeRadius: 7.2,
  insideOpacity: 0.18,
  doorwayAngles: [0.75, 0.75 - Math.PI],
  doorwayHalfAngleRad: 0.56,
};

function wrapAngleRad(a: number): number {
  let r = a;
  while (r > Math.PI) r -= Math.PI * 2;
  while (r < -Math.PI) r += Math.PI * 2;
  return r;
}

/**
 * True when world point `(x, z)` lies inside one of the Ancient Tree's two hollow arched doorways.
 */
export function isAngleInAncientTreeDoorway(angleRad: number, spec: AncientForestTreeSpec = FOREST_ANCIENT_TREE_SPEC): boolean {
  const d0 = Math.abs(wrapAngleRad(angleRad - spec.doorwayAngles[0]));
  const d1 = Math.abs(wrapAngleRad(angleRad - spec.doorwayAngles[1]));
  return Math.min(d0, d1) <= spec.doorwayHalfAngleRad;
}

/**
 * True when the player is inside (or directly beneath) the hollowed Ancient Forest Tree
 * so its trunk walls and canopy smoothly fade to mostly transparent.
 */
export function isPointInsideAncientTree(
  theme: SceneThemeId,
  x: number,
  z: number,
  spec: AncientForestTreeSpec = FOREST_ANCIENT_TREE_SPEC
): boolean {
  if (theme !== 'forest') return false;
  return Math.hypot(x - spec.centerX, z - spec.centerZ) <= spec.canopyFadeRadius;
}

/**
 * Pure barrier collision resolver for the Hollowed-Out Ancient Forest Tree:
 * - Non-flying units are blocked by the solid curved bark walls (`innerRadius..outerRadius`), creating natural choke points
 * - Units pass freely into and out of the hollow trunk cavity through the two arched doorways
 * - Flying units soar cleanly overhead without colliding
 */
export function resolveAncientTreeCollision(
  theme: SceneThemeId,
  x: number,
  z: number,
  unitRadius: number,
  isFlying = false,
  spec: AncientForestTreeSpec = FOREST_ANCIENT_TREE_SPEC
): { x: number; z: number; collided: boolean } {
  if (theme !== 'forest' || isFlying) {
    return { x, z, collided: false };
  }

  const dx = x - spec.centerX;
  const dz = z - spec.centerZ;
  const dist = Math.hypot(dx, dz);

  const minWall = spec.innerRadius - unitRadius;
  const maxWall = spec.outerRadius + unitRadius;
  if (dist <= minWall || dist >= maxWall) {
    return { x, z, collided: false };
  }

  const angle = Math.atan2(dz, dx);
  const angularPad = Math.min(0.18, unitRadius / Math.max(1.5, dist));
  const d0 = Math.abs(wrapAngleRad(angle - spec.doorwayAngles[0]));
  const d1 = Math.abs(wrapAngleRad(angle - spec.doorwayAngles[1]));
  if (Math.min(d0, d1) <= spec.doorwayHalfAngleRad - angularPad) {
    return { x, z, collided: false };
  }

  // Push smoothly to whichever side (hollow interior or outer forest) is closer
  const midWall = (spec.innerRadius + spec.outerRadius) * 0.5;
  const targetDist = dist < midWall ? minWall : maxWall;
  const safeDist = Math.max(0.001, dist);
  return {
    x: spec.centerX + (dx / safeDist) * targetDist,
    z: spec.centerZ + (dz / safeDist) * targetDist,
    collided: true,
  };
}
