import * as THREE from 'three';
import { PALETTE } from '../art/voxelBuilder';
import type { TownTheme } from '../types';
import {
  getAmbientNpcPlanForTheme,
  type AmbientNpcKind,
} from './ambientWorldSpec';

const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);

function addBox(
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  color: number,
  emissive = 0x000000,
  emissiveIntensity = 0
): THREE.Mesh {
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.86,
    metalness: 0.08,
    flatShading: true,
    emissive,
    emissiveIntensity,
  });
  const mesh = new THREE.Mesh(unitBoxGeo, mat);
  mesh.scale.set(w, h, d);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

interface AmbientNpcEntity {
  kind: AmbientNpcKind;
  root: THREE.Group;
  body: THREE.Group;
  tailPivot?: THREE.Group;
  headPivot?: THREE.Group;
  leftWing?: THREE.Group;
  rightWing?: THREE.Group;
  legs: THREE.Object3D[];
  angle: number;
  radius: number;
  baseRadius: number;
  angularDir: number;
  moveSpeed: number;
  phase: number;
  pauseTimer: number;
  moving: boolean;
  isAirborne: boolean;
  flyHeight: number;
}

function buildDogRig(variant: number, isFrost: boolean): Omit<
  AmbientNpcEntity,
  'angle' | 'radius' | 'baseRadius' | 'angularDir' | 'moveSpeed' | 'phase' | 'pauseTimer' | 'moving' | 'isAirborne' | 'flyHeight'
> {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const furColors = isFrost
    ? [0xd6e4ee, 0x8fa0b0, 0x5c6875]
    : [0x9c6b3e, 0x593c24, 0xc79a5b];
  const fur = furColors[variant % furColors.length];
  const belly = isFrost ? 0xf0f7fc : 0xdcc6a0;
  const collar = variant % 2 === 0 ? 0xb82828 : 0x2d6ca8;

  // Four trotting voxel legs
  const legPositions: Array<[number, number]> = [
    [-0.14, 0.24],
    [0.14, 0.24],
    [-0.14, -0.22],
    [0.14, -0.22],
  ];
  const legs: THREE.Object3D[] = [];
  for (const [lx, lz] of legPositions) {
    const leg = new THREE.Group();
    leg.position.set(lx, 0.28, lz);
    addBox(leg, 0.11, 0.28, 0.11, 0, -0.14, 0, fur);
    addBox(leg, 0.12, 0.06, 0.14, 0, -0.26, 0.02, belly);
    body.add(leg);
    legs.push(leg);
  }

  // Barrel chest, torso & collar
  addBox(body, 0.34, 0.3, 0.62, 0, 0.38, 0, fur);
  addBox(body, 0.26, 0.12, 0.44, 0, 0.26, 0.02, belly);
  addBox(body, 0.36, 0.09, 0.12, 0, 0.44, 0.27, collar);

  // Expressive head, snout, floppy ears & dark nose
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.5, 0.34);
  addBox(headPivot, 0.28, 0.26, 0.28, 0, 0.08, 0.06, fur);
  addBox(headPivot, 0.17, 0.14, 0.18, 0, 0.02, 0.22, belly);
  addBox(headPivot, 0.08, 0.06, 0.06, 0, 0.06, 0.32, 0x171417);
  // Floppy hound ears
  addBox(headPivot, 0.08, 0.19, 0.12, -0.16, 0.06, 0.04, 0x3b2718);
  addBox(headPivot, 0.08, 0.19, 0.12, 0.16, 0.06, 0.04, 0x3b2718);
  // Bright dark eyes
  addBox(headPivot, 0.05, 0.05, 0.04, -0.09, 0.12, 0.2, 0x141214);
  addBox(headPivot, 0.05, 0.05, 0.04, 0.09, 0.12, 0.2, 0x141214);
  body.add(headPivot);

  // Happy wagging tail!
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.46, -0.32);
  addBox(tailPivot, 0.09, 0.28, 0.09, 0, 0.12, -0.06, fur);
  tailPivot.rotation.x = -0.45;
  body.add(tailPivot);

  root.scale.setScalar(1.05);
  return { kind: 'dog', root, body, tailPivot, headPivot, legs };
}

function buildSquirrelRig(variant: number, isFrost: boolean): Omit<
  AmbientNpcEntity,
  'angle' | 'radius' | 'baseRadius' | 'angularDir' | 'moveSpeed' | 'phase' | 'pauseTimer' | 'moving' | 'isAirborne' | 'flyHeight'
> {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const fur = isFrost ? 0xd9e8f2 : variant % 2 === 0 ? 0xa35c2a : 0x7a4a2a;
  const belly = isFrost ? 0xffffff : 0xe3cba6;
  const tailCol = isFrost ? 0xc2d8e8 : 0xb86e35;

  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.08, 0.12, -0.04);
  addBox(leftLeg, 0.08, 0.14, 0.12, 0, -0.05, 0, fur);
  body.add(leftLeg);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.08, 0.12, -0.04);
  addBox(rightLeg, 0.08, 0.14, 0.12, 0, -0.05, 0, fur);
  body.add(rightLeg);

  // Rounded agile body & cream belly
  addBox(body, 0.22, 0.22, 0.34, 0, 0.2, 0, fur);
  addBox(body, 0.16, 0.14, 0.24, 0, 0.15, 0.04, belly);

  // Head with pointed ears & tiny acorn in paws
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.3, 0.17);
  addBox(headPivot, 0.18, 0.17, 0.18, 0, 0.04, 0.04, fur);
  addBox(headPivot, 0.05, 0.08, 0.05, -0.06, 0.15, 0.02, fur);
  addBox(headPivot, 0.05, 0.08, 0.05, 0.06, 0.15, 0.02, fur);
  addBox(headPivot, 0.04, 0.04, 0.04, -0.07, 0.06, 0.13, 0x111111);
  addBox(headPivot, 0.04, 0.04, 0.04, 0.07, 0.06, 0.13, 0x111111);
  body.add(headPivot);

  // Signature huge bushy curled squirrel tail!
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.24, -0.17);
  addBox(tailPivot, 0.18, 0.3, 0.16, 0, 0.16, -0.08, tailCol);
  addBox(tailPivot, 0.2, 0.26, 0.2, 0, 0.4, -0.02, tailCol);
  addBox(tailPivot, 0.16, 0.14, 0.18, 0, 0.54, 0.08, belly);
  body.add(tailPivot);

  root.scale.setScalar(0.9);
  return { kind: 'squirrel', root, body, tailPivot, headPivot, legs: [leftLeg, rightLeg] };
}

function buildVillagerRig(variant: number): Omit<
  AmbientNpcEntity,
  'angle' | 'radius' | 'baseRadius' | 'angularDir' | 'moveSpeed' | 'phase' | 'pauseTimer' | 'moving' | 'isAirborne' | 'flyHeight'
> {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const tunics = [0x4c5e4b, 0x6b4b3e, 0x45506b, 0x73623e, 0x5c4252];
  const tunic = tunics[variant % tunics.length];

  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.11, 0.4, 0);
  addBox(leftLeg, 0.14, 0.4, 0.15, 0, -0.2, 0, 0x2c2623);
  body.add(leftLeg);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.11, 0.4, 0);
  addBox(rightLeg, 0.14, 0.4, 0.15, 0, -0.2, 0, 0x2c2623);
  body.add(rightLeg);

  // Tunic, cloak, head & hood/cap
  addBox(body, 0.38, 0.52, 0.26, 0, 0.66, 0, tunic);
  addBox(body, 0.26, 0.26, 0.26, 0, 1.08, 0, 0xd9b391);
  addBox(body, 0.3, 0.12, 0.3, 0, 1.24, 0, variant % 2 === 0 ? 0x3b2a1e : 0x52483f);

  // Warm village lantern or basket carried in hand
  if (variant % 2 === 0) {
    addBox(body, 0.12, 0.16, 0.12, 0.28, 0.62, 0.16, 0xffc66d, 0xffaa33, 1.8);
  } else {
    addBox(body, 0.22, 0.18, 0.2, -0.28, 0.58, 0.14, 0x8f743e);
  }

  root.scale.setScalar(0.95);
  return { kind: 'villager', root, body, legs: [leftLeg, rightLeg] };
}

function buildBackgroundChickenRig(variant: number): Omit<
  AmbientNpcEntity,
  'angle' | 'radius' | 'baseRadius' | 'angularDir' | 'moveSpeed' | 'phase' | 'pauseTimer' | 'moving' | 'isAirborne' | 'flyHeight'
> {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const feather = variant % 2 === 0 ? 0xf5f0e6 : 0xb88652;
  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.07, 0.14, 0);
  addBox(leftLeg, 0.05, 0.14, 0.05, 0, -0.07, 0, 0xe89424);
  body.add(leftLeg);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.07, 0.14, 0);
  addBox(rightLeg, 0.05, 0.14, 0.05, 0, -0.07, 0, 0xe89424);
  body.add(rightLeg);

  addBox(body, 0.26, 0.24, 0.32, 0, 0.25, 0, feather);
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.36, 0.16);
  addBox(headPivot, 0.15, 0.16, 0.15, 0, 0.06, 0.02, feather);
  addBox(headPivot, 0.06, 0.08, 0.1, 0, 0.16, 0.02, 0xd42c2c);
  addBox(headPivot, 0.06, 0.05, 0.09, 0, 0.05, 0.12, 0xf2a829);
  body.add(headPivot);

  root.scale.setScalar(0.92);
  return { kind: 'chicken', root, body, headPivot, legs: [leftLeg, rightLeg] };
}

function buildCatRig(variant: number): Omit<
  AmbientNpcEntity,
  'angle' | 'radius' | 'baseRadius' | 'angularDir' | 'moveSpeed' | 'phase' | 'pauseTimer' | 'moving' | 'isAirborne' | 'flyHeight'
> {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const coat = variant % 2 === 0 ? 0x1b1921 : 0x5c555c;
  const eyeCol = variant % 2 === 0 ? 0x78e08f : 0xffd166;
  const legs: THREE.Object3D[] = [];
  for (const [lx, lz] of [
    [-0.1, 0.18],
    [0.1, 0.18],
    [-0.1, -0.18],
    [0.1, -0.18],
  ]) {
    const leg = new THREE.Group();
    leg.position.set(lx, 0.22, lz);
    addBox(leg, 0.08, 0.22, 0.08, 0, -0.11, 0, coat);
    body.add(leg);
    legs.push(leg);
  }

  addBox(body, 0.24, 0.22, 0.5, 0, 0.28, 0, coat);
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.38, 0.27);
  addBox(headPivot, 0.22, 0.2, 0.2, 0, 0.05, 0.04, coat);
  addBox(headPivot, 0.06, 0.09, 0.05, -0.07, 0.17, 0.02, coat);
  addBox(headPivot, 0.06, 0.09, 0.05, 0.07, 0.17, 0.02, coat);
  addBox(headPivot, 0.05, 0.04, 0.04, -0.06, 0.07, 0.15, eyeCol, eyeCol, 2.0);
  addBox(headPivot, 0.05, 0.04, 0.04, 0.06, 0.07, 0.15, eyeCol, eyeCol, 2.0);
  body.add(headPivot);

  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.34, -0.26);
  addBox(tailPivot, 0.06, 0.36, 0.06, 0, 0.18, -0.04, coat);
  body.add(tailPivot);

  return { kind: 'cat', root, body, tailPivot, headPivot, legs };
}

function buildCrowRig(): Omit<
  AmbientNpcEntity,
  'angle' | 'radius' | 'baseRadius' | 'angularDir' | 'moveSpeed' | 'phase' | 'pauseTimer' | 'moving' | 'isAirborne' | 'flyHeight'
> {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  addBox(body, 0.18, 0.16, 0.38, 0, 0, 0, 0x16161c);
  addBox(body, 0.08, 0.06, 0.16, 0, 0.02, 0.24, PALETTE.boneDark);

  const leftWing = new THREE.Group();
  leftWing.position.set(-0.09, 0.04, 0);
  addBox(leftWing, 0.48, 0.05, 0.22, -0.24, 0, 0, 0x1c1d26);
  body.add(leftWing);

  const rightWing = new THREE.Group();
  rightWing.position.set(0.09, 0.04, 0);
  addBox(rightWing, 0.48, 0.05, 0.22, 0.24, 0, 0, 0x1c1d26);
  body.add(rightWing);

  return { kind: 'crow', root, body, leftWing, rightWing, legs: [] };
}

/**
 * Manages purely neutral, non-combat background NPCs & wildlife (dogs, squirrels,
 * villagers, chickens, cats, and circling crows) roaming the outer town perimeter.
 */
export class AmbientNpcSystem {
  public readonly group = new THREE.Group();
  private entities: AmbientNpcEntity[] = [];
  private elapsed = 0;

  constructor(private readonly arenaRadius: number) {}

  public rebuildForTheme(theme: TownTheme | 'default'): void {
    while (this.group.children.length > 0) {
      this.group.remove(this.group.children[0]);
    }
    this.entities = [];

    const plan = getAmbientNpcPlanForTheme(theme);
    const isFrost = theme === 'ice' || theme === 'mountain';
    let idx = 0;

    for (const entry of plan) {
      for (let i = 0; i < entry.count; i++) {
        const angle = ((idx * 1.6180339) % 1) * Math.PI * 2 + i * 0.47;
        const radius =
          this.arenaRadius +
          entry.radiusOffsetMin +
          (((idx * 37 + i * 19) % 100) / 100) * (entry.radiusOffsetMax - entry.radiusOffsetMin);

        const baseRig =
          entry.kind === 'dog'
            ? buildDogRig(i, isFrost)
            : entry.kind === 'squirrel'
              ? buildSquirrelRig(i, isFrost)
              : entry.kind === 'villager'
                ? buildVillagerRig(i)
                : entry.kind === 'chicken'
                  ? buildBackgroundChickenRig(i)
                  : entry.kind === 'cat'
                    ? buildCatRig(i)
                    : buildCrowRig();

        const isAirborne = entry.isAirborne === true;
        const flyHeight = isAirborne ? 7.2 + (i % 3) * 1.9 : 0;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        baseRig.root.position.set(x, flyHeight, z);
        this.group.add(baseRig.root);

        this.entities.push({
          ...baseRig,
          angle,
          radius,
          baseRadius: radius,
          angularDir: (idx + i) % 2 === 0 ? 1 : -1,
          moveSpeed: entry.moveSpeed * (0.85 + ((idx % 4) * 0.1)),
          phase: idx * 1.3 + i * 0.8,
          pauseTimer: 1.4 + ((idx * 7) % 5) * 0.7,
          moving: true,
          isAirborne,
          flyHeight,
        });
        idx++;
      }
    }
  }

  public update(dt: number): void {
    this.elapsed += dt;

    for (let i = 0; i < this.entities.length; i++) {
      const e = this.entities[i];
      if (e.isAirborne) {
        // Gliding gothic crows circling over the town roofs & towers
        const angVel = (e.moveSpeed / Math.max(12, e.radius)) * e.angularDir;
        e.angle += angVel * dt;
        const r = e.baseRadius + Math.sin(this.elapsed * 0.45 + e.phase) * 2.2;
        const x = Math.cos(e.angle) * r;
        const z = Math.sin(e.angle) * r;
        const y = e.flyHeight + Math.sin(this.elapsed * 1.6 + e.phase) * 0.65;
        e.root.position.set(x, y, z);
        const tangentX = -Math.sin(e.angle) * e.angularDir;
        const tangentZ = Math.cos(e.angle) * e.angularDir;
        e.body.rotation.y = Math.atan2(tangentX, tangentZ);
        if (e.leftWing && e.rightWing) {
          const flap = Math.sin(this.elapsed * 9.5 + e.phase) * 0.65;
          e.leftWing.rotation.z = flap;
          e.rightWing.rotation.z = -flap;
        }
        continue;
      }

      // Organic roam & pause-to-sniff / peck / nibble behavior for ground NPCs
      e.pauseTimer -= dt;
      if (e.pauseTimer <= 0) {
        e.moving = !e.moving;
        if (e.moving) {
          if (Math.random() < 0.35) e.angularDir *= -1;
          e.pauseTimer = e.kind === 'squirrel' ? 1.6 + Math.random() * 1.8 : 2.6 + Math.random() * 3.0;
        } else {
          e.pauseTimer = e.kind === 'squirrel' ? 1.1 + Math.random() * 1.5 : 1.5 + Math.random() * 2.2;
        }
      }

      if (e.moving) {
        const angVel = (e.moveSpeed / Math.max(18, e.radius)) * e.angularDir;
        e.angle += angVel * dt;
        e.radius = e.baseRadius + Math.sin(this.elapsed * 0.7 + e.phase) * 0.85;
        const x = Math.cos(e.angle) * e.radius;
        const z = Math.sin(e.angle) * e.radius;
        const hopY =
          e.kind === 'squirrel'
            ? Math.abs(Math.sin(this.elapsed * 14 + e.phase)) * 0.24
            : e.kind === 'chicken'
              ? Math.abs(Math.sin(this.elapsed * 11 + e.phase)) * 0.08
              : 0;
        e.root.position.set(x, hopY, z);

        const tangentX = -Math.sin(e.angle) * e.angularDir;
        const tangentZ = Math.cos(e.angle) * e.angularDir;
        e.body.rotation.y = Math.atan2(tangentX, tangentZ);

        // Leg stride cycle
        const freq = e.kind === 'dog' ? 13 : e.kind === 'squirrel' ? 16 : e.kind === 'villager' ? 7 : 11;
        for (let l = 0; l < e.legs.length; l++) {
          const sign = l % 2 === 0 ? 1 : -1;
          e.legs[l].rotation.x = Math.sin(this.elapsed * freq + e.phase) * 0.55 * sign;
        }
      } else {
        // Stopped idle actions: dogs sniff/wag, squirrels rear & nibble, chickens peck
        for (let l = 0; l < e.legs.length; l++) {
          e.legs[l].rotation.x *= 0.85;
        }
        if (e.headPivot) {
          if (e.kind === 'dog') {
            e.headPivot.rotation.x = 0.28 + Math.sin(this.elapsed * 7 + e.phase) * 0.14;
          } else if (e.kind === 'chicken') {
            e.headPivot.rotation.x = Math.max(0, Math.sin(this.elapsed * 8.5 + e.phase)) * 0.65;
          } else if (e.kind === 'squirrel') {
            e.headPivot.rotation.x = -0.15 + Math.sin(this.elapsed * 10 + e.phase) * 0.12;
          }
        }
      }

      if (e.moving && e.headPivot) {
        e.headPivot.rotation.x *= 0.85;
      }

      // Expressive tail wag (dogs wag rapidly, cats swish, squirrels bob bushy tail)
      if (e.tailPivot) {
        if (e.kind === 'dog') {
          e.tailPivot.rotation.z = Math.sin(this.elapsed * (e.moving ? 14 : 18) + e.phase) * 0.55;
        } else if (e.kind === 'cat') {
          e.tailPivot.rotation.z = Math.sin(this.elapsed * 4.5 + e.phase) * 0.42;
        } else if (e.kind === 'squirrel') {
          e.tailPivot.rotation.x = -0.18 + Math.sin(this.elapsed * 8.5 + e.phase) * 0.22;
        }
      }
    }
  }
}
