import type { CampaignNode, RuneId, TalentId, TalentRanks } from '../types';

export type RuneBodySlot = 'chest' | 'brow' | 'left_shoulder' | 'right_shoulder' | 'left_arm' | 'right_arm';

export interface RuneDef {
  id: RuneId;
  glyph: string;
  name: string;
  talentId: TalentId;
  talentLabel: string;
  colorHex: number;
  cssColor: string;
  bodySlot: RuneBodySlot;
  summary: string;
}

export const RUNE_ORDER: readonly RuneId[] = [
  'rune_cinder',
  'rune_permafrost',
  'rune_tempest',
  'rune_aegis',
  'rune_phase',
  'rune_ossuary',
  'rune_blood',
  'rune_seekers',
  'rune_monolith',
  'rune_taproot',
] as const;

export const RUNE_DEFS: Readonly<Record<RuneId, RuneDef>> = {
  rune_cinder: {
    id: 'rune_cinder',
    glyph: 'ᚲ',
    name: 'Rune of Cinder',
    talentId: 'talent_fire',
    talentLabel: 'Cinder Pyromancy',
    colorHex: 0xff6b24,
    cssColor: '#ff8a47',
    bodySlot: 'chest',
    summary: 'Etches blazing infernal sigils into your ribs — +1 Free Rank in Cinder Pyromancy (+Spell Power & Firestorm).',
  },
  rune_permafrost: {
    id: 'rune_permafrost',
    glyph: 'ᛁ',
    name: 'Rune of Permafrost',
    talentId: 'talent_ice',
    talentLabel: 'Glacial Dominion',
    colorHex: 0x6ec9f0,
    cssColor: '#7ce8ff',
    bodySlot: 'left_shoulder',
    summary: 'Carves rime-crystal glyphs across your shoulder — +1 Free Rank in Glacial Dominion (stronger frost & Ice allies).',
  },
  rune_tempest: {
    id: 'rune_tempest',
    glyph: 'ᛊ',
    name: 'Rune of the Tempest',
    talentId: 'talent_lightning',
    talentLabel: 'Tempest Conduit',
    colorHex: 0xb78cff,
    cssColor: '#cfa6ff',
    bodySlot: 'right_shoulder',
    summary: 'Brands crackling storm runes onto your mantle — +1 Free Rank in Tempest Conduit (+Mana Regen & faster cooldowns).',
  },
  rune_aegis: {
    id: 'rune_aegis',
    glyph: 'ᛉ',
    name: 'Rune of Bone Aegis',
    talentId: 'talent_shield',
    talentLabel: 'Immortal Aegis',
    colorHex: 0x5ce8d4,
    cssColor: '#6df2df',
    bodySlot: 'brow',
    summary: 'Inscribes a protective ward across your brow — +1 Free Rank in Immortal Aegis (+Bone Shield HP & Armor).',
  },
  rune_phase: {
    id: 'rune_phase',
    glyph: 'ᚱ',
    name: 'Rune of Phase',
    talentId: 'talent_dash',
    talentLabel: 'Shadow Stride',
    colorHex: 0xa878ff,
    cssColor: '#c49eff',
    bodySlot: 'left_arm',
    summary: 'Marks your stride with phantom trails — +1 Free Rank in Shadow Stride (+Move Speed & shorter Blink cooldown).',
  },
  rune_ossuary: {
    id: 'rune_ossuary',
    glyph: 'ᛟ',
    name: 'Rune of the Ossuary',
    talentId: 'talent_command',
    talentLabel: 'Bone Marshal',
    colorHex: 0x78e08f,
    cssColor: '#78e08f',
    bodySlot: 'right_arm',
    summary: 'Etches sovereign bone-marks onto your gauntlet — +1 Free Rank in Bone Marshal (+Skeleton Cap & Horde Command).',
  },
  rune_blood: {
    id: 'rune_blood',
    glyph: 'ᛒ',
    name: 'Rune of Undying Blood',
    talentId: 'talent_regen',
    talentLabel: 'Undying Vitality',
    colorHex: 0xe64965,
    cssColor: '#ff6b84',
    bodySlot: 'chest',
    summary: 'Inscribes crimson siphon veins across your sternum — +1 Free Rank in Undying Vitality (+Max HP & HP Regen).',
  },
  rune_seekers: {
    id: 'rune_seekers',
    glyph: 'ᛏ',
    name: 'Rune of Seekers',
    talentId: 'talent_homing',
    talentLabel: 'Soul-Seeker Hex',
    colorHex: 0x9bff78,
    cssColor: '#a8ff8a',
    bodySlot: 'brow',
    summary: 'Burns hunter sigils into your temple — +1 Free Rank in Soul-Seeker Hex (+Crit Chance & Homing Missiles).',
  },
  rune_monolith: {
    id: 'rune_monolith',
    glyph: 'ᛘ',
    name: 'Rune of Monoliths',
    talentId: 'talent_conjure',
    talentLabel: 'Grave Conjurer',
    colorHex: 0xd8be8c,
    cssColor: '#ebd4a7',
    bodySlot: 'left_shoulder',
    summary: 'Carves titan earth-marks into your pauldron — +1 Free Rank in Grave Conjurer (auto-conjured Golems & Armor).',
  },
  rune_taproot: {
    id: 'rune_taproot',
    glyph: 'ᛇ',
    name: 'Rune of the Taproot',
    talentId: 'talent_spirit_roots',
    talentLabel: 'Spirit Taproot',
    colorHex: 0x4de6b8,
    cssColor: '#5ff2c6',
    bodySlot: 'right_arm',
    summary: 'Etches emerald root-lines down your wrist — +1 Free Rank in Spirit Taproot (halves Soul upkeep & Sarcophagus costs!).',
  },
};

export const TREASURE_CHEST_BONUS_GOLD = 85;

/**
 * Returns effective TalentRanks combining base Skill Tree ranks + free +1 ranks granted by
 * discovered per-run Body-Etched Runes (clamped strictly to each talent's max rank!).
 */
export function getEffectiveTalentRanks(
  baseTalents: TalentRanks,
  runes?: readonly RuneId[]
): TalentRanks {
  const effective: TalentRanks = { ...baseTalents };
  if (!runes || runes.length === 0) return effective;
  for (const runeId of runes) {
    const def = RUNE_DEFS[runeId];
    if (!def) continue;
    const maxRank = def.talentId === 'talent_spirit_roots' ? 2 : 3;
    effective[def.talentId] = Math.min(maxRank, (effective[def.talentId] ?? 0) + 1);
  }
  return effective;
}

/**
 * Picks an unowned Rune for the current run deterministically (or null if all 10 are already etched).
 */
export function pickUnownedRune(
  owned: readonly RuneId[] = [],
  seed = 0
): RuneId | null {
  const ownedSet = new Set(owned);
  const available = RUNE_ORDER.filter((id) => !ownedSet.has(id));
  if (available.length === 0) return null;
  const idx = Math.abs(Math.floor(seed)) % available.length;
  return available[idx];
}

/**
 * Picks AT MOST ONE non-castle node in a Region / King's Domain to host a hidden Treasure Chest.
 * Guarantees strictly <= 1 Treasure Chest per King's Domain!
 */
export function pickRegionChestNodeId(
  nodes: readonly CampaignNode[],
  seed: number
): string | null {
  const eligible = nodes.filter(
    (n) => n.type !== 'castle' && n.type !== 'dragon_lair' && n.tier >= 1
  );
  if (eligible.length === 0) {
    const fallback = nodes.filter((n) => n.type !== 'castle');
    if (fallback.length === 0) return null;
    return fallback[Math.abs(seed) % fallback.length].id;
  }
  return eligible[Math.abs(seed * 19 + 7) % eligible.length].id;
}

/**
 * Endless Mode Treasure Chest pacing: max 1 Treasure Chest per 3-4 Endless areas/floors.
 */
export function shouldSpawnEndlessChest(
  endlessFloor: number,
  lastChestFloor = 0
): boolean {
  if (endlessFloor < 1) return false;
  if (lastChestFloor <= 0) return endlessFloor === 1 || endlessFloor % 3 === 0;
  return endlessFloor - lastChestFloor >= 3;
}
