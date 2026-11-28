import {
  getSpellDisplayDamage,
  getSpellTierSpec,
  ROMAN_TIER,
  SPELL_DEFS,
  SPELL_ORDER,
  UNIT_STATS,
  type CampaignNode,
  type CampaignState,
  type DragonElement,
  type GolemVariant,
  type KingElement,
  type NodeType,
  type RegionNode,
  type RewardOption,
  type SpellId,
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
    rewardSummary: '-Royal Gold / Theme Boon',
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
    boonSummary: 'Final Boss · Level 20',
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
 * Generates the 20-Level Ascending Inter-Region Atlas ("Atlas of Realms").
 */
export function generateRegionAtlas(maxLevels = 20): RegionNode[] {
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
 * Generates a snappy 5-Tier branching Kingdom Map per Region (4 towns + King's Castle = 5 battles per King!).
 * - Realm Levels 1 & 2 start with a Neutral non-magical village at Tier 0; all subsequent towns are magical
 *   (Forest, Magic Temple, Fire, Ice, Lightning).
 * - Realm Level 3+ starts magical right away.
 */
export function generateKingdomMap(
  kingElement: KingElement = 'fire',
  kingName = 'King Ignar the Scorched',
  realmLevel = 1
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
  const firstTheme: TownTheme = realmLevel <= 2 ? 'neutral' : 'forest';

  const tierSpecs: TierNodeSpec[][] = [
    // Tier 0: Entry Town
    [{ lane: 1, type: 'graveyard', townTheme: firstTheme }],
    // Tier 1: Magical Branch (Forest / Magic Temple)
    [
      { lane: 0, type: 'graveyard', townTheme: 'forest' },
      { lane: 2, type: 'shrine', townTheme: 'temple' },
    ],
    // Tier 2: Elemental Dragon Lair / Foundry / Treasury
    [
      { lane: 0, type: 'dragon_lair', townTheme: primaryEl, dragonElement: primaryEl },
      { lane: 1, type: 'foundry', townTheme: secondaryEl },
      { lane: 2, type: 'treasury', townTheme: 'temple' },
    ],
    // Tier 3: Pre-Castle Power Spike (Dragon Lair / Forest or Elemental Foundry)
    [
      { lane: 0, type: 'dragon_lair', townTheme: tertiaryEl, dragonElement: tertiaryEl },
      { lane: 2, type: 'foundry', townTheme: primaryEl },
    ],
    // Tier 4: The King's Castle (monumental castle buildings!)
    [{ lane: 1, type: 'castle', townTheme: kingElement }],
  ];

  const lastTierIdx = tierSpecs.length - 1;
  const byTier: CampaignNode[][] = [];
  const themeCounters: Record<TownTheme, number> = {
    neutral: 0,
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
        bossName = pick(BOSS_NAMES[spec.type], seed + bIdx);
      }

      const node: CampaignNode = {
        id,
        tier,
        lane: spec.lane,
        type: spec.type,
        townTheme: spec.townTheme,
        dragonElement: spec.dragonElement,
        kingElement: spec.type === 'castle' ? kingElement : undefined,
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

  return nodes;
}

export function createInitialCampaignState(
  mode: 'campaign' | 'skirmish',
  difficulty: 'easy' | 'standard' = 'standard'
): CampaignState {
  const allSpells: SpellId[] = ['magic_missile', 'firestorm', 'frost_nova', 'chain_lightning'];
  const baseLevels: Record<SpellId, number> = {
    magic_missile: 1,
    firestorm: 1,
    frost_nova: 1,
    chain_lightning: 1,
  };

  if (mode === 'skirmish') {
    return {
      mode: 'skirmish',
      difficulty: 'standard',
      totalTiers: 1,
      realmLevel: 1,
      maxRealmLevels: 20,
      regionAtlas: [],
      currentRegionId: null,
      activeRegionName: 'Skirmish Arena',
      activeKingElement: 'fire',
      activeKingName: 'King Ignar',
      nodes: [],
      currentNodeId: null,
      lastClearedTier: -1,
      royalGold: 0,
      skeletonCap: 35,
      startingSkeletons: 20,
      unlockedSpells: [...allSpells],
      spellLevels: { ...baseLevels },
      spellPower: 1,
      maxHpBonus: 20,
      manaRegenBonus: 2,
      maxManaBonus: 0,
      shieldDurationBonus: 0,
      shieldHpBonus: 0,
      hpRegen: 2.0,
      soulSiphonHeal: 3,
      golems: [],
      conqueredCount: 0,
      kingsSlain: 0,
      dragonsSlain: 0,
      totalKills: 0,
      corpsesRaised: 0,
      totalDamageDealt: 0,
      runTimeSeconds: 0,
      conqueredRegions: [],
    };
  }

  const atlas = generateRegionAtlas(20);
  const firstRegion = atlas[0];
  const isEasy = difficulty === 'easy';

  return {
    mode: 'campaign',
    difficulty,
    totalTiers: 5, // Crisp 5 battles per King across both Easy & Standard!
    realmLevel: 1,
    maxRealmLevels: 20,
    regionAtlas: atlas,
    currentRegionId: firstRegion.id,
    activeRegionName: firstRegion.name,
    activeKingElement: firstRegion.element,
    activeKingName: firstRegion.kingName,
    nodes: generateKingdomMap(firstRegion.element, firstRegion.kingName, 1),
    currentNodeId: null,
    lastClearedTier: -1,
    royalGold: isEasy ? 4 : 8,
    skeletonCap: isEasy ? 18 : 14,
    startingSkeletons: isEasy ? 10 : 6,
    unlockedSpells: [...allSpells],
    spellLevels: { ...baseLevels },
    spellPower: isEasy ? 1.08 : 1,
    maxHpBonus: isEasy ? 35 : 0,
    manaRegenBonus: isEasy ? 3 : 0,
    maxManaBonus: isEasy ? 20 : 0,
    shieldDurationBonus: isEasy ? 1.0 : 0,
    shieldHpBonus: isEasy ? 20 : 0,
    hpRegen: isEasy ? 2.2 : 0.5,
    soulSiphonHeal: isEasy ? 4 : 3,
    golems: [],
    conqueredCount: 0,
    kingsSlain: 0,
    dragonsSlain: 0,
    totalKills: 0,
    corpsesRaised: 0,
    totalDamageDealt: 0,
    runTimeSeconds: 0,
    conqueredRegions: [],
  };
}

export function enterRegion(state: CampaignState, region: RegionNode): void {
  state.currentRegionId = region.id;
  state.realmLevel = region.level;
  state.activeRegionName = region.name;
  state.activeKingElement = region.element;
  state.activeKingName = region.kingName;
  state.currentNodeId = null;
  state.lastClearedTier = -1;
  state.royalGold = state.difficulty === 'easy' ? 4 : 8;

  state.golems.forEach((g) => {
    g.hp = g.maxHp;
  });
  state.startingSkeletons = Math.min(
    state.skeletonCap,
    Math.max(state.startingSkeletons, Math.ceil(state.skeletonCap * 0.75))
  );

  state.nodes = generateKingdomMap(region.element, region.kingName, region.level);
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
  const curDur = (4.2 + state.shieldDurationBonus).toFixed(1);
  const nextDur = (6.2 + state.shieldDurationBonus).toFixed(1);
  return {
    id: 'shield_upgrade',
    icon: '🦴',
    title: 'Fortified Bone Aegis (+2.0s Shield)',
    description: `Extends Bone Shield duration (${curDur}s → ${nextDur}s) and increases damage absorbed by +45 HP.`,
    tag: 'Shield Upgrade',
    apply: (s) => {
      s.shieldDurationBonus += 2.0;
      s.shieldHpBonus += 45;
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
      'City passive upgrade: +3.5 HP/sec regeneration for your Necromancer & Golems (+1.5 HP/sec to Skeletons), +2 HP Soul Siphon on kill, and +25 Max HP.',
    tag: 'Passive Regeneration',
    apply: (s) => {
      s.hpRegen += 3.5;
      s.soulSiphonHeal += 2;
      s.maxHpBonus += 25;
    },
  };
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

  return [
    primary,
    {
      id: 'king_legion',
      icon: '💀',
      title: 'Royal Ossuary (+14 Skeleton Cap)',
      description:
        'Claim the fallen King’s catacombs: +14 Max Skeleton Cap, +8 starting skeletons, and +25% Spell Power.',
      tag: 'Sovereign Legion',
      apply: (s) => {
        s.skeletonCap += 14;
        s.startingSkeletons = Math.min(s.skeletonCap, s.startingSkeletons + 8);
        s.spellPower += 0.25;
      },
    },
    {
      id: 'king_immortality',
      icon: '👑',
      title: 'Crown of Undying Life',
      description:
        '+5.0 HP/sec passive regeneration, +4 HP Soul Siphon on kill, +2.0s Bone Shield duration, and +6 Mana/s.',
      tag: 'Sovereign Vitality',
      apply: (s) => {
        s.hpRegen += 5.0;
        s.soulSiphonHeal += 4;
        s.shieldDurationBonus += 2.0;
        s.manaRegenBonus += 6;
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
  if (node.type === 'foundry') {
    const golemVariants: GolemVariant[] = ['clay', 'stone', 'blood'];
    const gChoice = golemVariants[(node.tier + state.realmLevel) % 3];
    options.push(makeGolemOption(gChoice, node.bossName));
    options.push(makeShieldUpgradeOption(state));
  } else if (node.townTheme === 'temple') {
    // Magic Temple rewards Mana Regen (slot 1) + Spell Upgrade + Shield / Regen
    const upg = getUpgradeableSpells(state);
    options.push(makeSpellUpgradeOption(upg[node.tier % Math.max(1, upg.length)] ?? 'firestorm', state, '⛩ Temple Grimoire'));
    options.push(node.type === 'treasury'
      ? {
          id: 'heist_royal',
          icon: '👑',
          title: 'Raid Royal Coffers (-24% Gold)',
          description: 'Burn the tax ledgers and haul away the Crown’s war chest. Reduces Royal Gold Pool by 24%!',
          tag: 'Economic Strike',
          apply: (s) => {
            s.royalGold = Math.max(0, s.royalGold - 24);
          },
        }
      : makeShieldUpgradeOption(state));
  } else if (node.townTheme === 'neutral') {
    // Neutral Village: Ossuary (slot 1) + Shield Upgrade + Faster Mana Regen
    options.push(makeShieldUpgradeOption(state));
    options.push(makeManaRegenOption(state));
  } else if (node.townTheme === 'forest') {
    // Forest: Magic Missile Upgrade (slot 1) + Undying Regen + Ossuary Cap
    options.push(makeRegenPassiveOption());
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
  } else if (node.type === 'dragon_lair') {
    options.push(makeManaRegenOption(state));
    options.push(makeRegenPassiveOption());
  } else {
    options.push(makeShieldUpgradeOption(state));
    options.push(makeRegenPassiveOption());
  }

  return options.slice(0, 3);
}
