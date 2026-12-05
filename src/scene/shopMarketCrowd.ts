import * as THREE from 'three';
import { PALETTE } from '../art/voxelBuilder';
import {
  getShopMarketCrowdPlan,
  type ShopMarketActorKind,
  type ShopTownThemeConfig,
} from './shopSceneLayout';
import { markSharedThreeResource } from './webglLifecycle';

const boxGeo = markSharedThreeResource(new THREE.BoxGeometry(1, 1, 1));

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
    roughness: 0.85,
    metalness: 0.1,
    flatShading: true,
    emissive,
    emissiveIntensity,
  });
  const m = new THREE.Mesh(boxGeo, mat);
  m.scale.set(w, h, d);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

interface MarketActor {
  kind: ShopMarketActorKind;
  root: THREE.Group;
  body: THREE.Group;
  legs: THREE.Object3D[];
  wheels: THREE.Object3D[];
  tailPivot?: THREE.Group;
  headPivot?: THREE.Group;
  angle: number;
  baseRadius: number;
  angularDir: number;
  speed: number;
  phase: number;
  moving: boolean;
  pauseTimer: number;
  hitched?: boolean;
}

function buildMarketHorse(
  variant: number,
  isFrost: boolean,
  saddleColor: number
): {
  group: THREE.Group;
  legs: THREE.Object3D[];
  tailPivot: THREE.Group;
  headPivot: THREE.Group;
} {
  const group = new THREE.Group();
  const coats = isFrost ? [0xcfdbe6, 0x7a8a99] : [0x6e4326, 0x452b1a, 0x9c6e44];
  const coat = coats[variant % coats.length];
  const mane = isFrost ? 0x3b444f : 0x1c1410;

  const legs: THREE.Object3D[] = [];
  for (const [lx, lz] of [
    [-0.22, 0.56],
    [0.22, 0.56],
    [-0.22, -0.52],
    [0.22, -0.52],
  ]) {
    const leg = new THREE.Group();
    leg.position.set(lx, 0.72, lz);
    addBox(leg, 0.16, 0.72, 0.16, 0, -0.36, 0, coat);
    addBox(leg, 0.17, 0.12, 0.19, 0, -0.68, 0.02, 0x1e1815);
    group.add(leg);
    legs.push(leg);
  }

  // Horse torso & saddle blanket
  addBox(group, 0.62, 0.58, 1.42, 0, 0.96, 0, coat);
  addBox(group, 0.66, 0.18, 0.62, 0, 1.24, -0.02, saddleColor);
  addBox(group, 0.52, 0.12, 0.44, 0, 1.35, -0.04, 0x382214);

  // Arched neck, head, ears & mane
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.18, 0.62);
  addBox(headPivot, 0.28, 0.64, 0.34, 0, 0.26, 0.12, coat);
  addBox(headPivot, 0.12, 0.58, 0.14, 0, 0.32, -0.04, mane);
  addBox(headPivot, 0.3, 0.3, 0.58, 0, 0.58, 0.34, coat);
  addBox(headPivot, 0.22, 0.18, 0.24, 0, 0.5, 0.64, 0x36241b);
  addBox(headPivot, 0.08, 0.16, 0.08, -0.1, 0.78, 0.16, coat);
  addBox(headPivot, 0.08, 0.16, 0.08, 0.1, 0.78, 0.16, coat);
  group.add(headPivot);

  // Flowing swishing tail
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 1.08, -0.72);
  addBox(tailPivot, 0.14, 0.58, 0.14, 0, -0.26, -0.08, mane);
  group.add(tailPivot);

  return { group, legs, tailPivot, headPivot };
}

function buildHorseDrawnCart(
  variant: number,
  ctx: ShopTownThemeConfig,
  isFrost: boolean
): {
  body: THREE.Group;
  legs: THREE.Object3D[];
  wheels: THREE.Object3D[];
  tailPivot: THREE.Group;
  headPivot: THREE.Group;
} {
  const body = new THREE.Group();

  // Front draft horse pulling the trade wagon
  const horse = buildMarketHorse(variant, isFrost, ctx.awningPrimary);
  horse.group.position.set(0, 0, 1.45);
  body.add(horse.group);

  // Wooden yoke shafts connecting horse to cart
  addBox(body, 0.09, 0.09, 1.6, -0.44, 0.86, 0.6, PALETTE.woodDark);
  addBox(body, 0.09, 0.09, 1.6, 0.44, 0.86, 0.6, PALETTE.woodDark);

  // Heavy wooden merchant cart bed & side rails
  addBox(body, 1.45, 0.22, 2.25, 0, 0.72, -1.05, PALETTE.woodDark);
  addBox(body, 0.14, 0.68, 2.25, -0.72, 1.12, -1.05, PALETTE.woodMuted);
  addBox(body, 0.14, 0.68, 2.25, 0.72, 1.12, -1.05, PALETTE.woodMuted);
  addBox(body, 1.45, 0.68, 0.14, 0, 1.12, -2.14, PALETTE.woodMuted);
  addBox(body, 1.45, 0.45, 0.14, 0, 1.0, 0.02, PALETTE.woodMuted);

  // Cargo stacked in the rolling cart (barrels, crates, canvas canopy hoop & glowing lantern!)
  addBox(body, 0.62, 0.66, 0.62, -0.26, 1.16, -0.65, 0x8f743e);
  addBox(body, 0.56, 0.74, 0.56, 0.3, 1.2, -0.82, PALETTE.woodMuted);
  addBox(body, 0.74, 0.56, 0.78, -0.1, 1.12, -1.52, ctx.awningPrimary);
  addBox(body, 0.2, 0.26, 0.2, 0.68, 1.56, -0.1, ctx.lanternHex, ctx.lanternHex, 2.2);

  // 4 rotating spoked wooden wagon wheels
  const wheels: THREE.Object3D[] = [];
  for (const [wx, wz] of [
    [-0.86, -0.45],
    [0.86, -0.45],
    [-0.86, -1.72],
    [0.86, -1.72],
  ]) {
    const wheel = new THREE.Group();
    wheel.position.set(wx, 0.48, wz);
    addBox(wheel, 0.14, 0.92, 0.18, 0, 0, 0, 0x2c1e14);
    addBox(wheel, 0.14, 0.18, 0.92, 0, 0, 0, 0x2c1e14);
    addBox(wheel, 0.18, 0.28, 0.28, 0, 0, 0, PALETTE.ironDark);
    body.add(wheel);
    wheels.push(wheel);
  }

  return {
    body,
    legs: horse.legs,
    wheels,
    tailPivot: horse.tailPivot,
    headPivot: horse.headPivot,
  };
}

function buildMarketDog(
  variant: number,
  isFrost: boolean
): {
  body: THREE.Group;
  legs: THREE.Object3D[];
  tailPivot: THREE.Group;
  headPivot: THREE.Group;
} {
  const body = new THREE.Group();
  const furs = isFrost ? [0xd6e4ee, 0x8fa0b0] : [0x9e6c3d, 0x593c24, 0xc79a5b];
  const fur = furs[variant % furs.length];
  const belly = isFrost ? 0xf2f8fc : 0xe0cca6;
  const collar = variant % 2 === 0 ? 0xc42d2d : 0x2f75b5;

  const legs: THREE.Object3D[] = [];
  for (const [lx, lz] of [
    [-0.14, 0.24],
    [0.14, 0.24],
    [-0.14, -0.22],
    [0.14, -0.22],
  ]) {
    const leg = new THREE.Group();
    leg.position.set(lx, 0.28, lz);
    addBox(leg, 0.11, 0.28, 0.11, 0, -0.14, 0, fur);
    body.add(leg);
    legs.push(leg);
  }

  addBox(body, 0.34, 0.3, 0.62, 0, 0.38, 0, fur);
  addBox(body, 0.26, 0.12, 0.44, 0, 0.26, 0.02, belly);
  addBox(body, 0.36, 0.09, 0.12, 0, 0.44, 0.27, collar);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.5, 0.34);
  addBox(headPivot, 0.28, 0.26, 0.28, 0, 0.08, 0.06, fur);
  addBox(headPivot, 0.17, 0.14, 0.18, 0, 0.02, 0.22, belly);
  addBox(headPivot, 0.08, 0.06, 0.06, 0, 0.06, 0.32, 0x171417);
  addBox(headPivot, 0.08, 0.19, 0.12, -0.16, 0.06, 0.04, 0x3b2718);
  addBox(headPivot, 0.08, 0.19, 0.12, 0.16, 0.06, 0.04, 0x3b2718);
  body.add(headPivot);

  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.46, -0.32);
  addBox(tailPivot, 0.09, 0.28, 0.09, 0, 0.12, -0.06, fur);
  tailPivot.rotation.x = -0.45;
  body.add(tailPivot);

  return { body, legs, tailPivot, headPivot };
}

function buildMarketPatron(
  variant: number,
  ctx: ShopTownThemeConfig
): { body: THREE.Group; legs: THREE.Object3D[]; headPivot: THREE.Group } {
  const body = new THREE.Group();
  const cloaks = [ctx.awningPrimary, 0x4b5c49, 0x6b4b3e, 0x454f6b, 0x5c3e54, 0x73623e];
  const cloak = cloaks[variant % cloaks.length];

  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.12, 0.42, 0);
  addBox(leftLeg, 0.14, 0.42, 0.16, 0, -0.21, 0, 0x292320);
  body.add(leftLeg);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.12, 0.42, 0);
  addBox(rightLeg, 0.14, 0.42, 0.16, 0, -0.21, 0, 0x292320);
  body.add(rightLeg);

  // Cloaked torso & shoulders
  addBox(body, 0.42, 0.56, 0.28, 0, 0.7, 0, cloak);
  addBox(body, 0.46, 0.14, 0.3, 0, 0.92, -0.02, ctx.awningTrim);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.04, 0);
  addBox(headPivot, 0.28, 0.28, 0.28, 0, 0.12, 0, 0xd9b391);
  addBox(headPivot, 0.32, 0.15, 0.32, 0, 0.25, -0.02, cloak);
  body.add(headPivot);

  // Carried market prop: lantern, wooden crate, or merchant sack
  if (variant % 3 === 0) {
    addBox(body, 0.13, 0.18, 0.13, 0.3, 0.66, 0.18, ctx.lanternHex, ctx.lanternHex, 2.0);
  } else if (variant % 3 === 1) {
    addBox(body, 0.34, 0.28, 0.28, 0, 0.66, 0.26, PALETTE.woodMuted);
  } else {
    addBox(body, 0.28, 0.34, 0.24, -0.24, 0.78, -0.22, 0x8f743e);
  }

  return { body, legs: [leftLeg, rightLeg], headPivot };
}

function buildMarketCritter(
  kind: 'chicken' | 'squirrel',
  variant: number,
  isFrost: boolean
): {
  body: THREE.Group;
  legs: THREE.Object3D[];
  tailPivot?: THREE.Group;
  headPivot: THREE.Group;
} {
  const body = new THREE.Group();
  const leftLeg = new THREE.Group();
  const rightLeg = new THREE.Group();

  if (kind === 'chicken') {
    const col = variant % 2 === 0 ? 0xf5f0e6 : 0xb88652;
    leftLeg.position.set(-0.07, 0.14, 0);
    addBox(leftLeg, 0.05, 0.14, 0.05, 0, -0.07, 0, 0xe89424);
    rightLeg.position.set(0.07, 0.14, 0);
    addBox(rightLeg, 0.05, 0.14, 0.05, 0, -0.07, 0, 0xe89424);
    body.add(leftLeg, rightLeg);
    addBox(body, 0.26, 0.24, 0.32, 0, 0.25, 0, col);
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.36, 0.16);
    addBox(headPivot, 0.15, 0.16, 0.15, 0, 0.06, 0.02, col);
    addBox(headPivot, 0.06, 0.08, 0.1, 0, 0.16, 0.02, 0xd42c2c);
    addBox(headPivot, 0.06, 0.05, 0.09, 0, 0.05, 0.12, 0xf2a829);
    body.add(headPivot);
    return { body, legs: [leftLeg, rightLeg], headPivot };
  }

  const fur = isFrost ? 0xd9e8f2 : variant % 2 === 0 ? 0xa35c2a : 0x7a4a2a;
  const belly = isFrost ? 0xffffff : 0xe3cba6;
  leftLeg.position.set(-0.08, 0.12, -0.04);
  addBox(leftLeg, 0.08, 0.14, 0.12, 0, -0.05, 0, fur);
  rightLeg.position.set(0.08, 0.12, -0.04);
  addBox(rightLeg, 0.08, 0.14, 0.12, 0, -0.05, 0, fur);
  body.add(leftLeg, rightLeg);
  addBox(body, 0.22, 0.22, 0.34, 0, 0.2, 0, fur);
  addBox(body, 0.16, 0.14, 0.24, 0, 0.15, 0.04, belly);
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.3, 0.17);
  addBox(headPivot, 0.18, 0.17, 0.18, 0, 0.04, 0.04, fur);
  addBox(headPivot, 0.05, 0.08, 0.05, -0.06, 0.15, 0.02, fur);
  addBox(headPivot, 0.05, 0.08, 0.05, 0.06, 0.15, 0.02, fur);
  body.add(headPivot);
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.24, -0.17);
  addBox(tailPivot, 0.18, 0.32, 0.16, 0, 0.16, -0.08, fur);
  addBox(tailPivot, 0.2, 0.26, 0.2, 0, 0.42, -0.02, fur);
  body.add(tailPivot);
  return { body, legs: [leftLeg, rightLeg], tailPivot, headPivot };
}

/**
 * Populates and animates dynamic background life around the 3D Dark Market Bazaar:
 * milling NPC patrons, wagging dogs, grazing & trotting horses, horse-drawn rolling trade carts
 * with spinning wheels, scurrying chickens/squirrels, and rustic market hitching posts & props.
 */
export class ShopMarketCrowd {
  public readonly group = new THREE.Group();
  private readonly actors: MarketActor[] = [];
  private elapsed = 0;

  constructor(ctx: ShopTownThemeConfig) {
    const isFrost = ctx.theme === 'ice' || ctx.theme === 'mountain';
    this.buildMarketBackdropProps(ctx);

    const plan = getShopMarketCrowdPlan(ctx.theme);
    let idx = 0;

    for (const entry of plan) {
      for (let i = 0; i < entry.count; i++) {
        // Concentrate initial angles along the scenic back/side arc visible behind the 6 booths!
        const baseArc = -Math.PI * 0.75; // (-x, -z) upper-center behind booths
        const spread = ((i + 0.5) / Math.max(1, entry.count) - 0.5) * Math.PI * 1.45;
        const angle = baseArc + spread + (idx % 3 - 1) * 0.14;
        const radius = entry.laneRadius + (i % 2) * 0.9;

        const root = new THREE.Group();
        let body: THREE.Group;
        let legs: THREE.Object3D[] = [];
        let wheels: THREE.Object3D[] = [];
        let tailPivot: THREE.Group | undefined;
        let headPivot: THREE.Group | undefined;
        let hitched = false;

        if (entry.kind === 'cart') {
          const built = buildHorseDrawnCart(i, ctx, isFrost);
          body = built.body;
          legs = built.legs;
          wheels = built.wheels;
          tailPivot = built.tailPivot;
          headPivot = built.headPivot;
        } else if (entry.kind === 'horse') {
          const built = buildMarketHorse(i, isFrost, ctx.awningPrimary);
          body = built.group;
          legs = built.legs;
          tailPivot = built.tailPivot;
          headPivot = built.headPivot;
          // First horse stands calmly hitched beside the hay trough & hitching post; second trots along the lane!
          if (i === 0) {
            hitched = true;
          }
        } else if (entry.kind === 'dog') {
          const built = buildMarketDog(i, isFrost);
          body = built.body;
          legs = built.legs;
          tailPivot = built.tailPivot;
          headPivot = built.headPivot;
        } else if (entry.kind === 'patron') {
          const built = buildMarketPatron(i, ctx);
          body = built.body;
          legs = built.legs;
          headPivot = built.headPivot;
        } else {
          const built = buildMarketCritter(entry.kind, i, isFrost);
          body = built.body;
          legs = built.legs;
          tailPivot = built.tailPivot;
          headPivot = built.headPivot;
        }

        root.add(body);
        const startAngle = hitched ? -Math.PI * 0.42 : angle;
        const startR = hitched ? 11.8 : radius;
        root.position.set(Math.cos(startAngle) * startR, 0, Math.sin(startAngle) * startR);
        if (hitched) {
          body.rotation.y = Math.PI * 0.82;
        }
        this.group.add(root);

        this.actors.push({
          kind: entry.kind,
          root,
          body,
          legs,
          wheels,
          tailPivot,
          headPivot,
          angle: startAngle,
          baseRadius: startR,
          angularDir: (idx + i) % 2 === 0 ? 1 : -1,
          speed: entry.speed * (0.9 + (i % 3) * 0.08),
          phase: idx * 1.15 + i * 0.7,
          moving: !hitched,
          pauseTimer: 2.2 + ((idx * 5) % 4) * 0.9,
          hitched,
        });
        idx++;
      }
    }
  }

  private buildMarketBackdropProps(ctx: ShopTownThemeConfig): void {
    // 1. Cobblestone market road ring behind the booths where carts, horses & shoppers travel
    const road = new THREE.Mesh(
      new THREE.RingGeometry(10.0, 16.2, 48),
      new THREE.MeshBasicMaterial({
        color: ctx.counterColor,
        transparent: true,
        opacity: 0.18,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.025, 0);
    this.group.add(road);

    // 2. Wooden Hitching Post + Hay Trough right beside the hitched market horse
    const hitchAngle = -Math.PI * 0.39;
    const hx = Math.cos(hitchAngle) * 11.4;
    const hz = Math.sin(hitchAngle) * 11.4;
    const hitch = new THREE.Group();
    hitch.position.set(hx, 0, hz);
    hitch.lookAt(0, 0, 0);
    addBox(hitch, 0.18, 1.35, 0.18, -0.9, 0.68, 0, PALETTE.woodDark);
    addBox(hitch, 0.18, 1.35, 0.18, 0.9, 0.68, 0, PALETTE.woodDark);
    addBox(hitch, 2.2, 0.14, 0.14, 0, 1.15, 0, PALETTE.woodMuted);
    // Hay & water trough
    addBox(hitch, 1.35, 0.45, 0.62, 0, 0.24, 0.45, PALETTE.woodDark);
    addBox(hitch, 1.18, 0.24, 0.46, 0, 0.42, 0.45, 0x9c7e3e);
    this.group.add(hitch);

    // 3. Parked Unloading Supply Wagon & Lantern Posts framing the bazaar road
    const wagonAngle = -Math.PI * 1.08;
    const wx = Math.cos(wagonAngle) * 12.6;
    const wz = Math.sin(wagonAngle) * 12.6;
    const wagon = new THREE.Group();
    wagon.position.set(wx, 0, wz);
    wagon.rotation.y = 0.72;
    addBox(wagon, 1.5, 0.48, 2.2, 0, 0.75, 0, PALETTE.woodDark);
    addBox(wagon, 0.62, 0.6, 0.62, -0.32, 1.24, -0.35, 0x8f743e);
    addBox(wagon, 0.56, 0.68, 0.56, 0.34, 1.28, 0.32, PALETTE.woodMuted);
    addBox(wagon, 0.66, 0.52, 0.66, -0.1, 1.2, 0.45, ctx.awningPrimary);
    for (const [lx, lz] of [
      [-0.82, -0.68],
      [0.82, -0.68],
      [-0.82, 0.68],
      [0.82, 0.68],
    ]) {
      addBox(wagon, 0.14, 0.78, 0.78, lx, 0.4, lz, 0x2b1e14);
    }
    this.group.add(wagon);

    // 4. Warm flickering market streetlamp posts along the back avenue
    for (const a of [-Math.PI * 0.92, -Math.PI * 0.62, -Math.PI * 0.28]) {
      const post = new THREE.Group();
      post.position.set(Math.cos(a) * 12.4, 0, Math.sin(a) * 12.4);
      addBox(post, 0.22, 3.2, 0.22, 0, 1.6, 0, ctx.postColor);
      addBox(post, 0.72, 0.14, 0.14, 0.28, 3.05, 0, PALETTE.ironDark);
      addBox(post, 0.3, 0.38, 0.3, 0.55, 2.8, 0, ctx.lanternHex, ctx.lanternHex, 2.2);
      const light = new THREE.PointLight(ctx.lanternHex, 10, 12, 1.6);
      light.position.set(0.55, 2.8, 0);
      post.add(light);
      this.group.add(post);
    }
  }

  public update(dt: number): void {
    this.elapsed += dt;

    for (let i = 0; i < this.actors.length; i++) {
      const a = this.actors[i];

      if (a.hitched) {
        // Hitched horse calmly swishes its tail and lowers/raises its head to munch hay
        if (a.tailPivot) {
          a.tailPivot.rotation.z = Math.sin(this.elapsed * 3.8 + a.phase) * 0.42;
        }
        if (a.headPivot) {
          a.headPivot.rotation.x = 0.24 + Math.sin(this.elapsed * 1.9 + a.phase) * 0.22;
        }
        continue;
      }

      // Carts roll steadily along the thoroughfare; patrons/dogs/critters naturally pause & resume
      if (a.kind !== 'cart') {
        a.pauseTimer -= dt;
        if (a.pauseTimer <= 0) {
          a.moving = !a.moving;
          if (a.moving) {
            if (Math.random() < 0.3) a.angularDir *= -1;
            a.pauseTimer = 2.4 + Math.random() * 2.8;
          } else {
            a.pauseTimer = 1.4 + Math.random() * 2.0;
          }
        }
      }

      if (a.moving) {
        const angVel = (a.speed / Math.max(9, a.baseRadius)) * a.angularDir;
        a.angle += angVel * dt;
        const r =
          a.kind === 'cart'
            ? a.baseRadius
            : a.baseRadius + Math.sin(this.elapsed * 0.65 + a.phase) * 0.55;
        const x = Math.cos(a.angle) * r;
        const z = Math.sin(a.angle) * r;
        const hopY =
          a.kind === 'squirrel'
            ? Math.abs(Math.sin(this.elapsed * 14 + a.phase)) * 0.22
            : a.kind === 'chicken'
              ? Math.abs(Math.sin(this.elapsed * 10 + a.phase)) * 0.07
              : 0;
        a.root.position.set(x, hopY, z);

        const tx = -Math.sin(a.angle) * a.angularDir;
        const tz = Math.cos(a.angle) * a.angularDir;
        a.body.rotation.y = Math.atan2(tx, tz);

        const freq =
          a.kind === 'dog'
            ? 12.5
            : a.kind === 'squirrel'
              ? 15
              : a.kind === 'horse' || a.kind === 'cart'
                ? 8.5
                : 7.5;
        for (let l = 0; l < a.legs.length; l++) {
          const sign = l % 2 === 0 ? 1 : -1;
          a.legs[l].rotation.x = Math.sin(this.elapsed * freq + a.phase) * 0.5 * sign;
        }
        for (let w = 0; w < a.wheels.length; w++) {
          a.wheels[w].rotation.x += dt * a.speed * 2.1;
        }
        if (a.headPivot) {
          a.headPivot.rotation.x = Math.sin(this.elapsed * 4.5 + a.phase) * 0.08;
        }
      } else {
        for (let l = 0; l < a.legs.length; l++) {
          a.legs[l].rotation.x *= 0.85;
        }
        if (a.headPivot) {
          if (a.kind === 'patron') {
            a.headPivot.rotation.y = Math.sin(this.elapsed * 2.2 + a.phase) * 0.45;
          } else if (a.kind === 'dog' || a.kind === 'horse') {
            a.headPivot.rotation.x = 0.28 + Math.sin(this.elapsed * 6.5 + a.phase) * 0.14;
          } else if (a.kind === 'chicken') {
            a.headPivot.rotation.x = Math.max(0, Math.sin(this.elapsed * 8.5 + a.phase)) * 0.62;
          }
        }
      }

      if (a.tailPivot) {
        if (a.kind === 'dog') {
          a.tailPivot.rotation.z = Math.sin(this.elapsed * (a.moving ? 14 : 18) + a.phase) * 0.55;
        } else if (a.kind === 'horse' || a.kind === 'cart') {
          a.tailPivot.rotation.z = Math.sin(this.elapsed * 4.5 + a.phase) * 0.35;
        } else if (a.kind === 'squirrel') {
          a.tailPivot.rotation.x = -0.18 + Math.sin(this.elapsed * 8.5 + a.phase) * 0.2;
        }
      }
    }
  }
}
