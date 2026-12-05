import { formatUnitKindLabel } from '../sim/deathReplay';
import { isFlyingKind, UNIT_STATS, type KingElement, type SpecialEventId, type TownTheme, type UnitKind } from '../types';
import { buildEnemyPortraitSvg, resolveEnemyCombatProfile } from './enemyPreview';

export interface PauseLandscapePalette {
  bg: number;
  fog: number;
  floor: number;
  key: number;
  rim: number;
  glow: number;
  flameOuter: number;
  flameCore: number;
  spark: number;
  stone: number;
  daisRing: number;
}

export interface PauseDioramaSpec {
  kingKind: UnitKind;
  theme: TownTheme;
  hordeKinds: UnitKind[];
  displayMode: 'background-landscape';
  onRunestone: false;
}

export interface PauseHordePlacement {
  id: string;
  kind: UnitKind;
  isSpecial: boolean;
  x: number;
  z: number;
  rotY: number;
  scale: number;
  baseY: number;
  isFlying: boolean;
}

export interface PauseEnemyTooltipData {
  id: string;
  kind: UnitKind;
  name: string;
  roleTag: string;
  accentColor: string;
  hp: number;
  maxHp: number;
  mana: number;
  maxMana: number;
  armor: number;
  damage: number;
  resistances: string[];
  traits: string[];
}

export function resolvePauseKingKind(element: KingElement): UnitKind {
  switch (element) {
    case 'omni':
      return 'omniking';
    case 'ice':
      return 'king_ice';
    case 'lightning':
      return 'king_lightning';
    case 'fire':
    default:
      return 'king_fire';
  }
}

export function resolvePauseLandscapeTheme(
  kingElement: KingElement,
  townTheme?: TownTheme | null
): TownTheme {
  if (townTheme) return townTheme;
  return kingElement;
}

const THEME_SPECIAL_ROSTERS: Record<TownTheme, readonly UnitKind[]> = {
  fire: ['hydra', 'obsidian_knight', 'magma_hound', 'cinder_archer', 'fire_elemental', 'flying_demon', 'giant'],
  ice: ['yeti', 'glacial_golem', 'frost_wisp', 'winter_wolf', 'polar_bear', 'giant', 'knight'],
  lightning: ['lightning_eagle', 'storm_valkyrie', 'tesla_acolyte', 'volt_hound', 'gargoyle', 'giant', 'mage'],
  forest: ['orc', 'troll', 'briar_ent', 'thorn_sprite', 'dire_boar', 'bear_king', 'raccoon_king'],
  cave: ['ogre', 'cave_troll', 'spore_shaman', 'tunnel_stalker', 'goblin_king', 'bear', 'skeleton_archer'],
  plains: ['lion_king', 'elephant', 'rhino_charger', 'vulture_swooper', 'hyena_raider', 'lion', 'plains_shaman'],
  mountain: ['gryphon', 'rune_dwarf', 'mountain_ram', 'stone_slinger', 'giant', 'knight', 'mage'],
  temple: ['rival_necromancer', 'arcane_sentinel', 'spell_weaver', 'void_acolyte', 'gargoyle', 'mage', 'cleric'],
  neutral: ['champion', 'town_halberdier', 'plague_alchemist', 'hound_master', 'gargoyle', 'giant', 'knight'],
  omni: ['imperial_paladin', 'astral_mage', 'aegis_warden', 'hydra', 'yeti', 'lightning_eagle', 'rival_necromancer'],
};

const THEME_BASIC_POPULATION: Record<TownTheme, readonly UnitKind[]> = {
  fire: ['militia', 'militia', 'militia', 'archer', 'crossbowman'],
  ice: ['militia', 'militia', 'militia', 'archer', 'crossbowman'],
  lightning: ['militia', 'militia', 'militia', 'archer', 'crossbowman'],
  forest: ['squirrel', 'squirrel', 'squirrel', 'wolf', 'spider', 'snake', 'lumberjack'],
  cave: ['goblin', 'goblin', 'goblin', 'skeleton', 'bat'],
  plains: ['zebra', 'zebra', 'monkey', 'bison', 'lion'],
  mountain: ['militia', 'militia', 'militia', 'archer', 'crossbowman'],
  temple: ['militia', 'militia', 'archer', 'crossbowman', 'skeleton'],
  neutral: ['militia', 'militia', 'militia', 'militia', 'archer', 'crossbowman'],
  omni: ['militia', 'militia', 'archer', 'crossbowman', 'knight'],
};

export function isPauseBasicPopulationKind(kind: UnitKind): boolean {
  return (
    kind === 'militia' ||
    kind === 'archer' ||
    kind === 'crossbowman' ||
    kind === 'squirrel' ||
    kind === 'goblin' ||
    kind === 'wolf' ||
    kind === 'spider' ||
    kind === 'snake' ||
    kind === 'bat' ||
    kind === 'skeleton' ||
    kind === 'lumberjack' ||
    kind === 'chicken' ||
    kind === 'zebra' ||
    kind === 'monkey'
  );
}

/**
 * Builds a bustling, level-accurate enemy horde displayed behind the Sovereign King
 * in the full-background Pause Menu landscape diorama:
 * - Signature Special Units / Bosses / Elites up front (~6-8 units)
 * - A rich general population of basic townspeople or biome rank-and-file (~18-20 units)
 *   filling out the scene and surrounding the special units!
 */
export function buildPauseLevelHordeKinds(params: {
  kingElement: KingElement;
  townTheme?: TownTheme | null;
  specialEvent?: SpecialEventId;
  liveEnemyKinds?: readonly UnitKind[];
}): UnitKind[] {
  const theme = resolvePauseLandscapeTheme(params.kingElement, params.townTheme);
  const specials: UnitKind[] = [];
  const pushUniqueSpecial = (k: UnitKind, maxCount = 1): void => {
    const existing = specials.filter((x) => x === k).length;
    if (existing < maxCount && specials.length < 7) {
      specials.push(k);
    }
  };

  // 1. Active Special Event signature leader up front
  if (params.specialEvent === 'forest_squirrels') pushUniqueSpecial('squirrel_king');
  else if (params.specialEvent === 'arcane_uprising') pushUniqueSpecial('arcane_archmage');
  else if (params.specialEvent === 'rival_necromancer') pushUniqueSpecial('rival_necromancer');
  else if (params.specialEvent === 'two_headed_ogre') pushUniqueSpecial('two_headed_ogre');
  else if (params.specialEvent === 'hill_giant_king') pushUniqueSpecial('hill_giant_king');
  else if (params.specialEvent === 'dragon_intrusion') {
    const dKind: UnitKind =
      theme === 'ice' ? 'dragon_ice' : theme === 'lightning' ? 'dragon_lightning' : 'dragon_fire';
    pushUniqueSpecial(dKind);
  }

  // 2. Live battlefield special/elite enemy kinds currently active in combat
  if (params.liveEnemyKinds && params.liveEnemyKinds.length > 0) {
    for (const k of params.liveEnemyKinds) {
      if (
        k === 'necromancer' ||
        k === 'king' ||
        k === 'king_fire' ||
        k === 'king_ice' ||
        k === 'king_lightning' ||
        k === 'omniking' ||
        k === 'chicken' ||
        isPauseBasicPopulationKind(k)
      ) {
        continue;
      }
      pushUniqueSpecial(k, 1);
    }
  }

  // 3. Fill remaining special slots from the current biome's signature elites/minibosses
  const themeSpecials = THEME_SPECIAL_ROSTERS[theme] ?? THEME_SPECIAL_ROSTERS.neutral;
  for (const k of themeSpecials) {
    pushUniqueSpecial(k, 1);
  }

  // 4. Fill out a large general population of basic townspeople / basic biome units (18 units!)
  const basicPool = THEME_BASIC_POPULATION[theme] ?? THEME_BASIC_POPULATION.neutral;
  const basics: UnitKind[] = [];
  const basicTargetCount = 18;
  for (let i = 0; i < basicTargetCount; i++) {
    basics.push(basicPool[i % basicPool.length]);
  }

  return [...specials, ...basics];
}

function getPauseFootprintRadius(kind: UnitKind): number {
  if (kind === 'dragon_fire' || kind === 'dragon_ice' || kind === 'dragon_lightning') return 1.45;
  if (
    kind === 'two_headed_ogre' ||
    kind === 'hill_giant_king' ||
    kind === 'squirrel_king' ||
    kind === 'bear_king' ||
    kind === 'goblin_king' ||
    kind === 'lion_king' ||
    kind === 'elephant' ||
    kind === 'hydra' ||
    kind === 'giant' ||
    kind === 'ogre' ||
    kind === 'orc' ||
    kind === 'yeti'
  ) {
    return 0.92;
  }
  if (!isPauseBasicPopulationKind(kind)) return 0.68;
  return 0.48;
}

/**
 * Lays out the Pause Menu enemy horde with natural randomized dispersion matching the Character Screen:
 * - Special/elite units stand UP FRONT right behind the Sovereign King
 * - Large numbers of basic townspeople / biome rank-and-file surround the special units
 *   and disperse naturally across the entire landscape to fill out the general population!
 */
export function computePauseHordeFormation(
  hordeKinds: readonly UnitKind[],
  seed = 2027
): PauseHordePlacement[] {
  if (hordeKinds.length === 0) return [];

  let s = (Math.floor(seed) >>> 0) || 2027;
  const rand = (): number => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const randRange = (lo: number, hi: number): number => lo + rand() * (hi - lo);

  const specials: Array<{ kind: UnitKind; idx: number }> = [];
  const basics: Array<{ kind: UnitKind; idx: number }> = [];
  for (let i = 0; i < hordeKinds.length; i++) {
    const k = hordeKinds[i];
    if (isPauseBasicPopulationKind(k)) basics.push({ kind: k, idx: i });
    else specials.push({ kind: k, idx: i });
  }

  const shuffle = <T>(arr: T[]): void => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
  };
  shuffle(specials);
  shuffle(basics);

  const getScale = (kind: UnitKind): number => {
    if (kind === 'dragon_fire' || kind === 'dragon_ice' || kind === 'dragon_lightning') return 1.38;
    if (
      kind === 'giant' ||
      kind === 'ogre' ||
      kind === 'orc' ||
      kind === 'hydra' ||
      kind === 'yeti' ||
      kind === 'two_headed_ogre' ||
      kind === 'hill_giant_king' ||
      kind === 'bear_king' ||
      kind === 'squirrel_king' ||
      kind === 'goblin_king' ||
      kind === 'lion_king' ||
      kind === 'elephant'
    ) {
      return 1.14;
    }
    if (kind === 'squirrel' || kind === 'spider' || kind === 'snake' || kind === 'bat') return 0.85;
    if (isPauseBasicPopulationKind(kind)) return 0.92;
    return 1.02;
  };

  interface DraftEnemy {
    id: string;
    kind: UnitKind;
    isSpecial: boolean;
    x: number;
    z: number;
    radius: number;
    scale: number;
    baseY: number;
    isFlying: boolean;
    rotOffset: number;
  }

  const drafts: DraftEnemy[] = [];
  const specialAnchors: DraftEnemy[] = [];

  // 1. Place Special / Elite / Boss Units UP FRONT right behind the Sovereign King!
  for (let i = 0; i < specials.length; i++) {
    const item = specials[i];
    const spreadFrac = specials.length === 1 ? 0 : (i / (specials.length - 1)) * 2 - 1;
    const x = spreadFrac * Math.min(5.2, specials.length * 0.92) + randRange(-0.65, 0.65);
    const z = randRange(-2.95, -0.55) - Math.abs(spreadFrac) * 0.55;
    const flying = isFlyingKind(item.kind);
    const u: DraftEnemy = {
      id: `pause_special_${item.idx}_${item.kind}`,
      kind: item.kind,
      isSpecial: true,
      x,
      z,
      radius: getPauseFootprintRadius(item.kind),
      scale: getScale(item.kind),
      baseY: flying ? 1.65 : 0,
      isFlying: flying,
      rotOffset: randRange(-0.3, 0.3),
    };
    drafts.push(u);
    specialAnchors.push(u);
  }

  // 2. Surround upfront Special Units with basic townspeople / biome rank-and-file!
  let basicCursor = 0;
  for (let aIdx = 0; aIdx < specialAnchors.length && basicCursor < basics.length; aIdx++) {
    const anchor = specialAnchors[aIdx];
    const escortCount = anchor.radius >= 0.9 ? 2 : 1;
    const baseOrbit = anchor.radius + 1.05;
    const startTheta = randRange(0, Math.PI * 2);
    for (let e = 0; e < escortCount && basicCursor < basics.length; e++) {
      const b = basics[basicCursor++];
      const theta = startTheta + (e / escortCount) * Math.PI * 2 + randRange(-0.45, 0.45);
      const orbitR = baseOrbit + randRange(-0.12, 0.55);
      const flying = isFlyingKind(b.kind);
      drafts.push({
        id: `pause_basic_${b.idx}_${b.kind}`,
        kind: b.kind,
        isSpecial: false,
        x: anchor.x + Math.cos(theta) * orbitR,
        z: anchor.z + Math.sin(theta) * orbitR - 0.35,
        radius: getPauseFootprintRadius(b.kind),
        scale: getScale(b.kind),
        baseY: flying ? 1.5 : 0,
        isFlying: flying,
        rotOffset: randRange(-0.48, 0.48),
      });
    }
  }

  // 3. Disperse remaining general population naturally around the flanks & background!
  const spreadX = 8.4;
  const spreadZ = 7.2;
  while (basicCursor < basics.length) {
    const b = basics[basicCursor++];
    const angle = randRange(-0.06, Math.PI + 0.06);
    const radialNorm = Math.sqrt(randRange(0.2, 1.0));
    const flying = isFlyingKind(b.kind);
    drafts.push({
      id: `pause_basic_${b.idx}_${b.kind}`,
      kind: b.kind,
      isSpecial: false,
      x: Math.cos(angle) * spreadX * radialNorm + randRange(-0.7, 0.7),
      z: 0.35 - Math.sin(angle) * spreadZ * radialNorm + randRange(-0.6, 0.5),
      radius: getPauseFootprintRadius(b.kind),
      scale: getScale(b.kind),
      baseY: flying ? 1.5 : 0,
      isFlying: flying,
      rotOffset: randRange(-0.52, 0.52),
    });
  }

  // 4. 2D Relaxation pass: keep units collision-free and clear of the King's dais & braziers!
  const exclusions = [
    { x: 0, z: 1.05, r: 2.05 }, // Sovereign King royal dais
    { x: -3.2, z: -4.4, r: 0.9 },
    { x: 3.2, z: -4.4, r: 0.9 },
    { x: -5.4, z: -1.4, r: 0.9 },
    { x: 5.4, z: -1.4, r: 0.9 },
  ];

  for (let iter = 0; iter < 16; iter++) {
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
          const wA = a.isSpecial ? 0.32 : 0.68;
          const wB = b.isSpecial ? 0.32 : 0.68;
          const wSum = wA + wB;
          a.x -= nx * push * (wA / wSum) * 2;
          a.z -= nz * push * (wA / wSum) * 2;
          b.x += nx * push * (wB / wSum) * 2;
          b.z += nz * push * (wB / wSum) * 2;
        }
      }
    }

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
      u.x = Math.max(-9.4, Math.min(9.4, u.x));
      if (u.isSpecial) {
        // Keep special units prominently up front!
        u.z = Math.max(-3.6, Math.min(0.15, u.z));
      } else {
        u.z = Math.max(-8.2, Math.min(0.95, u.z));
      }
      // Keep direct sightline in front of Sovereign King unobstructed
      if (Math.abs(u.x) < 1.85 && u.z > -0.45) {
        u.z = -0.45 - u.radius * 0.5;
      }
    }
  }

  return drafts.map((u) => ({
    id: u.id,
    kind: u.kind,
    isSpecial: u.isSpecial,
    x: +u.x.toFixed(3),
    z: +u.z.toFixed(3),
    rotY: +(-Math.sign(u.x) * Math.min(0.4, Math.abs(u.x) * 0.055) + u.rotOffset).toFixed(3),
    scale: u.scale,
    baseY: u.baseY,
    isFlying: u.isFlying,
  }));
}

/**
 * Builds the Pause Menu hover stat preview data for any Sovereign King or enemy horde unit,
 * scaled to the active Realm Level.
 */
export function buildPauseUnitTooltip(opts: {
  id: string;
  kind: UnitKind;
  realmLevel?: number;
  customName?: string;
}): PauseEnemyTooltipData {
  const profile = resolveEnemyCombatProfile(opts.kind);
  const stats = UNIT_STATS[opts.kind];
  const realm = Math.max(1, opts.realmLevel ?? 1);
  const hpScale = 1 + (realm - 1) * 0.28;
  const dmgScale = 1 + (realm - 1) * 0.18;
  const maxHp = Math.max(1, Math.round(stats.maxHp * hpScale));
  const damage = Math.max(1, Math.round(stats.damage * dmgScale));

  return {
    id: opts.id,
    kind: opts.kind,
    name: opts.customName?.trim() || formatUnitKindLabel(opts.kind),
    roleTag: profile.roleTag,
    accentColor: profile.accentColor,
    hp: maxHp,
    maxHp,
    mana: profile.maxMana,
    maxMana: profile.maxMana,
    armor: stats.armor,
    damage,
    resistances: [...profile.resistances],
    traits: [...profile.baseTraits],
  };
}

function escapePauseTooltipHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderPauseEnemyTooltipHtml(data: PauseEnemyTooltipData): string {
  const resText = data.resistances.length > 0 ? data.resistances.join(' · ') : 'None';
  const traitsHtml = data.traits
    .map((t) => `<span class="enemy-preview-trait">${escapePauseTooltipHtml(t)}</span>`)
    .join('');

  return `
    <div class="enemy-preview-head">
      <div class="enemy-preview-portrait">${buildEnemyPortraitSvg(data.kind, data.accentColor)}</div>
      <div class="enemy-preview-ident">
        <div class="enemy-preview-role" style="color:${data.accentColor}">${escapePauseTooltipHtml(data.roleTag)}</div>
        <div class="enemy-preview-name">${escapePauseTooltipHtml(data.name)}</div>
      </div>
    </div>
    <div class="enemy-preview-bars">
      <div class="enemy-preview-bar-row">
        <span class="enemy-preview-bar-lbl">HP</span>
        <div class="enemy-preview-track"><div class="enemy-preview-fill hp" style="width:100%"></div></div>
        <span class="enemy-preview-bar-val">${data.hp} / ${data.maxHp}</span>
      </div>
      <div class="enemy-preview-bar-row">
        <span class="enemy-preview-bar-lbl">MP</span>
        <div class="enemy-preview-track"><div class="enemy-preview-fill mp" style="width:${data.maxMana > 0 ? '100' : '0'}%"></div></div>
        <span class="enemy-preview-bar-val">${data.maxMana > 0 ? `${data.mana} / ${data.maxMana}` : '—'}</span>
      </div>
    </div>
    <div class="enemy-preview-defenses">
      <span class="enemy-preview-def-item">🛡 Armor <strong>${data.armor}</strong></span>
      <span class="enemy-preview-def-item">⚔ DMG <strong>${data.damage}</strong></span>
      <span class="enemy-preview-def-item">✦ Res <strong>${escapePauseTooltipHtml(resText)}</strong></span>
    </div>
    <div class="enemy-preview-traits">${traitsHtml}</div>
  `;
}

export function buildPauseDioramaSpec(params: {
  kingElement: KingElement;
  townTheme?: TownTheme | null;
  specialEvent?: SpecialEventId;
  liveEnemyKinds?: readonly UnitKind[];
}): PauseDioramaSpec {
  return {
    kingKind: resolvePauseKingKind(params.kingElement),
    theme: resolvePauseLandscapeTheme(params.kingElement, params.townTheme),
    hordeKinds: buildPauseLevelHordeKinds(params),
    displayMode: 'background-landscape',
    onRunestone: false,
  };
}

export function getPauseLandscapePalette(
  kingElement: KingElement,
  townTheme?: TownTheme | null
): PauseLandscapePalette {
  const theme = resolvePauseLandscapeTheme(kingElement, townTheme);
  switch (theme) {
    case 'fire':
      return {
        bg: 0x1a0b08,
        fog: 0x1a0b08,
        floor: 0x261512,
        key: 0xffd2ad,
        rim: 0xff5a1f,
        glow: 0xff6b24,
        flameOuter: 0xff5414,
        flameCore: 0xffe478,
        spark: 0xff9436,
        stone: 0x3b2c2a,
        daisRing: 0xff6b24,
      };
    case 'ice':
      return {
        bg: 0x091624,
        fog: 0x091624,
        floor: 0x17293b,
        key: 0xdcf4ff,
        rim: 0x52ccff,
        glow: 0x6ec9f0,
        flameOuter: 0x3bb8ff,
        flameCore: 0xdff8ff,
        spark: 0xbaf2ff,
        stone: 0x3c5268,
        daisRing: 0x6ec9f0,
      };
    case 'lightning':
      return {
        bg: 0x0f0b20,
        fog: 0x0f0b20,
        floor: 0x1b1a2b,
        key: 0xd9d4ff,
        rim: 0xb78cff,
        glow: 0x9cf0ff,
        flameOuter: 0x9c6bff,
        flameCore: 0xdcf8ff,
        spark: 0x9cf0ff,
        stone: 0x3a3752,
        daisRing: 0xb78cff,
      };
    case 'forest':
      return {
        bg: 0x0b1610,
        fog: 0x0b1610,
        floor: 0x18261a,
        key: 0xcbe8c8,
        rim: 0x78e08f,
        glow: 0x8df078,
        flameOuter: 0xff7b29,
        flameCore: 0xffe885,
        spark: 0xa4f088,
        stone: 0x3b453a,
        daisRing: 0x78e08f,
      };
    case 'cave':
      return {
        bg: 0x120f0d,
        fog: 0x120f0d,
        floor: 0x241e18,
        key: 0xe6cfa8,
        rim: 0xd9a441,
        glow: 0xff8c38,
        flameOuter: 0xff661a,
        flameCore: 0xffe484,
        spark: 0xf0be5c,
        stone: 0x453b31,
        daisRing: 0xd9a441,
      };
    case 'plains':
      return {
        bg: 0x1c140b,
        fog: 0x21170d,
        floor: 0x332515,
        key: 0xffe2ad,
        rim: 0xf2b94b,
        glow: 0xffc857,
        flameOuter: 0xe68422,
        flameCore: 0xfff09e,
        spark: 0xf5ca6e,
        stone: 0x5c4529,
        daisRing: 0xf2c86b,
      };
    case 'mountain':
      return {
        bg: 0x0f161f,
        fog: 0x0f161f,
        floor: 0x222933,
        key: 0xd4e2f2,
        rim: 0x8fb8d8,
        glow: 0xa8d0f0,
        flameOuter: 0xff7626,
        flameCore: 0xffe894,
        spark: 0xd8ecff,
        stone: 0x4b5461,
        daisRing: 0xa8c2d6,
      };
    case 'temple':
      return {
        bg: 0x130b1d,
        fog: 0x130b1d,
        floor: 0x22172e,
        key: 0xe2ccff,
        rim: 0xd06eff,
        glow: 0xc86bff,
        flameOuter: 0xb94cff,
        flameCore: 0xf4ccff,
        spark: 0xdf9cff,
        stone: 0x443554,
        daisRing: 0xd08cff,
      };
    case 'omni':
      return {
        bg: 0x160d1c,
        fog: 0x160d1c,
        floor: 0x221926,
        key: 0xffe8b3,
        rim: 0xffb830,
        glow: 0xffd166,
        flameOuter: 0xff881c,
        flameCore: 0xfff2a8,
        spark: 0xffe484,
        stone: 0x46394d,
        daisRing: 0xffe07a,
      };
    case 'neutral':
    default:
      return {
        bg: 0x121016,
        fog: 0x121016,
        floor: 0x211e1a,
        key: 0xe8d9be,
        rim: kingElement === 'ice' ? 0x6ec9f0 : kingElement === 'lightning' ? 0xb78cff : 0xf0a648,
        glow: 0xf0b85c,
        flameOuter: 0xff6b22,
        flameCore: 0xffe680,
        spark: 0xffcc70,
        stone: 0x47423c,
        daisRing: 0xd4b36c,
      };
  }
}
