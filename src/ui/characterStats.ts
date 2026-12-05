import { computeBoneShieldMaxHp } from '../sim/hordeRules';
import {
  computeHordeReplenishSpiritCost,
  computeMaxSouls,
  computeSoulHealPerPoint,
} from '../sim/soulEconomy';
import {
  getSpellDisplayDamage,
  getSpellTierSpec,
  ROMAN_TIER,
  SPELL_DEFS,
  SPELL_ORDER,
  UNIT_STATS,
  type CampaignState,
  type SpellId,
  type UnitKind,
} from '../types';

export interface CharacterRuntimeSnapshot {
  hp?: number;
  maxHp?: number;
  mana?: number;
  maxMana?: number;
  shieldHp?: number;
  shieldMaxHp?: number;
  souls?: number;
  maxSouls?: number;
  skeletonCount?: number;
  skeletonBreakdown?: { basic: number; archer: number; healer: number; brute: number };
}

export interface CharacterStatRow {
  label: string;
  value: string;
  accent?: string;
}

export type CharacterReturnTarget = 'title' | 'battle' | 'pause' | 'region' | 'world';

export function resolveCharacterReturnLabel(returnTo: CharacterReturnTarget): string {
  switch (returnTo) {
    case 'title':
      return 'Back to Campaign Menu [C / Esc]';
    case 'world':
      return 'Back to Region Map [C / Esc]';
    case 'region':
      return 'Back to Atlas Map [C / Esc]';
    case 'pause':
      return 'Back to Pause [C / Esc]';
    default:
      return 'Return to Battle [C / Esc]';
  }
}

/**
 * Large invisible 3D bounding box around the Character Screen graveyard diorama.
 * Comfortably encompasses the entire horde (including 40% larger Dragons & 30% larger Golems)
 * while strictly preventing the player's zoom/drag camera from ever escaping the scene!
 */
export const CHARACTER_SCREEN_LAYOUT_SPEC = {
  displayMode: 'background-graveyard',
  necromancerCentered: true,
  hordeInBackground: true,
  statsOnGravestone: true,
  spellsAsIndividualGravestones: true,
} as const;

export const CHARACTER_SHOWCASE_CAMERA_BOX = {
  minX: -22.0,
  maxX: 22.0,
  minY: 0.9,
  maxY: 16.0,
  minZ: -20.0,
  maxZ: 28.0,
  minDistance: 2.8,
  maxDistance: 24.5,
  minPitch: 0.08,
  maxPitch: 1.05,
  targetMinX: -10.5,
  targetMaxX: 10.5,
  targetMinY: 0.45,
  targetMaxY: 5.5,
  targetMinZ: -12.5,
  targetMaxZ: 3.0,
} as const;

export interface ShowcaseUnitPlacement {
  kind: UnitKind;
  sourceIndex: number;
  x: number;
  z: number;
  rotY: number;
  scale: number;
  baseY: number;
  row: number;
}

export interface TitleMenuHordePlan {
  placements: Array<{ kind: UnitKind; x: number; z: number }>;
  titleFrustum: number;
  bonfireInnerR: number;
  bonfireOuterR: number;
  enemyRingR: number;
  distinctTypeCount: number;
}

function isDragonAlly(kind: UnitKind): boolean {
  return kind === 'ally_dragon_fire' || kind === 'ally_dragon_ice' || kind === 'ally_dragon_lightning';
}

function isZombieKingAlly(kind: UnitKind): boolean {
  return (
    kind === 'ally_squirrel_king' ||
    kind.startsWith('ally_king') ||
    kind === 'ally_omniking' ||
    kind === 'ally_bear_king' ||
    kind === 'ally_raccoon_king' ||
    kind === 'ally_two_headed_ogre' ||
    kind === 'ally_hill_giant_king'
  );
}

function isGolemAlly(kind: UnitKind): boolean {
  return kind === 'golem_clay' || kind === 'golem_stone' || kind === 'golem_blood';
}

function isApprenticeAlly(kind: UnitKind): boolean {
  return kind === 'apprentice_fire' || kind === 'apprentice_ice' || kind === 'apprentice_lightning';
}

/**
 * Builds the FULL Character Menu / Map 3D horde roster:
 * - EVERY recruited Lieutenant & raised Boss (all Undead Dragons, Squirrel Kings, Zombified Kings/Bosses,
 *   Golems, and Cultist Apprentices — zero truncation!)
 * - ONE of every basic player horde type (`skeleton_archer`, `skeleton_healer`, `skeleton_brute`,
 *   `ally_bat`, `ally_spider`)
 * - Basic `skeleton` warriors filling out the player's full potential skeleton horde max (`skeletonCap`)
 * - Plus a couple of spectral Graveyard Ghosts (`2 × skeleton_ghost`)!
 */
export function buildFullHordeShowcaseKinds(state?: CampaignState | null): UnitKind[] {
  const kinds: UnitKind[] = [];
  if (state) {
    for (const d of state.dragons) {
      kinds.push(
        d.element === 'fire' ? 'ally_dragon_fire' : d.element === 'ice' ? 'ally_dragon_ice' : 'ally_dragon_lightning'
      );
    }
    for (let i = 0; i < (state.squirrelKings?.length ?? 0); i++) {
      kinds.push('ally_squirrel_king');
    }
    for (const zk of state.zombieKings ?? []) {
      kinds.push(zk.kind);
    }
    for (const g of state.golems) {
      kinds.push(
        g.variant === 'clay' ? 'golem_clay' : g.variant === 'stone' ? 'golem_stone' : 'golem_blood'
      );
    }
    for (const ap of state.apprentices) {
      kinds.push(
        ap.element === 'fire' ? 'apprentice_fire' : ap.element === 'ice' ? 'apprentice_ice' : 'apprentice_lightning'
      );
    }
  }

  // One of every specialist/basic horde character type
  const specialistSkeletons: UnitKind[] = ['skeleton_archer', 'skeleton_healer', 'skeleton_brute'];
  const potentialSkeletonCap = Math.max(4, Math.min(48, Math.round(state?.skeletonCap ?? 16)));
  const basicSkeletonCount = Math.max(1, potentialSkeletonCap - specialistSkeletons.length);

  for (let i = 0; i < basicSkeletonCount; i++) {
    kinds.push('skeleton');
  }
  for (const k of specialistSkeletons) {
    kinds.push(k);
  }
  // One of each non-skeleton basic horde creature + a couple of spectral ghosts
  kinds.push('ally_bat', 'ally_spider', 'skeleton_ghost', 'skeleton_ghost');
  return kinds;
}

export interface GraveyardTreeSpec {
  x: number;
  z: number;
  trunkH: number;
  scale: number;
  style: 'pine' | 'dead_oak';
  rotY: number;
}

export interface GraveyardRuinSpec {
  x: number;
  z: number;
  rotY: number;
  style: 'mausoleum' | 'broken_arch' | 'crumbled_wall' | 'bone_obelisk';
  scale: number;
}

export const CHARACTER_GRAVEYARD_SCENERY_SPEC = {
  foregroundTree: {
    x: -5.3,
    z: 1.95,
    trunkHeight: 5.1,
    insideFence: true,
    side: 'left-foreground',
  },
  dugUpGrave: {
    x: 2.55,
    z: 1.9,
    rotY: -0.22,
    hasOpenCoffin: true,
    hasShovel: true,
  },
  outsideFenceTreeCount: 18,
  perimeterRuinCount: 10,
} as const;

/**
 * Generates deterministic dark-fantasy trees positioned strictly OUTSIDE the rear graveyard fence
 * (`z < fenceZ - 1.8`) forming an eerie moonlit forest backdrop.
 */
export function computeOutsideFenceTrees(fenceZ: number): GraveyardTreeSpec[] {
  const count = CHARACTER_GRAVEYARD_SCENERY_SPEC.outsideFenceTreeCount;
  const trees: GraveyardTreeSpec[] = [];
  for (let i = 0; i < count; i++) {
    const t = i / Math.max(1, count - 1);
    const baseX = -21 + t * 42;
    const jitterX = Math.sin(i * 4.17 + 0.9) * 1.15;
    const depthBand = (i % 3) * 2.5 + Math.abs(Math.cos(i * 2.31)) * 1.4;
    const z = +(fenceZ - 2.4 - depthBand).toFixed(2);
    const trunkH = +(3.4 + (i % 4) * 1.15).toFixed(2);
    const scale = +(0.95 + (i % 3) * 0.24).toFixed(2);
    trees.push({
      x: +(baseX + jitterX).toFixed(2),
      z,
      trunkH,
      scale,
      style: i % 3 === 0 ? 'dead_oak' : 'pine',
      rotY: +((i * 1.27) % (Math.PI * 2)).toFixed(2),
    });
  }
  return trees;
}

/**
 * Generates deterministic weathered graveyard ruins encircling near the circumference of the scene
 * (leaving the front camera viewing corridor clear).
 */
export function computePerimeterGraveyardRuins(fenceZ: number): GraveyardRuinSpec[] {
  const count = CHARACTER_GRAVEYARD_SCENERY_SPEC.perimeterRuinCount;
  const styles: GraveyardRuinSpec['style'][] = [
    'mausoleum',
    'broken_arch',
    'crumbled_wall',
    'bone_obelisk',
  ];
  const centerZ = Math.min(-2.4, (1.1 + fenceZ) * 0.48);
  const rx = Math.max(11.2, Math.abs(fenceZ) * 0.95 + 4.4);
  const rz = Math.max(8.2, Math.abs(fenceZ - centerZ) + 1.8);
  const ruins: GraveyardRuinSpec[] = [];
  // Span the circumference from front-left (~195°) around the entire back to front-right (~-15°)
  const startAngle = Math.PI * 1.06;
  const endAngle = -Math.PI * 0.06;
  for (let i = 0; i < count; i++) {
    const frac = i / Math.max(1, count - 1);
    const angle = startAngle + frac * (endAngle - startAngle);
    const radialJitter = 0.94 + (i % 3) * 0.07;
    const x = +(Math.cos(angle) * rx * radialJitter).toFixed(2);
    const z = +(centerZ - Math.sin(angle) * rz * radialJitter).toFixed(2);
    const rotY = +Math.atan2(-x, 1.1 - z).toFixed(2);
    ruins.push({
      x,
      z,
      rotY,
      style: styles[i % styles.length],
      scale: +(0.92 + (i % 3) * 0.16).toFixed(2),
    });
  }
  return ruins;
}

function isSmallHordeUnit(kind: UnitKind): boolean {
  return (
    kind === 'skeleton' ||
    kind === 'skeleton_archer' ||
    kind === 'skeleton_healer' ||
    kind === 'skeleton_brute' ||
    kind === 'ally_bat' ||
    kind === 'ally_spider' ||
    kind === 'skeleton_ghost'
  );
}

function getShowcaseFootprintRadius(kind: UnitKind): number {
  if (isDragonAlly(kind)) return 1.55;
  if (isZombieKingAlly(kind)) return 0.95;
  if (isGolemAlly(kind)) return 0.9;
  if (isApprenticeAlly(kind)) return 0.62;
  return 0.52;
}

/**
 * Lays out ANY size of horde in the Character Screen graveyard with natural organic dispersion:
 * - Randomizes all character positions across the graveyard clearing (pass a fresh `seed` per open
 *   for live variety, or a fixed seed for deterministic tests)
 * - Surrounds large characters (Undead Dragons, Zombified Bosses/Kings & Golems) with small
 *   characters like skeletons around their flanks and feet
 * - Disperses the remaining skeletons naturally throughout and around the entire horde
 * - Runs a 2D relaxation pass keeping every model collision-free and clear of the Necromancer's
 *   dais, foreground tree, and dug-up grave!
 */
export function computeShowcaseHordeFormation(
  hordeKinds: readonly UnitKind[],
  seed = 1337
): ShowcaseUnitPlacement[] {
  if (hordeKinds.length === 0) return [];

  // Mulberry32 deterministic PRNG seeded per showcase open (or fixed for tests)
  let s = (Math.floor(seed) >>> 0) || 1337;
  const rand = (): number => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const randRange = (lo: number, hi: number): number => lo + rand() * (hi - lo);

  const dragons: Array<{ kind: UnitKind; sourceIndex: number }> = [];
  const kings: Array<{ kind: UnitKind; sourceIndex: number }> = [];
  const mids: Array<{ kind: UnitKind; sourceIndex: number }> = [];
  const smalls: Array<{ kind: UnitKind; sourceIndex: number }> = [];

  for (let idx = 0; idx < hordeKinds.length; idx++) {
    const k = hordeKinds[idx];
    const item = { kind: k, sourceIndex: idx };
    if (isDragonAlly(k)) dragons.push(item);
    else if (isZombieKingAlly(k)) kings.push(item);
    else if (isGolemAlly(k) || isApprenticeAlly(k)) mids.push(item);
    else smalls.push(item);
  }

  // Shuffle order within each cohort so identical types & special characters vary naturally every time
  const shuffle = <T>(arr: T[]): void => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
  };
  shuffle(dragons);
  shuffle(kings);
  shuffle(mids);
  shuffle(smalls);

  const totalCount = hordeKinds.length;
  const spreadX = Math.min(11.5, 4.4 + Math.sqrt(totalCount) * 1.15 + dragons.length * 0.85);
  const spreadZ = Math.min(11.5, 4.2 + Math.sqrt(totalCount) * 1.1 + dragons.length * 0.7);

  interface DraftUnit {
    kind: UnitKind;
    sourceIndex: number;
    x: number;
    z: number;
    radius: number;
    scale: number;
    baseY: number;
    row: number;
    rotOffset: number;
  }

  const drafts: DraftUnit[] = [];
  const largeAnchors: DraftUnit[] = [];

  const getScale = (kind: UnitKind): number =>
    isDragonAlly(kind)
      ? 1.56
      : isZombieKingAlly(kind)
        ? 1.12
        : isGolemAlly(kind)
          ? 1.36
          : isApprenticeAlly(kind)
            ? 1.02
            : kind === 'ally_spider'
              ? 0.85
              : 0.92;

  const getBaseY = (kind: UnitKind): number =>
    kind === 'skeleton_ghost' ? 0.38 : kind === 'ally_bat' ? 1.32 : 0;

  // 1. Place Dragons organically across the mid-rear clearing so they have room for small skeleton escorts all around them
  for (let i = 0; i < dragons.length; i++) {
    const item = dragons[i];
    const sector = dragons.length === 1 ? 0 : (i / (dragons.length - 1)) * 2 - 1;
    const x = sector * Math.min(spreadX * 0.72, dragons.length * 2.4) + randRange(-1.4, 1.4);
    const z = randRange(-spreadZ * 0.85, -3.1);
    const u: DraftUnit = {
      kind: item.kind,
      sourceIndex: item.sourceIndex,
      x,
      z,
      radius: getShowcaseFootprintRadius(item.kind),
      scale: getScale(item.kind),
      baseY: getBaseY(item.kind),
      row: 2,
      rotOffset: randRange(-0.26, 0.26),
    };
    drafts.push(u);
    largeAnchors.push(u);
  }

  // 2. Place Zombified Kings & Bosses randomly throughout the mid graveyard
  for (let i = 0; i < kings.length; i++) {
    const item = kings[i];
    const angle = randRange(Math.PI * 0.14, Math.PI * 0.86);
    const dist = randRange(2.6, Math.max(4.4, spreadZ * 0.82));
    const x = Math.cos(angle) * dist * 1.18 + randRange(-0.9, 0.9);
    const z = 0.2 - Math.sin(angle) * dist + randRange(-0.6, 0.6);
    const u: DraftUnit = {
      kind: item.kind,
      sourceIndex: item.sourceIndex,
      x,
      z,
      radius: getShowcaseFootprintRadius(item.kind),
      scale: getScale(item.kind),
      baseY: getBaseY(item.kind),
      row: 1,
      rotOffset: randRange(-0.34, 0.34),
    };
    drafts.push(u);
    largeAnchors.push(u);
  }

  // 3. Place Golems & Cultist Apprentices naturally across near-mid flanks & pockets
  for (let i = 0; i < mids.length; i++) {
    const item = mids[i];
    const angle = randRange(Math.PI * 0.08, Math.PI * 0.92);
    const dist = randRange(2.2, Math.max(3.8, spreadZ * 0.72));
    const x = Math.cos(angle) * dist * 1.2 + randRange(-0.85, 0.85);
    const z = 0.45 - Math.sin(angle) * dist + randRange(-0.55, 0.55);
    const u: DraftUnit = {
      kind: item.kind,
      sourceIndex: item.sourceIndex,
      x,
      z,
      radius: getShowcaseFootprintRadius(item.kind),
      scale: getScale(item.kind),
      baseY: getBaseY(item.kind),
      row: 1,
      rotOffset: randRange(-0.38, 0.38),
    };
    drafts.push(u);
    if (isGolemAlly(item.kind)) {
      largeAnchors.push(u);
    }
  }

  // 4. Surround large characters (Dragons first, then Zombified Bosses & Golems) with small characters (skeletons)!
  // Prioritize basic skeletons as escorts so specialists can weave organically everywhere too
  const escortPool = [
    ...smalls.filter((u) => u.kind === 'skeleton'),
    ...smalls.filter((u) => u.kind !== 'skeleton'),
  ];
  const placedSmallIndices = new Set<number>();
  let escortCursor = 0;

  for (let aIdx = 0; aIdx < largeAnchors.length && escortCursor < escortPool.length; aIdx++) {
    const anchor = largeAnchors[aIdx];
    const desiredEscorts = isDragonAlly(anchor.kind)
      ? 4
      : isZombieKingAlly(anchor.kind)
        ? 2
        : 2;
    const baseOrbitR = isDragonAlly(anchor.kind) ? 2.25 : 1.55;
    const startTheta = randRange(0, Math.PI * 2);

    for (let e = 0; e < desiredEscorts && escortCursor < escortPool.length; e++) {
      const small = escortPool[escortCursor++];
      placedSmallIndices.add(small.sourceIndex);
      const theta = startTheta + (e / desiredEscorts) * Math.PI * 2 + randRange(-0.35, 0.35);
      const orbitR = baseOrbitR + randRange(-0.22, 0.48);
      drafts.push({
        kind: small.kind,
        sourceIndex: small.sourceIndex,
        x: anchor.x + Math.cos(theta) * orbitR,
        z: anchor.z + Math.sin(theta) * orbitR,
        radius: getShowcaseFootprintRadius(small.kind),
        scale: getScale(small.kind),
        baseY: getBaseY(small.kind),
        row: 0,
        rotOffset: randRange(-0.52, 0.52),
      });
    }
  }

  // 5. Disperse all remaining skeletons & small horde types organically around the entire horde!
  const remainingSmalls = smalls.filter((u) => !placedSmallIndices.has(u.sourceIndex));
  for (let i = 0; i < remainingSmalls.length; i++) {
    const item = remainingSmalls[i];
    // Semi-circular natural scatter spanning left flanks, center pockets, right flanks, and rear mist
    const angle = randRange(-0.08, Math.PI + 0.08);
    const radialNorm = Math.sqrt(randRange(0.14, 1.0));
    const rx = spreadX * radialNorm;
    const rz = spreadZ * radialNorm;
    const x = Math.cos(angle) * rx + randRange(-0.75, 0.75);
    const z = 0.65 - Math.sin(angle) * rz + randRange(-0.65, 0.55);
    drafts.push({
      kind: item.kind,
      sourceIndex: item.sourceIndex,
      x,
      z,
      radius: getShowcaseFootprintRadius(item.kind),
      scale: getScale(item.kind),
      baseY: getBaseY(item.kind),
      row: z < -spreadZ * 0.55 ? 2 : z < -2.2 ? 1 : 0,
      rotOffset: randRange(-0.55, 0.55),
    });
  }

  // 6. 2D Relaxation pass: prevent clipping between any two models AND keep clear of hero dais, foreground tree & dug-up grave
  const exclusions = [
    { x: 0, z: 1.1, r: 1.85 }, // Necromancer central dais
    {
      x: CHARACTER_GRAVEYARD_SCENERY_SPEC.foregroundTree.x,
      z: CHARACTER_GRAVEYARD_SCENERY_SPEC.foregroundTree.z,
      r: 2.15,
    },
    {
      x: CHARACTER_GRAVEYARD_SCENERY_SPEC.dugUpGrave.x,
      z: CHARACTER_GRAVEYARD_SCENERY_SPEC.dugUpGrave.z,
      r: 1.85,
    },
  ];
  const maxAbsX = Math.max(8.5, spreadX + 1.8);
  const minBoundZ = -(Math.max(7.2, spreadZ + 2.2));
  const maxBoundZ = 1.05;

  for (let iter = 0; iter < 16; iter++) {
    // Pairwise separation
    for (let i = 0; i < drafts.length; i++) {
      const a = drafts[i];
      for (let j = i + 1; j < drafts.length; j++) {
        const b = drafts[j];
        const minSep = a.radius + b.radius + 0.14;
        let dx = b.x - a.x;
        let dz = b.z - a.z;
        let d = Math.hypot(dx, dz);
        if (d < 0.001) {
          dx = 0.01 * (i % 2 === 0 ? 1 : -1);
          dz = -0.01;
          d = Math.hypot(dx, dz);
        }
        if (d < minSep) {
          const push = (minSep - d) * 0.52;
          const nx = dx / d;
          const nz = dz / d;
          // Larger anchors move less so small skeletons flow smoothly around Dragons & Bosses!
          const weightA = isSmallHordeUnit(a.kind) ? 0.65 : 0.35;
          const weightB = isSmallHordeUnit(b.kind) ? 0.65 : 0.35;
          const wSum = weightA + weightB;
          a.x -= nx * push * (weightA / wSum) * 2;
          a.z -= nz * push * (weightA / wSum) * 2;
          b.x += nx * push * (weightB / wSum) * 2;
          b.z += nz * push * (weightB / wSum) * 2;
        }
      }
    }

    // Exclusion zones & graveyard perimeter clamps
    for (let i = 0; i < drafts.length; i++) {
      const u = drafts[i];
      for (const ex of exclusions) {
        const minR = ex.r + u.radius;
        const dx = u.x - ex.x;
        const dz = u.z - ex.z;
        const d = Math.hypot(dx, dz);
        if (d < minR) {
          const nx = d > 0.001 ? dx / d : 0;
          const nz = d > 0.001 ? dz / d : -1;
          u.x = ex.x + nx * minR;
          u.z = ex.z + nz * minR;
        }
      }
      u.x = Math.max(-maxAbsX, Math.min(maxAbsX, u.x));
      u.z = Math.max(minBoundZ, Math.min(maxBoundZ, u.z));
      // Keep units from crowding directly in front of the Necromancer's front camera sightline
      if (Math.abs(u.x) < 1.65 && u.z > -0.35) {
        u.z = -0.35 - u.radius * 0.5;
      }
    }
  }

  return drafts.map((u) => {
    const faceCamera = -Math.sign(u.x) * Math.min(0.42, Math.abs(u.x) * 0.055) + u.rotOffset;
    return {
      kind: u.kind,
      sourceIndex: u.sourceIndex,
      x: +u.x.toFixed(3),
      z: +u.z.toFixed(3),
      rotY: +faceCamera.toFixed(3),
      scale: u.scale,
      baseY: u.baseY,
      row: u.row,
    };
  });
}

/**
 * Dynamically zooms out the Character Screen graveyard camera as the player's horde accumulates
 * more character types, skeleton cap, and Lieutenants — granting a clear visual sense of achievement!
 */
export function computeShowcaseCameraFraming(
  hordeKinds: readonly UnitKind[],
  precomputedPlacements?: readonly ShowcaseUnitPlacement[]
): {
  defaultCam: ShowcaseCameraState;
  distinctTypeCount: number;
  totalUnits: number;
} {
  const distinctTypeCount = new Set(hordeKinds).size;
  const totalUnits = hordeKinds.length;
  const placements = precomputedPlacements ?? computeShowcaseHordeFormation(hordeKinds);

  let maxAbsX = 3.2;
  let minZ = -2.4;
  let giantBonus = 0;
  for (const p of placements) {
    maxAbsX = Math.max(maxAbsX, Math.abs(p.x) + p.scale * 0.75);
    minZ = Math.min(minZ, p.z - p.scale * 0.55);
    if (isDragonAlly(p.kind)) giantBonus += 0.95;
    else if (isZombieKingAlly(p.kind)) giantBonus += 0.48;
    else if (isGolemAlly(p.kind)) giantBonus += 0.3;
  }

  const extraTypes = Math.max(0, distinctTypeCount - 7);
  const extraUnits = Math.max(0, totalUnits - 16);
  const depthSpan = Math.max(0, -minZ - 3.5);
  const rawDistance =
    8.6 +
    extraTypes * 0.62 +
    extraUnits * 0.14 +
    depthSpan * 0.45 +
    Math.min(3.4, giantBonus) +
    Math.max(0, maxAbsX - 4.4) * 0.42;
  const distance = +Math.max(
    CHARACTER_SHOWCASE_CAMERA_BOX.minDistance,
    Math.min(CHARACTER_SHOWCASE_CAMERA_BOX.maxDistance - 0.8, rawDistance)
  ).toFixed(2);
  const pitch = +Math.min(0.46, 0.24 + extraTypes * 0.014 + Math.max(0, distance - 8.6) * 0.012).toFixed(3);
  const targetZ = +Math.max(-6.8, Math.min(-0.6, (1.1 + minZ) * 0.36)).toFixed(2);
  const targetY = +Math.min(2.6, 1.2 + Math.max(0, distance - 8.6) * 0.075).toFixed(2);

  return {
    defaultCam: {
      yaw: 0.04,
      pitch,
      distance,
      targetX: 0,
      targetY,
      targetZ,
    },
    distinctTypeCount,
    totalUnits,
  };
}

/**
 * Computes the Main Menu 3D diorama horde ring placements and expanding camera zoom-out frustum
 * so the Title Screen showcases ALL recruited Lieutenants + skeleton ranks and progressively
 * zooms out as the player accumulates more character types!
 */
export function computeTitleMenuHordePlan(state?: CampaignState | null): TitleMenuHordePlan {
  const fullKinds = buildFullHordeShowcaseKinds(state);
  const distinctTypeCount = new Set(fullKinds).size;

  const skels: UnitKind[] = [];
  const midLieutenants: UnitKind[] = [];
  const titans: UnitKind[] = [];
  for (const k of fullKinds) {
    if (isDragonAlly(k) || isZombieKingAlly(k)) titans.push(k);
    else if (isGolemAlly(k) || isApprenticeAlly(k)) midLieutenants.push(k);
    else skels.push(k);
  }
  // Ensure at least 8 honor-guard skeletons around the Necromancer on the title screen
  while (skels.length < 8) {
    skels.push(skels.length % 3 === 0 ? 'skeleton_archer' : 'skeleton');
  }

  const placements: Array<{ kind: UnitKind; x: number; z: number }> = [];
  // Ring 1 (split cleanly into inner + outer rings when skeleton cap grows large!)
  const splitInner = skels.length > 14 ? Math.ceil(skels.length * 0.45) : skels.length;
  const r1Inner = 3.8;
  const r1Outer = skels.length > 14 ? 5.6 : 3.8;
  for (let i = 0; i < splitInner; i++) {
    const a = (i / Math.max(1, splitInner)) * Math.PI * 2;
    placements.push({ kind: skels[i], x: +(Math.cos(a) * r1Inner).toFixed(2), z: +(Math.sin(a) * r1Inner).toFixed(2) });
  }
  const outerCount = skels.length - splitInner;
  for (let i = 0; i < outerCount; i++) {
    const a = (i / Math.max(1, outerCount)) * Math.PI * 2 + 0.2;
    placements.push({
      kind: skels[splitInner + i],
      x: +(Math.cos(a) * r1Outer).toFixed(2),
      z: +(Math.sin(a) * r1Outer).toFixed(2),
    });
  }
  const r1 = r1Outer;

  // Ring 2: Golems & Cultist Mage Apprentices
  const r2 = r1 + 2.8;
  for (let i = 0; i < midLieutenants.length; i++) {
    const a = (i / midLieutenants.length) * Math.PI * 2 + 0.35;
    placements.push({
      kind: midLieutenants[i],
      x: +(Math.cos(a) * r2).toFixed(2),
      z: +(Math.sin(a) * r2).toFixed(2),
    });
  }

  // Ring 3: Colossal Undead Dragons, Squirrel King & Zombified Kings!
  const hasMid = midLieutenants.length > 0;
  const r3 = hasMid ? r2 + 3.4 : r1 + 3.6;
  for (let i = 0; i < titans.length; i++) {
    const a = (i / titans.length) * Math.PI * 2 - 0.55;
    placements.push({
      kind: titans[i],
      x: +(Math.cos(a) * r3).toFixed(2),
      z: +(Math.sin(a) * r3).toFixed(2),
    });
  }

  const maxHordeR = titans.length > 0 ? r3 : hasMid ? r2 : r1;
  const extraTypes = Math.max(0, distinctTypeCount - 6);
  const titleFrustum = +Math.min(
    38.0,
    22.5 + extraTypes * 1.45 + titans.length * 1.2 + midLieutenants.length * 0.55
  ).toFixed(2);
  const bonfireInnerR = +(maxHordeR + 3.2).toFixed(2);
  const bonfireOuterR = +(bonfireInnerR + 6.8).toFixed(2);
  const enemyRingR = +(bonfireInnerR + 3.6).toFixed(2);

  return {
    placements,
    titleFrustum,
    bonfireInnerR,
    bonfireOuterR,
    enemyRingR,
    distinctTypeCount,
  };
}

export interface ShowcaseCameraState {
  yaw: number;
  pitch: number;
  distance: number;
  targetX: number;
  targetY: number;
  targetZ: number;
}

export function clampShowcaseCameraPosition(state: ShowcaseCameraState): {
  state: ShowcaseCameraState;
  x: number;
  y: number;
  z: number;
} {
  const b = CHARACTER_SHOWCASE_CAMERA_BOX;
  const distance = Math.max(b.minDistance, Math.min(b.maxDistance, state.distance));
  const pitch = Math.max(b.minPitch, Math.min(b.maxPitch, state.pitch));
  const targetX = Math.max(b.targetMinX, Math.min(b.targetMaxX, state.targetX));
  const targetY = Math.max(b.targetMinY, Math.min(b.targetMaxY, state.targetY));
  const targetZ = Math.max(b.targetMinZ, Math.min(b.targetMaxZ, state.targetZ));
  const horiz = Math.cos(pitch) * distance;
  const rawX = targetX + Math.sin(state.yaw) * horiz;
  const rawY = targetY + Math.sin(pitch) * distance;
  const rawZ = targetZ + Math.cos(state.yaw) * horiz;
  return {
    state: { yaw: state.yaw, pitch, distance, targetX, targetY, targetZ },
    x: Math.max(b.minX, Math.min(b.maxX, rawX)),
    y: Math.max(b.minY, Math.min(b.maxY, rawY)),
    z: Math.max(b.minZ, Math.min(b.maxZ, rawZ)),
  };
}

export interface CharacterSpellStat {
  id: SpellId;
  icon: string;
  name: string;
  tierRoman: string;
  damage: number;
  manaCost: number;
  cooldownSec: number;
  summary: string;
  unlocked: boolean;
}

export interface CharacterStatsSummary {
  vitals: CharacterStatRow[];
  offense: CharacterStatRow[];
  horde: CharacterStatRow[];
  spells: CharacterSpellStat[];
  hordeShowcaseKinds: UnitKind[];
  activeTalentCount: number;
  lieutenantCount: number;
}

/**
 * Pure deterministic aggregator computing EVERY gameplay stat & animated horde showcase roster
 * for the Character Screen (`C` key / Pause Menu).
 */
export function buildCharacterStatsSummary(
  state: CampaignState,
  runtime?: CharacterRuntimeSnapshot
): CharacterStatsSummary {
  const maxHp = Math.round(runtime?.maxHp ?? Math.max(80, UNIT_STATS.necromancer.maxHp + state.maxHpBonus));
  const curHp = Math.round(runtime?.hp ?? maxHp);
  const maxMana = Math.round(runtime?.maxMana ?? Math.max(40, 100 + state.maxManaBonus));
  const curMana = Math.round(runtime?.mana ?? maxMana);
  const armor = UNIT_STATS.necromancer.armor + (state.armorBonus ?? 0);
  const moveSpeed = +(UNIT_STATS.necromancer.speed * (state.moveSpeedMult ?? 1)).toFixed(2);
  const shieldMax = Math.round(
    runtime?.shieldMaxHp ??
      computeBoneShieldMaxHp(state.maxHpBonus, state.shieldHpBonus ?? 0, state.talents?.talent_shield ?? 0)
  );
  const shieldCur = Math.round(runtime?.shieldHp ?? 0);
  const maxSouls = Math.round(
    runtime?.maxSouls ?? computeMaxSouls(state.skeletonCap, state.soulMeterUpgradeBonus ?? 0)
  );
  const curSouls = Math.round(runtime?.souls ?? maxSouls);
  const spiritRank = state.talents?.talent_spirit_roots ?? 0;
  const raiseCost = computeHordeReplenishSpiritCost(spiritRank);
  const healPerSoul = computeSoulHealPerPoint(state.soulSiphonHeal);
  const manaRegen = +(11 + state.manaRegenBonus).toFixed(1);
  const spellPowerPct = Math.round(state.spellPower * 100);
  const critPct = Math.round((state.critChance ?? 0) * 100);
  const cdrPct = Math.round(Math.max(0, (1 - (state.cooldownMult ?? 1)) * 100));

  const activeTalentCount = Object.values(state.talents ?? {}).reduce((a, b) => a + b, 0);
  const squirrelKingCount = state.squirrelKings?.length ?? 0;
  const zombieKingCount = state.zombieKings?.length ?? 0;
  const lieutenantCount =
    state.dragons.length + state.golems.length + state.apprentices.length + squirrelKingCount + zombieKingCount;

  const vitals: CharacterStatRow[] = [
    { label: 'Life', value: `${curHp} / ${maxHp}`, accent: '#ff7675' },
    { label: 'Bone Shield', value: shieldCur > 0 ? `${shieldCur} / ${shieldMax}` : `Max ${shieldMax}`, accent: '#7be8c4' },
    { label: 'Armor', value: `${armor}`, accent: '#cfd6e2' },
    { label: 'HP Regen', value: `+${state.hpRegen.toFixed(1)} /s`, accent: '#78e08f' },
    { label: 'Soul Heal-First', value: `+${healPerSoul} HP / Soul`, accent: '#62e688' },
    { label: 'Move Speed', value: `${moveSpeed} (${Math.round((state.moveSpeedMult ?? 1) * 100)}%)`, accent: '#9cf0ff' },
  ];

  const offense: CharacterStatRow[] = [
    { label: 'Mana', value: `${curMana} / ${maxMana}`, accent: '#70b8ff' },
    { label: 'Mana Regen', value: `+${manaRegen} /s`, accent: '#70b8ff' },
    { label: 'Spell Power', value: `${spellPowerPct}%`, accent: '#df78ff' },
    { label: 'Crit Chance', value: `${critPct}%`, accent: '#ffd166' },
    { label: 'Cooldown Red.', value: `${cdrPct}%`, accent: '#8af0ff' },
    { label: 'Homing Rank', value: state.homingLevel > 0 ? `Tier ${ROMAN_TIER[state.homingLevel] ?? state.homingLevel}` : 'None', accent: '#78e08f' },
  ];

  const horde: CharacterStatRow[] = [
    { label: 'Skeleton Cap', value: `${runtime?.skeletonCount ?? state.startingSkeletons} / ${state.skeletonCap}`, accent: '#dfd6c3' },
    { label: 'Soul Meter', value: `${curSouls} / ${maxSouls}`, accent: '#6df2cf' },
    { label: 'Raise Cost', value: `${raiseCost} Souls`, accent: '#c094ff' },
    {
      label: 'Lieutenants',
      value: `${lieutenantCount} (🐉${state.dragons.length} 🧟👑${zombieKingCount + squirrelKingCount} 🗿${state.golems.length} 🧙${state.apprentices.length})`,
      accent: '#ffd166',
    },
    { label: 'Stolen Gold', value: `${Math.floor(state.stolenGold)}g`, accent: '#ffd166' },
    { label: 'Talents Invested', value: `${activeTalentCount} pts`, accent: '#ffe07a' },
  ];

  const spells: CharacterSpellStat[] = SPELL_ORDER.map((id) => {
    const def = SPELL_DEFS[id];
    const tier = state.spellLevels[id] ?? 1;
    const spec = getSpellTierSpec(id, tier);
    const cdMult =
      (state.cooldownMult ?? 1) *
      (id === 'magic_missile' ? Math.max(0.65, 1 - (state.talents?.talent_missile ?? 0) * 0.1) : 1);
    return {
      id,
      icon: def.icon,
      name: spec.tierName,
      tierRoman: ROMAN_TIER[tier] ?? 'I',
      damage: getSpellDisplayDamage(id, tier, state.spellPower),
      manaCost: spec.manaCost,
      cooldownSec: +Math.max(0.18, spec.cooldown * cdMult).toFixed(2),
      summary: spec.summary,
      unlocked: state.unlockedSpells.includes(id),
    };
  });

  // Build FULL animated horde showcase behind the Necromancer including ALL Lieutenants!
  const hordeShowcaseKinds = buildFullHordeShowcaseKinds(state);

  return {
    vitals,
    offense,
    horde,
    spells,
    hordeShowcaseKinds,
    activeTalentCount,
    lieutenantCount,
  };
}
