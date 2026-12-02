import type * as THREE from 'three';

export type Faction = 'player' | 'enemy' | 'wild';

export type UnitKind =
  | 'necromancer'
  | 'skeleton'
  | 'skeleton_archer'
  | 'skeleton_healer'
  | 'skeleton_brute'
  | 'skeleton_mage'
  | 'apprentice_fire'
  | 'apprentice_ice'
  | 'apprentice_lightning'
  | 'golem_clay'
  | 'golem_stone'
  | 'golem_blood'
  | 'ally_dragon_fire'
  | 'ally_dragon_ice'
  | 'ally_dragon_lightning'
  | 'militia'
  | 'archer'
  | 'crossbowman'
  | 'knight'
  | 'giant'
  | 'bear'
  | 'squirrel'
  | 'squirrel_king'
  | 'bat'
  | 'flying_demon'
  | 'imp'
  | 'wolf'
  | 'chicken'
  | 'cleric'
  | 'mage'
  | 'arcane_archmage'
  | 'rival_necromancer'
  | 'champion'
  | 'dragon_fire'
  | 'dragon_ice'
  | 'dragon_lightning'
  | 'king'
  | 'king_fire'
  | 'king_ice'
  | 'king_lightning'
  | 'omniking';

export type SkeletonKind =
  | 'skeleton'
  | 'skeleton_archer'
  | 'skeleton_healer'
  | 'skeleton_brute';

export const SKELETON_KINDS: SkeletonKind[] = [
  'skeleton',
  'skeleton_archer',
  'skeleton_healer',
  'skeleton_brute',
];

export function isSkeletonKind(kind: UnitKind): kind is SkeletonKind | 'skeleton_mage' {
  return (
    kind === 'skeleton' ||
    kind === 'skeleton_archer' ||
    kind === 'skeleton_healer' ||
    kind === 'skeleton_brute' ||
    kind === 'skeleton_mage'
  );
}

export function isFlyingKind(kind: UnitKind): boolean {
  return kind === 'bat' || kind === 'flying_demon';
}

export type DragonElement = 'fire' | 'ice' | 'lightning';
export type KingElement = 'fire' | 'ice' | 'lightning' | 'omni';
export type TownTheme =
  | 'neutral'
  | 'mountain'
  | 'fire'
  | 'ice'
  | 'lightning'
  | 'temple'
  | 'forest'
  | 'omni';

export type SpecialEventId =
  | 'dragon_intrusion'
  | 'arcane_uprising'
  | 'forest_squirrels'
  | 'rival_necromancer';

export type GolemVariant = 'clay' | 'stone' | 'blood';

export type HordeStance = 'aggressive' | 'defensive';

export type SpellId = 'magic_missile' | 'firestorm' | 'frost_nova' | 'chain_lightning';

export interface SpellTierSpec {
  tierName: string;
  baseDamage: number;
  manaCost: number;
  cooldown: number;
  aoeRadius?: number;
  slowDuration?: number;
  zoneDuration?: number;
  freezeDuration?: number;
  maxBounces?: number;
  bounceRange?: number;
  bolts?: number;
  summary: string;
}

export interface SpellDef {
  id: SpellId;
  name: string;
  shortName: string;
  icon: string;
  color: number;
  tierColors: [number, number, number];
  description: string;
  tiers: [SpellTierSpec, SpellTierSpec, SpellTierSpec];
}

export const SPELL_DEFS: Record<SpellId, SpellDef> = {
  magic_missile: {
    id: 'magic_missile',
    name: 'Magic Missile',
    shortName: 'Missile',
    icon: '✦',
    color: 0x78e08f,
    tierColors: [0x78e08f, 0x5ce8d4, 0xa8ff7a],
    description: 'Reliable necrotic bolts for picking off kiting foes.',
    tiers: [
      {
        tierName: 'Magic Missile I',
        baseDamage: 14,
        manaCost: 10,
        cooldown: 0.52,
        bolts: 1,
        summary: '1 bolt (14 dmg · 10 mana)',
      },
      {
        tierName: 'Twin Soulbolts II',
        baseDamage: 16,
        manaCost: 15,
        cooldown: 0.58,
        bolts: 2,
        summary: '2 spread bolts (16 dmg each · 15 mana)',
      },
      {
        tierName: 'Tri-Bolt Volley III',
        baseDamage: 18,
        manaCost: 20,
        cooldown: 0.62,
        bolts: 3,
        summary: '3 piercing bolts (18 dmg each · 20 mana)',
      },
    ],
  },
  firestorm: {
    id: 'firestorm',
    name: 'Firestorm',
    shortName: 'Fire',
    icon: '🔥',
    color: 0xe8612c,
    tierColors: [0xe8612c, 0xff4518, 0xffb830],
    description: 'Heavy infernal burst that ignites foes (+20% damage taken) and scorches the ground.',
    tiers: [
      {
        tierName: 'Firestorm I',
        baseDamage: 62,
        manaCost: 18,
        cooldown: 1.65,
        aoeRadius: 3.8,
        zoneDuration: 0,
        summary: '3.8m blast + Burn (+20% dmg taken, 62 dmg)',
      },
      {
        tierName: 'Inferno Tempest II',
        baseDamage: 115,
        manaCost: 20,
        cooldown: 1.5,
        aoeRadius: 5.2,
        zoneDuration: 3.2,
        summary: '5.2m inferno + 3.2s scorch & Burn (115 dmg)',
      },
      {
        tierName: 'Cataclysm Meteor III',
        baseDamage: 190,
        manaCost: 22,
        cooldown: 1.35,
        aoeRadius: 6.8,
        zoneDuration: 4.5,
        summary: '6.8m solar cataclysm + 4.5s molten scorch (190 dmg)',
      },
    ],
  },
  frost_nova: {
    id: 'frost_nova',
    name: 'Blizzard Nova',
    shortName: 'Ice',
    icon: '❄',
    color: 0x6ec9f0,
    tierColors: [0x6ec9f0, 0x4de0ff, 0xc7f6ff],
    description: 'Summons a freezing blizzard that slows attacks & movement and freezes armies.',
    tiers: [
      {
        tierName: 'Blizzard Nova I',
        baseDamage: 42,
        manaCost: 16,
        cooldown: 1.9,
        aoeRadius: 4.2,
        slowDuration: 4.5,
        zoneDuration: 3.0,
        freezeDuration: 0,
        summary: '4.2m frost + 3.0s blizzard, 4.5s chill (42 dmg)',
      },
      {
        tierName: 'Glacial Gale II',
        baseDamage: 80,
        manaCost: 18,
        cooldown: 1.75,
        aoeRadius: 5.8,
        slowDuration: 7.0,
        zoneDuration: 4.5,
        freezeDuration: 0.8,
        summary: '5.8m blizzard (4.5s zone, 0.8s freeze, 80 dmg)',
      },
      {
        tierName: 'Absolute Zero III',
        baseDamage: 130,
        manaCost: 20,
        cooldown: 1.6,
        aoeRadius: 7.4,
        slowDuration: 9.5,
        zoneDuration: 6.0,
        freezeDuration: 2.0,
        summary: '7.4m ice-spire tempest, 2.0s freeze & 6.0s blizzard (130 dmg)',
      },
    ],
  },
  chain_lightning: {
    id: 'chain_lightning',
    name: 'Chain Lightning',
    shortName: 'Volt',
    icon: '⚡',
    color: 0x8af0ff,
    tierColors: [0x8af0ff, 0x5cc8ff, 0xc68aff],
    description: 'High-voltage jagged arcs with modest mana siphon—or Overcharges lone bosses.',
    tiers: [
      {
        tierName: 'Chain Lightning I',
        baseDamage: 46,
        manaCost: 22,
        cooldown: 1.25,
        maxBounces: 6,
        bounceRange: 6.4,
        summary: '6 arcs + modest siphon · +55% vs lone boss (46 dmg)',
      },
      {
        tierName: 'Storm Chain II',
        baseDamage: 78,
        manaCost: 28,
        cooldown: 1.1,
        maxBounces: 10,
        bounceRange: 8.8,
        summary: '10 forked arcs + modest siphon · Boss Overcharge (78 dmg)',
      },
      {
        tierName: 'Tempest Overcharge III',
        baseDamage: 120,
        manaCost: 34,
        cooldown: 0.95,
        maxBounces: 15,
        bounceRange: 11.6,
        summary: '15 split arcs + modest siphon · Boss Overcharge (120 dmg)',
      },
    ],
  },
};

export const SPELL_ORDER: SpellId[] = [
  'magic_missile',
  'firestorm',
  'frost_nova',
  'chain_lightning',
];

export const ROMAN_TIER = ['', 'I', 'II', 'III'] as const;

export function getSpellTierSpec(spellId: SpellId, tier: number): SpellTierSpec {
  const idx = Math.max(0, Math.min(2, Math.floor(tier) - 1));
  return SPELL_DEFS[spellId].tiers[idx];
}

export function getSpellDisplayDamage(spellId: SpellId, tier: number, spellPower: number): number {
  return Math.round(getSpellTierSpec(spellId, tier).baseDamage * spellPower);
}

export interface UnitStats {
  maxHp: number;
  speed: number;
  radius: number;
  damage: number;
  attackRange: number;
  attackCooldown: number;
  armor: number;
  threatPriority: number;
  scale: number;
}

export const UNIT_STATS: Record<UnitKind, UnitStats> = {
  necromancer: {
    maxHp: 160,
    speed: 5.9,
    radius: 0.55,
    damage: 18,
    attackRange: 15,
    attackCooldown: 0.28,
    armor: 2,
    threatPriority: 3.0,
    scale: 1.08,
  },
  // Horde power & distribution hierarchy (left -> right):
  // basic skeleton < skeleton_archer < skeleton_healer < skeleton_brute < apprentice_*
  skeleton: {
    maxHp: 46,
    speed: 4.8,
    radius: 0.44,
    damage: 10,
    attackRange: 1.15,
    attackCooldown: 0.9,
    armor: 0,
    threatPriority: 1.0,
    scale: 0.94,
  },
  skeleton_archer: {
    maxHp: 54,
    speed: 4.45,
    radius: 0.44,
    damage: 15,
    attackRange: 10.6,
    attackCooldown: 1.38,
    armor: 0,
    threatPriority: 1.4,
    scale: 0.97,
  },
  skeleton_healer: {
    maxHp: 68,
    speed: 4.2,
    radius: 0.46,
    damage: 12,
    attackRange: 8.6,
    attackCooldown: 1.75,
    armor: 1,
    threatPriority: 2.0,
    scale: 1.02,
  },
  skeleton_brute: {
    maxHp: 145,
    speed: 3.85,
    radius: 0.58,
    damage: 24,
    attackRange: 1.5,
    attackCooldown: 1.18,
    armor: 5,
    threatPriority: 2.8,
    scale: 1.24,
  },
  skeleton_mage: {
    maxHp: 62,
    speed: 4.35,
    radius: 0.45,
    damage: 18,
    attackRange: 11.8,
    attackCooldown: 1.65,
    armor: 0,
    threatPriority: 2.4,
    scale: 1.0,
  },
  apprentice_fire: {
    maxHp: 195,
    speed: 3.7,
    radius: 0.54,
    damage: 36,
    attackRange: 11.4,
    attackCooldown: 2.4,
    armor: 3,
    threatPriority: 2.6,
    scale: 1.16,
  },
  apprentice_ice: {
    maxHp: 205,
    speed: 3.65,
    radius: 0.54,
    damage: 28,
    attackRange: 11.4,
    attackCooldown: 2.45,
    armor: 3,
    threatPriority: 2.6,
    scale: 1.16,
  },
  apprentice_lightning: {
    maxHp: 190,
    speed: 3.8,
    radius: 0.54,
    damage: 32,
    attackRange: 11.4,
    attackCooldown: 2.0,
    armor: 3,
    threatPriority: 2.6,
    scale: 1.16,
  },
  golem_clay: {
    maxHp: 380,
    speed: 3.3,
    radius: 0.85,
    damage: 20,
    attackRange: 1.65,
    attackCooldown: 1.3,
    armor: 5,
    threatPriority: 5.5,
    scale: 1.55,
  },
  golem_stone: {
    maxHp: 310,
    speed: 3.2,
    radius: 0.85,
    damage: 28,
    attackRange: 1.8,
    attackCooldown: 1.5,
    armor: 6,
    threatPriority: 3.8,
    scale: 1.6,
  },
  golem_blood: {
    maxHp: 270,
    speed: 4.1,
    radius: 0.78,
    damage: 32,
    attackRange: 1.6,
    attackCooldown: 1.0,
    armor: 2,
    threatPriority: 3.5,
    scale: 1.48,
  },
  ally_dragon_fire: {
    maxHp: 690,
    speed: 3.75,
    radius: 1.32,
    damage: 48,
    attackRange: 3.0,
    attackCooldown: 1.35,
    armor: 7,
    threatPriority: 6.4,
    scale: 2.15,
  },
  ally_dragon_ice: {
    maxHp: 750,
    speed: 3.6,
    radius: 1.34,
    damage: 42,
    attackRange: 3.0,
    attackCooldown: 1.4,
    armor: 8,
    threatPriority: 6.4,
    scale: 2.18,
  },
  ally_dragon_lightning: {
    maxHp: 660,
    speed: 3.95,
    radius: 1.3,
    damage: 50,
    attackRange: 3.0,
    attackCooldown: 1.25,
    armor: 6,
    threatPriority: 6.4,
    scale: 2.12,
  },
  militia: {
    maxHp: 52,
    speed: 3.2,
    radius: 0.44,
    damage: 9,
    attackRange: 1.15,
    attackCooldown: 1.18,
    armor: 0,
    threatPriority: 1.0,
    scale: 0.96,
  },
  archer: {
    maxHp: 64,
    speed: 3.1,
    radius: 0.44,
    damage: 14,
    attackRange: 11.5,
    attackCooldown: 1.85,
    armor: 0,
    threatPriority: 3.6,
    scale: 0.98,
  },
  crossbowman: {
    maxHp: 98,
    speed: 2.6,
    radius: 0.48,
    damage: 23,
    attackRange: 12.8,
    attackCooldown: 2.55,
    armor: 3,
    threatPriority: 3.9,
    scale: 1.05,
  },
  knight: {
    maxHp: 175,
    speed: 2.5,
    radius: 0.56,
    damage: 19,
    attackRange: 1.35,
    attackCooldown: 1.38,
    armor: 6,
    threatPriority: 1.25,
    scale: 1.12,
  },
  giant: {
    maxHp: 460,
    speed: 2.3,
    radius: 0.92,
    damage: 32,
    attackRange: 2.0,
    attackCooldown: 1.75,
    armor: 5,
    threatPriority: 2.8,
    scale: 1.72,
  },
  bear: {
    maxHp: 620,
    speed: 3.45,
    radius: 1.05,
    damage: 36,
    attackRange: 2.1,
    attackCooldown: 1.35,
    armor: 4,
    threatPriority: 3.6,
    scale: 1.82,
  },
  squirrel: {
    maxHp: 42,
    speed: 5.7,
    radius: 0.34,
    damage: 10,
    attackRange: 1.05,
    attackCooldown: 0.68,
    armor: 0,
    threatPriority: 1.9,
    scale: 0.74,
  },
  squirrel_king: {
    maxHp: 1320,
    speed: 4.55,
    radius: 0.98,
    damage: 40,
    attackRange: 2.25,
    attackCooldown: 1.2,
    armor: 7,
    threatPriority: 4.8,
    scale: 1.9,
  },
  bat: {
    maxHp: 38,
    speed: 5.55,
    radius: 0.36,
    damage: 11,
    attackRange: 1.25,
    attackCooldown: 0.95,
    armor: 0,
    threatPriority: 2.3,
    scale: 0.86,
  },
  flying_demon: {
    maxHp: 155,
    speed: 4.4,
    radius: 0.62,
    damage: 22,
    attackRange: 9.8,
    attackCooldown: 1.85,
    armor: 3,
    threatPriority: 3.5,
    scale: 1.32,
  },
  imp: {
    maxHp: 48,
    speed: 4.75,
    radius: 0.38,
    damage: 13,
    attackRange: 9.2,
    attackCooldown: 1.55,
    armor: 0,
    threatPriority: 2.6,
    scale: 0.84,
  },
  wolf: {
    maxHp: 74,
    speed: 5.5,
    radius: 0.48,
    damage: 15,
    attackRange: 1.25,
    attackCooldown: 0.92,
    armor: 1,
    threatPriority: 2.2,
    scale: 1.02,
  },
  chicken: {
    maxHp: 22,
    speed: 4.6,
    radius: 0.3,
    damage: 4,
    attackRange: 0.9,
    attackCooldown: 0.85,
    armor: 0,
    threatPriority: 0.6,
    scale: 0.72,
  },
  cleric: {
    maxHp: 88,
    speed: 2.7,
    radius: 0.46,
    damage: 10,
    attackRange: 8.5,
    attackCooldown: 2.45,
    armor: 1,
    threatPriority: 4.6,
    scale: 1.02,
  },
  mage: {
    maxHp: 78,
    speed: 2.6,
    radius: 0.46,
    damage: 24,
    attackRange: 10.5,
    attackCooldown: 2.9,
    armor: 0,
    threatPriority: 4.2,
    scale: 1.02,
  },
  arcane_archmage: {
    maxHp: 1340,
    speed: 3.0,
    radius: 0.94,
    damage: 46,
    attackRange: 11.4,
    attackCooldown: 1.65,
    armor: 7,
    threatPriority: 4.8,
    scale: 1.78,
  },
  rival_necromancer: {
    maxHp: 1950,
    speed: 3.85,
    radius: 0.82,
    damage: 56,
    attackRange: 13.0,
    attackCooldown: 1.45,
    armor: 11,
    threatPriority: 5.2,
    scale: 1.66,
  },
  champion: {
    maxHp: 1050,
    speed: 3.1,
    radius: 0.92,
    damage: 44,
    attackRange: 2.25,
    attackCooldown: 1.35,
    armor: 8,
    threatPriority: 3.5,
    scale: 1.68,
  },
  dragon_fire: {
    maxHp: 1650,
    speed: 3.3,
    radius: 1.82,
    damage: 54,
    attackRange: 4.0,
    attackCooldown: 1.38,
    armor: 10,
    threatPriority: 4.5,
    scale: 2.68,
  },
  dragon_ice: {
    maxHp: 1780,
    speed: 3.1,
    radius: 1.82,
    damage: 50,
    attackRange: 4.0,
    attackCooldown: 1.42,
    armor: 11,
    threatPriority: 4.5,
    scale: 2.7,
  },
  dragon_lightning: {
    maxHp: 1580,
    speed: 3.6,
    radius: 1.76,
    damage: 56,
    attackRange: 4.0,
    attackCooldown: 1.3,
    armor: 9,
    threatPriority: 4.5,
    scale: 2.64,
  },
  king: {
    maxHp: 2750,
    speed: 3.2,
    radius: 1.1,
    damage: 58,
    attackRange: 2.9,
    attackCooldown: 1.25,
    armor: 12,
    threatPriority: 4.2,
    scale: 1.98,
  },
  king_fire: {
    maxHp: 2900,
    speed: 3.3,
    radius: 1.12,
    damage: 62,
    attackRange: 3.0,
    attackCooldown: 1.22,
    armor: 12,
    threatPriority: 4.4,
    scale: 2.02,
  },
  king_ice: {
    maxHp: 3150,
    speed: 3.05,
    radius: 1.14,
    damage: 58,
    attackRange: 3.0,
    attackCooldown: 1.28,
    armor: 14,
    threatPriority: 4.4,
    scale: 2.04,
  },
  king_lightning: {
    maxHp: 2780,
    speed: 3.55,
    radius: 1.1,
    damage: 64,
    attackRange: 3.0,
    attackCooldown: 1.16,
    armor: 11,
    threatPriority: 4.4,
    scale: 2.0,
  },
  omniking: {
    maxHp: 6400,
    speed: 3.55,
    radius: 1.36,
    damage: 80,
    attackRange: 3.5,
    attackCooldown: 1.1,
    armor: 16,
    threatPriority: 5.0,
    scale: 2.48,
  },
};

export interface UnitVisualRig {
  root: THREE.Group;
  body: THREE.Group;
  weaponPivot: THREE.Group;
  leftLeg: THREE.Object3D;
  rightLeg: THREE.Object3D;
  leftWing?: THREE.Object3D;
  rightWing?: THREE.Object3D;
  hpBarBg?: THREE.Mesh;
  hpBarFill?: THREE.Mesh;
  hitFlashMeshes: THREE.Mesh[];
  originalColors: number[];
}

export interface Unit {
  id: number;
  kind: UnitKind;
  faction: Faction;
  x: number;
  z: number;
  vx: number;
  vz: number;
  facing: number;
  hp: number;
  maxHp: number;
  radius: number;
  speed: number;
  damage: number;
  attackRange: number;
  attackCooldown: number;
  attackTimer: number;
  armor: number;
  threatPriority: number;
  targetId: number | null;
  assignedAttackers: number;
  hitFlash: number;
  swingAnim: number;
  walkPhase: number;
  slowTimer: number;
  burnTimer: number;
  stunTimer: number;
  betrayedTimer: number;
  specialTimer: number;
  enteringArena?: boolean;
  isFlying?: boolean;
  flyHeight?: number;
  teleportCooldown?: number;
  chargeTimer?: number;
  chargeCooldown?: number;
  chargeDirX?: number;
  chargeDirZ?: number;
  flyDashTimer?: number;
  flyDashDuration?: number;
  flyDashCooldown?: number;
  flyDashStartX?: number;
  flyDashStartZ?: number;
  flyDashTargetX?: number;
  flyDashTargetZ?: number;
  flyDashHitIds?: number[];
  breathConeTimer?: number;
  breathConeAngle?: number;
  breathConeTickTimer?: number;
  strafeDir?: number;
  strafeTimer?: number;
  rivalSummonTimer?: number;
  squirrelSummonTimer?: number;
  rivalMaxSpellTier?: 1 | 2 | 3;
  isRivalMinion?: boolean;
  isOmnikingRival?: boolean;
  omnikingRivalStage?: number;
  dropHeight?: number;
  dropVy?: number;
  dead: boolean;
  isBoss?: boolean;
  isRogueDragon?: boolean;
  isRoyalRetinueBoss?: boolean;
  isRoyalRetinueEscort?: boolean;
  isKingSummonedKnight?: boolean;
  bossSpecialCdMult?: number;
  bossName?: string;
  golemVariant?: GolemVariant;
  golemInfusion?: string;
  allyDragonElement?: DragonElement;
  allyDragonName?: string;
  apprenticeElement?: DragonElement;
  apprenticeName?: string;
  rig: UnitVisualRig;
}

export interface Corpse {
  id: number;
  x: number;
  z: number;
  age: number;
  raiseDuration: number;
  maxAge: number;
  raised: boolean;
  exploded: boolean;
  mesh: THREE.Group;
  ringMesh: THREE.Mesh;
}

export type NodeType =
  | 'graveyard'
  | 'shrine'
  | 'foundry'
  | 'treasury'
  | 'dragon_lair'
  | 'castle';

export interface CampaignNode {
  id: string;
  tier: number;
  lane: number;
  name: string;
  type: NodeType;
  townTheme: TownTheme;
  dragonElement?: DragonElement;
  kingElement?: KingElement;
  specialEvent?: SpecialEventId;
  specialEventDragonElement?: DragonElement;
  nextIds: string[];
  cleared: boolean;
  modifier?: string;
  bossName: string;
}

export interface RegionNode {
  id: string;
  level: number; // 1..20
  lane: number; // 0..2
  name: string;
  element: KingElement;
  kingName: string;
  nextIds: string[];
  cleared: boolean;
}

export interface PersistentGolem {
  id: string;
  variant: GolemVariant;
  name: string;
  hp: number;
  maxHp: number;
  infusion?: string;
}

export interface PersistentDragon {
  id: string;
  element: DragonElement;
  name: string;
  hp: number;
  maxHp: number;
  damageBonus: number;
}

export interface PersistentApprentice {
  id: string;
  element: DragonElement;
  name: string;
  hp: number;
  maxHp: number;
}

export type Difficulty = 'easy' | 'standard' | 'hard';

export type TalentId =
  | 'talent_missile'
  | 'talent_fire'
  | 'talent_ice'
  | 'talent_lightning'
  | 'talent_shield'
  | 'talent_dash'
  | 'talent_homing'
  | 'talent_regen'
  | 'talent_conjure'
  | 'talent_command'
  | 'talent_spirit_roots';

export type TalentRanks = Record<TalentId, number>;

export interface RunScoreEntry {
  id: string;
  dateIso: string;
  difficulty: Difficulty;
  outcome: 'victory' | 'defeat';
  realmReached: number;
  kingsSlain: number;
  totalKills: number;
  runTimeSeconds: number;
  score: number;
}

export interface CampaignState {
  mode: 'campaign' | 'skirmish';
  difficulty: Difficulty;
  saveSlot: number;
  totalTiers: number; // 3 (Easy), 5 (Normal), or 7 (Hard) towns per region
  realmLevel: number; // 1..10 ascending difficulty tier
  maxRealmLevels: number; // 10 (Omniking at 10)
  regionAtlas: RegionNode[];
  currentRegionId: string | null;
  activeRegionName: string;
  activeKingElement: KingElement;
  activeKingName: string;
  nodes: CampaignNode[];
  currentNodeId: string | null;
  lastClearedTier: number;
  royalGold: number; // 0..100 (Global threat timer; triggers punishments at 50%+ & 75%+)
  stolenGold: number; // Spendable currency raided from towns/treasuries/bosses in the Dark Market!
  skeletonCap: number;
  startingSkeletons: number;
  unlockedSpells: SpellId[];
  spellLevels: Record<SpellId, number>; // 1..3 per spell
  homingLevel: number; // 0 = off, 1 = Homing Missiles, 2 = Relentless Seekers
  spellPower: number;
  maxHpBonus: number;
  manaRegenBonus: number;
  maxManaBonus: number;
  shieldDurationBonus: number; // Extra seconds Bone Shield lasts
  shieldHpBonus: number; // Extra shield absorption HP
  hpRegen: number;
  soulSiphonHeal: number;
  // Persistent Talent Tree modifiers applied to this run
  talents: TalentRanks;
  moveSpeedMult: number;
  critChance: number;
  cooldownMult: number;
  armorBonus: number;
  maxLieutenantsBonus: number;
  golems: PersistentGolem[];
  dragons: PersistentDragon[];
  apprentices: PersistentApprentice[];
  conqueredCount: number;
  kingsSlain: number;
  dragonsSlain: number;
  totalKills: number;
  corpsesRaised: number;
  totalDamageDealt: number;
  runTimeSeconds: number;
  conqueredRegions: string[];
  /** Tracks purchased Dark Market store IDs per town shop key so each of the 5 merchants sells 1 item per town. */
  shopPurchasesByLocation?: Record<string, string[]>;
  /** Tracks how many times the Donkey Supply Cart has rerolled all 5 shops at each town key. */
  shopRerollCountByLocation?: Record<string, number>;
}

export interface RewardOption {
  id: string;
  icon: string;
  title: string;
  description: string;
  tag: string;
  apply: (state: CampaignState) => void;
}
