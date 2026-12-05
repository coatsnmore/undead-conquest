import * as THREE from 'three';
import { PALETTE } from '../art/voxelBuilder';
import type { ProceduralDungeonMap } from '../sim/levelMap';
import type { TownTheme } from '../types';

export interface DungeonVisualBundle {
  root: THREE.Group;
  leftDoorPivot: THREE.Group;
  rightDoorPivot: THREE.Group;
  sealOrbs: THREE.Mesh[];
  doorRuneBarrier: THREE.Mesh;
  doorOpenProgress: number;
}

function getDungeonThemePalette(theme: TownTheme): {
  floor: number;
  wall: number;
  trim: number;
  torch: number;
} {
  switch (theme) {
    case 'fire':
      return { floor: 0x261816, wall: 0x3b221e, trim: 0xff6b24, torch: 0xff7b29 };
    case 'ice':
      return { floor: 0x1e2c3a, wall: 0x364d63, trim: 0x7ce8ff, torch: 0x6ec9f0 };
    case 'lightning':
      return { floor: 0x1a1c2b, wall: 0x2f334a, trim: 0xb78cff, torch: 0x8af0ff };
    case 'forest':
      return { floor: 0x1b2619, wall: 0x2d3b27, trim: 0x78e08f, torch: 0x8df078 };
    case 'cave':
      return { floor: 0x23201b, wall: 0x3c362e, trim: 0xd9a441, torch: 0xffa63d };
    case 'plains':
      return { floor: 0x382918, wall: 0x5c4226, trim: 0xf2c86b, torch: 0xffb84d };
    case 'temple':
      return { floor: 0x1f1629, wall: 0x342345, trim: 0xdf78ff, torch: 0xc08aff };
    case 'mountain':
      return { floor: 0x272a30, wall: 0x454a54, trim: 0xd8be8c, torch: 0xffe0a3 };
    case 'omni':
      return { floor: 0x191324, wall: 0x302442, trim: 0xffd166, torch: 0xffe494 };
    default:
      return { floor: 0x24201c, wall: 0x3e3934, trim: 0xc2b296, torch: 0xffa84c };
  }
}

/**
 * Builds the 3D procedural dungeon floors, carved gothic walls/pillars, corner braziers,
 * Mass Grave bone piles, and the monumental Hybrid Sealed Boss Door for Campaign mode!
 */
export function buildProceduralDungeonScene(
  dungeon: ProceduralDungeonMap,
  theme: TownTheme
): DungeonVisualBundle {
  const pal = getDungeonThemePalette(theme);
  const root = new THREE.Group();

  const floorMat = new THREE.MeshStandardMaterial({
    color: pal.floor,
    roughness: 0.92,
    metalness: 0.08,
    flatShading: true,
  });
  const wallMat = new THREE.MeshStandardMaterial({
    color: pal.wall,
    roughness: 0.88,
    metalness: 0.14,
    flatShading: true,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: pal.trim,
    emissive: pal.trim,
    emissiveIntensity: 0.65,
    roughness: 0.5,
    flatShading: true,
  });

  // 1. Walkable Room Floors & Corner Gothic Pillars + Torches
  for (const r of dungeon.rooms) {
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(r.halfW * 2, 0.18, r.halfH * 2),
      floorMat
    );
    floor.position.set(r.x, -0.05, r.z);
    floor.receiveShadow = true;
    root.add(floor);

    // Subtle carved perimeter border pillars on corners (keeps sightlines wide open for 3rd-person!)
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = r.x + sx * (r.halfW + 0.6);
        const pz = r.z + sz * (r.halfH + 0.6);
        const pillarH = r.kind === 'boss_room' ? 7.2 : 5.0;
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.6, pillarH, 1.6), wallMat);
        pillar.position.set(px, pillarH * 0.5, pz);
        pillar.castShadow = true;
        root.add(pillar);

        const cap = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.38, 1.9), trimMat);
        cap.position.set(px, pillarH + 0.18, pz);
        root.add(cap);
      }
    }

    // Low perimeter stone curb walls around edges where no corridor exits (preserves clear 3rd-person visibility!)
    const addEdgeWall = (wx: number, wz: number, w: number, d: number): void => {
      if (dungeon.isPointWalkable(wx, wz, -0.8, true)) return;
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 2.2, d), wallMat);
      wall.position.set(wx, 1.1, wz);
      wall.castShadow = true;
      root.add(wall);
    };
    // North & South room curbs (split to leave corridor gaps!)
    for (const sideZ of [-1, 1]) {
      const wz = r.z + sideZ * (r.halfH + 0.7);
      for (const segX of [-0.68, 0.68]) {
        addEdgeWall(r.x + segX * r.halfW, wz, r.halfW * 0.62, 1.2);
      }
      // Center segment blocked only if no spine corridor connects there
      if (!dungeon.isPointWalkable(r.x, wz + sideZ * 2.2, 0.2, true)) {
        addEdgeWall(r.x, wz, r.halfW * 0.72, 1.2);
      }
    }
    // West & East room curbs
    for (const sideX of [-1, 1]) {
      const wx = r.x + sideX * (r.halfW + 0.7);
      for (const segZ of [-0.68, 0.68]) {
        addEdgeWall(wx, r.z + segZ * r.halfH, 1.2, r.halfH * 0.62);
      }
      if (!dungeon.isPointWalkable(wx + sideX * 2.2, r.z, 0.2, true)) {
        addEdgeWall(wx, r.z, 1.2, r.halfH * 0.72);
      }
    }

    // Mass Grave Branch decorative bone-pile shrine
    if (r.kind === 'branch_mass_grave') {
      const boneMat = new THREE.MeshStandardMaterial({ color: PALETTE.bone, roughness: 0.9, flatShading: true });
      const mound = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.7, 3.4), wallMat);
      mound.position.set(r.x, 0.35, r.z);
      root.add(mound);
      for (let bi = 0; bi < 6; bi++) {
        const ba = (bi / 6) * Math.PI * 2;
        const skull = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.42, 0.48), boneMat);
        skull.position.set(r.x + Math.cos(ba) * 1.35, 0.85, r.z + Math.sin(ba) * 1.1);
        root.add(skull);
      }
    }
  }

  // 2. Corridor Floors & Flanked Torch Arches
  for (const c of dungeon.corridors) {
    const w = Math.abs(c.x2 - c.x1) + c.halfWidth * 2;
    const d = Math.abs(c.z2 - c.z1) + c.halfWidth * 2;
    const mx = (c.x1 + c.x2) * 0.5;
    const mz = (c.z1 + c.z2) * 0.5;
    const cFloor = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), floorMat);
    cFloor.position.set(mx, -0.06, mz);
    cFloor.receiveShadow = true;
    root.add(cFloor);
  }

  // 3. Monumental Hybrid Sealed Boss Door (with 3 glowing Seal Orbs & swinging double iron gates!)
  const door = dungeon.bossDoor;
  const gateGroup = new THREE.Group();
  gateGroup.position.set(door.x, 0, door.z);

  const gateSpan = door.halfWidth * 2;
  const gateHeight = 6.2;
  // Twin stone gatehouse pillars & lintel
  const leftPost = new THREE.Mesh(new THREE.BoxGeometry(2.0, gateHeight + 1.4, 2.2), wallMat);
  leftPost.position.set(-door.halfWidth - 0.6, (gateHeight + 1.4) * 0.5, 0);
  gateGroup.add(leftPost);
  const rightPost = new THREE.Mesh(new THREE.BoxGeometry(2.0, gateHeight + 1.4, 2.2), wallMat);
  rightPost.position.set(door.halfWidth + 0.6, (gateHeight + 1.4) * 0.5, 0);
  gateGroup.add(rightPost);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(gateSpan + 3.4, 1.4, 2.4), wallMat);
  lintel.position.set(0, gateHeight + 0.7, 0);
  gateGroup.add(lintel);

  // 3 Glowing Seal Orbs embedded in the Boss Door lintel (shatter one-by-one as Seals 1-3 break!)
  const sealOrbs: THREE.Mesh[] = [];
  for (let si = 0; si < door.totalSeals; si++) {
    const ox = (si - 1) * 2.6;
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.62, 0),
      new THREE.MeshBasicMaterial({ color: 0xff4d6d })
    );
    orb.position.set(ox, gateHeight + 0.75, 1.35);
    gateGroup.add(orb);
    sealOrbs.push(orb);
  }

  // Swinging Iron Double Gate Leaves
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x2b2d36,
    roughness: 0.55,
    metalness: 0.65,
    flatShading: true,
  });
  const leftDoorPivot = new THREE.Group();
  leftDoorPivot.position.set(-door.halfWidth, 0, 0);
  const leftLeaf = new THREE.Mesh(new THREE.BoxGeometry(door.halfWidth, gateHeight, 0.55), ironMat);
  leftLeaf.position.set(door.halfWidth * 0.5, gateHeight * 0.5, 0);
  leftDoorPivot.add(leftLeaf);
  gateGroup.add(leftDoorPivot);

  const rightDoorPivot = new THREE.Group();
  rightDoorPivot.position.set(door.halfWidth, 0, 0);
  const rightLeaf = new THREE.Mesh(new THREE.BoxGeometry(door.halfWidth, gateHeight, 0.55), ironMat);
  rightLeaf.position.set(-door.halfWidth * 0.5, gateHeight * 0.5, 0);
  rightDoorPivot.add(rightLeaf);
  gateGroup.add(rightDoorPivot);

  // Translucent crimson rune barrier plane while sealed
  const doorRuneBarrier = new THREE.Mesh(
    new THREE.PlaneGeometry(gateSpan, gateHeight),
    new THREE.MeshBasicMaterial({
      color: 0xff3864,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  doorRuneBarrier.position.set(0, gateHeight * 0.5, 0.42);
  gateGroup.add(doorRuneBarrier);

  const gateLight = new THREE.PointLight(0xff4d6d, 18, 18, 1.5);
  gateLight.position.set(0, 4.2, 2.4);
  gateGroup.add(gateLight);

  root.add(gateGroup);

  return {
    root,
    leftDoorPivot,
    rightDoorPivot,
    sealOrbs,
    doorRuneBarrier,
    doorOpenProgress: 0,
  };
}
