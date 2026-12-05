/**
 * Pure deterministic layout specification for the Starting Graveyard sanctuary where the
 * Necromancer rises at the beginning of every battle level:
 * - Weathered 3D gravestones, gothic crosses & iron markers framing the burial mound
 * - Eerie blinking glowing eyes peering from behind the stones & crypt shadows
 * - Friendly Skeleton Ghosts bound to the graveyard who always help the player (never recruitable)
 */
export const STARTING_GRAVEYARD_SPEC = {
  gravestoneCount: 8,
  glowingEyePairCount: 6,
  friendlyGhostCount: 3,
  outerGravestoneCount: 36,
  outerEyePairCount: 10,
  brokenGateSegmentCount: 32,
  mainGateArchCount: 2,
  minStoneRadius: 3.1,
  maxStoneRadius: 5.1,
  moundRadius: 4.4,
} as const;

export type BrokenGateStyle =
  | 'intact_crooked'
  | 'bent_bars'
  | 'shattered_gap'
  | 'fallen_pillar'
  | 'main_arch';

export interface BrokenGateSegmentPlacement {
  index: number;
  angle: number;
  x: number;
  z: number;
  style: BrokenGateStyle;
  pillarHeight: number;
}

export interface FullGraveyardSceneLayout {
  outerGravestones: StartingGravestonePlacement[];
  outerEyePairs: GlowingEyePairPlacement[];
  gateSegments: BrokenGateSegmentPlacement[];
}

export interface GraveyardBiomeLandmarkSpec {
  id: string;
  label: string;
  accentHex: number;
}

/**
 * Environment-specific architectural landmark rising inside the Necromancer's Starting Graveyard
 * on every level so each biome's graveyard has a distinct signature focal monument!
 */
export const GRAVEYARD_BIOME_LANDMARKS: Record<string, GraveyardBiomeLandmarkSpec> = {
  forest: { id: 'stone_tomb_ruins', label: 'Stone Tomb Ruins', accentHex: 0x52b068 },
  ice: { id: 'frozen_coffin', label: 'Frozen Coffin', accentHex: 0x7beeff },
  fire: { id: 'flaming_sarcophagus', label: 'Flaming Sarcophagus', accentHex: 0xff6b24 },
  temple: { id: 'wizard_tower', label: 'Arcane Wizard Tower', accentHex: 0xc77dff },
  cave: { id: 'skeleton_remains', label: 'Ancient Skeleton Remains', accentHex: 0xd9d2c5 },
  plains: { id: 'savanna_bone_mound', label: 'Sun-Bleached Savanna Bone Mound', accentHex: 0xe6be78 },
  mountain: { id: 'granite_cairn_crypt', label: 'Granite Cairn Crypt', accentHex: 0x9ec8f0 },
  lightning: { id: 'storm_spire_tomb', label: 'Storm-Struck Spire Tomb', accentHex: 0x8af0ff },
  neutral: { id: 'village_mausoleum', label: 'Weathered Village Mausoleum', accentHex: 0xd4be98 },
  omni: { id: 'obsidian_throne_crypt', label: 'Obsidian Throne Crypt', accentHex: 0xffe07a },
  default: { id: 'crypt_archway', label: 'Gothic Crypt Archway', accentHex: 0x62e688 },
};

export function getGraveyardBiomeLandmark(theme: string): GraveyardBiomeLandmarkSpec {
  return GRAVEYARD_BIOME_LANDMARKS[theme] ?? GRAVEYARD_BIOME_LANDMARKS.default;
}

export interface StartingGravestonePlacement {
  x: number;
  z: number;
  rotY: number;
  tiltZ: number;
  style: 'slab' | 'cross' | 'obelisk';
  scale: number;
}

export interface GlowingEyePairPlacement {
  x: number;
  y: number;
  z: number;
  rotY: number;
  colorHex: number;
  blinkPhase: number;
}

export interface StartingGraveyardLayout {
  gravestones: StartingGravestonePlacement[];
  eyePairs: GlowingEyePairPlacement[];
  ghostSpawns: Array<{ x: number; z: number }>;
}

/**
 * Generates deterministic coordinates for the starting graveyard gravestones, glowing shadow eyes,
 * and friendly Skeleton Ghost rise spots around the center `(0, 0)` where the Necromancer emerges.
 */
export function computeStartingGraveyardLayout(): StartingGraveyardLayout {
  const gravestones: StartingGravestonePlacement[] = [];
  const styles: Array<'slab' | 'cross' | 'obelisk'> = ['slab', 'cross', 'slab', 'obelisk'];

  // Frame the Necromancer's rise point in a semi-circular northern/western burial arc + flanking stones
  for (let i = 0; i < STARTING_GRAVEYARD_SPEC.gravestoneCount; i++) {
    const t = i / (STARTING_GRAVEYARD_SPEC.gravestoneCount - 1);
    // Arc spanning behind & beside the isometric camera view (-2.65 rad .. 0.35 rad)
    const angle = -2.65 + t * 3.0;
    const radius =
      STARTING_GRAVEYARD_SPEC.minStoneRadius +
      ((i * 37) % 10) * 0.2;
    const x = +(Math.cos(angle) * radius).toFixed(2);
    const z = +(Math.sin(angle) * radius).toFixed(2);
    const rotY = +(Math.atan2(-x, -z) + (((i % 3) - 1) * 0.16)).toFixed(2);
    const tiltZ = +((((i % 5) - 2) * 0.055)).toFixed(3);
    gravestones.push({
      x,
      z,
      rotY,
      tiltZ,
      style: styles[i % styles.length],
      scale: +(0.88 + (i % 3) * 0.14).toFixed(2),
    });
  }

  const eyePalette = [0x62e688, 0x7be8c4, 0xffd166, 0x8af0ff, 0x62e688, 0xc77dff];
  const eyePairs: GlowingEyePairPlacement[] = [];
  for (let i = 0; i < STARTING_GRAVEYARD_SPEC.glowingEyePairCount; i++) {
    const g = gravestones[i % gravestones.length];
    const dist = Math.max(0.1, Math.hypot(g.x, g.z));
    // Nest eyes right beside/behind the gravestone shadows facing toward the arena center
    const ex = +(g.x + (g.x / dist) * 0.25 + (i % 2 === 0 ? -0.34 : 0.34)).toFixed(2);
    const ez = +(g.z + (g.z / dist) * 0.25).toFixed(2);
    eyePairs.push({
      x: ex,
      y: +(0.42 + (i % 3) * 0.18).toFixed(2),
      z: ez,
      rotY: +(Math.atan2(-ex, -ez)).toFixed(2),
      colorHex: eyePalette[i % eyePalette.length],
      blinkPhase: +(i * 1.15).toFixed(2),
    });
  }

  const ghostSpawns: Array<{ x: number; z: number }> = [];
  for (let i = 0; i < STARTING_GRAVEYARD_SPEC.friendlyGhostCount; i++) {
    const a = -2.25 + (i / Math.max(1, STARTING_GRAVEYARD_SPEC.friendlyGhostCount - 1)) * 2.2;
    const r = 2.45 + (i % 2) * 0.55;
    ghostSpawns.push({
      x: +(Math.cos(a) * r).toFixed(2),
      z: +(Math.sin(a) * r).toFixed(2),
    });
  }

  return { gravestones, eyePairs, ghostSpawns };
}

/**
 * Generates deterministic full-scene graveyard stones, outer glowing shadow eyes, and the
 * circular broken wrought-iron Graveyard Gate circumference framing the entire arena
 * (with the medieval town buildings standing around the outside of the graveyard gate!).
 */
export function computeFullGraveyardPerimeterLayout(arenaRadius = 32): FullGraveyardSceneLayout {
  const outerGravestones: StartingGravestonePlacement[] = [];
  const styles: Array<'slab' | 'cross' | 'obelisk'> = ['slab', 'cross', 'obelisk', 'slab'];
  const count = STARTING_GRAVEYARD_SPEC.outerGravestoneCount;

  for (let i = 0; i < count; i++) {
    const angle = i * 2.39996 + 0.52; // Golden-angle spiral filling the entire scene evenly
    const t = (i + 0.5) / count;
    const radius = 7.4 + Math.sqrt(t) * Math.max(8, arenaRadius - 9.2);
    const x = +(Math.cos(angle) * radius).toFixed(2);
    const z = +(Math.sin(angle) * radius).toFixed(2);
    outerGravestones.push({
      x,
      z,
      rotY: +(Math.atan2(-x, -z) + (((i % 5) - 2) * 0.24)).toFixed(2),
      tiltZ: +((((i % 7) - 3) * 0.048)).toFixed(3),
      style: styles[i % styles.length],
      scale: +(0.72 + (i % 4) * 0.1).toFixed(2),
    });
  }

  const eyePalette = [0x62e688, 0x7be8c4, 0xffd166, 0xc77dff, 0x8af0ff];
  const outerEyePairs: GlowingEyePairPlacement[] = [];
  for (let i = 0; i < STARTING_GRAVEYARD_SPEC.outerEyePairCount; i++) {
    const g = outerGravestones[(i * 3 + 2) % outerGravestones.length];
    const dist = Math.max(0.1, Math.hypot(g.x, g.z));
    const ex = +(g.x + (g.x / dist) * 0.22).toFixed(2);
    const ez = +(g.z + (g.z / dist) * 0.22).toFixed(2);
    outerEyePairs.push({
      x: ex,
      y: +(0.4 + (i % 3) * 0.16).toFixed(2),
      z: ez,
      rotY: +(Math.atan2(-ex, -ez)).toFixed(2),
      colorHex: eyePalette[i % eyePalette.length],
      blinkPhase: +(0.6 + i * 0.93).toFixed(2),
    });
  }

  const gateSegments: BrokenGateSegmentPlacement[] = [];
  const segCount = STARTING_GRAVEYARD_SPEC.brokenGateSegmentCount;
  const gateR = arenaRadius + 0.18;
  for (let i = 0; i < segCount; i++) {
    const angle = (i / segCount) * Math.PI * 2;
    const isMainArch = i === 0 || i === Math.floor(segCount / 2);
    const style: BrokenGateStyle = isMainArch
      ? 'main_arch'
      : i % 5 === 1
        ? 'shattered_gap'
        : i % 5 === 3
          ? 'fallen_pillar'
          : i % 2 === 0
            ? 'bent_bars'
            : 'intact_crooked';
    gateSegments.push({
      index: i,
      angle,
      x: +(Math.cos(angle) * gateR).toFixed(2),
      z: +(Math.sin(angle) * gateR).toFixed(2),
      style,
      pillarHeight: isMainArch ? 4.4 : style === 'fallen_pillar' ? 1.15 : 2.35 + (i % 3) * 0.25,
    });
  }

  return { outerGravestones, outerEyePairs, gateSegments };
}
