import type { CampaignNode, KingElement, RegionNode, TownTheme } from '../types';

export interface MapRect {
  id: string;
  x: number; // center X (px)
  y: number; // center Y (px)
  w: number;
  h: number;
}

export interface RegionMapLayout {
  width: number;
  height: number;
  cardW: number;
  cardH: number;
  colSpacing: number;
  padX: number;
  tierXs: number[];
  positions: Map<string, MapRect>;
}

export interface AtlasMapLayout {
  width: number;
  height: number;
  cardW: number;
  cardH: number;
  colSpacing: number;
  padX: number;
  levelXs: number[];
  positions: Map<string, MapRect>;
}

export interface MapParchmentPalette {
  parchmentLight: string;
  parchmentMid: string;
  parchmentEdge: string;
  inkColor: string;
  accentTint: string;
  roadIdle: string;
  roadActive: string;
  roadCleared: string;
  sealColor: string;
}

export const REGION_MAP_CARD_W = 148;
export const REGION_MAP_CARD_H = 114;
export const REGION_MAP_HEIGHT = 650;
export const REGION_MAP_LANE_YS: readonly [number, number, number] = [154, 326, 498];

export const ATLAS_MAP_CARD_W = 144;
export const ATLAS_MAP_CARD_H = 108;
export const ATLAS_MAP_HEIGHT = 640;
export const ATLAS_MAP_LANE_YS: readonly [number, number, number] = [154, 322, 490];

export interface MapIllustrationBounds {
  dragonCenter: { x: number; y: number };
  dragonBox: { minX: number; maxX: number; minY: number; maxY: number };
  compassCenter: { x: number; y: number };
  compassBox: { minX: number; maxX: number; minY: number; maxY: number };
  waxSealCenter: { x: number; y: number };
  shipCenter: { x: number; y: number };
}

/**
 * Computes safe, strictly in-bounds parchment anchor positions for the hand-drawn dragon
 * ("Hic Sunt Dracones"), compass rose, sailing ship, and wax seal so nothing ever clips off the map.
 */
export function computeMapIllustrationBounds(width: number, height: number): MapIllustrationBounds {
  const dragonCenter = { x: width - 118, y: 108 };
  const compassCenter = { x: width - 92, y: height - 88 };
  const waxSealCenter = { x: 66, y: height - 68 };
  const shipCenter = { x: 84, y: 112 };

  return {
    dragonCenter,
    dragonBox: {
      minX: dragonCenter.x - 62,
      maxX: dragonCenter.x + 56,
      minY: dragonCenter.y - 38,
      maxY: dragonCenter.y + 52,
    },
    compassCenter,
    compassBox: {
      minX: compassCenter.x - 36,
      maxX: compassCenter.x + 36,
      minY: compassCenter.y - 46,
      maxY: compassCenter.y + 36,
    },
    waxSealCenter,
    shipCenter,
  };
}

/**
 * Computes generous, guaranteed zero-overlap pixel coordinates across a wide continent parchment
 * for every Region Map node across Easy (3-tier), Normal (5-tier), and Hard (7-tier) difficulties.
 */
export function computeRegionMapLayout(
  nodes: readonly CampaignNode[],
  totalTiers: number
): RegionMapLayout {
  const tiers = Math.max(2, totalTiers);
  const colSpacing = tiers <= 3 ? 290 : tiers <= 5 ? 232 : 206;
  const padX = 216;
  const width = Math.max(1340, padX * 2 + (tiers - 1) * colSpacing);
  const height = REGION_MAP_HEIGHT;

  const tierXs: number[] = [];
  const innerSpan = (tiers - 1) * colSpacing;
  const startX = Math.round((width - innerSpan) * 0.5);
  for (let t = 0; t < tiers; t++) {
    tierXs.push(startX + t * colSpacing);
  }

  const positions = new Map<string, MapRect>();
  for (const n of nodes) {
    const x = tierXs[n.tier] ?? startX + n.tier * colSpacing;
    const y = REGION_MAP_LANE_YS[n.lane] ?? REGION_MAP_LANE_YS[1];
    positions.set(n.id, {
      id: n.id,
      x,
      y,
      w: REGION_MAP_CARD_W,
      h: REGION_MAP_CARD_H,
    });
  }

  return {
    width,
    height,
    cardW: REGION_MAP_CARD_W,
    cardH: REGION_MAP_CARD_H,
    colSpacing,
    padX: startX,
    tierXs,
    positions,
  };
}

/**
 * Computes generous, guaranteed zero-overlap pixel coordinates for the 10-Realm Atlas of Realms
 * across a wide hand-drawn fantasy continent parchment.
 */
export function computeAtlasMapLayout(
  regions: readonly RegionNode[],
  maxRealmLevels: number
): AtlasMapLayout {
  const levels = Math.max(2, maxRealmLevels);
  const colSpacing = 208;
  const padX = 212;
  const width = Math.max(1360, padX * 2 + (levels - 1) * colSpacing);
  const height = ATLAS_MAP_HEIGHT;

  const levelXs: number[] = [];
  for (let l = 1; l <= levels; l++) {
    levelXs.push(padX + (l - 1) * colSpacing);
  }

  const positions = new Map<string, MapRect>();
  for (const r of regions) {
    const x = padX + (r.level - 1) * colSpacing;
    const y = ATLAS_MAP_LANE_YS[r.lane] ?? ATLAS_MAP_LANE_YS[1];
    positions.set(r.id, {
      id: r.id,
      x,
      y,
      w: ATLAS_MAP_CARD_W,
      h: ATLAS_MAP_CARD_H,
    });
  }

  return {
    width,
    height,
    cardW: ATLAS_MAP_CARD_W,
    cardH: ATLAS_MAP_CARD_H,
    colSpacing,
    padX,
    levelXs,
    positions,
  };
}

/**
 * Pure geometry check ensuring no two map location cards overlap (with optional safety margin).
 */
export function findOverlappingMapRects(
  rects: readonly MapRect[],
  minMarginPx = 8
): Array<[string, string]> {
  const overlaps: Array<[string, string]> = [];
  for (let i = 0; i < rects.length; i++) {
    const a = rects[i];
    for (let j = i + 1; j < rects.length; j++) {
      const b = rects[j];
      const dx = Math.abs(a.x - b.x);
      const dy = Math.abs(a.y - b.y);
      const minX = (a.w + b.w) / 2 + minMarginPx;
      const minY = (a.h + b.h) / 2 + minMarginPx;
      if (dx < minX && dy < minY) {
        overlaps.push([a.id, b.id]);
      }
    }
  }
  return overlaps;
}

export function getMapParchmentPalette(element: KingElement | TownTheme): MapParchmentPalette {
  switch (element) {
    case 'fire':
      return {
        parchmentLight: '#dfd0b4',
        parchmentMid: '#c4aa82',
        parchmentEdge: '#7d563c',
        inkColor: '#3d2218',
        accentTint: 'rgba(214, 82, 34, 0.2)',
        roadIdle: '#694735',
        roadActive: '#ff8a3d',
        roadCleared: '#3b8c52',
        sealColor: '#9e261b',
      };
    case 'ice':
      return {
        parchmentLight: '#d8e3e8',
        parchmentMid: '#b5c8d4',
        parchmentEdge: '#667f91',
        inkColor: '#1f3342',
        accentTint: 'rgba(84, 184, 230, 0.22)',
        roadIdle: '#4e687a',
        roadActive: '#66d9ff',
        roadCleared: '#3d9970',
        sealColor: '#2c6f94',
      };
    case 'lightning':
      return {
        parchmentLight: '#d6d2e3',
        parchmentMid: '#b3acc9',
        parchmentEdge: '#645c82',
        inkColor: '#26203d',
        accentTint: 'rgba(155, 114, 242, 0.22)',
        roadIdle: '#574e78',
        roadActive: '#c294ff',
        roadCleared: '#48a875',
        sealColor: '#5d349c',
      };
    case 'omni':
      return {
        parchmentLight: '#e4d6b5',
        parchmentMid: '#c9b17d',
        parchmentEdge: '#785a34',
        inkColor: '#2d1f18',
        accentTint: 'rgba(232, 185, 74, 0.24)',
        roadIdle: '#6b5336',
        roadActive: '#ffd166',
        roadCleared: '#469e62',
        sealColor: '#9c2233',
      };
    case 'forest':
      return {
        parchmentLight: '#d8d9be',
        parchmentMid: '#b8be99',
        parchmentEdge: '#66704e',
        inkColor: '#25301f',
        accentTint: 'rgba(82, 168, 96, 0.2)',
        roadIdle: '#5a6346',
        roadActive: '#8df078',
        roadCleared: '#3c8a52',
        sealColor: '#366e3b',
      };
    case 'temple':
      return {
        parchmentLight: '#dcd1e3',
        parchmentMid: '#bba9c9',
        parchmentEdge: '#6b577d',
        inkColor: '#2c1e3b',
        accentTint: 'rgba(186, 114, 240, 0.22)',
        roadIdle: '#604e73',
        roadActive: '#d98cff',
        roadCleared: '#449e6b',
        sealColor: '#73299e',
      };
    case 'mountain':
      return {
        parchmentLight: '#dadce0',
        parchmentMid: '#babfc7',
        parchmentEdge: '#6f7785',
        inkColor: '#28303b',
        accentTint: 'rgba(138, 174, 204, 0.22)',
        roadIdle: '#586473',
        roadActive: '#9ec8f0',
        roadCleared: '#419668',
        sealColor: '#4a6480',
      };
    default:
      return {
        parchmentLight: '#e3d5b7',
        parchmentMid: '#cbb48a',
        parchmentEdge: '#856744',
        inkColor: '#362619',
        accentTint: 'rgba(184, 134, 62, 0.16)',
        roadIdle: '#6e563b',
        roadActive: '#f0b849',
        roadCleared: '#3d8f56',
        sealColor: '#8c2222',
      };
  }
}

/**
 * Draws a Tolkien-style shaded hand-inked mountain peak at (mx, my) with width w & height h.
 */
function inkPeak(mx: number, my: number, w: number, h: number, snowCap = false): string {
  const half = w * 0.5;
  const snow = snowCap
    ? `<polygon points="${mx},${my - h} ${mx - half * 0.36},${my - h * 0.62} ${mx},${my - h * 0.54} ${mx + half * 0.36},${my - h * 0.62}" fill="#edf5fa" opacity="0.82" />`
    : '';
  return `
    <polygon points="${mx - half},${my} ${mx},${my - h} ${mx + half},${my}" fill="#8f8370" opacity="0.58" />
    <polygon points="${mx},${my - h} ${mx + half},${my} ${mx + half * 0.14},${my}" fill="#4a4035" opacity="0.62" />
    <path d="M ${mx - half} ${my} L ${mx} ${my - h} L ${mx + half} ${my}" fill="none" stroke="#2d241d" stroke-width="1.4" stroke-linejoin="round" />
    <path d="M ${mx} ${my - h} Q ${mx - 2} ${my - h * 0.45} ${mx + 3} ${my}" fill="none" stroke="#2d241d" stroke-width="1.1" opacity="0.7" />
    ${snow}
  `;
}

/**
 * Draws a hand-inked pine tree at (tx, ty).
 */
function inkPine(tx: number, ty: number, scale = 1, color = '#2f4f2b'): string {
  const w = 9 * scale;
  const h = 19 * scale;
  return `
    <line x1="${tx}" y1="${ty}" x2="${tx}" y2="${ty + 5 * scale}" stroke="#3b281c" stroke-width="${1.8 * scale}" />
    <polygon points="${tx},${ty - h} ${tx - w},${ty - h * 0.3} ${tx + w},${ty - h * 0.3}" fill="${color}" stroke="#1c2e19" stroke-width="1" />
    <polygon points="${tx},${ty - h * 0.62} ${tx - w * 1.15},${ty} ${tx + w * 1.15},${ty}" fill="${color}" stroke="#1c2e19" stroke-width="1" />
  `;
}

/**
 * Draws a hand-inked miniature medieval cottage at (cx, cy).
 */
function inkCottage(cx: number, cy: number): string {
  return `
    <rect x="${cx - 7}" y="${cy - 8}" width="14" height="9" fill="#c9b491" stroke="#3a281c" stroke-width="1.1" />
    <polygon points="${cx - 9},${cy - 8} ${cx},${cy - 17} ${cx + 9},${cy - 8}" fill="#783d2e" stroke="#3a2218" stroke-width="1.1" />
    <rect x="${cx - 2}" y="${cy - 4}" width="4" height="5" fill="#473020" />
  `;
}

/**
 * Generates rich hand-drawn parchment cartography terrain illustrations around each individual
 * location matching its exact theme (forest groves, shaded mountain ranges, village cottages &
 * windmills, volcanic calderas, glacier ridges, storm clouds, arcane hexagrams, or imperial spires),
 * extending prominently around the card edges so every town sits in its own geographic biome.
 */
export function buildLocationTerrainSvg(
  x: number,
  y: number,
  theme: TownTheme | KingElement,
  isBoss = false,
  hasDragon = false
): string {
  const r = isBoss ? 104 : 94;
  const miniDragon = hasDragon
    ? `
      <g transform="translate(${x + 86}, ${y - 54}) scale(0.46)" opacity="0.82">
        <path d="M -26 6 Q -12 -18 8 -10 Q 22 -24 34 -12 Q 20 -4 14 4 Q 28 16 12 24 Q -6 14 -16 20 Q -22 12 -26 6 Z" fill="#5c2118" stroke="#240b08" stroke-width="2" />
        <path d="M 28 -10 Q 42 -16 48 -8" fill="none" stroke="#d94e1f" stroke-width="3" stroke-linecap="round" />
      </g>`
    : '';

  switch (theme) {
    case 'forest':
      return `
        <g class="map-terrain-patch" opacity="0.72">
          <ellipse cx="${x}" cy="${y + 6}" rx="${r}" ry="${r * 0.72}" fill="#4b7843" opacity="0.22" />
          ${inkPine(x - 94, y - 34, 1.05)}
          ${inkPine(x - 82, y - 14, 0.92, '#3a6134')}
          ${inkPine(x - 96, y + 20, 1.0)}
          ${inkPine(x - 78, y + 48, 0.9, '#264223')}
          ${inkPine(x + 86, y - 38, 1.1)}
          ${inkPine(x + 98, y - 12, 0.95, '#3a6134')}
          ${inkPine(x + 88, y + 26, 1.02)}
          ${inkPine(x + 74, y + 52, 0.88, '#264223')}
          ${inkPine(x - 28, y - 62, 0.82)}
          ${inkPine(x + 28, y - 60, 0.86, '#3a6134')}
          <path d="M ${x - 92} ${y + 58} Q ${x - 16} ${y + 76} ${x + 88} ${y + 54}" fill="none" stroke="#3c6e66" stroke-width="2.4" opacity="0.58" />
          ${miniDragon}
        </g>
      `;
    case 'mountain':
      return `
        <g class="map-terrain-patch" opacity="0.78">
          <ellipse cx="${x}" cy="${y + 6}" rx="${r}" ry="${r * 0.7}" fill="#677c8f" opacity="0.2" />
          ${inkPeak(x - 86, y - 8, 42, 46, true)}
          ${inkPeak(x - 56, y - 42, 34, 34, true)}
          ${inkPeak(x + 84, y - 6, 46, 50, true)}
          ${inkPeak(x + 56, y - 40, 32, 32, true)}
          ${inkPeak(x - 82, y + 54, 34, 32, true)}
          ${inkPeak(x + 82, y + 56, 36, 34, true)}
          ${inkPine(x - 96, y + 22, 0.78, '#2c4738')}
          ${inkPine(x + 98, y + 24, 0.78, '#2c4738')}
          ${miniDragon}
        </g>
      `;
    case 'fire':
      return `
        <g class="map-terrain-patch" opacity="0.78">
          <ellipse cx="${x}" cy="${y + 4}" rx="${r}" ry="${r * 0.72}" fill="#c94418" opacity="0.22" />
          ${inkPeak(x - 86, y - 8, 44, 44, false)}
          ${inkPeak(x + 86, y - 6, 46, 46, false)}
          ${inkPeak(x - 76, y + 58, 32, 28, false)}
          ${inkPeak(x + 78, y + 56, 34, 30, false)}
          <!-- Volcanic smoke plumes & glowing magma fissures -->
          <path d="M ${x - 86} ${y - 54} q 6 -12 16 -8 q 8 -10 18 -4" fill="none" stroke="#59352c" stroke-width="2.2" opacity="0.65" />
          <path d="M ${x + 86} ${y - 54} q -8 -12 -18 -6 q -6 -8 -14 -2" fill="none" stroke="#59352c" stroke-width="2.2" opacity="0.65" />
          <path d="M ${x - 90} ${y + 30} L ${x - 62} ${y + 46} L ${x - 40} ${y + 56} M ${x + 48} ${y + 56} L ${x + 74} ${y + 42} L ${x + 94} ${y + 26}" fill="none" stroke="#e04a18" stroke-width="2.4" opacity="0.72" />
          ${miniDragon}
        </g>
      `;
    case 'ice':
      return `
        <g class="map-terrain-patch" opacity="0.78">
          <ellipse cx="${x}" cy="${y + 4}" rx="${r}" ry="${r * 0.72}" fill="#58b4db" opacity="0.22" />
          ${inkPeak(x - 88, y - 6, 38, 46, true)}
          ${inkPeak(x + 88, y - 8, 42, 48, true)}
          ${inkPine(x - 88, y + 48, 0.85, '#467385')}
          ${inkPine(x + 88, y + 48, 0.85, '#467385')}
          <path d="M ${x - 94} ${y + 16} l 18 -8 l 14 10 M ${x + 68} ${y + 18} l 18 -6 l 12 8" fill="none" stroke="#2d6d8c" stroke-width="1.6" opacity="0.72" />
          <path d="M ${x - 36} ${y - 64} l 0 -10 M ${x - 41} ${y - 69} l 10 0 M ${x + 38} ${y - 62} l 0 -10 M ${x + 33} ${y - 67} l 10 0" stroke="#e0f7ff" stroke-width="1.4" opacity="0.8" />
          ${miniDragon}
        </g>
      `;
    case 'lightning':
      return `
        <g class="map-terrain-patch" opacity="0.78">
          <ellipse cx="${x}" cy="${y + 4}" rx="${r}" ry="${r * 0.72}" fill="#7658c2" opacity="0.22" />
          ${inkPeak(x - 86, y + 4, 38, 40, false)}
          ${inkPeak(x + 86, y + 4, 38, 40, false)}
          <path d="M ${x - 84} ${y - 58} l -9 16 l 11 0 l -10 18 M ${x + 86} ${y - 58} l -9 16 l 11 0 l -10 18" fill="none" stroke="#633db8" stroke-width="2.6" />
          <path d="M ${x - 96} ${y - 56} q 10 -12 22 -4 q 10 -10 20 0 M ${x + 56} ${y - 56} q 12 -12 24 -4 q 10 -10 18 0" fill="none" stroke="#3c305e" stroke-width="2" opacity="0.75" />
          ${miniDragon}
        </g>
      `;
    case 'temple':
      return `
        <g class="map-terrain-patch" opacity="0.72">
          <circle cx="${x}" cy="${y}" r="${r * 0.94}" fill="#8f52d9" opacity="0.14" />
          <circle cx="${x}" cy="${y}" r="${r * 0.92}" fill="none" stroke="#5d2e8f" stroke-width="1.6" stroke-dasharray="7,4" />
          <polygon points="${x},${y - r * 0.9} ${x + r * 0.78},${y + r * 0.45} ${x - r * 0.78},${y + r * 0.45}" fill="none" stroke="#5d2e8f" stroke-width="1.3" opacity="0.65" />
          <polygon points="${x},${y + r * 0.9} ${x + r * 0.78},${y - r * 0.45} ${x - r * 0.78},${y - r * 0.45}" fill="none" stroke="#5d2e8f" stroke-width="1.3" opacity="0.65" />
          <!-- Sketched temple obelisks flanking the sanctum -->
          <rect x="${x - 94}" y="${y - 24}" width="8" height="34" fill="#4f3d66" stroke="#291c38" stroke-width="1" />
          <polygon points="${x - 90},${y - 34} ${x - 95},${y - 24} ${x - 85},${y - 24}" fill="#7c4fb3" />
          <rect x="${x + 86}" y="${y - 24}" width="8" height="34" fill="#4f3d66" stroke="#291c38" stroke-width="1" />
          <polygon points="${x + 90},${y - 34} ${x + 85},${y - 24} ${x + 95},${y - 24}" fill="#7c4fb3" />
          ${miniDragon}
        </g>
      `;
    case 'omni':
      return `
        <g class="map-terrain-patch" opacity="0.8">
          <circle cx="${x}" cy="${y}" r="${r}" fill="#c99c3c" opacity="0.18" />
          <circle cx="${x}" cy="${y}" r="${r * 0.96}" fill="none" stroke="#7d4f14" stroke-width="2.2" stroke-dasharray="9,4" />
          ${inkPeak(x - 92, y + 6, 40, 48, true)}
          ${inkPeak(x + 92, y + 6, 40, 48, true)}
          <path d="M ${x} ${y - 96} L ${x + 11} ${y - 62} L ${x - 11} ${y - 62} Z M ${x} ${y + 96} L ${x + 11} ${y + 62} L ${x - 11} ${y + 62} Z" fill="#8f6324" opacity="0.62" />
          ${miniDragon}
        </g>
      `;
    default:
      // Neutral rustic village: sketched cottages, trees, rolling hills & windmill silhouette
      return `
        <g class="map-terrain-patch" opacity="0.72">
          <ellipse cx="${x}" cy="${y + 8}" rx="${r}" ry="${r * 0.68}" fill="#9c7e52" opacity="0.18" />
          <path d="M ${x - 96} ${y + 52} q 22 -16 44 0 M ${x + 48} ${y + 50} q 24 -16 48 0" fill="none" stroke="#594128" stroke-width="1.8" />
          ${inkCottage(x - 88, y - 16)}
          ${inkCottage(x + 88, y - 14)}
          ${inkCottage(x - 84, y + 36)}
          ${inkPine(x - 98, y + 10, 0.78, '#3f5c35')}
          ${inkPine(x + 96, y + 24, 0.82, '#3f5c35')}
          ${inkPine(x + 78, y - 42, 0.72, '#3f5c35')}
          ${miniDragon}
        </g>
      `;
  }
}

/**
 * Generates decorative medieval fantasy continent cartography:
 * - Wide hand-drawn coastline landmass surrounded by inked ocean waves & offshore islets
 * - Winding continental rivers, outer mountain spine, miniature sailing ship & scale bar
 * - Classic hand-drawn cartographer's dragon ("Hic Sunt Dracones") + compass rose + wax seal
 */
export function buildParchmentCartographySvg(params: {
  width: number;
  height: number;
  regionTheme: KingElement | TownTheme;
  terrainFragments: string[];
  roadFragments: string[];
}): string {
  const { width, height, regionTheme, terrainFragments, roadFragments } = params;
  const pal = getMapParchmentPalette(regionTheme);
  const bounds = computeMapIllustrationBounds(width, height);
  const cx = bounds.compassCenter.x;
  const cy = bounds.compassCenter.y;

  // Hand-drawn medieval continent shoreline carved cleanly around the 4 open sea corners:
  // NW bay (sailing ship), NE bay (Dragon + "Hic Sunt Dracones"), SW bay (wax seal), SE bay (compass rose)
  const mL = 52;
  const mR = width - 52;
  const mT = 54;
  const mB = height - 62;
  const midX = width * 0.5;
  const q1X = width * 0.26;
  const q3X = width * 0.74;
  const continentPath = `
    M ${mL + 98} ${mT + 62}
    Q ${q1X * 0.76} ${mT + 10} ${q1X + 12} ${mT + 14}
    Q ${q1X + 105} ${mT + 26} ${midX - 50} ${mT + 10}
    Q ${midX + 45} ${mT - 4} ${q3X - 24} ${mT + 16}
    Q ${q3X + 76} ${mT + 26} ${mR - 196} ${mT + 46}
    Q ${mR - 178} ${height * 0.29} ${mR - 72} ${height * 0.37}
    Q ${mR - 12} ${height * 0.5} ${mR - 54} ${height * 0.68}
    Q ${mR - 108} ${mB - 18} ${q3X + 48} ${mB - 10}
    Q ${midX + 70} ${mB - 24} ${midX - 18} ${mB - 6}
    Q ${q1X + 70} ${mB + 6} ${q1X - 36} ${mB - 14}
    Q ${mL + 94} ${mB - 22} ${mL + 66} ${mB - 76}
    Q ${mL + 16} ${height * 0.62} ${mL + 36} ${height * 0.44}
    Q ${mL + 22} ${height * 0.28} ${mL + 98} ${mT + 62} Z
  `;

  // Subtle cartographic meridian lines
  const gridLines: string[] = [];
  for (let gx = 150; gx < width - 40; gx += 180) {
    gridLines.push(
      `<line x1="${gx}" y1="20" x2="${gx}" y2="${height - 20}" stroke="${pal.inkColor}" stroke-width="0.65" opacity="0.09" stroke-dasharray="3,6" />`
    );
  }
  for (let gy = 110; gy < height - 40; gy += 130) {
    gridLines.push(
      `<line x1="20" y1="${gy}" x2="${width - 20}" y2="${gy}" stroke="${pal.inkColor}" stroke-width="0.65" opacity="0.09" stroke-dasharray="3,6" />`
    );
  }

  // Hand-drawn continental ocean waves strictly inside the parchment borders
  const seaWaves = `
    <g stroke="${pal.inkColor}" stroke-width="1.1" fill="none" opacity="0.28">
      <path d="M 34 198 q 8 -5 16 0 q 8 5 16 0" />
      <path d="M 32 342 q 7 -4 14 0 q 7 4 14 0" />
      <path d="M 36 ${height - 156} q 8 -5 16 0 q 8 5 16 0" />
      <path d="M ${width - 96} 186 q 8 -5 16 0 q 8 5 16 0" />
      <path d="M ${width - 82} 360 q 7 -4 14 0 q 7 4 14 0" />
      <path d="M ${q1X - 40} ${height - 28} q 9 -5 18 0 q 9 5 18 0" />
      <path d="M ${q3X + 10} ${height - 28} q 9 -5 18 0 q 9 5 18 0" />
    </g>
  `;

  // Tiny hand-drawn medieval caravel sailing ship cleanly ON the western sea of the parchment
  const shipX = bounds.shipCenter.x;
  const shipY = bounds.shipCenter.y;
  const sailingShip = `
    <g id="map-sailing-ship" transform="translate(${shipX}, ${shipY})" opacity="0.64">
      <path d="M -14 4 Q 0 12 16 4 L 11 10 L -10 10 Z" fill="${pal.inkColor}" />
      <line x1="0" y1="4" x2="0" y2="-16" stroke="${pal.inkColor}" stroke-width="1.5" />
      <path d="M 0 -14 Q 13 -8 10 1 L 0 0 Z" fill="${pal.parchmentLight}" stroke="${pal.inkColor}" stroke-width="1.1" />
      <path d="M 0 -16 L -7 -13 L 0 -10 Z" fill="${pal.sealColor}" />
      <path d="M -18 12 q 9 -3 18 0 q 9 3 18 0" fill="none" stroke="${pal.inkColor}" stroke-width="1" opacity="0.6" />
    </g>
  `;

  // Signature Hand-Drawn Ink Cartographer's Dragon ("Hic Sunt Dracones") — 100% INSIDE the parchment border!
  const dragX = bounds.dragonCenter.x;
  const dragY = bounds.dragonCenter.y;
  const handDrawnDragon = `
    <g class="map-handdrawn-dragon" id="map-handdrawn-dragon" transform="translate(${dragX}, ${dragY})" opacity="0.78">
      <!-- Sweeping bat-like inked dragon wings -->
      <path d="M -6 -2 C -24 -28, -40 -24, -46 -6 C -35 -10, -26 -4, -16 2 Z"
        fill="${pal.inkColor}" opacity="0.22" stroke="${pal.inkColor}" stroke-width="1.6" stroke-linejoin="round" />
      <path d="M 4 -6 C 14 -32, 34 -34, 44 -16 C 32 -14, 20 -8, 12 0 Z"
        fill="${pal.inkColor}" opacity="0.24" stroke="${pal.inkColor}" stroke-width="1.6" stroke-linejoin="round" />
      <!-- Wing bone ribs -->
      <path d="M -12 -4 L -36 -16 M -14 -2 L -41 -9 M 8 -6 L 32 -22 M 10 -4 L 38 -14"
        stroke="${pal.inkColor}" stroke-width="1" opacity="0.7" />
      <!-- Coiled serpentine body & barbed tail curling around -->
      <path d="M -22 20 C -12 32, 10 32, 18 18 C 24 6, 8 -4, -2 -2 C -14 0, -24 -8, -32 -14"
        fill="none" stroke="${pal.inkColor}" stroke-width="4" stroke-linecap="round" />
      <path d="M -22 20 C -32 15, -36 26, -26 30" fill="none" stroke="${pal.inkColor}" stroke-width="2" stroke-linecap="round" />
      <polygon points="-26,30 -33,26 -30,35" fill="${pal.inkColor}" />
      <!-- Dorsal ink spines along neck & back -->
      <path d="M -18 -5 l -3 -5 l 5 2 M -10 -2 l -2 -5 l 5 2 M 0 -2 l 1 -5 l 4 3 M 10 4 l 4 -4 l 1 5 M 16 14 l 5 -1 l -2 5"
        fill="none" stroke="${pal.inkColor}" stroke-width="1.3" />
      <!-- Horned dragon head, jaws & curling ink flame puff -->
      <path d="M -32 -14 L -44 -18 L -40 -10 L -30 -9 Z" fill="${pal.inkColor}" />
      <path d="M -30 -15 L -24 -23 M -33 -15 L -29 -23" stroke="${pal.inkColor}" stroke-width="1.4" stroke-linecap="round" />
      <path d="M -45 -14 Q -54 -18 -58 -12 Q -52 -10 -47 -12" fill="none" stroke="${pal.sealColor}" stroke-width="1.8" opacity="0.88" />
      <text x="-4" y="45" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="9.5" font-weight="700" letter-spacing="0.06em" fill="${pal.inkColor}" opacity="0.84">Hic Sunt Dracones</text>
    </g>
  `;

  // Winding hand-drawn continental rivers flowing from northern peaks down to the southern coast
  const riverX1 = Math.round(width * 0.36);
  const riverX2 = Math.round(width * 0.65);
  const continentalRivers = `
    <g fill="none" stroke="#466b78" opacity="0.34" stroke-linecap="round">
      <path d="M ${riverX1} ${mT + 16} C ${riverX1 - 32} ${height * 0.28}, ${riverX1 + 38} ${height * 0.48}, ${riverX1 - 12} ${height * 0.72} S ${riverX1 + 26} ${mB - 24}, ${riverX1 + 8} ${mB - 8}" stroke-width="5" />
      <path d="M ${riverX2} ${mT + 20} C ${riverX2 + 28} ${height * 0.32}, ${riverX2 - 34} ${height * 0.56}, ${riverX2 + 16} ${mB - 14}" stroke-width="4" />
    </g>
  `;

  // Decorative northern mountain spine, southern woodlands & interior rolling hills/groves
  const borderScenery = `
    <g opacity="0.62">
      ${inkPeak(Math.round(q1X * 0.92), mT + 48, 38, 32, true)}
      ${inkPeak(Math.round(q1X * 0.92) + 28, mT + 52, 30, 24, true)}
      ${inkPeak(Math.round(midX), mT + 44, 44, 36, true)}
      ${inkPeak(Math.round(midX) + 32, mT + 48, 32, 26, true)}
      ${inkPeak(Math.round(q3X - 22), mT + 48, 38, 30, true)}
      ${inkPine(Math.round(q1X * 0.72), mB - 26, 0.92)}
      ${inkPine(Math.round(q1X * 0.72) + 18, mB - 22, 0.84)}
      ${inkPine(Math.round(midX - 18), mB - 24, 0.92)}
      ${inkPine(Math.round(midX + 6), mB - 28, 0.84)}
      ${inkPine(Math.round(q3X + 18), mB - 26, 0.88)}
      <!-- Interior mid-continent forests & rolling hills filling wide map spaces -->
      ${inkPine(Math.round(width * 0.23), Math.round(height * 0.34), 0.92, '#345930')}
      ${inkPine(Math.round(width * 0.245), Math.round(height * 0.37), 0.82, '#2a4a27')}
      ${inkPine(Math.round(width * 0.22), Math.round(height * 0.68), 0.9, '#345930')}
      ${inkPine(Math.round(width * 0.76), Math.round(height * 0.36), 0.88, '#345930')}
      ${inkPine(Math.round(width * 0.775), Math.round(height * 0.39), 0.8, '#2a4a27')}
      ${inkPine(Math.round(width * 0.75), Math.round(height * 0.66), 0.9, '#345930')}
      <path d="M ${Math.round(width * 0.2)} ${Math.round(height * 0.56)} q 22 -14 44 0 M ${Math.round(width * 0.73)} ${Math.round(height * 0.54)} q 24 -14 48 0"
        fill="none" stroke="${pal.inkColor}" stroke-width="1.5" opacity="0.45" />
    </g>
  `;

  return `
    <svg class="map-svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <radialGradient id="parchmentSea" cx="50%" cy="50%" r="72%">
          <stop offset="0%" stop-color="${pal.parchmentMid}" />
          <stop offset="100%" stop-color="${pal.parchmentEdge}" />
        </radialGradient>
        <radialGradient id="parchmentVignette" cx="50%" cy="50%" r="68%">
          <stop offset="0%" stop-color="${pal.parchmentLight}" />
          <stop offset="72%" stop-color="${pal.parchmentMid}" />
          <stop offset="100%" stop-color="${pal.parchmentEdge}" />
        </radialGradient>
      </defs>

      <!-- Aged Parchment Ocean Backdrop -->
      <rect x="0" y="0" width="${width}" height="${height}" rx="6" fill="url(#parchmentSea)" />
      <rect x="0" y="0" width="${width}" height="${height}" rx="6" fill="#2c4454" opacity="0.16" />

      <!-- Subtle Coastal Ripples & Wide Hand-Drawn Fantasy Continent -->
      <g class="map-continent-landmass" id="map-continent-landmass">
        <path d="${continentPath}" fill="none" stroke="${pal.inkColor}" stroke-width="14" opacity="0.08" />
        <path d="${continentPath}" fill="none" stroke="${pal.inkColor}" stroke-width="7" opacity="0.14" stroke-dasharray="10,6" />
        <path d="${continentPath}" fill="url(#parchmentVignette)" stroke="${pal.inkColor}" stroke-width="2.2" opacity="0.96" />
        <path d="${continentPath}" fill="${pal.accentTint}" />
      </g>

      <!-- Small Offshore Islets strictly inside the parchment -->
      <ellipse cx="48" cy="242" rx="14" ry="8" fill="${pal.parchmentMid}" stroke="${pal.inkColor}" stroke-width="1.3" opacity="0.82" />
      <ellipse cx="${width - 52}" cy="264" rx="13" ry="7" fill="${pal.parchmentMid}" stroke="${pal.inkColor}" stroke-width="1.3" opacity="0.82" />

      <!-- Engraved Double Cartographer Border -->
      <rect x="10" y="10" width="${width - 20}" height="${height - 20}" fill="none" stroke="${pal.inkColor}" stroke-width="2" opacity="0.48" />
      <rect x="16" y="16" width="${width - 32}" height="${height - 32}" fill="none" stroke="${pal.inkColor}" stroke-width="1" stroke-dasharray="8,4" opacity="0.34" />

      <!-- Latitude / Longitude Meridians, Ocean Waves & Continental Rivers -->
      ${gridLines.join('')}
      ${seaWaves}
      ${continentalRivers}
      ${borderScenery}
      ${sailingShip}

      <!-- Hand-Drawn Ink Cartographer's Dragon (strictly inside the map!) -->
      ${handDrawnDragon}

      <!-- Per-Location Theme-Relevant Hand-Drawn Terrain Illustrations (Trees, Mountains, Villages, etc.) -->
      ${terrainFragments.join('')}

      <!-- Curved Ink Roads Connecting Locations -->
      ${roadFragments.join('')}

      <!-- Cartographer Scale Bar (bottom-center cleanly in open sea ON the map) -->
      <g transform="translate(${Math.round(midX - 58)}, ${height - 34})" opacity="0.72">
        <line x1="0" y1="6" x2="116" y2="6" stroke="${pal.inkColor}" stroke-width="1.6" />
        <line x1="0" y1="2" x2="0" y2="10" stroke="${pal.inkColor}" stroke-width="1.4" />
        <line x1="58" y1="3" x2="58" y2="9" stroke="${pal.inkColor}" stroke-width="1.2" />
        <line x1="116" y1="2" x2="116" y2="10" stroke="${pal.inkColor}" stroke-width="1.4" />
        <text x="58" y="0" text-anchor="middle" font-family="Georgia,serif" font-size="8.5" font-weight="700" letter-spacing="0.12em" fill="${pal.inkColor}">100 LEAGUES</text>
      </g>

      <!-- Engraved Compass Rose (bottom-right ON the parchment map) -->
      <g id="map-compass-rose" transform="translate(${cx}, ${cy})" opacity="0.68">
        <circle cx="0" cy="0" r="30" fill="${pal.parchmentLight}" fill-opacity="0.35" stroke="${pal.inkColor}" stroke-width="1.4" />
        <circle cx="0" cy="0" r="24" fill="none" stroke="${pal.inkColor}" stroke-width="0.8" stroke-dasharray="3,3" />
        <polygon points="0,-34 6,-6 0,0 -6,-6" fill="${pal.sealColor}" />
        <polygon points="0,34 5,6 0,0 -5,6" fill="${pal.inkColor}" />
        <polygon points="34,0 6,5 0,0 6,-5" fill="${pal.inkColor}" />
        <polygon points="-34,0 -6,5 0,0 -6,-5" fill="${pal.inkColor}" />
        <text x="0" y="-37" text-anchor="middle" font-family="Georgia,serif" font-size="10" font-weight="700" fill="${pal.inkColor}">N</text>
      </g>

      <!-- Crimson Wax Seal Stamp (bottom-left ON the parchment map) -->
      <g id="map-wax-seal" transform="translate(${bounds.waxSealCenter.x}, ${bounds.waxSealCenter.y})" opacity="0.78">
        <circle cx="0" cy="0" r="21" fill="${pal.sealColor}" stroke="#2b0d0d" stroke-width="1.5" />
        <circle cx="0" cy="0" r="15" fill="none" stroke="#f0d49c" stroke-width="1" opacity="0.55" />
        <text x="0" y="5" text-anchor="middle" font-size="14" fill="#f5e3ba">💀</text>
      </g>
    </svg>
  `;
}

/**
 * Generates the atmospheric War-Room Study SVG scene behind the wooden war table:
 * - Stone castle study wall + roaring hearth fireplace with animated flames & embers in the background
 * - Perspective stone flagstone floor + crimson-gold study rug underneath the table
 * - Carved dark-oak gothic chair angled nearby on the floor
 */
export function buildWarRoomBackgroundSvg(): string {
  return `
    <svg class="warroom-scene-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="hearthGlow" cx="50%" cy="18%" r="54%">
          <stop offset="0%" stop-color="#ff8a2b" stop-opacity="0.44" />
          <stop offset="40%" stop-color="#b84214" stop-opacity="0.2" />
          <stop offset="100%" stop-color="#0d0a0c" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="studyWallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#191418" />
          <stop offset="100%" stop-color="#261c19" />
        </linearGradient>
        <linearGradient id="studyFloorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#1e1715" />
          <stop offset="100%" stop-color="#0f0c0d" />
        </linearGradient>
        <radialGradient id="floorFireReflect" cx="50%" cy="0%" r="72%">
          <stop offset="0%" stop-color="#ff7b24" stop-opacity="0.22" />
          <stop offset="55%" stop-color="#7a2c10" stop-opacity="0.08" />
          <stop offset="100%" stop-color="#000000" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- Back Stone Castle Study Wall -->
      <rect x="0" y="0" width="1600" height="250" fill="url(#studyWallGrad)" />
      <g stroke="#0e0b0d" stroke-width="2" opacity="0.45">
        <line x1="0" y1="62" x2="1600" y2="62" />
        <line x1="0" y1="126" x2="1600" y2="126" />
        <line x1="0" y1="190" x2="1600" y2="190" />
        <line x1="160" y1="0" x2="160" y2="62" />
        <line x1="360" y1="62" x2="360" y2="126" />
        <line x1="210" y1="126" x2="210" y2="190" />
        <line x1="1240" y1="0" x2="1240" y2="62" />
        <line x1="1380" y1="62" x2="1380" y2="126" />
        <line x1="1180" y1="126" x2="1180" y2="190" />
      </g>

      <!-- Stone Flagstone Floor & Perspective Grout Lines -->
      <g id="warroom-floor">
        <rect x="0" y="248" width="1600" height="652" fill="url(#studyFloorGrad)" />
        <rect x="0" y="248" width="1600" height="652" fill="url(#floorFireReflect)" />
        <g stroke="#362c28" stroke-width="1.6" opacity="0.34">
          <line x1="0" y1="310" x2="1600" y2="310" />
          <line x1="0" y1="400" x2="1600" y2="400" />
          <line x1="0" y1="515" x2="1600" y2="515" />
          <line x1="0" y1="655" x2="1600" y2="655" />
          <line x1="0" y1="815" x2="1600" y2="815" />
          <line x1="320" y1="248" x2="40" y2="900" />
          <line x1="560" y1="248" x2="340" y2="900" />
          <line x1="800" y1="248" x2="800" y2="900" />
          <line x1="1040" y1="248" x2="1260" y2="900" />
          <line x1="1280" y1="248" x2="1560" y2="900" />
        </g>
        <!-- Woven Crimson & Gold War-Room Rug Resting on the Stone Floor Under the Table -->
        <polygon points="150,285 1450,285 1545,870 55,870" fill="#2c1317" opacity="0.72" stroke="#78512b" stroke-width="4" />
        <polygon points="176,304 1424,304 1508,846 92,846" fill="none" stroke="#b5833d" stroke-width="2" stroke-dasharray="14,8" opacity="0.45" />
      </g>

      <!-- ROARING STONE FIREPLACE HEARTH IN THE BACKGROUND -->
      <g id="warroom-roaring-fire" transform="translate(800, 102)">
        <!-- Warm flickering radial hearthlight -->
        <ellipse class="warroom-fire-glow" cx="0" cy="24" rx="520" ry="230" fill="url(#hearthGlow)" />
        <!-- Heavy Carved Stone Chimney Mantle & Side Pillars -->
        <rect x="-210" y="-128" width="420" height="248" fill="#2b2528" stroke="#473f45" stroke-width="3" />
        <rect x="-232" y="-76" width="464" height="26" rx="3" fill="#3b3338" stroke="#594e54" stroke-width="2" />
        <!-- Dark Arched Firebox Recess -->
        <path d="M -138 120 L -138 6 Q 0 -64 138 6 L 138 120 Z" fill="#120908" stroke="#4a3a35" stroke-width="4" />
        <!-- Glowing Ember Bed & Charred Firewood Logs -->
        <ellipse cx="0" cy="108" rx="118" ry="18" fill="#c93b12" opacity="0.88" />
        <ellipse cx="0" cy="106" rx="86" ry="12" fill="#ff9436" opacity="0.9" />
        <rect x="-88" y="88" width="120" height="18" rx="6" transform="rotate(9 -28 97)" fill="#2e1912" stroke="#4d2618" stroke-width="2" />
        <rect x="-32" y="86" width="124" height="18" rx="6" transform="rotate(-11 30 95)" fill="#26140f" stroke="#4d2618" stroke-width="2" />
        <!-- Animated Multi-Layer Roaring Flames -->
        <g class="warroom-flame-outer">
          <path d="M -96 104 Q -108 32 -54 -4 Q -46 38 -20 -34 Q 10 -66 36 -18 Q 58 -40 82 14 Q 104 48 92 104 Z" fill="#e84514" opacity="0.92" />
        </g>
        <g class="warroom-flame-mid">
          <path d="M -70 104 Q -76 48 -36 18 Q -22 46 2 -20 Q 26 -38 42 16 Q 66 44 64 104 Z" fill="#ff8c24" opacity="0.94" />
        </g>
        <g class="warroom-flame-core">
          <path d="M -40 104 Q -36 62 -10 38 Q 2 52 14 14 Q 30 48 36 104 Z" fill="#ffe478" opacity="0.96" />
        </g>
        <!-- Floating Rising Hearth Embers -->
        <circle class="warroom-ember" cx="-52" cy="10" r="3.5" fill="#ffd166" />
        <circle class="warroom-ember" cx="28" cy="-14" r="3" fill="#ff9436" />
        <circle class="warroom-ember" cx="-10" cy="-28" r="2.8" fill="#ffe899" />
        <circle class="warroom-ember" cx="62" cy="22" r="3.2" fill="#ff7b24" />
        <!-- Stone Hearth Apron -->
        <rect x="-224" y="118" width="448" height="22" fill="#362e33" stroke="#52474e" stroke-width="2" />
      </g>

      <!-- CARVED DARK-OAK GOTHIC CHAIR NEARBY ON THE FLOOR (left side of the war table) -->
      <g id="warroom-chair" transform="translate(86, 610) rotate(-14)">
        <!-- Cast Shadow on the Stone Floor -->
        <ellipse cx="14" cy="156" rx="78" ry="26" fill="#070506" opacity="0.72" />
        <!-- Turned Oak Chair Legs -->
        <rect x="-54" y="74" width="14" height="84" rx="2" fill="#2b1a12" stroke="#140c08" stroke-width="2" />
        <rect x="44" y="74" width="14" height="84" rx="2" fill="#2b1a12" stroke="#140c08" stroke-width="2" />
        <rect x="-42" y="96" width="12" height="58" rx="2" fill="#1f120c" />
        <rect x="32" y="96" width="12" height="58" rx="2" fill="#1f120c" />
        <!-- High Carved Gothic Chair Backrest & Brass Finials -->
        <rect x="-56" y="-86" width="16" height="170" rx="3" fill="#3b2418" stroke="#1c100a" stroke-width="2" />
        <rect x="44" y="-86" width="16" height="170" rx="3" fill="#3b2418" stroke="#1c100a" stroke-width="2" />
        <circle cx="-48" cy="-94" r="9" fill="#9c7538" stroke="#36230d" stroke-width="1.5" />
        <circle cx="52" cy="-94" r="9" fill="#9c7538" stroke="#36230d" stroke-width="1.5" />
        <rect x="-42" y="-76" width="88" height="132" rx="4" fill="#4f181f" stroke="#291214" stroke-width="2" />
        <rect x="-32" y="-64" width="68" height="108" fill="none" stroke="#b5833d" stroke-width="1.5" opacity="0.55" />
        <!-- Padded Velvet Seat Cushion & Wooden Armrests -->
        <polygon points="-60,56 64,56 76,94 -70,94" fill="#5e1b24" stroke="#2c1215" stroke-width="2" />
        <rect x="-68" y="34" width="18" height="44" rx="4" fill="#452a1c" stroke="#1f120c" stroke-width="2" />
        <rect x="54" y="34" width="18" height="44" rx="4" fill="#452a1c" stroke="#1f120c" stroke-width="2" />
      </g>

      <!-- Second Companion Stool / Chair Corner Visible on Right Side of Table -->
      <g transform="translate(1518, 632) rotate(12)" opacity="0.88">
        <ellipse cx="-8" cy="146" rx="70" ry="22" fill="#070506" opacity="0.68" />
        <rect x="-50" y="68" width="14" height="82" rx="2" fill="#2b1a12" />
        <rect x="38" y="68" width="14" height="82" rx="2" fill="#2b1a12" />
        <rect x="-52" y="-78" width="16" height="160" rx="3" fill="#3b2418" stroke="#1c100a" stroke-width="2" />
        <rect x="38" y="-78" width="16" height="160" rx="3" fill="#3b2418" stroke="#1c100a" stroke-width="2" />
        <rect x="-38" y="-68" width="78" height="122" rx="4" fill="#4f181f" stroke="#291214" stroke-width="2" />
        <polygon points="-56,54 58,54 68,88 -64,88" fill="#5e1b24" stroke="#2c1215" stroke-width="2" />
      </g>
    </svg>
  `;
}
