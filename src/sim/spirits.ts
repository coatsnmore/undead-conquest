import type { SpiritKind, TownTheme } from '../types';
import { computeSpiritRootsCostMultiplier } from './soulEconomy';

export type SpiritAttackPattern =
  | 'soul_bolt'
  | 'ember_burst'
  | 'frost_lance'
  | 'storm_arc'
  | 'briar_wail'
  | 'sonic_shriek'
  | 'void_siphon'
  | 'crag_heave';

export interface SpiritBiomeSpec {
  kind: SpiritKind;
  name: string;
  empoweredName: string;
  biomeLabel: string;
  attackPattern: SpiritAttackPattern;
  powerTier: 'standard' | 'arcane' | 'elemental' | 'vanguard';
  primaryHex: number;
  glowHex: number;
  cssColor: string;
  traitSummary: string;
}

export const SPIRIT_SPECS: Readonly<Record<TownTheme, SpiritBiomeSpec>> = {
  neutral: {
    kind: 'spirit_neutral',
    name: 'Grave Wraith',
    empoweredName: 'Elder Grave Wraith',
    biomeLabel: 'Village Graveyard',
    attackPattern: 'soul_bolt',
    powerTier: 'standard',
    primaryHex: 0x8be8c2,
    glowHex: 0x4bf0a5,
    cssColor: '#8be8c2',
    traitSummary: 'Balanced spectral skirmisher firing piercing necrotic soul-bolts.',
  },
  fire: {
    kind: 'spirit_fire',
    name: 'Cinder Wraith',
    empoweredName: 'Pyre Arch-Wraith',
    biomeLabel: 'Volcanic Graveyard',
    attackPattern: 'ember_burst',
    powerTier: 'elemental',
    primaryHex: 0xff8a47,
    glowHex: 0xff521b,
    cssColor: '#ff8a47',
    traitSummary: 'Hurls blazing ember orbs that ignite foes (+Burn) and erupts in fire on death.',
  },
  ice: {
    kind: 'spirit_ice',
    name: 'Frost Specter',
    empoweredName: 'Glacial Arch-Specter',
    biomeLabel: 'Frozen Graveyard',
    attackPattern: 'frost_lance',
    powerTier: 'elemental',
    primaryHex: 0x8ce8ff,
    glowHex: 0x45d6ff,
    cssColor: '#8ce8ff',
    traitSummary: 'Fires chilling frost lances that slow enemy movement & attack speed.',
  },
  lightning: {
    kind: 'spirit_lightning',
    name: 'Storm Phantom',
    empoweredName: 'Tempest Arch-Phantom',
    biomeLabel: 'Storm Graveyard',
    attackPattern: 'storm_arc',
    powerTier: 'elemental',
    primaryHex: 0xc8a2ff,
    glowHex: 0x8af0ff,
    cssColor: '#cfa6ff',
    traitSummary: 'Swift ghost that chains 3-target lightning arcs across enemy clusters.',
  },
  forest: {
    kind: 'spirit_forest',
    name: 'Briar Banshee',
    empoweredName: 'Canopy Elder Banshee',
    biomeLabel: 'Woodland Tomb',
    attackPattern: 'briar_wail',
    powerTier: 'standard',
    primaryHex: 0x7ef089,
    glowHex: 0x3ed960,
    cssColor: '#8df096',
    traitSummary: 'Unleashes piercing emerald thorn wails that snare and slow woodland packs.',
  },
  plains: {
    kind: 'spirit_mountain',
    name: 'Dust Gale Wraith',
    empoweredName: 'Dust Bowl Arch-Wraith',
    biomeLabel: 'Savanna Bone Mound',
    attackPattern: 'sonic_shriek',
    powerTier: 'vanguard',
    primaryHex: 0xe6be78,
    glowHex: 0xd99b43,
    cssColor: '#f0cf8e',
    traitSummary: 'Channeling the dust bowl wind to blast enemies back with swirling sandbursts.',
  },
  cave: {
    kind: 'spirit_cave',
    name: 'Echo Poltergeist',
    empoweredName: 'Cavern Dread Poltergeist',
    biomeLabel: 'Cavern Ossuary',
    attackPattern: 'sonic_shriek',
    powerTier: 'vanguard',
    primaryHex: 0xa6e079,
    glowHex: 0xd9a441,
    cssColor: '#b8e88c',
    traitSummary: 'Emits echoing cavern shockwaves that damage and knock back surrounding foes.',
  },
  temple: {
    kind: 'spirit_arcane',
    name: 'Void Apparition',
    empoweredName: 'Astral Arch-Apparition',
    biomeLabel: 'Arcane Wizard Tower',
    attackPattern: 'void_siphon',
    powerTier: 'arcane',
    primaryHex: 0xdf78ff,
    glowHex: 0x9b5cff,
    cssColor: '#e694ff',
    traitSummary: 'Casts seeking arcane orbs that restore +1 Mana to the Necromancer on hit.',
  },
  mountain: {
    kind: 'spirit_mountain',
    name: 'Crag Revenant',
    empoweredName: 'Titan Crag Revenant',
    biomeLabel: 'Alpine Cairn',
    attackPattern: 'crag_heave',
    powerTier: 'vanguard',
    primaryHex: 0xd8c6a8,
    glowHex: 0x9bc4e2,
    cssColor: '#e2d2b8',
    traitSummary: 'High-HP armored spectral vanguard hurling splashing alpine stone shards.',
  },
  omni: {
    kind: 'spirit_arcane',
    name: 'Sovereign Shade',
    empoweredName: 'Omnicrown Arch-Shade',
    biomeLabel: 'Celestial Sanctuary',
    attackPattern: 'void_siphon',
    powerTier: 'arcane',
    primaryHex: 0xffe494,
    glowHex: 0xdf78ff,
    cssColor: '#ffe494',
    traitSummary: 'Radiant ancient spirit hurling seeking void orbs and siphoning Mana.',
  },
};

export function getSpiritSpecForTheme(theme: TownTheme): SpiritBiomeSpec {
  return SPIRIT_SPECS[theme] ?? SPIRIT_SPECS.neutral;
}

export function getSpiritSpecByKind(kind: SpiritKind): SpiritBiomeSpec {
  switch (kind) {
    case 'spirit_fire':
      return SPIRIT_SPECS.fire;
    case 'spirit_ice':
      return SPIRIT_SPECS.ice;
    case 'spirit_lightning':
      return SPIRIT_SPECS.lightning;
    case 'spirit_forest':
      return SPIRIT_SPECS.forest;
    case 'spirit_cave':
      return SPIRIT_SPECS.cave;
    case 'spirit_arcane':
      return SPIRIT_SPECS.temple;
    case 'spirit_mountain':
      return SPIRIT_SPECS.mountain;
    default:
      return SPIRIT_SPECS.neutral;
  }
}

export const SARCOPHAGUS_TUNING = {
  channelRadius: 2.8,
  channelDurationSec: 1.2,
  baseSoulCost: 6,
  overchargeSoulCost: 12,
  baseSpiritCount: 2,
  overchargeSpiritCount: 3, // 1 Empowered Greater Spirit + 2 standard Spirits!
  empoweredHpMult: 1.55,
  empoweredDamageMult: 1.4,
  empoweredScaleMult: 1.24,
  maxActiveSpirits: 4,
} as const;

export function computeSarcophagusSoulCosts(spiritRootsRank = 0): {
  baseCost: number;
  overchargeCost: number;
} {
  const mult = computeSpiritRootsCostMultiplier(spiritRootsRank);
  return {
    baseCost: Math.max(1.5, +(SARCOPHAGUS_TUNING.baseSoulCost * mult).toFixed(2)),
    overchargeCost: Math.max(3, +(SARCOPHAGUS_TUNING.overchargeSoulCost * mult).toFixed(2)),
  };
}

export interface SarcophagusChannelStepResult {
  progress: number;
  triggered: boolean;
  overcharged: boolean;
  soulCostSpent: number;
  spiritCount: number;
  insufficientSouls: boolean;
}

/**
 * Pure stand-in-circle (~1.2s) channel state machine for awakening Graveyard Sarcophagi.
 * - Requires standing in the glowing rune circle with at least `baseCost` Souls.
 * - Stepping out safely resets progress so players can always dodge freely!
 * - Banking `>= overchargeCost` Souls automatically overcharges into 1 Empowered + 2 Biome Spirits!
 */
export function stepSarcophagusChannel(params: {
  inCircle: boolean;
  currentProgress: number;
  currentSouls: number;
  spiritRootsRank: number;
  dt: number;
  alreadyOpened: boolean;
}): SarcophagusChannelStepResult {
  const { inCircle, currentProgress, currentSouls, spiritRootsRank, dt, alreadyOpened } = params;
  if (alreadyOpened) {
    return {
      progress: 1,
      triggered: false,
      overcharged: false,
      soulCostSpent: 0,
      spiritCount: 0,
      insufficientSouls: false,
    };
  }
  const { baseCost, overchargeCost } = computeSarcophagusSoulCosts(spiritRootsRank);
  if (!inCircle) {
    return {
      progress: Math.max(0, currentProgress - Math.max(0, dt) * 1.8),
      triggered: false,
      overcharged: false,
      soulCostSpent: 0,
      spiritCount: 0,
      insufficientSouls: false,
    };
  }
  if (currentSouls < baseCost) {
    return {
      progress: 0,
      triggered: false,
      overcharged: false,
      soulCostSpent: 0,
      spiritCount: 0,
      insufficientSouls: true,
    };
  }

  const nextProgress = Math.min(
    1,
    currentProgress + Math.max(0, dt) / SARCOPHAGUS_TUNING.channelDurationSec
  );
  if (nextProgress >= 1) {
    const overcharged = currentSouls >= overchargeCost;
    return {
      progress: 1,
      triggered: true,
      overcharged,
      soulCostSpent: overcharged ? overchargeCost : baseCost,
      spiritCount: overcharged
        ? SARCOPHAGUS_TUNING.overchargeSpiritCount
        : SARCOPHAGUS_TUNING.baseSpiritCount,
      insufficientSouls: false,
    };
  }
  return {
    progress: nextProgress,
    triggered: false,
    overcharged: currentSouls >= overchargeCost,
    soulCostSpent: 0,
    spiritCount: 0,
    insufficientSouls: false,
  };
}
