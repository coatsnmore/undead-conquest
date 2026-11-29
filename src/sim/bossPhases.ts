import type { UnitKind } from '../types';

export type OmnikingStageNumber = 1 | 2 | 3 | 4;
export type OmnikingElement = 'fire' | 'ice' | 'lightning' | 'arcane';

export interface BossMoveKitSpec {
  moveCount: number;
  moveNames: readonly string[];
}

/**
 * Expanded move kits across EVERY boss archetype in the game so encounters stay varied,
 * dramatic, and telegraphed with distinct spatial patterns.
 */
export const BOSS_MOVE_KITS: Readonly<Partial<Record<UnitKind, BossMoveKitSpec>>> = {
  champion: {
    moveCount: 4,
    moveNames: ['Crushing Slam', 'Whirlwind Slam', 'Shieldbreaker Fissure', 'Warlord Leap-Slam'],
  },
  king: {
    moveCount: 4,
    moveNames: ['Sovereign Wrath', 'Royal Shockwave Ring', 'Crown Cleave Line', 'Executioner Drop'],
  },
  king_fire: {
    moveCount: 5,
    moveNames: [
      'Sovereign Cataclysm',
      'Crown of Hellfire',
      'Royal Fire Ring',
      'Magma Cross-Barrage',
      'Cinder Meteor Spiral',
    ],
  },
  king_ice: {
    moveCount: 5,
    moveNames: [
      'Absolute Winter',
      'Glacial Lance',
      'Frozen Bastion',
      'Permafrost Prison Ring',
      'Blizzard Shatter Fan',
    ],
  },
  king_lightning: {
    moveCount: 5,
    moveNames: [
      'Royal Maelstrom',
      'Skyrend Volley',
      'Storm Ring',
      'Cross-Thunder Lattice',
      'Tempest Blink-Strike',
    ],
  },
  dragon_fire: {
    moveCount: 5,
    moveNames: [
      'Flame Breath Fan',
      'Magma Meteor Rain',
      'Infernal Wing Buffet',
      'Scorching Sweep Arc',
      'Volcanic Dive-Slam',
    ],
  },
  dragon_ice: {
    moveCount: 5,
    moveNames: [
      'Glacial Blizzard',
      'Glacial Spikes',
      'Permafrost Nova',
      'Rime Sweep Arc',
      'Glacier Dive-Slam',
    ],
  },
  dragon_lightning: {
    moveCount: 5,
    moveNames: [
      'Storm Strikes',
      'Chain Overload Ring',
      'Thunderclap Nova',
      'Arc Sweep Fan',
      'Skybolt Dive-Slam',
    ],
  },
  arcane_archmage: {
    moveCount: 4,
    moveNames: [
      'Arcane Uprising',
      'Arcane Barrage',
      'Prismatic Mirror Star',
      'Arcane Singularity Collapse',
    ],
  },
  squirrel_king: {
    moveCount: 4,
    moveNames: [
      'Acorn Barrage',
      'Tail Cyclone',
      'Nutcracker Stampede',
      'Golden Canopy Ring',
    ],
  },
  rival_necromancer: {
    moveCount: 4,
    moveNames: [
      'Rival Firestorm',
      'Rival Frost Nova',
      'Rival Chain Lightning',
      'Necrotic Soul Ring',
    ],
  },
  omniking: {
    moveCount: 6,
    moveNames: [
      'Omnicrown Cataclysm',
      'Infernal Sovereignty',
      'Glacial Annihilation',
      'Omnistorm Judgment',
      'Arcane Obliteration',
      'Four-Element Conflux',
    ],
  },
};

export interface OmnikingStageSpec {
  stage: OmnikingStageNumber;
  /** HP ratio upper bound (exclusive for stages > 1, inclusive 1.0 for stage 1) */
  triggerHpRatio: number;
  title: string;
  bannerText: string;
  accentHex: number;
  accentCss: string;
  activeElements: readonly OmnikingElement[];
  /** Number of Omniking signature moves unlocked at this stage (4 -> 5 -> 6) */
  unlockedMoveCount: number;
  specialCooldownMult: number;
  /** Seconds between ambient arena-wide elemental storm waves */
  ambientStormIntervalSec: number;
  /** Number of simultaneous elemental zones spawned per ambient storm tick */
  ambientStormBurstCount: number;
  ambientStormRadius: number;
  ambientStormDamageMult: number;
}

/**
 * 4 Escalating Stages for Aurelius, The Omniking:
 * Starts focused on Fire & Ice, adds Lightning in Stage II, unleashes Arcane in Stage III,
 * and erupts into relentless arena-wide Fire + Ice + Lightning + Arcane chaos in Stage IV!
 */
export const OMNIKING_STAGES: readonly OmnikingStageSpec[] = [
  {
    stage: 1,
    triggerHpRatio: 1.0,
    title: 'Stage I · Sovereign Awakening',
    bannerText: '👑 OMNIKING STAGE I — SOVEREIGN AWAKENING!',
    accentHex: 0xffe07a,
    accentCss: '#ffe07a',
    activeElements: ['fire', 'ice'],
    unlockedMoveCount: 4,
    specialCooldownMult: 1.0,
    ambientStormIntervalSec: 3.4,
    ambientStormBurstCount: 2,
    ambientStormRadius: 3.1,
    ambientStormDamageMult: 0.72,
  },
  {
    stage: 2,
    triggerHpRatio: 0.75,
    title: 'Stage II · Elemental Convergence',
    bannerText: '⚡ OMNIKING STAGE II — ELEMENTAL CONVERGENCE (FIRE, ICE & LIGHTNING)!',
    accentHex: 0x8af0ff,
    accentCss: '#8af0ff',
    activeElements: ['fire', 'ice', 'lightning'],
    unlockedMoveCount: 5,
    specialCooldownMult: 0.88,
    ambientStormIntervalSec: 2.25,
    ambientStormBurstCount: 3,
    ambientStormRadius: 3.4,
    ambientStormDamageMult: 0.85,
  },
  {
    stage: 3,
    triggerHpRatio: 0.5,
    title: 'Stage III · Arcane Sovereign',
    bannerText: '🔮 OMNIKING STAGE III — ARCANE SOVEREIGN (ALL 4 ELEMENTS UNLEASHED)!',
    accentHex: 0xdf58ff,
    accentCss: '#e47dff',
    activeElements: ['fire', 'ice', 'lightning', 'arcane'],
    unlockedMoveCount: 6,
    specialCooldownMult: 0.76,
    ambientStormIntervalSec: 1.48,
    ambientStormBurstCount: 4,
    ambientStormRadius: 3.7,
    ambientStormDamageMult: 0.96,
  },
  {
    stage: 4,
    triggerHpRatio: 0.25,
    title: 'Stage IV · Four-Element Apocalypse',
    bannerText: '☄ OMNIKING FINAL STAGE IV — FIRE, ICE, LIGHTNING & ARCANE EVERYWHERE!',
    accentHex: 0xff5a18,
    accentCss: '#ff7b29',
    activeElements: ['fire', 'ice', 'lightning', 'arcane'],
    unlockedMoveCount: 6,
    specialCooldownMult: 0.65,
    ambientStormIntervalSec: 0.85,
    ambientStormBurstCount: 5,
    ambientStormRadius: 4.0,
    ambientStormDamageMult: 1.08,
  },
] as const;

export const OMNIKING_ELEMENT_VISUALS: Readonly<
  Record<OmnikingElement, { hex: number; css: string; label: string }>
> = {
  fire: { hex: 0xff5a18, css: '#ff7b29', label: 'Infernal Eruption' },
  ice: { hex: 0x6ec9f0, css: '#7ce8ff', label: 'Glacial Shatter' },
  lightning: { hex: 0xb78cff, css: '#c9a4ff', label: 'Skybolt Conduit' },
  arcane: { hex: 0xdf58ff, css: '#e47dff', label: 'Arcane Void Rift' },
};

/**
 * Resolves the Omniking's current stage (1..4) from remaining HP ratio.
 */
export function resolveOmnikingStage(hpRatio: number): OmnikingStageSpec {
  const r = Math.max(0, Math.min(1, hpRatio));
  if (r <= 0.25) return OMNIKING_STAGES[3];
  if (r <= 0.5) return OMNIKING_STAGES[2];
  if (r <= 0.75) return OMNIKING_STAGES[1];
  return OMNIKING_STAGES[0];
}

/**
 * Picks which random Omniking stage (1, 2, 3, or 4) triggers the Rival Necromancer ambush event.
 */
export function pickOmnikingRivalStage(rng: () => number = Math.random): OmnikingStageNumber {
  const roll = Math.floor(Math.max(0, Math.min(0.999999, rng())) * 4);
  return (roll + 1) as OmnikingStageNumber;
}

export interface OmnikingRivalStageScaling {
  stage: OmnikingStageNumber;
  title: string;
  hpMult: number;
  damageMult: number;
  scaleMult: number;
  minionCount: number;
  maxSpellTier: 2 | 3;
  goldBounty: number;
}

/**
 * Scales the Omniking Rival Necromancer strictly stronger with each Omniking stage (1 < 2 < 3 < 4).
 * Applied both on initial spawn (for whichever random stage they invade on) AND dynamically whenever
 * the Omniking advances into a higher stage while the Rival still lives!
 */
export function computeOmnikingRivalScaling(stage: OmnikingStageNumber): OmnikingRivalStageScaling {
  switch (stage) {
    case 1:
      return {
        stage: 1,
        title: 'Rival Necromancer · Stage I Intruder',
        hpMult: 1.15,
        damageMult: 1.12,
        scaleMult: 1.05,
        minionCount: 8,
        maxSpellTier: 2,
        goldBounty: 55,
      };
    case 2:
      return {
        stage: 2,
        title: 'Ascendant Rival Lich · Stage II',
        hpMult: 1.5,
        damageMult: 1.32,
        scaleMult: 1.12,
        minionCount: 11,
        maxSpellTier: 2,
        goldBounty: 70,
      };
    case 3:
      return {
        stage: 3,
        title: 'Arch-Lich Rival · Stage III',
        hpMult: 1.9,
        damageMult: 1.56,
        scaleMult: 1.2,
        minionCount: 14,
        maxSpellTier: 3,
        goldBounty: 85,
      };
    case 4:
      return {
        stage: 4,
        title: 'Apocalyptic Rival Dreadlord · Stage IV',
        hpMult: 2.38,
        damageMult: 1.85,
        scaleMult: 1.28,
        minionCount: 18,
        maxSpellTier: 3,
        goldBounty: 110,
      };
  }
}
