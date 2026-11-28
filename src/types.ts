import type * as THREE from 'three';

export type Faction = 'player' | 'enemy';

export type UnitKind =
  | 'necromancer'
  | 'skeleton'
  | 'golem_clay'
  | 'golem_stone'
  | 'golem_blood'
  | 'militia'
  | 'knight'
  | 'cleric'
  | 'mage'
  | 'champion'
  | 'dragon_fire'
  | 'dragon_ice'
  | 'dragon_lightning'
  | 'king'
  | 'king_fire'
  | 'king_ice'
  | 'king_lightning'
  | 'omniking';

export type DragonElement = 'fire' | 'ice' | 'lightning';
export type KingElement = 'fire' | 'ice' | 'lightning' | 'omni';
export type TownTheme = 'neutral' | 'fire' | 'ice' | 'lightning' | 'temple' | 'forest' | 'omni';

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
    description: 'Fast necrotic bolts fired toward your reticle.',
    tiers: [
      {
        tierName: 'Magic Missile I',
        baseDamage: 18,
        manaCost: 9,
        cooldown: 0.38,
        bolts: 1,
        summary: '1 necrotic bolt (18 dmg · 9 mana)',
      },
      {
        tierName: 'Triple Soulbolts II',
        baseDamage: 23,
        manaCost: 13,
        cooldown: 0.42,
        bolts: 3,
        summary: '3 spread arcane bolts (23 dmg each · 13 mana)',
      },
      {
        tierName: 'Eldritch Barrage III',
        baseDamage: 30,
        manaCost: 17,
        cooldown: 0.44,
        bolts: 5,
        summary: '5 piercing fan bolts (30 dmg each · 17 mana)',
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
    description: 'Calls down an infernal blast at the reticle.',
    tiers: [
      {
        tierName: 'Firestorm I',
        baseDamage: 42,
        manaCost: 20,
        cooldown: 2.2,
        aoeRadius: 3.4,
        summary: '3.4m fire blast (42 dmg)',
      },
      {
        tierName: 'Inferno Tempest II',
        baseDamage: 76,
        manaCost: 22,
        cooldown: 2.05,
        aoeRadius: 4.9,
        summary: '4.9m twin-pillar inferno (76 dmg)',
      },
      {
        tierName: 'Cataclysm Meteor III',
        baseDamage: 120,
        manaCost: 24,
        cooldown: 1.9,
        aoeRadius: 6.5,
        summary: '6.5m solar cataclysm with flame spires (120 dmg)',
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
    description: 'Freezes a zone at the reticle, chilling and slowing defenders.',
    tiers: [
      {
        tierName: 'Blizzard Nova I',
        baseDamage: 26,
        manaCost: 18,
        cooldown: 2.5,
        aoeRadius: 3.8,
        slowDuration: 3.5,
        zoneDuration: 0,
        freezeDuration: 0,
        summary: '3.8m frost burst, 3.5s chill (26 dmg)',
      },
      {
        tierName: 'Glacial Gale II',
        baseDamage: 48,
        manaCost: 20,
        cooldown: 2.35,
        aoeRadius: 5.4,
        slowDuration: 6.0,
        zoneDuration: 3.2,
        freezeDuration: 0.4,
        summary: '5.4m lingering blizzard (3.2s zone, 6s chill, 48 dmg)',
      },
      {
        tierName: 'Absolute Zero III',
        baseDamage: 76,
        manaCost: 22,
        cooldown: 2.2,
        aoeRadius: 7.1,
        slowDuration: 8.5,
        zoneDuration: 4.8,
        freezeDuration: 1.5,
        summary: '7.1m ice-spire tempest, 1.5s freeze & 4.8s blizzard (76 dmg)',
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
    description: 'Unleashes jagged lightning that jumps between clustered defenders.',
    tiers: [
      {
        tierName: 'Chain Lightning I',
        baseDamage: 32,
        manaCost: 18,
        cooldown: 1.85,
        maxBounces: 4,
        bounceRange: 5.5,
        summary: 'Arcs to 4 foes within 5.5m (32 dmg)',
      },
      {
        tierName: 'Storm Chain II',
        baseDamage: 54,
        manaCost: 20,
        cooldown: 1.7,
        maxBounces: 8,
        bounceRange: 8.2,
        summary: 'Forked arcs across 8 foes within 8.2m (54 dmg)',
      },
      {
        tierName: 'Tempest Overcharge III',
        baseDamage: 82,
        manaCost: 22,
        cooldown: 1.55,
        maxBounces: 13,
        bounceRange: 10.8,
        summary: 'Split storm arcs across 13 foes within 10.8m (82 dmg)',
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
    speed: 6.6,
    radius: 0.55,
    damage: 18,
    attackRange: 15,
    attackCooldown: 0.25,
    armor: 2,
    threatPriority: 3.0,
    scale: 1.08,
  },
  skeleton: {
    maxHp: 46,
    speed: 5.6,
    radius: 0.44,
    damage: 11,
    attackRange: 1.15,
    attackCooldown: 0.82,
    armor: 0,
    threatPriority: 1.0,
    scale: 0.94,
  },
  golem_clay: {
    maxHp: 340,
    speed: 4.2,
    radius: 0.85,
    damage: 20,
    attackRange: 1.65,
    attackCooldown: 1.15,
    armor: 5,
    threatPriority: 5.5,
    scale: 1.55,
  },
  golem_stone: {
    maxHp: 280,
    speed: 4.0,
    radius: 0.85,
    damage: 28,
    attackRange: 1.8,
    attackCooldown: 1.35,
    armor: 6,
    threatPriority: 3.8,
    scale: 1.6,
  },
  golem_blood: {
    maxHp: 240,
    speed: 5.2,
    radius: 0.78,
    damage: 34,
    attackRange: 1.6,
    attackCooldown: 0.85,
    armor: 2,
    threatPriority: 3.5,
    scale: 1.48,
  },
  militia: {
    maxHp: 34,
    speed: 4.0,
    radius: 0.44,
    damage: 7,
    attackRange: 1.15,
    attackCooldown: 1.05,
    armor: 0,
    threatPriority: 1.0,
    scale: 0.96,
  },
  knight: {
    maxHp: 110,
    speed: 3.1,
    radius: 0.56,
    damage: 15,
    attackRange: 1.35,
    attackCooldown: 1.25,
    armor: 5,
    threatPriority: 1.25,
    scale: 1.12,
  },
  cleric: {
    maxHp: 56,
    speed: 3.4,
    radius: 0.46,
    damage: 8,
    attackRange: 8.5,
    attackCooldown: 2.3,
    armor: 1,
    threatPriority: 4.6,
    scale: 1.02,
  },
  mage: {
    maxHp: 48,
    speed: 3.3,
    radius: 0.46,
    damage: 19,
    attackRange: 10.5,
    attackCooldown: 2.7,
    armor: 0,
    threatPriority: 4.2,
    scale: 1.02,
  },
  champion: {
    maxHp: 440,
    speed: 3.7,
    radius: 0.88,
    damage: 28,
    attackRange: 2.1,
    attackCooldown: 1.3,
    armor: 5,
    threatPriority: 3.2,
    scale: 1.62,
  },
  dragon_fire: {
    maxHp: 620,
    speed: 4.0,
    radius: 1.25,
    damage: 32,
    attackRange: 2.8,
    attackCooldown: 1.35,
    armor: 6,
    threatPriority: 4.0,
    scale: 1.78,
  },
  dragon_ice: {
    maxHp: 660,
    speed: 3.8,
    radius: 1.25,
    damage: 29,
    attackRange: 2.8,
    attackCooldown: 1.4,
    armor: 7,
    threatPriority: 4.0,
    scale: 1.78,
  },
  dragon_lightning: {
    maxHp: 590,
    speed: 4.4,
    radius: 1.2,
    damage: 34,
    attackRange: 2.8,
    attackCooldown: 1.25,
    armor: 5,
    threatPriority: 4.0,
    scale: 1.75,
  },
  king: {
    maxHp: 960,
    speed: 3.9,
    radius: 1.02,
    damage: 36,
    attackRange: 2.5,
    attackCooldown: 1.2,
    armor: 7,
    threatPriority: 3.8,
    scale: 1.88,
  },
  king_fire: {
    maxHp: 980,
    speed: 4.0,
    radius: 1.04,
    damage: 38,
    attackRange: 2.55,
    attackCooldown: 1.18,
    armor: 7,
    threatPriority: 4.0,
    scale: 1.9,
  },
  king_ice: {
    maxHp: 1060,
    speed: 3.7,
    radius: 1.06,
    damage: 34,
    attackRange: 2.55,
    attackCooldown: 1.25,
    armor: 9,
    threatPriority: 4.0,
    scale: 1.92,
  },
  king_lightning: {
    maxHp: 940,
    speed: 4.35,
    radius: 1.02,
    damage: 40,
    attackRange: 2.55,
    attackCooldown: 1.1,
    armor: 6,
    threatPriority: 4.0,
    scale: 1.88,
  },
  omniking: {
    maxHp: 2200,
    speed: 4.3,
    radius: 1.25,
    damage: 48,
    attackRange: 3.0,
    attackCooldown: 1.05,
    armor: 10,
    threatPriority: 4.5,
    scale: 2.25,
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
  stunTimer: number;
  specialTimer: number;
  dead: boolean;
  isBoss?: boolean;
  bossName?: string;
  golemVariant?: GolemVariant;
  golemInfusion?: string;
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

export interface CampaignState {
  mode: 'campaign' | 'skirmish';
  difficulty: 'easy' | 'standard';
  totalTiers: number; // 5 or 7 towns per region
  realmLevel: number; // 1..20 ascending difficulty tier
  maxRealmLevels: number; // 20 (Omniking at 20)
  regionAtlas: RegionNode[];
  currentRegionId: string | null;
  activeRegionName: string;
  activeKingElement: KingElement;
  activeKingName: string;
  nodes: CampaignNode[];
  currentNodeId: string | null;
  lastClearedTier: number;
  royalGold: number; // 0..100
  skeletonCap: number;
  startingSkeletons: number;
  unlockedSpells: SpellId[];
  spellLevels: Record<SpellId, number>; // 1..3 per spell
  spellPower: number;
  maxHpBonus: number;
  manaRegenBonus: number;
  maxManaBonus: number;
  shieldDurationBonus: number; // Extra seconds Bone Shield lasts
  shieldHpBonus: number; // Extra shield absorption HP
  hpRegen: number;
  soulSiphonHeal: number;
  golems: PersistentGolem[];
  conqueredCount: number;
  kingsSlain: number;
  dragonsSlain: number;
  totalKills: number;
  corpsesRaised: number;
  totalDamageDealt: number;
  runTimeSeconds: number;
  conqueredRegions: string[];
}

export interface RewardOption {
  id: string;
  icon: string;
  title: string;
  description: string;
  tag: string;
  apply: (state: CampaignState) => void;
}
