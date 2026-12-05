import type { TalentId } from '../types';
import { getTalentMaxRank, TALENT_DEFS, TALENT_ORDER } from './progression';

export type TalentTreeZone = 'branches' | 'trunk' | 'roots';

export interface TalentTreeNodeSpec {
  key: string;
  talentId: TalentId;
  rank: 1 | 2 | 3; // 1 = Rank I, 2 = Rank II, 3 = Rank III Ultimate
  zone: TalentTreeZone;
  x: number;
  y: number;
  label: string;
  subLabel: string;
  isUltimate: boolean;
}

export interface TalentTreeEdgeSpec {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  talentId: TalentId;
  requiredRank: 1 | 2 | 3;
  zone: TalentTreeZone;
}

export const TALENT_TREE_CANVAS = {
  width: 1040,
  height: 1480,
  soilY: 1070,
  trunkCenterX: 520,
} as const;

export const HORDE_ROOT_TALENTS: readonly TalentId[] = [
  'talent_conjure',
  'talent_regen',
  'talent_spirit_roots',
  'talent_shield',
  'talent_command',
];

export const ELEMENTAL_BRANCH_TALENTS: readonly TalentId[] = [
  'talent_homing',
  'talent_missile',
  'talent_fire',
  'talent_ice',
  'talent_lightning',
  'talent_dash',
];

const RANK_POSITIONS: Record<
  TalentId,
  {
    zone: 'branches' | 'roots';
    r1: [number, number];
    r2: [number, number];
    ult?: [number, number];
    anchor: [number, number];
  }
> = {
  // === CROWN BRANCHES: Elemental & Curse Talents (spreading canopy) ===
  talent_homing: {
    zone: 'branches',
    anchor: [445, 505],
    r1: [200, 410],
    r2: [110, 225],
    ult: [435, 795],
  },
  talent_missile: {
    zone: 'branches',
    anchor: [470, 480],
    r1: [320, 325],
    r2: [245, 130],
    ult: [435, 695],
  },
  talent_fire: {
    zone: 'branches',
    anchor: [498, 465],
    r1: [445, 240],
    r2: [415, 88],
    ult: [435, 595],
  },
  talent_ice: {
    zone: 'branches',
    anchor: [542, 465],
    r1: [595, 240],
    r2: [625, 88],
    ult: [605, 595],
  },
  talent_lightning: {
    zone: 'branches',
    anchor: [570, 480],
    r1: [720, 325],
    r2: [795, 130],
    ult: [605, 695],
  },
  talent_dash: {
    zone: 'branches',
    anchor: [595, 505],
    r1: [840, 410],
    r2: [930, 225],
    ult: [605, 795],
  },

  // === UNDERGROUND ROOTS: Horde, Spirit Taproot & Undead Foundation Talents ===
  talent_conjure: {
    zone: 'roots',
    anchor: [445, 1065],
    r1: [165, 1185],
    r2: [115, 1360],
    ult: [435, 995],
  },
  talent_regen: {
    zone: 'roots',
    anchor: [485, 1075],
    r1: [345, 1225],
    r2: [310, 1390],
    ult: [435, 895],
  },
  talent_spirit_roots: {
    zone: 'roots',
    anchor: [520, 1080],
    r1: [520, 1175],
    r2: [520, 1345],
  },
  talent_shield: {
    zone: 'roots',
    anchor: [555, 1075],
    r1: [695, 1225],
    r2: [730, 1390],
    ult: [605, 895],
  },
  talent_command: {
    zone: 'roots',
    anchor: [595, 1065],
    r1: [875, 1185],
    r2: [925, 1360],
    ult: [605, 995],
  },
};

export function buildTalentTreeLayout(): {
  nodes: TalentTreeNodeSpec[];
  edges: TalentTreeEdgeSpec[];
} {
  const nodes: TalentTreeNodeSpec[] = [];
  const edges: TalentTreeEdgeSpec[] = [];

  for (const id of TALENT_ORDER) {
    const def = TALENT_DEFS[id];
    const pos = RANK_POSITIONS[id];
    const maxRank = getTalentMaxRank(id);
    const shortUlt = def.ultimateName.replace(/^ULT:\s*/i, '');

    nodes.push(
      {
        key: `${id}_r1`,
        talentId: id,
        rank: 1,
        zone: pos.zone,
        x: pos.r1[0],
        y: pos.r1[1],
        label: def.branch,
        subLabel: id === 'talent_spirit_roots' ? 'Tier I (-50%)' : 'Rank I',
        isUltimate: false,
      },
      {
        key: `${id}_r2`,
        talentId: id,
        rank: 2,
        zone: pos.zone,
        x: pos.r2[0],
        y: pos.r2[1],
        label: def.name,
        subLabel: id === 'talent_spirit_roots' ? 'Tier II (-75%)' : 'Rank II',
        isUltimate: false,
      }
    );

    // Organic limb/root connection: trunk anchor -> Rank I -> Rank II
    edges.push(
      {
        fromX: pos.anchor[0],
        fromY: pos.anchor[1],
        toX: pos.r1[0],
        toY: pos.r1[1],
        talentId: id,
        requiredRank: 1,
        zone: pos.zone,
      },
      {
        fromX: pos.r1[0],
        fromY: pos.r1[1],
        toX: pos.r2[0],
        toY: pos.r2[1],
        talentId: id,
        requiredRank: 2,
        zone: pos.zone,
      }
    );

    if (maxRank >= 3 && pos.ult) {
      nodes.push({
        key: `${id}_r3`,
        talentId: id,
        rank: 3,
        zone: 'trunk',
        x: pos.ult[0],
        y: pos.ult[1],
        label: shortUlt,
        subLabel: 'ULTIMATE',
        isUltimate: true,
      });
      edges.push({
        fromX: pos.r1[0],
        fromY: pos.r1[1],
        toX: pos.ult[0],
        toY: pos.ult[1],
        talentId: id,
        requiredRank: 3,
        zone: 'trunk',
      });
    }
  }

  return { nodes, edges };
}

export const TALENT_TREE_ZONE_ORDER: readonly TalentTreeZone[] = ['branches', 'trunk', 'roots'];

/**
 * Picks a natural anchor node when jumping directly to a tree zone (e.g. via Gamepad LB/RB).
 */
export function pickZoneAnchorNode(
  nodes: readonly TalentTreeNodeSpec[],
  zone: TalentTreeZone
): TalentTreeNodeSpec {
  const preferredKey =
    zone === 'branches'
      ? 'talent_fire_r1'
      : zone === 'trunk'
        ? 'talent_fire_r3'
        : 'talent_conjure_r1';
  return (
    nodes.find((n) => n.key === preferredKey) ??
    nodes.find((n) => n.zone === zone) ??
    nodes[0]
  );
}

/**
 * Spatial 2D nearest-node search for Gamepad D-Pad / Left Stick navigation across the Talent Tree.
 * Strongly favors nodes aligned along the requested direction vector so Up/Down climbs branches/trunk
 * and Left/Right steps cleanly across sibling limbs and roots.
 */
export function findNextTalentTreeNode(
  nodes: readonly TalentTreeNodeSpec[],
  currentKey: string,
  dirX: -1 | 0 | 1,
  dirY: -1 | 0 | 1
): TalentTreeNodeSpec | null {
  if (dirX === 0 && dirY === 0) return null;
  const current = nodes.find((n) => n.key === currentKey);
  if (!current) return nodes[0] ?? null;

  const len = Math.hypot(dirX, dirY);
  const ux = dirX / len;
  const uy = dirY / len;

  let best: TalentTreeNodeSpec | null = null;
  let bestScore = Infinity;

  for (const cand of nodes) {
    if (cand.key === current.key) continue;
    const dx = cand.x - current.x;
    const dy = cand.y - current.y;
    const forward = dx * ux + dy * uy;
    if (forward <= 16) continue;

    // Perpendicular deviation from the navigation ray
    const perp = Math.abs(dx * -uy + dy * ux);
    // Cone-weighted score prioritizes direct alignment while still allowing smooth diagonal hops
    const score = forward + perp * 2.35;
    if (score < bestScore) {
      bestScore = score;
      best = cand;
    }
  }

  return best;
}

/**
 * Generates atmospheric subterranean SVG artwork tucked into open soil pockets
 * of the World Tree of Necromancy:
 * - Left grave pocket: a crooked gravestone & partially buried ancient skeleton reaching through dirt
 * - Right vault pocket: a half-buried gilded treasure chest spilling gold coins & gems
 * - Deep soil strata, stones, and scattered relic glints beneath the Horde Roots
 */
export function buildTalentTreeUndergroundArtSvg(soilY: number): string {
  const skelX = 128;
  const skelY = soilY + 86;
  const chestX = 908;
  const chestY = soilY + 98;

  return `
    <!-- Subterranean Soil Strata & Embedded Rocks -->
    <g class="tree-underground-strata" opacity="0.5">
      <path d="M 0 ${soilY + 62} Q 210 ${soilY + 46} 460 ${soilY + 68} T 1040 ${soilY + 54}" fill="none" stroke="#30241d" stroke-width="3" />
      <path d="M 0 ${soilY + 188} Q 300 ${soilY + 170} 590 ${soilY + 196} T 1040 ${soilY + 180}" fill="none" stroke="#261c17" stroke-width="3" />
      <path d="M 0 ${soilY + 310} Q 280 ${soilY + 328} 540 ${soilY + 302} T 1040 ${soilY + 320}" fill="none" stroke="#1e1613" stroke-width="3" />
      <ellipse cx="235" cy="${soilY + 210}" rx="18" ry="10" fill="#2b2421" />
      <ellipse cx="522" cy="${soilY + 318}" rx="28" ry="14" fill="#241e1c" />
      <ellipse cx="486" cy="${soilY + 332}" rx="14" ry="8" fill="#302825" />
      <ellipse cx="812" cy="${soilY + 235}" rx="20" ry="11" fill="#2b2421" />
    </g>

    <!-- LEFT GRAVE POCKET: Weathered Surface Gravestone + Partially Buried Skeleton -->
    <g class="tree-buried-skeleton" id="tree-buried-skeleton">
      <!-- Crooked gravestone breaking through the topsoil -->
      <g transform="translate(${skelX - 6}, ${soilY - 2}) rotate(-7)">
        <path d="M -22 6 L -20 -36 Q 0 -52 20 -36 L 22 6 Z" fill="#3b363a" stroke="#5b5357" stroke-width="2" />
        <path d="M -10 -24 L 10 -24 M 0 -34 L 0 -10" stroke="#1c191d" stroke-width="2.6" stroke-linecap="round" />
        <path d="M -18 2 Q -4 -5 16 2" fill="none" stroke="#365c3b" stroke-width="3" opacity="0.65" />
      </g>

      <!-- Dark earthen burial cavity -->
      <ellipse cx="${skelX}" cy="${skelY + 12}" rx="74" ry="52" fill="#0d0908" opacity="0.72" />
      <ellipse cx="${skelX}" cy="${skelY + 10}" rx="68" ry="44" fill="none" stroke="#3b2b22" stroke-width="2" stroke-dasharray="6,5" opacity="0.55" />

      <!-- Skeletal Body Tilted & Half-Submerged in Underground Soil -->
      <g transform="translate(${skelX}, ${skelY}) rotate(-11)">
        <!-- Faint necrotic aura pulsing around buried bones -->
        <ellipse cx="0" cy="-2" rx="54" ry="32" fill="#34a862" opacity="0.1" />

        <!-- Pelvis & partially buried femur/tibia bones extending right -->
        <path d="M 16 14 Q 28 8 36 18 Q 28 28 16 22 Z" fill="#b8ad94" stroke="#594f40" stroke-width="1.4" />
        <line x1="34" y1="16" x2="60" y2="26" stroke="#c8bda3" stroke-width="5.5" stroke-linecap="round" />
        <line x1="30" y1="24" x2="54" y2="36" stroke="#a69a82" stroke-width="5" stroke-linecap="round" />

        <!-- Articulated Spine & Curved Ivory Ribcage -->
        <path d="M -18 -4 Q 0 4 18 16" fill="none" stroke="#cfc4aa" stroke-width="5" stroke-linecap="round" />
        <path d="M -14 -8 Q -6 -20 4 -12 M -8 -2 Q 2 -14 12 -5 M -2 4 Q 8 -6 16 3 M 4 10 Q 12 2 19 9"
          fill="none" stroke="#ded4bc" stroke-width="3.2" stroke-linecap="round" />
        <path d="M -14 0 Q -22 10 -12 16 M -6 6 Q -14 16 -3 22 M 2 11 Q -5 20 5 25"
          fill="none" stroke="#afa38b" stroke-width="2.8" stroke-linecap="round" />

        <!-- Reaching Bony Arm & Skeletal Fingers Clawing Upward Toward the Topsoil! -->
        <path d="M -14 -6 L -34 -24 L -26 -48" fill="none" stroke="#ded4bc" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M -26 -48 L -34 -59 M -26 -48 L -27 -61 M -26 -48 L -19 -58 M -26 -48 L -15 -51"
          fill="none" stroke="#e8dec6" stroke-width="2.2" stroke-linecap="round" />

        <!-- Grinning Buried Skull with Faint Necrotic-Emerald Eye Embers -->
        <g transform="translate(-32, -8) rotate(-14)">
          <ellipse cx="0" cy="0" rx="18" ry="15" fill="#e6dcc3" stroke="#635746" stroke-width="1.6" />
          <rect x="-10" y="9" width="20" height="8" rx="3" fill="#d4c9af" stroke="#635746" stroke-width="1.2" />
          <line x1="-5" y1="10" x2="-5" y2="17" stroke="#473d32" stroke-width="1.4" />
          <line x1="0" y1="10" x2="0" y2="17" stroke="#473d32" stroke-width="1.4" />
          <line x1="5" y1="10" x2="5" y2="17" stroke="#473d32" stroke-width="1.4" />
          <!-- Dark eye sockets + glowing soul embers -->
          <ellipse cx="-6.5" cy="-1" rx="4.6" ry="4.2" fill="#141114" />
          <ellipse cx="6.5" cy="-1" rx="4.6" ry="4.2" fill="#141114" />
          <circle class="tree-relic-glint" cx="-6.5" cy="-1" r="2.1" fill="#62e688" />
          <circle class="tree-relic-glint" cx="6.5" cy="-1" r="2.1" fill="#62e688" />
          <polygon points="0,3 -2.6,7 2.6,7" fill="#1c181a" />
        </g>
      </g>

      <!-- Overlapping Soil Clods & Roots Draped Over the Buried Skeleton -->
      <path d="M ${skelX - 66} ${skelY + 20} Q ${skelX - 24} ${skelY + 4} ${skelX + 12} ${skelY + 22} Q ${skelX + 46} ${skelY + 10} ${skelX + 74} ${skelY + 28} L ${skelX + 74} ${skelY + 52} L ${skelX - 66} ${skelY + 52} Z"
        fill="#19120f" opacity="0.88" />
      <ellipse cx="${skelX + 26}" cy="${skelY + 14}" rx="19" ry="9" fill="#241a15" opacity="0.92" />
      <ellipse cx="${skelX - 4}" cy="${skelY + 22}" rx="24" ry="10" fill="#1f1612" opacity="0.92" />
      <path d="M ${skelX - 48} ${skelY + 16} Q ${skelX - 18} ${skelY + 2} ${skelX + 24} ${skelY + 12}" fill="none" stroke="#3d2c22" stroke-width="3.5" stroke-linecap="round" opacity="0.8" />
    </g>

    <!-- RIGHT VAULT POCKET: Buried Gilded Treasure Chest Spilling Gold & Gems -->
    <g class="tree-buried-chest" id="tree-buried-chest">
      <!-- Warm subterranean golden treasure glow -->
      <radialGradient id="buriedChestGlow" cx="50%" cy="46%" r="52%">
        <stop offset="0%" stop-color="#ffd166" stop-opacity="0.34" />
        <stop offset="55%" stop-color="#d48a28" stop-opacity="0.14" />
        <stop offset="100%" stop-color="#0b080a" stop-opacity="0" />
      </radialGradient>
      <ellipse cx="${chestX}" cy="${chestY}" rx="86" ry="62" fill="url(#buriedChestGlow)" />

      <!-- Dark dug-out pocket around chest -->
      <ellipse cx="${chestX}" cy="${chestY + 12}" rx="68" ry="44" fill="#0d0908" opacity="0.72" />

      <!-- Tilted Iron-Banded Wooden Chest -->
      <g transform="translate(${chestX}, ${chestY}) rotate(9)">
        <!-- Cracked-open curved wooden lid -->
        <path d="M -42 -12 Q -38 -42 0 -44 Q 38 -42 42 -12 Z" fill="#4f311b" stroke="#26160c" stroke-width="2" />
        <path d="M -38 -22 Q 0 -32 38 -22" fill="none" stroke="#784f2b" stroke-width="2.5" opacity="0.7" />
        <!-- Iron & Gold Lid Bands -->
        <path d="M -24 -41 L -24 -12 M 24 -41 L 24 -12" stroke="#c99c3c" stroke-width="5" />
        <path d="M -42 -12 L 42 -12" stroke="#d4a644" stroke-width="4" />

        <!-- Gleaming Treasure Pile Peeking From Inside the Open Lid! -->
        <ellipse cx="0" cy="-11" rx="34" ry="9" fill="#f5c242" />
        <circle cx="-18" cy="-14" r="5" fill="#ffe07a" stroke="#9e6d18" stroke-width="1" />
        <circle cx="-8" cy="-16" r="5.5" fill="#ffd166" stroke="#9e6d18" stroke-width="1" />
        <circle cx="4" cy="-17" r="5.5" fill="#ffe899" stroke="#9e6d18" stroke-width="1" />
        <circle cx="16" cy="-14" r="5" fill="#ffd166" stroke="#9e6d18" stroke-width="1" />
        <!-- Sparkling Ruby, Emerald & Sapphire Gems -->
        <polygon points="-2,-23 4,-16 -2,-11 -8,-16" fill="#ff3b5c" stroke="#ffb3c1" stroke-width="1" />
        <polygon points="14,-21 19,-15 14,-10 9,-15" fill="#52e59b" stroke="#c4ffe0" stroke-width="1" />
        <polygon points="-16,-20 -11,-14 -16,-10 -21,-14" fill="#5cc8ff" stroke="#d6f2ff" stroke-width="1" />

        <!-- Heavy Oak Chest Base with Brass Corner Plates & Skull Lock -->
        <rect x="-42" y="-10" width="84" height="44" rx="4" fill="#3d2414" stroke="#1f1209" stroke-width="2" />
        <line x1="-40" y1="4" x2="40" y2="4" stroke="#2b180c" stroke-width="2" />
        <line x1="-40" y1="18" x2="40" y2="18" stroke="#2b180c" stroke-width="2" />
        <rect x="-26" y="-10" width="6" height="44" fill="#b88a2e" />
        <rect x="20" y="-10" width="6" height="44" fill="#b88a2e" />
        <!-- Golden Clasp Lock -->
        <rect x="-8" y="-14" width="16" height="17" rx="3" fill="#ffd166" stroke="#6b4810" stroke-width="1.6" />
        <circle cx="0" cy="-6" r="2.6" fill="#26160c" />
        <rect x="-1.4" y="-5" width="2.8" height="5" fill="#26160c" />
      </g>

      <!-- Spilled Coins & Half-Burying Dirt Mounds Over the Chest Base -->
      <path d="M ${chestX - 64} ${chestY + 18} Q ${chestX - 24} ${chestY + 8} ${chestX + 12} ${chestY + 20} Q ${chestX + 46} ${chestY + 10} ${chestX + 68} ${chestY + 24} L ${chestX + 68} ${chestY + 50} L ${chestX - 64} ${chestY + 50} Z"
        fill="#19120f" opacity="0.9" />
      <ellipse cx="${chestX - 26}" cy="${chestY + 22}" rx="20" ry="8" fill="#261b15" opacity="0.92" />
      <ellipse cx="${chestX + 30}" cy="${chestY + 24}" rx="22" ry="9" fill="#211712" opacity="0.92" />
      <!-- Scattered Gold Coins in the Soil -->
      <circle cx="${chestX - 44}" cy="${chestY + 16}" r="4" fill="#ffd166" stroke="#855a14" stroke-width="1" />
      <circle cx="${chestX - 35}" cy="${chestY + 21}" r="3.5" fill="#ffe07a" stroke="#855a14" stroke-width="1" />
      <circle cx="${chestX + 44}" cy="${chestY + 18}" r="4" fill="#ffd166" stroke="#855a14" stroke-width="1" />
      <!-- Animated Sparkle Glints -->
      <path class="tree-relic-glint" d="M ${chestX - 10} ${chestY - 26} l 2 -7 l 2 7 l 7 2 l -7 2 l -2 7 l -2 -7 l -7 -2 z" fill="#fff3b0" />
      <path class="tree-relic-glint" d="M ${chestX + 26} ${chestY - 12} l 1.5 -5 l 1.5 5 l 5 1.5 l -5 1.5 l -1.5 5 l -1.5 -5 l -5 -1.5 z" fill="#ffd166" />
    </g>
  `;
}

/**
 * Generates Gothic wrought-iron Graveyard Gates & perimeter cemetery fencing pushed far back
 * onto a distant misty horizon ridge and veiled in layered moonlit fog behind the World Tree.
 */
export function buildTalentTreeGraveyardGatesSvg(soilY: number, width: number): string {
  const horizonY = soilY - 86;
  const leftPillarX = 342;
  const rightPillarX = 698;
  const gateTopY = horizonY - 122;
  const fenceTopY = horizonY - 50;

  // Tight, distant spear-tipped iron fence pickets spanning the far graveyard horizon
  const fenceBars: string[] = [];
  for (let x = 14; x < leftPillarX - 16; x += 14) {
    fenceBars.push(
      `<line x1="${x}" y1="${fenceTopY}" x2="${x}" y2="${horizonY - 10}" stroke="#394257" stroke-width="1.6" />` +
        `<polygon points="${x},${fenceTopY - 6} ${x - 2.3},${fenceTopY + 0.5} ${x + 2.3},${fenceTopY + 0.5}" fill="#586480" />`
    );
  }
  for (let x = rightPillarX + 18; x < width - 12; x += 14) {
    fenceBars.push(
      `<line x1="${x}" y1="${fenceTopY}" x2="${x}" y2="${horizonY - 10}" stroke="#394257" stroke-width="1.6" />` +
        `<polygon points="${x},${fenceTopY - 6} ${x - 2.3},${fenceTopY + 0.5} ${x + 2.3},${fenceTopY + 0.5}" fill="#586480" />`
    );
  }

  // Distant iron gate bars flanking the far misty cemetery entrance
  const gateBars: string[] = [];
  for (let x = leftPillarX + 20; x <= leftPillarX + 116; x += 16) {
    const barTop = gateTopY + 18 + Math.abs(x - (leftPillarX + 68)) * 0.14;
    gateBars.push(
      `<line x1="${x}" y1="${barTop}" x2="${x}" y2="${horizonY - 4}" stroke="#31394d" stroke-width="2" />` +
        `<polygon points="${x},${barTop - 7} ${x - 2.8},${barTop + 1} ${x + 2.8},${barTop + 1}" fill="#56617d" />`
    );
  }
  for (let x = rightPillarX - 116; x <= rightPillarX - 20; x += 16) {
    const barTop = gateTopY + 18 + Math.abs(x - (rightPillarX - 68)) * 0.14;
    gateBars.push(
      `<line x1="${x}" y1="${barTop}" x2="${x}" y2="${horizonY - 4}" stroke="#31394d" stroke-width="2" />` +
        `<polygon points="${x},${barTop - 7} ${x - 2.8},${barTop + 1} ${x + 2.8},${barTop + 1}" fill="#56617d" />`
    );
  }

  return `
    <!-- DISTANT GRAVEYARD GATES & FENCE VEILED IN FAR BACKGROUND FOG -->
    <g class="tree-graveyard-gates" id="tree-graveyard-gates">
      <defs>
        <filter id="distantFogBlur" x="-5%" y="-10%" width="110%" height="120%">
          <feGaussianBlur stdDeviation="1.15" />
        </filter>
        <linearGradient id="distantFogBank" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#222b3d" stop-opacity="0" />
          <stop offset="42%" stop-color="#283347" stop-opacity="0.48" />
          <stop offset="76%" stop-color="#191e29" stop-opacity="0.78" />
          <stop offset="100%" stop-color="#141114" stop-opacity="0.96" />
        </linearGradient>
        <linearGradient id="distantHillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#1d222e" stop-opacity="0.78" />
          <stop offset="100%" stop-color="#120f12" stop-opacity="0.96" />
        </linearGradient>
      </defs>

      <!-- Pale moonlit graveyard mist rising behind the distant ridge -->
      <ellipse cx="520" cy="${horizonY - 48}" rx="540" ry="150" fill="#2c3a54" opacity="0.24" />
      <ellipse cx="220" cy="${horizonY - 26}" rx="280" ry="78" fill="#3a4a66" opacity="0.16" />
      <ellipse cx="820" cy="${horizonY - 24}" rx="290" ry="80" fill="#3a4a66" opacity="0.16" />

      <!-- Soft distant cemetery silhouettes & gates (scaled down + blurred into atmospheric fog) -->
      <g filter="url(#distantFogBlur)" opacity="0.46">
        <!-- Far cemetery hill silhouette -->
        <path d="M 0 ${horizonY + 8} Q 240 ${horizonY - 16} 520 ${horizonY - 6} T ${width} ${horizonY + 6} L ${width} ${soilY + 10} L 0 ${soilY + 10} Z"
          fill="url(#distantHillGrad)" />

        <!-- Atmospheric Gothic Trees rising in the background outside of the graveyard fencing! -->
        <g class="tree-outside-forest" id="tree-outside-forest" opacity="0.72">
          <!-- Left woodland pines & gnarled dead oaks outside the cemetery wall -->
          <path d="M 38 ${horizonY - 8} L 46 ${horizonY - 122} L 54 ${horizonY - 8} Z" fill="#18212b" />
          <polygon points="46,${horizonY - 156} 14,${horizonY - 88} 78,${horizonY - 88}" fill="#1b262c" />
          <polygon points="46,${horizonY - 134} 6,${horizonY - 56} 86,${horizonY - 56}" fill="#172026" />
          <path d="M 118 ${horizonY - 8} L 122 ${horizonY - 118} L 129 ${horizonY - 118} L 132 ${horizonY - 8} Z" fill="#1e2430" />
          <path d="M 124 ${horizonY - 96} Q 96 ${horizonY - 116} 82 ${horizonY - 136} M 126 ${horizonY - 108} Q 152 ${horizonY - 128} 166 ${horizonY - 142} M 123 ${horizonY - 76} Q 100 ${horizonY - 88} 90 ${horizonY - 98}"
            fill="none" stroke="#222a38" stroke-width="5" stroke-linecap="round" />
          <polygon points="212,${horizonY - 144} 182,${horizonY - 82} 242,${horizonY - 82}" fill="#1a242b" />
          <polygon points="212,${horizonY - 120} 174,${horizonY - 52} 250,${horizonY - 52}" fill="#161f26" />
          <rect x="208" y="${horizonY - 56}" width="8" height="48" fill="#1b1e26" />
          <polygon points="298,${horizonY - 126} 274,${horizonY - 70} 322,${horizonY - 70}" fill="#19232a" />
          <polygon points="298,${horizonY - 104} 268,${horizonY - 46} 328,${horizonY - 46}" fill="#151d24" />
          <rect x="295" y="${horizonY - 50}" width="6" height="42" fill="#1a1d26" />

          <!-- Right woodland pines & gnarled dead oaks outside the cemetery wall -->
          <polygon points="742,${horizonY - 128} 718,${horizonY - 72} 766,${horizonY - 72}" fill="#19232a" />
          <polygon points="742,${horizonY - 106} 712,${horizonY - 46} 772,${horizonY - 46}" fill="#151d24" />
          <rect x="739" y="${horizonY - 50}" width="6" height="42" fill="#1a1d26" />
          <polygon points="828,${horizonY - 148} 796,${horizonY - 84} 860,${horizonY - 84}" fill="#1a242b" />
          <polygon points="828,${horizonY - 122} 788,${horizonY - 52} 868,${horizonY - 52}" fill="#161f26" />
          <rect x="824" y="${horizonY - 56}" width="8" height="48" fill="#1b1e26" />
          <path d="M 908 ${horizonY - 8} L 912 ${horizonY - 122} L 919 ${horizonY - 122} L 922 ${horizonY - 8} Z" fill="#1e2430" />
          <path d="M 914 ${horizonY - 98} Q 886 ${horizonY - 118} 872 ${horizonY - 138} M 917 ${horizonY - 108} Q 944 ${horizonY - 126} 960 ${horizonY - 142} M 916 ${horizonY - 78} Q 938 ${horizonY - 90} 950 ${horizonY - 100}"
            fill="none" stroke="#222a38" stroke-width="5" stroke-linecap="round" />
          <polygon points="994,${horizonY - 154} 962,${horizonY - 86} 1026,${horizonY - 86}" fill="#1b262c" />
          <polygon points="994,${horizonY - 130} 954,${horizonY - 54} 1034,${horizonY - 54}" fill="#172026" />
          <rect x="990" y="${horizonY - 58}" width="8" height="50" fill="#1b1e26" />
        </g>

        <!-- Tiny distant crooked headstones & crosses behind the far iron fence -->
        <g opacity="0.52" fill="#2f3747">
          <path d="M 82 ${horizonY - 6} L 83 ${horizonY - 34} Q 91 ${horizonY - 42} 99 ${horizonY - 34} L 100 ${horizonY - 6} Z" />
          <path d="M 164 ${horizonY - 6} L 165 ${horizonY - 28} Q 171 ${horizonY - 35} 177 ${horizonY - 28} L 178 ${horizonY - 6} Z" />
          <path d="M 248 ${horizonY - 6} L 249 ${horizonY - 36} L 254 ${horizonY - 36} L 255 ${horizonY - 6} Z M 242 ${horizonY - 27} L 261 ${horizonY - 27} L 261 ${horizonY - 22} L 242 ${horizonY - 22} Z" />
          <path d="M 792 ${horizonY - 6} L 793 ${horizonY - 32} Q 801 ${horizonY - 40} 809 ${horizonY - 32} L 810 ${horizonY - 6} Z" />
          <path d="M 886 ${horizonY - 6} L 887 ${horizonY - 38} L 892 ${horizonY - 38} L 893 ${horizonY - 6} Z M 880 ${horizonY - 29} L 899 ${horizonY - 29} L 899 ${horizonY - 24} L 880 ${horizonY - 24} Z" />
          <path d="M 952 ${horizonY - 6} L 953 ${horizonY - 28} Q 960 ${horizonY - 34} 967 ${horizonY - 28} L 968 ${horizonY - 6} Z" />
        </g>

        <!-- Low distant stone cemetery perimeter wall -->
        <rect x="0" y="${horizonY - 14}" width="${leftPillarX - 8}" height="18" fill="#2a303d" stroke="#444e63" stroke-width="1" />
        <rect x="${rightPillarX + 8}" y="${horizonY - 14}" width="${width - rightPillarX - 8}" height="18" fill="#2a303d" stroke="#444e63" stroke-width="1" />

        <!-- Horizontal distant iron fence rails & spear pickets -->
        <line x1="0" y1="${fenceTopY + 9}" x2="${leftPillarX - 10}" y2="${fenceTopY + 9}" stroke="#394257" stroke-width="2" />
        <line x1="0" y1="${horizonY - 22}" x2="${leftPillarX - 10}" y2="${horizonY - 22}" stroke="#394257" stroke-width="2" />
        <line x1="${rightPillarX + 10}" y1="${fenceTopY + 9}" x2="${width}" y2="${fenceTopY + 9}" stroke="#394257" stroke-width="2" />
        <line x1="${rightPillarX + 10}" y1="${horizonY - 22}" x2="${width}" y2="${horizonY - 22}" stroke="#394257" stroke-width="2" />
        ${fenceBars.join('')}

        <!-- Distant Arched Wrought-Iron Gate Span -->
        <path d="M ${leftPillarX + 10} ${gateTopY + 18} Q 520 ${gateTopY - 56} ${rightPillarX - 10} ${gateTopY + 18}"
          fill="none" stroke="#3c465c" stroke-width="5.5" />
        <path d="M ${leftPillarX + 10} ${gateTopY + 30} Q 520 ${gateTopY - 42} ${rightPillarX - 10} ${gateTopY + 30}"
          fill="none" stroke="#2c3445" stroke-width="2.6" />

        <!-- Distant Wrought-Iron Gate Leaves -->
        <rect x="${leftPillarX + 12}" y="${gateTopY + 46}" width="112" height="3.2" fill="#323b4f" />
        <rect x="${leftPillarX + 12}" y="${horizonY - 34}" width="112" height="3.2" fill="#323b4f" />
        <rect x="${rightPillarX - 124}" y="${gateTopY + 46}" width="112" height="3.2" fill="#323b4f" />
        <rect x="${rightPillarX - 124}" y="${horizonY - 34}" width="112" height="3.2" fill="#323b4f" />
        ${gateBars.join('')}

        <!-- Distant Twin Stone Gate Pillars with Faint Fog-Muted Lantern Glows -->
        ${[leftPillarX, rightPillarX]
          .map(
            (px) => `
          <g transform="translate(${px}, 0)">
            <rect x="-15" y="${horizonY - 16}" width="30" height="18" fill="#2c3342" stroke="#4a556e" stroke-width="1" />
            <rect x="-12" y="${gateTopY + 8}" width="24" height="${horizonY - gateTopY - 22}" fill="#353d4f" stroke="#515d78" stroke-width="1" />
            <rect x="-16" y="${gateTopY + 2}" width="32" height="8" rx="1" fill="#465066" />
            <polygon points="0,${gateTopY - 20} -10,${gateTopY + 2} 10,${gateTopY + 2}" fill="#3a4357" />
            <rect x="-4.5" y="${gateTopY - 30}" width="9" height="11" rx="1" fill="#232938" />
            <rect class="tree-relic-glint" x="-2.8" y="${gateTopY - 28}" width="5.6" height="7" fill="#d9a566" opacity="0.72" />
            <circle cx="0" cy="${gateTopY - 24}" r="22" fill="#d9a566" opacity="0.16" />
          </g>`
          )
          .join('')}
      </g>

      <!-- Rolling Foreground Fog Veil separating the far graveyard fence/gate from the foreground World Tree! -->
      <rect x="0" y="${horizonY - 68}" width="${width}" height="${soilY - horizonY + 76}" fill="url(#distantFogBank)" />
      <ellipse cx="170" cy="${horizonY + 14}" rx="230" ry="38" fill="#2b364a" opacity="0.26" />
      <ellipse cx="520" cy="${horizonY + 22}" rx="340" ry="44" fill="#253042" opacity="0.28" />
      <ellipse cx="870" cy="${horizonY + 12}" rx="240" ry="38" fill="#2b364a" opacity="0.26" />
      <ellipse cx="320" cy="${soilY - 26}" rx="280" ry="30" fill="#1a202c" opacity="0.45" />
      <ellipse cx="740" cy="${soilY - 24}" rx="290" ry="32" fill="#1a202c" opacity="0.45" />
    </g>
  `;
}

/**
 * Generates an empty gravedigger's shovel resting on the ground beside a freshly dug dirt mound
 * right along the Talent Tree soil horizon.
 */
export function buildTalentTreeShovelSvg(soilY: number): string {
  const sx = 824;
  const sy = soilY - 6;

  return `
    <!-- EMPTY GRAVEDIGGER'S SHOVEL SITTING ON THE GROUND -->
    <g class="tree-abandoned-shovel" id="tree-abandoned-shovel">
      <!-- Freshly turned dark dirt mound beside the shovel -->
      <ellipse cx="${sx + 18}" cy="${sy + 8}" rx="48" ry="14" fill="#17110e" opacity="0.88" />
      <path d="M ${sx - 22} ${sy + 10} Q ${sx + 12} ${sy - 16} ${sx + 54} ${sy + 10} Z" fill="#2a1e17" stroke="#473429" stroke-width="1.5" />
      <ellipse cx="${sx + 4}" cy="${sy + 2}" rx="12" ry="5" fill="#38281f" opacity="0.85" />
      <ellipse cx="${sx + 30}" cy="${sy + 4}" rx="9" ry="4" fill="#211712" opacity="0.9" />

      <!-- Empty Wooden & Iron Shovel Lying Horizontally/Angled Across the Ground -->
      <g transform="translate(${sx}, ${sy - 4}) rotate(-18)">
        <!-- Ground shadow directly beneath the shovel -->
        <ellipse cx="4" cy="14" rx="56" ry="6" fill="#090708" opacity="0.58" />

        <!-- Weathered Wooden D-Grip Handle (left end) -->
        <path d="M -64 -2 L -74 -8 Q -80 -2 -74 6 L -64 2 Z" fill="none" stroke="#6e4b30" stroke-width="4.2" stroke-linejoin="round" />
        <line x1="-75" y1="-6" x2="-75" y2="5" stroke="#8a6140" stroke-width="4.5" stroke-linecap="round" />

        <!-- Long Weathered Oak Shaft -->
        <line x1="-64" y1="0" x2="26" y2="0" stroke="#755033" stroke-width="6" stroke-linecap="round" />
        <line x1="-60" y1="-1.5" x2="22" y2="-1.5" stroke="#996d49" stroke-width="1.8" stroke-linecap="round" opacity="0.7" />

        <!-- Iron Socket Collar & Empty Curved Spade Blade Resting on the Soil -->
        <rect x="20" y="-4.5" width="14" height="9" rx="2" fill="#464b57" stroke="#22252e" stroke-width="1.4" />
        <path d="M 32 -12 L 52 -11 Q 66 -6 72 0 Q 66 6 52 11 L 32 12 Q 36 0 32 -12 Z"
          fill="#636a78" stroke="#262933" stroke-width="1.8" />
        <!-- Metallic sheen & light dust specks on the empty blade -->
        <path d="M 38 -6 L 56 -5 Q 62 -2 65 0" fill="none" stroke="#9ca4b5" stroke-width="1.8" stroke-linecap="round" opacity="0.65" />
        <circle cx="52" cy="4" r="2.2" fill="#3a291f" opacity="0.8" />
        <circle cx="46" cy="6" r="1.6" fill="#2b1e16" opacity="0.75" />
      </g>
    </g>
  `;
}
