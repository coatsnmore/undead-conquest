import {
  applyTalentsToCampaignState,
  createEmptyTalents,
  resolvePlayerCharacterName,
} from '../core/progression';
import {
  computeBoneShieldMaxHp,
  mapKingElementToAllyZombieKind,
  ROYAL_GOLD_ACCRUAL,
} from '../sim/hordeRules';
import { pickRegionChestNodeId } from '../sim/runes';
import {
  ARCHMAGE_BOSS_NAMES,
  HILL_GIANT_KING_BOSS_NAMES,
  pickSpecialEventForNode,
  RIVAL_NECRO_BOSS_NAMES,
  shouldRealmHaveDragonLair,
  SPECIAL_EVENT_META,
  SQUIRREL_EVENT_TUNING,
  SQUIRREL_KING_BOSS_NAMES,
  TWO_HEADED_OGRE_BOSS_NAMES,
} from '../sim/specialEvents';
import {
  getSpellDisplayDamage,
  getSpellTierSpec,
  ROMAN_TIER,
  SPELL_DEFS,
  SPELL_ORDER,
  UNIT_STATS,
  type CampaignNode,
  type CampaignState,
  type Difficulty,
  type DragonElement,
  type GameMode,
  type GolemVariant,
  type KingElement,
  type NodeType,
  type RegionNode,
  type RewardOption,
  type SpellId,
  type TalentRanks,
  type TownTheme,
} from '../types';

export const NODE_META: Record<
  NodeType,
  { label: string; icon: string; rewardSummary: string }
> = {
  graveyard: {
    label: 'Graveyard Village',
    icon: '⚰',
    rewardSummary: '+Skeleton Cap / Theme Boon',
  },
  shrine: {
    label: 'Magic Temple',
    icon: '⛩',
    rewardSummary: 'Mana Regen & Spells',
  },
  foundry: {
    label: 'Foundry Garrison',
    icon: '⚒',
    rewardSummary: 'Golem / Shield Upgrade',
  },
  treasury: {
    label: 'Royal Treasury',
    icon: '♛',
    rewardSummary: '+Stolen Gold / -Royal Pool',
  },
  dragon_lair: {
    label: 'Dragon Lair',
    icon: '🐉',
    rewardSummary: 'Elemental Spell Tier Up',
  },
  castle: {
    label: "The King's Castle",
    icon: '⚔',
    rewardSummary: 'Final Siege',
  },
};

export const TOWN_THEME_META: Record<
  TownTheme,
  { label: string; icon: string; color: string; rewardHint: string }
> = {
  neutral: {
    label: 'Village',
    icon: '🏘',
    color: '#d4be98',
    rewardHint: 'Ossuary · Shield · Mana',
  },
  mountain: {
    label: 'Mountain',
    icon: '⛰',
    color: '#a8c2d6',
    rewardHint: 'Ossuary · Shield · Mana',
  },
  cave: {
    label: 'Goblin Cave',
    icon: '🕳',
    color: '#d9a441',
    rewardHint: 'Huge Gold Hoard (+250g)',
  },
  plains: {
    label: 'Dust Bowl Plains',
    icon: '🦁',
    color: '#f2c86b',
    rewardHint: 'Lion King Pride Boon · Speed & Horde',
  },
  fire: {
    label: 'Fire',
    icon: '🔥',
    color: '#ff7b29',
    rewardHint: 'Fire Upgrade',
  },
  ice: {
    label: 'Ice',
    icon: '❄',
    color: '#6ec9f0',
    rewardHint: 'Ice Upgrade',
  },
  lightning: {
    label: 'Storm',
    icon: '⚡',
    color: '#c094ff',
    rewardHint: 'Lightning Upgrade',
  },
  temple: {
    label: 'Magic Temple',
    icon: '⛩',
    color: '#d08cff',
    rewardHint: 'Mana Regen · Spells',
  },
  forest: {
    label: 'Forest',
    icon: '🌲',
    color: '#78e08f',
    rewardHint: 'Missile Upgrade',
  },
  omni: {
    label: 'Eternal Throne',
    icon: '👑',
    color: '#ffe07a',
    rewardHint: 'Omniking Final Boss',
  },
};

export const KING_ELEMENT_META: Record<
  KingElement,
  {
    label: string;
    icon: string;
    color: string;
    spellId?: SpellId;
    boonSummary: string;
    regions: string[];
    kings: string[];
  }
> = {
  fire: {
    label: 'Fire King',
    icon: '🔥',
    color: '#ff7b29',
    spellId: 'firestorm',
    boonSummary: 'Fire Crown Boon',
    regions: [
      'Ashen Barony',
      'Cinder Duchy',
      'Scorched Marches',
      'Pyrelands',
      'Emberhold',
      'Brimstone Reach',
      'Vulcania',
      'Charred Demesne',
    ],
    kings: [
      'King Ignar the Scorched',
      'Pyre-Lord Malakor',
      'Emperor Cinderhelm',
      'King Solarius Ashborn',
      'Sovereign Vaelor',
      'King Branth of the Pyre',
    ],
  },
  ice: {
    label: 'Ice King',
    icon: '❄',
    color: '#6ec9f0',
    spellId: 'frost_nova',
    boonSummary: 'Frost Crown Boon',
    regions: [
      'Frostmarch Reach',
      'Winterfell Wastes',
      'Glacial Principality',
      'Rimecrown Basin',
      'Permafrost Vale',
      'Bleakspire North',
      'Hoarfrost Crown',
      'Shivering Coast',
    ],
    kings: [
      'King Boreas the Frozen',
      'Glacial Monarch Rime',
      'King Haldr Frostvein',
      'Tsar Wintermaw',
      'King Cyros the Pale',
      'Sovereign Glacien',
    ],
  },
  lightning: {
    label: 'Storm King',
    icon: '⚡',
    color: '#c094ff',
    spellId: 'chain_lightning',
    boonSummary: 'Storm Crown Boon',
    regions: [
      'Tempest Dominion',
      'Thunderhead Peaks',
      'Stormspire Realm',
      'Fulminar Highlands',
      'Arcbolt Coast',
      'Cloudrend Sovereignty',
      'Galewatch Empire',
      'Skyfury Crags',
    ],
    kings: [
      'King Voltus Stormborn',
      'Tempest Sovereign Kael',
      'King Fulmar Skyrend',
      'Arch-Monarch Zephron',
      'King Thundarion',
      'Lord-King Aetheris',
    ],
  },
  omni: {
    label: 'The Omniking',
    icon: '👑',
    color: '#ffe07a',
    boonSummary: 'Final Boss · Level 10',
    regions: ['The Eternal Throne'],
    kings: ['Aurelius, The Omniking'],
  },
};

export const DRAGON_ELEMENT_META: Record<
  DragonElement,
  { label: string; icon: string; spellId: SpellId; rewardTag: string; bosses: string[]; lairs: string[] }
> = {
  fire: {
    label: 'Fire Dragon Lair',
    icon: '🔥',
    spellId: 'firestorm',
    rewardTag: 'Fire Upgrade',
    bosses: ['Ignis, the Cinder Wyrm', 'Pyreclaw the Scorched', 'Ashenmaw the Tyrant'],
    lairs: ['Cinder Crater', 'Caldera of Ash', 'Emberpeak Roost'],
  },
  ice: {
    label: 'Ice Dragon Lair',
    icon: '❄',
    spellId: 'frost_nova',
    rewardTag: 'Ice Upgrade',
    bosses: ['Glacius, the Frost Wyrm', 'Rimefang the Pale', 'Wintermaw the Eternal'],
    lairs: ['Glacier Hollow', 'Frostbite Spire', 'Permafrost Gorge'],
  },
  lightning: {
    label: 'Storm Dragon Lair',
    icon: '⚡',
    spellId: 'chain_lightning',
    rewardTag: 'Lightning Upgrade',
    bosses: ['Voltscale, Storm Wyrm', 'Tempestwing the Arc', 'Fulminar the Skyrend'],
    lairs: ['Thunder Crag', 'Stormspire Summit', 'Tempest Aerie'],
  },
};

const THEME_TOWN_NAMES: Record<TownTheme, string[]> = {
  neutral: ['Millbrook Hamlet', 'Oakhaven Village', 'Stonebridge Crossing', 'Wheatfield Parish'],
  mountain: ['Ironpeak Hold', 'Cragwatch Village', 'Highstone Ridge', 'Granite Hollow'],
  cave: ['Grimfang Cavern', 'Gloomhollow Den', 'Skullcrag Grotto', 'Mossdeep Warren'],
  plains: ['Dust Bowl Savanna', 'Lionrock Flats', 'Sunscorched Prairie', 'Redwind Grasslands'],
  forest: ['Blackwood Clearing', 'Thornhollow Grove', 'Elderpine Woods', 'Briarwatch Timber'],
  temple: ['Hexspire Temple', 'Sanctum of Glyphs', 'Obsidian Altar', 'Moonwell Temple'],
  fire: ['Ashenforge Town', 'Emberhearth', 'Scorchwall Keep', 'Cinder Market'],
  ice: ['Frostgate Town', 'Rimebrook', 'Glacier Garrison', 'Snowdrift Bastion'],
  lightning: ['Stormwatch Hold', 'Thunder Crag', 'Spirebolt Mint', 'Tempest Bastion'],
  omni: ['The Eternal Throne'],
};

const BOSS_NAMES: Record<Exclude<NodeType, 'dragon_lair'>, string[]> = {
  graveyard: [
    'Warden Malcor',
    'Reeve Hawthorne',
    'Gravedigger Vane',
    'Bailiff Thorne',
    'Overseer Graves',
  ],
  shrine: [
    'Arch-Hexer Solen',
    'High Confessor Mirel',
    'Magister Vex',
    'Prelate Cinder',
    'Templar Voss',
  ],
  foundry: [
    'Captain Ironhelm',
    'Forgemaster Garrick',
    'Sir Roderic the Steadfast',
    'Marshal Blackiron',
    'Warden Halstead',
  ],
  treasury: [
    'Lord Treasurer Valen',
    'Guildmaster Thorne',
    'Commander Aurelius',
    'Exchequer Brandt',
    'Tax-Lord Kael',
  ],
  castle: ['King Aldric the Sunlit'],
};

const MODIFIERS = [
  'Rich Harvest: +25% raise speed',
  'Cursed Fog: Tighter melee clashes',
  'Reinforced Wall: More armored Knights',
  'Arcane Leyline: Faster Mana recovery',
];

function pick<T>(arr: T[], idx: number): T {
  return arr[idx % arr.length];
}

/**
 * Generates the 10-Level Ascending Inter-Region Atlas ("Atlas of Realms").
 * Shortened from 20 to 10 Realms (9 Elemental Kings + Level 10: The Omniking)
 * targeting ~30 minutes for a full run!
 */
export function generateRegionAtlas(maxLevels = 10): RegionNode[] {
  const seed = Math.floor(Math.random() * 1000);
  const elements: Array<'fire' | 'ice' | 'lightning'> = ['fire', 'ice', 'lightning'];
  const elCounts: Record<'fire' | 'ice' | 'lightning', number> = {
    fire: 0,
    ice: 0,
    lightning: 0,
  };

  const byLevel: RegionNode[][] = [];
  const all: RegionNode[] = [];

  for (let level = 1; level <= maxLevels; level++) {
    const levelNodes: RegionNode[] = [];

    if (level === 1) {
      const el = elements[seed % 3];
      const idx = elCounts[el]++;
      const meta = KING_ELEMENT_META[el];
      levelNodes.push({
        id: `r1_0`,
        level: 1,
        lane: 1,
        name: pick(meta.regions, seed + idx),
        element: el,
        kingName: pick(meta.kings, seed + idx),
        nextIds: [],
        cleared: false,
      });
    } else if (level === maxLevels) {
      const meta = KING_ELEMENT_META.omni;
      levelNodes.push({
        id: `r${level}_0`,
        level,
        lane: 1,
        name: meta.regions[0],
        element: 'omni',
        kingName: meta.kings[0],
        nextIds: [],
        cleared: false,
      });
    } else {
      const isThree = level % 2 === 1 && level < maxLevels - 1;
      const lanes = isThree ? [0, 1, 2] : [0, 2];
      lanes.forEach((lane, i) => {
        const el = elements[(seed + level + i) % 3];
        const idx = elCounts[el]++;
        const meta = KING_ELEMENT_META[el];
        levelNodes.push({
          id: `r${level}_${i}`,
          level,
          lane,
          name: pick(meta.regions, seed + idx),
          element: el,
          kingName: pick(meta.kings, seed + idx),
          nextIds: [],
          cleared: false,
        });
      });
    }

    byLevel.push(levelNodes);
    all.push(...levelNodes);
  }

  for (let i = 0; i < byLevel.length - 1; i++) {
    const curr = byLevel[i];
    const next = byLevel[i + 1];

    if (curr.length === 1) {
      curr[0].nextIds = next.map((n) => n.id);
    } else if (next.length === 1) {
      curr.forEach((c) => {
        c.nextIds = [next[0].id];
      });
    } else {
      curr.forEach((c) => {
        const targets = next.filter((n) => Math.abs(n.lane - c.lane) <= 1);
        c.nextIds = (targets.length > 0 ? targets : [next[0]]).map((n) => n.id);
      });
      next.forEach((n) => {
        const hasIncoming = curr.some((c) => c.nextIds.includes(n.id));
        if (!hasIncoming) {
          const closest = [...curr].sort(
            (a, b) => Math.abs(a.lane - n.lane) - Math.abs(b.lane - n.lane)
          )[0];
          closest.nextIds.push(n.id);
        }
      });
    }
  }

  return all;
}

export function getAvailableRegionIds(state: CampaignState): Set<string> {
  const available = new Set<string>();
  const current = state.regionAtlas.find((r) => r.id === state.currentRegionId);
  if (!current) {
    const first = state.regionAtlas.find((r) => r.level === 1);
    if (first) available.add(first.id);
    return available;
  }
  for (const nid of current.nextIds) {
    available.add(nid);
  }
  return available;
}

interface TierNodeSpec {
  lane: number;
  type: NodeType;
  townTheme: TownTheme;
  dragonElement?: DragonElement;
}

/**
 * Generates a branching Kingdom Map per Region based on difficulty tier length:
 * - Easy (`totalTiers = 3`): 2 towns + King's Castle = 3 battles per King!
 * - Normal (`totalTiers = 5`): 4 towns + King's Castle = 5 battles per King!
 * - Hard (`totalTiers = 7`): 6 towns + King's Castle = 7 battles per King!
 * - Realm Levels 1 & 2 start with a Neutral non-magical village at Tier 0; all subsequent towns are magical.
 * - Realm Level 3+ starts magical right away.
 */
export function generateKingdomMap(
  kingElement: KingElement = 'fire',
  kingName = 'King Ignar the Scorched',
  realmLevel = 1,
  totalTiers: 3 | 5 | 7 = 5
): CampaignNode[] {
  const seed = Math.floor(Math.random() * 1000);
  const nodes: CampaignNode[] = [];

  const primaryEl: DragonElement =
    kingElement === 'ice' ? 'ice' : kingElement === 'lightning' ? 'lightning' : 'fire';
  const secondaryEl: DragonElement =
    primaryEl === 'fire' ? 'ice' : primaryEl === 'ice' ? 'lightning' : 'fire';
  const tertiaryEl: DragonElement =
    primaryEl === 'lightning' ? 'ice' : secondaryEl === 'ice' ? 'lightning' : 'ice';

  // First town of the first two Realm Levels is a neutral non-magical village; all subsequent towns are magical!
  const firstTheme: TownTheme =
    realmLevel <= 2 ? 'neutral' : realmLevel % 2 === 1 ? 'forest' : 'mountain';
  const easyCenterTheme: TownTheme =
    realmLevel % 4 === 0 ? 'cave' : realmLevel % 4 === 1 ? 'plains' : realmLevel % 4 === 2 ? 'mountain' : 'forest';
  const hasRareDragonLair = shouldRealmHaveDragonLair(realmLevel, totalTiers);

  const tierSpecs: TierNodeSpec[][] =
    totalTiers === 3
      ? [
          // Easy (3-Tier): Entry -> Magical / Rare Dragon Lair / Mountain-Forest-Cave choice -> Castle
          [{ lane: 1, type: 'graveyard', townTheme: firstTheme }],
          [
            hasRareDragonLair
              ? { lane: 0, type: 'dragon_lair', townTheme: primaryEl, dragonElement: primaryEl }
              : { lane: 0, type: 'foundry', townTheme: primaryEl },
            { lane: 1, type: 'foundry', townTheme: easyCenterTheme },
            { lane: 2, type: 'shrine', townTheme: 'temple' },
          ],
          [{ lane: 1, type: 'castle', townTheme: kingElement }],
        ]
      : totalTiers === 7
        ? [
            // Hard (7-Tier): Deep gauntlet with Goblin Caves, Mountain strongholds, Treasuries, Foundries & at most 1 rare Dragon Lair!
            [{ lane: 1, type: 'graveyard', townTheme: firstTheme }],
            [
              { lane: 0, type: 'graveyard', townTheme: 'forest' },
              { lane: 1, type: 'foundry', townTheme: 'mountain' },
              { lane: 2, type: 'shrine', townTheme: 'temple' },
            ],
            [
              { lane: 0, type: 'foundry', townTheme: primaryEl },
              { lane: 1, type: 'treasury', townTheme: 'cave' },
              { lane: 2, type: 'graveyard', townTheme: secondaryEl },
            ],
            [
              { lane: 0, type: 'foundry', townTheme: primaryEl },
              { lane: 1, type: 'graveyard', townTheme: 'plains' },
              { lane: 2, type: 'graveyard', townTheme: tertiaryEl },
            ],
            [
              { lane: 0, type: 'shrine', townTheme: 'temple' },
              { lane: 1, type: 'treasury', townTheme: primaryEl },
              hasRareDragonLair
                ? { lane: 2, type: 'dragon_lair', townTheme: secondaryEl, dragonElement: secondaryEl }
                : { lane: 2, type: 'foundry', townTheme: secondaryEl },
            ],
            [
              { lane: 0, type: 'treasury', townTheme: tertiaryEl },
              { lane: 2, type: 'foundry', townTheme: 'mountain' },
            ],
            [{ lane: 1, type: 'castle', townTheme: kingElement }],
          ]
        : [
            // Normal (5-Tier): 4 towns + King's Castle (includes Goblin Cave, Mountain, Forest, Temple & Elemental towns!)
            [{ lane: 1, type: 'graveyard', townTheme: firstTheme }],
            [
              { lane: 0, type: 'graveyard', townTheme: 'forest' },
              { lane: 1, type: 'foundry', townTheme: 'mountain' },
              { lane: 2, type: 'shrine', townTheme: 'temple' },
            ],
            [
              { lane: 0, type: 'foundry', townTheme: primaryEl },
              { lane: 1, type: 'treasury', townTheme: 'cave' },
              { lane: 2, type: 'treasury', townTheme: 'temple' },
            ],
            [
              hasRareDragonLair
                ? { lane: 0, type: 'dragon_lair', townTheme: tertiaryEl, dragonElement: tertiaryEl }
                : { lane: 0, type: 'treasury', townTheme: tertiaryEl },
              { lane: 2, type: 'foundry', townTheme: 'plains' },
            ],
            [{ lane: 1, type: 'castle', townTheme: kingElement }],
          ];

  const lastTierIdx = tierSpecs.length - 1;
  const byTier: CampaignNode[][] = [];
  const themeCounters: Record<TownTheme, number> = {
    neutral: 0,
    mountain: 0,
    cave: 0,
    plains: 0,
    fire: 0,
    ice: 0,
    lightning: 0,
    temple: 0,
    forest: 0,
    omni: 0,
  };
  const bossCounters: Record<NodeType, number> = {
    graveyard: 0,
    shrine: 0,
    foundry: 0,
    treasury: 0,
    dragon_lair: 0,
    castle: 0,
  };
  const dragonCounters: Record<DragonElement, number> = {
    fire: 0,
    ice: 0,
    lightning: 0,
  };

  tierSpecs.forEach((specList, tier) => {
    const tierNodes: CampaignNode[] = [];
    specList.forEach((spec, idx) => {
      const id = `t${tier}_n${idx}`;
      let name: string;
      let bossName: string;

      if (spec.type === 'dragon_lair') {
        const el = spec.dragonElement ?? 'fire';
        const dIdx = dragonCounters[el]++;
        const dMeta = DRAGON_ELEMENT_META[el];
        name = pick(dMeta.lairs, seed + dIdx);
        bossName = pick(dMeta.bosses, seed + dIdx);
      } else if (spec.type === 'castle') {
        name = kingElement === 'omni' ? 'The Eternal Throne' : "King's Citadel";
        bossName = kingName;
      } else {
        const tIdx = themeCounters[spec.townTheme]++;
        const bIdx = bossCounters[spec.type]++;
        name = pick(THEME_TOWN_NAMES[spec.townTheme], seed + tIdx);
        bossName =
          spec.townTheme === 'cave'
            ? pick(
                ['Goblin King Grishnak', 'Warchief Bogjaw', 'Goblin King Rottooth', 'Ironaxe Snarlfang'],
                seed + tIdx
              )
            : spec.townTheme === 'plains'
              ? pick(
                  ['King Mufar, Mane of the Dust Bowl', 'Sovereign Simbar, Plains Tyrant', 'High-Mane Kovu the Swift', 'Lion King Scarfang'],
                  seed + tIdx
                )
              : pick(BOSS_NAMES[spec.type], seed + bIdx);
      }

      const evPick = pickSpecialEventForNode({
        tier,
        lastTierIdx,
        lane: spec.lane,
        nodeType: spec.type,
        townTheme: spec.townTheme,
        realmLevel,
        seed,
      });
      if (evPick.event === 'arcane_uprising') {
        bossName = pick(ARCHMAGE_BOSS_NAMES, seed + tier + idx);
      } else if (evPick.event === 'rival_necromancer') {
        bossName = pick(RIVAL_NECRO_BOSS_NAMES, seed + tier + idx);
      } else if (evPick.event === 'forest_squirrels') {
        bossName = pick(SQUIRREL_KING_BOSS_NAMES, seed + tier + idx);
      } else if (evPick.event === 'two_headed_ogre') {
        bossName = pick(TWO_HEADED_OGRE_BOSS_NAMES, seed + tier + idx);
      } else if (evPick.event === 'hill_giant_king') {
        bossName = pick(HILL_GIANT_KING_BOSS_NAMES, seed + tier + idx);
      }

      const node: CampaignNode = {
        id,
        tier,
        lane: spec.lane,
        type: spec.type,
        townTheme: spec.townTheme,
        dragonElement: spec.dragonElement,
        kingElement: spec.type === 'castle' ? kingElement : undefined,
        specialEvent: evPick.event,
        specialEventDragonElement: evPick.dragonElement,
        name,
        nextIds: [],
        cleared: false,
        modifier:
          tier > 0 && tier < lastTierIdx && spec.type !== 'dragon_lair'
            ? pick(MODIFIERS, seed + tier + idx)
            : undefined,
        bossName,
      };
      tierNodes.push(node);
      nodes.push(node);
    });
    byTier.push(tierNodes);
  });

  // Post-pass: guarantee at least one mid-tier special event per region so players reliably see them
  const midTierNodes = nodes.filter((n) => n.tier >= 1 && n.tier < lastTierIdx);
  const hasMidTierEvent = midTierNodes.some((n) => Boolean(n.specialEvent));
  if (!hasMidTierEvent) {
    const eligible = midTierNodes.filter(
      (n) =>
        n.type !== 'dragon_lair' &&
        n.type !== 'castle' &&
        (n.townTheme === 'temple' ||
          n.townTheme === 'forest' ||
          n.townTheme === 'cave' ||
          n.townTheme === 'mountain' ||
          n.townTheme === 'fire' ||
          n.townTheme === 'ice' ||
          n.townTheme === 'lightning')
    );
    if (eligible.length > 0) {
      const chosen = pick(eligible, seed + realmLevel);
      if (chosen.townTheme === 'temple') {
        chosen.specialEvent = 'arcane_uprising';
        chosen.bossName = pick(ARCHMAGE_BOSS_NAMES, seed + chosen.tier + chosen.lane);
      } else if (chosen.townTheme === 'forest') {
        chosen.specialEvent = 'forest_squirrels';
        chosen.bossName = pick(SQUIRREL_KING_BOSS_NAMES, seed + chosen.tier + chosen.lane);
      } else if (chosen.townTheme === 'cave') {
        chosen.specialEvent = 'two_headed_ogre';
        chosen.bossName = pick(TWO_HEADED_OGRE_BOSS_NAMES, seed + chosen.tier + chosen.lane);
      } else if (chosen.townTheme === 'mountain') {
        chosen.specialEvent = 'hill_giant_king';
        chosen.bossName = pick(HILL_GIANT_KING_BOSS_NAMES, seed + chosen.tier + chosen.lane);
      } else {
        // Keep Dragon Intrusions rare: fall back to Rival Necromancer instead of forcing a Dragon Event!
        chosen.specialEvent = 'rival_necromancer';
        chosen.bossName = pick(RIVAL_NECRO_BOSS_NAMES, seed + chosen.tier + chosen.lane);
      }
    }
  }

  // Wire branching connections
  for (let t = 0; t < byTier.length - 1; t++) {
    const curr = byTier[t];
    const next = byTier[t + 1];

    if (curr.length === 1) {
      curr[0].nextIds = next.map((n) => n.id);
    } else if (next.length === 1) {
      curr.forEach((c) => {
        c.nextIds = [next[0].id];
      });
    } else {
      curr.forEach((c) => {
        const targets = next.filter((n) => Math.abs(n.lane - c.lane) <= 1);
        c.nextIds = (targets.length > 0 ? targets : [next[0]]).map((n) => n.id);
      });
      next.forEach((n) => {
        const hasIncoming = curr.some((c) => c.nextIds.includes(n.id));
        if (!hasIncoming) {
          const closest = [...curr].sort(
            (a, b) => Math.abs(a.lane - n.lane) - Math.abs(b.lane - n.lane)
          )[0];
          closest.nextIds.push(n.id);
        }
      });
    }
  }

  // Assign at most ONE hidden Treasure Chest per King's Domain / Region!
  const chestNodeId = pickRegionChestNodeId(nodes, seed + realmLevel);
  if (chestNodeId) {
    const chestNode = nodes.find((n) => n.id === chestNodeId);
    if (chestNode) chestNode.hasTreasureChest = true;
  }

  return nodes;
}

export function createInitialCampaignState(
  mode: GameMode,
  difficulty: Difficulty = 'standard',
  talents?: TalentRanks,
  saveSlot = 0,
  playerName?: string
): CampaignState {
  const heroName = resolvePlayerCharacterName(playerName);
  const allSpells: SpellId[] = ['magic_missile', 'firestorm', 'frost_nova', 'chain_lightning'];
  const baseLevels: Record<SpellId, number> = {
    magic_missile: 1,
    firestorm: 1,
    frost_nova: 1,
    chain_lightning: 1,
  };

  if (mode === 'skirmish') {
    const skState: CampaignState = {
      mode: 'skirmish',
      difficulty: 'standard',
      saveSlot,
      playerName: heroName,
      totalTiers: 1,
      realmLevel: 1,
      maxRealmLevels: 10,
      regionAtlas: [],
      currentRegionId: null,
      activeRegionName: 'Skirmish Arena',
      activeKingElement: 'fire',
      activeKingName: 'King Ignar',
      nodes: [],
      currentNodeId: null,
      lastClearedTier: -1,
      royalGold: 0,
      stolenGold: 0,
      skeletonCap: 35,
      startingSkeletons: 20,
      unlockedSpells: [...allSpells],
      spellLevels: { ...baseLevels },
      homingLevel: 0,
      spellPower: 1,
      maxHpBonus: 20,
      manaRegenBonus: 2,
      maxManaBonus: 0,
      shieldDurationBonus: 0,
      shieldHpBonus: 0,
      hpRegen: 1.5,
      soulSiphonHeal: 2,
      talents: createEmptyTalents(),
      moveSpeedMult: 1,
      critChance: 0,
      cooldownMult: 1,
      armorBonus: 0,
      maxLieutenantsBonus: 0,
      golems: [],
      dragons: [],
      apprentices: [
        {
          id: 'skirmish_app_fire',
          element: 'fire',
          name: 'Pyre Cultist',
          hp: UNIT_STATS.apprentice_fire.maxHp,
          maxHp: UNIT_STATS.apprentice_fire.maxHp,
        },
      ],
      squirrelKings: [],
      zombieKings: [],
      conqueredCount: 0,
      kingsSlain: 0,
      dragonsSlain: 0,
      totalKills: 0,
      corpsesRaised: 0,
      totalDamageDealt: 0,
      runTimeSeconds: 0,
      conqueredRegions: [],
      runes: [],
      chestSpawnedInRegion: false,
      endlessFloor: 1,
      lastEndlessChestFloor: 0,
    };
    if (talents) applyTalentsToCampaignState(skState, talents);
    return skState;
  }

  const atlas = generateRegionAtlas(10);
  const firstRegion = atlas[0];
  const isEasy = difficulty === 'easy';
  const isHard = difficulty === 'hard';
  const totalTiers: 3 | 5 | 7 = isEasy ? 3 : isHard ? 7 : 5;

  const state: CampaignState = {
    mode,
    difficulty,
    saveSlot,
    playerName: heroName,
    totalTiers,
    realmLevel: 1,
    maxRealmLevels: 10,
    regionAtlas: atlas,
    currentRegionId: firstRegion.id,
    activeRegionName: firstRegion.name,
    activeKingElement: firstRegion.element,
    activeKingName: firstRegion.kingName,
    nodes: generateKingdomMap(firstRegion.element, firstRegion.kingName, 1, totalTiers),
    currentNodeId: null,
    lastClearedTier: -1,
    royalGold: ROYAL_GOLD_ACCRUAL[difficulty].regionStart,
    stolenGold: isEasy ? 50 : isHard ? 15 : 25,
    skeletonCap: isEasy ? 22 : isHard ? 12 : 15,
    startingSkeletons: isEasy ? 12 : isHard ? 5 : 7,
    unlockedSpells: [...allSpells],
    spellLevels: { ...baseLevels },
    homingLevel: 0,
    spellPower: isEasy ? 1.15 : isHard ? 0.95 : 1.0,
    maxHpBonus: isEasy ? 45 : isHard ? -15 : 0,
    manaRegenBonus: isEasy ? 3.5 : isHard ? -1 : 0,
    maxManaBonus: isEasy ? 30 : 0,
    shieldDurationBonus: 0,
    shieldHpBonus: isEasy ? 45 : 0,
    hpRegen: isEasy ? 2.2 : isHard ? 0.2 : 0.6,
    soulSiphonHeal: isEasy ? 4 : isHard ? 1 : 2,
    talents: createEmptyTalents(),
    moveSpeedMult: 1,
    critChance: 0,
    cooldownMult: 1,
    armorBonus: 0,
    maxLieutenantsBonus: 0,
    golems: [],
    dragons: [],
    apprentices: [],
    squirrelKings: [],
    zombieKings: [],
    conqueredCount: 0,
    kingsSlain: 0,
    dragonsSlain: 0,
    totalKills: 0,
    corpsesRaised: 0,
    totalDamageDealt: 0,
    runTimeSeconds: 0,
    conqueredRegions: [],
    runes: [],
    chestSpawnedInRegion: false,
  };
  if (talents) applyTalentsToCampaignState(state, talents);
  return state;
}

export function enterRegion(state: CampaignState, region: RegionNode): void {
  state.currentRegionId = region.id;
  state.realmLevel = region.level;
  state.activeRegionName = region.name;
  state.activeKingElement = region.element;
  state.activeKingName = region.kingName;
  state.currentNodeId = null;
  state.lastClearedTier = -1;
  state.chestSpawnedInRegion = false;
  state.royalGold = ROYAL_GOLD_ACCRUAL[state.difficulty].regionStart;

  state.golems.forEach((g) => {
    g.hp = g.maxHp;
  });
  state.dragons.forEach((d) => {
    d.hp = d.maxHp;
  });
  state.apprentices.forEach((a) => {
    a.hp = a.maxHp;
  });
  (state.squirrelKings ?? []).forEach((sk) => {
    sk.hp = sk.maxHp;
  });
  (state.zombieKings ?? []).forEach((zk) => {
    zk.hp = zk.maxHp;
  });
  state.startingSkeletons = Math.min(
    state.skeletonCap,
    Math.max(state.startingSkeletons, Math.ceil(state.skeletonCap * 0.75))
  );

  const tiers: 3 | 5 | 7 = state.totalTiers === 3 ? 3 : state.totalTiers === 7 ? 7 : 5;
  state.nodes = generateKingdomMap(region.element, region.kingName, region.level, tiers);
}

export function getAvailableNodeIds(state: CampaignState): Set<string> {
  const available = new Set<string>();
  if (state.lastClearedTier < 0) {
    const first = state.nodes.find((n) => n.tier === 0);
    if (first) available.add(first.id);
    return available;
  }

  const lastNode = state.nodes.find((n) => n.id === state.currentNodeId);
  if (lastNode) {
    for (const nextId of lastNode.nextIds) {
      available.add(nextId);
    }
  }
  return available;
}

function makeSpellUpgradeOption(spellId: SpellId, state: CampaignState, bonusTag?: string): RewardOption {
  const def = SPELL_DEFS[spellId];
  const curTier = state.spellLevels[spellId] ?? 1;

  if (curTier >= 3) {
    return {
      id: `mastery_${spellId}`,
      icon: def.icon,
      title: `${def.name} Mastery (+25% Power)`,
      description: `${def.name} is already Tier III! Empower all spells with +25% Spell Power and +4 Mana/sec regeneration.`,
      tag: bonusTag ?? 'Max Tier Mastery',
      apply: (s) => {
        s.spellPower += 0.25;
        s.manaRegenBonus += 4;
      },
    };
  }

  const nextTier = curTier + 1;
  const curDmg = getSpellDisplayDamage(spellId, curTier, state.spellPower);
  const nextSpec = getSpellTierSpec(spellId, nextTier);
  const nextDmg = getSpellDisplayDamage(spellId, nextTier, state.spellPower);

  return {
    id: `upgrade_${spellId}_t${nextTier}`,
    icon: def.icon,
    title: `${nextSpec.tierName} (Tier ${ROMAN_TIER[curTier]} → ${ROMAN_TIER[nextTier]})`,
    description: `Power ${curDmg} → ${nextDmg}. ${nextSpec.summary}.`,
    tag: bonusTag ?? `Upgrade ${def.shortName} · Tier ${ROMAN_TIER[nextTier]}`,
    apply: (s) => {
      s.spellLevels[spellId] = Math.min(3, (s.spellLevels[spellId] ?? 1) + 1);
    },
  };
}

function makeShieldUpgradeOption(state: CampaignState): RewardOption {
  const rank = state.talents?.talent_shield ?? 0;
  const curShieldHp = computeBoneShieldMaxHp(state.maxHpBonus, state.shieldHpBonus, rank);
  const nextShieldHp = computeBoneShieldMaxHp(state.maxHpBonus, state.shieldHpBonus + 65, rank);
  return {
    id: 'shield_upgrade',
    icon: '🦴',
    title: 'Fortified Bone Aegis (+65 Shield HP)',
    description: `Reinforces Bone Shield (${curShieldHp} → ${nextShieldHp} Shield HP) until broken and grants +1 Armor.`,
    tag: 'Shield Upgrade',
    apply: (s) => {
      s.shieldHpBonus += 65;
      s.armorBonus += 1;
    },
  };
}

function makeManaRegenOption(state: CampaignState): RewardOption {
  const curRate = Math.round(11 + state.manaRegenBonus);
  return {
    id: 'mana_wellspring',
    icon: '💧',
    title: 'Arcane Wellspring (+6 Mana/s)',
    description: `Accelerates mana regeneration (${curRate} → ${curRate + 6} Mana/sec) and increases Max Mana by +25.`,
    tag: 'Faster Mana Regen',
    apply: (s) => {
      s.manaRegenBonus += 6;
      s.maxManaBonus += 25;
    },
  };
}

function makeHomingMissileOption(state: CampaignState): RewardOption {
  const lvl = state.homingLevel ?? 0;
  if (lvl === 0) {
    return {
      id: 'missile_homing_1',
      icon: '🎯',
      title: 'Seeker Soulbolts (Homing Missiles)',
      description:
        'Magic Missiles automatically lock onto nearby foes and curve through the air to strike them.',
      tag: 'Magic Missile Upgrade',
      apply: (s) => {
        s.homingLevel = 1;
      },
    };
  }
  return {
    id: 'missile_homing_2',
    icon: '🎯',
    title: 'Relentless Seekers (Homing II)',
    description:
      'Sharpens Magic Missile homing lock-on range & turn speed, plus grants +18% global Spell Power.',
    tag: 'Homing Mastery',
    apply: (s) => {
      s.homingLevel = Math.min(2, (s.homingLevel ?? 1) + 1);
      s.spellPower += 0.18;
    },
  };
}

function makeGolemOption(variant: GolemVariant, bossName: string): RewardOption {
  const titles: Record<GolemVariant, string> = {
    clay: 'Forge Clay Golem',
    stone: 'Forge Stone Golem',
    blood: 'Forge Blood Golem',
  };
  const icons: Record<GolemVariant, string> = {
    clay: '🗿',
    stone: '⛰',
    blood: '🩸',
  };
  const descs: Record<GolemVariant, string> = {
    clay: `Bind ${bossName}'s essence into a massive Clay Golem (340 HP). Periodically taunts nearby defenders off your skeletons.`,
    stone: `Bind ${bossName}'s essence into a Stone Golem (280 HP). Unleashes seismic AoE slams that stun surrounding enemies.`,
    blood: `Bind ${bossName}'s essence into a Blood Golem (240 HP). High melee DPS with vampiric life-leech on every strike.`,
  };
  const statKey = variant === 'clay' ? 'golem_clay' : variant === 'stone' ? 'golem_stone' : 'golem_blood';

  return {
    id: `golem_${variant}`,
    icon: icons[variant],
    title: titles[variant],
    description: descs[variant],
    tag: 'Persistent Lieutenant',
    apply: (state) => {
      const maxHp = UNIT_STATS[statKey].maxHp;
      state.golems.push({
        id: `golem_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        variant,
        name:
          variant === 'clay'
            ? 'Clay Colossus'
            : variant === 'stone'
              ? 'Stone Monolith'
              : 'Blood Reaver',
        hp: maxHp,
        maxHp,
        infusion: bossName,
      });
    },
  };
}

function makeRegenPassiveOption(): RewardOption {
  return {
    id: 'undying_regen',
    icon: '💚',
    title: 'Undying Regeneration',
    description:
      'City passive upgrade: +2.5 HP/sec regeneration for your Necromancer & Lieutenants (+1.0 HP/sec to Skeletons), +1 HP Soul Siphon on kill, and +25 Max HP.',
    tag: 'Passive Regeneration',
    apply: (s) => {
      s.hpRegen += 2.5;
      s.soulSiphonHeal += 1;
      s.maxHpBonus += 25;
    },
  };
}

function makeApprenticeOption(
  element: DragonElement,
  townName: string,
  state: CampaignState
): RewardOption {
  const meta: Record<
    DragonElement,
    { icon: string; name: string; spellText: string; statKey: 'apprentice_fire' | 'apprentice_ice' | 'apprentice_lightning' }
  > = {
    fire: {
      icon: '🔥',
      name: 'Pyre Cultist',
      spellText: 'casts basic Firestorm blasts that ignite enemies (+20% damage taken)',
      statKey: 'apprentice_fire',
    },
    ice: {
      icon: '❄',
      name: 'Frost Cultist',
      spellText: 'casts basic Blizzard Nova zones that chill enemy speed & attacks',
      statKey: 'apprentice_ice',
    },
    lightning: {
      icon: '⚡',
      name: 'Storm Cultist',
      spellText: 'casts basic Chain Lightning arcs across 4 enemies from range',
      statKey: 'apprentice_lightning',
    },
  };
  const m = meta[element];

  // Keep Cultist Mage Apprentices capped (4 base + Grand Conjuration talent bonus)
  const maxApprentices = 4 + (state.maxLieutenantsBonus ?? 0);
  if (state.apprentices.length >= maxApprentices) {
    return {
      id: `empower_cultists_${element}`,
      icon: m.icon,
      title: `Cultist Circle Rite (+45 HP & +15% Power)`,
      description: `Your coven is at full strength (${maxApprentices} Cultist Apprentices). Empower all recruited Cultists with +45 Max HP, full heal, and +15% Spell Power.`,
      tag: 'Coven Mastery',
      apply: (s) => {
        s.apprentices.forEach((a) => {
          a.maxHp += 45;
          a.hp = a.maxHp;
        });
        s.spellPower += 0.15;
      },
    };
  }

  const maxHp = Math.round(UNIT_STATS[m.statKey].maxHp * (1 + (state.talents?.talent_command ?? 0) * 0.18));
  return {
    id: `recruit_apprentice_${element}`,
    icon: `${m.icon}🧙`,
    title: `Recruit ${m.name} Apprentice`,
    description: `Recruit a robed Cultist Mage from ${townName} (${maxHp} HP). Attacks from afar and ${m.spellText}. Top tier of your horde hierarchy.`,
    tag: `Mage Apprentice (${state.apprentices.length + 1}/${maxApprentices})`,
    apply: (s) => {
      s.apprentices.push({
        id: `app_${element}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        element,
        name: m.name,
        hp: maxHp,
        maxHp,
      });
    },
  };
}

/**
 * Every Dragon defeat presents a fateful choice:
 * 1) Tame the fallen wyrm as a colossal persistent Undead Dragon Lieutenant (larger & stronger than Golems!)
 * 2) Consume its heart for a Rare Elemental Hoard Reward (Spell Tier Up + Spell Power + Gold + Max HP).
 */
export function buildDragonChoiceRewards(node: CampaignNode, state: CampaignState): RewardOption[] {
  const el: DragonElement = node.dragonElement ?? 'fire';
  const dMeta = DRAGON_ELEMENT_META[el];
  const statKey =
    el === 'fire'
      ? 'ally_dragon_fire'
      : el === 'ice'
        ? 'ally_dragon_ice'
        : 'ally_dragon_lightning';
  const baseHp = Math.round(UNIT_STATS[statKey].maxHp * (1 + (state.talents?.talent_command ?? 0) * 0.18));
  const maxDragons = 2 + Math.floor((state.maxLieutenantsBonus ?? 0) / 2);
  const breathText =
    el === 'fire'
      ? 'triple-cone Fire Breath & Burn'
      : el === 'ice'
        ? 'wide Glacial Blizzard Breath'
        : 'Storm Lightning Breath strikes';

  const tameOption: RewardOption =
    state.dragons.length < maxDragons
      ? {
          id: `tame_dragon_${el}`,
          icon: `${dMeta.icon}🐉`,
          title: `Tame ${node.bossName} (Dragon Lieutenant)`,
          description: `Tame and bind this fallen wyrm as a massive persistent Undead Dragon Lieutenant (${baseHp} HP, larger & far deadlier than Golems) with melee cleave and ${breathText}!`,
          tag: `Tame Lieutenant (${state.dragons.length + 1}/${maxDragons})`,
          apply: (s) => {
            s.dragons.push({
              id: `ally_dragon_${el}_${Date.now()}`,
              element: el,
              name: `Undead ${node.bossName.split(',')[0]}`,
              hp: baseHp,
              maxHp: baseHp,
              damageBonus: 0,
            });
          },
        }
      : {
          id: `tame_ascend_dragons_${el}`,
          icon: `${dMeta.icon}🐉`,
          title: `Tame & Empower Your Dragons`,
          description: `Channel ${node.bossName}'s bound spirit into your tamed Undead Dragons: permanently +220 Max HP, +14 Breath/Claw Damage, and full heal to all Dragon Lieutenants!`,
          tag: 'Tame Ascension',
          apply: (s) => {
            s.dragons.forEach((d) => {
              d.maxHp += 220;
              d.hp = d.maxHp;
              d.damageBonus += 14;
            });
          },
        };

  const spellOpt = makeSpellUpgradeOption(dMeta.spellId, state, `💎 Consume Dragon Hoard`);
  const origApply = spellOpt.apply;
  const consumeOption: RewardOption = {
    id: `consume_dragon_${el}`,
    icon: '💎',
    title: `Consume for Rare Reward: ${spellOpt.title}`,
    description: `Consume ${node.bossName}'s heart and essence! ${spellOpt.description} PLUS +18% Global Spell Power, +75g Stolen Gold, and +35 Max HP.`,
    tag: `Consume · +75g & +18% Power`,
    apply: (s) => {
      origApply(s);
      s.spellPower += 0.18;
      s.stolenGold += 75;
      s.maxHpBonus += 35;
    },
  };

  return [tameOption, consumeOption];
}

function getUpgradeableSpells(state: CampaignState, exclude?: SpellId): SpellId[] {
  return SPELL_ORDER.filter((id) => id !== exclude && (state.spellLevels[id] ?? 1) < 3);
}

/**
 * Guaranteed thematic reward tailored to the conquered town's theme!
 */
function makeThematicReward(node: CampaignNode, state: CampaignState): RewardOption {
  switch (node.townTheme) {
    case 'fire':
      return makeSpellUpgradeOption('firestorm', state, '🔥 Fire Town Boon');
    case 'ice':
      return makeSpellUpgradeOption('frost_nova', state, '❄ Ice Town Boon');
    case 'lightning':
      return makeSpellUpgradeOption('chain_lightning', state, '⚡ Storm Town Boon');
    case 'forest':
      return makeSpellUpgradeOption('magic_missile', state, '🌲 Forest Town Boon');
    case 'temple':
      return makeManaRegenOption(state);
    case 'mountain':
      return {
        id: 'mountain_ossuary',
        icon: '⛰',
        title: 'Alpine Ossuary (+4 Cap & +2 Armor)',
        description:
          'Claim the highland cairns. +4 Max Skeleton Cap, begin every battle with +3 raised skeletons, and gain +2 Necromancer Armor.',
        tag: 'Mountain Town',
        apply: (s) => {
          s.skeletonCap += 4;
          s.startingSkeletons = Math.min(s.skeletonCap, s.startingSkeletons + 3);
          s.armorBonus += 2;
        },
      };
    case 'cave':
      return {
        id: 'cave_goblin_gold_hoard',
        icon: '🪙',
        title: "Goblin King's Treasure Hoard (+250g)",
        description:
          'Plunder the Goblin King’s mountain of stolen cavern gold: +250 Stolen Gold for the Dark Market, -15% Royal Gold Pool, and +4 Skeleton Cap!',
        tag: '🕳 Cavern Hoard · Huge Gold',
        apply: (s) => {
          s.stolenGold += 250;
          s.royalGold = Math.max(0, s.royalGold - 15);
          s.skeletonCap += 4;
          s.startingSkeletons = Math.min(s.skeletonCap, s.startingSkeletons + 3);
        },
      };
    case 'plains':
      return {
        id: 'plains_lion_sovereign_boon',
        icon: '🦁',
        title: "Lion King's Pride Standard (+Horde & Vitality)",
        description:
          'Claim the Lion King’s golden mane banner: +6 Skeleton Cap (+4 starting skeletons), +15% Spell Power, and +25 Max HP.',
        tag: '🦁 Dust Bowl Savanna Boon',
        apply: (s) => {
          s.skeletonCap += 6;
          s.startingSkeletons = Math.min(s.skeletonCap, s.startingSkeletons + 4);
          s.spellPower = +(s.spellPower + 0.15).toFixed(2);
          s.maxHpBonus += 25;
        },
      };
    case 'neutral':
    default:
      return {
        id: 'grave_cap',
        icon: '💀',
        title: 'Village Ossuary (+10 Skeleton Cap)',
        description:
          'Claim the village graveyard. +10 Max Skeleton Cap and begin every battle with +6 raised skeletons.',
        tag: '🏘 Village Boon',
        apply: (s) => {
          s.skeletonCap += 10;
          s.startingSkeletons = Math.min(s.skeletonCap, s.startingSkeletons + 6);
        },
      };
  }
}

export function buildKingSlayRewards(state: CampaignState): RewardOption[] {
  const meta = KING_ELEMENT_META[state.activeKingElement];
  const spellId = meta.spellId ?? 'firestorm';
  const primary = makeSpellUpgradeOption(spellId, state, `${meta.icon} Sovereign Crown Boon`);
  const origApply = primary.apply;
  primary.apply = (s) => {
    origApply(s);
    s.spellPower += 0.2;
    s.maxHpBonus += 35;
  };
  primary.description += ' Also grants +20% Spell Power and +35 Max HP.';

  // Chosen Reward: Bind the defeated Sovereign King as a persistent Zombified King Lieutenant!
  const allyKind = mapKingElementToAllyZombieKind(state.activeKingElement);
  const cmdScale = 1 + (state.talents?.talent_command ?? 0) * 0.18;
  const baseKingHp = Math.round(UNIT_STATS[allyKind].maxHp * cmdScale);
  const rawKingName = state.activeKingName || meta.label;
  const zombieName = rawKingName.startsWith('Zombified') ? rawKingName : `Zombified ${rawKingName}`;
  const existingSameKing = (state.zombieKings ?? []).find((zk) => zk.kind === allyKind);

  const recruitZombieKing: RewardOption = existingSameKing
    ? {
        id: 'ascend_zombie_king',
        icon: '🧟👑',
        title: `Empower ${existingSameKing.name} (+220 HP & +16 DMG)`,
        description: `Infuse ${rawKingName}'s sovereign soul into your bound ${existingSameKing.name}: +220 Max HP, +16 Damage, full heal, and +6 Max Skeleton Cap.`,
        tag: 'Zombified King Mastery',
        apply: (s) => {
          if (!s.zombieKings) s.zombieKings = [];
          const target = s.zombieKings.find((zk) => zk.kind === allyKind);
          if (target) {
            target.maxHp += 220;
            target.hp = target.maxHp;
            target.damageBonus += 16;
          }
          s.skeletonCap += 6;
          s.startingSkeletons = Math.min(s.skeletonCap, s.startingSkeletons + 4);
        },
      }
    : {
        id: 'recruit_zombie_king',
        icon: '🧟👑',
        title: `Raise ${zombieName} (King Lieutenant)`,
        description: `Zombify and bind ${rawKingName} (${baseKingHp} HP) as a persistent Zombified King Lieutenant riding an undead warhorse into every battle with Necrotic Sovereign Waves!`,
        tag: 'Recruit Zombified King',
        apply: (s) => {
          if (!s.zombieKings) s.zombieKings = [];
          s.zombieKings.push({
            id: `ally_zking_${allyKind}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
            kind: allyKind,
            name: zombieName,
            hp: baseKingHp,
            maxHp: baseKingHp,
            damageBonus: 0,
          });
        },
      };

  return [
    recruitZombieKing,
    primary,
    {
      id: 'king_immortality',
      icon: '👑',
      title: 'Crown of Undying Life',
      description:
        '+3.5 HP/sec passive regeneration, +2 HP Soul Siphon on kill, +60 Bone Shield HP, +6 Mana/s, and +10 Skeleton Cap.',
      tag: 'Sovereign Vitality',
      apply: (s) => {
        s.hpRegen += 3.5;
        s.soulSiphonHeal += 2;
        s.shieldHpBonus += 60;
        s.manaRegenBonus += 6;
        s.skeletonCap += 10;
        s.startingSkeletons = Math.min(s.skeletonCap, s.startingSkeletons + 6);
      },
    },
  ];
}

/**
 * Generates 3 post-conquest reward choices.
 * ALWAYS includes at least one thematic reward matching the town's theme (e.g. Ice town -> Ice upgrade,
 * Forest -> Magic Missile, Magic Temple -> Mana Regen & Spells, plus Shield & Mana Regen upgrades!).
 */
export function buildNodeRewards(node: CampaignNode, state: CampaignState): RewardOption[] {
  const options: RewardOption[] = [];

  // 1. Always guarantee the town's primary thematic reward!
  const thematic = makeThematicReward(node, state);
  if (node.type === 'dragon_lair') {
    const origApply = thematic.apply;
    thematic.apply = (s) => {
      origApply(s);
      s.spellPower += 0.12;
    };
    thematic.description += ' Also grants +12% Spell Power from Dragon Essence.';
    thematic.tag = `🐉 Dragon Boon · ${TOWN_THEME_META[node.townTheme].icon}`;
  }
  options.push(thematic);

  // 2 & 3. Fill remaining two distinct choices based on node type & theme
  const elements: DragonElement[] = ['fire', 'ice', 'lightning'];
  const townEl: DragonElement =
    node.townTheme === 'fire' || node.townTheme === 'ice' || node.townTheme === 'lightning'
      ? node.townTheme
      : elements[(node.tier + state.realmLevel + state.conqueredCount) % 3];

  if (node.type === 'foundry') {
    const golemVariants: GolemVariant[] = ['clay', 'stone', 'blood'];
    const gChoice = golemVariants[(node.tier + state.realmLevel) % 3];
    options.push(makeGolemOption(gChoice, node.bossName));
    options.push(makeApprenticeOption(townEl, node.name, state));
  } else if (node.townTheme === 'forest') {
    // Forest: Magic Missile Upgrade (slot 1) + Homing Missiles (if not maxed) + Undying Regen / Ossuary
    if ((state.homingLevel ?? 0) < 2) {
      options.push(makeHomingMissileOption(state));
    } else {
      options.push(makeRegenPassiveOption());
    }
    options.push({
      id: 'forest_ossuary',
      icon: '💀',
      title: 'Woodland Barrow (+10 Cap)',
      description: '+10 Max Skeleton Cap and +6 starting skeletons raised from ancient forest graves.',
      tag: 'Horde Growth',
      apply: (s) => {
        s.skeletonCap += 10;
        s.startingSkeletons = Math.min(s.skeletonCap, s.startingSkeletons + 6);
      },
    });
  } else if (node.townTheme === 'temple') {
    // Magic Temple rewards Mana Regen (slot 1) + Cultist Apprentice recruitment + Treasury Heist / Spell Upgrade
    options.push(makeApprenticeOption(townEl, node.name, state));
    options.push(
      node.type === 'treasury'
        ? {
            id: 'heist_royal',
            icon: '🪙',
            title: 'Raid Royal Coffers (+100g & -24% Pool)',
            description:
              'Plunder the Crown’s tax vaults! Steal +100 Gold for the Dark Market and slash the Royal Gold Pool by 24%.',
            tag: 'Royal Heist',
            apply: (s) => {
              s.royalGold = Math.max(0, s.royalGold - 24);
              s.stolenGold += 100;
            },
          }
        : (state.homingLevel ?? 0) === 0 && node.tier >= 1
          ? makeHomingMissileOption(state)
          : makeSpellUpgradeOption(
              getUpgradeableSpells(state)[node.tier % Math.max(1, getUpgradeableSpells(state).length)] ??
                'firestorm',
              state,
              '⛩ Temple Grimoire'
            )
    );
  } else if (node.townTheme === 'neutral') {
    // Neutral Village: Ossuary (slot 1) + Cultist Apprentice recruitment + Shield Upgrade
    options.push(makeApprenticeOption(townEl, node.name, state));
    options.push(makeShieldUpgradeOption(state));
  } else if (node.townTheme === 'mountain') {
    // Mountain Town: Alpine Ossuary (slot 1) + Fortified Bone Shield + Arcane Wellspring
    options.push(makeShieldUpgradeOption(state));
    options.push(makeManaRegenOption(state));
  } else if (node.type === 'dragon_lair') {
    return buildDragonChoiceRewards(node, state);
  } else {
    options.push(makeApprenticeOption(townEl, node.name, state));
    options.push(makeRegenPassiveOption());
  }

  // Spotlight Special Event rewards while keeping 3 total options and preserving the thematic boon
  if (node.specialEvent === 'dragon_intrusion') {
    const el: DragonElement = node.specialEventDragonElement ?? 'fire';
    const elLabel = el === 'fire' ? 'Fire' : el === 'ice' ? 'Ice' : 'Storm';
    const statKey =
      el === 'fire'
        ? 'ally_dragon_fire'
        : el === 'ice'
          ? 'ally_dragon_ice'
          : 'ally_dragon_lightning';
    const baseHp = Math.round(
      UNIT_STATS[statKey].maxHp * (1 + (state.talents?.talent_command ?? 0) * 0.18)
    );
    const maxDragons = 2 + Math.floor((state.maxLieutenantsBonus ?? 0) / 2);

    const dragonEggOption: RewardOption =
      state.dragons.length < maxDragons
        ? {
            id: `dragon_egg_${el}`,
            icon: SPECIAL_EVENT_META.dragon_intrusion.icon,
            title: `Hatch ${elLabel} Dragon Egg`,
            description: `Hatch the rogue wyrm's ${elLabel} Dragon Egg into a persistent Undead Dragon Lieutenant (${baseHp} HP) with devastating elemental breath!`,
            tag: 'Dragon Egg Event',
            apply: (s) => {
              s.dragons.push({
                id: `egg_dragon_${el}_${Date.now()}`,
                element: el,
                name: `Undead ${elLabel} Wyrmling`,
                hp: baseHp,
                maxHp: baseHp,
                damageBonus: 0,
              });
            },
          }
        : {
            id: `dragon_egg_${el}`,
            icon: SPECIAL_EVENT_META.dragon_intrusion.icon,
            title: `Hatch ${elLabel} Dragon Egg`,
            description: `Your Dragon roster is full (${maxDragons}/${maxDragons})! Infuse the ${elLabel} Egg into all existing Undead Dragons for +220 Max HP, +16 DMG, and a full heal.`,
            tag: 'Dragon Egg Event',
            apply: (s) => {
              s.dragons.forEach((d) => {
                d.maxHp += 220;
                d.hp = d.maxHp;
                d.damageBonus += 16;
              });
            },
          };

    const dragonEggHoard: RewardOption = {
      id: 'dragon_egg_hoard',
      icon: '💎',
      title: 'Sell & Crack Dragon Egg',
      description:
        'Crack the rare Dragon Egg for its alchemical yolk and sell the gilded shell: +90g Stolen Gold, +18% Spell Power, and +35 Max HP.',
      tag: 'Rare Egg Hoard',
      apply: (s) => {
        s.stolenGold += 90;
        s.spellPower += 0.18;
        s.maxHpBonus += 35;
      },
    };

    return [dragonEggOption, dragonEggHoard, options[0]];
  }

  if (node.specialEvent === 'arcane_uprising') {
    const archmageGrimoire: RewardOption = {
      id: 'archmage_grimoire',
      icon: SPECIAL_EVENT_META.arcane_uprising.icon,
      title: 'Archmage Grimoire (+22% Power)',
      description:
        'Seize the usurper Archmage’s forbidden grimoire: +22% Spell Power, +6 Mana/s regeneration, and +30 Max Mana.',
      tag: 'Uprising Spoil',
      apply: (s) => {
        s.spellPower += 0.22;
        s.manaRegenBonus += 6;
        s.maxManaBonus += 30;
      },
    };
    return [archmageGrimoire, options[0], options[1]].slice(0, 3);
  }

  if (node.specialEvent === 'forest_squirrels') {
    const existingKings = state.squirrelKings ?? [];
    const maxSquirrelKings = 2 + Math.floor((state.maxLieutenantsBonus ?? 0) / 2);
    const cmdScale = 1 + (state.talents?.talent_command ?? 0) * 0.18;
    const baseKingHp = Math.round(UNIT_STATS.ally_squirrel_king.maxHp * cmdScale);
    const recruitSquirrelHorde: RewardOption =
      existingKings.length < maxSquirrelKings
        ? {
            id: 'recruit_squirrel_king',
            icon: '👑🐿',
            title: `Zombify & Recruit ${node.bossName} & Squirrel Horde`,
            description: `Raise ${node.bossName} (${baseKingHp} HP) and his canopy swarm as a persistent Zombified Squirrel King Lieutenant! Enters every battle with ${SQUIRREL_EVENT_TUNING.allyInitialSwarmSize} allied squirrels, continuously summons +${SQUIRREL_EVENT_TUNING.allySummonBatch} more, and unleashes Acorn Barrage & Tail Cyclone.`,
            tag: `Recruit Zombified Squirrel Horde (${existingKings.length + 1}/${maxSquirrelKings})`,
            apply: (s) => {
              if (!s.squirrelKings) s.squirrelKings = [];
              s.squirrelKings.push({
                id: `ally_sq_king_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
                name: node.bossName,
                hp: baseKingHp,
                maxHp: baseKingHp,
                damageBonus: 0,
                swarmSize: SQUIRREL_EVENT_TUNING.allyInitialSwarmSize,
              });
            },
          }
        : {
            id: 'ascend_squirrel_king',
            icon: '👑🐿',
            title: 'Empower Squirrel King & Horde (+240 HP & +4 Swarm)',
            description: `Your Squirrel Monarch roster is full (${maxSquirrelKings}/${maxSquirrelKings})! Permanently empower all recruited Squirrel Kings with +240 Max HP, +16 Damage, +4 allied starting squirrels, and a full heal.`,
            tag: 'Squirrel Horde Mastery',
            apply: (s) => {
              if (!s.squirrelKings) s.squirrelKings = [];
              s.squirrelKings.forEach((sk) => {
                sk.maxHp += 240;
                sk.hp = sk.maxHp;
                sk.damageBonus += 16;
                sk.swarmSize += 4;
              });
            },
          };

    const squirrelSpoils: RewardOption = {
      id: 'squirrel_spoils',
      icon: SPECIAL_EVENT_META.forest_squirrels.icon,
      title: 'Squirrel King Hoard (+10% Speed & +6 Cap)',
      description:
        `Plunder ${node.bossName}'s golden acorn hoard: +10% Move Speed, +6 Skeleton Cap (+4 starting skeletons), and +60g Stolen Gold.`,
      tag: 'Squirrel King Hoard',
      apply: (s) => {
        s.moveSpeedMult += 0.1;
        s.skeletonCap += 6;
        s.startingSkeletons = Math.min(s.skeletonCap, s.startingSkeletons + 4);
        s.stolenGold += 60;
      },
    };
    return [recruitSquirrelHorde, squirrelSpoils, options[0]].slice(0, 3);
  }

  if (node.specialEvent === 'two_headed_ogre') {
    const existingOgre = (state.zombieKings ?? []).find((zk) => zk.kind === 'ally_two_headed_ogre');
    const recruitOgre: RewardOption = existingOgre
      ? {
          id: 'ascend_two_headed_ogre',
          icon: '👹',
          title: `Ascend ${existingOgre.name} (+320 HP & +20 DMG)`,
          description:
            'Empowers your Zombified Two-Headed Cyclops Ogre Lieutenant with +320 Max HP, +20 Damage, twin-boulder fury, and a full heal!',
          tag: 'Recruit Ogre Boss',
          apply: (s) => {
            if (!s.zombieKings) s.zombieKings = [];
            const target = s.zombieKings.find((zk) => zk.kind === 'ally_two_headed_ogre');
            if (target) {
              target.maxHp += 320;
              target.hp = target.maxHp;
              target.damageBonus += 20;
            }
          },
        }
      : {
          id: 'recruit_two_headed_ogre',
          icon: '👹',
          title: `Raise Two-Headed Ogre: ${node.bossName}`,
          description:
            `Bind ${node.bossName} into your permanent horde! Unleashes seismic twin-head smashes and hurls twin boulders at your enemies every battle.`,
          tag: 'Recruit Ogre Boss',
          apply: (s) => {
            if (!s.zombieKings) s.zombieKings = [];
            s.zombieKings.push({
              id: `ogre_${Date.now()}_${s.zombieKings.length}`,
              kind: 'ally_two_headed_ogre',
              name: node.bossName || 'Grog & Magog, Undead Twins',
              hp: UNIT_STATS.ally_two_headed_ogre.maxHp,
              maxHp: UNIT_STATS.ally_two_headed_ogre.maxHp,
              damageBonus: 0,
            });
          },
        };
    const ogreCampSpoils: RewardOption = {
      id: 'ogre_camp_spoils',
      icon: '💰',
      title: 'Plunder Cyclops War-Vault (+260g & +5 Cap)',
      description:
        'Ransack the Two-Headed Ogre’s goblin camp stash for +260 Stolen Gold, +5 Skeleton Cap (+3 starting skeletons), and +15 Max HP.',
      tag: 'Goblin Camp Hoard',
      apply: (s) => {
        s.stolenGold += 260;
        s.skeletonCap += 5;
        s.startingSkeletons = Math.min(s.skeletonCap, s.startingSkeletons + 3);
        s.maxHpBonus += 15;
      },
    };
    return [recruitOgre, ogreCampSpoils, options[0]].slice(0, 3);
  }

  if (node.specialEvent === 'hill_giant_king') {
    const existingGiant = (state.zombieKings ?? []).find((zk) => zk.kind === 'ally_hill_giant_king');
    const recruitGiant: RewardOption = existingGiant
      ? {
          id: 'ascend_hill_giant_king',
          icon: '🏔',
          title: `Ascend ${existingGiant.name} (+380 HP & +24 DMG)`,
          description:
            'Empowers your Zombified Hill Giant King Lieutenant with +380 Max HP, +24 Damage, heavier cone-sweeping greatclub blows, and a full heal!',
          tag: 'Recruit Giant King',
          apply: (s) => {
            if (!s.zombieKings) s.zombieKings = [];
            const target = s.zombieKings.find((zk) => zk.kind === 'ally_hill_giant_king');
            if (target) {
              target.maxHp += 380;
              target.hp = target.maxHp;
              target.damageBonus += 24;
            }
          },
        }
      : {
          id: 'recruit_hill_giant_king',
          icon: '🏔',
          title: `Raise Hill Giant King: ${node.bossName}`,
          description:
            `Bind colossal ${node.bossName} into your permanent horde! Swings an enormous war-club in a sweeping frontal cone dealing massive area damage & knockback.`,
          tag: 'Recruit Giant King',
          apply: (s) => {
            if (!s.zombieKings) s.zombieKings = [];
            s.zombieKings.push({
              id: `giant_king_${Date.now()}_${s.zombieKings.length}`,
              kind: 'ally_hill_giant_king',
              name: node.bossName || 'King Kragmoor, Undead Titan',
              hp: UNIT_STATS.ally_hill_giant_king.maxHp,
              maxHp: UNIT_STATS.ally_hill_giant_king.maxHp,
              damageBonus: 0,
            });
          },
        };
    const cragTribute: RewardOption = {
      id: 'hill_giant_tribute',
      icon: '⛰',
      title: "Crag King's Tribute (+45 Max HP, +2 Armor & +150g)",
      description:
        'Claim the Hill Giant King’s mountain relics for +45 Max HP, +2 Armor, +50 Bone Shield HP, and +150 Stolen Gold.',
      tag: 'Mountain Spoils',
      apply: (s) => {
        s.maxHpBonus += 45;
        s.armorBonus += 2;
        s.shieldHpBonus += 50;
        s.stolenGold += 150;
      },
    };
    return [recruitGiant, cragTribute, options[0]].slice(0, 3);
  }

  if (node.specialEvent === 'rival_necromancer') {
    const upgradeables = getUpgradeableSpells(state);
    const chosenSpell = upgradeables[(node.tier + state.realmLevel) % Math.max(1, upgradeables.length)] ?? 'firestorm';
    const baseSpellOpt = makeSpellUpgradeOption(chosenSpell, state, '💀 Rival Grimoire');
    const origApply = baseSpellOpt.apply;
    const rivalGrimoire: RewardOption = {
      id: `rival_grimoire_${chosenSpell}`,
      icon: SPECIAL_EVENT_META.rival_necromancer.icon,
      title: `Seize Rival's Grimoire: ${baseSpellOpt.title}`,
      description: `Claim ${node.bossName}'s bone phylactery! ${baseSpellOpt.description} PLUS +6 Skeleton Cap (+4 starting) & +60g Stolen Gold.`,
      tag: 'Rival Necro Event',
      apply: (s) => {
        origApply(s);
        s.skeletonCap += 6;
        s.startingSkeletons = Math.min(s.skeletonCap, s.startingSkeletons + 4);
        s.stolenGold += 60;
      },
    };
    return [rivalGrimoire, options[0], options[1]].slice(0, 3);
  }

  return options.slice(0, 3);
}

/**
 * Builds a fast 1-of-3 Endless Milestone Boon offered upon slaying an Endless Boss
 * right before walking through the Necrotic Teleport Portal to the next random area's graveyard!
 */
export function buildEndlessMilestoneRewards(
  state: CampaignState,
  floor: number
): RewardOption[] {
  const upgradeables = getUpgradeableSpells(state);
  const spellPick = upgradeables[(floor - 1) % Math.max(1, upgradeables.length)];
  const spellBoon: RewardOption = spellPick
    ? makeSpellUpgradeOption(spellPick, state, `Endless Area ${floor} Boon`)
    : {
        id: `endless_arcane_surge_${floor}`,
        icon: '✦',
        title: 'Arcane Overcharge (+22% Spell Power & +20 Mana)',
        description:
          'Channel the slain boss’s essence into +22% Spell Power, +20 Max Mana, and +3 Mana/s regen.',
        tag: `Endless Area ${floor} Boon`,
        apply: (s) => {
          s.spellPower += 0.22;
          s.maxManaBonus += 20;
          s.manaRegenBonus += 3;
        },
      };

  const hordeBoon: RewardOption = {
    id: `endless_horde_reinforce_${floor}`,
    icon: '💀',
    title: 'Legion Reinforcement (+5 Cap & Full Ally Heal)',
    description:
      'Expand your Skeleton Cap by +5 (+4 starting skeletons) and restore all surviving Lieutenants to 100% HP.',
    tag: 'Endless Horde Boon',
    apply: (s) => {
      s.skeletonCap += 5;
      s.startingSkeletons = Math.min(s.skeletonCap, s.startingSkeletons + 4);
      s.golems.forEach((g) => {
        g.hp = g.maxHp;
      });
      (s.dragons ?? []).forEach((d) => {
        d.hp = d.maxHp;
      });
      (s.apprentices ?? []).forEach((a) => {
        a.hp = a.maxHp;
      });
      (s.squirrelKings ?? []).forEach((sk) => {
        sk.hp = sk.maxHp;
      });
      (s.zombieKings ?? []).forEach((zk) => {
        zk.hp = zk.maxHp;
      });
    },
  };

  const vitalityBoon: RewardOption = {
    id: `endless_undying_aegis_${floor}`,
    icon: '🦴',
    title: 'Undying Bastion (+35 Max HP, +55 Shield & +1 Armor)',
    description:
      'Fortifies your Necromancer for deeper Endless areas with +35 Max HP, +55 Bone Shield HP, +1 Armor, and +1.5 HP/s regen.',
    tag: 'Endless Survival Boon',
    apply: (s) => {
      s.maxHpBonus += 35;
      s.shieldHpBonus += 55;
      s.armorBonus += 1;
      s.hpRegen += 1.5;
    },
  };

  return [spellBoon, hordeBoon, vitalityBoon];
}

export interface ShopItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  cost: number;
  tag: string;
  disabledReason?: string;
  apply: (state: CampaignState) => void;
}

export const SHOP_ITEMS_PER_VISIT = 5;
export const SHOP_REROLL_COST = 100;

export type ShopStoreId =
  | 'store_ossuary'
  | 'store_grimoire'
  | 'store_foundry'
  | 'store_apothecary'
  | 'store_armory'
  | 'store_smuggler';

/**
 * Maps any Dark Market ShopItem ID (including dynamic spell-tier or golem/fortify items)
 * to its canonical store booth ID so each store strictly sells at most 1 item per town!
 */
export function getShopStoreId(itemId: string): ShopStoreId {
  if (itemId.startsWith('shop_ossuary')) return 'store_ossuary';
  if (itemId.startsWith('shop_spell')) return 'store_grimoire';
  if (itemId.startsWith('shop_forge_golem') || itemId.startsWith('shop_fortify_lieutenants')) {
    return 'store_foundry';
  }
  if (itemId.startsWith('shop_phylactery')) return 'store_apothecary';
  if (itemId.startsWith('shop_shield')) return 'store_armory';
  return 'store_smuggler';
}

export function getShopLocationKey(state: CampaignState): string {
  return `${state.realmLevel}:${state.currentRegionId ?? 'r0'}:${state.currentNodeId ?? 'entry'}`;
}

export function recordShopPurchase(state: CampaignState, itemId: string): void {
  const key = getShopLocationKey(state);
  const storeId = getShopStoreId(itemId);
  if (!state.shopPurchasesByLocation) {
    state.shopPurchasesByLocation = {};
  }
  const bought = state.shopPurchasesByLocation[key] ?? [];
  if (!bought.includes(storeId)) {
    bought.push(storeId);
    state.shopPurchasesByLocation[key] = bought;
  }
}

export function getShopRerollCount(state: CampaignState): number {
  const key = getShopLocationKey(state);
  return state.shopRerollCountByLocation?.[key] ?? 0;
}

/**
 * Pays the wandering Donkey Supply Cart 100g to reroll & restock ALL 5 Dark Market booths
 * at the current town (clearing all Sold Out flags and advancing the deterministic reroll seed).
 * Returns true if the reroll succeeded, false if the player lacks 100g.
 */
export function rerollShop(state: CampaignState): boolean {
  if (state.stolenGold < SHOP_REROLL_COST) return false;
  const key = getShopLocationKey(state);
  state.stolenGold -= SHOP_REROLL_COST;
  if (!state.shopRerollCountByLocation) {
    state.shopRerollCountByLocation = {};
  }
  state.shopRerollCountByLocation[key] = (state.shopRerollCountByLocation[key] ?? 0) + 1;
  if (!state.shopPurchasesByLocation) {
    state.shopPurchasesByLocation = {};
  }
  state.shopPurchasesByLocation[key] = [];
  return true;
}

function hashShopKey(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Dark Market inventory where the Necromancer spends Stolen Gold between battles.
 * Limited strictly to 5 curated merchants per town visit, each selling 1 item per town
 * (deterministic per town so closing and reopening never rerolls stock; conquering a new town refreshes stock).
 */
export function buildShopItems(state: CampaignState): ShopItem[] {
  const rerollCount = getShopRerollCount(state);
  const upgradeable = SPELL_ORDER.filter((id) => (state.spellLevels[id] ?? 1) < 3).sort(
    (a, b) => (state.spellLevels[a] ?? 1) - (state.spellLevels[b] ?? 1)
  );
  const targetSpell =
    upgradeable.length > 0 ? upgradeable[rerollCount % upgradeable.length] : undefined;
  const spellItem: ShopItem = targetSpell
    ? (() => {
        const def = SPELL_DEFS[targetSpell];
        const curTier = state.spellLevels[targetSpell] ?? 1;
        const nextTier = curTier + 1;
        const nextSpec = getSpellTierSpec(targetSpell, nextTier);
        return {
          id: `shop_spell_${targetSpell}`,
          icon: def.icon,
          title: `Dark Grimoire: ${nextSpec.tierName}`,
          description: `Upgrade ${def.name} from Tier ${ROMAN_TIER[curTier]} → ${ROMAN_TIER[nextTier]}. ${nextSpec.summary}.`,
          cost: curTier === 1 ? 85 : 115,
          tag: `Spell Tier ${ROMAN_TIER[nextTier]}`,
          apply: (s) => {
            s.spellLevels[targetSpell] = Math.min(3, (s.spellLevels[targetSpell] ?? 1) + 1);
          },
        };
      })()
    : {
        id: 'shop_spell_power',
        icon: '✨',
        title: 'Arcane Overlord Elixir (+18% Power)',
        description: 'All spells are Tier III! Permanently gain +18% Spell Power and +3 Mana/sec regeneration.',
        cost: 100,
        tag: 'Spell Power',
        apply: (s) => {
          s.spellPower += 0.18;
          s.manaRegenBonus += 3;
        },
      };

  const totalLieuts =
    state.golems.length +
    state.dragons.length +
    state.apprentices.length +
    (state.squirrelKings?.length ?? 0) +
    (state.zombieKings?.length ?? 0);
  const golemItem: ShopItem =
    totalLieuts === 0
      ? {
          id: 'shop_forge_golem',
          icon: '🗿',
          title: 'Black-Market Clay Golem',
          description:
            'Purchase a bound Clay Colossus (380 HP) that taunts nearby town defenders off your skeletons.',
          cost: 110,
          tag: 'New Lieutenant',
          apply: (s) => {
            const maxHp = UNIT_STATS.golem_clay.maxHp;
            s.golems.push({
              id: `golem_shop_${Date.now()}`,
              variant: 'clay',
              name: 'Clay Colossus',
              hp: maxHp,
              maxHp,
              infusion: 'Dark Market',
            });
          },
        }
      : {
          id: 'shop_fortify_lieutenants',
          icon: '⚒',
          title: 'Fortify All Lieutenants (+65 HP)',
          description: `Fully restore all ${totalLieuts} persistent Lieutenant(s) (Dragons, Squirrel Kings, Golems & Cultists) to 100% HP and grant +65 Max HP each.`,
          cost: 65,
          tag: 'Lieutenant Upgrade',
          apply: (s) => {
            s.golems.forEach((g) => {
              g.maxHp += 65;
              g.hp = g.maxHp;
            });
            s.dragons.forEach((d) => {
              d.maxHp += 65;
              d.hp = d.maxHp;
            });
            s.apprentices.forEach((a) => {
              a.maxHp += 65;
              a.hp = a.maxHp;
            });
            (s.squirrelKings ?? []).forEach((sk) => {
              sk.maxHp += 65;
              sk.hp = sk.maxHp;
            });
            (s.zombieKings ?? []).forEach((zk) => {
              zk.maxHp += 65;
              zk.hp = zk.maxHp;
            });
          },
        };

  const fullCatalog: ShopItem[] = [
    {
      id: 'shop_ossuary',
      icon: '💀',
      title: "Smuggler's Ossuary (+6 Cap)",
      description: 'Expand your Skeleton Cap by +6 and begin every battle with +5 additional skeletons.',
      cost: 60,
      tag: 'Horde Size',
      apply: (s) => {
        s.skeletonCap += 6;
        s.startingSkeletons = Math.min(s.skeletonCap, s.startingSkeletons + 5);
      },
    },
    spellItem,
    golemItem,
    {
      id: 'shop_phylactery',
      icon: '💚',
      title: 'Blood Phylactery (+35 HP & Regen)',
      description: 'Gain +35 Max HP, +1.8 HP/sec passive regeneration, and +1 HP Soul Siphon on kill.',
      cost: 75,
      tag: 'Sustain',
      apply: (s) => {
        s.maxHpBonus += 35;
        s.hpRegen += 1.8;
        s.soulSiphonHeal += 1;
      },
    },
    {
      id: 'shop_shield',
      icon: '🦴',
      title: 'Runed Bone Aegis (+55 Shield HP)',
      description: 'Reinforces Bone Shield with +55 Shield HP absorption until broken and +1 Armor.',
      cost: 70,
      tag: 'Defense',
      apply: (s) => {
        s.shieldHpBonus += 55;
        s.armorBonus += 1;
      },
    },
    {
      id: 'shop_sabotage',
      icon: '🔥',
      title: 'Bribe Tax Collectors (-18% Royal Gold)',
      description:
        'Use stolen coin to torch Crown tax ledgers, slashing the Royal Gold Pool by 18% to delay mobilizations & Bounty Hunters.',
      cost: 80,
      tag: 'Sabotage Crown',
      disabledReason: state.royalGold <= 0 ? 'Royal Pool is already 0%' : undefined,
      apply: (s) => {
        s.royalGold = Math.max(0, s.royalGold - 18);
      },
    },
  ];

  // Deterministically curate exactly 5 stores per town shop visit — each store sells strictly 1 item per town!
  // Paying the Donkey Supply Cart 100g increments rerollCount, clears sold-out flags, and shuffles a fresh lineup.
  const shopKey = getShopLocationKey(state);
  const seed = hashShopKey(rerollCount > 0 ? `${shopKey}:reroll:${rerollCount}` : shopKey);
  const rawBought = state.shopPurchasesByLocation?.[shopKey] ?? [];
  const boughtStores = new Set<ShopStoreId>(
    rawBought.map((entry) =>
      entry.startsWith('store_') ? (entry as ShopStoreId) : getShopStoreId(entry)
    )
  );

  // Rotate catalog start by rerollCount then run seeded Fisher-Yates over the FULL catalog so store order
  // never shifts mid-visit when buying, yet visibly changes when rerolled at the Donkey Cart!
  const rot = rerollCount % fullCatalog.length;
  const shuffled = [...fullCatalog.slice(rot), ...fullCatalog.slice(0, rot)];
  let rng = seed || 1337;
  for (let i = shuffled.length - 1; i > 0; i--) {
    rng = Math.imul(rng ^ (rng >>> 15), 2246822519) >>> 0;
    const j = rng % (i + 1);
    const tmp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = tmp;
  }

  const selected = shuffled.slice(0, SHOP_ITEMS_PER_VISIT);

  // When Royal Gold >= 50% (or Smuggler was already bought here), guarantee Smuggler is among the 5 booths
  // without perturbing the other 4 booths!
  if (
    (state.royalGold >= 50 || boughtStores.has('store_smuggler')) &&
    !selected.some((it) => getShopStoreId(it.id) === 'store_smuggler')
  ) {
    const sabotage = shuffled.find((it) => getShopStoreId(it.id) === 'store_smuggler');
    if (sabotage && selected.length > 0) {
      selected[selected.length - 1] = sabotage;
    }
  }

  return selected.map((item) =>
    boughtStores.has(getShopStoreId(item.id))
      ? { ...item, disabledReason: 'Sold Out (1 per store per town)' }
      : item
  );
}

/**
 * Powerful 1-of-3 Rare Reward Picker granted upon defeating the optional Arcane Portal Arch-Demon!
 */
export function buildAbyssalDemonRewards(state: CampaignState): RewardOption[] {
  const upgradableSpell =
    SPELL_ORDER.find((id) => (state.spellLevels[id] ?? 1) < 3) ?? 'firestorm';
  const curLvl = state.spellLevels[upgradableSpell] ?? 1;
  const spellDef = SPELL_DEFS[upgradableSpell];
  const canTierUp = curLvl < 3;

  return [
    {
      id: 'abyssal_hellfire_crown',
      icon: '🔥',
      title: canTierUp
        ? `Abyssal Crown: ${spellDef.name} Tier ${ROMAN_TIER[Math.min(3, curLvl + 1)]} & +25% Spell Power`
        : 'Abyssal Hellfire Crown (+45% Spell Power & +150g)',
      description: canTierUp
        ? `Wrench hellfire mastery from the Riftlord: upgrade ${spellDef.name} to Tier ${ROMAN_TIER[Math.min(3, curLvl + 1)]}, gain +25% Spell Power, and +10 Mana/s regen!`
        : 'Channel the Riftlord’s raw cataclysmic fury: +45% Spell Power, +12 Mana/s regen, and +150 Stolen Gold!',
      tag: '🔥 Rare Abyssal Reward · Arcane Power',
      apply: (s) => {
        if ((s.spellLevels[upgradableSpell] ?? 1) < 3) {
          s.spellLevels[upgradableSpell] = Math.min(3, (s.spellLevels[upgradableSpell] ?? 1) + 1);
          s.spellPower = +(s.spellPower + 0.25).toFixed(2);
          s.manaRegenBonus += 10;
        } else {
          s.spellPower = +(s.spellPower + 0.45).toFixed(2);
          s.manaRegenBonus += 12;
          s.stolenGold += 150;
        }
      },
    },
    {
      id: 'abyssal_riftlord_legion',
      icon: '😈',
      title: "Riftlord's Legion (+10 Skeleton Cap & Blood Golem)",
      description:
        'Bind the slain Arch-Demon’s hellforge into your army: +10 Max Skeleton Cap, +8 starting skeletons, and permanently forge a Blood Reaver Golem Lieutenant!',
      tag: '😈 Rare Abyssal Reward · Horde Surge',
      apply: (s) => {
        s.skeletonCap += 10;
        s.startingSkeletons = Math.min(s.skeletonCap, s.startingSkeletons + 8);
        s.golems.push({
          id: `golem_abyss_${Date.now()}_${s.golems.length}`,
          variant: 'blood',
          name: 'Abyssal Blood Reaver',
          hp: UNIT_STATS.golem_blood.maxHp,
          maxHp: UNIT_STATS.golem_blood.maxHp,
          infusion: 'Abyssal Hellforge',
        });
      },
    },
    {
      id: 'abyssal_soul_forge',
      icon: '👑',
      title: 'Demonic Soul-Forge (+2 Talent Points, +60 HP & +5 Armor)',
      description:
        'Siphon the Arch-Demon’s immortal core: gain +2 persistent Skill Tree Talent Points, +60 Max HP, +5 Armor, and +2.0 HP/sec regeneration!',
      tag: '👑 Rare Abyssal Reward · Sovereign Boon',
      apply: (s) => {
        s.maxHpBonus += 60;
        s.armorBonus += 5;
        s.hpRegen = +(s.hpRegen + 2.0).toFixed(1);
      },
    },
  ];
}
