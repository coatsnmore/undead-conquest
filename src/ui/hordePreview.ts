import { resolvePlayerCharacterName } from '../core/progression';
import { getSpiritSpecByKind } from '../sim/spirits';
import {
  getSpellTierSpec,
  ROMAN_TIER,
  SPELL_DEFS,
  SPELL_ORDER,
  UNIT_STATS,
  type CampaignState,
  type UnitKind,
} from '../types';
import type { CharacterRuntimeSnapshot } from './characterStats';

export interface HordeUnitCombatProfile {
  defaultName: string;
  roleTag: string;
  accentColor: string;
  environmentLabel: string;
  isUndeadBoss: boolean;
  hasAura: boolean;
  auraLabel?: string;
  maxMana: number;
  resistances: readonly string[];
  spells: readonly string[];
  traits: readonly string[];
}

export interface HordeHoverTooltipData {
  id: string;
  kind: UnitKind;
  name: string;
  roleTag: string;
  accentColor: string;
  environmentLabel: string;
  isUndeadBoss: boolean;
  hasAura: boolean;
  auraLabel?: string;
  hp: number;
  maxHp: number;
  mana: number;
  maxMana: number;
  armor: number;
  damage: number;
  resistances: string[];
  spells: string[];
  traits: string[];
  backstory: string | null;
}

export interface ShowcaseRosterEntry {
  id: string;
  kind: UnitKind;
  tooltip: HordeHoverTooltipData;
}

/**
 * Pure metadata resolver mapping every player/ally horde UnitKind to its combat profile:
 * role, accent color, native environment, aura / undead-boss flags, mana pool, resistances, spells & special traits.
 */
export function resolveHordeUnitProfile(kind: UnitKind): HordeUnitCombatProfile {
  switch (kind) {
    case 'necromancer':
      return {
        defaultName: 'Dread Necromancer',
        roleTag: 'Sovereign Hero',
        accentColor: '#78e08f',
        environmentLabel: 'Moonlit Ossuary',
        isUndeadBoss: false,
        hasAura: true,
        auraLabel: 'Necrotic Command Aura',
        maxMana: 150,
        resistances: ['💀 Necrotic 50%', '✨ Arcane 20%'],
        spells: ['Soul Bolt', 'Fireball', 'Frost Nova', 'Chain Lightning', 'Bone Shield', 'Corpse Explosion'],
        traits: ['Commands Undead Horde', 'Raises Slain Corpses', 'Shadow Teleport'],
      };
    case 'ally_omniking':
      return {
        defaultName: 'Zombified Omniking',
        roleTag: 'Undead Final Boss',
        accentColor: '#ffe07a',
        environmentLabel: 'Celestial Obsidian Throne',
        isUndeadBoss: true,
        hasAura: true,
        auraLabel: 'Tri-Elemental Sovereign Aura',
        maxMana: 360,
        resistances: ['👑 All Elements 45%', '🛡 Physical 30%', '💀 Necrotic 60%'],
        spells: ['Omnicrown Cataclysm', 'Tri-Elemental Nova', 'Royal Death Cleave'],
        traits: ['Apex Undead Boss', 'Bound Sovereign Lieutenant', 'Massive AoE Cleave'],
      };
    case 'ally_king_fire':
      return {
        defaultName: 'Zombified Flame King',
        roleTag: 'Undead Fire Boss',
        accentColor: '#ff7b29',
        environmentLabel: 'Volcanic Ash Citadel',
        isUndeadBoss: true,
        hasAura: true,
        auraLabel: 'Cinder Crown Aura',
        maxMana: 220,
        resistances: ['🔥 Fire 65%', '💀 Necrotic 50%'],
        spells: ['Magma Cataclysm', 'Cinder Shockwave', 'Scorched Greatsword'],
        traits: ['Mounted Undead Boss', 'Ignites Foes', 'High Armor Frontliner'],
      };
    case 'ally_king_ice':
      return {
        defaultName: 'Zombified Frost King',
        roleTag: 'Undead Ice Boss',
        accentColor: '#6ec9f0',
        environmentLabel: 'Frozen Glacier Bastion',
        isUndeadBoss: true,
        hasAura: true,
        auraLabel: 'Permafrost Crown Aura',
        maxMana: 220,
        resistances: ['❄ Ice 65%', '💀 Necrotic 50%'],
        spells: ['Permafrost Shatter', 'Glacial Nova', 'Rimeblade Cleave'],
        traits: ['Mounted Undead Boss', 'Chills & Slows Foes', 'Frostbound Plate'],
      };
    case 'ally_king_lightning':
      return {
        defaultName: 'Zombified Storm King',
        roleTag: 'Undead Storm Boss',
        accentColor: '#c094ff',
        environmentLabel: 'Thunder-Wracked Spire',
        isUndeadBoss: true,
        hasAura: true,
        auraLabel: 'Tempest Crown Aura',
        maxMana: 220,
        resistances: ['⚡ Volt 65%', '💀 Necrotic 50%'],
        spells: ['Tempest Blink-Strike', 'Chain Thunderclap', 'Arcblade Slash'],
        traits: ['Mounted Undead Boss', 'Stuns Enemies', 'Lightning Reflexes'],
      };
    case 'ally_king':
      return {
        defaultName: 'Zombified Realm King',
        roleTag: 'Undead Sovereign Boss',
        accentColor: '#ffd166',
        environmentLabel: 'Ruined Royal Keep',
        isUndeadBoss: true,
        hasAura: true,
        auraLabel: 'Fallen Crown Aura',
        maxMana: 160,
        resistances: ['🛡 Physical 30%', '💀 Necrotic 50%'],
        spells: ['Royal Shockwave', 'Sovereign Cleave'],
        traits: ['Mounted Undead Boss', 'Armored Warhorse', 'Horde Vanguard'],
      };
    case 'ally_dragon_fire':
      return {
        defaultName: 'Undead Fire Dragon',
        roleTag: 'Undead Dragon Boss',
        accentColor: '#ff6b24',
        environmentLabel: 'Scorched Caldera Roost',
        isUndeadBoss: true,
        hasAura: true,
        auraLabel: 'Hellfire Wyrm Aura',
        maxMana: 240,
        resistances: ['🔥 Fire 70%', '💀 Necrotic 50%'],
        spells: ['Breath of Fire Cone', 'Aerial Dive-Dash', 'Inferno Wing-Blast'],
        traits: ['Flying Apex Lieutenant', 'Wide Cone Burn', 'High-Impact Charge'],
      };
    case 'ally_dragon_ice':
      return {
        defaultName: 'Undead Ice Dragon',
        roleTag: 'Undead Dragon Boss',
        accentColor: '#7ce8ff',
        environmentLabel: 'Glacial Spire Eyrie',
        isUndeadBoss: true,
        hasAura: true,
        auraLabel: 'Rimefrost Wyrm Aura',
        maxMana: 240,
        resistances: ['❄ Ice 70%', '💀 Necrotic 50%'],
        spells: ['Glacial Breath Cone', 'Aerial Dive-Dash', 'Blizzard Wing-Blast'],
        traits: ['Flying Apex Lieutenant', 'Chills & Shatters', 'Talent Ice Scaling'],
      };
    case 'ally_dragon_lightning':
      return {
        defaultName: 'Undead Storm Dragon',
        roleTag: 'Undead Dragon Boss',
        accentColor: '#b78cff',
        environmentLabel: 'Storm-Split Cloud Crag',
        isUndeadBoss: true,
        hasAura: true,
        auraLabel: 'Fulmination Wyrm Aura',
        maxMana: 240,
        resistances: ['⚡ Volt 70%', '💀 Necrotic 50%'],
        spells: ['Tempest Breath Cone', 'Aerial Dive-Dash', 'Forked Bolt Barrage'],
        traits: ['Flying Apex Lieutenant', 'Stun-Arcs Foes', 'Rapid Dive Speed'],
      };
    case 'ally_squirrel_king':
      return {
        defaultName: 'Undead Squirrel King',
        roleTag: 'Undead Canopy Boss',
        accentColor: '#ffd166',
        environmentLabel: 'Hollowed Ancient Forest',
        isUndeadBoss: true,
        hasAura: true,
        auraLabel: 'Canopy Sovereign Aura',
        maxMana: 150,
        resistances: ['🌲 Nature 45%', '💀 Necrotic 45%'],
        spells: ['Summon Squirrel Swarm', 'Cursed Acorn Volley', 'War-Bear Maul'],
        traits: ['Mounted on War-Bear', 'Spawns Allied Squirrels', 'Forest Ambush Leader'],
      };
    case 'ally_bear_king':
      return {
        defaultName: 'Zombified Bear King',
        roleTag: 'Undead Beast Boss',
        accentColor: '#78e08f',
        environmentLabel: 'Moss-Choked Wildwood',
        isUndeadBoss: true,
        hasAura: true,
        auraLabel: 'Feral Necro-Beast Aura',
        maxMana: 90,
        resistances: ['🌲 Nature 40%', '🛡 Physical 25%', '💀 Necrotic 50%'],
        spells: ['Necrotic Bear Charge', 'Crushing Paw Slam'],
        traits: ['Auto-Raised Boss', 'Heavy Knockback', 'Thick Mossy Hide'],
      };
    case 'ally_raccoon_king':
      return {
        defaultName: 'Zombified Raccoon King',
        roleTag: 'Undead Bandit Boss',
        accentColor: '#9fc2a8',
        environmentLabel: 'Shadowed Woodland Hollow',
        isUndeadBoss: true,
        hasAura: true,
        auraLabel: 'Plunderer Shadow Aura',
        maxMana: 80,
        resistances: ['🌲 Nature 35%', '💀 Necrotic 45%'],
        spells: ['Feral Claw Flurry', 'Bandit Ambush Dash'],
        traits: ['Auto-Raised Boss', 'High Attack Tempo', 'Agile Flanking'],
      };
    case 'ally_two_headed_ogre':
      return {
        defaultName: 'Zombified Twin-Head Ogre',
        roleTag: 'Undead Cavern Boss',
        accentColor: '#ff9457',
        environmentLabel: 'Torchlit Goblin Caverns',
        isUndeadBoss: true,
        hasAura: true,
        auraLabel: 'Twin-Cyclops Fury Aura',
        maxMana: 100,
        resistances: ['🛡 Physical 35%', '💀 Necrotic 50%'],
        spells: ['Twin Cyclops Slam', 'Dual Cavern Boulder Toss'],
        traits: ['Colossal Undead Boss', 'Seismic Stomp AoE', 'Heavy Armor'],
      };
    case 'ally_hill_giant_king':
      return {
        defaultName: 'Zombified Hill Giant King',
        roleTag: 'Undead Mountain Boss',
        accentColor: '#e2cba0',
        environmentLabel: 'Snow-Capped Craghold Peaks',
        isUndeadBoss: true,
        hasAura: true,
        auraLabel: 'Avalanche Titan Aura',
        maxMana: 100,
        resistances: ['🛡 Physical 40%', '❄ Ice 30%', '💀 Necrotic 50%'],
        spells: ['Wide Cone Club Sweep', 'Cragbreaker Tremor'],
        traits: ['Colossal Undead Boss', 'Massive Knockback', 'Towering Reach'],
      };
    case 'apprentice_fire':
      return {
        defaultName: 'Pyre Cultist Apprentice',
        roleTag: 'Fire Cultist',
        accentColor: '#ff7b29',
        environmentLabel: 'Cinder Sanctum',
        isUndeadBoss: false,
        hasAura: true,
        auraLabel: 'Pyromancy Circle Aura',
        maxMana: 160,
        resistances: ['🔥 Fire 45%', '✨ Arcane 25%'],
        spells: ['Horde Fireball', 'Ignite Volley'],
        traits: ['Ranged Spellcaster', 'Persistent Lieutenant', 'Splash Burn Damage'],
      };
    case 'apprentice_ice':
      return {
        defaultName: 'Frost Cultist Apprentice',
        roleTag: 'Ice Cultist',
        accentColor: '#7ce8ff',
        environmentLabel: 'Rimefrost Cloister',
        isUndeadBoss: false,
        hasAura: true,
        auraLabel: 'Cryomancy Circle Aura',
        maxMana: 160,
        resistances: ['❄ Ice 45%', '✨ Arcane 25%'],
        spells: ['Frostbolt Volley', 'Chilling Shards'],
        traits: ['Ranged Spellcaster', 'Persistent Lieutenant', 'Slows Enemy Frontline'],
      };
    case 'apprentice_lightning':
      return {
        defaultName: 'Storm Cultist Apprentice',
        roleTag: 'Storm Cultist',
        accentColor: '#b78cff',
        environmentLabel: 'Tempest Spire',
        isUndeadBoss: false,
        hasAura: true,
        auraLabel: 'Electromancy Circle Aura',
        maxMana: 160,
        resistances: ['⚡ Volt 45%', '✨ Arcane 25%'],
        spells: ['Arc Lightning Bolt', 'Static Shock'],
        traits: ['Ranged Spellcaster', 'Persistent Lieutenant', 'Chain Target Sniping'],
      };
    case 'golem_clay':
      return {
        defaultName: 'Clay Colossus',
        roleTag: 'Construct Tank',
        accentColor: '#d99b43',
        environmentLabel: 'Graveyard Clay Pits',
        isUndeadBoss: false,
        hasAura: true,
        auraLabel: 'Earthen Runic Core Aura',
        maxMana: 60,
        resistances: ['🛡 Physical 30%', '💀 Necrotic 40%'],
        spells: ['Earthen Slam', 'Taunting Tremor'],
        traits: ['Heavy Frontline Tank', 'Persistent Lieutenant', 'Infusable Core'],
      };
    case 'golem_stone':
      return {
        defaultName: 'Stone Sentinel',
        roleTag: 'Armored Construct',
        accentColor: '#73d8e8',
        environmentLabel: 'Granite Crypt Quarries',
        isUndeadBoss: false,
        hasAura: true,
        auraLabel: 'Monolith Ward Aura',
        maxMana: 60,
        resistances: ['🛡 Physical 40%', '❄ Ice 20%'],
        spells: ['Monolith Smash', 'Stone Bulwark'],
        traits: ['High Armor Wall', 'Persistent Lieutenant', 'Infusable Core'],
      };
    case 'golem_blood':
      return {
        defaultName: 'Blood Reaver Golem',
        roleTag: 'Sanguine Construct',
        accentColor: '#e63946',
        environmentLabel: 'Crimson Ossuary Altar',
        isUndeadBoss: false,
        hasAura: true,
        auraLabel: 'Sanguine Siphon Aura',
        maxMana: 80,
        resistances: ['💀 Necrotic 50%', '🔥 Fire 20%'],
        spells: ['Crimson Cleave', 'Blood Siphon'],
        traits: ['Lifesteal Bruiser', 'Persistent Lieutenant', 'Infusable Core'],
      };
    case 'skeleton_healer':
      return {
        defaultName: 'Skeleton Mender',
        roleTag: 'Horde Support',
        accentColor: '#66f0a5',
        environmentLabel: 'Hallowed Burial Grounds',
        isUndeadBoss: false,
        hasAura: true,
        auraLabel: 'Soul Mend Aura',
        maxMana: 110,
        resistances: ['💀 Necrotic 35%', '✨ Arcane 15%'],
        spells: ['Necrotic Mend', 'Bone Ward Pulse'],
        traits: ['Heals Damaged Allies', 'Backline Support', 'Horde Pyramid Rank'],
      };
    case 'skeleton_ghost':
      return {
        defaultName: 'Graveyard Spirit',
        roleTag: 'Spectral Guardian',
        accentColor: '#7be8c4',
        environmentLabel: 'Starting Graveyard',
        isUndeadBoss: false,
        hasAura: true,
        auraLabel: 'Spectral Mist Aura',
        maxMana: 90,
        resistances: ['🛡 Physical 35%', '💀 Necrotic 60%'],
        spells: ['Spectral Chill Touch', 'Grave Phase'],
        traits: ['Zero Cap / Zero Upkeep', 'Rises Every Battle', 'Floating Ethereal'],
      };
    case 'spirit_neutral':
    case 'spirit_fire':
    case 'spirit_ice':
    case 'spirit_lightning':
    case 'spirit_forest':
    case 'spirit_cave':
    case 'spirit_arcane':
    case 'spirit_mountain': {
      const sp = getSpiritSpecByKind(kind);
      return {
        defaultName: sp.name,
        roleTag: 'Sarcophagus Biome Spirit',
        accentColor: sp.cssColor,
        environmentLabel: sp.biomeLabel,
        isUndeadBoss: false,
        hasAura: true,
        auraLabel: `${sp.biomeLabel} Aura`,
        maxMana: 110,
        resistances: ['🛡 Physical 40%', '💀 Necrotic 70%'],
        spells: [sp.traitSummary],
        traits: ['Awakened from Graveyard Sarcophagus', 'Elemental Ghost', 'Zero Skeleton Cap'],
      };
    }
    case 'skeleton_brute':
      return {
        defaultName: 'Skeleton Brute',
        roleTag: 'Heavy Undead',
        accentColor: '#d9cfb8',
        environmentLabel: 'Battlefield Ossuary',
        isUndeadBoss: false,
        hasAura: false,
        maxMana: 0,
        resistances: ['🛡 Physical 20%', '💀 Necrotic 30%'],
        spells: ['Crushing Bone Cleave'],
        traits: ['Frontline Bruiser', 'Heavy Armor', 'Horde Pyramid Anchor'],
      };
    case 'skeleton_archer':
      return {
        defaultName: 'Skeleton Archer',
        roleTag: 'Ranged Undead',
        accentColor: '#b8d4a8',
        environmentLabel: 'Battlefield Ossuary',
        isUndeadBoss: false,
        hasAura: false,
        maxMana: 0,
        resistances: ['💀 Necrotic 25%'],
        spells: ['Bone Arrow Volley'],
        traits: ['Ranged Skirmisher', 'Targets Backline Casters', 'Fast Fire Rate'],
      };
    case 'ally_bat':
      return {
        defaultName: 'Crypt Horde Bat',
        roleTag: 'Flying Scout',
        accentColor: '#9d7cc7',
        environmentLabel: 'Graveyard Belfry',
        isUndeadBoss: false,
        hasAura: false,
        maxMana: 0,
        resistances: ['💀 Necrotic 20%'],
        spells: ['Sonic Swoop'],
        traits: ['Flying Unit', 'Intercepts Aerial Foes', 'Fast Swarm'],
      };
    case 'ally_spider':
      return {
        defaultName: 'Zombified Spider',
        roleTag: 'Venomous Undead',
        accentColor: '#8df078',
        environmentLabel: 'Ancient Woodland',
        isUndeadBoss: false,
        hasAura: false,
        maxMana: 0,
        resistances: ['🌲 Nature 25%', '💀 Necrotic 30%'],
        spells: ['Necrotic Fang Bite'],
        traits: ['Auto-Raised in Forest', 'Agile Flanker'],
      };
    default:
      return {
        defaultName: 'Skeleton Warrior',
        roleTag: 'Core Undead',
        accentColor: '#cfc6b4',
        environmentLabel: 'Battlefield Ossuary',
        isUndeadBoss: false,
        hasAura: false,
        maxMana: 0,
        resistances: ['💀 Necrotic 25%'],
        spells: ['Rustblade Slash'],
        traits: ['Core Swarm Vanguard', 'Raised From Corpses', 'Zero-Hesitation Charge'],
      };
  }
}

/**
 * Generates an atmospheric, name- and environment-aware backstory for every undead boss
 * and every aura-bearing character in the player's horde. Returns `null` for rank-and-file
 * units without an aura or boss pedigree.
 */
export function buildHordeCharacterBackstory(opts: {
  kind: UnitKind;
  name: string;
  environmentLabel: string;
  isUndeadBoss: boolean;
  hasAura: boolean;
  infusion?: 'fire' | 'ice' | 'lightning';
  playerName?: string;
}): string | null {
  if (!opts.isUndeadBoss && !opts.hasAura) return null;
  const n = opts.name.trim() || resolveHordeUnitProfile(opts.kind).defaultName;
  const env = opts.environmentLabel;
  const master = resolvePlayerCharacterName(opts.playerName);

  switch (opts.kind) {
    case 'necromancer':
      return `Awakened beneath the cracked burial stones of the ${env}, ${n} shattered the seal of death itself. Every sovereign crown and restless spirit across the Ten Realms now bends to ${n}'s emerald command aura.`;
    case 'ally_omniking':
      return `Once the supreme ruler atop the ${env}, ${n} commanded fire, frost, and storm in unison. Shattered in final battle and bound to ${master}'s will, ${n}'s tri-elemental crown now burns solely for the undead conquest.`;
    case 'ally_king_fire':
      return `Forged in the choking ash of the ${env}, ${n} once burned rebel towns to cinders from astride a warhorse. Raised from molten ruin, ${n}'s ember aura now turns volcanic fury against the living.`;
    case 'ally_king_ice':
      return `Long the ruthless monarch of the ${env}, ${n} entombed entire garrisons beneath glacial ice. Reanimated by ${master}, ${n} rides out in silent frost, freezing the blood of every former subject.`;
    case 'ally_king_lightning':
      return `Crowned amid endless tempests at the ${env}, ${n} struck down challengers with sky-forged thunder. Now undead, ${n}'s crackling sovereign aura arcs across the battlefield at ${master}'s command.`;
    case 'ally_king':
      return `Sworn protector of the ${env}, ${n} fell defending the castle gates when the dead swarmed the walls. Bound beneath a tarnished crown, ${n} leads the very legion that ended their mortal reign.`;
    case 'ally_dragon_fire':
      return `Hatched in the magma vents of the ${env}, ${n} terrorized sky and fortress alike before falling to ${master}. Reborn in skeletal flame, ${n}'s wings still scatter embers over every town below.`;
    case 'ally_dragon_ice':
      return `Once the apex wyrm perched high above the ${env}, ${n} froze whole mountain passes in a single breath. Harvested into undeath, ${n} now sweeps over the living wrapped in necrotic rime.`;
    case 'ally_dragon_lightning':
      return `Born where thunderheads shatter against the ${env}, ${n} hunted fleets of gryphons from the storm clouds. Now chained to ${master}'s soul-leash, ${n}'s bones hum with lethal static.`;
    case 'ally_squirrel_king':
      return `From the high boughs of the ${env}, ${n} rallied feral woodland swarms atop a massive war-bear. Now crowned in emerald necromancy, ${n} summons chittering canopy legions to overwhelm the living.`;
    case 'ally_bear_king':
      return `Apex patriarch of the ${env}, ${n} shattered shields and felled timber hunters for decades. Rising instantaneously from the mossy loam upon death, ${n} charges with unstoppable necrotic fury.`;
    case 'ally_raccoon_king':
      return `Cunning midnight marauder of the ${env}, ${n} pilfered royal caravans and outfoxed every bailiff. Even death could not cure ${n}'s greed—now their shadow aura leads raids for ${master}.`;
    case 'ally_two_headed_ogre':
      return `Twin tyrants of the ${env}, ${n} argued endlessly over goblin tribute while crushing intruders with twin boulders. In undeath both cyclops eyes blaze emerald in rare, terrifying harmony.`;
    case 'ally_hill_giant_king':
      return `Towering sovereign of the ${env}, ${n} carved war-clubs from entire alpine pines to guard the high passes. Reanimated from the frozen scree, ${n}'s sweeping blows scatter regiments like gravel.`;
    case 'apprentice_fire':
      return `Exiled from the ${env} for weaving forbidden ash-rites, ${n} swore fealty to ${master} in exchange for eternal flame. Their flickering pyromancy aura ignites enemy lines from afar.`;
    case 'apprentice_ice':
      return `A scholar of the ${env} who traded mortal warmth for timeless undeath, ${n} channels crystallizing winter runes. Their chill aura slows advancing knights before they can close the gap.`;
    case 'apprentice_lightning':
      return `Once an acolyte atop the ${env}, ${n} survived a direct bolt of sky-fire that left their robes humming with stormlight. Now ${n} bends forked arcs to shield ${master}'s vanguard.`;
    case 'golem_clay':
    case 'golem_stone':
    case 'golem_blood': {
      const infusionLine = opts.infusion
        ? ` Infused with ${opts.infusion} runes, its pulsing core radiates elemental devastation across the frontline.`
        : ` Bound by etched graveyard sigils, its runic aura draws enemy blades away from ${master}.`;
      return `Sculpted from the dark earth of the ${env}, ${n} knows neither fear nor fatigue.${infusionLine}`;
    }
    case 'skeleton_healer':
      return `Once a temple apothecary laid to rest in the ${env}, ${n} inverted sacred healing vows into emerald soul-mending. Their gentle aura knits shattered bones back together mid-battle.`;
    case 'skeleton_ghost':
      return `A nameless sentinel bound forever to the ${env}, ${n} rises without tribute whenever ${master} steps onto cursed soil. Their cold spectral aura drifts effortlessly through steel and stone.`;
    default:
      return `Bound by an eerie necrotic aura forged within the ${env}, ${n} stands tirelessly beside ${master} in the undead legion.`;
  }
}

/**
 * Builds the full named Character Screen showcase roster matching `buildFullHordeShowcaseKinds(state)`:
 * index 0 is the Necromancer hero, followed by EVERY recruited Lieutenant (preserving exact custom names,
 * live HP/damage bonuses, Golem infusions, and Squirrel King swarms) plus all core horde ranks.
 */
export function buildCharacterShowcaseRoster(
  state: CampaignState,
  runtime?: CharacterRuntimeSnapshot,
  characterName?: string
): { hero: ShowcaseRosterEntry; horde: ShowcaseRosterEntry[] } {
  const heroName = resolvePlayerCharacterName(characterName ?? state.playerName);
  const cmdMult = 1 + (state.talents?.talent_command ?? 0) * 0.18;
  const iceLieutMult = 1 + (state.talents?.talent_ice ?? 0) * 0.2;

  const heroMaxHp = Math.round(runtime?.maxHp ?? Math.max(80, UNIT_STATS.necromancer.maxHp + state.maxHpBonus));
  const heroHp = Math.round(runtime?.hp ?? heroMaxHp);
  const heroMaxMana = Math.round(runtime?.maxMana ?? Math.max(40, 100 + state.maxManaBonus));
  const heroMana = Math.round(runtime?.mana ?? heroMaxMana);
  const heroArmor = UNIT_STATS.necromancer.armor + (state.armorBonus ?? 0);

  const activeSpellNames = SPELL_ORDER.filter((id) => state.unlockedSpells.includes(id)).map((id) => {
    const tier = state.spellLevels[id] ?? 1;
    const spec = getSpellTierSpec(id, tier);
    return `${SPELL_DEFS[id].icon} ${spec.tierName} ${ROMAN_TIER[tier] ?? 'I'}`;
  });
  activeSpellNames.push('🦴 Bone Shield', '💥 Corpse Explosion');

  const heroProfile = resolveHordeUnitProfile('necromancer');
  const heroEntry: ShowcaseRosterEntry = {
    id: 'hero_necromancer',
    kind: 'necromancer',
    tooltip: {
      id: 'hero_necromancer',
      kind: 'necromancer',
      name: heroName,
      roleTag: heroProfile.roleTag,
      accentColor: heroProfile.accentColor,
      environmentLabel: heroProfile.environmentLabel,
      isUndeadBoss: false,
      hasAura: true,
      auraLabel: heroProfile.auraLabel,
      hp: heroHp,
      maxHp: heroMaxHp,
      mana: heroMana,
      maxMana: heroMaxMana,
      armor: heroArmor,
      damage: UNIT_STATS.necromancer.damage,
      resistances: [...heroProfile.resistances],
      spells: activeSpellNames,
      traits: [...heroProfile.traits],
      backstory: buildHordeCharacterBackstory({
        kind: 'necromancer',
        name: heroName,
        environmentLabel: heroProfile.environmentLabel,
        isUndeadBoss: false,
        hasAura: true,
        playerName: heroName,
      }),
    },
  };

  const horde: ShowcaseRosterEntry[] = [];
  const pushEntry = (opts: {
    id: string;
    kind: UnitKind;
    name?: string;
    hp?: number;
    maxHp?: number;
    damage?: number;
    infusion?: 'fire' | 'ice' | 'lightning';
    extraSpells?: string[];
    extraResistances?: string[];
    extraTraits?: string[];
  }): void => {
    const profile = resolveHordeUnitProfile(opts.kind);
    const stats = UNIT_STATS[opts.kind];
    const resolvedName = opts.name?.trim() || profile.defaultName;
    const maxHp = Math.max(1, Math.round(opts.maxHp ?? stats.maxHp));
    const hp = Math.max(1, Math.min(maxHp, Math.round(opts.hp ?? maxHp)));
    const damage = Math.max(1, Math.round(opts.damage ?? stats.damage));
    const resistances = [...profile.resistances, ...(opts.extraResistances ?? [])];
    const spells = [...profile.spells, ...(opts.extraSpells ?? [])];
    const traits = [...profile.traits, ...(opts.extraTraits ?? [])];

    horde.push({
      id: opts.id,
      kind: opts.kind,
      tooltip: {
        id: opts.id,
        kind: opts.kind,
        name: resolvedName,
        roleTag: profile.roleTag,
        accentColor: profile.accentColor,
        environmentLabel: profile.environmentLabel,
        isUndeadBoss: profile.isUndeadBoss,
        hasAura: profile.hasAura,
        auraLabel: profile.auraLabel,
        hp,
        maxHp,
        mana: profile.maxMana,
        maxMana: profile.maxMana,
        armor: stats.armor,
        damage,
        resistances,
        spells,
        traits,
        backstory: buildHordeCharacterBackstory({
          kind: opts.kind,
          name: resolvedName,
          environmentLabel: profile.environmentLabel,
          isUndeadBoss: profile.isUndeadBoss,
          hasAura: profile.hasAura,
          infusion: opts.infusion,
          playerName: heroName,
        }),
      },
    });
  };

  // Match exact order of buildFullHordeShowcaseKinds(state)
  (state.dragons ?? []).forEach((d, idx) => {
    const kind: UnitKind =
      d.element === 'fire'
        ? 'ally_dragon_fire'
        : d.element === 'ice'
          ? 'ally_dragon_ice'
          : 'ally_dragon_lightning';
    const base = UNIT_STATS[kind];
    const dmgBoost = cmdMult * (d.element === 'ice' ? iceLieutMult : 1);
    pushEntry({
      id: `dragon_${idx}_${d.id}`,
      kind,
      name: d.name,
      hp: d.hp,
      maxHp: Math.max(d.maxHp, base.maxHp),
      damage: Math.round((base.damage + d.damageBonus) * dmgBoost),
    });
  });

  (state.squirrelKings ?? []).forEach((sk, idx) => {
    const base = UNIT_STATS.ally_squirrel_king;
    pushEntry({
      id: `squirrel_king_${idx}_${sk.id}`,
      kind: 'ally_squirrel_king',
      name: sk.name,
      hp: sk.hp,
      maxHp: Math.max(sk.maxHp, base.maxHp),
      damage: Math.round((base.damage + sk.damageBonus) * cmdMult),
      extraTraits: [`Swarm Size: ${sk.swarmSize} Squirrels`],
    });
  });

  (state.zombieKings ?? []).forEach((zk, idx) => {
    const base = UNIT_STATS[zk.kind];
    pushEntry({
      id: `zombie_king_${idx}_${zk.id}`,
      kind: zk.kind,
      name: zk.name,
      hp: zk.hp,
      maxHp: Math.max(zk.maxHp, base.maxHp),
      damage: Math.round((base.damage + zk.damageBonus) * cmdMult),
    });
  });

  (state.golems ?? []).forEach((g, idx) => {
    const kind: UnitKind =
      g.variant === 'clay' ? 'golem_clay' : g.variant === 'stone' ? 'golem_stone' : 'golem_blood';
    const base = UNIT_STATS[kind];
    const infusion: 'fire' | 'ice' | 'lightning' | undefined =
      g.infusion === 'fire' || g.infusion === 'ice' || g.infusion === 'lightning' ? g.infusion : undefined;
    const extraRes =
      infusion === 'fire'
        ? ['🔥 Fire 40%']
        : infusion === 'ice'
          ? ['❄ Ice 40%']
          : infusion === 'lightning'
            ? ['⚡ Volt 40%']
            : [];
    const extraSpell =
      infusion === 'fire'
        ? ['Infused Flame Burst']
        : infusion === 'ice'
          ? ['Infused Frost Nova']
          : infusion === 'lightning'
            ? ['Infused Arc Pulse']
            : [];
    pushEntry({
      id: `golem_${idx}_${g.id}`,
      kind,
      name: g.name,
      hp: g.hp,
      maxHp: Math.max(g.maxHp, base.maxHp),
      damage: Math.round(base.damage * cmdMult),
      infusion,
      extraResistances: extraRes,
      extraSpells: extraSpell,
      extraTraits: infusion ? [`${infusion.toUpperCase()} Infused`] : undefined,
    });
  });

  (state.apprentices ?? []).forEach((ap, idx) => {
    const kind: UnitKind =
      ap.element === 'fire'
        ? 'apprentice_fire'
        : ap.element === 'ice'
          ? 'apprentice_ice'
          : 'apprentice_lightning';
    const base = UNIT_STATS[kind];
    const dmgBoost = cmdMult * (ap.element === 'ice' ? iceLieutMult : 1);
    pushEntry({
      id: `apprentice_${idx}_${ap.id}`,
      kind,
      name: ap.name,
      hp: ap.hp,
      maxHp: Math.max(ap.maxHp, base.maxHp),
      damage: Math.round(base.damage * dmgBoost),
    });
  });

  // Match exact order of buildFullHordeShowcaseKinds(state):
  // Fill potential skeleton cap with basic skeletons + 1 of each specialist/basic type + 2 graveyard ghosts
  const specialistSkeletons: UnitKind[] = ['skeleton_archer', 'skeleton_healer', 'skeleton_brute'];
  const potentialSkeletonCap = Math.max(4, Math.min(48, Math.round(state.skeletonCap ?? 16)));
  const basicSkeletonCount = Math.max(1, potentialSkeletonCap - specialistSkeletons.length);
  for (let i = 0; i < basicSkeletonCount; i++) {
    const base = UNIT_STATS.skeleton;
    pushEntry({
      id: `core_skel_${i}`,
      kind: 'skeleton',
      damage: Math.round(base.damage * cmdMult),
    });
  }
  for (let i = 0; i < specialistSkeletons.length; i++) {
    const k = specialistSkeletons[i];
    const base = UNIT_STATS[k];
    pushEntry({
      id: `core_spec_${i}_${k}`,
      kind: k,
      damage: Math.round(base.damage * cmdMult),
    });
  }
  const extraBasics: UnitKind[] = ['ally_bat', 'ally_spider', 'skeleton_ghost', 'skeleton_ghost'];
  for (let i = 0; i < extraBasics.length; i++) {
    const k = extraBasics[i];
    const base = UNIT_STATS[k];
    pushEntry({
      id: `core_extra_${i}_${k}`,
      kind: k,
      damage: Math.round(base.damage * cmdMult),
    });
  }

  return { hero: heroEntry, horde };
}

const hordePortraitCache = new Map<string, string>();

/**
 * Generates a cached, zero-external-asset dark-fantasy SVG portrait medallion
 * tailored to every player horde archetype (Necromancer, Undead Dragons, Zombified Bosses,
 * Golems, Cultist Apprentices, Skeleton variants, Ghosts & Crypt Bats).
 */
export function buildHordePortraitSvg(kind: UnitKind, accentColor: string): string {
  const key = `${kind}|${accentColor}`;
  const cached = hordePortraitCache.get(key);
  if (cached) return cached;

  let glyph = '';
  if (kind === 'necromancer') {
    glyph = `
      <path d="M10 49 L15 19 L28 7 L41 19 L46 49 Z" fill="#1c1824" stroke="${accentColor}" stroke-width="1.6"/>
      <path d="M19 15 L22 9 L28 13 L34 9 L37 15 Z" fill="#dfd6c3" stroke="#151218" stroke-width="1"/>
      <ellipse cx="28" cy="29" rx="9.5" ry="10.5" fill="#09080d"/>
      <circle cx="24" cy="28" r="2.5" fill="${accentColor}"/>
      <circle cx="32" cy="28" r="2.5" fill="${accentColor}"/>
      <path d="M23 36 H33" stroke="#62e688" stroke-width="1.4" opacity="0.7"/>
    `;
  } else if (kind === 'ally_dragon_fire' || kind === 'ally_dragon_ice' || kind === 'ally_dragon_lightning') {
    glyph = `
      <path d="M6 27 L17 16 L20 26 L10 39 Z" fill="${accentColor}" opacity="0.58"/>
      <path d="M50 27 L39 16 L36 26 L46 39 Z" fill="${accentColor}" opacity="0.58"/>
      <path d="M15 12 L22 21 L18 23 Z M41 12 L34 21 L38 23 Z" fill="#dfd6c3"/>
      <path d="M16 19 L28 15 L40 19 L36 39 L28 47 L20 39 Z" fill="#232924" stroke="${accentColor}" stroke-width="1.6"/>
      <polygon points="20,26 26,28 22,31" fill="#62e688"/>
      <polygon points="36,26 30,28 34,31" fill="#62e688"/>
      <path d="M22 39 L28 43 L34 39" stroke="#dfd6c3" stroke-width="1.6" fill="none"/>
    `;
  } else if (kind.startsWith('ally_king') || kind === 'ally_omniking') {
    glyph = `
      <path d="M12 21 L16 9 L23 16 L28 6 L33 16 L40 9 L44 21 Z" fill="${accentColor}" stroke="#120f14" stroke-width="1.5"/>
      <circle cx="28" cy="30" r="12" fill="#88a384" stroke="#182018" stroke-width="1.4"/>
      <rect x="21" y="38" width="14" height="8" rx="2" fill="#768f73"/>
      <rect x="20" y="26" width="5.5" height="3.6" rx="1" fill="#62e688"/>
      <rect x="30.5" y="26" width="5.5" height="3.6" rx="1" fill="#62e688"/>
      <path d="M24 41 V45 M28 41 V45 M32 41 V45" stroke="#141c15" stroke-width="1.3"/>
    `;
  } else if (kind === 'ally_two_headed_ogre') {
    glyph = `
      <circle cx="19" cy="29" r="10" fill="#5e7355" stroke="#141c13" stroke-width="1.4"/>
      <circle cx="37" cy="29" r="10" fill="#53684c" stroke="#141c13" stroke-width="1.4"/>
      <circle cx="19" cy="27" r="3.4" fill="#d8ffe4"/><circle cx="19" cy="27" r="1.7" fill="#62e688"/>
      <circle cx="37" cy="27" r="3.4" fill="#d8ffe4"/><circle cx="37" cy="27" r="1.7" fill="#62e688"/>
      <path d="M14 34 H24 M32 34 H42" stroke="#1b2218" stroke-width="2"/>
    `;
  } else if (kind === 'ally_hill_giant_king') {
    glyph = `
      <path d="M16 17 L20 10 L28 15 L36 10 L40 17 Z" fill="#e2cba0"/>
      <rect x="15" y="16" width="26" height="24" rx="6" fill="#637360" stroke="#161f16" stroke-width="1.5"/>
      <path d="M16 32 L28 47 L40 32 Z" fill="#3a4538"/>
      <rect x="20" y="23" width="5" height="3.2" fill="#62e688"/>
      <rect x="31" y="23" width="5" height="3.2" fill="#62e688"/>
      <path d="M43 12 L50 16 L44 45 L39 43 Z" fill="#593d24" stroke="#24160c" stroke-width="1.2"/>
    `;
  } else if (kind === 'ally_bear_king') {
    glyph = `
      <path d="M18 15 L22 8 L28 13 L34 8 L38 15 Z" fill="#ffd166"/>
      <circle cx="17" cy="18" r="5" fill="#3f543b"/>
      <circle cx="39" cy="18" r="5" fill="#3f543b"/>
      <circle cx="28" cy="29" r="13" fill="#465c42" stroke="#151f14" stroke-width="1.5"/>
      <ellipse cx="28" cy="34" rx="6.5" ry="4.5" fill="#799175"/>
      <circle cx="23" cy="26" r="2.4" fill="#62e688"/>
      <circle cx="33" cy="26" r="2.4" fill="#62e688"/>
    `;
  } else if (kind === 'ally_raccoon_king' || kind === 'ally_squirrel_king') {
    glyph = `
      <path d="M18 16 L22 9 L28 14 L34 9 L38 16 Z" fill="#ffd166"/>
      <circle cx="19" cy="18" r="4.5" fill="#5b6e58"/>
      <circle cx="37" cy="18" r="4.5" fill="#5b6e58"/>
      <circle cx="28" cy="29" r="12" fill="${kind === 'ally_raccoon_king' ? '#586d5f' : '#7d623c'}" stroke="#161f16" stroke-width="1.4"/>
      <circle cx="23.5" cy="27" r="2.4" fill="#62e688"/>
      <circle cx="32.5" cy="27" r="2.4" fill="#62e688"/>
      <polygon points="26,32 30,32 28,35" fill="#161d16"/>
    `;
  } else if (kind === 'golem_clay' || kind === 'golem_stone' || kind === 'golem_blood') {
    const bodyCol = kind === 'golem_clay' ? '#7a5638' : kind === 'golem_stone' ? '#5e646e' : '#731d22';
    glyph = `
      <polygon points="15,15 41,15 45,35 37,46 19,46 11,35" fill="${bodyCol}" stroke="${accentColor}" stroke-width="1.6"/>
      <rect x="19" y="23" width="6" height="4" rx="1" fill="${accentColor}"/>
      <rect x="31" y="23" width="6" height="4" rx="1" fill="${accentColor}"/>
      <polygon points="28,31 33,38 28,43 23,38" fill="${accentColor}" opacity="0.88"/>
    `;
  } else if (kind === 'apprentice_fire' || kind === 'apprentice_ice' || kind === 'apprentice_lightning') {
    glyph = `
      <path d="M11 47 L16 19 L28 9 L40 19 L45 47 Z" fill="#231c2c" stroke="${accentColor}" stroke-width="1.6"/>
      <ellipse cx="28" cy="29" rx="9" ry="10" fill="#0d0a12"/>
      <circle cx="24" cy="28" r="2.3" fill="${accentColor}"/>
      <circle cx="32" cy="28" r="2.3" fill="${accentColor}"/>
      <circle cx="28" cy="16" r="2.6" fill="${accentColor}"/>
    `;
  } else if (kind === 'ally_bat') {
    glyph = `
      <path d="M5 24 L19 15 L23 28 L10 34 Z" fill="${accentColor}" opacity="0.78"/>
      <path d="M51 24 L37 15 L33 28 L46 34 Z" fill="${accentColor}" opacity="0.78"/>
      <circle cx="28" cy="27" r="9.5" fill="#272030" stroke="${accentColor}" stroke-width="1.4"/>
      <circle cx="24" cy="26" r="2.2" fill="#62e688"/>
      <circle cx="32" cy="26" r="2.2" fill="#62e688"/>
    `;
  } else if (kind === 'skeleton_ghost') {
    glyph = `
      <path d="M14 46 L16 22 Q28 8 40 22 L42 46 L35 41 L28 46 L21 41 Z" fill="rgba(123,232,196,0.34)" stroke="#7be8c4" stroke-width="1.6"/>
      <circle cx="23" cy="26" r="2.6" fill="#d8fff0"/>
      <circle cx="33" cy="26" r="2.6" fill="#d8fff0"/>
    `;
  } else {
    // Skeleton Warrior, Archer, Healer, Brute
    const helm =
      kind === 'skeleton_brute'
        ? `<path d="M14 20 L10 10 L18 15 M42 20 L46 10 L38 15" stroke="#dfd6c3" stroke-width="2.4" fill="none"/>`
        : kind === 'skeleton_healer'
          ? `<ellipse cx="28" cy="11" rx="11" ry="3.2" fill="none" stroke="#66f0a5" stroke-width="1.8"/>`
          : kind === 'skeleton_archer'
            ? `<path d="M15 21 Q28 9 41 21 Z" fill="#2d4732" stroke="#78e08f" stroke-width="1.2"/>`
            : '';
    glyph = `
      ${helm}
      <circle cx="28" cy="26" r="12" fill="#dfd6c3" stroke="${accentColor}" stroke-width="1.5"/>
      <rect x="21" y="35" width="14" height="8" rx="2" fill="#c9bfa9"/>
      <circle cx="23" cy="26" r="2.8" fill="#141816"/><circle cx="23" cy="26" r="1.4" fill="#62e688"/>
      <circle cx="33" cy="26" r="2.8" fill="#141816"/><circle cx="33" cy="26" r="1.4" fill="#62e688"/>
      <path d="M24 38 V42 M28 38 V42 M32 38 V42" stroke="#181c18" stroke-width="1.3"/>
    `;
  }

  const svg = `<svg viewBox="0 0 56 56" width="56" height="56" aria-hidden="true">
    <defs>
      <radialGradient id="hpg-${kind}" cx="50%" cy="35%" r="68%">
        <stop offset="0%" stop-color="#222a28"/>
        <stop offset="100%" stop-color="#0b0d10"/>
      </radialGradient>
    </defs>
    <rect x="1.5" y="1.5" width="53" height="53" rx="7" fill="url(#hpg-${kind})" stroke="${accentColor}" stroke-width="2"/>
    ${glyph}
  </svg>`;

  hordePortraitCache.set(key, svg);
  return svg;
}

function escapeTooltipHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Renders the Character Menu Horde Hover Tooltip inner HTML — styled to mirror the
 * in-game enemy hover preview card while adding Spells, Aura badge, and Name+Environment Backstory.
 */
export function renderHordeTooltipHtml(data: HordeHoverTooltipData): string {
  const hpPct = Math.max(0, Math.min(100, (data.hp / Math.max(1, data.maxHp)) * 100));
  const manaPct = data.maxMana > 0 ? Math.max(0, Math.min(100, (data.mana / data.maxMana) * 100)) : 0;
  const resText = data.resistances.length > 0 ? data.resistances.join(' · ') : 'None';
  const spellChips = data.spells
    .map((s) => `<span class="enemy-preview-trait spell">${escapeTooltipHtml(s)}</span>`)
    .join('');
  const traitChips = data.traits
    .map((t) => `<span class="enemy-preview-trait">${escapeTooltipHtml(t)}</span>`)
    .join('');
  const auraBadge = data.auraLabel
    ? `<div class="horde-tooltip-aura">✦ ${escapeTooltipHtml(data.auraLabel)} · ${escapeTooltipHtml(data.environmentLabel)}</div>`
    : `<div class="horde-tooltip-env">${escapeTooltipHtml(data.environmentLabel)}</div>`;
  const backstoryHtml = data.backstory
    ? `<div class="horde-tooltip-backstory">
         <div class="horde-tooltip-backstory-label">${data.isUndeadBoss ? '☠ Undead Boss Chronicle' : '✦ Aura Lore'}</div>
         <p class="horde-tooltip-backstory-text">${escapeTooltipHtml(data.backstory)}</p>
       </div>`
    : '';

  return `
    <div class="enemy-preview-head">
      <div class="enemy-preview-portrait">${buildHordePortraitSvg(data.kind, data.accentColor)}</div>
      <div class="enemy-preview-ident">
        <div class="enemy-preview-role" style="color:${data.accentColor}">${escapeTooltipHtml(data.roleTag)}</div>
        <div class="enemy-preview-name">${escapeTooltipHtml(data.name)}</div>
        ${auraBadge}
      </div>
    </div>
    <div class="enemy-preview-bars">
      <div class="enemy-preview-bar-row">
        <span class="enemy-preview-bar-lbl">HP</span>
        <div class="enemy-preview-track"><div class="enemy-preview-fill hp" style="width:${hpPct.toFixed(1)}%"></div></div>
        <span class="enemy-preview-bar-val">${data.hp}/${data.maxHp}</span>
      </div>
      <div class="enemy-preview-bar-row">
        <span class="enemy-preview-bar-lbl">MP</span>
        <div class="enemy-preview-track"><div class="enemy-preview-fill mp" style="width:${manaPct.toFixed(1)}%"></div></div>
        <span class="enemy-preview-bar-val">${data.maxMana > 0 ? `${data.mana}/${data.maxMana}` : '—'}</span>
      </div>
    </div>
    <div class="enemy-preview-defenses">
      <span class="enemy-preview-def-item">🛡 Armor <strong>${data.armor}</strong></span>
      <span class="enemy-preview-def-item">⚔ DMG <strong>${data.damage}</strong></span>
      <span class="enemy-preview-def-item">Resist <strong>${escapeTooltipHtml(resText)}</strong></span>
    </div>
    <div class="horde-tooltip-section">
      <div class="horde-tooltip-section-label">Spells &amp; Abilities</div>
      <div class="enemy-preview-traits">${spellChips}</div>
    </div>
    <div class="horde-tooltip-section">
      <div class="horde-tooltip-section-label">Special Traits</div>
      <div class="enemy-preview-traits">${traitChips}</div>
    </div>
    ${backstoryHtml}
  `;
}
