import { isSkeletonKind, type Faction, type UnitKind } from '../types';

export type MinimapDotCategory = 'friendly' | 'enemy' | 'boss' | 'corpse' | 'enemy_necro';

export interface MinimapDot {
  x: number;
  z: number;
  category: MinimapDotCategory;
}

export interface MinimapPoiMarker {
  x: number;
  z: number;
  kind: 'chest' | 'sarcophagus' | 'portal' | 'mass_grave';
}

export interface MinimapSnapshot {
  playerX: number;
  playerZ: number;
  playerFacing: number;
  arenaRadius: number;
  dots: MinimapDot[];
  /** Optional procedural dungeon rooms & corridors for Campaign (expedition) Fog-of-War Minimap! */
  dungeonRooms?: Array<{
    x: number;
    z: number;
    halfW: number;
    halfH: number;
    kind: string;
    visited: boolean;
    cleared: boolean;
  }>;
  dungeonCorridors?: Array<{
    x1: number;
    z1: number;
    x2: number;
    z2: number;
    halfWidth: number;
  }>;
  bossDoor?: {
    x: number;
    z: number;
    unlocked: boolean;
    sealsBroken: number;
    totalSeals: number;
  };
  poiMarkers?: MinimapPoiMarker[];
}

export interface MinimapDotStyle {
  color: string;
  stroke: string;
  radius: number;
}

export const MINIMAP_CONFIG = {
  sizePx: 148,
  /** World-unit radius visible from the player at center out to the compass rim. */
  worldRange: 34,
  /** Inner drawable radius inside the brass compass bezel. */
  dialRadiusRatio: 0.425,
  playerColor: '#f2fff5',
  playerStroke: '#1a2e22',
} as const;

export const MINIMAP_DOT_STYLES: Record<MinimapDotCategory, MinimapDotStyle> = {
  /** Black dots for corpses */
  corpse: { color: '#07080a', stroke: '#5d584d', radius: 2.3 },
  /** Grey dots for friendly player horde */
  friendly: { color: '#9ca3af', stroke: '#272b33', radius: 2.6 },
  /** Red dots for hostile enemies */
  enemy: { color: '#e03131', stroke: '#3a0a0a', radius: 2.8 },
  /** Purple dots for enemy necromancy horde */
  enemy_necro: { color: '#a855f7', stroke: '#2a0c4a', radius: 2.9 },
  /** Bigger red dots for bosses */
  boss: { color: '#ff2424', stroke: '#ffd166', radius: 5.4 },
};

/**
 * Desktop-only guard: minimap is shown on desktop/non-mobile devices and hidden on mobile.
 */
export function shouldShowMinimap(isMobileDevice: boolean): boolean {
  return !isMobileDevice;
}

/**
 * Classifies a living unit into its minimap dot category (or null for dead units & the centered player):
 * - Friendly horde -> 'friendly' (grey)
 * - Bosses -> 'boss' (bigger red)
 * - Enemy necromancy horde (Rival Necromancer minions / enemy skeletons / non-boss rival acolytes) -> 'enemy_necro' (purple)
 * - Regular enemies & wild foes -> 'enemy' (red)
 */
export function classifyMinimapUnitDot(unit: {
  faction: Faction;
  kind: UnitKind;
  dead: boolean;
  isBoss?: boolean;
  isRivalMinion?: boolean;
  isRoyalRetinueBoss?: boolean;
  isRogueDragon?: boolean;
}): MinimapDotCategory | null {
  if (unit.dead || unit.kind === 'necromancer') return null;

  if (unit.faction === 'player') {
    return 'friendly';
  }

  if (unit.isBoss || unit.isRoyalRetinueBoss || unit.isRogueDragon) {
    return 'boss';
  }

  if (
    unit.faction === 'enemy' &&
    (unit.isRivalMinion || isSkeletonKind(unit.kind) || unit.kind === 'rival_necromancer')
  ) {
    return 'enemy_necro';
  }

  return 'enemy';
}

/**
 * Projects a world `(x, z)` coordinate onto the player-centered isometric compass minimap.
 * Aligns 1:1 with ArenaScene's orthographic camera at `(+26, +31, +26)`:
 * - Screen North (Up) = `(-1, -1)`
 * - Screen East (Right) = `(+1, -1)`
 */
export function projectWorldToMinimap(
  worldX: number,
  worldZ: number,
  playerX: number,
  playerZ: number,
  centerPx: number,
  dialRadiusPx: number,
  worldRange: number = MINIMAP_CONFIG.worldRange
): { px: number; py: number; clamped: boolean } {
  const dx = worldX - playerX;
  const dz = worldZ - playerZ;

  const isoRight = (dx - dz) * Math.SQRT1_2;
  const isoDown = (dx + dz) * Math.SQRT1_2;

  const scale = dialRadiusPx / Math.max(1, worldRange);
  let ox = isoRight * scale;
  let oy = isoDown * scale;

  const maxR = Math.max(4, dialRadiusPx - 3.5);
  const dist = Math.hypot(ox, oy);
  let clamped = false;
  if (dist > maxR) {
    const k = maxR / dist;
    ox *= k;
    oy *= k;
    clamped = true;
  }

  return {
    px: centerPx + ox,
    py: centerPx + oy,
    clamped,
  };
}

/**
 * Renders the antique gothic compass minimap centered on the player onto a 2D canvas.
 */
export function renderMinimapCanvas(
  ctx: CanvasRenderingContext2D,
  snap: MinimapSnapshot,
  sizePx: number = MINIMAP_CONFIG.sizePx
): void {
  const cx = sizePx * 0.5;
  const cy = sizePx * 0.5;
  const outerR = sizePx * 0.485;
  const dialR = sizePx * MINIMAP_CONFIG.dialRadiusRatio;

  ctx.clearRect(0, 0, sizePx, sizePx);

  // Outer forged-brass compass bezel
  const bezelGrad = ctx.createRadialGradient(cx - 8, cy - 10, outerR * 0.4, cx, cy, outerR);
  bezelGrad.addColorStop(0, '#5a4932');
  bezelGrad.addColorStop(0.76, '#2b241c');
  bezelGrad.addColorStop(1, '#120f0c');
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.fillStyle = bezelGrad;
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = '#a88952';
  ctx.stroke();

  // Warm antique slate-parchment compass face (high contrast for black, grey, red & purple dots!)
  const faceGrad = ctx.createRadialGradient(cx, cy, 3, cx, cy, dialR);
  faceGrad.addColorStop(0, '#464137');
  faceGrad.addColorStop(0.7, '#302c25');
  faceGrad.addColorStop(1, '#1f1c17');
  ctx.beginPath();
  ctx.arc(cx, cy, dialR, 0, Math.PI * 2);
  ctx.fillStyle = faceGrad;
  ctx.fill();
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = 'rgba(212, 179, 108, 0.55)';
  ctx.stroke();

  // Compass degree tick marks along the bezel rim
  ctx.save();
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const isCardinal = i % 9 === 0;
    const isOrdinal = i % 3 === 0;
    const inner = dialR + 1;
    const outer = dialR + (isCardinal ? 5.5 : isOrdinal ? 3.8 : 2.2);
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
    ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
    ctx.strokeStyle = isCardinal
      ? 'rgba(255, 214, 128, 0.85)'
      : isOrdinal
        ? 'rgba(204, 175, 118, 0.52)'
        : 'rgba(170, 148, 106, 0.28)';
    ctx.lineWidth = isCardinal ? 1.4 : 0.9;
    ctx.stroke();
  }
  ctx.restore();

  // Clip interior dial contents cleanly inside the compass face
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, dialR - 0.8, 0, Math.PI * 2);
  ctx.clip();

  // Subtle compass rose crosshairs & inner range ring
  ctx.strokeStyle = 'rgba(216, 196, 152, 0.14)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - dialR, cy);
  ctx.lineTo(cx + dialR, cy);
  ctx.moveTo(cx, cy - dialR);
  ctx.lineTo(cx, cy + dialR);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, dialR * 0.52, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(216, 196, 152, 0.13)';
  ctx.stroke();

  const scale = dialR / (snap.dungeonRooms ? MINIMAP_CONFIG.worldRange * 1.45 : MINIMAP_CONFIG.worldRange);
  const worldRangeActive = snap.dungeonRooms ? MINIMAP_CONFIG.worldRange * 1.45 : MINIMAP_CONFIG.worldRange;

  if (snap.dungeonRooms && snap.dungeonRooms.length > 0) {
    // Campaign Mode: render explored Fog-of-War Dungeon Rooms, Corridors & Locked/Open Boss Door!
    const toMap = (wx: number, wz: number): [number, number] => {
      const dx = wx - snap.playerX;
      const dz = wz - snap.playerZ;
      return [
        cx + (dx - dz) * Math.SQRT1_2 * scale,
        cy + (dx + dz) * Math.SQRT1_2 * scale,
      ];
    };
    const drawQuad = (minX: number, maxX: number, minZ: number, maxZ: number, fill: string, stroke?: string): void => {
      const p1 = toMap(minX, minZ);
      const p2 = toMap(maxX, minZ);
      const p3 = toMap(maxX, maxZ);
      const p4 = toMap(minX, maxZ);
      ctx.beginPath();
      ctx.moveTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
      ctx.lineTo(p3[0], p3[1]);
      ctx.lineTo(p4[0], p4[1]);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };
    for (const c of snap.dungeonCorridors ?? []) {
      drawQuad(
        Math.min(c.x1, c.x2) - c.halfWidth,
        Math.max(c.x1, c.x2) + c.halfWidth,
        Math.min(c.z1, c.z2) - c.halfWidth,
        Math.max(c.z1, c.z2) + c.halfWidth,
        'rgba(145, 134, 110, 0.25)'
      );
    }
    for (const r of snap.dungeonRooms) {
      if (!r.visited) continue;
      const fill =
        r.kind === 'boss_room'
          ? 'rgba(180, 42, 62, 0.34)'
          : r.kind === 'branch_chest'
            ? 'rgba(240, 196, 80, 0.28)'
            : r.cleared
              ? 'rgba(110, 175, 130, 0.25)'
              : 'rgba(165, 152, 126, 0.32)';
      const stroke = r.kind === 'boss_room' ? 'rgba(255, 100, 120, 0.7)' : 'rgba(218, 198, 154, 0.55)';
      drawQuad(r.x - r.halfW, r.x + r.halfW, r.z - r.halfH, r.z + r.halfH, fill, stroke);
    }
    if (snap.bossDoor) {
      const dp = projectWorldToMinimap(
        snap.bossDoor.x,
        snap.bossDoor.z,
        snap.playerX,
        snap.playerZ,
        cx,
        dialR,
        worldRangeActive
      );
      ctx.beginPath();
      ctx.arc(dp.px, dp.py, 4.4, 0, Math.PI * 2);
      ctx.fillStyle = snap.bossDoor.unlocked ? '#62e688' : '#ff3864';
      ctx.fill();
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = '#ffd166';
      ctx.stroke();
    }
  } else {
    // Classic Circular Arena perimeter relative to centered player (Conquest & Endless!)
    const arenaDx = -snap.playerX;
    const arenaDz = -snap.playerZ;
    const arenaCx = cx + (arenaDx - arenaDz) * Math.SQRT1_2 * scale;
    const arenaCy = cy + (arenaDx + arenaDz) * Math.SQRT1_2 * scale;
    const arenaRpx = snap.arenaRadius * scale;

    ctx.beginPath();
    ctx.arc(arenaCx, arenaCy, arenaRpx, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(214, 186, 130, 0.28)';
    ctx.lineWidth = 1.25;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // POI Markers (Rare Treasure Chest, Sarcophagus, Endless Teleport Portal, Mass Grave)
  for (const poi of snap.poiMarkers ?? []) {
    const pos = projectWorldToMinimap(
      poi.x,
      poi.z,
      snap.playerX,
      snap.playerZ,
      cx,
      dialR,
      worldRangeActive
    );
    ctx.beginPath();
    ctx.arc(pos.px, pos.py, poi.kind === 'portal' ? 4.4 : 3.6, 0, Math.PI * 2);
    ctx.fillStyle =
      poi.kind === 'chest'
        ? '#ffd166'
        : poi.kind === 'portal'
          ? '#56f0b0'
          : poi.kind === 'mass_grave'
            ? '#e8dfce'
            : '#7ce8ff';
    ctx.fill();
    ctx.lineWidth = 1.1;
    ctx.strokeStyle = '#141210';
    ctx.stroke();
  }

  // Render dots in strict visual priority order: corpses -> friendly -> enemies -> enemy necro -> bosses
  const order: readonly MinimapDotCategory[] = [
    'corpse',
    'friendly',
    'enemy',
    'enemy_necro',
    'boss',
  ];

  for (let o = 0; o < order.length; o++) {
    const cat = order[o];
    const style = MINIMAP_DOT_STYLES[cat];
    for (let i = 0; i < snap.dots.length; i++) {
      const dot = snap.dots[i];
      if (dot.category !== cat) continue;
      const pos = projectWorldToMinimap(
        dot.x,
        dot.z,
        snap.playerX,
        snap.playerZ,
        cx,
        dialR,
        worldRangeActive
      );

      if (cat === 'boss') {
        // Subtle crimson alert halo around boss dots
        ctx.beginPath();
        ctx.arc(pos.px, pos.py, style.radius + 2.4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 36, 36, 0.28)';
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(pos.px, pos.py, style.radius, 0, Math.PI * 2);
      ctx.fillStyle = style.color;
      ctx.fill();
      ctx.lineWidth = cat === 'boss' ? 1.25 : 0.85;
      ctx.strokeStyle = style.stroke;
      ctx.stroke();
    }
  }

  // Player centered compass pointer (bright emerald-white chevron oriented to player facing)
  const fx = Math.sin(snap.playerFacing);
  const fz = Math.cos(snap.playerFacing);
  const screenFx = (fx - fz) * Math.SQRT1_2;
  const screenFy = (fx + fz) * Math.SQRT1_2;
  const headingAngle = Math.atan2(screenFy, screenFx);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(headingAngle);
  ctx.beginPath();
  ctx.moveTo(5.6, 0);
  ctx.lineTo(-3.8, -3.6);
  ctx.lineTo(-1.8, 0);
  ctx.lineTo(-3.8, 3.6);
  ctx.closePath();
  ctx.fillStyle = MINIMAP_CONFIG.playerColor;
  ctx.fill();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = MINIMAP_CONFIG.playerStroke;
  ctx.stroke();
  ctx.restore();

  ctx.restore(); // end dial clip

  // Cardinal compass letters (N / E / S / W) engraved inside the bezel
  ctx.save();
  ctx.font = 'bold 10px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const labelR = dialR - 9;

  ctx.fillStyle = '#ff8c66';
  ctx.fillText('N', cx, cy - labelR);
  ctx.fillStyle = '#d8c59e';
  ctx.fillText('S', cx, cy + labelR);
  ctx.fillText('E', cx + labelR, cy + 0.5);
  ctx.fillText('W', cx - labelR, cy + 0.5);
  ctx.restore();
}
