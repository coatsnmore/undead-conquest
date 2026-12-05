import { getBiomeVariantSpec } from '../sim/biomeVariants';
import { formatUnitKindLabel } from '../sim/deathReplay';
import { isFlyingKind, isSkeletonKind, type Faction, type UnitKind } from '../types';

export interface EnemyCombatProfile {
  roleTag: string;
  accentColor: string;
  maxMana: number;
  resistances: readonly string[];
  baseTraits: readonly string[];
}

export interface EnemyHoverPreviewData {
  unitId: number;
  kind: UnitKind;
  name: string;
  roleTag: string;
  accentColor: string;
  hp: number;
  maxHp: number;
  mana: number;
  maxMana: number;
  armor: number;
  resistances: string[];
  traits: string[];
}

export interface HoverableUnitLike {
  id: number;
  kind: UnitKind;
  faction: Faction;
  x: number;
  z: number;
  radius: number;
  hp: number;
  maxHp: number;
  armor: number;
  dead: boolean;
  isBoss?: boolean;
  isFlying?: boolean;
  flyHeight?: number;
  bossName?: string;
  isRogueDragon?: boolean;
  isRivalMinion?: boolean;
  isRoyalRetinueBoss?: boolean;
  isRoyalRetinueEscort?: boolean;
  isKingSummonedKnight?: boolean;
  specialCooldown?: number;
  attackCooldown?: number;
  rivalSoulCharge?: number;
  betrayedTimer?: number;
  burnTimer?: number;
  slowTimer?: number;
  freezeTimer?: number;
  stunTimer?: number;
}

/**
 * Pure metadata resolver mapping every hostile UnitKind to its tactical role tag,
 * accent color, Mana pool (for casters/bosses), Resistances, and Special Traits.
 */
export function resolveEnemyCombatProfile(kind: UnitKind): EnemyCombatProfile {
  const variant = getBiomeVariantSpec(kind);
  if (variant) {
    return {
      roleTag: variant.roleTag,
      accentColor: variant.accentColor,
      maxMana: variant.maxMana,
      resistances: variant.resistances,
      baseTraits: variant.traits,
    };
  }
  switch (kind) {
    case 'earth_elemental':
      return {
        roleTag: 'Rare Colossus',
        accentColor: '#d9a452',
        maxMana: 200,
        resistances: ['🛡 Physical 40%', '⚡ Volt 35%', '🔥 Fire 35%'],
        baseTraits: [
          'Rises Out of the Earth',
          'Earthquake Knockback + Stun',
          'Throws Giant Boulders',
          'Casts Lightning & Fireball Rain',
        ],
      };
    case 'abyssal_demon':
      return {
        roleTag: 'Abyssal Portal Boss',
        accentColor: '#ff4757',
        maxMana: 300,
        resistances: ['🔥 Fire 60%', '✨ Arcane 40%'],
        baseTraits: [
          'Summoned via Optional Arcane Portal',
          'Summons Imps & Hellish Beasts',
          'Hellfire Cataclysm & Blink-Rend',
          'Massive Spoils (+320g, +10 Souls)',
        ],
      };
    case 'hell_hound':
      return {
        roleTag: 'Hellish Beast',
        accentColor: '#ff5238',
        maxMana: 0,
        resistances: ['🔥 Fire 50%'],
        baseTraits: ['Summoned by Arch-Demon', 'Blazing Sprint & Burn Bite'],
      };
    case 'omniking':
      return {
        roleTag: 'Final Boss',
        accentColor: '#ffe07a',
        maxMana: 400,
        resistances: ['👑 All Elements 40%', '🛡 Physical 25%'],
        baseTraits: ['4-Stage Boss', 'Summons Royal Knights', 'Omnicrown Cataclysm', 'No One-Shot Cap'],
      };
    case 'king_fire':
      return {
        roleTag: 'Fire Sovereign',
        accentColor: '#ff7b29',
        maxMana: 240,
        resistances: ['🔥 Fire 60%'],
        baseTraits: ['Mounted King', 'Summons Royal Knights', 'Magma Cataclysm', 'Recruitable Reward'],
      };
    case 'king_ice':
      return {
        roleTag: 'Frost Sovereign',
        accentColor: '#6ec9f0',
        maxMana: 240,
        resistances: ['❄ Ice 60%'],
        baseTraits: ['Mounted King', 'Summons Royal Knights', 'Permafrost Prison', 'Recruitable Reward'],
      };
    case 'king_lightning':
      return {
        roleTag: 'Storm Sovereign',
        accentColor: '#c094ff',
        maxMana: 240,
        resistances: ['⚡ Volt 60%'],
        baseTraits: ['Mounted King', 'Summons Royal Knights', 'Tempest Blink-Strike', 'Recruitable Reward'],
      };
    case 'king':
      return {
        roleTag: 'Realm King',
        accentColor: '#ffd166',
        maxMana: 180,
        resistances: ['🛡 Physical 25%'],
        baseTraits: ['Mounted King', 'Summons Royal Knights', 'Recruitable Reward'],
      };
    case 'dragon_fire':
      return {
        roleTag: 'Fire Dragon',
        accentColor: '#ff6b24',
        maxMana: 220,
        resistances: ['🔥 Fire 65%'],
        baseTraits: ['Aerial Dive-Pounce', 'Flame Breath', 'Tame or Harvest'],
      };
    case 'dragon_ice':
      return {
        roleTag: 'Ice Dragon',
        accentColor: '#6ec9f0',
        maxMana: 220,
        resistances: ['❄ Ice 65%'],
        baseTraits: ['Aerial Dive-Pounce', 'Glacial Nova', 'Tame or Harvest'],
      };
    case 'dragon_lightning':
      return {
        roleTag: 'Storm Dragon',
        accentColor: '#b78cff',
        maxMana: 220,
        resistances: ['⚡ Volt 65%'],
        baseTraits: ['Aerial Dive-Pounce', 'Tempest Arcs', 'Tame or Harvest'],
      };
    case 'rival_necromancer':
      return {
        roleTag: 'Dark Caster',
        accentColor: '#c06bff',
        maxMana: 210,
        resistances: ['✨ Arcane 40%', '💀 Necrotic 45%'],
        baseTraits: ['Summons Crimson Horde', 'Steals Souls (+Cap)', 'Arcane Blink', 'Tier II Dark Spells'],
      };
    case 'arcane_archmage':
      return {
        roleTag: 'Event Boss',
        accentColor: '#df78ff',
        maxMana: 260,
        resistances: ['✨ Arcane 55%'],
        baseTraits: ['Uprising Mind-Control', 'Arcane Blink', 'Prismatic Singularity'],
      };
    case 'squirrel_king':
      return {
        roleTag: 'Canopy Boss',
        accentColor: '#ffd166',
        maxMana: 140,
        resistances: ['🌲 Nature 40%'],
        baseTraits: ['Rides War-Bear', 'Summons Squirrel Swarms', 'Acorn Barrage', 'Recruitable Reward'],
      };
    case 'goblin_king':
      return {
        roleTag: 'Cavern Boss',
        accentColor: '#d9a441',
        maxMana: 90,
        resistances: ['🛡 Physical 25%'],
        baseTraits: ['Giant Axe Cyclone', 'Cavern Leap-Chop', 'Drops +250g Hoard'],
      };
    case 'two_headed_ogre':
      return {
        roleTag: 'Event Boss',
        accentColor: '#ff9457',
        maxMana: 80,
        resistances: ['🛡 Physical 30%'],
        baseTraits: ['Twin Cyclops Smash', 'Dual Boulder Throw', 'Recruitable Reward'],
      };
    case 'hill_giant_king':
      return {
        roleTag: 'Mountain Boss',
        accentColor: '#e2cba0',
        maxMana: 80,
        resistances: ['🛡 Physical 35%', '❄ Ice 25%'],
        baseTraits: ['Wide Cone Club Sweep', 'Heavy Knockback', 'Recruitable Reward'],
      };
    case 'lion_king':
      return {
        roleTag: 'Savanna Sovereign',
        accentColor: '#ffc83d',
        maxMana: 180,
        resistances: ['🛡 Physical 25%', '🌾 Dust Wind 60%'],
        baseTraits: [
          'Bipedal Speech · Quadruped Sprint',
          'Dominion Roar (Turns Horde)',
          'Pounce & Leap Back-Off',
          'Summons Pride Lions',
        ],
      };
    case 'elephant':
      return {
        roleTag: 'Savanna Titan',
        accentColor: '#b5b8c2',
        maxMana: 0,
        resistances: ['🛡 Physical 35%'],
        baseTraits: ['Massive Tusk Stomp Cleave', 'Heavy Armor', 'High Health'],
      };
    case 'bison':
      return {
        roleTag: 'Herd Charger',
        accentColor: '#9c6e46',
        maxMana: 0,
        resistances: ['🛡 Physical 15%'],
        baseTraits: ['Stampede Charge Burst', 'Herd Vanguard'],
      };
    case 'zebra':
      return {
        roleTag: 'Swift Herd',
        accentColor: '#e6e2d8',
        maxMana: 0,
        resistances: [],
        baseTraits: ['High-Speed Flanker', 'Savanna Herd'],
      };
    case 'monkey':
      return {
        roleTag: 'Savanna Skirmisher',
        accentColor: '#c9884c',
        maxMana: 0,
        resistances: [],
        baseTraits: ['Ranged Stone Thrower', 'Agile Kiter'],
      };
    case 'plains_shaman':
      return {
        roleTag: 'Savanna Mystic',
        accentColor: '#f2c86b',
        maxMana: 130,
        resistances: ['✨ Arcane 25%'],
        baseTraits: ['Heals Nearby Herd', 'Ranged Dust Bolt'],
      };
    case 'lion':
      return {
        roleTag: 'Pride Hunter',
        accentColor: '#e6a83c',
        maxMana: 0,
        resistances: [],
        baseTraits: ['Fast Quadruped Prowler', 'Summoned by Lion King'],
      };
    case 'champion':
      return {
        roleTag: 'Town Boss',
        accentColor: '#f2c14e',
        maxMana: 90,
        resistances: ['🛡 Physical 25%'],
        baseTraits: ['Whirlwind Slam', 'Shieldbreaker Fissure', 'Warlord Leap'],
      };
    case 'ogre':
      return {
        roleTag: 'Mini-Boss',
        accentColor: '#d98a4a',
        maxMana: 0,
        resistances: ['🛡 Physical 25%'],
        baseTraits: ['Seismic Club Smash', 'High Health'],
      };
    case 'orc':
      return {
        roleTag: 'Forest Mini-Boss',
        accentColor: '#69c452',
        maxMana: 0,
        resistances: ['🌲 Living Wilds 30%', '🛡 Physical 20%'],
        baseTraits: ['Giant War-Axe Cleave', 'Bottom-Lip Tusks', 'Led by Troll Escort'],
      };
    case 'troll':
      return {
        roleTag: 'Forest Raider',
        accentColor: '#4bc4a4',
        maxMana: 0,
        resistances: ['🌲 Living Wilds 25%'],
        baseTraits: ['Hurls Spinning Axes', 'Accompanies Orcs'],
      };
    case 'hydra':
      return {
        roleTag: 'Fire Beast',
        accentColor: '#ff6424',
        maxMana: 150,
        resistances: ['🔥 Fire 65%'],
        baseTraits: ['Three-Headed Fire Spit', 'Splashing Magma Volley', 'Ignites Targets'],
      };
    case 'yeti':
      return {
        roleTag: 'Mini-Boss',
        accentColor: '#8ad8ff',
        maxMana: 60,
        resistances: ['❄ Ice 50%'],
        baseTraits: ['Chilling Cleave', 'Frostbound Hide'],
      };
    case 'lightning_eagle':
      return {
        roleTag: 'Mini-Boss',
        accentColor: '#9cf0ff',
        maxMana: 130,
        resistances: ['⚡ Volt 55%'],
        baseTraits: ['Flying', 'Forked Lightning Bolts'],
      };
    case 'bear_king':
      return {
        roleTag: 'Mini-Boss',
        accentColor: '#c9884c',
        maxMana: 0,
        resistances: ['🌲 Nature 30%', '🛡 Physical 20%'],
        baseTraits: ['Bear Running Charge', 'Auto-Zombifies on Death'],
      };
    case 'raccoon_king':
      return {
        roleTag: 'Mini-Boss',
        accentColor: '#b5b8c2',
        maxMana: 0,
        resistances: ['🌲 Nature 30%'],
        baseTraits: ['Feral Flurry', 'Auto-Zombifies on Death'],
      };
    case 'fire_elemental':
      return {
        roleTag: 'Elemental',
        accentColor: '#ff7b29',
        maxMana: 120,
        resistances: ['🔥 Fire 60%'],
        baseTraits: ['Flying', 'Huge Slow Splash Fireballs', 'Blaze Rods'],
      };
    case 'gryphon':
      return {
        roleTag: 'Aerial Beast',
        accentColor: '#d8be8c',
        maxMana: 0,
        resistances: ['⚡ Volt 20%'],
        baseTraits: ['Flying', 'Dive-Swoop Strike'],
      };
    case 'gargoyle':
      return {
        roleTag: 'Town Guardian',
        accentColor: '#a8b0be',
        maxMana: 0,
        resistances: ['🛡 Physical 30%'],
        baseTraits: ['Flying', 'Stone Carapace', 'Defends Town'],
      };
    case 'flying_demon':
      return {
        roleTag: 'Aerial Fiend',
        accentColor: '#ff5252',
        maxMana: 70,
        resistances: ['🔥 Fire 40%'],
        baseTraits: ['Flying', 'Dives Necromancer'],
      };
    case 'bat':
      return {
        roleTag: 'Flying',
        accentColor: '#9d7cc7',
        maxMana: 0,
        resistances: ['None'],
        baseTraits: ['Flying', 'Swift Swarm'],
      };
    case 'mage':
      return {
        roleTag: 'Caster',
        accentColor: '#b78cff',
        maxMana: 130,
        resistances: ['✨ Arcane 30%'],
        baseTraits: ['Telegraphed AoE', 'Arcane Blink Escape'],
      };
    case 'cleric':
      return {
        roleTag: 'Healer',
        accentColor: '#ffe07a',
        maxMana: 120,
        resistances: ['✨ Arcane 25%'],
        baseTraits: ['Heals Nearby Allies', 'High Horde Priority'],
      };
    case 'knight':
      return {
        roleTag: 'Heavy',
        accentColor: '#cfd6e2',
        maxMana: 0,
        resistances: ['🛡 Physical 20%'],
        baseTraits: ['Armored Frontline'],
      };
    case 'giant':
      return {
        roleTag: 'Elite',
        accentColor: '#d4b483',
        maxMana: 0,
        resistances: ['🛡 Physical 25%'],
        baseTraits: ['Heavy Cleave', 'Drops +15g Bounty'],
      };
    case 'bear':
      return {
        roleTag: 'Wild Beast',
        accentColor: '#c9884c',
        maxMana: 0,
        resistances: ['🌲 Nature 20%'],
        baseTraits: ['Bear Running Charge', 'Lone-Bear 3-Way Rule', 'Drops +25g'],
      };
    case 'polar_bear':
      return {
        roleTag: 'Frost Beast',
        accentColor: '#bfe8ff',
        maxMana: 0,
        resistances: ['❄ Ice 45%'],
        baseTraits: ['Bear Running Charge', 'Thick Fur'],
      };
    case 'spider':
      return {
        roleTag: 'Woodland',
        accentColor: '#8df078',
        maxMana: 0,
        resistances: ['🌲 Nature 15%'],
        baseTraits: ['Auto-Zombifies Into Horde'],
      };
    case 'squirrel':
      return {
        roleTag: 'Swarm',
        accentColor: '#e0a96d',
        maxMana: 0,
        resistances: ['None'],
        baseTraits: ['Canopy Ambush', 'Fast Swarm'],
      };
    case 'goblin':
      return {
        roleTag: 'Raider',
        accentColor: '#86c25b',
        maxMana: 0,
        resistances: ['None'],
        baseTraits: ['Cavern Pack Fighter'],
      };
    case 'archer':
    case 'crossbowman':
      return {
        roleTag: 'Ranged',
        accentColor: '#d9c298',
        maxMana: 0,
        resistances: ['None'],
        baseTraits: [kind === 'crossbowman' ? 'Piercing Bolts' : 'Backline Volley'],
      };
    case 'skeleton':
    case 'skeleton_archer':
    case 'skeleton_healer':
    case 'skeleton_brute':
    case 'skeleton_mage':
      return {
        roleTag: 'Undead',
        accentColor: '#a855f7',
        maxMana: kind === 'skeleton_mage' || kind === 'skeleton_healer' ? 90 : 0,
        resistances: ['💀 Necrotic 30%'],
        baseTraits: [
          kind === 'skeleton_mage'
            ? 'Ranged Fireballs'
            : kind === 'skeleton_archer'
              ? 'Strafing Arrows'
              : kind === 'skeleton_brute'
                ? 'Bone Charge · Heavy Armor'
                : 'Bone Charge',
        ],
      };
    case 'chicken':
      return {
        roleTag: 'Critter',
        accentColor: '#fff0c8',
        maxMana: 0,
        resistances: ['None'],
        baseTraits: ['Scurries Bravely', 'Drops +2g'],
      };
    default:
      return {
        roleTag: 'Hostile',
        accentColor: '#d97b7b',
        maxMana: 0,
        resistances: ['None'],
        baseTraits: isFlyingKind(kind) ? ['Flying'] : ['Melee Fighter'],
      };
  }
}

/**
 * Computes live Mana readout for an enemy unit (0/0 for non-casters; recharging pool for casters & bosses).
 */
export function computeEnemyLiveMana(
  unit: Pick<HoverableUnitLike, 'specialCooldown' | 'attackCooldown' | 'rivalSoulCharge'>,
  maxMana: number
): { mana: number; maxMana: number } {
  if (maxMana <= 0) return { mana: 0, maxMana: 0 };
  const cd = Math.max(0, unit.specialCooldown ?? unit.attackCooldown ?? 0);
  const chargeRatio = Math.max(0.18, Math.min(1, 1 - Math.min(cd, 6.5) / 8.0));
  const soulBonus = Math.min(0.25, (unit.rivalSoulCharge ?? 0) * 0.04);
  const mana = Math.min(maxMana, Math.max(1, Math.round(maxMana * Math.min(1, chargeRatio + soulBonus))));
  return { mana, maxMana };
}

/**
 * Picks the closest living hostile unit currently hovered by the player's cursor in world `(x, z)` space.
 * Compensates for isometric elevation on flying units so hovering over airborne foes feels accurate.
 */
export function pickHoveredEnemyUnit<T extends HoverableUnitLike>(
  units: readonly T[],
  cursorWorldX: number,
  cursorWorldZ: number
): T | null {
  let best: T | null = null;
  let bestScore = Infinity;

  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    if (u.dead || u.kind === 'necromancer') continue;
    const isBetrayedAlly = u.faction === 'player' && (u.betrayedTimer ?? 0) > 0;
    const isHostile = u.faction === 'enemy' || u.faction === 'wild' || isBetrayedAlly;
    if (!isHostile) continue;

    // Orthographic camera sits at (+26, +31, +26), so flying height h shifts screen ground-projection by (-0.84*h, -0.84*h)
    const elev = u.isFlying ? (u.flyHeight ?? 1.65) : 0;
    const projX = u.x - elev * 0.84;
    const projZ = u.z - elev * 0.84;
    const dist = Math.hypot(cursorWorldX - projX, cursorWorldZ - projZ);
    const hitRadius = Math.max(1.15, u.radius + (u.isBoss ? 1.25 : 0.85));

    if (dist <= hitRadius) {
      // Prefer bosses slightly when overlapping and otherwise closest normalized cursor distance
      const score = dist / hitRadius - (u.isBoss ? 0.12 : 0);
      if (score < bestScore) {
        bestScore = score;
        best = u;
      }
    }
  }

  return best;
}

/**
 * Builds the complete live Enemy Hover Preview snapshot for the HUD inspector card.
 */
export function buildEnemyHoverPreview(unit: HoverableUnitLike): EnemyHoverPreviewData {
  const profile = resolveEnemyCombatProfile(unit.kind);
  const displayName = unit.bossName?.trim() || formatUnitKindLabel(unit.kind);
  const { mana, maxMana } = computeEnemyLiveMana(unit, profile.maxMana);

  const traits: string[] = [...profile.baseTraits];
  if (unit.isRogueDragon && !traits.includes('3-Way Wild Aggro')) {
    traits.unshift('3-Way Wild Aggro');
  }
  if (unit.isRoyalRetinueBoss) {
    traits.unshift('Royal Retinue (+500G)');
  } else if (unit.isRoyalRetinueEscort) {
    traits.unshift('Royal Guard Escort');
  } else if (unit.isKingSummonedKnight) {
    traits.unshift('Royal Knight Guard');
  }
  if ((unit.isRivalMinion || (unit.faction === 'enemy' && isSkeletonKind(unit.kind))) && !traits.includes('Enemy Necromancy Horde')) {
    traits.unshift('Enemy Necromancy Horde');
  }
  if ((unit.betrayedTimer ?? 0) > 0) {
    traits.unshift(`👁 Betrayed (${Math.ceil(unit.betrayedTimer!)}s)`);
  }
  if ((unit.burnTimer ?? 0) > 0) traits.push('🔥 Burned (+20% Dmg)');
  if ((unit.freezeTimer ?? 0) > 0) traits.push('🧊 Frozen');
  else if ((unit.slowTimer ?? 0) > 0) traits.push('❄ Chilled');
  if ((unit.stunTimer ?? 0) > 0) traits.push('⚡ Stunned');

  let roleTag = profile.roleTag;
  if (unit.isRoyalRetinueBoss) roleTag = 'Retinue Boss';
  else if (unit.isRogueDragon) roleTag = 'Rogue Dragon';
  else if ((unit.betrayedTimer ?? 0) > 0) roleTag = 'Corrupted Ally';
  else if (unit.isRivalMinion) roleTag = 'Rival Horde';
  else if (unit.isBoss && !roleTag.includes('Boss') && !roleTag.includes('Sovereign') && !roleTag.includes('King') && !roleTag.includes('Dragon')) {
    roleTag = 'Boss';
  }

  return {
    unitId: unit.id,
    kind: unit.kind,
    name: displayName,
    roleTag,
    accentColor: (unit.betrayedTimer ?? 0) > 0 ? '#ff3864' : unit.isRivalMinion ? '#a855f7' : profile.accentColor,
    hp: Math.max(0, Math.ceil(unit.hp)),
    maxHp: Math.max(1, Math.ceil(unit.maxHp)),
    mana,
    maxMana,
    armor: Math.max(0, Math.round(unit.armor)),
    resistances: [...profile.resistances],
    traits: traits.slice(0, 5),
  };
}

const portraitCache = new Map<string, string>();

/**
 * Generates a cached, zero-external-asset procedural dark-fantasy SVG portrait medallion
 * tailored to the hovered enemy's exact creature/boss archetype.
 */
export function buildEnemyPortraitSvg(kind: UnitKind, accentColor: string): string {
  const key = `${kind}|${accentColor}`;
  const cached = portraitCache.get(key);
  if (cached) return cached;

  let glyph = '';
  if (kind === 'omniking' || kind === 'king_fire' || kind === 'king_ice' || kind === 'king_lightning' || kind === 'king') {
    // Crowned bearded Sovereign King
    glyph = `
      <path d="M12 22 L16 10 L23 17 L28 7 L33 17 L40 10 L44 22 Z" fill="${accentColor}" stroke="#120f14" stroke-width="1.5"/>
      <rect x="16" y="21" width="24" height="15" rx="4" fill="#d8bfa4" stroke="#181216" stroke-width="1.3"/>
      <path d="M15 32 L28 49 L41 32 L38 30 L28 36 L18 30 Z" fill="#c9c2b8" stroke="#181216" stroke-width="1.2"/>
      <rect x="20" y="25" width="5" height="3.2" rx="1" fill="${accentColor}"/>
      <rect x="31" y="25" width="5" height="3.2" rx="1" fill="${accentColor}"/>
    `;
  } else if (kind === 'dragon_fire' || kind === 'dragon_ice' || kind === 'dragon_lightning') {
    // Horned Elemental Dragon
    glyph = `
      <path d="M8 28 L18 18 L20 26 L11 38 Z" fill="${accentColor}" opacity="0.55"/>
      <path d="M48 28 L38 18 L36 26 L45 38 Z" fill="${accentColor}" opacity="0.55"/>
      <path d="M16 14 L22 22 L18 24 Z M40 14 L34 22 L38 24 Z" fill="#efe2c8"/>
      <path d="M17 20 L28 16 L39 20 L36 39 L28 46 L20 39 Z" fill="#2a222b" stroke="${accentColor}" stroke-width="1.5"/>
      <polygon points="21,27 26,29 22,31" fill="${accentColor}"/>
      <polygon points="35,27 30,29 34,31" fill="${accentColor}"/>
      <path d="M23 39 L28 42 L33 39" stroke="#f5ebd8" stroke-width="1.6" fill="none"/>
    `;
  } else if (kind === 'two_headed_ogre') {
    // Two side-by-side heads, each with a single blazing cyclops eye!
    glyph = `
      <circle cx="19" cy="29" r="10" fill="#8b6548" stroke="#1c1410" stroke-width="1.4"/>
      <circle cx="37" cy="29" r="10" fill="#825e42" stroke="#1c1410" stroke-width="1.4"/>
      <circle cx="19" cy="27" r="3.4" fill="#fff0d0"/><circle cx="19" cy="27" r="1.7" fill="#ff3b24"/>
      <circle cx="37" cy="27" r="3.4" fill="#fff0d0"/><circle cx="37" cy="27" r="1.7" fill="#ff3b24"/>
      <path d="M14 34 H24 M32 34 H42" stroke="#221510" stroke-width="2"/>
    `;
  } else if (kind === 'hydra') {
    // Three-headed fire-spitting volcanic Hydra!
    glyph = `
      <path d="M12 36 Q10 22 16 14 L22 18 L18 36 Z" fill="#6b1d18" stroke="#ff6b24" stroke-width="1.3"/>
      <path d="M24 38 Q26 18 28 9 L32 16 L32 38 Z" fill="#82221a" stroke="#ff8c38" stroke-width="1.3"/>
      <path d="M44 36 Q46 22 40 14 L34 18 L38 36 Z" fill="#6b1d18" stroke="#ff6b24" stroke-width="1.3"/>
      <circle cx="16.5" cy="18" r="2" fill="#ffe07a"/>
      <circle cx="28" cy="14.5" r="2.2" fill="#ffe07a"/>
      <circle cx="39.5" cy="18" r="2" fill="#ffe07a"/>
      <path d="M14 44 Q28 32 42 44 Z" fill="#3b1210" stroke="#ff5a18" stroke-width="1.4"/>
    `;
  } else if (kind === 'orc' || kind === 'troll') {
    // Large Orc with upward bottom-lip tusks & axe, or mossy Forest Troll
    const skin = kind === 'orc' ? '#4a7a38' : '#3a7a6e';
    glyph = `
      <rect x="15" y="15" width="26" height="26" rx="6" fill="${skin}" stroke="#162112" stroke-width="1.5"/>
      <polygon points="10,24 16,20 16,28" fill="${skin}"/>
      <polygon points="46,24 40,20 40,28" fill="${skin}"/>
      <rect x="19" y="23" width="5" height="3" fill="${kind === 'orc' ? '#ff5238' : '#ffd166'}"/>
      <rect x="32" y="23" width="5" height="3" fill="${kind === 'orc' ? '#ff5238' : '#ffd166'}"/>
      <path d="M19 36 H37" stroke="#181b14" stroke-width="2.2"/>
      <!-- Prominent ivory tusks rising from bottom lip -->
      <polygon points="20,38 24,38 21,29" fill="#f3ebd8" stroke="#221e18" stroke-width="0.9"/>
      <polygon points="32,38 36,38 35,29" fill="#f3ebd8" stroke="#221e18" stroke-width="0.9"/>
    `;
  } else if (kind === 'hill_giant_king' || kind === 'giant' || kind === 'ogre') {
    // Colossal giant/ogre with war-club silhouette
    glyph = `
      ${kind === 'hill_giant_king' ? `<path d="M16 17 L20 10 L28 15 L36 10 L40 17 Z" fill="#e2cba0"/>` : ''}
      <rect x="15" y="16" width="26" height="24" rx="6" fill="#7d6452" stroke="#1c1612" stroke-width="1.5"/>
      <path d="M16 32 L28 47 L40 32 Z" fill="#46372c"/>
      <rect x="20" y="23" width="5" height="3.2" fill="${accentColor}"/>
      <rect x="31" y="23" width="5" height="3.2" fill="${accentColor}"/>
      <path d="M43 12 L50 16 L44 45 L39 43 Z" fill="#593d24" stroke="#24160c" stroke-width="1.2"/>
    `;
  } else if (kind === 'rival_necromancer' || kind === 'arcane_archmage' || kind === 'mage' || kind === 'cleric') {
    // Hooded dark/arcane spellcaster
    glyph = `
      <path d="M11 47 L16 20 L28 9 L40 20 L45 47 Z" fill="#23182e" stroke="${accentColor}" stroke-width="1.6"/>
      <ellipse cx="28" cy="29" rx="9" ry="10" fill="#0d0912"/>
      <circle cx="24" cy="28" r="2.3" fill="${accentColor}"/>
      <circle cx="32" cy="28" r="2.3" fill="${accentColor}"/>
      <circle cx="28" cy="15" r="2.6" fill="${accentColor}" opacity="0.85"/>
    `;
  } else if (kind === 'fire_elemental') {
    // Hovering blaze core + spinning ember rods
    glyph = `
      <rect x="10" y="18" width="4" height="20" rx="1.5" fill="#ff9c2a"/>
      <rect x="42" y="18" width="4" height="20" rx="1.5" fill="#ff9c2a"/>
      <polygon points="28,9 39,24 35,44 21,44 17,24" fill="#ff5414" stroke="#ffe478" stroke-width="1.4"/>
      <rect x="22" y="25" width="4.5" height="3" fill="#fff5b0"/>
      <rect x="29.5" y="25" width="4.5" height="3" fill="#fff5b0"/>
    `;
  } else if (isFlyingKind(kind)) {
    // Spread-winged aerial creature (Gryphon, Gargoyle, Lightning Eagle, Bat, Flying Demon)
    glyph = `
      <path d="M5 24 L19 15 L23 28 L10 34 Z" fill="${accentColor}" opacity="0.72"/>
      <path d="M51 24 L37 15 L33 28 L46 34 Z" fill="${accentColor}" opacity="0.72"/>
      <circle cx="28" cy="27" r="10" fill="#2b2d36" stroke="${accentColor}" stroke-width="1.4"/>
      <circle cx="24" cy="25" r="2.2" fill="${accentColor}"/>
      <circle cx="32" cy="25" r="2.2" fill="${accentColor}"/>
      <polygon points="25,30 31,30 28,36" fill="#e8c882"/>
    `;
  } else if (kind === 'squirrel_king' || kind === 'squirrel' || kind === 'raccoon_king') {
    // Woodland monarch / squirrel
    glyph = `
      ${kind === 'squirrel_king' || kind === 'raccoon_king' ? `<path d="M18 16 L22 9 L28 14 L34 9 L38 16 Z" fill="#ffd166"/>` : ''}
      <circle cx="19" cy="18" r="4.5" fill="#9c6638"/>
      <circle cx="37" cy="18" r="4.5" fill="#9c6638"/>
      <circle cx="28" cy="29" r="12" fill="${kind === 'raccoon_king' ? '#6c727f' : '#a86b3a'}" stroke="#1d140d" stroke-width="1.4"/>
      <circle cx="23.5" cy="27" r="2.3" fill="#ffcf4a"/>
      <circle cx="32.5" cy="27" r="2.3" fill="#ffcf4a"/>
      <polygon points="26,32 30,32 28,35" fill="#1c120b"/>
    `;
  } else if (kind === 'bear' || kind === 'bear_king' || kind === 'polar_bear' || kind === 'yeti' || kind === 'wolf') {
    // Heavy furred beast / Yeti / Bear King
    const fur = kind === 'polar_bear' || kind === 'yeti' ? '#cfe6f5' : kind === 'wolf' ? '#68707d' : '#6e4930';
    glyph = `
      ${kind === 'bear_king' ? `<path d="M18 15 L22 8 L28 13 L34 8 L38 15 Z" fill="#ffd166"/>` : ''}
      <circle cx="17" cy="18" r="5" fill="${fur}"/>
      <circle cx="39" cy="18" r="5" fill="${fur}"/>
      <circle cx="28" cy="29" r="13" fill="${fur}" stroke="#1a1410" stroke-width="1.5"/>
      <ellipse cx="28" cy="34" rx="6.5" ry="4.5" fill="#a89078"/>
      <circle cx="23" cy="26" r="2.2" fill="${accentColor}"/>
      <circle cx="33" cy="26" r="2.2" fill="${accentColor}"/>
    `;
  } else if (isSkeletonKind(kind)) {
    // Hostile Necromancy Skull
    glyph = `
      <circle cx="28" cy="25" r="12" fill="#d8d0c0" stroke="${accentColor}" stroke-width="1.6"/>
      <rect x="21" y="34" width="14" height="9" rx="2" fill="#c7beae"/>
      <circle cx="23" cy="25" r="3" fill="#180d22"/><circle cx="23" cy="25" r="1.4" fill="${accentColor}"/>
      <circle cx="33" cy="25" r="3" fill="#180d22"/><circle cx="33" cy="25" r="1.4" fill="${accentColor}"/>
      <path d="M24 38 V42 M28 38 V42 M32 38 V42" stroke="#180d22" stroke-width="1.3"/>
    `;
  } else if (kind === 'goblin' || kind === 'spider' || kind === 'snake') {
    // Pointed-ear goblin / fang creature
    const skin = kind === 'spider' ? '#2c2530' : '#5f9442';
    glyph = `
      <polygon points="8,24 19,22 18,31" fill="${skin}"/>
      <polygon points="48,24 37,22 38,31" fill="${skin}"/>
      <circle cx="28" cy="29" r="11" fill="${skin}" stroke="#161b12" stroke-width="1.4"/>
      <circle cx="23.5" cy="27" r="2.5" fill="${accentColor}"/>
      <circle cx="32.5" cy="27" r="2.5" fill="${accentColor}"/>
      <path d="M22 35 Q28 38 34 35" stroke="#18120e" stroke-width="1.8" fill="none"/>
    `;
  } else {
    // Armored Knight / Champion / Archer / Militia / Lumberjack helmet silhouette
    glyph = `
      <path d="M16 20 Q28 8 40 20 L41 37 Q28 46 15 37 Z" fill="#4f5664" stroke="${accentColor}" stroke-width="1.5"/>
      <rect x="19" y="25" width="18" height="4" rx="1.5" fill="#101218"/>
      <rect x="22" y="26" width="4" height="2" fill="${accentColor}"/>
      <rect x="30" y="26" width="4" height="2" fill="${accentColor}"/>
      <path d="M28 13 V41" stroke="rgba(255,255,255,0.22)" stroke-width="1.4"/>
    `;
  }

  const svg = `<svg viewBox="0 0 56 56" width="56" height="56" aria-hidden="true">
    <defs>
      <radialGradient id="epg-${kind}" cx="50%" cy="35%" r="68%">
        <stop offset="0%" stop-color="#2a2432"/>
        <stop offset="100%" stop-color="#0d0b11"/>
      </radialGradient>
    </defs>
    <rect x="1.5" y="1.5" width="53" height="53" rx="7" fill="url(#epg-${kind})" stroke="${accentColor}" stroke-width="2"/>
    ${glyph}
  </svg>`;

  portraitCache.set(key, svg);
  return svg;
}
