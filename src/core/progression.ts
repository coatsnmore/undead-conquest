import { RUNE_DEFS } from '../sim/runes';
import {
  UNIT_STATS,
  type CampaignState,
  type Difficulty,
  type RuneId,
  type RunScoreEntry,
  type TalentId,
  type TalentRanks,
} from '../types';

export interface TalentDef {
  id: TalentId;
  icon: string;
  name: string;
  branch: string;
  color: string;
  maxRank?: number;
  rankDescriptions?: readonly string[];
  perRankSummary: string;
  ultimateName: string;
  ultimateDesc: string;
}

export const TALENT_ORDER: TalentId[] = [
  'talent_missile',
  'talent_homing',
  'talent_fire',
  'talent_ice',
  'talent_lightning',
  'talent_shield',
  'talent_dash',
  'talent_regen',
  'talent_conjure',
  'talent_command',
  'talent_spirit_roots',
];

export const MAX_TALENT_RANK = 3;

export const TALENT_DEFS: Record<TalentId, TalentDef> = {
  talent_missile: {
    id: 'talent_missile',
    icon: '✦',
    name: 'Soulbolt Volley',
    branch: 'Magic Missile',
    color: '#78e08f',
    perRankSummary: '+10% Attack Speed & +10% Missile Damage per rank',
    ultimateName: 'ULT: Map-Seeker Rocket',
    ultimateDesc: 'Every 3rd Missile launches a heavy rocket that hunts enemies across the entire map & explodes!',
  },
  talent_homing: {
    id: 'talent_homing',
    icon: '🎯',
    name: 'Seeker Arcana',
    branch: 'Homing',
    color: '#5ce8d4',
    perRankSummary: '+10% Crit Chance & start with Homing I (R1) / Homing II (R2)',
    ultimateName: 'ULT: Omnidirectional Seekers',
    ultimateDesc: 'Magic Missiles lock onto enemies anywhere on the arena and fire +1 bonus seeker bolt!',
  },
  talent_fire: {
    id: 'talent_fire',
    icon: '🔥',
    name: 'Infernal Pyromancy',
    branch: 'Fire',
    color: '#ff7b29',
    perRankSummary: '+10% Spell Power & +10% Crit Chance per rank',
    ultimateName: 'ULT: Fire Blizzard',
    ultimateDesc: 'Firestorm erupts into a massive Fire Blizzard with +35% radius & intense molten scorch ground!',
  },
  talent_ice: {
    id: 'talent_ice',
    icon: '❄',
    name: 'Glacial Dominion',
    branch: 'Ice',
    color: '#6ec9f0',
    perRankSummary: '-10% Spell Cooldowns & +20% Ice Lieutenant Power per rank',
    ultimateName: 'ULT: Absolute Ice Storm',
    ultimateDesc:
      'Blizzard Nova erupts into a larger Ice Storm (+38% radius) that freezes & chills all foes inside the storm!',
  },
  talent_lightning: {
    id: 'talent_lightning',
    icon: '⚡',
    name: 'Tempest Conduit',
    branch: 'Chain Lightning',
    color: '#c094ff',
    perRankSummary: '+15 Max Mana, +2 Mana/s & +10% Volt Power per rank',
    ultimateName: 'ULT: Screen-Wide Chain',
    ultimateDesc: 'Chain Lightning arcs simultaneously to EVERY enemy on screen!',
  },
  talent_shield: {
    id: 'talent_shield',
    icon: '🦴',
    name: 'Immortal Aegis',
    branch: 'Bone Shield',
    color: '#7be8c4',
    perRankSummary: '+2 Armor & +35 Bone Shield HP per rank',
    ultimateName: 'ULT: Regenerating Bastion',
    ultimateDesc: 'Bone Shield gains +50 bonus Shield HP and continuously regenerates +10 Shield HP/sec while intact!',
  },
  talent_dash: {
    id: 'talent_dash',
    icon: '🌀',
    name: 'Phantom Stride',
    branch: 'Shadow Dash',
    color: '#b994ff',
    perRankSummary: '+10% Move Speed & -20% Teleport Cooldown per rank',
    ultimateName: 'ULT: Instant Free Phase Dash',
    ultimateDesc: 'Shadow Teleport costs 0 Mana and becomes near-instant (0.35s cooldown)!',
  },
  talent_regen: {
    id: 'talent_regen',
    icon: '💚',
    name: 'Blood Phylactery',
    branch: 'Regeneration',
    color: '#62e688',
    perRankSummary: '+10% Max Health & +1.5 HP/s Passive Regeneration per rank',
    ultimateName: 'ULT: Undying Surge',
    ultimateDesc: 'Doubles passive regeneration and auto-casts an emergency Bone Shield when dropping below 30% HP!',
  },
  talent_conjure: {
    id: 'talent_conjure',
    icon: '🗿',
    name: 'Grand Conjuration',
    branch: 'Conjuration',
    color: '#e6b25e',
    perRankSummary: '+1 Max Lieutenants & +5 Max Skeleton Cap per rank',
    ultimateName: 'ULT: Golem Vanguard Swarm',
    ultimateDesc: 'Start every campaign with a Clay Golem AND spawn bonus Golems alongside your horde in battle!',
  },
  talent_command: {
    id: 'talent_command',
    icon: '👑',
    name: 'Lord of the Dead',
    branch: 'Horde Command',
    color: '#ffd166',
    perRankSummary: '+18% Lieutenant HP/DMG & higher elite Skeleton raise ratio per rank',
    ultimateName: 'ULT: Lieutenant Resurrection',
    ultimateDesc: 'Skeletal Healers revive fallen Lieutenants (Golems, Cultists & Undead Dragons) mid-battle!',
  },
  talent_spirit_roots: {
    id: 'talent_spirit_roots',
    icon: '👻',
    name: 'Spirit Taproot',
    branch: 'Spirit Roots',
    color: '#56f0c8',
    maxRank: 2,
    rankDescriptions: [
      'Rank I: Horde takes 50% less Spirit (Souls) to replenish & sustain (50% cost).',
      'Rank II: Horde takes 75% less Spirit (Souls) to replenish & sustain (only 25% cost!).',
    ],
    perRankSummary: 'Rank I: -50% Spirit cost to replenish & sustain horde · Rank II: -75% Spirit cost',
    ultimateName: '',
    ultimateDesc: '',
  },
};

export function getTalentMaxRank(talentId: TalentId): number {
  return TALENT_DEFS[talentId]?.maxRank ?? MAX_TALENT_RANK;
}

export const MAX_TOTAL_TALENT_POINTS = TALENT_ORDER.reduce(
  (sum, id) => sum + getTalentMaxRank(id),
  0
); // 32 points total (10 × 3-rank + 1 × 2-rank Spirit Taproot)

export interface SaveSlotData {
  slotIndex: number;
  label: string;
  /** Custom player character name used in all in-game dialogue, chronicles, and the Character Screen. */
  characterName: string;
  /** True once the player has explicitly named this save slot via the creation/rename dialogue. */
  named: boolean;
  updatedAt: string;
  talentPoints: number; // Unspent points (starts at 1 free point!)
  totalPointsEarned: number;
  talents: TalentRanks;
  bestRealm: number;
  omnibossKills: number;
  runsPlayed: number;
  highScores: RunScoreEntry[];
  savedRun: CampaignState | null;
}

export interface SaveStore {
  version: number;
  activeSlot: number;
  slots: [SaveSlotData, SaveSlotData, SaveSlotData];
}

const STORAGE_KEY = 'necro_survival_saves_v1';

export function createEmptyTalents(): TalentRanks {
  return {
    talent_missile: 0,
    talent_fire: 0,
    talent_ice: 0,
    talent_lightning: 0,
    talent_shield: 0,
    talent_dash: 0,
    talent_homing: 0,
    talent_regen: 0,
    talent_conjure: 0,
    talent_command: 0,
    talent_spirit_roots: 0,
  };
}

export const DEFAULT_CHARACTER_NAME = 'The Necromancer';
export const CHARACTER_NAME_MAX_LEN = 24;

export function createEmptySaveSlot(slotIndex: number): SaveSlotData {
  return {
    slotIndex,
    label: `Crypt Slot ${slotIndex + 1}`,
    characterName: DEFAULT_CHARACTER_NAME,
    named: false,
    updatedAt: new Date().toISOString(),
    talentPoints: 1, // Free starting talent point!
    totalPointsEarned: 1,
    talents: createEmptyTalents(),
    bestRealm: 0,
    omnibossKills: 0,
    runsPlayed: 0,
    highScores: [],
    savedRun: null,
  };
}

export const SAVE_SLOT_NAME_MAX_LEN = 24;

/**
 * Sanitizes a user-provided save slot name (trims whitespace, collapses spaces, strips HTML angle brackets, caps length).
 * Returns empty string if invalid/blank so callers can enforce non-empty naming on slot creation.
 */
export function sanitizeSaveSlotName(raw: string): string {
  return raw
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, SAVE_SLOT_NAME_MAX_LEN);
}

/**
 * Sanitizes a player character name (trims whitespace, collapses spaces, strips HTML brackets, caps length).
 */
export function sanitizeCharacterName(raw: string): string {
  return raw
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, CHARACTER_NAME_MAX_LEN);
}

/**
 * Resolves a safe, non-empty display name for the player's Necromancer character.
 */
export function resolvePlayerCharacterName(name?: string | null): string {
  const clean = typeof name === 'string' ? sanitizeCharacterName(name) : '';
  return clean || DEFAULT_CHARACTER_NAME;
}

/**
 * True when a save slot has not yet been given a custom name by the player (new or freshly reset slot).
 */
export function needsSaveSlotNaming(slot: SaveSlotData): boolean {
  return !slot.named;
}

/**
 * Assigns a custom name to a save slot (and optionally sets the player character name) and persists the store.
 * Returns false if the sanitized slot name is empty.
 */
export function renameSaveSlot(
  store: SaveStore,
  slotIndex: number,
  rawName: string,
  rawCharacterName?: string
): boolean {
  const clean = sanitizeSaveSlotName(rawName);
  if (!clean) return false;
  const idx = Math.max(0, Math.min(2, slotIndex));
  const slot = store.slots[idx];
  slot.label = clean;
  const cleanChar = rawCharacterName !== undefined ? sanitizeCharacterName(rawCharacterName) : '';
  if (cleanChar) {
    slot.characterName = cleanChar;
  } else if (!slot.characterName || slot.characterName === DEFAULT_CHARACTER_NAME) {
    slot.characterName = clean;
  }
  if (slot.savedRun) {
    slot.savedRun.playerName = resolvePlayerCharacterName(slot.characterName);
  }
  slot.named = true;
  slot.updatedAt = new Date().toISOString();
  saveStore(store);
  return true;
}

/**
 * Assigns a custom player character name to the specified save slot (updating any active saved run) and persists.
 * Returns false if the sanitized character name is empty.
 */
export function setCharacterName(store: SaveStore, slotIndex: number, rawName: string): boolean {
  const clean = sanitizeCharacterName(rawName);
  if (!clean) return false;
  const idx = Math.max(0, Math.min(2, slotIndex));
  const slot = store.slots[idx];
  slot.characterName = clean;
  if (slot.savedRun) {
    slot.savedRun.playerName = clean;
  }
  slot.updatedAt = new Date().toISOString();
  saveStore(store);
  return true;
}

export function createDefaultSaveStore(): SaveStore {
  return {
    version: 1,
    activeSlot: 0,
    slots: [createEmptySaveSlot(0), createEmptySaveSlot(1), createEmptySaveSlot(2)],
  };
}

function getStorage(): Storage | null {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    // Node / restricted storage fallback
  }
  return null;
}

let memoryFallbackStore: SaveStore | null = null;

export function loadSaveStore(): SaveStore {
  const storage = getStorage();
  if (!storage) {
    if (!memoryFallbackStore) memoryFallbackStore = createDefaultSaveStore();
    return memoryFallbackStore;
  }
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = createDefaultSaveStore();
      saveStore(fresh);
      return fresh;
    }
    const parsed = JSON.parse(raw) as Partial<SaveStore>;
    if (!parsed || !Array.isArray(parsed.slots) || parsed.slots.length !== 3) {
      const fresh = createDefaultSaveStore();
      saveStore(fresh);
      return fresh;
    }
    // Hydrate missing talent keys & legacy naming flag cleanly for forward compatibility
    const slots = parsed.slots.map((s, idx) => {
      const hasLegacyProgress = Boolean(
        s?.savedRun || (s?.runsPlayed ?? 0) > 0 || (s?.bestRealm ?? 0) > 0
      );
      const named =
        typeof s?.named === 'boolean'
          ? s.named
          : hasLegacyProgress || (typeof s?.label === 'string' && s.label !== `Crypt Slot ${idx + 1}`);
      const hydratedCharName =
        typeof s?.characterName === 'string' && sanitizeCharacterName(s.characterName)
          ? sanitizeCharacterName(s.characterName)
          : named && typeof s?.label === 'string' && sanitizeCharacterName(s.label)
            ? sanitizeCharacterName(s.label)
            : DEFAULT_CHARACTER_NAME;
      return {
        ...createEmptySaveSlot(idx),
        ...s,
        slotIndex: idx,
        characterName: hydratedCharName,
        named,
        talents: { ...createEmptyTalents(), ...(s?.talents ?? {}) },
        highScores: Array.isArray(s?.highScores) ? s.highScores : [],
      };
    }) as [SaveSlotData, SaveSlotData, SaveSlotData];
    return {
      version: 1,
      activeSlot: typeof parsed.activeSlot === 'number' && parsed.activeSlot >= 0 && parsed.activeSlot < 3 ? parsed.activeSlot : 0,
      slots,
    };
  } catch {
    return createDefaultSaveStore();
  }
}

export function saveStore(store: SaveStore): void {
  memoryFallbackStore = store;
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function getActiveSlot(store: SaveStore): SaveSlotData {
  return store.slots[store.activeSlot] ?? store.slots[0];
}

export function selectSaveSlot(store: SaveStore, slotIndex: number): SaveSlotData {
  store.activeSlot = Math.max(0, Math.min(2, slotIndex));
  saveStore(store);
  return getActiveSlot(store);
}

export function resetSaveSlot(store: SaveStore, slotIndex: number): SaveSlotData {
  const idx = Math.max(0, Math.min(2, slotIndex));
  store.slots[idx] = createEmptySaveSlot(idx);
  saveStore(store);
  return store.slots[idx];
}

export function getSpentTalentPoints(talents: TalentRanks): number {
  return TALENT_ORDER.reduce((sum, id) => sum + Math.max(0, talents[id] ?? 0), 0);
}

export function unlockTalentPoint(slot: SaveSlotData, talentId: TalentId): boolean {
  const curRank = slot.talents[talentId] ?? 0;
  const maxRank = getTalentMaxRank(talentId);
  if (slot.talentPoints <= 0 || curRank >= maxRank) return false;
  if (getSpentTalentPoints(slot.talents) >= MAX_TOTAL_TALENT_POINTS) return false;
  slot.talents[talentId] = curRank + 1;
  slot.talentPoints -= 1;
  slot.updatedAt = new Date().toISOString();
  return true;
}

export function awardTalentPoints(slot: SaveSlotData, amount: number): number {
  if (amount <= 0) return 0;
  const spent = getSpentTalentPoints(slot.talents);
  const maxAllowedUnspent = Math.max(0, MAX_TOTAL_TALENT_POINTS - spent);
  const actual = Math.min(amount, Math.max(0, maxAllowedUnspent - slot.talentPoints));
  if (actual > 0) {
    slot.talentPoints += actual;
    slot.totalPointsEarned += actual;
    slot.updatedAt = new Date().toISOString();
  }
  return actual;
}

export function computeRunScore(state: CampaignState, outcome: 'victory' | 'defeat'): number {
  const diffMult = state.difficulty === 'hard' ? 1.5 : state.difficulty === 'easy' ? 0.75 : 1.0;
  const raw =
    state.realmLevel * 500 +
    state.kingsSlain * 800 +
    state.dragonsSlain * 350 +
    state.conqueredCount * 150 +
    state.totalKills * 4 +
    (outcome === 'victory' ? 5000 : 0);
  return Math.round(raw * diffMult);
}

export function recordRunCompletion(
  store: SaveStore,
  state: CampaignState,
  outcome: 'victory' | 'defeat'
): { score: number; bonusTalentPoints: number } {
  const slot = getActiveSlot(store);
  const score = computeRunScore(state, outcome);
  slot.runsPlayed += 1;
  slot.bestRealm = Math.max(slot.bestRealm, state.realmLevel);

  const bonusTalentPoints = 0;
  if (outcome === 'victory') {
    slot.omnibossKills += 1;
  }

  slot.highScores.push({
    id: `run_${Date.now()}`,
    dateIso: new Date().toISOString(),
    difficulty: state.difficulty,
    outcome,
    realmReached: state.realmLevel,
    kingsSlain: state.kingsSlain,
    totalKills: state.totalKills,
    runTimeSeconds: Math.round(state.runTimeSeconds),
    score,
    endlessFloor: state.mode === 'skirmish' ? (state.endlessFloor ?? 1) : undefined,
  });
  slot.highScores.sort((a, b) => b.score - a.score);
  slot.highScores = slot.highScores.slice(0, 10);
  // Clear active run snapshot when run ends
  slot.savedRun = null;
  slot.updatedAt = new Date().toISOString();
  saveStore(store);
  return { score, bonusTalentPoints };
}

export function saveCampaignSnapshot(store: SaveStore, state: CampaignState): void {
  if (state.mode !== 'campaign') return;
  const slot = getActiveSlot(store);
  slot.savedRun = JSON.parse(JSON.stringify(state)) as CampaignState;
  slot.bestRealm = Math.max(slot.bestRealm, state.realmLevel);
  slot.updatedAt = new Date().toISOString();
  saveStore(store);
}

export function applyTalentsToCampaignState(state: CampaignState, talents: TalentRanks): void {
  state.talents = { ...createEmptyTalents(), ...talents };
  const t = state.talents;

  // Base stat scaling from persistent talents
  state.spellPower += t.talent_fire * 0.1 + t.talent_lightning * 0.06;
  state.critChance = Math.min(0.65, t.talent_homing * 0.1 + t.talent_fire * 0.1);
  state.cooldownMult = Math.max(0.55, 1 - t.talent_ice * 0.1);
  state.moveSpeedMult = 1 + t.talent_dash * 0.1;
  state.armorBonus = t.talent_shield * 2;
  state.maxManaBonus += t.talent_lightning * 15;
  state.manaRegenBonus += t.talent_lightning * 2;
  state.shieldHpBonus += t.talent_shield * 35;
  state.maxHpBonus += Math.round(160 * (t.talent_regen * 0.1));
  state.hpRegen += t.talent_regen * 1.5;
  state.maxLieutenantsBonus = t.talent_conjure;
  state.skeletonCap += t.talent_conjure * 5;
  state.startingSkeletons = Math.min(state.skeletonCap, state.startingSkeletons + t.talent_conjure * 3);

  // Homing start bonus
  if (t.talent_homing >= 2) state.homingLevel = Math.max(state.homingLevel, 2);
  else if (t.talent_homing >= 1) state.homingLevel = Math.max(state.homingLevel, 1);

  // Conjuration Rank 3 Ultimate: start every campaign with a bound Clay Golem!
  if (t.talent_conjure >= 3 && state.golems.length === 0) {
    const bonusHp = Math.round(UNIT_STATS.golem_clay.maxHp * (1 + t.talent_command * 0.18));
    state.golems.push({
      id: `talent_start_golem_${Date.now()}`,
      variant: 'clay',
      name: 'Vanguard Clay Golem',
      hp: bonusHp,
      maxHp: bonusHp,
      infusion: 'Grand Conjuration',
    });
  }
}

/**
 * Etches a discovered per-run Rune Tattoo onto the player's CampaignState,
 * granting +1 FREE rank in its associated Skill Tree branch (without spending Talent Points!)
 * and immediately applying that rank's stat benefits to the active run!
 */
export function grantRuneToCampaignState(state: CampaignState, runeId: RuneId): boolean {
  if (!state.runes) state.runes = [];
  if (state.runes.includes(runeId)) return false;
  const def = RUNE_DEFS[runeId];
  if (!def) return false;
  state.runes.push(runeId);

  if (!state.talents) state.talents = createEmptyTalents();
  const maxRank = def.talentId === 'talent_spirit_roots' ? 2 : 3;
  const prevRank = state.talents[def.talentId] ?? 0;
  const nextRank = Math.min(maxRank, prevRank + 1);
  state.talents[def.talentId] = nextRank;

  if (nextRank > prevRank) {
    switch (def.talentId) {
      case 'talent_fire':
        state.spellPower += 0.1;
        state.critChance = Math.min(0.65, state.critChance + 0.1);
        break;
      case 'talent_ice':
        state.cooldownMult = Math.max(0.55, state.cooldownMult - 0.1);
        break;
      case 'talent_lightning':
        state.spellPower += 0.06;
        state.maxManaBonus += 15;
        state.manaRegenBonus += 2;
        break;
      case 'talent_shield':
        state.armorBonus += 2;
        state.shieldHpBonus += 35;
        break;
      case 'talent_dash':
        state.moveSpeedMult += 0.1;
        break;
      case 'talent_homing':
        state.critChance = Math.min(0.65, state.critChance + 0.1);
        state.homingLevel = Math.max(state.homingLevel, nextRank >= 2 ? 2 : 1);
        break;
      case 'talent_regen':
        state.maxHpBonus += 16;
        state.hpRegen += 1.5;
        break;
      case 'talent_conjure':
        state.maxLieutenantsBonus += 1;
        state.skeletonCap += 5;
        state.startingSkeletons = Math.min(state.skeletonCap, state.startingSkeletons + 3);
        break;
      case 'talent_command':
        state.skeletonCap += 3;
        break;
      case 'talent_spirit_roots':
      case 'talent_missile':
        break;
    }
  }
  return true;
}

export function getDifficultyMeta(difficulty: Difficulty): {
  label: string;
  tiers: number;
  color: string;
  summary: string;
} {
  if (difficulty === 'easy') {
    return {
      label: 'Easy',
      tiers: 3,
      color: '#62e688',
      summary: '3-Town Realms · ~20m · Gentle Enemies',
    };
  }
  if (difficulty === 'hard') {
    return {
      label: 'Hard',
      tiers: 7,
      color: '#ff5c5c',
      summary: '7-Town Realms · ~50m · Brutal Enemies (1.5x Score)',
    };
  }
  return {
    label: 'Normal',
    tiers: 5,
    color: '#5caeff',
    summary: '5-Town Realms · ~35m · Balanced Conquest',
  };
}
