import type { DragonElement, NodeType, SpecialEventId, TownTheme } from '../types';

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
      'Frenzied woodland squirrels leap from the towering canopy trees in waves to swarm the arena!',
    rewardHint: 'Wildwood Spoils · +Horde & Speed',
    eligibleThemes: ['forest'],
  },
};

export const ARCHMAGE_BOSS_NAMES = [
  'Archmage Malvezar the Usurper',
  'Grand Thaumaturge Vexia',
  'Hex-Lord Orin of the Shattered Sigil',
  'High Arcanist Morvath',
];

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
 * for every Special Event encounter so each triggers a dramatic camera zoom & highlight.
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
      durationSec: 3.5,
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
      durationSec: 3.2,
      zoomFrustum: 14.0,
    };
  }

  return {
    speaker: 'The Canopy Swarm',
    role: '🐿 Special Event · Woodland Squirrel Ambush',
    quote: `"Hundreds of glowing amber eyes gleam from the towering boughs — feral woodland squirrels rain from the trees!"`,
    accentColor: '#8df078',
    spotlightHex: 0xffb824,
    durationSec: 3.1,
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
    // ~55% of Arcane Temples host the Rare Archmage Uprising encounter
    if (hash < 55) {
      return { event: 'arcane_uprising' };
    }
    return {};
  }

  if (townTheme === 'forest') {
    // ~55% of Forest towns host the Canopy Squirrel Ambush
    if (hash < 55) {
      return { event: 'forest_squirrels' };
    }
    return {};
  }

  if (
    townTheme === 'mountain' ||
    townTheme === 'fire' ||
    townTheme === 'ice' ||
    townTheme === 'lightning'
  ) {
    // ~48% of Mountain / Elemental towns host a Dragon Egg / Rogue Dragon Intrusion
    if (hash < 48) {
      const elements: DragonElement[] = ['fire', 'ice', 'lightning'];
      const dragonElement: DragonElement =
        townTheme === 'fire' || townTheme === 'ice' || townTheme === 'lightning'
          ? townTheme
          : elements[(seed + tier + realmLevel) % elements.length];
      return { event: 'dragon_intrusion', dragonElement };
    }
    return {};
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
