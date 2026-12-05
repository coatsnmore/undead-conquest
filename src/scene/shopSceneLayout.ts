import type { CampaignState, TownTheme, UnitKind } from '../types';

export interface ShopTownThemeConfig {
  theme: TownTheme;
  isCastle: boolean;
  townName: string;
  marketTitle: string;
  subtitle: string;
  awningPrimary: number;
  awningTrim: number;
  postColor: number;
  counterColor: number;
  plazaRingHex: number;
  lanternHex: number;
  accentCss: string;
  themeBadge: string;
}

export interface ShopBoothSlot {
  index: number;
  x: number;
  z: number;
  screenOrderX: number;
}

export type ShopBoothPropKind =
  | 'ossuary'
  | 'grimoire'
  | 'foundry'
  | 'apothecary'
  | 'armory'
  | 'ledger';

export interface ShopBoothArchetype {
  propKind: ShopBoothPropKind;
  boothLabel: string;
  vendorKind: UnitKind;
  accentHex: number;
  accentCss: string;
}

/**
 * 6 crescent-arranged market booths in isometric world coordinates (camera sits at +26,+31,+26).
 * Strictly ordered left-to-right in screen space so mouse, keyboard, and gamepad browsing
 * glide seamlessly across the 3D bazaar while keeping the foreground plaza open for the Necromancer.
 */
const BOOTH_SCREEN_ARCS: ReadonlyArray<{ s: number; u: number }> = [
  { s: -9.6, u: 1.5 },
  { s: -5.8, u: 4.3 },
  { s: -1.9, u: 5.5 },
  { s: 1.9, u: 5.5 },
  { s: 5.8, u: 4.3 },
  { s: 9.6, u: 1.5 },
];

const INV_SQRT2 = Math.SQRT1_2;

export const SHOP_BOOTH_SLOTS: readonly ShopBoothSlot[] = BOOTH_SCREEN_ARCS.map(({ s, u }, index) => ({
  index,
  x: +((s - u) * INV_SQRT2).toFixed(2),
  z: +((-s - u) * INV_SQRT2).toFixed(2),
  screenOrderX: s,
}));

/**
 * Symmetrical 3-booth crescent slots centered cleanly across the bazaar plaza
 * for the 3-item-per-shop limit (Left, Center, Right).
 */
const THREE_BOOTH_SCREEN_ARCS: ReadonlyArray<{ s: number; u: number }> = [
  { s: -6.4, u: 3.5 },
  { s: 0.0, u: 5.5 },
  { s: 6.4, u: 3.5 },
];

export const SHOP_THREE_BOOTH_SLOTS: readonly ShopBoothSlot[] = THREE_BOOTH_SCREEN_ARCS.map(
  ({ s, u }, index) => ({
    index,
    x: +((s - u) * INV_SQRT2).toFixed(2),
    z: +((-s - u) * INV_SQRT2).toFixed(2),
    screenOrderX: s,
  })
);

/**
 * Symmetrical 5-booth crescent slots centered cleanly across the bazaar plaza
 * for the 5-merchant Dark Market (each merchant sells 1 item per town).
 */
const FIVE_BOOTH_SCREEN_ARCS: ReadonlyArray<{ s: number; u: number }> = [
  { s: -8.6, u: 2.1 },
  { s: -4.4, u: 4.7 },
  { s: 0.0, u: 5.7 },
  { s: 4.4, u: 4.7 },
  { s: 8.6, u: 2.1 },
];

export const SHOP_FIVE_BOOTH_SLOTS: readonly ShopBoothSlot[] = FIVE_BOOTH_SCREEN_ARCS.map(
  ({ s, u }, index) => ({
    index,
    x: +((s - u) * INV_SQRT2).toFixed(2),
    z: +((-s - u) * INV_SQRT2).toFixed(2),
    screenOrderX: s,
  })
);

export function getShopBoothSlotsForCount(count: number): readonly ShopBoothSlot[] {
  if (count <= 3) return SHOP_THREE_BOOTH_SLOTS.slice(0, Math.max(0, count));
  if (count <= 5) return SHOP_FIVE_BOOTH_SLOTS.slice(0, count);
  return SHOP_BOOTH_SLOTS.slice(0, Math.min(count, SHOP_BOOTH_SLOTS.length));
}

export const SHOP_PLAZA_CENTER = { x: 1.55, z: 1.55 } as const;

/**
 * Foreground-right plaza station for the wandering Donkey Supply Cart (rerolls all 5 shops for 100g).
 * Placed at screen coords (s = +6.8, u = -2.5) so it sits cleanly clear of Booth 4 and the bottom dock.
 */
export const SHOP_DONKEY_CART_SLOT = {
  x: +((6.8 - -2.5) * INV_SQRT2).toFixed(2),
  z: +((-6.8 - -2.5) * INV_SQRT2).toFixed(2),
  screenOrderX: 6.8,
  accentHex: 0xffd166,
  accentCss: '#ffd166',
} as const;

const THEME_CONFIGS: Record<TownTheme, Omit<ShopTownThemeConfig, 'townName' | 'isCastle'>> = {
  neutral: {
    theme: 'neutral',
    marketTitle: "Village Smuggler's Square",
    subtitle: 'Timber market stalls, hay bales & torchlit contraband traded behind the town wall.',
    awningPrimary: 0x7a382c,
    awningTrim: 0xc29c5c,
    postColor: 0x453021,
    counterColor: 0x614835,
    plazaRingHex: 0xb88b4a,
    lanternHex: 0xffa94d,
    accentCss: '#e8b96b',
    themeBadge: '🏘 Village Market',
  },
  mountain: {
    theme: 'mountain',
    marketTitle: 'Highland Crag Bazaar',
    subtitle: 'Granite mine-bastion booths lit by alpine lanterns beneath snow-capped peaks.',
    awningPrimary: 0x3b5870,
    awningTrim: 0xc8deed,
    postColor: 0x4a525e,
    counterColor: 0x5c6675,
    plazaRingHex: 0x8ec2e6,
    lanternHex: 0xffc66d,
    accentCss: '#9ec8f0',
    themeBadge: '⛰ Highland Outpost',
  },
  cave: {
    theme: 'cave',
    marketTitle: 'Goblin Cavern Black Market',
    subtitle: 'Torchlit cavern stalls trading plundered goblin gold, crude arms & underground relics.',
    awningPrimary: 0x4d3a24,
    awningTrim: 0xd4a644,
    postColor: 0x382c22,
    counterColor: 0x4a3b2c,
    plazaRingHex: 0xb88f42,
    lanternHex: 0xff9f38,
    accentCss: '#d9b25f',
    themeBadge: '🕳 Goblin Cavern',
  },
  plains: {
    theme: 'plains',
    marketTitle: 'Dust Bowl Caravan Market',
    subtitle: 'Sun-baked canvas awnings, ochre spice crates & nomad relics beneath swirling savanna dust.',
    awningPrimary: 0x8c5624,
    awningTrim: 0xf2c86b,
    postColor: 0x4f3822,
    counterColor: 0x6b4c2d,
    plazaRingHex: 0xd9a148,
    lanternHex: 0xffc857,
    accentCss: '#f2c86b',
    themeBadge: '🌾 Dust Bowl Savanna',
  },
  forest: {
    theme: 'forest',
    marketTitle: 'Canopy Shadow Market',
    subtitle: 'Moss-draped woodland stalls tucked beneath towering pines and drifting fireflies.',
    awningPrimary: 0x264f2c,
    awningTrim: 0x78e08f,
    postColor: 0x3d281a,
    counterColor: 0x4b3523,
    plazaRingHex: 0x52b068,
    lanternHex: 0x8df078,
    accentCss: '#78e08f',
    themeBadge: '🌲 Woodland Bazaar',
  },
  temple: {
    theme: 'temple',
    marketTitle: 'Sanctum Forbidden Market',
    subtitle: 'Runic obsidian stalls ringed by glowing hexagrams, spellbook lecterns & levitating crystals.',
    awningPrimary: 0x4b246b,
    awningTrim: 0xd08cff,
    postColor: 0x2e263b,
    counterColor: 0x453a57,
    plazaRingHex: 0xc77dff,
    lanternHex: 0xc77dff,
    accentCss: '#d99bff',
    themeBadge: '⛩ Arcane Sanctum',
  },
  fire: {
    theme: 'fire',
    marketTitle: 'Emberforge Black Market',
    subtitle: 'Basalt foundry stalls encircled by volcanic flames, glowing embers & forged war-goods.',
    awningPrimary: 0x8f2414,
    awningTrim: 0xff9436,
    postColor: 0x2b1918,
    counterColor: 0x3d221f,
    plazaRingHex: 0xff6b24,
    lanternHex: 0xff7b29,
    accentCss: '#ff8a47',
    themeBadge: '🔥 Volcanic Forge',
  },
  ice: {
    theme: 'ice',
    marketTitle: 'Frostspire Vault Market',
    subtitle: 'Carved glacier booths framed by crystalline ice shards and silent falling snow.',
    awningPrimary: 0x245675,
    awningTrim: 0x9cf0ff,
    postColor: 0x365269,
    counterColor: 0x4b6e87,
    plazaRingHex: 0x7beeff,
    lanternHex: 0x7beeff,
    accentCss: '#7ce8ff',
    themeBadge: '❄ Glacier Vault',
  },
  lightning: {
    theme: 'lightning',
    marketTitle: 'Stormspire Contraband Plaza',
    subtitle: 'Conductor-plated booths humming beneath drifting thunderclouds and crackling arcs.',
    awningPrimary: 0x382a6b,
    awningTrim: 0x8af0ff,
    postColor: 0x26293d,
    counterColor: 0x353954,
    plazaRingHex: 0x8af0ff,
    lanternHex: 0xb78cff,
    accentCss: '#b79cff',
    themeBadge: '⚡ Storm Plaza',
  },
  omni: {
    theme: 'omni',
    marketTitle: 'Imperial Obsidian Bazaar',
    subtitle: 'Tri-elemental sovereign booths blazing with fire, frost, storm & gilded plunder.',
    awningPrimary: 0x4a1d38,
    awningTrim: 0xffe07a,
    postColor: 0x261d30,
    counterColor: 0x3b2c47,
    plazaRingHex: 0xffe07a,
    lanternHex: 0xffd166,
    accentCss: '#ffe07a',
    themeBadge: '👑 Sovereign Bazaar',
  },
};

/**
 * Resolves the exact Town Theme & name for the Dark Market scene based on the town
 * the player is currently standing in (falling back to the region's opening town or king element).
 */
export function resolveShopTownContext(state: CampaignState): ShopTownThemeConfig {
  const currentNode = state.currentNodeId
    ? state.nodes.find((n) => n.id === state.currentNodeId) ?? null
    : null;
  const fallbackNode =
    currentNode ??
    state.nodes.find((n) => n.tier === 0) ??
    state.nodes[0] ??
    null;

  const theme: TownTheme =
    currentNode?.townTheme ??
    fallbackNode?.townTheme ??
    (state.activeKingElement === 'omni'
      ? 'omni'
      : state.activeKingElement === 'ice'
        ? 'ice'
        : state.activeKingElement === 'lightning'
          ? 'lightning'
          : state.realmLevel <= 1
            ? 'neutral'
            : 'fire');

  const isCastle = currentNode?.type === 'castle';
  const townName = currentNode?.name ?? fallbackNode?.name ?? state.activeRegionName ?? 'Dark Frontier';
  const base = THEME_CONFIGS[theme];

  return {
    ...base,
    isCastle,
    townName,
  };
}

/**
 * Maps each Dark Market ShopItem ID to its specialized 3D booth architecture, vendor rig & display props.
 */
export function getShopBoothArchetype(itemId: string): ShopBoothArchetype {
  if (itemId.startsWith('shop_ossuary')) {
    return {
      propKind: 'ossuary',
      boothLabel: 'Ossuary',
      vendorKind: 'skeleton_brute',
      accentHex: 0x62e688,
      accentCss: '#78e08f',
    };
  }
  if (itemId.startsWith('shop_spell')) {
    return {
      propKind: 'grimoire',
      boothLabel: 'Grimoires',
      vendorKind: 'skeleton_mage',
      accentHex: 0xc77dff,
      accentCss: '#d99bff',
    };
  }
  if (itemId.startsWith('shop_forge_golem') || itemId.startsWith('shop_fortify_lieutenants')) {
    return {
      propKind: 'foundry',
      boothLabel: 'Foundry',
      vendorKind: 'golem_clay',
      accentHex: 0xff8c38,
      accentCss: '#ff9f43',
    };
  }
  if (itemId.startsWith('shop_phylactery')) {
    return {
      propKind: 'apothecary',
      boothLabel: 'Apothecary',
      vendorKind: 'skeleton_healer',
      accentHex: 0x52e59b,
      accentCss: '#62e688',
    };
  }
  if (itemId.startsWith('shop_shield')) {
    return {
      propKind: 'armory',
      boothLabel: 'Bone Armory',
      vendorKind: 'skeleton_archer',
      accentHex: 0x7ce8ff,
      accentCss: '#7ce8ff',
    };
  }
  return {
    propKind: 'ledger',
    boothLabel: 'Smuggler',
    vendorKind: 'cleric',
    accentHex: 0xffd166,
    accentCss: '#ffd166',
  };
}

export type ShopMarketActorKind = 'patron' | 'dog' | 'horse' | 'cart' | 'chicken' | 'squirrel';

export interface ShopMarketCrowdEntry {
  kind: ShopMarketActorKind;
  count: number;
  laneRadius: number;
  speed: number;
}

/**
 * Deterministic plan for dynamic background life milling around the 3D Dark Market Bazaar
 * (shoppers/patrons, trotting dogs, horses, horse-drawn rolling supply carts, chickens & squirrels)
 * positioned on the cobblestone thoroughfare directly behind and flanking the 6 market booths.
 */
export function getShopMarketCrowdPlan(theme: TownTheme): ShopMarketCrowdEntry[] {
  const isWoodland = theme === 'forest';
  return [
    { kind: 'patron', count: 6, laneRadius: 11.4, speed: 1.45 },
    { kind: 'dog', count: 3, laneRadius: 10.6, speed: 2.35 },
    { kind: 'horse', count: 2, laneRadius: 13.4, speed: 1.95 },
    { kind: 'cart', count: 2, laneRadius: 14.8, speed: 1.65 },
    { kind: 'chicken', count: isWoodland ? 2 : 3, laneRadius: 10.2, speed: 1.55 },
    { kind: 'squirrel', count: isWoodland ? 4 : 2, laneRadius: 12.2, speed: 2.75 },
  ];
}
