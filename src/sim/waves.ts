import type { Difficulty, TownTheme } from '../types';
import { BIOME_ENEMY_VARIANTS, type BiomeVariantKind } from './biomeVariants';

export interface WaveCounts {
  militia: number;
  knights: number;
  clerics: number;
  mages: number;
  archers: number;
  crossbowmen: number;
  giants: number;
}

export interface ThemedWaveExtras {
  bats: number;
  flyingDemons: number;
  imps: number;
  wolves: number;
  squirrels: number;
  spiders: number;
  snakes: number;
  lumberjacks: number;
  orcs: number;
  trolls: number;
  goblins: number;
  ogres: number;
  caveBears: number;
  caveSkeletons: number;
  chickens: number;
  rivalAcolytes: number;
  lightningEagles: number;
  bearKings: number;
  raccoonKings: number;
  fireElementals: number;
  hydras: number;
  polarBears: number;
  yetis: number;
  gryphons: number;
  gargoyles: number;
  bison: number;
  zebras: number;
  elephants: number;
  monkeys: number;
  plainsShamans: number;
  lions: number;
  biomeVariants: Array<{ kind: BiomeVariantKind; count: number }>;
}

export function isPlainsSavannaTheme(theme: TownTheme): boolean {
  return theme === 'plains';
}

export function isForestAnimalOnlyTheme(theme: TownTheme): boolean {
  return theme === 'forest';
}

export function isCaveGoblinTheme(theme: TownTheme): boolean {
  return theme === 'cave';
}

/**
 * Computes defender wave composition for a campaign town wave, including
 * Difficulty (Easy / Normal / Hard), Realm scaling, late-tier Mage surges,
 * Giants, and Royal Gold Pool punishments.
 */
export function computeCampaignWaveCounts(
  tier: number,
  waveIndex: number,
  realmLevel: number,
  royalGold: number,
  difficulty: Difficulty = 'standard'
): WaveCounts {
  const realmLvl = Math.max(1, realmLevel);
  const realmBonus = Math.floor((realmLvl - 1) / 3);
  const isEasy = difficulty === 'easy';
  const isHard = difficulty === 'hard';

  const baseMilitia = 8 + tier * 2 + waveIndex * 2 + Math.min(6, realmBonus * 2);
  const militia = Math.max(5, Math.round(baseMilitia * (isEasy ? 0.78 : isHard ? 1.22 : 1.0)));

  const knights = Math.max(
    0,
    (tier >= 1 || waveIndex >= 2 ? 1 + tier + Math.floor(waveIndex / 2) : 0) +
      Math.min(4, realmBonus) +
      (isHard ? 1 : isEasy ? -1 : 0)
  );
  const clerics = Math.max(
    0,
    (tier >= 1 ? 1 + Math.floor((tier + waveIndex) / 2) : waveIndex >= 2 ? 1 : 0) +
      Math.min(2, Math.floor(realmBonus / 2)) +
      (isHard ? 1 : 0) -
      (isEasy && waveIndex === 1 ? 1 : 0)
  );
  const lateTierMageSurge = tier >= 2 ? (tier - 1) * 2 : 0;
  const mages = Math.max(
    1,
    1 +
      Math.floor((tier + waveIndex) / 2) +
      lateTierMageSurge +
      Math.min(4, Math.floor(realmLvl / 2)) +
      (royalGold >= 75 ? 1 : 0) +
      (isHard ? 1 : 0) -
      (isEasy ? 1 : 0)
  );
  const archers = Math.max(
    1,
    1 + tier + Math.floor(waveIndex / 2) + (isHard ? 1 : 0) - (isEasy ? 1 : 0)
  );
  const crossbowmen = Math.max(
    0,
    (tier >= 2 || realmLvl >= 2 ? 1 + Math.floor((tier + waveIndex) / 2) : 0) +
      (royalGold >= 50 ? 2 : 0) +
      (isHard && tier >= 1 ? 1 : 0) -
      (isEasy ? 1 : 0)
  );
  const giants = Math.max(
    0,
    (tier >= 2 || (tier >= 1 && realmLvl >= 2) ? 1 + (tier >= 4 && waveIndex >= 2 ? 1 : 0) : 0) +
      (royalGold >= 75 ? 1 : 0) +
      (isHard && tier >= 2 ? 1 : 0) -
      (isEasy && realmLvl <= 2 ? 1 : 0)
  );

  return { militia, knights, clerics, mages, archers, crossbowmen, giants };
}

export function computeSkirmishWaveCounts(waveNum: number): WaveCounts {
  const w = Math.max(1, waveNum);
  return {
    militia: Math.min(38, 10 + w * 2 + Math.floor(Math.max(0, w - 4) * 0.75)),
    knights: Math.min(16, 2 + Math.floor(w * 0.75)),
    clerics: Math.min(8, 1 + Math.floor(w * 0.45)),
    mages: Math.min(16, 2 + Math.floor(w * 0.9)),
    archers: Math.min(12, 2 + Math.floor(w * 0.6)),
    crossbowmen: w >= 2 ? Math.min(10, 1 + Math.floor(w * 0.55)) : 0,
    giants: w >= 2 ? Math.min(8, 1 + Math.floor((w - 1) / 2)) : 0,
  };
}

/**
 * Computes theme-specific ambient/flying/pack creatures for campaign town waves:
 * - Arcane Temples: Bats (flying, off-screen toward player)
 * - Mountains: Flying Demons (flying, off-screen toward player)
 * - Forests: Imps & Wolves
 * - Neutral Villages (towns): Chickens!
 * - Late tiers / higher realms: occasional Rival Necromancer acolyte enemy with their own mini-horde!
 */
export function computeThemedWaveExtras(params: {
  theme: TownTheme;
  tier: number;
  waveIndex: number;
  realmLevel: number;
  difficulty: Difficulty;
  isRivalEvent?: boolean;
}): ThemedWaveExtras {
  const { theme, tier, waveIndex, realmLevel, difficulty, isRivalEvent } = params;
  const isEasy = difficulty === 'easy';
  const isHard = difficulty === 'hard';
  const diffDelta = isHard ? 1 : isEasy ? -1 : 0;

  const bats =
    theme === 'temple'
      ? Math.max(3, 4 + Math.floor((tier + waveIndex) / 2) + Math.min(3, Math.floor(realmLevel / 3)) + diffDelta)
      : theme === 'cave'
        ? Math.max(3, 4 + Math.floor(waveIndex / 2) + (isHard ? 1 : 0))
        : theme === 'lightning'
          ? Math.max(2, 2 + Math.floor(waveIndex / 2))
          : 0;

  const flyingDemons =
    theme === 'mountain'
      ? Math.max(2, 2 + Math.floor((tier + waveIndex) / 2) + Math.min(2, Math.floor(realmLevel / 3)) + (isHard ? 1 : 0))
      : theme === 'fire'
        ? Math.max(1, 1 + Math.floor(waveIndex / 2))
        : 0;

  const imps =
    theme === 'fire'
      ? Math.max(2, 2 + Math.floor(waveIndex / 2) + diffDelta)
      : 0;

  // Forest is strictly ANIMAL-ONLY enemies: majority squirrels (>50%), plus basic snakes, spiders (zombifiable!), wolves, Bear King & Raccoon King!
  const wolves =
    theme === 'forest'
      ? Math.max(3, 3 + Math.floor((tier + waveIndex) / 2) + (isHard ? 1 : 0))
      : theme === 'mountain' || theme === 'ice'
        ? Math.max(2, 2 + Math.floor(waveIndex / 2))
        : 0;

  const spiders =
    theme === 'forest'
      ? Math.max(2, 2 + Math.floor((tier + waveIndex) / 2) + (isHard ? 1 : 0))
      : 0;

  const snakes =
    theme === 'forest'
      ? Math.max(3, 3 + Math.floor((tier + waveIndex) / 2) + diffDelta)
      : 0;

  // Basic Forest Lumberjacks alongside the woodland animals (while squirrels remain the strict majority!)
  const lumberjacks =
    theme === 'forest'
      ? Math.max(2, 2 + Math.floor(waveIndex / 2) + (isHard ? 1 : 0))
      : 0;

  // Forest Bear King, Raccoon King & Large Axe-Wielding Orc Mini-Bosses (accompanied by Axe-Throwing Trolls!)
  const bearKings = theme === 'forest' && waveIndex === 2 ? 1 : 0;
  const raccoonKings =
    theme === 'forest' && (waveIndex === 1 || waveIndex === 3) ? 1 : 0;
  const orcs =
    theme === 'forest'
      ? waveIndex >= 2
        ? 1 + (isHard && waveIndex >= 3 ? 1 : 0)
        : 1
      : 0;
  // Trolls generally accompany Forest Orcs, hurling spinning throwing axes from range!
  const trolls =
    theme === 'forest' && orcs > 0
      ? Math.max(2, orcs * 2 + (isHard ? 1 : 0))
      : 0;

  // Three thematic enemy variants unique to each biome (all 10 TownThemes = 30 variants!)
  const variantSpecs = BIOME_ENEMY_VARIANTS[theme] ?? [];
  const biomeVariants: Array<{ kind: BiomeVariantKind; count: number }> = variantSpecs.map((spec) => {
    const base =
      spec.tierWeight === 'basic'
        ? 2 + Math.floor(waveIndex / 2) + (isHard ? 1 : 0)
        : 1 + Math.floor((tier + waveIndex) / 3) + (isHard && waveIndex >= 3 ? 1 : 0);
    return { kind: spec.kind, count: Math.max(1, base) };
  });
  const biomeVariantTotal = biomeVariants.reduce((sum, v) => sum + v.count, 0);

  const nonSquirrelForestCount =
    wolves + spiders + snakes + lumberjacks + bearKings + raccoonKings + orcs + trolls + biomeVariantTotal;
  const squirrels =
    theme === 'forest'
      ? Math.max(
          nonSquirrelForestCount + 6,
          18 + tier * 2 + waveIndex * 2 + (isHard ? 5 : isEasy ? -2 : 0)
        )
      : 0;

  // Cave Goblin Encampment: Goblins are the primary enemy, joined by Cave Bears, Hostile Skeletons, Bats & huge Ogre mini-bosses!
  const goblins =
    theme === 'cave'
      ? Math.max(12, 14 + tier * 2 + waveIndex * 2 + (isHard ? 4 : isEasy ? -2 : 0))
      : 0;
  const ogres =
    theme === 'cave' && (waveIndex === 2 || (isHard && waveIndex === 4)) ? 1 : 0;
  const caveBears =
    theme === 'cave'
      ? Math.max(1, 1 + Math.floor(waveIndex / 2))
      : 0;
  const caveSkeletons =
    theme === 'cave'
      ? Math.max(3, 4 + Math.floor((tier + waveIndex) / 2))
      : 0;

  // Village chickens scurry out during neutral town battles
  const chickens =
    theme === 'neutral'
      ? waveIndex === 1
        ? 6
        : 4
      : 0;

  // Arcane environment: enemy Necromancers consistently spawn to summon their own undead hordes!
  // Also appears in late tiers/realms of non-forest/non-cave towns.
  const rivalAcolytes =
    theme === 'forest' || theme === 'cave'
      ? 0
      : theme === 'temple' && !isRivalEvent
        ? waveIndex >= 2
          ? 1 + (isHard && waveIndex >= 3 ? 1 : 0)
          : 1
        : !isRivalEvent &&
            waveIndex === 2 &&
            (tier >= 2 || realmLevel >= 2) &&
            (theme === 'neutral' || theme === 'mountain' || isHard)
          ? 1
          : 0;

  // Lightning environment: Electrical Eagle mini-boss swooping overhead!
  const lightningEagles =
    theme === 'lightning' && (waveIndex === 2 || (isHard && waveIndex === 4)) ? 1 : 0;

  // Fire environment: Hovering Blaze-like Fire Elementals & Multi-Headed Fire-Spitting Hydras!
  const fireElementals =
    theme === 'fire'
      ? Math.max(2, 2 + Math.floor(waveIndex / 2) + (isHard ? 1 : 0))
      : theme === 'omni'
        ? 2
        : 0;
  const hydras =
    theme === 'fire'
      ? waveIndex >= 2
        ? 1 + (isHard && waveIndex >= 4 ? 1 : 0)
        : 1
      : theme === 'omni' && waveIndex >= 2
        ? 1
        : 0;

  // Ice environment: Aggressive Polar Bears & towering Frost Yeti mini-boss!
  const polarBears =
    theme === 'ice'
      ? Math.max(1, 1 + Math.floor(waveIndex / 2) + (isHard ? 1 : 0))
      : theme === 'mountain' && waveIndex >= 2
        ? 1
        : 0;

  const yetis =
    theme === 'ice' && (waveIndex === 2 || (isHard && waveIndex === 4)) ? 1 : 0;

  // Mountain environment: Flying Gryphons swooping down from the alpine crags!
  const gryphons =
    theme === 'mountain'
      ? Math.max(2, 2 + Math.floor((tier + waveIndex) / 2) + (isHard ? 1 : 0))
      : 0;

  // Town defenders: Stone Gargoyles siding with the townspeople across fortified towns & citadels!
  const gargoyles =
    theme === 'neutral' || theme === 'temple' || theme === 'lightning' || theme === 'omni'
      ? Math.max(2, 1 + Math.floor((tier + waveIndex) / 2) + (isHard ? 1 : 0))
      : 0;

  // Plains / Dust Bowl Savanna roster: Bison herds, fast Zebras, towering Elephants, rock-throwing Monkeys, supporting Plains Shamans & Pride Lions!
  const bison =
    theme === 'plains'
      ? Math.max(4, 4 + tier + waveIndex + (isHard ? 2 : isEasy ? -1 : 0))
      : 0;
  const zebras =
    theme === 'plains'
      ? Math.max(4, 4 + tier + Math.floor(waveIndex * 1.5) + (isHard ? 2 : 0))
      : 0;
  const elephants =
    theme === 'plains' && (waveIndex >= 2 || tier >= 2)
      ? Math.max(1, 1 + (waveIndex >= 3 || isHard ? 1 : 0))
      : 0;
  const monkeys =
    theme === 'plains'
      ? Math.max(3, 3 + Math.floor((tier + waveIndex) / 2) + (isHard ? 1 : 0))
      : 0;
  const plainsShamans =
    theme === 'plains'
      ? Math.max(1, 1 + (waveIndex >= 2 ? 1 : 0) + (isHard ? 1 : 0))
      : 0;
  const lions =
    theme === 'plains'
      ? Math.max(2, 2 + Math.floor(waveIndex / 2) + (isHard ? 1 : 0))
      : 0;

  return {
    bats,
    flyingDemons,
    imps,
    wolves,
    squirrels,
    spiders,
    snakes,
    lumberjacks,
    orcs,
    trolls,
    goblins,
    ogres,
    caveBears,
    caveSkeletons,
    chickens,
    rivalAcolytes,
    lightningEagles,
    bearKings,
    raccoonKings,
    fireElementals,
    hydras,
    polarBears,
    yetis,
    gryphons,
    gargoyles,
    bison,
    zebras,
    elephants,
    monkeys,
    plainsShamans,
    lions,
    biomeVariants,
  };
}

export interface SkirmishLevelConfig {
  theme: TownTheme;
  name: string;
  isCastle: boolean;
}

export const SKIRMISH_RANDOM_THEMES: readonly TownTheme[] = [
  'neutral',
  'mountain',
  'cave',
  'forest',
  'plains',
  'temple',
  'fire',
  'ice',
  'lightning',
  'omni',
] as const;

export const SKIRMISH_THEME_NAMES: Readonly<Record<TownTheme, readonly string[]>> = {
  neutral: ['Ashen Crossroads', 'Crowfall Village', 'Ironmill Outskirts'],
  mountain: ['Granite Crag Pass', 'Frostpeak Quarry', 'Shattered Ridge'],
  cave: ['Echoing Goblin Cavern', 'Deephollow Grotto', 'Bonefang Cave'],
  forest: ['Whispering Canopy', 'Briarwood Ruins', 'Moonlit Thicket'],
  plains: ['Dust Bowl Savanna', 'Sunscorched Prairie', 'Lionrock Flats'],
  temple: ['Grand Arcane Library', 'Obsidian Spellvault', 'Hexspire Sanctum'],
  fire: ['Obsidian Caldera', 'Magma Rift Valley', 'Cinderforge Crater'],
  ice: ['Glacial Frost Basin', 'Permafrost Gorge', 'Rimecrown Tundra'],
  lightning: ['Stormspire Citadel', 'Tempest Crag', 'Thunderscar Reach'],
  omni: ['Omnicrown Throne', 'Sovereign Abyss', 'Celestial Ruins'],
};

/**
 * Rolls a fresh random level (biome theme, arena name & castle ruins flag)
 * for every Endless Skirmish run, avoiding repeating the previous run's theme back-to-back.
 */
export function rollRandomSkirmishLevel(
  excludeTheme?: TownTheme | null,
  rng: () => number = Math.random
): SkirmishLevelConfig {
  const pool =
    excludeTheme && SKIRMISH_RANDOM_THEMES.length > 1
      ? SKIRMISH_RANDOM_THEMES.filter((t) => t !== excludeTheme)
      : SKIRMISH_RANDOM_THEMES;
  const themeIdx = Math.min(pool.length - 1, Math.floor(Math.max(0, rng()) * pool.length));
  const theme = pool[themeIdx];
  const names = SKIRMISH_THEME_NAMES[theme];
  const nameIdx = Math.min(names.length - 1, Math.floor(Math.max(0, rng()) * names.length));
  const isCastle = theme === 'omni' ? true : theme === 'cave' ? false : rng() < 0.3;
  return {
    theme,
    name: names[nameIdx],
    isCastle,
  };
}
