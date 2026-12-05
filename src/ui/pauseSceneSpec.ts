import type { KingElement, SpecialEventId, TownTheme, UnitKind } from '../types';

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

const THEME_HORDE_ROSTERS: Record<TownTheme, readonly UnitKind[]> = {
  fire: [
    'knight',
    'hydra',
    'fire_elemental',
    'mage',
    'crossbowman',
    'flying_demon',
    'giant',
    'archer',
    'cleric',
  ],
  ice: [
    'knight',
    'knight',
    'yeti',
    'polar_bear',
    'mage',
    'archer',
    'crossbowman',
    'cleric',
    'giant',
  ],
  lightning: [
    'knight',
    'knight',
    'lightning_eagle',
    'gargoyle',
    'mage',
    'crossbowman',
    'archer',
    'cleric',
    'giant',
  ],
  forest: [
    'orc',
    'troll',
    'bear_king',
    'squirrel',
    'squirrel',
    'wolf',
    'spider',
    'lumberjack',
    'bear',
  ],
  cave: [
    'ogre',
    'goblin',
    'goblin',
    'bear',
    'bat',
    'skeleton',
    'skeleton_archer',
    'goblin',
    'knight',
  ],
  mountain: [
    'knight',
    'giant',
    'gryphon',
    'crossbowman',
    'archer',
    'mage',
    'cleric',
    'knight',
    'militia',
  ],
  temple: [
    'rival_necromancer',
    'gargoyle',
    'mage',
    'mage',
    'cleric',
    'knight',
    'crossbowman',
    'skeleton',
    'giant',
  ],
  neutral: [
    'knight',
    'knight',
    'gargoyle',
    'giant',
    'archer',
    'crossbowman',
    'cleric',
    'mage',
    'militia',
  ],
  omni: [
    'knight',
    'knight',
    'fire_elemental',
    'yeti',
    'lightning_eagle',
    'rival_necromancer',
    'giant',
    'mage',
    'cleric',
  ],
};

/**
 * Builds the King's level-accurate 9-unit enemy horde displayed behind the Sovereign King
 * in the full-background Pause Menu landscape diorama.
 * Combines live enemy types from the active battle (if any), Special Event signature foes,
 * and the current level's biome + royal guard roster.
 */
export function buildPauseLevelHordeKinds(params: {
  kingElement: KingElement;
  townTheme?: TownTheme | null;
  specialEvent?: SpecialEventId;
  liveEnemyKinds?: readonly UnitKind[];
}): UnitKind[] {
  const theme = resolvePauseLandscapeTheme(params.kingElement, params.townTheme);
  const result: UnitKind[] = [];

  // Prioritize up to 4 iconic non-king live enemy kinds currently active on the battlefield
  if (params.liveEnemyKinds && params.liveEnemyKinds.length > 0) {
    const counts = new Map<UnitKind, number>();
    for (const k of params.liveEnemyKinds) {
      if (
        k === 'necromancer' ||
        k === 'king' ||
        k === 'king_fire' ||
        k === 'king_ice' ||
        k === 'king_lightning' ||
        k === 'omniking' ||
        k === 'chicken'
      ) {
        continue;
      }
      const seen = counts.get(k) ?? 0;
      if (seen >= 2) continue;
      counts.set(k, seen + 1);
      result.push(k);
      if (result.length >= 4) break;
    }
  }

  // Inject signature Special Event units if the current level has an active Special Event
  if (params.specialEvent === 'forest_squirrels' && !result.includes('squirrel_king')) {
    result.unshift('squirrel_king');
  } else if (params.specialEvent === 'arcane_uprising' && !result.includes('arcane_archmage')) {
    result.unshift('arcane_archmage');
  } else if (params.specialEvent === 'rival_necromancer' && !result.includes('rival_necromancer')) {
    result.unshift('rival_necromancer');
  } else if (params.specialEvent === 'two_headed_ogre' && !result.includes('two_headed_ogre')) {
    result.unshift('two_headed_ogre');
  } else if (params.specialEvent === 'hill_giant_king' && !result.includes('hill_giant_king')) {
    result.unshift('hill_giant_king');
  }

  // Fill remaining ranks from the current level's themed army roster
  const baseRoster = THEME_HORDE_ROSTERS[theme] ?? THEME_HORDE_ROSTERS.neutral;
  for (const kind of baseRoster) {
    if (result.length >= 9) break;
    result.push(kind);
  }

  return result.slice(0, 9);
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
