import { resolvePlayerCharacterName } from '../core/progression';
import type { Difficulty, DragonElement, NodeType, SpecialEventId, SpellId, TownTheme } from '../types';

export interface SpecialEventMeta {
  id: SpecialEventId;
  label: string;
  shortBadge: string;
  icon: string;
  accentColor: string;
  description: string;
  rewardHint: string;
  eligibleThemes: TownTheme[];
}

export const SPECIAL_EVENT_META: Record<SpecialEventId, SpecialEventMeta> = {
  dragon_intrusion: {
    id: 'dragon_intrusion',
    label: 'Dragon Egg Intrusion',
    shortBadge: '🥚 Dragon Event',
    icon: '🥚',
    accentColor: '#ffb347',
    description:
      'A rogue elemental Dragon interrupts the siege in a 3-way brawl against both your horde and the town! Victory offers a rare Dragon Egg reward.',
    rewardHint: 'Dragon Egg · Hatch Wyrm or Hoard',
    eligibleThemes: ['mountain', 'fire', 'ice', 'lightning', 'neutral'],
  },
  arcane_uprising: {
    id: 'arcane_uprising',
    label: 'Arcane Uprising',
    shortBadge: '👁 Uprising Event',
    icon: '👁',
    accentColor: '#df78ff',
    description:
      'A rare Archmage Boss commands this temple and casts "Uprising", corrupting your skeletons and lieutenants (Golems & Cultists — Dragons are immune) against you for 11s!',
    rewardHint: 'Archmage Grimoire · +Spell Power',
    eligibleThemes: ['temple'],
  },
  forest_squirrels: {
    id: 'forest_squirrels',
    label: 'Canopy Squirrel Ambush',
    shortBadge: '🐿 Squirrel Event',
    icon: '🐿',
    accentColor: '#8df078',
    description:
      'Huge waves of frenzied woodland squirrels rain from the canopy trees, led by a colossal Squirrel King who endlessly summons massive squirrel swarms as long as he lives!',
    rewardHint: 'Recruit Squirrel King & Horde · Hoard',
    eligibleThemes: ['forest'],
  },
  rival_necromancer: {
    id: 'rival_necromancer',
    label: 'Rival Necromancer',
    shortBadge: '💀 Rival Necro',
    icon: '💀',
    accentColor: '#ff4d6d',
    description:
      'A powerful rival Necromancer contests your dominion with a massive crimson undead horde (warriors, archers, mages & brutes) and casts devastating Tier II dark spells!',
    rewardHint: 'Rival Grimoire · Spell Tier & Horde',
    eligibleThemes: ['neutral', 'mountain', 'forest', 'temple', 'fire', 'ice', 'lightning'],
  },
  two_headed_ogre: {
    id: 'two_headed_ogre',
    label: 'Two-Headed Cyclops Ogre',
    shortBadge: '👹 Twin-Head Ogre',
    icon: '👹',
    accentColor: '#ff9457',
    description:
      'A monstrous Two-Headed, One-Eyed Ogre boss rules this Goblin Camp! Defeat the twin cyclops brutes to choose whether to bind them into your undead horde.',
    rewardHint: 'Recruit Two-Headed Ogre · Cave Hoard',
    eligibleThemes: ['cave'],
  },
  hill_giant_king: {
    id: 'hill_giant_king',
    label: 'Hill Giant King',
    shortBadge: '🏔 Giant King',
    icon: '🏔',
    accentColor: '#e2cba0',
    description:
      'A colossal Hill Giant King descends from the crags, swinging a massive war-club across a huge frontal cone! Slay him to choose whether to raise him into your horde.',
    rewardHint: 'Recruit Hill Giant King · Crag Spoils',
    eligibleThemes: ['mountain'],
  },
};

export const SPECIAL_EVENT_TABLET_STYLE = {
  isStoneTablet: true,
  engravedStyle: 'etched-stone',
  minSpeakerFontPx: 26,
  minQuoteFontPx: 20,
} as const;

export const TWO_HEADED_OGRE_BOSS_NAMES = [
  'Grog & Magog, Twin-Eye Tyrants',
  'Krull-Brug, Cyclops Twins',
  'Basha & Smash, Cavern Terrors',
  'Morg-Gorg, Two-Headed Crusher',
];

export const HILL_GIANT_KING_BOSS_NAMES = [
  'King Kragmoor the Mountain-Breaker',
  'High Chief Bouldercrown',
  'Sovereign Grond, Hill Giant King',
  'King Cragjaw the Club-Lord',
];

export const ARCHMAGE_BOSS_NAMES = [
  'Archmage Malvezar the Usurper',
  'Grand Thaumaturge Vexia',
  'Hex-Lord Orin of the Shattered Sigil',
  'High Arcanist Morvath',
];

export const RIVAL_NECRO_BOSS_NAMES = [
  'Vexor the Bone Usurper',
  'Lady Morwenna, Pale Rival',
  'Necrolord Kaelen Ash-Binder',
  'Malakor the Soul-Thief',
];

export const SQUIRREL_KING_BOSS_NAMES = [
  'Acorn-Lord Skitterfang',
  'King Nutcracker the Frenzied',
  'Canopy Monarch Gnawtooth',
  'Sovereign Chitterclaw',
];

export const ROYAL_RETINUE_BOSS_NAMES = [
  'Sir Aurelian, Grand Royal Collector',
  'Lord Valerius of the Crown Vault',
  'High Justiciar Cassian',
  'Commander Aldric the Gilded',
];

/**
 * Dynamic 100% Royal Gold Special Event:
 * Instead of ending the run, reaching 100% Royal Gold warns the player and dispatches a difficult
 * but winnable Royal Retinue (1 Knight Boss + 2 Royal Guard Escorts) after a 10-second countdown.
 * Defeating the Retinue awards 500G and relieves the Royal Gold Pool so it feels like a tense,
 * lucrative setback rather than a game-ender.
 */
export const ROYAL_RETINUE_TUNING = {
  warningCountdownSec: 10.0,
  finalWarningAtSec: 3.0,
  escortCount: 2,
  rewardGold: 500,
  poolSpendOnSpawn: 55,
  poolReliefOnDefeat: 15,
  bossHpMult: 1.25,
  bossDamageMult: 1.12,
  bossScale: 1.78,
  escortHpMult: 1.45,
  escortDamageMult: 1.12,
  escortScale: 1.24,
} as const;

export type SpecialEventCutsceneId = SpecialEventId | 'royal_retinue';

/**
 * Pure deterministic countdown state machine for the 100% Royal Gold Retinue trigger:
 * - Starts a 10s warning countdown the moment Royal Gold hits 100% (when no Retinue is active).
 * - Emits a final warning crossing 3s remaining.
 * - Triggers the Royal Retinue spawn when the countdown reaches 0.
 */
export function stepRoyalRetinueTrigger(
  royalGold: number,
  countdownSec: number,
  retinueActive: boolean,
  dt: number
): {
  countdownSec: number;
  shouldWarn: boolean;
  shouldWarnFinal: boolean;
  shouldSpawn: boolean;
} {
  if (retinueActive) {
    return { countdownSec: 0, shouldWarn: false, shouldWarnFinal: false, shouldSpawn: false };
  }
  if (countdownSec <= 0) {
    if (royalGold >= 100) {
      return {
        countdownSec: ROYAL_RETINUE_TUNING.warningCountdownSec,
        shouldWarn: true,
        shouldWarnFinal: false,
        shouldSpawn: false,
      };
    }
    return { countdownSec: 0, shouldWarn: false, shouldWarnFinal: false, shouldSpawn: false };
  }
  const next = Math.max(0, countdownSec - Math.max(0, dt));
  const shouldWarnFinal =
    countdownSec > ROYAL_RETINUE_TUNING.finalWarningAtSec &&
    next <= ROYAL_RETINUE_TUNING.finalWarningAtSec &&
    next > 0;
  return {
    countdownSec: next,
    shouldWarn: false,
    shouldWarnFinal,
    shouldSpawn: next <= 0,
  };
}

/**
 * Tuning constants for the intensified Canopy Squirrel Ambush & colossal Squirrel King horde:
 * much larger squirrel swarms, faster ambush cadence, higher active cap, and recruitable allied swarms.
 */
export const SQUIRREL_EVENT_TUNING = {
  ambushMaxWaves: 6,
  ambushIntervalSec: 7.2,
  bossLivingSquirrelCap: 46,
  bossSummonCooldownSec: 6.0,
  bossInitialGuardMult: 1.5,
  allyInitialSwarmSize: 8,
  allySummonBatch: 6,
  allySummonCooldownSec: 8.5,
  allyMaxLivingBonus: 6,
} as const;

/**
 * Computes squirrel counts for the intensified Canopy Squirrel Ambush waves
 * and for the colossal Squirrel King's continuous canopy summons while alive.
 */
export function computeSquirrelEventWaveCount(
  realmLevel: number,
  difficulty: Difficulty = 'standard',
  isKingSummon = false
): number {
  const diffBonus = difficulty === 'hard' ? 2 : difficulty === 'easy' ? -1 : 0;
  const realmBonus = Math.min(5, Math.floor(Math.max(1, realmLevel) / 2));
  if (isKingSummon) {
    return Math.max(9, 12 + realmBonus + diffBonus * 2);
  }
  return Math.max(14, 18 + realmBonus * 2 + diffBonus * 2);
}

/**
 * Tuning constants for empowered Rival Necromancers (both Event Bosses & Wave Acolytes):
 * Larger crimson undead legions and consistent Tier II spells!
 */
export const RIVAL_NECRO_TUNING = {
  bossInitialHorde: 15,
  bossMaxMinions: 18,
  bossSummonBatch: 5,
  bossSummonCooldownSec: 7.2,
  bossSpellCooldownSec: 3.5,
  bossSpellPowerScale: 0.68,
  acolyteInitialHorde: 8,
  acolyteMaxMinions: 10,
  acolyteSummonBatch: 3,
  acolyteSummonCooldownSec: 9.0,
  acolyteSpellCooldownSec: 4.2,
  acolyteSpellPowerScale: 0.54,
  acolyteHpRatio: 0.78,
  defaultSpellTier: 2 as const,
} as const;

export const RIVAL_NECRO_ALLOWED_SPELLS: readonly SpellId[] = [
  'magic_missile',
  'firestorm',
  'frost_nova',
  'chain_lightning',
];

/**
 * Deterministically picks a spell and Tier (full Tier II when maxTier >= 2, strictly <= 2)
 * for a Rival Necromancer boss or elite enemy.
 */
export function pickRivalNecroSpell(
  cycleIdx: number,
  maxTier: 1 | 2 = 2
): { spellId: SpellId; tier: 1 | 2 } {
  const spellId = RIVAL_NECRO_ALLOWED_SPELLS[Math.abs(cycleIdx) % RIVAL_NECRO_ALLOWED_SPELLS.length];
  const tier: 1 | 2 = maxTier >= 2 ? 2 : 1;
  return { spellId, tier };
}

export interface SpecialEventCutsceneInfo {
  speaker: string;
  role: string;
  quote: string;
  accentColor: string;
  spotlightHex: number;
  durationSec: number;
  zoomFrustum: number;
}

/**
 * Returns cinematic cutscene metadata (dialogue, spotlight color, zoom, duration)
 * for every Special Event encounter so each triggers a dramatic camera zoom & highlight
 * with generous reading time (skippable after 0.55s).
 */
export function getSpecialEventCutscene(
  event: SpecialEventCutsceneId,
  opts?: {
    dragonElement?: DragonElement;
    bossName?: string;
    turnedCount?: number;
    turnedLieutenants?: number;
    playerName?: string;
  }
): SpecialEventCutsceneInfo {
  const hero = resolvePlayerCharacterName(opts?.playerName);

  if (event === 'royal_retinue') {
    return {
      speaker: opts?.bossName ?? ROYAL_RETINUE_BOSS_NAMES[0],
      role: '👑 Special Event · 100% Royal Gold Retinue',
      quote: `"The Crown's vaults overflow at 100% Royal Gold! By sovereign warrant, my Royal Retinue marches to collect ${hero}'s head — break our gilded shields if you dare claim our 500G war-chest!"`,
      accentColor: '#ffd166',
      spotlightHex: 0xffc83d,
      durationSec: 5.8,
      zoomFrustum: 13.8,
    };
  }

  if (event === 'dragon_intrusion') {
    const el = opts?.dragonElement ?? 'fire';
    const elLabel = el === 'ice' ? 'Frost' : el === 'lightning' ? 'Storm' : 'Fire';
    const accentColor = el === 'ice' ? '#7ce8ff' : el === 'lightning' ? '#cfa6ff' : '#ff8a47';
    const spotlightHex = el === 'ice' ? 0x6ec9f0 : el === 'lightning' ? 0xc094ff : 0xff6b24;
    return {
      speaker: opts?.bossName ?? `Rogue ${elLabel} Wyrm`,
      role: `🥚 Special Event · 3-Way Dragon Intrusion`,
      quote: `"The sky splits as a wild ${elLabel} Wyrm swoops down to guard its egg — neither ${hero}'s dead nor the town shall be spared!"`,
      accentColor,
      spotlightHex,
      durationSec: 5.6,
      zoomFrustum: 14.5,
    };
  }

  if (event === 'arcane_uprising') {
    const turnedSkels = opts?.turnedCount ?? 0;
    const turnedLts = opts?.turnedLieutenants ?? 0;
    const ltLabel = turnedLts === 1 ? 'lieutenant' : 'lieutenants';
    let turnedClause = '';
    if (turnedSkels > 0 && turnedLts > 0) {
      turnedClause = ` (${turnedSkels} skeletons & ${turnedLts} ${ltLabel} succumb to the curse!)`;
    } else if (turnedSkels > 0) {
      turnedClause = ` (${turnedSkels} skeletons succumb to the curse!)`;
    } else if (turnedLts > 0) {
      turnedClause = ` (${turnedLts} ${ltLabel} succumb to the curse!)`;
    }
    return {
      speaker: opts?.bossName ?? 'Rare Temple Archmage',
      role: '👁 Special Event · Arcane Uprising',
      quote: `"Kneel before forbidden arcana, ${hero}! By shattered sigil, your own horde turns upon its master — UPRISING!${turnedClause}"`,
      accentColor: '#df78ff',
      spotlightHex: 0xff2e68,
      durationSec: 5.6,
      zoomFrustum: 14.0,
    };
  }

  if (event === 'rival_necromancer') {
    return {
      speaker: opts?.bossName ?? 'Vexor the Bone Usurper',
      role: '💀 Special Event · Rival Necromancer',
      quote: `"You dare claim these graves as yours, ${hero}?! My legion rises in crimson fire — let our hordes decide the true Sovereign of the Dead!"`,
      accentColor: '#ff4d6d',
      spotlightHex: 0xff3864,
      durationSec: 5.8,
      zoomFrustum: 13.8,
    };
  }

  if (event === 'two_headed_ogre') {
    return {
      speaker: opts?.bossName ?? TWO_HEADED_OGRE_BOSS_NAMES[0],
      role: '👹 Special Event · Two-Headed Cyclops Ogre',
      quote: `"LEFT HEAD SEES BONES! — RIGHT HEAD SMASHES BONES! Both of our single eyes lock upon you, ${hero} — our goblin camp eats tonight!"`,
      accentColor: '#ff9457',
      spotlightHex: 0xff7c38,
      durationSec: 5.8,
      zoomFrustum: 14.2,
    };
  }

  if (event === 'hill_giant_king') {
    return {
      speaker: opts?.bossName ?? HILL_GIANT_KING_BOSS_NAMES[0],
      role: '🏔 Special Event · Hill Giant King',
      quote: `"${hero} MARCHES ON MY MOUNTAIN?! One sweep of my greatclub flattens your whole army into gravel — tremble before the Hill Giant King!"`,
      accentColor: '#e2cba0',
      spotlightHex: 0xd8be8c,
      durationSec: 5.8,
      zoomFrustum: 14.6,
    };
  }

  return {
    speaker: 'The Canopy Swarm',
    role: '🐿 Special Event · Woodland Squirrel Ambush',
    quote: `"Hundreds of glowing amber eyes gleam from the towering boughs as feral woodland squirrels rain down upon ${hero}!"`,
    accentColor: '#8df078',
    spotlightHex: 0xffb824,
    durationSec: 5.4,
    zoomFrustum: 14.5,
  };
}

/**
 * Tuning constants for Dragon encounter rarity:
 * Dragon Lairs & Rogue Dragon Intrusions should feel rare, memorable, and never appear on Realm 1.
 */
export const DRAGON_ENCOUNTER_RARITY = {
  minRealmLevel: 2,
  intrusionHashThreshold: 10, // 10% roll on eligible mountain/elemental towns (down from 36%)
} as const;

/**
 * Determines whether a given Realm should include a single rare Dragon Lair node on its Region Map:
 * - Never appears on Realm 1 (gives players time to establish their build first).
 * - Appears at most once on ~30–40% of Realms (Easy: 3, 6, 9; Normal: 2, 5, 8; Hard: 2, 5, 7, 9).
 */
export function shouldRealmHaveDragonLair(realmLevel: number, totalTiers: 3 | 5 | 7): boolean {
  if (realmLevel < DRAGON_ENCOUNTER_RARITY.minRealmLevel) return false;
  if (totalTiers === 3) return realmLevel === 3 || realmLevel === 6 || realmLevel === 9;
  if (totalTiers === 7) {
    return realmLevel === 2 || realmLevel === 5 || realmLevel === 7 || realmLevel === 9;
  }
  return realmLevel === 2 || realmLevel === 5 || realmLevel === 8;
}

/**
 * Pure deterministic helper to decide whether a town node triggers a themed Special Event.
 * - Never triggers on Castle nodes or dedicated Dragon Lairs (which already have Dragon Bosses).
 * - Guarantees players see clear, themed special encounters across regions without overwhelming every tile.
 */
export function pickSpecialEventForNode(params: {
  tier: number;
  lastTierIdx: number;
  lane: number;
  nodeType: NodeType;
  townTheme: TownTheme;
  realmLevel: number;
  seed: number;
}): { event?: SpecialEventId; dragonElement?: DragonElement } {
  const { tier, lastTierIdx, lane, nodeType, townTheme, realmLevel, seed } = params;

  // Never override Castles or dedicated Dragon Lairs
  if (nodeType === 'castle' || nodeType === 'dragon_lair' || tier === lastTierIdx) {
    return {};
  }

  // Tier 0 neutral onboarding village on Realm 1 stays clean so new players learn fundamentals first
  if (tier === 0 && realmLevel === 1 && townTheme === 'neutral') {
    return {};
  }

  const hash = Math.abs(seed * 31 + tier * 17 + lane * 13 + realmLevel * 7) % 100;

  if (townTheme === 'temple') {
    if (hash < 42) {
      return { event: 'arcane_uprising' };
    }
    if (hash < 62) {
      return { event: 'rival_necromancer' };
    }
    return {};
  }

  if (townTheme === 'forest') {
    if (hash < 42) {
      return { event: 'forest_squirrels' };
    }
    if (hash < 62) {
      return { event: 'rival_necromancer' };
    }
    return {};
  }

  if (townTheme === 'cave') {
    if (hash < 52) {
      return { event: 'two_headed_ogre' };
    }
    return {};
  }

  if (townTheme === 'mountain') {
    // Dragon Intrusions stay rare (10%, Realm 2+); Hill Giant King is the signature Mountain Special Event!
    if (
      realmLevel >= DRAGON_ENCOUNTER_RARITY.minRealmLevel &&
      hash < DRAGON_ENCOUNTER_RARITY.intrusionHashThreshold
    ) {
      const elements: DragonElement[] = ['fire', 'ice', 'lightning'];
      return {
        event: 'dragon_intrusion',
        dragonElement: elements[(seed + tier + realmLevel) % elements.length],
      };
    }
    if (hash < 54) {
      return { event: 'hill_giant_king' };
    }
    if (hash < 70) {
      return { event: 'rival_necromancer' };
    }
    return {};
  }

  if (
    townTheme === 'fire' ||
    townTheme === 'ice' ||
    townTheme === 'lightning'
  ) {
    // Dragon Intrusions are rare (10% roll, never on Realm 1) so every Dragon sighting feels special!
    if (
      realmLevel >= DRAGON_ENCOUNTER_RARITY.minRealmLevel &&
      hash < DRAGON_ENCOUNTER_RARITY.intrusionHashThreshold
    ) {
      const elements: DragonElement[] = ['fire', 'ice', 'lightning'];
      const dragonElement: DragonElement =
        townTheme === 'fire' || townTheme === 'ice' || townTheme === 'lightning'
          ? townTheme
          : elements[(seed + tier + realmLevel) % elements.length];
      return { event: 'dragon_intrusion', dragonElement };
    }
    if (hash < 40) {
      return { event: 'rival_necromancer' };
    }
    return {};
  }

  if (townTheme === 'neutral' && hash < 35) {
    return { event: 'rival_necromancer' };
  }

  return {};
}

/**
 * Tuning constants for the Rare Temple Archmage's "Uprising" corruption curse.
 * Lasts significantly longer (11s) and corrupts both skeletons and non-dragon Lieutenants
 * (Bone Golems & Cultist Apprentices), while Undead Dragons remain immune.
 */
export const ARCANE_UPRISING_TUNING = {
  durationSec: 11.0,
  skeletonRatio: 0.45,
  lieutenantRatio: 0.5,
  castCooldownSec: 9.0,
} as const;

export function isUprisingEligibleSkeleton(kind: string): boolean {
  return (
    kind === 'skeleton' ||
    kind === 'skeleton_archer' ||
    kind === 'skeleton_healer' ||
    kind === 'skeleton_brute' ||
    kind === 'skeleton_mage'
  );
}

/**
 * Non-dragon Lieutenants susceptible to Arcane Uprising (Bone Golems & Cultist Apprentices).
 * Undead Dragons (`ally_dragon_*`) are explicitly immune to mind-control curses.
 */
export function isUprisingEligibleLieutenant(kind: string): boolean {
  return (
    kind === 'golem_clay' ||
    kind === 'golem_stone' ||
    kind === 'golem_blood' ||
    kind === 'apprentice_fire' ||
    kind === 'apprentice_ice' ||
    kind === 'apprentice_lightning'
  );
}

/**
 * Pure helper to determine which player forces get temporarily corrupted by "Uprising".
 * - Turns up to `maxRatio` (default 45%, at least 2 if available) of living skeletons.
 * - Turns up to `lieutenantRatio` (default 50%, at least 1 if available) of living non-dragon
 *   lieutenants (Bone Golems & Cultist Apprentices).
 * - NEVER turns the Necromancer or Undead Dragon Lieutenants (`ally_dragon_*`).
 */
export function selectUprisingTargets<T extends { id: number; kind: string; faction: string; dead: boolean }>(
  units: T[],
  maxRatio: number = ARCANE_UPRISING_TUNING.skeletonRatio,
  lieutenantRatio: number = ARCANE_UPRISING_TUNING.lieutenantRatio
): number[] {
  const eligibleSkeletons: T[] = [];
  const eligibleLieutenants: T[] = [];

  for (const u of units) {
    if (u.dead || u.faction !== 'player') continue;
    if (isUprisingEligibleSkeleton(u.kind)) {
      eligibleSkeletons.push(u);
    } else if (isUprisingEligibleLieutenant(u.kind)) {
      eligibleLieutenants.push(u);
    }
  }

  const picked: number[] = [];
  if (eligibleSkeletons.length > 0) {
    const skelCount = Math.min(
      eligibleSkeletons.length,
      Math.max(2, Math.ceil(eligibleSkeletons.length * maxRatio))
    );
    for (let i = 0; i < skelCount; i++) {
      picked.push(eligibleSkeletons[i].id);
    }
  }

  if (eligibleLieutenants.length > 0) {
    const ltCount = Math.min(
      eligibleLieutenants.length,
      Math.max(1, Math.ceil(eligibleLieutenants.length * lieutenantRatio))
    );
    for (let i = 0; i < ltCount; i++) {
      picked.push(eligibleLieutenants[i].id);
    }
  }

  return picked;
}
