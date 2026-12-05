import type { CampaignNode, DragonElement, NodeType, TownTheme } from '../types';
import { getMapParchmentPalette } from './mapLayout';

export type TownArtId =
  | 'millbrook_hamlet'
  | 'oakhaven_village'
  | 'stonebridge_crossing'
  | 'wheatfield_parish'
  | 'ironpeak_hold'
  | 'cragwatch_village'
  | 'highstone_ridge'
  | 'granite_hollow'
  | 'blackwood_clearing'
  | 'thornhollow_grove'
  | 'elderpine_woods'
  | 'briarwatch_timber'
  | 'hexspire_temple'
  | 'sanctum_of_glyphs'
  | 'obsidian_altar'
  | 'moonwell_temple'
  | 'ashenforge_town'
  | 'emberhearth'
  | 'scorchwall_keep'
  | 'cinder_market'
  | 'frostgate_town'
  | 'rimebrook'
  | 'glacier_garrison'
  | 'snowdrift_bastion'
  | 'stormwatch_hold'
  | 'thunder_crag'
  | 'spirebolt_mint'
  | 'tempest_bastion'
  | 'cinder_crater'
  | 'caldera_of_ash'
  | 'emberpeak_roost'
  | 'glacier_hollow'
  | 'frostbite_spire'
  | 'permafrost_gorge'
  | 'stormspire_summit'
  | 'tempest_aerie'
  | 'king_castle'
  | 'eternal_throne';

export interface TownArtMetadata {
  id: TownArtId;
  titleHint: string;
  buildings: string[];
  entities: string[];
}

const EXACT_NAME_TO_ART: Readonly<Record<string, TownArtId>> = {
  'millbrook hamlet': 'millbrook_hamlet',
  'oakhaven village': 'oakhaven_village',
  'stonebridge crossing': 'stonebridge_crossing',
  'wheatfield parish': 'wheatfield_parish',
  'ironpeak hold': 'ironpeak_hold',
  'cragwatch village': 'cragwatch_village',
  'highstone ridge': 'highstone_ridge',
  'granite hollow': 'granite_hollow',
  'blackwood clearing': 'blackwood_clearing',
  'thornhollow grove': 'thornhollow_grove',
  'elderpine woods': 'elderpine_woods',
  'briarwatch timber': 'briarwatch_timber',
  'hexspire temple': 'hexspire_temple',
  'sanctum of glyphs': 'sanctum_of_glyphs',
  'obsidian altar': 'obsidian_altar',
  'moonwell temple': 'moonwell_temple',
  'ashenforge town': 'ashenforge_town',
  emberhearth: 'emberhearth',
  'scorchwall keep': 'scorchwall_keep',
  'cinder market': 'cinder_market',
  'frostgate town': 'frostgate_town',
  rimebrook: 'rimebrook',
  'glacier garrison': 'glacier_garrison',
  'snowdrift bastion': 'snowdrift_bastion',
  'stormwatch hold': 'stormwatch_hold',
  'thunder crag': 'thunder_crag',
  'spirebolt mint': 'spirebolt_mint',
  'tempest bastion': 'tempest_bastion',
  'cinder crater': 'cinder_crater',
  'caldera of ash': 'caldera_of_ash',
  'emberpeak roost': 'emberpeak_roost',
  'glacier hollow': 'glacier_hollow',
  'frostbite spire': 'frostbite_spire',
  'permafrost gorge': 'permafrost_gorge',
  'stormspire summit': 'stormspire_summit',
  'tempest aerie': 'tempest_aerie',
  'the eternal throne': 'eternal_throne',
};

export const TOWN_ART_METADATA: Readonly<Record<TownArtId, TownArtMetadata>> = {
  millbrook_hamlet: {
    id: 'millbrook_hamlet',
    titleHint: 'Watermill wheel over a winding brook',
    buildings: ['watermill', 'cottage'],
    entities: ['miller', 'villager', 'dog'],
  },
  oakhaven_village: {
    id: 'oakhaven_village',
    titleHint: 'Ancient sheltering oak & thatched cottages',
    buildings: ['great_oak', 'cottages'],
    entities: ['villager', 'woodcutter', 'dog', 'chickens'],
  },
  stonebridge_crossing: {
    id: 'stonebridge_crossing',
    titleHint: 'Triple-arched stone river bridge & tollhouse',
    buildings: ['stone_bridge', 'tollhouse'],
    entities: ['traveler', 'horse_wagon', 'dog'],
  },
  wheatfield_parish: {
    id: 'wheatfield_parish',
    titleHint: 'Windmill, chapel steeple & golden wheat sheaves',
    buildings: ['windmill', 'chapel'],
    entities: ['farmer', 'dog', 'sheep'],
  },
  ironpeak_hold: {
    id: 'ironpeak_hold',
    titleHint: 'Iron-veined peaks & fortified mountain gatehouse',
    buildings: ['iron_gatehouse', 'mountain_peaks'],
    entities: ['mountain_guard', 'dog'],
  },
  cragwatch_village: {
    id: 'cragwatch_village',
    titleHint: 'Cliffside beacon watchtower & alpine huts',
    buildings: ['beacon_tower', 'alpine_huts'],
    entities: ['scout', 'villager', 'dog'],
  },
  highstone_ridge: {
    id: 'highstone_ridge',
    titleHint: 'High stone monolith ridge & cliff footbridge',
    buildings: ['stone_lodge', 'ridge_bridge'],
    entities: ['mountaineer', 'dog', 'goat'],
  },
  granite_hollow: {
    id: 'granite_hollow',
    titleHint: 'Quarry hollow & timber mine shaft with ore cart',
    buildings: ['mine_shaft', 'ore_cart'],
    entities: ['miner', 'foreman', 'dog'],
  },
  blackwood_clearing: {
    id: 'blackwood_clearing',
    titleHint: 'Dark pine clearing with log cabin & hearth fire',
    buildings: ['log_cabin', 'campfire'],
    entities: ['woodsman', 'dog', 'squirrel'],
  },
  thornhollow_grove: {
    id: 'thornhollow_grove',
    titleHint: 'Briar archway & druid treehouses',
    buildings: ['thorn_arch', 'treehouse'],
    entities: ['ranger', 'dog', 'squirrel'],
  },
  elderpine_woods: {
    id: 'elderpine_woods',
    titleHint: 'Cathedral pines & timber watch-lodge',
    buildings: ['watch_lodge', 'elder_pines'],
    entities: ['forester', 'dog', 'deer'],
  },
  briarwatch_timber: {
    id: 'briarwatch_timber',
    titleHint: 'Timber stockade, sawmill & stacked logs',
    buildings: ['timber_stockade', 'sawmill'],
    entities: ['lumberjack', 'dog', 'horse'],
  },
  hexspire_temple: {
    id: 'hexspire_temple',
    titleHint: 'Hexagonal arcane spire with orbiting glyph rings',
    buildings: ['hex_spire', 'sanctum_wings'],
    entities: ['acolyte', 'apprentice', 'dog'],
  },
  sanctum_of_glyphs: {
    id: 'sanctum_of_glyphs',
    titleHint: 'Rune-carved colonnade & levitating glyph obelisks',
    buildings: ['glyph_colonnade', 'obelisks'],
    entities: ['scholar', 'apprentice', 'dog'],
  },
  obsidian_altar: {
    id: 'obsidian_altar',
    titleHint: 'Stepped obsidian ziggurat & brazier pillars',
    buildings: ['obsidian_ziggurat', 'braziers'],
    entities: ['cultist', 'acolyte', 'dog'],
  },
  moonwell_temple: {
    id: 'moonwell_temple',
    titleHint: 'Crescent moon reflecting basin & arched pillars',
    buildings: ['moonwell_basin', 'temple_arches'],
    entities: ['priestess', 'apprentice', 'dog'],
  },
  ashenforge_town: {
    id: 'ashenforge_town',
    titleHint: 'Smoking twin foundry chimneys & glowing anvil hall',
    buildings: ['foundry_hall', 'smokestacks'],
    entities: ['blacksmith', 'helper', 'dog'],
  },
  emberhearth: {
    id: 'emberhearth',
    titleHint: 'Hearth cottages around a central volcanic bonfire',
    buildings: ['hearth_cottages', 'central_bonfire'],
    entities: ['villager', 'firetender', 'dog'],
  },
  scorchwall_keep: {
    id: 'scorchwall_keep',
    titleHint: 'Charred battlements & flaming wall cauldrons',
    buildings: ['scorchwall_keep', 'fire_cauldrons'],
    entities: ['fire_guard', 'captain', 'dog'],
  },
  cinder_market: {
    id: 'cinder_market',
    titleHint: 'Striped market awnings & glowing coal-cart stalls',
    buildings: ['market_stalls', 'canopy_tent'],
    entities: ['merchant', 'shopper', 'dog', 'donkey'],
  },
  frostgate_town: {
    id: 'frostgate_town',
    titleHint: 'Ice-draped stone city gate & frosted towers',
    buildings: ['frost_gatehouse', 'snow_houses'],
    entities: ['frost_guard', 'traveler', 'husky_dog'],
  },
  rimebrook: {
    id: 'rimebrook',
    titleHint: 'Frozen icy creek with snow-laden timber bridge',
    buildings: ['ice_bridge', 'snow_cottage'],
    entities: ['ice_fisher', 'villager', 'sled_dog'],
  },
  glacier_garrison: {
    id: 'glacier_garrison',
    titleHint: 'Barracks carved into towering glacier cliffs',
    buildings: ['glacier_barracks', 'ice_cliffs'],
    entities: ['winter_soldier', 'officer', 'wolfhound'],
  },
  snowdrift_bastion: {
    id: 'snowdrift_bastion',
    titleHint: 'Snow-banked fortress with icicle eaves & lanterns',
    buildings: ['snow_bastion', 'watch_lantern'],
    entities: ['frost_sentry', 'villager', 'snow_dog'],
  },
  stormwatch_hold: {
    id: 'stormwatch_hold',
    titleHint: 'Cliffside lightning-rod watchtower crackling with arcs',
    buildings: ['lightning_watchtower', 'hold_wall'],
    entities: ['storm_watcher', 'guard', 'dog'],
  },
  thunder_crag: {
    id: 'thunder_crag',
    titleHint: 'Split storm-blasted crag canyon & copper pylons',
    buildings: ['tesla_pylons', 'crag_shacks'],
    entities: ['storm_mage', 'scout', 'dog'],
  },
  spirebolt_mint: {
    id: 'spirebolt_mint',
    titleHint: 'Domed royal coin mint with twin lightning conductors',
    buildings: ['domed_mint', 'coin_vault'],
    entities: ['mint_guard', 'merchant', 'watchdog'],
  },
  tempest_bastion: {
    id: 'tempest_bastion',
    titleHint: 'Wind-whipped storm fortress with snapping banners',
    buildings: ['tempest_fortress', 'storm_banners'],
    entities: ['tempest_knight', 'squire', 'war_dog'],
  },
  cinder_crater: {
    id: 'cinder_crater',
    titleHint: 'Smoking volcanic caldera & coiled Fire Dragon',
    buildings: ['volcanic_caldera', 'ruined_tower'],
    entities: ['fire_dragon', 'fleeing_villager', 'dog'],
  },
  caldera_of_ash: {
    id: 'caldera_of_ash',
    titleHint: 'Ash-choked magma basin & obsidian fangs',
    buildings: ['obsidian_spires', 'ash_ruins'],
    entities: ['fire_dragon', 'scout', 'dog'],
  },
  emberpeak_roost: {
    id: 'emberpeak_roost',
    titleHint: 'Burning volcanic summit nest & perched wyrm',
    buildings: ['ember_peak', 'stone_arch'],
    entities: ['fire_dragon', 'watcher', 'dog'],
  },
  glacier_hollow: {
    id: 'glacier_hollow',
    titleHint: 'Icicle-draped glacial cavern & Frost Wyrm hoard',
    buildings: ['ice_cavern', 'frozen_ruins'],
    entities: ['ice_dragon', 'explorer', 'husky_dog'],
  },
  frostbite_spire: {
    id: 'frostbite_spire',
    titleHint: 'Razor glacial needle peak & circling Frost Wyrm',
    buildings: ['ice_needle', 'frost_cairn'],
    entities: ['ice_dragon', 'hunter', 'sled_dog'],
  },
  permafrost_gorge: {
    id: 'permafrost_gorge',
    titleHint: 'Deep icy canyon, frozen bridge & Frost Wyrm',
    buildings: ['gorge_bridge', 'ice_cliffs'],
    entities: ['ice_dragon', 'scout', 'sled_dog'],
  },
  stormspire_summit: {
    id: 'stormspire_summit',
    titleHint: 'Cloud-piercing thunder peak & Storm Wyrm',
    buildings: ['storm_spire', 'cliff_shrine'],
    entities: ['storm_dragon', 'watcher', 'dog'],
  },
  tempest_aerie: {
    id: 'tempest_aerie',
    titleHint: 'Sky-high lightning aerie & wind-bent pines',
    buildings: ['crag_aerie', 'wind_pines'],
    entities: ['storm_dragon', 'ranger', 'dog'],
  },
  king_castle: {
    id: 'king_castle',
    titleHint: 'Grand multi-turreted Sovereign Citadel & royal banners',
    buildings: ['royal_citadel', 'curtain_wall'],
    entities: ['royal_knight', 'herald', 'royal_hound'],
  },
  eternal_throne: {
    id: 'eternal_throne',
    titleHint: 'Colossal Obsidian-Gold Tri-Elemental Imperial Palace',
    buildings: ['eternal_palace', 'tri_spires'],
    entities: ['omniking_guard', 'knight', 'imperial_hound'],
  },
};

export const ALL_UNIQUE_TOWN_ART_IDS = Object.keys(TOWN_ART_METADATA) as TownArtId[];

export function getTownArtMetadata(id: TownArtId): TownArtMetadata {
  return TOWN_ART_METADATA[id];
}

/**
 * Deterministic resolver mapping every unique town, dragon lair, and castle name to its
 * exact thematic parchment illustration recipe.
 */
export function resolveUniqueTownArtId(
  node: Pick<CampaignNode, 'name' | 'type' | 'townTheme' | 'dragonElement'>
): TownArtId {
  const norm = node.name.trim().toLowerCase();
  const exact = EXACT_NAME_TO_ART[norm];
  if (exact) return exact;

  if (node.townTheme === 'omni' || norm.includes('eternal throne')) return 'eternal_throne';
  if (node.type === 'castle' || norm.includes('citadel') || norm.includes('palace')) return 'king_castle';

  if (node.type === 'dragon_lair') {
    const el: DragonElement =
      node.dragonElement ??
      (node.townTheme === 'ice' ? 'ice' : node.townTheme === 'lightning' ? 'lightning' : 'fire');
    if (el === 'ice') return 'glacier_hollow';
    if (el === 'lightning') return 'stormspire_summit';
    return 'cinder_crater';
  }

  // Keyword fallback for any future or procedural town names
  if (norm.includes('mill')) return 'millbrook_hamlet';
  if (norm.includes('bridge')) return 'stonebridge_crossing';
  if (norm.includes('wheat') || norm.includes('parish')) return 'wheatfield_parish';
  if (norm.includes('oak')) return 'oakhaven_village';
  if (norm.includes('forge') || norm.includes('foundry')) return 'ashenforge_town';
  if (norm.includes('market')) return 'cinder_market';
  if (norm.includes('hearth') || norm.includes('ember')) return 'emberhearth';
  if (norm.includes('mint') || norm.includes('vault')) return 'spirebolt_mint';
  if (norm.includes('moon')) return 'moonwell_temple';
  if (norm.includes('obsidian') || norm.includes('altar')) return 'obsidian_altar';
  if (norm.includes('glyph') || norm.includes('sanctum')) return 'sanctum_of_glyphs';
  if (norm.includes('rime') || norm.includes('brook')) return 'rimebrook';
  if (norm.includes('glacier')) return 'glacier_garrison';
  if (norm.includes('snow')) return 'snowdrift_bastion';
  if (norm.includes('granite') || norm.includes('mine')) return 'granite_hollow';
  if (norm.includes('ridge') || norm.includes('stone')) return 'highstone_ridge';
  if (norm.includes('crag') && node.townTheme === 'mountain') return 'cragwatch_village';
  if (norm.includes('timber') || norm.includes('briar')) return 'briarwatch_timber';
  if (norm.includes('thorn')) return 'thornhollow_grove';
  if (norm.includes('pine')) return 'elderpine_woods';

  // Theme fallback
  const fallbackByTheme: Record<TownTheme, TownArtId> = {
    neutral: 'oakhaven_village',
    mountain: 'ironpeak_hold',
    cave: 'granite_hollow',
    plains: 'wheatfield_parish',
    forest: 'blackwood_clearing',
    temple: 'hexspire_temple',
    fire: 'scorchwall_keep',
    ice: 'frostgate_town',
    lightning: 'stormwatch_hold',
    omni: 'eternal_throne',
  };
  return fallbackByTheme[node.townTheme] ?? 'oakhaven_village';
}

/* ---------- Reusable Hand-Inked Parchment Micro-Primitives (Entities & Landmarks) ---------- */

function inkPerson(
  x: number,
  y: number,
  ink: string,
  opts?: { hat?: 'hood' | 'helm' | 'wizard' | 'farmer'; prop?: 'spear' | 'staff' | 'axe' | 'sack' }
): string {
  const hatSvg =
    opts?.hat === 'wizard'
      ? `<polygon points="${x - 3.5},${y - 10.5} ${x},${y - 16} ${x + 3.5},${y - 10.5}" fill="${ink}"/>`
      : opts?.hat === 'helm'
        ? `<path d="M${x - 2.6} ${y - 10.5} Q${x} ${y - 14.5} ${x + 2.6} ${y - 10.5} Z" fill="${ink}"/>`
        : opts?.hat === 'farmer'
          ? `<line x1="${x - 4.2}" y1="${y - 11.2}" x2="${x + 4.2}" y2="${y - 11.2}" stroke="${ink}" stroke-width="1.3"/>`
          : '';
  const propSvg =
    opts?.prop === 'spear'
      ? `<line x1="${x + 3.4}" y1="${y - 14.5}" x2="${x + 3.4}" y2="${y}" stroke="${ink}" stroke-width="1"/>`
      : opts?.prop === 'staff'
        ? `<line x1="${x + 3.6}" y1="${y - 14}" x2="${x + 3.6}" y2="${y}" stroke="${ink}" stroke-width="1"/><circle cx="${x + 3.6}" cy="${y - 14.5}" r="1.4" fill="#d48a28"/>`
        : opts?.prop === 'axe'
          ? `<line x1="${x + 3}" y1="${y - 11}" x2="${x + 5.5}" y2="${y - 4}" stroke="${ink}" stroke-width="1"/><path d="M${x + 4.5} ${y - 11.5} L${x + 6.5} ${y - 9.5} L${x + 4.2} ${y - 8.5} Z" fill="${ink}"/>`
          : opts?.prop === 'sack'
            ? `<ellipse cx="${x - 3.6}" cy="${y - 7.5}" rx="2.4" ry="3" fill="#c7ab7c" stroke="${ink}" stroke-width="0.9"/>`
            : '';
  const body =
    opts?.hat === 'hood' || opts?.hat === 'wizard'
      ? `<path d="M${x - 3.4} ${y} L${x - 2} ${y - 9} L${x + 2} ${y - 9} L${x + 3.4} ${y} Z" fill="${ink}"/>`
      : `<line x1="${x}" y1="${y - 8.8}" x2="${x}" y2="${y - 3.5}" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>
         <line x1="${x}" y1="${y - 3.8}" x2="${x - 2}" y2="${y}" stroke="${ink}" stroke-width="1.15"/>
         <line x1="${x}" y1="${y - 3.8}" x2="${x + 2}" y2="${y}" stroke="${ink}" stroke-width="1.15"/>
         <line x1="${x - 2.6}" y1="${y - 6.6}" x2="${x + 2.6}" y2="${y - 6.6}" stroke="${ink}" stroke-width="1.1"/>`;
  return `<g class="town-entity-person"><circle cx="${x}" cy="${y - 10.6}" r="2.1" fill="${ink}"/>${hatSvg}${body}${propSvg}</g>`;
}

function inkDog(x: number, y: number, ink: string, dir: 1 | -1 = 1): string {
  return `
    <g class="town-entity-dog" transform="translate(${x}, ${y}) scale(${dir}, 1)">
      <ellipse cx="0" cy="-3.2" rx="4.2" ry="2.1" fill="${ink}"/>
      <circle cx="4.3" cy="-5.2" r="1.9" fill="${ink}"/>
      <polygon points="3.4,-6.8 4.4,-8.6 5.2,-6.6" fill="${ink}"/>
      <path d="M-3.8 -4.0 Q-6.4 -6.8 -5.2 -7.6" fill="none" stroke="${ink}" stroke-width="1.15" stroke-linecap="round"/>
      <line x1="-2.4" y1="-1.8" x2="-2.8" y2="0" stroke="${ink}" stroke-width="1.1"/>
      <line x1="-0.8" y1="-1.6" x2="-0.5" y2="0" stroke="${ink}" stroke-width="1.1"/>
      <line x1="1.8" y1="-1.6" x2="1.6" y2="0" stroke="${ink}" stroke-width="1.1"/>
      <line x1="3.1" y1="-1.8" x2="3.7" y2="0" stroke="${ink}" stroke-width="1.1"/>
    </g>`;
}

function inkCottage(x: number, y: number, w: number, h: number, ink: string, wash: string): string {
  const roofH = Math.round(h * 0.56);
  return `
    <g class="town-building-cottage">
      <rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${wash}" stroke="${ink}" stroke-width="1.2"/>
      <polygon points="${x - 3},${y - h} ${x + w / 2},${y - h - roofH} ${x + w + 3},${y - h}" fill="${ink}" opacity="0.82"/>
      <rect x="${x + w * 0.68}" y="${y - h - roofH + 2}" width="3.2" height="${Math.max(4, roofH - 2)}" fill="${ink}"/>
      <rect x="${x + w * 0.38}" y="${y - h * 0.52}" width="${Math.max(3.6, w * 0.24)}" height="${h * 0.52}" fill="${ink}"/>
      <rect x="${x + w * 0.14}" y="${y - h * 0.72}" width="3.2" height="3.2" fill="#f3c56a" stroke="${ink}" stroke-width="0.7"/>
    </g>`;
}

function inkTower(x: number, y: number, w: number, h: number, ink: string, wash: string, spire = false): string {
  const cap = spire
    ? `<polygon points="${x - 2},${y - h} ${x + w / 2},${y - h - 14} ${x + w + 2},${y - h}" fill="${ink}"/>`
    : `<path d="M${x - 1} ${y - h} L${x - 1} ${y - h - 4} L${x + w * 0.25} ${y - h - 4} L${x + w * 0.25} ${y - h - 1} L${x + w * 0.5} ${y - h - 1} L${x + w * 0.5} ${y - h - 4} L${x + w * 0.75} ${y - h - 4} L${x + w * 0.75} ${y - h - 1} L${x + w + 1} ${y - h - 1} L${x + w + 1} ${y - h} Z" fill="${ink}"/>`;
  return `
    <g class="town-building-tower">
      <rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${wash}" stroke="${ink}" stroke-width="1.2"/>
      ${cap}
      <rect x="${x + w * 0.36}" y="${y - h * 0.68}" width="${Math.max(2.6, w * 0.28)}" height="5.5" rx="1.2" fill="${ink}"/>
    </g>`;
}

function inkPine(x: number, y: number, s: number, ink: string, tint = '#486842'): string {
  return `
    <g transform="translate(${x}, ${y}) scale(${s})">
      <line x1="0" y1="0" x2="0" y2="-5" stroke="${ink}" stroke-width="1.5"/>
      <polygon points="-7,-4 0,-15 7,-4" fill="${tint}" stroke="${ink}" stroke-width="1" opacity="0.84"/>
      <polygon points="-5.5,-10 0,-20 5.5,-10" fill="${tint}" stroke="${ink}" stroke-width="1" opacity="0.9"/>
    </g>`;
}

function inkDragonSilhouette(x: number, y: number, ink: string, glow: string): string {
  return `
    <g class="town-entity-dragon" transform="translate(${x}, ${y})">
      <path d="M-16 2 Q-10 -12 -2 -4 Q2 -15 12 -10 Q6 -2 14 2 Q4 3 0 6 Q-8 8 -16 2 Z" fill="${ink}" stroke="${glow}" stroke-width="1"/>
      <path d="M-15 3 Q-22 8 -18 12" fill="none" stroke="${ink}" stroke-width="1.6"/>
      <circle cx="9.5" cy="-3.5" r="1.2" fill="${glow}"/>
    </g>`;
}

function inkSquirrel(x: number, y: number, ink: string): string {
  return `
    <g class="town-entity-squirrel" transform="translate(${x}, ${y})">
      <ellipse cx="0" cy="-2.2" rx="2.3" ry="1.6" fill="${ink}"/>
      <circle cx="2.3" cy="-3.6" r="1.2" fill="${ink}"/>
      <path d="M-2 -2.4 Q-5 -7.5 -1.4 -7.2 Q-0.5 -5 -1.5 -3" fill="none" stroke="${ink}" stroke-width="1.4" stroke-linecap="round"/>
    </g>`;
}

function inkHorse(x: number, y: number, ink: string): string {
  return `
    <g class="town-entity-horse" transform="translate(${x}, ${y})">
      <ellipse cx="0" cy="-5.8" rx="5.6" ry="2.8" fill="${ink}"/>
      <path d="M4.2 -6.8 L7.4 -11.4 L9.8 -9.8 L6.2 -5.4 Z" fill="${ink}"/>
      <path d="M-5.4 -6.6 Q-8.2 -4.8 -7.2 -2" fill="none" stroke="${ink}" stroke-width="1.3"/>
      <line x1="-3.8" y1="-3.5" x2="-4.2" y2="0" stroke="${ink}" stroke-width="1.2"/>
      <line x1="-1.5" y1="-3.2" x2="-1.2" y2="0" stroke="${ink}" stroke-width="1.2"/>
      <line x1="2.4" y1="-3.2" x2="2.2" y2="0" stroke="${ink}" stroke-width="1.2"/>
      <line x1="4.4" y1="-3.5" x2="5" y2="0" stroke="${ink}" stroke-width="1.2"/>
    </g>`;
}

function buildTownSceneBody(artId: TownArtId, ink: string, wash: string, accent: string): string {
  switch (artId) {
    case 'millbrook_hamlet':
      return `
        <!-- Winding brook & watermill wheel + miller + dog -->
        <path d="M8 58 Q48 48 84 54 T154 48 L154 64 L8 64 Z" fill="#6b96ad" opacity="0.42" stroke="${ink}" stroke-width="1"/>
        ${inkCottage(24, 52, 24, 18, ink, wash)}
        ${inkCottage(66, 52, 26, 22, ink, wash)}
        <!-- Wooden spoked waterwheel turning in the brook -->
        <circle cx="94" cy="48" r="10.5" fill="none" stroke="${ink}" stroke-width="1.8"/>
        <circle cx="94" cy="48" r="2.2" fill="${ink}"/>
        <path d="M83.5 48 L104.5 48 M94 37.5 L94 58.5 M86.6 40.6 L101.4 55.4 M101.4 40.6 L86.6 55.4" stroke="${ink}" stroke-width="1.1"/>
        ${inkPine(14, 52, 0.72, ink)}
        ${inkPerson(54, 53, ink, { hat: 'farmer', prop: 'sack' })}
        ${inkPerson(118, 53, ink)}
        ${inkDog(132, 54, ink, -1)}
      `;

    case 'oakhaven_village':
      return `
        <!-- Giant sheltering oak tree + thatched cottages + villagers + dog + chickens -->
        <path d="M74 54 L76 28 L84 28 L86 54 Z" fill="#634529" stroke="${ink}" stroke-width="1.2"/>
        <path d="M46 31 Q54 11 80 12 Q106 11 114 31 Q104 37 80 35 Q56 37 46 31 Z" fill="#5e7f4e" opacity="0.72" stroke="${ink}" stroke-width="1.3"/>
        ${inkCottage(16, 55, 24, 17, ink, wash)}
        ${inkCottage(118, 55, 26, 18, ink, wash)}
        ${inkPerson(52, 56, ink, { prop: 'axe' })}
        ${inkPerson(96, 56, ink)}
        ${inkDog(68, 57, ink, 1)}
        <circle cx="108" cy="55" r="1.6" fill="${ink}"/><circle cx="112" cy="56" r="1.5" fill="${ink}"/>
      `;

    case 'stonebridge_crossing':
      return `
        <!-- Triple-arched stone river bridge + tollhouse + wagon + traveler + dog -->
        <path d="M22 52 Q80 62 138 52 L144 64 L16 64 Z" fill="#6b96ad" opacity="0.45"/>
        <path d="M18 44 L142 44 L142 56 L124 56 A11 10 0 0 0 102 56 L92 56 A12 11 0 0 0 68 56 L58 56 A11 10 0 0 0 36 56 L18 56 Z" fill="#c6b599" stroke="${ink}" stroke-width="1.3"/>
        ${inkTower(12, 44, 16, 24, ink, wash, true)}
        ${inkCottage(124, 44, 22, 16, ink, wash)}
        <!-- Horse & covered wagon crossing bridge -->
        <rect x="64" y="34" width="18" height="8" rx="2" fill="${wash}" stroke="${ink}" stroke-width="1.1"/>
        <circle cx="68" cy="43" r="3" fill="none" stroke="${ink}" stroke-width="1.2"/>
        <circle cx="79" cy="43" r="3" fill="none" stroke="${ink}" stroke-width="1.2"/>
        ${inkHorse(90, 44, ink)}
        ${inkPerson(46, 44, ink, { prop: 'spear' })}
        ${inkDog(110, 44, ink, -1)}
      `;

    case 'wheatfield_parish':
      return `
        <!-- Golden wheat sheaves + windmill + chapel steeple + farmer + sheepdog -->
        <g stroke="#a87924" stroke-width="1.2" opacity="0.75">
          <path d="M12 56 L15 44 M18 56 L21 43 M24 56 L27 44 M30 56 L33 43 M128 56 L131 44 M134 56 L137 43 M140 56 L143 44"/>
        </g>
        <!-- Windmill with 4 lattice sails -->
        <polygon points="48,56 54,24 64,24 70,56" fill="${wash}" stroke="${ink}" stroke-width="1.2"/>
        <path d="M59 27 L44 14 M59 27 L74 40 M59 27 L72 12 M59 27 L46 42" stroke="${ink}" stroke-width="1.4"/>
        <!-- Parish chapel steeple -->
        ${inkCottage(92, 56, 26, 18, ink, wash)}
        <polygon points="97,38 105,15 113,38" fill="${ink}"/>
        <line x1="105" y1="10" x2="105" y2="16" stroke="${ink}" stroke-width="1.3"/><line x1="102" y1="13" x2="108" y2="13" stroke="${ink}" stroke-width="1.3"/>
        ${inkPerson(80, 56, ink, { hat: 'farmer', prop: 'spear' })}
        ${inkDog(38, 57, ink, 1)}
      `;

    case 'ironpeak_hold':
      return `
        <!-- Iron-veined peaks + fortified iron gatehouse + guards + mastiff -->
        <polygon points="8,56 38,14 68,56" fill="#9ea6b0" opacity="0.55" stroke="${ink}" stroke-width="1.3"/>
        <polygon points="94,56 126,12 154,56" fill="#8b94a0" opacity="0.6" stroke="${ink}" stroke-width="1.3"/>
        <path d="M32 24 L38 14 L44 24 Z M120 22 L126 12 L132 22 Z" fill="#f0f4f8" opacity="0.75"/>
        ${inkTower(56, 56, 14, 30, ink, '#b8b2a6')}
        ${inkTower(90, 56, 14, 30, ink, '#b8b2a6')}
        <rect x="70" y="34" width="20" height="22" fill="#a8a096" stroke="${ink}" stroke-width="1.2"/>
        <path d="M75 56 L75 44 Q80 39 85 44 L85 56 Z" fill="${ink}"/>
        ${inkPerson(46, 56, ink, { hat: 'helm', prop: 'spear' })}
        ${inkPerson(112, 56, ink, { hat: 'helm', prop: 'spear' })}
        ${inkDog(80, 58, ink, 1)}
      `;

    case 'cragwatch_village':
      return `
        <!-- Cliffside beacon watchtower + alpine huts + scout + barking hound -->
        <path d="M8 58 L30 34 L62 34 L82 58 Z" fill="#a29d94" opacity="0.55" stroke="${ink}" stroke-width="1.2"/>
        ${inkTower(36, 34, 15, 22, ink, wash)}
        <!-- Glowing signal fire on watchtower -->
        <path d="M43 12 Q47 4 43 2 Q39 6 43 12 Z" fill="#ff7b29" stroke="${ink}" stroke-width="0.7"/>
        ${inkCottage(86, 56, 22, 16, ink, wash)}
        ${inkCottage(114, 56, 20, 14, ink, wash)}
        ${inkPine(142, 56, 0.8, ink)}
        ${inkPerson(64, 56, ink, { prop: 'spear' })}
        ${inkPerson(108, 57, ink)}
        ${inkDog(76, 57, ink, -1)}
      `;

    case 'highstone_ridge':
      return `
        <!-- Twin monolith stone ridge + hanging bridge + stone lodge + mountaineer + dog -->
        <polygon points="10,58 26,18 52,24 56,58" fill="#9ea3a8" opacity="0.58" stroke="${ink}" stroke-width="1.2"/>
        <polygon points="102,58 108,22 138,16 152,58" fill="#9ea3a8" opacity="0.58" stroke="${ink}" stroke-width="1.2"/>
        <path d="M48 34 Q80 42 108 34" fill="none" stroke="${ink}" stroke-width="1.6"/>
        <path d="M48 31 Q80 39 108 31" fill="none" stroke="${ink}" stroke-width="0.8" stroke-dasharray="3,2"/>
        ${inkCottage(114, 24, 18, 12, ink, wash)}
        ${inkPerson(76, 40, ink, { prop: 'staff' })}
        ${inkPerson(34, 24, ink)}
        ${inkDog(64, 57, ink, 1)}
        ${inkPine(88, 58, 0.72, ink)}
      `;

    case 'granite_hollow':
      return `
        <!-- Quarry walls + timber mine portal + ore cart + miners + dog -->
        <path d="M8 56 L18 24 L46 20 L66 36 L98 36 L118 20 L146 26 L154 56 Z" fill="#9a9690" opacity="0.45" stroke="${ink}" stroke-width="1.2"/>
        <!-- Timber-framed mine tunnel entrance -->
        <rect x="64" y="34" width="32" height="22" fill="#2a221d" stroke="${ink}" stroke-width="2"/>
        <line x1="62" y1="34" x2="98" y2="34" stroke="${ink}" stroke-width="2.6"/>
        <!-- Rail & ore cart -->
        <line x1="66" y1="56" x2="128" y2="56" stroke="${ink}" stroke-width="1.4"/>
        <polygon points="104,53 107,45 121,45 124,53" fill="#706860" stroke="${ink}" stroke-width="1.1"/>
        <circle cx="109" cy="55" r="2.2" fill="${ink}"/><circle cx="119" cy="55" r="2.2" fill="${ink}"/>
        ${inkPerson(46, 56, ink, { prop: 'axe' })}
        ${inkPerson(132, 56, ink, { hat: 'helm' })}
        ${inkDog(32, 57, ink, 1)}
      `;

    case 'blackwood_clearing':
      return `
        <!-- Dark pine ring + log cabin + crackling campfire + woodsman + hound + squirrel -->
        ${inkPine(16, 55, 1.05, ink, '#2f4a32')}
        ${inkPine(32, 54, 0.9, ink, '#2f4a32')}
        ${inkPine(130, 54, 0.95, ink, '#2f4a32')}
        ${inkPine(145, 55, 1.05, ink, '#2f4a32')}
        ${inkCottage(48, 55, 28, 18, ink, '#b5966e')}
        <!-- Campfire -->
        <path d="M95 55 Q99 45 103 55 Z" fill="#ff7b29" stroke="${ink}" stroke-width="0.9"/>
        ${inkPerson(84, 56, ink, { prop: 'axe' })}
        ${inkDog(112, 56, ink, -1)}
        ${inkSquirrel(122, 46, ink)}
      `;

    case 'thornhollow_grove':
      return `
        <!-- Twisted briar arch + treehouse canopy + hooded ranger + dog + squirrel -->
        <path d="M22 56 Q34 14 80 16 Q126 14 138 56" fill="none" stroke="${ink}" stroke-width="2.4"/>
        <path d="M34 32 L38 26 M52 19 L55 13 M108 19 L105 13 M126 32 L122 26" stroke="${ink}" stroke-width="1.2"/>
        ${inkCottage(66, 36, 26, 15, ink, wash)}
        ${inkPine(16, 56, 0.85, ink, '#3b5c3a')}
        ${inkPine(144, 56, 0.85, ink, '#3b5c3a')}
        ${inkPerson(54, 56, ink, { hat: 'hood', prop: 'staff' })}
        ${inkPerson(104, 56, ink, { hat: 'hood' })}
        ${inkDog(80, 57, ink, 1)}
        ${inkSquirrel(44, 56, ink)}
      `;

    case 'elderpine_woods':
      return `
        <!-- Colossal elder pines + timber watch-lodge + forester + dog -->
        ${inkPine(20, 56, 1.35, ink, '#355c3c')}
        ${inkPine(44, 55, 1.2, ink, '#355c3c')}
        ${inkPine(118, 55, 1.25, ink, '#355c3c')}
        ${inkPine(140, 56, 1.35, ink, '#355c3c')}
        ${inkTower(68, 56, 22, 26, ink, '#bfa074', true)}
        ${inkPerson(58, 57, ink, { prop: 'axe' })}
        ${inkPerson(100, 57, ink, { hat: 'hood' })}
        ${inkDog(82, 58, ink, -1)}
      `;

    case 'briarwatch_timber':
      return `
        <!-- Palisade log wall + stacked timber logs + sawmill + lumberjack + horse + dog -->
        <g stroke="${ink}" stroke-width="1.4">
          <line x1="16" y1="55" x2="16" y2="34"/><line x1="22" y1="55" x2="22" y2="33"/>
          <line x1="28" y1="55" x2="28" y2="34"/><line x1="34" y1="55" x2="34" y2="33"/>
        </g>
        ${inkCottage(42, 55, 30, 18, ink, wash)}
        <!-- Stacked timber logs -->
        <circle cx="84" cy="53" r="3" fill="#b0885a" stroke="${ink}" stroke-width="1"/>
        <circle cx="90" cy="53" r="3" fill="#b0885a" stroke="${ink}" stroke-width="1"/>
        <circle cx="87" cy="48" r="3" fill="#b0885a" stroke="${ink}" stroke-width="1"/>
        ${inkHorse(116, 56, ink)}
        ${inkPerson(76, 56, ink, { prop: 'axe' })}
        ${inkDog(136, 56, ink, -1)}
      `;

    case 'hexspire_temple':
      return `
        <!-- Hexagonal arcane spire + floating glyph rings + apprentices + hound -->
        <polygon points="70,56 76,12 84,12 90,56" fill="#c7b5d4" stroke="${ink}" stroke-width="1.3"/>
        <polygon points="73,16 80,4 87,16" fill="${accent}" stroke="${ink}" stroke-width="1.1"/>
        <ellipse cx="80" cy="22" rx="18" ry="4" fill="none" stroke="${accent}" stroke-width="1.2" stroke-dasharray="3,2"/>
        ${inkTower(44, 56, 14, 24, ink, wash, true)}
        ${inkTower(102, 56, 14, 24, ink, wash, true)}
        ${inkPerson(30, 56, ink, { hat: 'wizard', prop: 'staff' })}
        ${inkPerson(126, 56, ink, { hat: 'hood', prop: 'staff' })}
        ${inkDog(64, 57, ink, 1)}
      `;

    case 'sanctum_of_glyphs':
      return `
        <!-- Classical colonnaded glyph sanctum + levitating crystal obelisks + scholars + dog -->
        <polygon points="36,28 80,14 124,28" fill="${ink}" opacity="0.82"/>
        <rect x="42" y="28" width="76" height="28" fill="${wash}" stroke="${ink}" stroke-width="1.2"/>
        <g stroke="${ink}" stroke-width="2.2">
          <line x1="52" y1="28" x2="52" y2="56"/><line x1="68" y1="28" x2="68" y2="56"/>
          <line x1="92" y1="28" x2="92" y2="56"/><line x1="108" y1="28" x2="108" y2="56"/>
        </g>
        <polygon points="22,42 26,24 30,42 26,48" fill="${accent}" stroke="${ink}" stroke-width="1"/>
        <polygon points="130,42 134,24 138,42 134,48" fill="${accent}" stroke="${ink}" stroke-width="1"/>
        ${inkPerson(79, 56, ink, { hat: 'wizard', prop: 'staff' })}
        ${inkPerson(144, 56, ink, { hat: 'hood' })}
        ${inkDog(18, 57, ink, 1)}
      `;

    case 'obsidian_altar':
      return `
        <!-- Stepped obsidian ziggurat + flame braziers + dark acolytes + shadowy hound -->
        <rect x="40" y="46" width="80" height="10" fill="#3a2f42" stroke="${ink}" stroke-width="1.2"/>
        <rect x="52" y="36" width="56" height="10" fill="#2d2336" stroke="${ink}" stroke-width="1.2"/>
        <rect x="64" y="26" width="32" height="10" fill="#201829" stroke="${ink}" stroke-width="1.2"/>
        <polygon points="74,26 80,12 86,26" fill="${accent}" stroke="${ink}" stroke-width="1"/>
        <circle cx="48" cy="31" r="3" fill="#ff7b29"/><circle cx="112" cy="31" r="3" fill="#ff7b29"/>
        ${inkPerson(26, 56, ink, { hat: 'hood', prop: 'staff' })}
        ${inkPerson(134, 56, ink, { hat: 'hood', prop: 'staff' })}
        ${inkDog(122, 57, ink, -1)}
      `;

    case 'moonwell_temple':
      return `
        <!-- Crescent moon + glowing reflection pool + twin arched shrines + priestesses + hound -->
        <path d="M84 10 A7 7 0 1 0 84 22 A5.2 5.2 0 1 1 84 10 Z" fill="#ffe48c" stroke="${ink}" stroke-width="0.9"/>
        <ellipse cx="80" cy="52" rx="28" ry="6.5" fill="#7aaad6" opacity="0.6" stroke="${ink}" stroke-width="1.2"/>
        ${inkTower(26, 54, 16, 26, ink, wash, true)}
        ${inkTower(118, 54, 16, 26, ink, wash, true)}
        ${inkPerson(50, 55, ink, { hat: 'hood', prop: 'staff' })}
        ${inkPerson(110, 55, ink, { hat: 'hood' })}
        ${inkDog(142, 56, ink, -1)}
      `;

    case 'ashenforge_town':
      return `
        <!-- Twin smoking foundry chimneys + glowing forge arch + blacksmiths + dog -->
        <rect x="34" y="14" width="9" height="42" fill="#5e4b45" stroke="${ink}" stroke-width="1.2"/>
        <rect x="52" y="18" width="9" height="38" fill="#5e4b45" stroke="${ink}" stroke-width="1.2"/>
        <path d="M38 14 Q44 6 52 8 M56 18 Q64 10 72 12" fill="none" stroke="${ink}" stroke-width="1.4" opacity="0.45"/>
        <rect x="64" y="30" width="46" height="26" fill="${wash}" stroke="${ink}" stroke-width="1.3"/>
        <polygon points="60,30 87,18 114,30" fill="${ink}"/>
        <path d="M78 56 L78 42 Q87 35 96 42 L96 56 Z" fill="#ff6b24" stroke="${ink}" stroke-width="1.2"/>
        ${inkPerson(22, 56, ink, { prop: 'axe' })}
        ${inkPerson(122, 56, ink, { prop: 'axe' })}
        ${inkDog(138, 56, ink, -1)}
      `;

    case 'emberhearth':
      return `
        <!-- Ring of hearth cottages around roaring volcanic bonfire + villagers + dog -->
        ${inkCottage(16, 55, 26, 18, ink, wash)}
        ${inkCottage(118, 55, 26, 18, ink, wash)}
        <ellipse cx="80" cy="54" rx="18" ry="4.5" fill="#703824" stroke="${ink}" stroke-width="1.2"/>
        <path d="M70 53 Q74 32 80 26 Q86 34 90 53 Z" fill="#ff6b24" stroke="${ink}" stroke-width="1.1"/>
        <path d="M75 53 Q80 38 85 53 Z" fill="#ffd166"/>
        ${inkPerson(54, 56, ink, { prop: 'staff' })}
        ${inkPerson(104, 56, ink)}
        ${inkDog(64, 57, ink, 1)}
      `;

    case 'scorchwall_keep':
      return `
        <!-- Charred battlements + flaming braziers + fire guards + war-hound -->
        ${inkTower(24, 56, 18, 34, ink, '#8f6c62')}
        ${inkTower(118, 56, 18, 34, ink, '#8f6c62')}
        <rect x="42" y="34" width="76" height="22" fill="#9c796e" stroke="${ink}" stroke-width="1.3"/>
        <path d="M71 56 L71 42 Q80 36 89 42 L89 56 Z" fill="${ink}"/>
        <path d="M31 20 Q33 11 36 20 Z M125 20 Q127 11 130 20 Z" fill="#ff6b24"/>
        ${inkPerson(56, 56, ink, { hat: 'helm', prop: 'spear' })}
        ${inkPerson(104, 56, ink, { hat: 'helm', prop: 'spear' })}
        ${inkDog(80, 58, ink, 1)}
      `;

    case 'cinder_market':
      return `
        <!-- Striped market awnings + glowing coal carts + merchants + shoppers + dog -->
        <rect x="18" y="34" width="32" height="22" fill="${wash}" stroke="${ink}" stroke-width="1.2"/>
        <polygon points="15,34 34,24 53,34" fill="#c74624" stroke="${ink}" stroke-width="1.1"/>
        <rect x="64" y="32" width="34" height="24" fill="${wash}" stroke="${ink}" stroke-width="1.2"/>
        <polygon points="61,32 81,21 101,32" fill="#d9822b" stroke="${ink}" stroke-width="1.1"/>
        <rect x="112" y="35" width="30" height="21" fill="${wash}" stroke="${ink}" stroke-width="1.2"/>
        <polygon points="109,35 127,25 145,35" fill="#9e3322" stroke="${ink}" stroke-width="1.1"/>
        ${inkPerson(34, 56, ink, { prop: 'sack' })}
        ${inkPerson(81, 56, ink)}
        ${inkPerson(105, 56, ink)}
        ${inkDog(56, 57, ink, 1)}
      `;

    case 'frostgate_town':
      return `
        <!-- Ice-draped stone city gate + icicles + frost guards + husky -->
        ${inkTower(34, 56, 18, 34, ink, '#b8d4e6', true)}
        ${inkTower(108, 56, 18, 34, ink, '#b8d4e6', true)}
        <rect x="52" y="30" width="56" height="26" fill="#c7dfee" stroke="${ink}" stroke-width="1.3"/>
        <path d="M68 56 L68 39 Q80 32 92 39 L92 56 Z" fill="${ink}"/>
        <!-- Hanging icicles -->
        <path d="M55 30 L57 37 L59 30 M98 30 L100 37 L102 30" fill="#e6f7ff" stroke="${ink}" stroke-width="0.7"/>
        ${inkPerson(22, 56, ink, { hat: 'helm', prop: 'spear' })}
        ${inkPerson(134, 56, ink, { hat: 'hood' })}
        ${inkDog(80, 58, ink, -1)}
      `;

    case 'rimebrook':
      return `
        <!-- Frozen icy creek + timber snow bridge + ice fisher + cottage + sled dog -->
        <path d="M8 52 Q76 46 152 54 L152 64 L8 64 Z" fill="#9cd8f2" opacity="0.55" stroke="${ink}" stroke-width="1"/>
        <path d="M56 50 Q80 39 104 50" fill="none" stroke="${ink}" stroke-width="2.2"/>
        ${inkCottage(16, 50, 26, 18, ink, '#d8ebf5')}
        ${inkPine(136, 52, 0.9, ink, '#4c7585')}
        ${inkPerson(79, 44, ink, { hat: 'hood' })}
        ${inkPerson(116, 53, ink, { prop: 'spear' })}
        ${inkDog(46, 54, ink, 1)}
      `;

    case 'glacier_garrison':
      return `
        <!-- Towering glacier cliff + fortified barracks + marching soldiers + wolfhound -->
        <polygon points="8,56 30,12 68,26 84,10 124,22 152,56" fill="#a8d8f0" opacity="0.52" stroke="${ink}" stroke-width="1.2"/>
        <rect x="46" y="34" width="68" height="22" fill="#d4e6f2" stroke="${ink}" stroke-width="1.3"/>
        ${inkTower(44, 56, 12, 28, ink, '#c2dce8')}
        ${inkTower(104, 56, 12, 28, ink, '#c2dce8')}
        ${inkPerson(30, 56, ink, { hat: 'helm', prop: 'spear' })}
        ${inkPerson(78, 56, ink, { hat: 'helm', prop: 'spear' })}
        ${inkDog(128, 57, ink, -1)}
      `;

    case 'snowdrift_bastion':
      return `
        <!-- Snow-banked star-fortress + glowing lantern + sentries + snow dog -->
        <path d="M8 56 Q44 44 80 50 Q116 44 152 56 L152 64 L8 64 Z" fill="#e6f2fa" opacity="0.7" stroke="${ink}" stroke-width="1"/>
        ${inkTower(68, 52, 24, 34, ink, '#cce0ee', true)}
        <rect x="34" y="38" width="92" height="16" fill="#bfd6e6" stroke="${ink}" stroke-width="1.2"/>
        <circle cx="80" cy="24" r="2.6" fill="#ffe27a"/>
        ${inkPerson(46, 55, ink, { hat: 'helm', prop: 'spear' })}
        ${inkPerson(114, 55, ink, { hat: 'hood' })}
        ${inkDog(96, 56, ink, 1)}
      `;

    case 'stormwatch_hold':
      return `
        <!-- Cliffside lightning-rod watchtower + crackling bolts + watchers + dog -->
        <path d="M22 12 L28 24 L23 24 L30 36" fill="none" stroke="${accent}" stroke-width="1.6"/>
        <path d="M126 10 L120 22 L126 22 L119 34" fill="none" stroke="${accent}" stroke-width="1.6"/>
        ${inkTower(68, 56, 24, 38, ink, '#c4bed6', true)}
        <line x1="80" y1="4" x2="80" y2="12" stroke="${ink}" stroke-width="1.5"/>
        <circle cx="80" cy="5" r="2.2" fill="${accent}"/>
        <rect x="34" y="40" width="92" height="16" fill="${wash}" stroke="${ink}" stroke-width="1.2"/>
        ${inkPerson(48, 56, ink, { hat: 'helm', prop: 'spear' })}
        ${inkPerson(110, 56, ink, { hat: 'wizard', prop: 'staff' })}
        ${inkDog(94, 57, ink, -1)}
      `;

    case 'thunder_crag':
      return `
        <!-- Split storm-blasted crag canyon + copper lightning pylons + mage + dog -->
        <polygon points="8,56 26,14 66,56" fill="#8f89a6" opacity="0.55" stroke="${ink}" stroke-width="1.3"/>
        <polygon points="94,56 134,14 154,56" fill="#8f89a6" opacity="0.55" stroke="${ink}" stroke-width="1.3"/>
        <!-- Twin storm coil pylons -->
        <line x1="60" y1="56" x2="60" y2="26" stroke="${ink}" stroke-width="2"/>
        <line x1="100" y1="56" x2="100" y2="26" stroke="${ink}" stroke-width="2"/>
        <path d="M60 28 L74 22 L84 31 L100 26" fill="none" stroke="${accent}" stroke-width="1.8"/>
        ${inkCottage(68, 56, 24, 15, ink, wash)}
        ${inkPerson(46, 56, ink, { hat: 'wizard', prop: 'staff' })}
        ${inkDog(114, 57, ink, -1)}
      `;

    case 'spirebolt_mint':
      return `
        <!-- Domed royal coin mint + twin lightning conductors + guards + watchdog -->
        <path d="M54 32 A26 18 0 0 1 106 32 Z" fill="#d9b76a" stroke="${ink}" stroke-width="1.3"/>
        <rect x="46" y="32" width="68" height="24" fill="${wash}" stroke="${ink}" stroke-width="1.3"/>
        <line x1="56" y1="22" x2="56" y2="8" stroke="${ink}" stroke-width="1.4"/>
        <line x1="104" y1="22" x2="104" y2="8" stroke="${ink}" stroke-width="1.4"/>
        <path d="M56 10 L70 15 L88 9 L104 10" fill="none" stroke="${accent}" stroke-width="1.5"/>
        <circle cx="80" cy="43" r="5" fill="#ffd166" stroke="${ink}" stroke-width="1.1"/>
        ${inkPerson(30, 56, ink, { hat: 'helm', prop: 'spear' })}
        ${inkPerson(130, 56, ink, { prop: 'sack' })}
        ${inkDog(118, 57, ink, -1)}
      `;

    case 'tempest_bastion':
      return `
        <!-- Wind-whipped storm fortress + snapping banners + tempest knights + war dog -->
        <path d="M16 18 Q44 12 72 18 M88 14 Q116 8 144 14" fill="none" stroke="${ink}" stroke-width="1" opacity="0.4"/>
        ${inkTower(28, 56, 16, 34, ink, '#beb8cf')}
        ${inkTower(116, 56, 16, 34, ink, '#beb8cf')}
        <path d="M36 22 L36 10 L48 13 L36 16" fill="${accent}" stroke="${ink}" stroke-width="0.9"/>
        <path d="M124 22 L124 10 L136 13 L124 16" fill="${accent}" stroke="${ink}" stroke-width="0.9"/>
        <rect x="44" y="34" width="72" height="22" fill="${wash}" stroke="${ink}" stroke-width="1.3"/>
        ${inkPerson(62, 56, ink, { hat: 'helm', prop: 'spear' })}
        ${inkPerson(98, 56, ink, { hat: 'helm', prop: 'spear' })}
        ${inkDog(80, 57, ink, 1)}
      `;

    case 'cinder_crater':
    case 'caldera_of_ash':
    case 'emberpeak_roost': {
      const peakX = artId === 'emberpeak_roost' ? 80 : 48;
      return `
        <!-- Volcanic dragon lair + coiled Fire Dragon + ruined stone + fleeing folk & dog -->
        <polygon points="8,56 ${peakX},14 114,56" fill="#8f4c34" opacity="0.58" stroke="${ink}" stroke-width="1.3"/>
        <path d="M${peakX - 10} 22 Q${peakX} 12 ${peakX + 10} 22" fill="#ff6b24"/>
        ${inkTower(116, 56, 14, 22, ink, '#8a7a6e')}
        ${inkDragonSilhouette(84, 24, ink, '#ff7b29')}
        ${inkPerson(28, 56, ink, { prop: 'spear' })}
        ${inkDog(44, 57, ink, 1)}
      `;
    }

    case 'glacier_hollow':
    case 'frostbite_spire':
    case 'permafrost_gorge': {
      const spireShape =
        artId === 'frostbite_spire'
          ? `<polygon points="62,56 80,8 98,56" fill="#9cd8f2" opacity="0.65" stroke="${ink}" stroke-width="1.3"/>`
          : `<polygon points="10,56 44,16 74,56" fill="#9cd8f2" opacity="0.58" stroke="${ink}" stroke-width="1.3"/>
             <polygon points="86,56 122,16 152,56" fill="#9cd8f2" opacity="0.58" stroke="${ink}" stroke-width="1.3"/>`;
      return `
        <!-- Glacial dragon lair + Ice Dragon silhouette + explorers + husky -->
        ${spireShape}
        ${inkDragonSilhouette(82, 24, ink, '#7ce8ff')}
        ${inkPine(22, 56, 0.78, ink, '#4c7585')}
        ${inkPerson(124, 56, ink, { hat: 'hood', prop: 'spear' })}
        ${inkDog(108, 57, ink, 1)}
      `;
    }

    case 'stormspire_summit':
    case 'tempest_aerie':
      return `
        <!-- Storm dragon aerie + lightning arcs + Storm Dragon + lookout & hound -->
        <polygon points="18,56 54,18 90,56" fill="#8a82a6" opacity="0.56" stroke="${ink}" stroke-width="1.3"/>
        <polygon points="82,56 118,14 148,56" fill="#8a82a6" opacity="0.56" stroke="${ink}" stroke-width="1.3"/>
        <path d="M40 8 L46 20 L40 20 L48 32 M118 8 L112 20 L118 20 L110 32" fill="none" stroke="#c094ff" stroke-width="1.6"/>
        ${inkDragonSilhouette(80, 22, ink, '#c094ff')}
        ${inkPerson(32, 56, ink, { hat: 'hood', prop: 'staff' })}
        ${inkDog(126, 57, ink, -1)}
      `;

    case 'eternal_throne':
      return `
        <!-- Colossal Obsidian-Gold Tri-Elemental Imperial Palace + Giant Crown + Legion -->
        ${inkTower(22, 56, 14, 34, ink, '#3b3248', true)}
        ${inkTower(124, 56, 14, 34, ink, '#3b3248', true)}
        ${inkTower(64, 56, 32, 42, ink, '#2b2436', true)}
        <rect x="36" y="34" width="88" height="22" fill="#3b3248" stroke="#ffd166" stroke-width="1.2"/>
        <!-- Giant Golden Sovereign Crown hovering over Eternal Throne -->
        <polygon points="66,14 70,5 75,11 80,3 85,11 90,5 94,14" fill="#ffd166" stroke="${ink}" stroke-width="1"/>
        <circle cx="29" cy="18" r="2.8" fill="#ff6b24"/>
        <circle cx="131" cy="18" r="2.8" fill="#7ce8ff"/>
        ${inkPerson(48, 56, ink, { hat: 'helm', prop: 'spear' })}
        ${inkPerson(112, 56, ink, { hat: 'helm', prop: 'spear' })}
        ${inkDog(80, 58, ink, 1)}
      `;

    case 'king_castle':
    default:
      return `
        <!-- Grand multi-turreted Royal Citadel + banners + knights + royal hound -->
        ${inkTower(24, 56, 15, 34, ink, wash, true)}
        ${inkTower(121, 56, 15, 34, ink, wash, true)}
        ${inkTower(66, 56, 28, 40, ink, wash, true)}
        <rect x="39" y="34" width="82" height="22" fill="${wash}" stroke="${ink}" stroke-width="1.3"/>
        <path d="M72 56 L72 42 Q80 35 88 42 L88 56 Z" fill="${ink}"/>
        <path d="M80 12 L80 4 L92 7 L80 10" fill="${accent}" stroke="${ink}" stroke-width="0.9"/>
        ${inkPerson(50, 56, ink, { hat: 'helm', prop: 'spear' })}
        ${inkPerson(110, 56, ink, { hat: 'helm', prop: 'spear' })}
        ${inkDog(96, 57, ink, -1)}
      `;
  }
}

/**
 * Generates a unique, hand-inked parchment-map-style SVG vignette for any town, dragon lair,
 * or castle in the game — showing thematic landmarks, buildings, people, dogs, and local wildlife.
 */
export function buildUniqueTownSceneSvg(
  node: Pick<CampaignNode, 'name' | 'type' | 'townTheme' | 'dragonElement'>,
  opts?: { variant?: 'card' | 'banner' }
): string {
  const artId = resolveUniqueTownArtId(node);
  const pal = getMapParchmentPalette(node.townTheme);
  const ink = pal.inkColor;
  const accent = pal.roadActive;
  const wash = pal.parchmentLight;
  const isBanner = opts?.variant === 'banner';
  const body = buildTownSceneBody(artId, ink, wash, accent);

  return `
    <svg class="town-vignette-svg ${isBanner ? 'is-banner' : 'is-card'}" data-town-art="${artId}" viewBox="0 0 160 66" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect x="0" y="0" width="160" height="66" rx="4" fill="${pal.parchmentMid}"/>
      <rect x="2" y="2" width="156" height="62" rx="3" fill="${pal.parchmentLight}" opacity="0.55" stroke="${ink}" stroke-width="0.9" stroke-opacity="0.45"/>
      <!-- Soft parchment horizon hill & engraved ground line -->
      <path d="M2 54 Q46 46 84 52 Q124 46 158 53 L158 64 L2 64 Z" fill="${pal.parchmentEdge}" opacity="0.55"/>
      <line x1="6" y1="56" x2="154" y2="56" stroke="${ink}" stroke-width="0.9" opacity="0.48"/>
      ${body}
    </svg>
  `;
}
