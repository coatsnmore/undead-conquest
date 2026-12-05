import type { Difficulty } from '../types';

export type DungeonRoomKind =
  | 'start_graveyard'
  | 'combat_hall'
  | 'branch_miniboss'
  | 'branch_sarcophagus'
  | 'branch_mass_grave'
  | 'branch_chest'
  | 'boss_room';

export interface DungeonRect {
  id: string;
  kind: DungeonRoomKind;
  x: number;
  z: number;
  halfW: number;
  halfH: number;
  visited: boolean;
  triggered: boolean;
  cleared: boolean;
  isBranch: boolean;
  parentId?: string;
}

export interface DungeonCorridor {
  id: string;
  fromRoomId: string;
  toRoomId: string;
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  halfWidth: number;
  isBossDoorCorridor?: boolean;
}

export interface LockedBossDoor {
  x: number;
  z: number;
  halfWidth: number;
  sealsBroken: number;
  totalSeals: number;
  holdoutTriggered: boolean;
  unlocked: boolean;
}

export const DUNGEON_LAYOUT_TUNING = {
  /** Wide corridors (>= 12m) so 3.75x Dragons & 3.05x Hill Giant Kings never snag! */
  spineCorridorHalfWidth: 6.5, // 13m wide
  branchCorridorHalfWidth: 6.0, // 12m wide
  bossRoomHalfW: 17.5, // 35m wide
  bossRoomHalfH: 16.0, // 32m deep
  vanguardRecallLeadDist: 3.5,
} as const;

export class ProceduralDungeonMap {
  public readonly rooms: DungeonRect[];
  public readonly corridors: DungeonCorridor[];
  public readonly bossDoor: LockedBossDoor;
  private readonly roomById = new Map<string, DungeonRect>();
  private readonly adjacency = new Map<string, string[]>();

  constructor(rooms: DungeonRect[], corridors: DungeonCorridor[], bossDoor: LockedBossDoor) {
    this.rooms = rooms;
    this.corridors = corridors;
    this.bossDoor = bossDoor;
    for (const r of rooms) {
      this.roomById.set(r.id, r);
      this.adjacency.set(r.id, []);
    }
    for (const c of corridors) {
      this.adjacency.get(c.fromRoomId)?.push(c.toRoomId);
      this.adjacency.get(c.toRoomId)?.push(c.fromRoomId);
    }
  }

  public getRoom(id: string): DungeonRect | undefined {
    return this.roomById.get(id);
  }

  public getBossRoom(): DungeonRect {
    return this.rooms.find((r) => r.kind === 'boss_room') ?? this.rooms[this.rooms.length - 1];
  }

  public isPointInRect(x: number, z: number, r: DungeonRect, margin = 0): boolean {
    return (
      Math.abs(x - r.x) <= Math.max(0.5, r.halfW - margin) &&
      Math.abs(z - r.z) <= Math.max(0.5, r.halfH - margin)
    );
  }

  public isPointInCorridor(x: number, z: number, c: DungeonCorridor, margin = 0): boolean {
    const hw = Math.max(0.5, c.halfWidth - margin);
    const minX = Math.min(c.x1, c.x2) - hw;
    const maxX = Math.max(c.x1, c.x2) + hw;
    const minZ = Math.min(c.z1, c.z2) - hw;
    const maxZ = Math.max(c.z1, c.z2) + hw;
    return x >= minX && x <= maxX && z >= minZ && z <= maxZ;
  }

  public isPointWalkable(x: number, z: number, margin = 0, ignoreLockedDoor = false): boolean {
    // Sealed Boss Door blocks crossing north of `bossDoor.z + 1.2` until unlocked!
    if (!ignoreLockedDoor && !this.bossDoor.unlocked && z < this.bossDoor.z + 1.2) {
      return false;
    }
    for (const r of this.rooms) {
      if (this.isPointInRect(x, z, r, margin)) return true;
    }
    for (const c of this.corridors) {
      if (c.isBossDoorCorridor && !ignoreLockedDoor && !this.bossDoor.unlocked && z < this.bossDoor.z + 1.2) {
        continue;
      }
      if (this.isPointInCorridor(x, z, c, margin)) return true;
    }
    return false;
  }

  /**
   * Clamps a moving entity cleanly inside walkable rooms/corridors & outside the Locked Boss Door!
   */
  public clampToWalkable(
    x: number,
    z: number,
    radius = 0.5,
    fallbackX?: number,
    fallbackZ?: number
  ): { x: number; z: number } {
    const margin = Math.min(1.6, Math.max(0.35, radius * 0.65));
    let cx = x;
    let cz = z;
    if (!this.bossDoor.unlocked && cz < this.bossDoor.z + 1.25) {
      cz = this.bossDoor.z + 1.25;
    }
    if (this.isPointWalkable(cx, cz, margin)) {
      return { x: cx, z: cz };
    }
    // Try axis-aligned wall sliding from fallback if available
    if (fallbackX !== undefined && fallbackZ !== undefined) {
      if (this.isPointWalkable(cx, fallbackZ, margin)) return { x: cx, z: fallbackZ };
      if (this.isPointWalkable(fallbackX, cz, margin)) return { x: fallbackX, z: cz };
      if (this.isPointWalkable(fallbackX, fallbackZ, margin)) return { x: fallbackX, z: fallbackZ };
    }
    // Project onto nearest walkable room or corridor center!
    let bestX = 0;
    let bestZ = 0;
    let bestDistSq = Infinity;
    for (const r of this.rooms) {
      if (!this.bossDoor.unlocked && r.kind === 'boss_room') continue;
      const hw = Math.max(0.5, r.halfW - margin);
      const hh = Math.max(0.5, r.halfH - margin);
      const px = Math.max(r.x - hw, Math.min(r.x + hw, cx));
      const pz = Math.max(r.z - hh, Math.min(r.z + hh, cz));
      const d2 = (px - cx) * (px - cx) + (pz - cz) * (pz - cz);
      if (d2 < bestDistSq) {
        bestDistSq = d2;
        bestX = px;
        bestZ = pz;
      }
    }
    for (const c of this.corridors) {
      if (c.isBossDoorCorridor && !this.bossDoor.unlocked) continue;
      const hw = Math.max(0.5, c.halfWidth - margin);
      const minX = Math.min(c.x1, c.x2) - hw;
      const maxX = Math.max(c.x1, c.x2) + hw;
      const minZ = Math.min(c.z1, c.z2) - hw;
      const maxZ = Math.max(c.z1, c.z2) + hw;
      const px = Math.max(minX, Math.min(maxX, cx));
      const pz = Math.max(minZ, Math.min(maxZ, cz));
      const d2 = (px - cx) * (px - cx) + (pz - cz) * (pz - cz);
      if (d2 < bestDistSq) {
        bestDistSq = d2;
        bestX = px;
        bestZ = pz;
      }
    }
    if (!this.bossDoor.unlocked && bestZ < this.bossDoor.z + 1.25) {
      bestZ = this.bossDoor.z + 1.25;
    }
    return { x: bestX, z: bestZ };
  }

  public findContainingRoom(x: number, z: number): DungeonRect | null {
    for (const r of this.rooms) {
      if (this.isPointInRect(x, z, r, -1.5)) return r;
    }
    // Fallback to closest room center
    let best: DungeonRect | null = null;
    let bestD = Infinity;
    for (const r of this.rooms) {
      const d = Math.hypot(x - r.x, z - r.z);
      if (d < bestD) {
        bestD = d;
        best = r;
      }
    }
    return best;
  }

  /**
   * Marks rooms within sight distance as visited (for Fog-of-War Minimap) and returns
   * any newly entered un-triggered encounter room!
   */
  public revealAround(x: number, z: number, visionRadius = 22): DungeonRect | null {
    let newlyEntered: DungeonRect | null = null;
    for (const r of this.rooms) {
      const dist = Math.hypot(x - r.x, z - r.z);
      if (dist <= visionRadius + Math.max(r.halfW, r.halfH) * 0.55) {
        r.visited = true;
      }
      if (!r.triggered && r.kind !== 'start_graveyard' && this.isPointInRect(x, z, r, -0.5)) {
        if (r.kind === 'boss_room' && !this.bossDoor.unlocked) continue;
        r.triggered = true;
        newlyEntered = r;
      }
    }
    return newlyEntered;
  }

  /**
   * Lightweight Room-Graph BFS flow guidance so 30+ skeletons, spirits, and giants
   * smoothly round dungeon corners and pass through corridor doorways toward any goal!
   */
  public getFlowDirection(
    fromX: number,
    fromZ: number,
    goalX: number,
    goalZ: number
  ): { dx: number; dz: number } {
    const startRoom = this.findContainingRoom(fromX, fromZ);
    const goalRoom = this.findContainingRoom(goalX, goalZ);
    if (!startRoom || !goalRoom || startRoom.id === goalRoom.id) {
      const dx = goalX - fromX;
      const dz = goalZ - fromZ;
      const d = Math.max(0.01, Math.hypot(dx, dz));
      return { dx: dx / d, dz: dz / d };
    }

    // BFS across room graph (<= 7 rooms — sub-microsecond!)
    const queue: string[] = [startRoom.id];
    const cameFrom = new Map<string, string>();
    cameFrom.set(startRoom.id, startRoom.id);
    while (queue.length > 0) {
      const cur = queue.shift()!;
      if (cur === goalRoom.id) break;
      for (const nxt of this.adjacency.get(cur) ?? []) {
        if (cameFrom.has(nxt)) continue;
        if (nxt === 'boss_room' && !this.bossDoor.unlocked) continue;
        cameFrom.set(nxt, cur);
        queue.push(nxt);
      }
    }

    if (!cameFrom.has(goalRoom.id)) {
      const dx = goalX - fromX;
      const dz = goalZ - fromZ;
      const d = Math.max(0.01, Math.hypot(dx, dz));
      return { dx: dx / d, dz: dz / d };
    }

    let stepId = goalRoom.id;
    while (cameFrom.get(stepId) && cameFrom.get(stepId) !== startRoom.id) {
      stepId = cameFrom.get(stepId)!;
    }
    const nextRoom = this.roomById.get(stepId) ?? goalRoom;
    // Aim through the corridor midpoint connecting startRoom -> nextRoom so units don't clip corners
    const corr = this.corridors.find(
      (c) =>
        (c.fromRoomId === startRoom.id && c.toRoomId === nextRoom.id) ||
        (c.toRoomId === startRoom.id && c.fromRoomId === nextRoom.id)
    );
    const wpX = corr ? (corr.x1 + corr.x2) * 0.5 : nextRoom.x;
    const wpZ = corr ? (corr.z1 + corr.z2) * 0.5 : nextRoom.z;
    const distToWp = Math.hypot(wpX - fromX, wpZ - fromZ);
    const targetX = distToWp < 3.5 ? nextRoom.x : wpX;
    const targetZ = distToWp < 3.5 ? nextRoom.z : wpZ;
    const dx = targetX - fromX;
    const dz = targetZ - fromZ;
    const d = Math.max(0.01, Math.hypot(dx, dz));
    return { dx: dx / d, dz: dz / d };
  }

  public breakBossDoorSeal(): boolean {
    if (this.bossDoor.unlocked) return false;
    this.bossDoor.sealsBroken = Math.min(this.bossDoor.totalSeals, this.bossDoor.sealsBroken + 1);
    if (this.bossDoor.sealsBroken >= this.bossDoor.totalSeals) {
      this.bossDoor.unlocked = true;
      return true;
    }
    return false;
  }

  public canReachBossRoom(): boolean {
    const start = this.rooms[0];
    const boss = this.getBossRoom();
    if (!start || !boss) return false;
    const visited = new Set<string>([start.id]);
    const queue = [start.id];
    while (queue.length > 0) {
      const cur = queue.shift()!;
      if (cur === boss.id) return true;
      for (const nxt of this.adjacency.get(cur) ?? []) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          queue.push(nxt);
        }
      }
    }
    return false;
  }
}

/**
 * Generates a short, punchy PoE II / Diablo II-inspired procedural dungeon:
 * - Linear Spine: Start Graveyard -> Combat Hall 1 -> Combat Hall 2 -> Locked Boss Door -> Boss Chamber
 * - 2 Zero-Dud Offshoot Branches: every branch ends in a meaningful reward (Mini-Boss Alcove,
 *   Sarcophagus Crypt, Mass Grave Bone Pile, or the region's Rare Treasure Chest Vault)!
 */
export function generateProceduralDungeon(params: {
  seed: number;
  hasTreasureChest: boolean;
  difficulty: Difficulty;
}): ProceduralDungeonMap {
  const { seed, hasTreasureChest, difficulty } = params;
  const h = Math.abs(seed * 37 + 13);

  const startRoom: DungeonRect = {
    id: 'start_graveyard',
    kind: 'start_graveyard',
    x: 0,
    z: 0,
    halfW: 13.5,
    halfH: 13.0,
    visited: true,
    triggered: true,
    cleared: true,
    isBranch: false,
  };

  const hall1: DungeonRect = {
    id: 'combat_hall_1',
    kind: 'combat_hall',
    x: 0,
    z: -38,
    halfW: 14.5,
    halfH: 12.5,
    visited: false,
    triggered: false,
    cleared: false,
    isBranch: false,
  };

  const hall2: DungeonRect = {
    id: 'combat_hall_2',
    kind: 'combat_hall',
    x: 0,
    z: -76,
    halfW: 15.0,
    halfH: 13.0,
    visited: false,
    triggered: false,
    cleared: false,
    isBranch: false,
  };

  const bossRoom: DungeonRect = {
    id: 'boss_room',
    kind: 'boss_room',
    x: 0,
    z: -122,
    halfW: DUNGEON_LAYOUT_TUNING.bossRoomHalfW,
    halfH: DUNGEON_LAYOUT_TUNING.bossRoomHalfH,
    visited: false,
    triggered: false,
    cleared: false,
    isBranch: false,
  };

  // Offshoot Branch 1 (left or right of Combat Hall 1) — NEVER an empty dud!
  const b1Side = h % 2 === 0 ? -1 : 1;
  const b1Kind: DungeonRoomKind = hasTreasureChest
    ? 'branch_chest'
    : h % 3 === 0
      ? 'branch_sarcophagus'
      : 'branch_miniboss';
  const branch1: DungeonRect = {
    id: 'branch_1',
    kind: b1Kind,
    x: b1Side * 34,
    z: -38,
    halfW: 11.5,
    halfH: 10.5,
    visited: false,
    triggered: false,
    cleared: false,
    isBranch: true,
    parentId: hall1.id,
  };

  // Offshoot Branch 2 (opposite side off Combat Hall 2) — guaranteed meaningful tactical reward!
  const b2Side = -b1Side;
  const b2Kind: DungeonRoomKind =
    b1Kind === 'branch_miniboss'
      ? h % 2 === 0
        ? 'branch_mass_grave'
        : 'branch_sarcophagus'
      : difficulty === 'hard' || h % 2 === 0
        ? 'branch_miniboss'
        : 'branch_mass_grave';
  const branch2: DungeonRect = {
    id: 'branch_2',
    kind: b2Kind,
    x: b2Side * 35,
    z: -76,
    halfW: 11.5,
    halfH: 10.5,
    visited: false,
    triggered: false,
    cleared: false,
    isBranch: true,
    parentId: hall2.id,
  };

  const rooms: DungeonRect[] = [startRoom, hall1, hall2, branch1, branch2, bossRoom];
  const corridors: DungeonCorridor[] = [
    {
      id: 'corr_start_h1',
      fromRoomId: startRoom.id,
      toRoomId: hall1.id,
      x1: 0,
      z1: -11,
      x2: 0,
      z2: -27,
      halfWidth: DUNGEON_LAYOUT_TUNING.spineCorridorHalfWidth,
    },
    {
      id: 'corr_h1_h2',
      fromRoomId: hall1.id,
      toRoomId: hall2.id,
      x1: 0,
      z1: -49,
      x2: 0,
      z2: -65,
      halfWidth: DUNGEON_LAYOUT_TUNING.spineCorridorHalfWidth,
    },
    {
      id: 'corr_h1_b1',
      fromRoomId: hall1.id,
      toRoomId: branch1.id,
      x1: b1Side * 13,
      z1: -38,
      x2: b1Side * 24,
      z2: -38,
      halfWidth: DUNGEON_LAYOUT_TUNING.branchCorridorHalfWidth,
    },
    {
      id: 'corr_h2_b2',
      fromRoomId: hall2.id,
      toRoomId: branch2.id,
      x1: b2Side * 13,
      z1: -76,
      x2: b2Side * 25,
      z2: -76,
      halfWidth: DUNGEON_LAYOUT_TUNING.branchCorridorHalfWidth,
    },
    {
      id: 'corr_h2_boss',
      fromRoomId: hall2.id,
      toRoomId: bossRoom.id,
      x1: 0,
      z1: -87,
      x2: 0,
      z2: -108,
      halfWidth: DUNGEON_LAYOUT_TUNING.spineCorridorHalfWidth,
      isBossDoorCorridor: true,
    },
  ];

  const bossDoor: LockedBossDoor = {
    x: 0,
    z: -97.5,
    halfWidth: DUNGEON_LAYOUT_TUNING.spineCorridorHalfWidth,
    sealsBroken: 0,
    totalSeals: 3, // Seal 1 = Hall 1, Seal 2 = Hall 2, Seal 3 = Final Wave Siege Holdout at the Door!
    holdoutTriggered: false,
    unlocked: false,
  };

  return new ProceduralDungeonMap(rooms, corridors, bossDoor);
}
