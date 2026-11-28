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
      'A rare Archmage Boss commands this temple and casts "Uprising", temporarily turning your own skeletons against you!',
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
      'Massive waves of frenzied woodland squirrels rain from the canopy trees, led by the Squirrel King who endlessly summons fresh squirrels as long as he lives!',
    rewardHint: 'Squirrel King Spoils · +Horde & Speed',
    eligibleThemes: ['forest'],
  },
  rival_necromancer: {
    id: 'rival_necromancer',
    label: 'Rival Necromancer',
    shortBadge: '💀 Rival Necro',
    icon: '💀',
    accentColor: '#ff4d6d',
    description:
      'A rival Necromancer contests your dominion with their own undead horde (charging warriors, strafing archers & fireball mages) and casts Tier I–II dark spells!',
    rewardHint: 'Rival Grimoire · Spell Tier & Horde',
    eligibleThemes: ['neutral', 'mountain', 'forest', 'temple', 'fire', 'ice', 'lightning'],
  },
};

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

/**
 * Computes squirrel counts for the intensified Canopy Squirrel Ambush waves
 * and for the Squirrel King's continuous canopy summons while alive.
 */
export function computeSquirrelEventWaveCount(
  realmLevel: number,
  difficulty: Difficulty = 'standard',
  isKingSummon = false
): number {
  const diffBonus = difficulty === 'hard' ? 2 : difficulty === 'easy' ? -1 : 0;
  const realmBonus = Math.min(4, Math.floor(Math.max(1, realmLevel) / 2));
  if (isKingSummon) {
    return Math.max(3, 5 + Math.floor(realmBonus / 2) + diffBonus);
  }
  return Math.max(7, 9 + realmBonus + diffBonus);
}

export const RIVAL_NECRO_ALLOWED_SPELLS: readonly SpellId[] = [
  'magic_missile',
  'firestorm',
  'frost_nova',
  'chain_lightning',
];

/**
 * Deterministically picks a spell and Tier (strictly capped at Tier 2 or below)
 * for a Rival Necromancer boss or elite enemy.
 */
export function pickRivalNecroSpell(
  cycleIdx: number,
  maxTier: 1 | 2 = 2
): { spellId: SpellId; tier: 1 | 2 } {
  const spellId = RIVAL_NECRO_ALLOWED_SPELLS[Math.abs(cycleIdx) % RIVAL_NECRO_ALLOWED_SPELLS.length];
  const rawTier = maxTier <= 1 ? 1 : cycleIdx % 3 === 0 ? 1 : 2;
  const tier: 1 | 2 = rawTier === 2 ? 2 : 1;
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
  event: SpecialEventId,
  opts?: { dragonElement?: DragonElement; bossName?: string; turnedCount?: number }
): SpecialEventCutsceneInfo {
  if (event === 'dragon_intrusion') {
    const el = opts?.dragonElement ?? 'fire';
    const elLabel = el === 'ice' ? 'Frost' : el === 'lightning' ? 'Storm' : 'Fire';
    const accentColor = el === 'ice' ? '#7ce8ff' : el === 'lightning' ? '#cfa6ff' : '#ff8a47';
    const spotlightHex = el === 'ice' ? 0x6ec9f0 : el === 'lightning' ? 0xc094ff : 0xff6b24;
    return {
      speaker: opts?.bossName ?? `Rogue ${elLabel} Wyrm`,
      role: `🥚 Special Event · 3-Way Dragon Intrusion`,
      quote: `"The sky splits as a wild ${elLabel} Wyrm swoops down to guard its egg — neither your dead nor the town shall be spared!"`,
      accentColor,
      spotlightHex,
      durationSec: 5.6,
      zoomFrustum: 14.5,
    };
  }

  if (event === 'arcane_uprising') {
    const turned = opts?.turnedCount ?? 0;
    const turnedClause =
      turned > 0
        ? ` (${turned} skeletons succumb to the curse!)`
        : '';
    return {
      speaker: opts?.bossName ?? 'Rare Temple Archmage',
      role: '👁 Special Event · Arcane Uprising',
      quote: `"Kneel before forbidden arcana! By shattered sigil, your own horde turns upon its master — UPRISING!${turnedClause}"`,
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
      quote: `"You dare claim these graves as yours?! My legion rises in crimson fire — let our hordes decide the true Sovereign of the Dead!"`,
      accentColor: '#ff4d6d',
      spotlightHex: 0xff3864,
      durationSec: 5.8,
      zoomFrustum: 13.8,
    };
  }

  return {
    speaker: 'The Canopy Swarm',
    role: '🐿 Special Event · Woodland Squirrel Ambush',
    quote: `"Hundreds of glowing amber eyes gleam from the towering boughs — feral woodland squirrels rain from the trees!"`,
    accentColor: '#8df078',
    spotlightHex: 0xffb824,
    durationSec: 5.4,
    zoomFrustum: 14.5,
  };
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

  if (
    townTheme === 'mountain' ||
    townTheme === 'fire' ||
    townTheme === 'ice' ||
    townTheme === 'lightning'
  ) {
    if (hash < 36) {
      const elements: DragonElement[] = ['fire', 'ice', 'lightning'];
      const dragonElement: DragonElement =
        townTheme === 'fire' || townTheme === 'ice' || townTheme === 'lightning'
          ? townTheme
          : elements[(seed + tier + realmLevel) % elements.length];
      return { event: 'dragon_intrusion', dragonElement };
    }
    if (hash < 60) {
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
 * Pure helper to determine which skeletons get temporarily corrupted by "Uprising".
 * Selects up to ~45% of living skeletons (at least 2 if available, never turning lieutenants/player).
 */
export function selectUprisingTargets<T extends { id: number; kind: string; faction: string; dead: boolean }>(
  units: T[],
  maxRatio = 0.45
): number[] {
  const eligible = units.filter(
    (u) =>
      !u.dead &&
      u.faction === 'player' &&
      (u.kind === 'skeleton' ||
        u.kind === 'skeleton_archer' ||
        u.kind === 'skeleton_healer' ||
        u.kind === 'skeleton_brute')
  );
  if (eligible.length === 0) return [];
  const count = Math.min(eligible.length, Math.max(2, Math.ceil(eligible.length * maxRatio)));
  return eligible.slice(0, count).map((u) => u.id);
}
