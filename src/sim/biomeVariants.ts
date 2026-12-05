import type { TownTheme, UnitKind } from '../types';

export type BiomeVariantKind =
  // Neutral (Village)
  | 'town_halberdier'
  | 'plague_alchemist'
  | 'hound_master'
  // Mountain (Highland Crags)
  | 'mountain_ram'
  | 'stone_slinger'
  | 'rune_dwarf'
  // Cave (Goblin Cavern)
  | 'cave_troll'
  | 'spore_shaman'
  | 'tunnel_stalker'
  // Plains (Dust Bowl Savanna)
  | 'hyena_raider'
  | 'rhino_charger'
  | 'vulture_swooper'
  // Forest (Living Wilds)
  | 'briar_ent'
  | 'thorn_sprite'
  | 'dire_boar'
  // Temple (Arcane Library)
  | 'arcane_sentinel'
  | 'spell_weaver'
  | 'void_acolyte'
  // Fire (Volcanic Foundry)
  | 'magma_hound'
  | 'cinder_archer'
  | 'obsidian_knight'
  // Ice (Glacial Gorge)
  | 'frost_wisp'
  | 'glacial_golem'
  | 'winter_wolf'
  // Lightning (Storm Citadel)
  | 'storm_valkyrie'
  | 'volt_hound'
  | 'tesla_acolyte'
  // Omni (Eternal Throne)
  | 'imperial_paladin'
  | 'astral_mage'
  | 'aegis_warden';

export type BiomeVariantArchetype =
  | 'melee'
  | 'ranged'
  | 'caster'
  | 'charger'
  | 'healer_caster'
  | 'flyer_ranged'
  | 'flyer_melee';

export type BiomeVariantVisualStyle =
  | 'humanoid_polearm'
  | 'humanoid_caster'
  | 'quadruped_beast'
  | 'golem_colossus'
  | 'winged_flyer'
  | 'knight_heavy';

export interface BiomeVariantSpec {
  kind: BiomeVariantKind;
  theme: TownTheme;
  label: string;
  roleTag: string;
  accentColor: string;
  archetype: BiomeVariantArchetype;
  visualStyle: BiomeVariantVisualStyle;
  primaryHex: number;
  secondaryHex: number;
  glowHex: number;
  projectileColor?: number;
  projectileLabel?: string;
  statusOnHit?: 'burn' | 'slow' | 'stun';
  maxMana: number;
  resistances: readonly string[];
  traits: readonly string[];
  tierWeight: 'basic' | 'elite' | 'miniboss';
}

/**
 * Three thematic enemy variants per biome across all 10 TownThemes (30 unique variants total).
 * Each biome gets a balanced trio covering frontline/bruisers, swift flankers/flyers, and ranged/casters.
 */
export const BIOME_ENEMY_VARIANTS: Readonly<
  Record<TownTheme, readonly [BiomeVariantSpec, BiomeVariantSpec, BiomeVariantSpec]>
> = {
  neutral: [
    {
      kind: 'town_halberdier',
      theme: 'neutral',
      label: 'Town Halberdier',
      roleTag: 'Village Guard',
      accentColor: '#d4be98',
      archetype: 'melee',
      visualStyle: 'humanoid_polearm',
      primaryHex: 0x5c6470,
      secondaryHex: 0x8f332c,
      glowHex: 0xffe0a3,
      maxMana: 0,
      resistances: ['🛡 Physical 15%'],
      traits: ['Long-Reach Halberd', 'Village Garrison'],
      tierWeight: 'elite',
    },
    {
      kind: 'plague_alchemist',
      theme: 'neutral',
      label: 'Plague Alchemist',
      roleTag: 'Village Alchemist',
      accentColor: '#9ce062',
      archetype: 'ranged',
      visualStyle: 'humanoid_caster',
      primaryHex: 0x3b4d34,
      secondaryHex: 0x73634a,
      glowHex: 0x9cf048,
      projectileColor: 0x9cf048,
      projectileLabel: 'Blight Flask',
      statusOnHit: 'slow',
      maxMana: 90,
      resistances: [],
      traits: ['Hurls Blight Flasks', 'Slows Targets'],
      tierWeight: 'elite',
    },
    {
      kind: 'hound_master',
      theme: 'neutral',
      label: 'Town War-Hound',
      roleTag: 'Village Hound',
      accentColor: '#c9a06c',
      archetype: 'charger',
      visualStyle: 'quadruped_beast',
      primaryHex: 0x6b4c32,
      secondaryHex: 0x3b2a1c,
      glowHex: 0xffb84d,
      maxMana: 0,
      resistances: [],
      traits: ['Swift Pursuit', 'Armored Collar'],
      tierWeight: 'basic',
    },
  ],
  mountain: [
    {
      kind: 'mountain_ram',
      theme: 'mountain',
      label: 'Ironhorn Ram',
      roleTag: 'Alpine Charger',
      accentColor: '#b8d0e6',
      archetype: 'charger',
      visualStyle: 'quadruped_beast',
      primaryHex: 0x707882,
      secondaryHex: 0xd4d8de,
      glowHex: 0x9ec8f0,
      statusOnHit: 'stun',
      maxMana: 0,
      resistances: ['🛡 Physical 20%'],
      traits: ['Ironhorn Charge', 'Heavy Knockback'],
      tierWeight: 'elite',
    },
    {
      kind: 'stone_slinger',
      theme: 'mountain',
      label: 'Crag Stone-Slinger',
      roleTag: 'Highland Skirmisher',
      accentColor: '#a8c2d6',
      archetype: 'ranged',
      visualStyle: 'humanoid_caster',
      primaryHex: 0x545d6b,
      secondaryHex: 0x7a654b,
      glowHex: 0xd4e2f2,
      projectileColor: 0x9aa4b0,
      projectileLabel: 'Crag Boulder',
      maxMana: 0,
      resistances: [],
      traits: ['Hurls Crag Stones', 'Alpine Skirmisher'],
      tierWeight: 'basic',
    },
    {
      kind: 'rune_dwarf',
      theme: 'mountain',
      label: 'Alpine Runeguard',
      roleTag: 'Highland Vanguard',
      accentColor: '#8ec2e6',
      archetype: 'melee',
      visualStyle: 'knight_heavy',
      primaryHex: 0x4b5c6e,
      secondaryHex: 0xc99c4a,
      glowHex: 0x7ce8ff,
      maxMana: 0,
      resistances: ['🛡 Physical 30%', '❄ Ice 20%'],
      traits: ['Heavy Rune Armor', 'Highland Cleave'],
      tierWeight: 'elite',
    },
  ],
  cave: [
    {
      kind: 'cave_troll',
      theme: 'cave',
      label: 'Subterranean Rock Troll',
      roleTag: 'Cavern Bruiser',
      accentColor: '#b8a074',
      archetype: 'melee',
      visualStyle: 'golem_colossus',
      primaryHex: 0x52524a,
      secondaryHex: 0x6b7548,
      glowHex: 0xe6b85c,
      maxMana: 0,
      resistances: ['🛡 Physical 25%'],
      traits: ['Stone-Hide Bruiser', 'Heavy Club Cleave'],
      tierWeight: 'elite',
    },
    {
      kind: 'spore_shaman',
      theme: 'cave',
      label: 'Glowcap Spore Shaman',
      roleTag: 'Cavern Mystic',
      accentColor: '#c98aff',
      archetype: 'healer_caster',
      visualStyle: 'humanoid_caster',
      primaryHex: 0x3b2c4d,
      secondaryHex: 0x7a4eb8,
      glowHex: 0xc98aff,
      projectileColor: 0xb878ff,
      projectileLabel: 'Spore Bolt',
      statusOnHit: 'slow',
      maxMana: 110,
      resistances: ['✨ Arcane 20%'],
      traits: ['Heals Cavern Allies', 'Chilling Spore Bolts'],
      tierWeight: 'elite',
    },
    {
      kind: 'tunnel_stalker',
      theme: 'cave',
      label: 'Cave Tunnel Stalker',
      roleTag: 'Cavern Lurker',
      accentColor: '#d9c89e',
      archetype: 'charger',
      visualStyle: 'quadruped_beast',
      primaryHex: 0x8c8577,
      secondaryHex: 0x3b352e,
      glowHex: 0xa6ff52,
      maxMana: 0,
      resistances: [],
      traits: ['Fast Ambush Skitter', 'Cavern Predator'],
      tierWeight: 'basic',
    },
  ],
  plains: [
    {
      kind: 'hyena_raider',
      theme: 'plains',
      label: 'Savanna Hyena',
      roleTag: 'Plains Pack',
      accentColor: '#d9a452',
      archetype: 'charger',
      visualStyle: 'quadruped_beast',
      primaryHex: 0xa67c44,
      secondaryHex: 0x45311a,
      glowHex: 0xffd166,
      maxMana: 0,
      resistances: [],
      traits: ['Rapid Pack Flanker', 'Savanna Stalker'],
      tierWeight: 'basic',
    },
    {
      kind: 'rhino_charger',
      theme: 'plains',
      label: 'Armored Savanna Rhino',
      roleTag: 'Plains Juggernaut',
      accentColor: '#b5b8c2',
      archetype: 'charger',
      visualStyle: 'golem_colossus',
      primaryHex: 0x696d75,
      secondaryHex: 0xebe4d2,
      glowHex: 0xf2c86b,
      statusOnHit: 'stun',
      maxMana: 0,
      resistances: ['🛡 Physical 30%'],
      traits: ['Horned Stampede', 'Heavy Hide Armor'],
      tierWeight: 'elite',
    },
    {
      kind: 'vulture_swooper',
      theme: 'plains',
      label: 'Dust Bowl Vulture',
      roleTag: 'Savanna Flyer',
      accentColor: '#e0b26b',
      archetype: 'flyer_melee',
      visualStyle: 'winged_flyer',
      primaryHex: 0x453428,
      secondaryHex: 0xb88f63,
      glowHex: 0xffb84d,
      maxMana: 0,
      resistances: [],
      traits: ['Flying', 'Diving Carrion Swoop'],
      tierWeight: 'basic',
    },
  ],
  forest: [
    {
      kind: 'briar_ent',
      theme: 'forest',
      label: 'Briar Treant',
      roleTag: 'Living Wilds Titan',
      accentColor: '#69c452',
      archetype: 'melee',
      visualStyle: 'golem_colossus',
      primaryHex: 0x4a3520,
      secondaryHex: 0x3b7a38,
      glowHex: 0x78e08f,
      statusOnHit: 'slow',
      maxMana: 0,
      resistances: ['🌲 Living Wilds 35%', '🛡 Physical 20%'],
      traits: ['Rooting Slam (Slow)', 'Towering Bark Hide'],
      tierWeight: 'elite',
    },
    {
      kind: 'thorn_sprite',
      theme: 'forest',
      label: 'Thorn Sprite',
      roleTag: 'Woodland Flyer',
      accentColor: '#8df078',
      archetype: 'flyer_ranged',
      visualStyle: 'winged_flyer',
      primaryHex: 0x3d8c4a,
      secondaryHex: 0x8df078,
      glowHex: 0xa6ff8c,
      projectileColor: 0x78e08f,
      projectileLabel: 'Thorn Dart',
      maxMana: 80,
      resistances: ['🌲 Living Wilds 25%'],
      traits: ['Flying', 'Fires Woodland Thorn Darts'],
      tierWeight: 'basic',
    },
    {
      kind: 'dire_boar',
      theme: 'forest',
      label: 'Razorback Dire Boar',
      roleTag: 'Woodland Charger',
      accentColor: '#b57b4a',
      archetype: 'charger',
      visualStyle: 'quadruped_beast',
      primaryHex: 0x523624,
      secondaryHex: 0xe6dcc8,
      glowHex: 0xff9f43,
      maxMana: 0,
      resistances: ['🌲 Living Wilds 20%'],
      traits: ['Tusked Charge Burst', 'Thick Bristle Hide'],
      tierWeight: 'basic',
    },
  ],
  temple: [
    {
      kind: 'arcane_sentinel',
      theme: 'temple',
      label: 'Arcane Stone Sentinel',
      roleTag: 'Sanctum Construct',
      accentColor: '#d08cff',
      archetype: 'melee',
      visualStyle: 'golem_colossus',
      primaryHex: 0x3a2e4d,
      secondaryHex: 0x9b5de5,
      glowHex: 0xdf78ff,
      maxMana: 90,
      resistances: ['✨ Arcane 40%', '🛡 Physical 20%'],
      traits: ['Runic Construct', 'Arcane Shock Cleave'],
      tierWeight: 'elite',
    },
    {
      kind: 'spell_weaver',
      theme: 'temple',
      label: 'Grimoire Spell-Weaver',
      roleTag: 'Sanctum Caster',
      accentColor: '#df78ff',
      archetype: 'caster',
      visualStyle: 'humanoid_caster',
      primaryHex: 0x452266,
      secondaryHex: 0xd4a644,
      glowHex: 0xe899ff,
      projectileColor: 0xd06eff,
      projectileLabel: 'Arcane Bolt',
      maxMana: 130,
      resistances: ['✨ Arcane 35%'],
      traits: ['Rapid Arcane Bolts', 'Library Magister'],
      tierWeight: 'elite',
    },
    {
      kind: 'void_acolyte',
      theme: 'temple',
      label: 'Void-Touched Acolyte',
      roleTag: 'Sanctum Cultist',
      accentColor: '#b366ff',
      archetype: 'caster',
      visualStyle: 'humanoid_caster',
      primaryHex: 0x241633,
      secondaryHex: 0x7a2ee6,
      glowHex: 0xc052ff,
      projectileColor: 0x9b4dff,
      projectileLabel: 'Void Orb',
      statusOnHit: 'slow',
      maxMana: 110,
      resistances: ['✨ Arcane 30%'],
      traits: ['Cursed Void Orbs', 'Slows Targets'],
      tierWeight: 'basic',
    },
  ],
  fire: [
    {
      kind: 'magma_hound',
      theme: 'fire',
      label: 'Molten Hellhound',
      roleTag: 'Volcanic Beast',
      accentColor: '#ff7b29',
      archetype: 'charger',
      visualStyle: 'quadruped_beast',
      primaryHex: 0x3b1812,
      secondaryHex: 0xff5a18,
      glowHex: 0xff9436,
      statusOnHit: 'burn',
      maxMana: 0,
      resistances: ['🔥 Fire 50%'],
      traits: ['Blazing Sprint', 'Ignites Targets (+Burn)'],
      tierWeight: 'basic',
    },
    {
      kind: 'cinder_archer',
      theme: 'fire',
      label: 'Ashen Flame-Archer',
      roleTag: 'Volcanic Marksman',
      accentColor: '#ff9436',
      archetype: 'ranged',
      visualStyle: 'humanoid_caster',
      primaryHex: 0x4a2018,
      secondaryHex: 0xd96624,
      glowHex: 0xffb84d,
      projectileColor: 0xff6b24,
      projectileLabel: 'Fire Arrow',
      statusOnHit: 'burn',
      maxMana: 0,
      resistances: ['🔥 Fire 40%'],
      traits: ['Flaming Arrows (+Burn)', 'Ranged Kiter'],
      tierWeight: 'basic',
    },
    {
      kind: 'obsidian_knight',
      theme: 'fire',
      label: 'Obsidian Pyre-Knight',
      roleTag: 'Volcanic Vanguard',
      accentColor: '#ff6424',
      archetype: 'melee',
      visualStyle: 'knight_heavy',
      primaryHex: 0x24191c,
      secondaryHex: 0xff5a18,
      glowHex: 0xff8c38,
      statusOnHit: 'burn',
      maxMana: 0,
      resistances: ['🔥 Fire 55%', '🛡 Physical 25%'],
      traits: ['Molten Greatsword Cleave', 'Heavy Obsidian Plate'],
      tierWeight: 'elite',
    },
  ],
  ice: [
    {
      kind: 'frost_wisp',
      theme: 'ice',
      label: 'Glacial Ice Wisp',
      roleTag: 'Frost Flyer',
      accentColor: '#8cf0ff',
      archetype: 'flyer_ranged',
      visualStyle: 'winged_flyer',
      primaryHex: 0x4ca8db,
      secondaryHex: 0xcff8ff,
      glowHex: 0x8cf0ff,
      projectileColor: 0x7beeff,
      projectileLabel: 'Frost Shard',
      statusOnHit: 'slow',
      maxMana: 100,
      resistances: ['❄ Ice 60%'],
      traits: ['Flying', 'Chilling Frost Shards'],
      tierWeight: 'basic',
    },
    {
      kind: 'glacial_golem',
      theme: 'ice',
      label: 'Icebound Glacial Brute',
      roleTag: 'Glacier Titan',
      accentColor: '#6ec9f0',
      archetype: 'melee',
      visualStyle: 'golem_colossus',
      primaryHex: 0x3b6c8c,
      secondaryHex: 0xa8ecff,
      glowHex: 0x7ce8ff,
      statusOnHit: 'slow',
      maxMana: 0,
      resistances: ['❄ Ice 60%', '🛡 Physical 25%'],
      traits: ['Chilling Slam', 'Heavy Glacier Hide'],
      tierWeight: 'elite',
    },
    {
      kind: 'winter_wolf',
      theme: 'ice',
      label: 'Snowfang Winter Wolf',
      roleTag: 'Frost Predator',
      accentColor: '#b8ecff',
      archetype: 'charger',
      visualStyle: 'quadruped_beast',
      primaryHex: 0xcfdce6,
      secondaryHex: 0x62859e,
      glowHex: 0x7beeff,
      statusOnHit: 'slow',
      maxMana: 0,
      resistances: ['❄ Ice 45%'],
      traits: ['Swift Frost Bite (+Slow)', 'Pack Hunter'],
      tierWeight: 'basic',
    },
  ],
  lightning: [
    {
      kind: 'storm_valkyrie',
      theme: 'lightning',
      label: 'Tempest Valkyrie',
      roleTag: 'Storm Flyer',
      accentColor: '#b79cff',
      archetype: 'flyer_ranged',
      visualStyle: 'winged_flyer',
      primaryHex: 0x4b427a,
      secondaryHex: 0x8af0ff,
      glowHex: 0x9cf0ff,
      projectileColor: 0x8af0ff,
      projectileLabel: 'Storm Javelin',
      statusOnHit: 'stun',
      maxMana: 110,
      resistances: ['⚡ Volt 55%'],
      traits: ['Flying', 'Hurls Crackling Storm Javelins'],
      tierWeight: 'elite',
    },
    {
      kind: 'volt_hound',
      theme: 'lightning',
      label: 'Arc-Charged Storm Hound',
      roleTag: 'Storm Runner',
      accentColor: '#8af0ff',
      archetype: 'charger',
      visualStyle: 'quadruped_beast',
      primaryHex: 0x2d3254,
      secondaryHex: 0x8af0ff,
      glowHex: 0xb78cff,
      maxMana: 0,
      resistances: ['⚡ Volt 50%'],
      traits: ['High-Speed Lightning Dash', 'Shocking Bite'],
      tierWeight: 'basic',
    },
    {
      kind: 'tesla_acolyte',
      theme: 'lightning',
      label: 'Coil Acolyte',
      roleTag: 'Storm Caster',
      accentColor: '#c094ff',
      archetype: 'caster',
      visualStyle: 'humanoid_caster',
      primaryHex: 0x332b54,
      secondaryHex: 0xc99c4a,
      glowHex: 0x8af0ff,
      projectileColor: 0xa68cff,
      projectileLabel: 'Arc Bolt',
      maxMana: 115,
      resistances: ['⚡ Volt 45%'],
      traits: ['Channels Arc Bolts', 'Copper Coil Staff'],
      tierWeight: 'elite',
    },
  ],
  omni: [
    {
      kind: 'imperial_paladin',
      theme: 'omni',
      label: 'Omnicrown Paladin',
      roleTag: 'Imperial Vanguard',
      accentColor: '#ffe07a',
      archetype: 'melee',
      visualStyle: 'knight_heavy',
      primaryHex: 0x453554,
      secondaryHex: 0xffd166,
      glowHex: 0xffe494,
      maxMana: 80,
      resistances: ['👑 All Elements 30%', '🛡 Physical 25%'],
      traits: ['Radiant Greatsword Cleave', 'Imperial Honor Guard'],
      tierWeight: 'elite',
    },
    {
      kind: 'astral_mage',
      theme: 'omni',
      label: 'Celestial Magister',
      roleTag: 'Imperial Arch-Caster',
      accentColor: '#ffd166',
      archetype: 'caster',
      visualStyle: 'humanoid_caster',
      primaryHex: 0x3b1f4d,
      secondaryHex: 0xffd166,
      glowHex: 0xffe885,
      projectileColor: 0xffd166,
      projectileLabel: 'Astral Starbolt',
      maxMana: 150,
      resistances: ['👑 All Elements 35%'],
      traits: ['Tri-Elemental Starbolts', 'Imperial Magister'],
      tierWeight: 'elite',
    },
    {
      kind: 'aegis_warden',
      theme: 'omni',
      label: 'Obsidian Aegis Warden',
      roleTag: 'Imperial Bastion',
      accentColor: '#f2c86b',
      archetype: 'melee',
      visualStyle: 'humanoid_polearm',
      primaryHex: 0x261d30,
      secondaryHex: 0xd9a83e,
      glowHex: 0xffc83d,
      maxMana: 0,
      resistances: ['🛡 Physical 35%', '👑 All Elements 20%'],
      traits: ['Polearm Sweeps', 'Heavy Imperial Plate'],
      tierWeight: 'elite',
    },
  ],
};

const VARIANT_BY_KIND = new Map<UnitKind, BiomeVariantSpec>();
for (const list of Object.values(BIOME_ENEMY_VARIANTS)) {
  for (const spec of list) {
    VARIANT_BY_KIND.set(spec.kind, spec);
  }
}

export const ALL_BIOME_VARIANT_SPECS: readonly BiomeVariantSpec[] = Array.from(VARIANT_BY_KIND.values());

export function getBiomeVariantSpec(kind: UnitKind): BiomeVariantSpec | null {
  return VARIANT_BY_KIND.get(kind) ?? null;
}

export function isBiomeVariantKind(kind: UnitKind): kind is BiomeVariantKind {
  return VARIANT_BY_KIND.has(kind);
}

/**
 * Rare Giant Earth Elemental configuration:
 * Rises dramatically out of the earth, causes knockback+stun Earthquake Shockwaves,
 * hurls giant boulders, calls sky lightning, and rains down volcanic fireballs!
 */
export const EARTH_ELEMENTAL_TUNING = {
  /** Rare chance per eligible wave (14% on Tier 1+ / Wave 2+, or 16% on Endless Wave 4+). */
  rareWaveChance: 0.14,
  endlessRareChance: 0.16,
  minEndlessWave: 4,
  maxActive: 1,
  riseDurationSec: 2.35,
  riseStartDepthY: -4.0,
  earthquakeRadius: 7.4,
  earthquakeDelaySec: 1.35,
  earthquakeKnockbackDist: 4.4,
  earthquakeStunSec: 1.45,
  boulderRadius: 3.4,
  lightningBoltCount: 3,
  fireballRainCount: 4,
  killGoldBonus: 140,
} as const;

export const EARTH_ELEMENTAL_MOVES = [
  'earthquake_shockwave',
  'boulder_throw',
  'sky_lightning',
  'fireball_rain',
] as const;

export type EarthElementalMove = (typeof EARTH_ELEMENTAL_MOVES)[number];

export function shouldSpawnRareEarthElemental(params: {
  tier: number;
  waveIndex: number;
  isEndless: boolean;
  alreadyActiveCount: number;
  alreadySpawnedThisBattle: boolean;
  roll?: number;
}): boolean {
  if (params.alreadyActiveCount >= EARTH_ELEMENTAL_TUNING.maxActive) return false;
  if (params.alreadySpawnedThisBattle && !params.isEndless) return false;
  const r = params.roll ?? Math.random();
  if (params.isEndless) {
    if (params.waveIndex < EARTH_ELEMENTAL_TUNING.minEndlessWave) return false;
    return r < EARTH_ELEMENTAL_TUNING.endlessRareChance;
  }
  if (params.waveIndex < 2) return false;
  if (params.tier < 1 && params.waveIndex < 3) return false;
  return r < EARTH_ELEMENTAL_TUNING.rareWaveChance;
}

export function computeEarthElementalRise(progress: number): {
  y: number;
  tremorScale: number;
  emerging: boolean;
} {
  const clamped = Math.max(0, Math.min(1, progress));
  const eased = 1 - Math.pow(1 - clamped, 2.4);
  return {
    y: +(EARTH_ELEMENTAL_TUNING.riseStartDepthY * (1 - eased)).toFixed(3),
    tremorScale: +(1 - clamped * 0.65).toFixed(3),
    emerging: clamped < 1,
  };
}

/**
 * Optional Arcane Abyssal Portal configuration:
 * Appears exclusively in Arcane (`temple`) environments. Walking into the portal
 * is 100% optional — touching it shatters the seal and summons a dangerous Arch-Demon Boss
 * flanked by Imps and Hellish Beasts for massive optional spoils!
 */
export const ARCANE_DEMON_PORTAL_TUNING = {
  /** Rare spawn chance (26%) per Arcane (`temple`) battle! */
  portalSpawnChance: 0.26,
  portalOffsetX: 11.5,
  portalOffsetZ: -9.5,
  touchRadius: 2.75,
  openingImps: 7,
  openingHellHounds: 4,
  openingFlyingDemons: 2,
  summonWaveImps: 4,
  summonWaveHellHounds: 2,
  summonWaveFlyingDemons: 1,
  maxSummonedMinions: 14,
  killGoldReward: 320,
  killSoulReward: 10,
  killHealRatio: 0.4,
  soulForgeTalentPoints: 2,
} as const;

export const ABYSSAL_DEMON_MOVES = [
  'summon_hellspawn',
  'hellfire_nova',
  'hellblade_blink',
] as const;

/**
 * Rare optional portal appearing only in Arcane (`temple`) environments (`26%` chance).
 * Pass `roll` (0..1) in tests for deterministic verification.
 */
export function shouldSpawnArcaneDemonPortal(theme: TownTheme, roll?: number): boolean {
  if (theme !== 'temple') return false;
  const r = roll ?? Math.random();
  return r < ARCANE_DEMON_PORTAL_TUNING.portalSpawnChance;
}

/**
 * Once the player touches the Arcane Abyssal Portal and summons the Arch-Demon,
 * they MUST defeat the Arch-Demon before they can unseal the Boss Soul, enter the
 * Endless Portal, or proceed past the level!
 */
export function canProceedPastAbyssalDemon(demonAlive: boolean): boolean {
  return !demonAlive;
}
