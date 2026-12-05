import type * as THREE from 'three';

export type Faction = 'player' | 'enemy' | 'wild';

export type UnitKind =
  | 'necromancer'
  | 'skeleton'
  | 'skeleton_archer'
  | 'skeleton_healer'
  | 'skeleton_brute'
  | 'skeleton_mage'
  | 'skeleton_ghost'
  | 'spirit_neutral'
  | 'spirit_fire'
  | 'spirit_ice'
  | 'spirit_lightning'
  | 'spirit_forest'
  | 'spirit_cave'
  | 'spirit_arcane'
  | 'spirit_mountain'
  | 'ally_bat'
  | 'ally_spider'
  | 'apprentice_fire'
  | 'apprentice_ice'
  | 'apprentice_lightning'
  | 'golem_clay'
  | 'golem_stone'
  | 'golem_blood'
  | 'ally_dragon_fire'
  | 'ally_dragon_ice'
  | 'ally_dragon_lightning'
  | 'ally_squirrel_king'
  | 'ally_king'
  | 'ally_king_fire'
  | 'ally_king_ice'
  | 'ally_king_lightning'
  | 'ally_omniking'
  | 'ally_bear_king'
  | 'ally_raccoon_king'
  | 'ally_two_headed_ogre'
  | 'ally_hill_giant_king'
  | 'militia'
  | 'archer'
  | 'crossbowman'
  | 'knight'
  | 'giant'
  | 'bear'
  | 'bear_king'
  | 'raccoon_king'
  | 'polar_bear'
  | 'yeti'
  | 'lightning_eagle'
  | 'fire_elemental'
  | 'squirrel'
  | 'squirrel_king'
  | 'bat'
  | 'flying_demon'
  | 'imp'
  | 'wolf'
  | 'spider'
  | 'snake'
  | 'lumberjack'
  | 'goblin'
  | 'ogre'
  | 'orc'
  | 'troll'
  | 'hydra'
  | 'two_headed_ogre'
  | 'hill_giant_king'
  | 'gryphon'
  | 'gargoyle'
  | 'goblin_king'
  | 'bison'
  | 'zebra'
  | 'elephant'
  | 'monkey'
  | 'plains_shaman'
  | 'lion'
  | 'lion_king'
  // 30 Thematic Biome Enemy Variants (3 per TownTheme)
  | 'town_halberdier'
  | 'plague_alchemist'
  | 'hound_master'
  | 'mountain_ram'
  | 'stone_slinger'
  | 'rune_dwarf'
  | 'cave_troll'
  | 'spore_shaman'
  | 'tunnel_stalker'
  | 'hyena_raider'
  | 'rhino_charger'
  | 'vulture_swooper'
  | 'briar_ent'
  | 'thorn_sprite'
  | 'dire_boar'
  | 'arcane_sentinel'
  | 'spell_weaver'
  | 'void_acolyte'
  | 'magma_hound'
  | 'cinder_archer'
  | 'obsidian_knight'
  | 'frost_wisp'
  | 'glacial_golem'
  | 'winter_wolf'
  | 'storm_valkyrie'
  | 'volt_hound'
  | 'tesla_acolyte'
  | 'imperial_paladin'
  | 'astral_mage'
  | 'aegis_warden'
  // Rare Giant Earth Elemental + Arcane Portal Arch-Demon & Hellish Beasts
  | 'earth_elemental'
  | 'abyssal_demon'
  | 'hell_hound'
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

export type SpiritKind =
  | 'spirit_neutral'
  | 'spirit_fire'
  | 'spirit_ice'
  | 'spirit_lightning'
  | 'spirit_forest'
  | 'spirit_cave'
  | 'spirit_arcane'
  | 'spirit_mountain';

export function isSpiritKind(kind: UnitKind): kind is SpiritKind {
  return (
    kind === 'spirit_neutral' ||
    kind === 'spirit_fire' ||
    kind === 'spirit_ice' ||
    kind === 'spirit_lightning' ||
    kind === 'spirit_forest' ||
    kind === 'spirit_cave' ||
    kind === 'spirit_arcane' ||
    kind === 'spirit_mountain'
  );
}

export function isFlyingKind(kind: UnitKind): boolean {
  return (
    kind === 'bat' ||
    kind === 'ally_bat' ||
    kind === 'flying_demon' ||
    kind === 'lightning_eagle' ||
    kind === 'fire_elemental' ||
    kind === 'gryphon' ||
    kind === 'gargoyle' ||
    kind === 'vulture_swooper' ||
    kind === 'thorn_sprite' ||
    kind === 'frost_wisp' ||
    kind === 'storm_valkyrie'
  );
}

/**
 * Friendly graveyard Skeleton Ghosts always aid the Necromancer in battle,
 * but they are bound to the burial ground and can NEVER be recruited into the persistent roster.
 */
export function isRecruitableUnitKind(kind: UnitKind): boolean {
  return kind !== 'skeleton_ghost' && !isSpiritKind(kind);
}

export type DragonElement = 'fire' | 'ice' | 'lightning';
export type KingElement = 'fire' | 'ice' | 'lightning' | 'omni';
export type TownTheme =
  | 'neutral'
  | 'mountain'
  | 'cave'
  | 'fire'
  | 'ice'
  | 'lightning'
  | 'temple'
  | 'forest'
  | 'plains'
  | 'omni';

export type SpecialEventId =
  | 'dragon_intrusion'
  | 'arcane_uprising'
  | 'forest_squirrels'
  | 'rival_necromancer'
  | 'two_headed_ogre'
  | 'hill_giant_king';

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
    maxHp: 76,
    speed: 4.9,
    radius: 0.44,
    damage: 14,
    attackRange: 1.15,
    attackCooldown: 0.86,
    armor: 2,
    threatPriority: 1.0,
    scale: 0.94,
  },
  skeleton_archer: {
    maxHp: 88,
    speed: 4.55,
    radius: 0.44,
    damage: 20,
    attackRange: 10.6,
    attackCooldown: 1.32,
    armor: 2,
    threatPriority: 1.4,
    scale: 0.97,
  },
  skeleton_healer: {
    maxHp: 108,
    speed: 4.3,
    radius: 0.46,
    damage: 16,
    attackRange: 8.6,
    attackCooldown: 1.65,
    armor: 3,
    threatPriority: 2.0,
    scale: 1.02,
  },
  skeleton_brute: {
    maxHp: 225,
    speed: 3.95,
    radius: 0.58,
    damage: 33,
    attackRange: 1.5,
    attackCooldown: 1.12,
    armor: 8,
    threatPriority: 2.8,
    scale: 1.24,
  },
  skeleton_mage: {
    maxHp: 98,
    speed: 4.45,
    radius: 0.45,
    damage: 24,
    attackRange: 11.8,
    attackCooldown: 1.58,
    armor: 2,
    threatPriority: 2.4,
    scale: 1.0,
  },
  skeleton_ghost: {
    maxHp: 96,
    speed: 5.1,
    radius: 0.42,
    damage: 19,
    attackRange: 6.8,
    attackCooldown: 1.32,
    armor: 3,
    threatPriority: 1.6,
    scale: 0.96,
  },
  ally_bat: {
    maxHp: 64,
    speed: 6.1,
    radius: 0.36,
    damage: 15,
    attackRange: 1.35,
    attackCooldown: 0.82,
    armor: 1,
    threatPriority: 1.3,
    scale: 0.88,
  },
  ally_spider: {
    maxHp: 118,
    speed: 5.35,
    radius: 0.48,
    damage: 19,
    attackRange: 1.35,
    attackCooldown: 0.86,
    armor: 3,
    threatPriority: 2.1,
    scale: 1.08,
  },
  apprentice_fire: {
    maxHp: 285,
    speed: 3.8,
    radius: 0.54,
    damage: 46,
    attackRange: 11.4,
    attackCooldown: 2.3,
    armor: 5,
    threatPriority: 2.6,
    scale: 1.16,
  },
  apprentice_ice: {
    maxHp: 300,
    speed: 3.75,
    radius: 0.54,
    damage: 38,
    attackRange: 11.4,
    attackCooldown: 2.35,
    armor: 5,
    threatPriority: 2.6,
    scale: 1.16,
  },
  apprentice_lightning: {
    maxHp: 280,
    speed: 3.9,
    radius: 0.54,
    damage: 42,
    attackRange: 11.4,
    attackCooldown: 1.9,
    armor: 5,
    threatPriority: 2.6,
    scale: 1.16,
  },
  golem_clay: {
    maxHp: 520,
    speed: 3.4,
    radius: 1.05,
    damage: 28,
    attackRange: 1.85,
    attackCooldown: 1.25,
    armor: 8,
    threatPriority: 5.5,
    scale: 2.02,
  },
  golem_stone: {
    maxHp: 435,
    speed: 3.3,
    radius: 1.08,
    damage: 38,
    attackRange: 2.0,
    attackCooldown: 1.45,
    armor: 9,
    threatPriority: 3.8,
    scale: 2.08,
  },
  golem_blood: {
    maxHp: 385,
    speed: 4.2,
    radius: 0.98,
    damage: 44,
    attackRange: 1.8,
    attackCooldown: 0.96,
    armor: 5,
    threatPriority: 3.5,
    scale: 1.92,
  },
  ally_dragon_fire: {
    maxHp: 920,
    speed: 3.85,
    radius: 1.72,
    damage: 62,
    attackRange: 3.4,
    attackCooldown: 1.3,
    armor: 10,
    threatPriority: 6.4,
    scale: 3.01,
  },
  ally_dragon_ice: {
    maxHp: 1000,
    speed: 3.7,
    radius: 1.75,
    damage: 55,
    attackRange: 3.4,
    attackCooldown: 1.35,
    armor: 11,
    threatPriority: 6.4,
    scale: 3.05,
  },
  ally_dragon_lightning: {
    maxHp: 880,
    speed: 4.05,
    radius: 1.7,
    damage: 65,
    attackRange: 3.4,
    attackCooldown: 1.2,
    armor: 9,
    threatPriority: 6.4,
    scale: 2.97,
  },
  ally_squirrel_king: {
    maxHp: 820,
    speed: 4.55,
    radius: 1.18,
    damage: 52,
    attackRange: 2.35,
    attackCooldown: 1.15,
    armor: 9,
    threatPriority: 6.0,
    scale: 2.28,
  },
  ally_king: {
    maxHp: 900,
    speed: 3.65,
    radius: 1.05,
    damage: 58,
    attackRange: 2.8,
    attackCooldown: 1.22,
    armor: 10,
    threatPriority: 6.1,
    scale: 1.88,
  },
  ally_king_fire: {
    maxHp: 960,
    speed: 3.6,
    radius: 1.08,
    damage: 64,
    attackRange: 2.9,
    attackCooldown: 1.2,
    armor: 11,
    threatPriority: 6.2,
    scale: 1.94,
  },
  ally_king_ice: {
    maxHp: 1040,
    speed: 3.4,
    radius: 1.1,
    damage: 60,
    attackRange: 2.9,
    attackCooldown: 1.25,
    armor: 12,
    threatPriority: 6.2,
    scale: 1.96,
  },
  ally_king_lightning: {
    maxHp: 920,
    speed: 3.85,
    radius: 1.06,
    damage: 66,
    attackRange: 2.9,
    attackCooldown: 1.14,
    armor: 10,
    threatPriority: 6.2,
    scale: 1.92,
  },
  ally_omniking: {
    maxHp: 1350,
    speed: 3.8,
    radius: 1.22,
    damage: 78,
    attackRange: 3.2,
    attackCooldown: 1.08,
    armor: 14,
    threatPriority: 6.6,
    scale: 2.22,
  },
  ally_bear_king: {
    maxHp: 860,
    speed: 3.9,
    radius: 1.15,
    damage: 50,
    attackRange: 2.3,
    attackCooldown: 1.22,
    armor: 9,
    threatPriority: 6.0,
    scale: 2.08,
  },
  ally_raccoon_king: {
    maxHp: 720,
    speed: 5.05,
    radius: 0.84,
    damage: 44,
    attackRange: 9.4,
    attackCooldown: 1.16,
    armor: 6,
    threatPriority: 5.8,
    scale: 1.66,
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
  bear_king: {
    maxHp: 1180,
    speed: 3.7,
    radius: 1.24,
    damage: 44,
    attackRange: 2.35,
    attackCooldown: 1.25,
    armor: 8,
    threatPriority: 4.5,
    scale: 2.25,
  },
  raccoon_king: {
    maxHp: 880,
    speed: 4.95,
    radius: 0.86,
    damage: 34,
    attackRange: 9.2,
    attackCooldown: 1.22,
    armor: 5,
    threatPriority: 4.4,
    scale: 1.72,
  },
  polar_bear: {
    maxHp: 560,
    speed: 3.65,
    radius: 1.0,
    damage: 34,
    attackRange: 2.0,
    attackCooldown: 1.3,
    armor: 5,
    threatPriority: 3.5,
    scale: 1.75,
  },
  yeti: {
    maxHp: 1080,
    speed: 3.45,
    radius: 1.18,
    damage: 42,
    attackRange: 2.3,
    attackCooldown: 1.38,
    armor: 7,
    threatPriority: 4.4,
    scale: 2.15,
  },
  lightning_eagle: {
    maxHp: 840,
    speed: 5.4,
    radius: 0.94,
    damage: 34,
    attackRange: 11.6,
    attackCooldown: 1.48,
    armor: 5,
    threatPriority: 4.5,
    scale: 1.88,
  },
  fire_elemental: {
    maxHp: 320,
    speed: 3.55,
    radius: 0.64,
    damage: 38,
    attackRange: 13.8,
    attackCooldown: 2.75,
    armor: 3,
    threatPriority: 3.8,
    scale: 1.38,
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
    maxHp: 2450,
    speed: 4.55,
    radius: 1.32,
    damage: 48,
    attackRange: 2.65,
    attackCooldown: 1.15,
    armor: 10,
    threatPriority: 5.0,
    scale: 2.62,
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
  spider: {
    maxHp: 96,
    speed: 5.05,
    radius: 0.48,
    damage: 16,
    attackRange: 1.35,
    attackCooldown: 0.92,
    armor: 2,
    threatPriority: 2.4,
    scale: 1.05,
  },
  snake: {
    maxHp: 48,
    speed: 4.85,
    radius: 0.34,
    damage: 10,
    attackRange: 1.15,
    attackCooldown: 0.9,
    armor: 0,
    threatPriority: 1.5,
    scale: 0.9,
  },
  lumberjack: {
    maxHp: 64,
    speed: 3.15,
    radius: 0.48,
    damage: 13,
    attackRange: 1.35,
    attackCooldown: 1.12,
    armor: 1,
    threatPriority: 1.5,
    scale: 1.0,
  },
  goblin: {
    maxHp: 58,
    speed: 4.75,
    radius: 0.4,
    damage: 13,
    attackRange: 1.2,
    attackCooldown: 0.88,
    armor: 1,
    threatPriority: 1.8,
    scale: 0.86,
  },
  ogre: {
    maxHp: 1380,
    speed: 3.1,
    radius: 1.24,
    damage: 50,
    attackRange: 2.55,
    attackCooldown: 1.48,
    armor: 9,
    threatPriority: 4.6,
    scale: 2.32,
  },
  goblin_king: {
    maxHp: 2250,
    speed: 3.55,
    radius: 1.28,
    damage: 54,
    attackRange: 3.2,
    attackCooldown: 1.24,
    armor: 11,
    threatPriority: 5.0,
    scale: 2.38,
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
  orc: {
    maxHp: 1120,
    speed: 2.85,
    radius: 1.02,
    damage: 38,
    attackRange: 2.65,
    attackCooldown: 1.48,
    armor: 6,
    threatPriority: 3.6,
    scale: 2.08,
  },
  troll: {
    maxHp: 310,
    speed: 3.1,
    radius: 0.68,
    damage: 24,
    attackRange: 10.2,
    attackCooldown: 1.85,
    armor: 3,
    threatPriority: 3.4,
    scale: 1.38,
  },
  hydra: {
    maxHp: 980,
    speed: 2.35,
    radius: 1.02,
    damage: 30,
    attackRange: 11.2,
    attackCooldown: 2.15,
    armor: 5,
    threatPriority: 3.9,
    scale: 1.92,
  },
  dragon_fire: {
    maxHp: 1650,
    speed: 3.3,
    radius: 2.35,
    damage: 54,
    attackRange: 4.5,
    attackCooldown: 1.38,
    armor: 10,
    threatPriority: 4.5,
    scale: 3.75,
  },
  dragon_ice: {
    maxHp: 1780,
    speed: 3.1,
    radius: 2.38,
    damage: 50,
    attackRange: 4.5,
    attackCooldown: 1.42,
    armor: 11,
    threatPriority: 4.5,
    scale: 3.78,
  },
  dragon_lightning: {
    maxHp: 1580,
    speed: 3.6,
    radius: 2.28,
    damage: 56,
    attackRange: 4.5,
    attackCooldown: 1.3,
    armor: 9,
    threatPriority: 4.5,
    scale: 3.7,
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
  two_headed_ogre: {
    maxHp: 2550,
    speed: 2.35,
    radius: 1.45,
    damage: 56,
    attackRange: 2.8,
    attackCooldown: 1.55,
    armor: 11,
    threatPriority: 4.5,
    scale: 2.65,
  },
  ally_two_headed_ogre: {
    maxHp: 1180,
    speed: 3.15,
    radius: 1.32,
    damage: 52,
    attackRange: 2.6,
    attackCooldown: 1.35,
    armor: 9,
    threatPriority: 3.2,
    scale: 2.42,
  },
  hill_giant_king: {
    maxHp: 3100,
    speed: 2.15,
    radius: 1.65,
    damage: 66,
    attackRange: 3.4,
    attackCooldown: 1.75,
    armor: 12,
    threatPriority: 4.8,
    scale: 3.05,
  },
  ally_hill_giant_king: {
    maxHp: 1380,
    speed: 2.95,
    radius: 1.48,
    damage: 58,
    attackRange: 3.2,
    attackCooldown: 1.55,
    armor: 10,
    threatPriority: 3.5,
    scale: 2.75,
  },
  gryphon: {
    maxHp: 145,
    speed: 5.8,
    radius: 0.65,
    damage: 20,
    attackRange: 1.85,
    attackCooldown: 1.15,
    armor: 3,
    threatPriority: 3.1,
    scale: 1.24,
  },
  gargoyle: {
    maxHp: 155,
    speed: 4.9,
    radius: 0.62,
    damage: 18,
    attackRange: 2.1,
    attackCooldown: 1.25,
    armor: 7,
    threatPriority: 3.0,
    scale: 1.18,
  },
  spirit_neutral: {
    maxHp: 145,
    speed: 4.9,
    radius: 0.52,
    damage: 24,
    attackRange: 8.6,
    attackCooldown: 1.2,
    armor: 3,
    threatPriority: 2.4,
    scale: 1.06,
  },
  spirit_fire: {
    maxHp: 135,
    speed: 5.2,
    radius: 0.52,
    damage: 32,
    attackRange: 9.2,
    attackCooldown: 1.15,
    armor: 2,
    threatPriority: 2.6,
    scale: 1.12,
  },
  spirit_ice: {
    maxHp: 165,
    speed: 4.5,
    radius: 0.54,
    damage: 25,
    attackRange: 9.4,
    attackCooldown: 1.25,
    armor: 4,
    threatPriority: 2.5,
    scale: 1.12,
  },
  spirit_lightning: {
    maxHp: 130,
    speed: 6.1,
    radius: 0.5,
    damage: 28,
    attackRange: 9.6,
    attackCooldown: 1.0,
    armor: 2,
    threatPriority: 2.7,
    scale: 1.08,
  },
  spirit_forest: {
    maxHp: 150,
    speed: 5.0,
    radius: 0.52,
    damage: 24,
    attackRange: 9.0,
    attackCooldown: 1.18,
    armor: 3,
    threatPriority: 2.5,
    scale: 1.1,
  },
  spirit_cave: {
    maxHp: 175,
    speed: 4.7,
    radius: 0.56,
    damage: 27,
    attackRange: 7.4,
    attackCooldown: 1.3,
    armor: 5,
    threatPriority: 2.6,
    scale: 1.14,
  },
  spirit_arcane: {
    maxHp: 140,
    speed: 5.1,
    radius: 0.52,
    damage: 29,
    attackRange: 10.2,
    attackCooldown: 1.12,
    armor: 3,
    threatPriority: 2.8,
    scale: 1.12,
  },
  spirit_mountain: {
    maxHp: 245,
    speed: 4.3,
    radius: 0.64,
    damage: 31,
    attackRange: 6.8,
    attackCooldown: 1.38,
    armor: 8,
    threatPriority: 3.1,
    scale: 1.24,
  },
  bison: {
    maxHp: 215,
    speed: 3.65,
    radius: 0.92,
    damage: 26,
    attackRange: 1.75,
    attackCooldown: 1.35,
    armor: 6,
    threatPriority: 3.1,
    scale: 1.52,
  },
  zebra: {
    maxHp: 88,
    speed: 4.85,
    radius: 0.62,
    damage: 14,
    attackRange: 1.5,
    attackCooldown: 1.05,
    armor: 2,
    threatPriority: 2.2,
    scale: 1.15,
  },
  elephant: {
    maxHp: 580,
    speed: 2.2,
    radius: 1.42,
    damage: 44,
    attackRange: 2.6,
    attackCooldown: 1.75,
    armor: 10,
    threatPriority: 4.1,
    scale: 2.38,
  },
  monkey: {
    maxHp: 72,
    speed: 4.65,
    radius: 0.48,
    damage: 13,
    attackRange: 8.6,
    attackCooldown: 1.35,
    armor: 1,
    threatPriority: 2.6,
    scale: 0.92,
  },
  plains_shaman: {
    maxHp: 138,
    speed: 2.95,
    radius: 0.56,
    damage: 18,
    attackRange: 10.2,
    attackCooldown: 1.65,
    armor: 3,
    threatPriority: 4.0,
    scale: 1.14,
  },
  lion: {
    maxHp: 195,
    speed: 5.15,
    radius: 0.72,
    damage: 25,
    attackRange: 1.8,
    attackCooldown: 1.05,
    armor: 4,
    threatPriority: 3.4,
    scale: 1.32,
  },
  lion_king: {
    maxHp: 2680,
    speed: 5.65,
    radius: 1.24,
    damage: 54,
    attackRange: 2.65,
    attackCooldown: 1.15,
    armor: 11,
    threatPriority: 4.8,
    scale: 2.48,
  },
  // --- 30 Thematic Biome Enemy Variants ---
  town_halberdier: {
    maxHp: 170,
    speed: 3.05,
    radius: 0.56,
    damage: 21,
    attackRange: 2.25,
    attackCooldown: 1.15,
    armor: 6,
    threatPriority: 2.4,
    scale: 1.15,
  },
  plague_alchemist: {
    maxHp: 105,
    speed: 3.1,
    radius: 0.48,
    damage: 17,
    attackRange: 9.8,
    attackCooldown: 1.75,
    armor: 2,
    threatPriority: 3.3,
    scale: 1.02,
  },
  hound_master: {
    maxHp: 112,
    speed: 4.75,
    radius: 0.48,
    damage: 16,
    attackRange: 1.25,
    attackCooldown: 0.85,
    armor: 2,
    threatPriority: 2.0,
    scale: 1.04,
  },
  mountain_ram: {
    maxHp: 220,
    speed: 4.35,
    radius: 0.62,
    damage: 25,
    attackRange: 1.5,
    attackCooldown: 1.12,
    armor: 6,
    threatPriority: 2.5,
    scale: 1.32,
  },
  stone_slinger: {
    maxHp: 115,
    speed: 3.15,
    radius: 0.48,
    damage: 19,
    attackRange: 10.2,
    attackCooldown: 1.65,
    armor: 3,
    threatPriority: 2.9,
    scale: 1.05,
  },
  rune_dwarf: {
    maxHp: 255,
    speed: 2.85,
    radius: 0.58,
    damage: 24,
    attackRange: 1.6,
    attackCooldown: 1.12,
    armor: 10,
    threatPriority: 2.7,
    scale: 1.16,
  },
  cave_troll: {
    maxHp: 390,
    speed: 2.65,
    radius: 0.82,
    damage: 34,
    attackRange: 2.1,
    attackCooldown: 1.48,
    armor: 7,
    threatPriority: 3.2,
    scale: 1.76,
  },
  spore_shaman: {
    maxHp: 125,
    speed: 2.95,
    radius: 0.48,
    damage: 18,
    attackRange: 10.0,
    attackCooldown: 1.85,
    armor: 2,
    threatPriority: 3.7,
    scale: 1.06,
  },
  tunnel_stalker: {
    maxHp: 108,
    speed: 4.6,
    radius: 0.46,
    damage: 17,
    attackRange: 1.25,
    attackCooldown: 0.86,
    armor: 2,
    threatPriority: 2.1,
    scale: 1.04,
  },
  hyena_raider: {
    maxHp: 102,
    speed: 4.95,
    radius: 0.46,
    damage: 16,
    attackRange: 1.25,
    attackCooldown: 0.82,
    armor: 1,
    threatPriority: 2.1,
    scale: 1.02,
  },
  rhino_charger: {
    maxHp: 360,
    speed: 3.85,
    radius: 0.84,
    damage: 32,
    attackRange: 1.85,
    attackCooldown: 1.32,
    armor: 10,
    threatPriority: 3.1,
    scale: 1.78,
  },
  vulture_swooper: {
    maxHp: 118,
    speed: 4.45,
    radius: 0.52,
    damage: 18,
    attackRange: 1.7,
    attackCooldown: 1.05,
    armor: 2,
    threatPriority: 2.5,
    scale: 1.18,
  },
  briar_ent: {
    maxHp: 420,
    speed: 2.45,
    radius: 0.86,
    damage: 34,
    attackRange: 2.15,
    attackCooldown: 1.5,
    armor: 8,
    threatPriority: 3.3,
    scale: 1.88,
  },
  thorn_sprite: {
    maxHp: 96,
    speed: 4.15,
    radius: 0.44,
    damage: 16,
    attackRange: 9.4,
    attackCooldown: 1.45,
    armor: 1,
    threatPriority: 2.8,
    scale: 0.96,
  },
  dire_boar: {
    maxHp: 175,
    speed: 4.25,
    radius: 0.58,
    damage: 22,
    attackRange: 1.4,
    attackCooldown: 1.05,
    armor: 4,
    threatPriority: 2.3,
    scale: 1.24,
  },
  arcane_sentinel: {
    maxHp: 330,
    speed: 2.75,
    radius: 0.78,
    damage: 29,
    attackRange: 2.0,
    attackCooldown: 1.35,
    armor: 9,
    threatPriority: 3.1,
    scale: 1.66,
  },
  spell_weaver: {
    maxHp: 120,
    speed: 3.05,
    radius: 0.48,
    damage: 23,
    attackRange: 11.4,
    attackCooldown: 1.65,
    armor: 2,
    threatPriority: 3.6,
    scale: 1.08,
  },
  void_acolyte: {
    maxHp: 112,
    speed: 3.1,
    radius: 0.46,
    damage: 20,
    attackRange: 10.6,
    attackCooldown: 1.72,
    armor: 2,
    threatPriority: 3.4,
    scale: 1.04,
  },
  magma_hound: {
    maxHp: 138,
    speed: 4.85,
    radius: 0.5,
    damage: 21,
    attackRange: 1.35,
    attackCooldown: 0.88,
    armor: 3,
    threatPriority: 2.4,
    scale: 1.12,
  },
  cinder_archer: {
    maxHp: 108,
    speed: 3.15,
    radius: 0.46,
    damage: 20,
    attackRange: 10.8,
    attackCooldown: 1.55,
    armor: 2,
    threatPriority: 3.0,
    scale: 1.04,
  },
  obsidian_knight: {
    maxHp: 285,
    speed: 2.95,
    radius: 0.62,
    damage: 28,
    attackRange: 1.85,
    attackCooldown: 1.18,
    armor: 11,
    threatPriority: 2.9,
    scale: 1.32,
  },
  frost_wisp: {
    maxHp: 105,
    speed: 4.05,
    radius: 0.46,
    damage: 19,
    attackRange: 9.8,
    attackCooldown: 1.52,
    armor: 2,
    threatPriority: 3.0,
    scale: 1.04,
  },
  glacial_golem: {
    maxHp: 410,
    speed: 2.4,
    radius: 0.86,
    damage: 34,
    attackRange: 2.15,
    attackCooldown: 1.52,
    armor: 10,
    threatPriority: 3.3,
    scale: 1.84,
  },
  winter_wolf: {
    maxHp: 140,
    speed: 4.75,
    radius: 0.5,
    damage: 19,
    attackRange: 1.35,
    attackCooldown: 0.9,
    armor: 3,
    threatPriority: 2.3,
    scale: 1.12,
  },
  storm_valkyrie: {
    maxHp: 215,
    speed: 4.35,
    radius: 0.58,
    damage: 25,
    attackRange: 9.6,
    attackCooldown: 1.48,
    armor: 5,
    threatPriority: 3.4,
    scale: 1.34,
  },
  volt_hound: {
    maxHp: 132,
    speed: 5.15,
    radius: 0.48,
    damage: 20,
    attackRange: 1.35,
    attackCooldown: 0.84,
    armor: 3,
    threatPriority: 2.5,
    scale: 1.1,
  },
  tesla_acolyte: {
    maxHp: 122,
    speed: 3.05,
    radius: 0.48,
    damage: 23,
    attackRange: 10.8,
    attackCooldown: 1.65,
    armor: 3,
    threatPriority: 3.5,
    scale: 1.08,
  },
  imperial_paladin: {
    maxHp: 320,
    speed: 3.15,
    radius: 0.64,
    damage: 32,
    attackRange: 2.0,
    attackCooldown: 1.12,
    armor: 12,
    threatPriority: 3.3,
    scale: 1.38,
  },
  astral_mage: {
    maxHp: 155,
    speed: 3.1,
    radius: 0.5,
    damage: 28,
    attackRange: 11.8,
    attackCooldown: 1.62,
    armor: 4,
    threatPriority: 3.9,
    scale: 1.14,
  },
  aegis_warden: {
    maxHp: 350,
    speed: 2.8,
    radius: 0.66,
    damage: 28,
    attackRange: 2.2,
    attackCooldown: 1.24,
    armor: 13,
    threatPriority: 3.2,
    scale: 1.36,
  },
  // --- Rare Giant Earth Elemental & Arcane Portal Arch-Demon + Hellish Beasts ---
  earth_elemental: {
    maxHp: 1950,
    speed: 2.25,
    radius: 1.32,
    damage: 46,
    attackRange: 2.8,
    attackCooldown: 1.55,
    armor: 13,
    threatPriority: 4.3,
    scale: 2.65,
  },
  abyssal_demon: {
    maxHp: 3150,
    speed: 3.65,
    radius: 1.35,
    damage: 60,
    attackRange: 3.1,
    attackCooldown: 1.18,
    armor: 12,
    threatPriority: 4.8,
    scale: 2.68,
  },
  hell_hound: {
    maxHp: 185,
    speed: 5.05,
    radius: 0.54,
    damage: 24,
    attackRange: 1.45,
    attackCooldown: 0.86,
    armor: 4,
    threatPriority: 2.7,
    scale: 1.24,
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
  mountLegs?: [THREE.Object3D, THREE.Object3D, THREE.Object3D, THREE.Object3D];
  mountHead?: THREE.Object3D;
  riderGroup?: THREE.Object3D;
  orbitRing?: THREE.Object3D;
  runeTattooGroup?: THREE.Group;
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
  bearChargeWindup?: number;
  bearChargeHitIds?: number[];
  flyDashTimer?: number;
  flyDashDuration?: number;
  flyDashCooldown?: number;
  flyDashStartX?: number;
  flyDashStartZ?: number;
  flyDashTargetX?: number;
  flyDashTargetZ?: number;
  flyDashPeakAlt?: number;
  flyDashHitIds?: number[];
  rivalSoulCharge?: number;
  rivalSoulStealCooldown?: number;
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
  allySquirrelKingName?: string;
  allySquirrelSwarmSize?: number;
  allyZombieKingKind?: ZombieKingAllyKind;
  allyZombieKingName?: string;
  apprenticeElement?: DragonElement;
  apprenticeName?: string;
  isEmpoweredSpirit?: boolean;
  /** Lion King: bipedal upright roar/speech hold timer (seconds). */
  lionRoarPoseTimer?: number;
  /** Lion King: post-pounce back-off sprint timer (seconds). */
  lionRetreatTimer?: number;
  /** Lion King: retreat/prowl heading angle (radians). */
  lionRetreatAngle?: number;
  /** Rare Giant Earth Elemental: remaining ground-rise emergence timer (seconds). */
  earthRiseTimer?: number;
  /** Optional Arcane Portal Arch-Demon flag for bonus kill spoils. */
  isArcanePortalDemon?: boolean;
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
  hasTreasureChest?: boolean;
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

export type ZombieKingAllyKind =
  | 'ally_king'
  | 'ally_king_fire'
  | 'ally_king_ice'
  | 'ally_king_lightning'
  | 'ally_omniking'
  | 'ally_bear_king'
  | 'ally_raccoon_king'
  | 'ally_two_headed_ogre'
  | 'ally_hill_giant_king';

export interface PersistentZombieKing {
  id: string;
  kind: ZombieKingAllyKind;
  name: string;
  hp: number;
  maxHp: number;
  damageBonus: number;
}

export interface PersistentSquirrelKing {
  id: string;
  name: string;
  hp: number;
  maxHp: number;
  damageBonus: number;
  swarmSize: number;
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

export type GameMode = 'campaign' | 'expedition' | 'skirmish';

export type RuneId =
  | 'rune_cinder'
  | 'rune_permafrost'
  | 'rune_tempest'
  | 'rune_aegis'
  | 'rune_phase'
  | 'rune_ossuary'
  | 'rune_blood'
  | 'rune_seekers'
  | 'rune_monolith'
  | 'rune_taproot';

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
  endlessFloor?: number;
}

export interface CampaignState {
  /** 'campaign' = Conquest (classic circular arenas), 'expedition' = Campaign (3rd-person procedural dungeons), 'skirmish' = Endless */
  mode: GameMode;
  difficulty: Difficulty;
  saveSlot: number;
  /** Custom player character name displayed across all dialogue, chronicles, and the Character Screen. */
  playerName?: string;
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
  /** Permanent bonus to Soul Meter max capacity forged when enemy necromancers siphon & overcharge horde magic. */
  soulMeterUpgradeBonus?: number;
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
  squirrelKings?: PersistentSquirrelKing[];
  zombieKings?: PersistentZombieKing[];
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
  /** Per-run Body-Etched Rune Tattoos found in rare Treasure Chests (each grants +1 free Skill Tree rank!). */
  runes?: RuneId[];
  /** Enforces strictly max 1 Treasure Chest per King's Domain / Region. */
  chestSpawnedInRegion?: boolean;
  /** Current area/floor number in Endless Mode (increments each time you walk through the Teleport Portal!). */
  endlessFloor?: number;
  /** Tracks last Endless floor where a Treasure Chest spawned (enforces max 1 chest per 3-4 areas). */
  lastEndlessChestFloor?: number;
}

export interface RewardOption {
  id: string;
  icon: string;
  title: string;
  description: string;
  tag: string;
  apply: (state: CampaignState) => void;
}
