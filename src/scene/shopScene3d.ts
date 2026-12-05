import * as THREE from 'three';
import { buildUnitRig, PALETTE } from '../art/voxelBuilder';
import type { ShopItem } from '../campaign/mapGen';
import type { CampaignState, UnitVisualRig } from '../types';
import {
  getShopBoothArchetype,
  getShopBoothSlotsForCount,
  SHOP_DONKEY_CART_SLOT,
  SHOP_PLAZA_CENTER,
  type ShopBoothPropKind,
  type ShopTownThemeConfig,
} from './shopSceneLayout';
import { ShopMarketCrowd } from './shopMarketCrowd';
import { disposeObject3DResources, markSharedThreeResource } from './webglLifecycle';

const sharedBoxGeo = markSharedThreeResource(new THREE.BoxGeometry(1, 1, 1));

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
    roughness: 0.82,
    metalness: 0.16,
    flatShading: true,
    emissive,
    emissiveIntensity,
  });
  const m = new THREE.Mesh(sharedBoxGeo, mat);
  m.scale.set(w, h, d);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

interface BuiltBooth {
  index: number;
  x: number;
  z: number;
  accentHex: number;
  group: THREE.Group;
  vendorRig: UnitVisualRig;
  floatingDisplay: THREE.Object3D;
  floatingBaseY: number;
  lanternLight: THREE.PointLight;
  selectRing: THREE.Mesh;
}

interface BuiltDonkeyCart {
  index: number;
  x: number;
  z: number;
  accentHex: number;
  group: THREE.Group;
  donkeyBody: THREE.Group;
  donkeyHead: THREE.Group;
  leftEar: THREE.Group;
  rightEar: THREE.Group;
  tailPivot: THREE.Group;
  donkeyLegs: THREE.Object3D[];
  wheels: THREE.Group[];
  lantern: THREE.Group;
  lanternLight: THREE.PointLight;
  selectRing: THREE.Mesh;
  floatingDice: THREE.Object3D;
}

/**
 * Full 3D Town-Themed Dark Market Scene built directly inside the live ArenaScene,
 * reusing existing town environment props, voxel character rigs, and themed materials.
 */
export class ShopScene3D {
  public readonly root = new THREE.Group();
  private readonly booths: BuiltBooth[] = [];
  private readonly donkeyCart: BuiltDonkeyCart;
  private readonly crowd: ShopMarketCrowd;
  private readonly playerRig: UnitVisualRig;
  private playerX: number = SHOP_PLAZA_CENTER.x;
  private playerZ: number = SHOP_PLAZA_CENTER.z;
  private playerFacing = Math.PI * 1.25;
  private selectedIndex = 0;
  private elapsed = 0;
  private cartCelebrationTimer = 0;
  private readonly campFlames: THREE.Object3D[] = [];

  constructor(
    private readonly scene: THREE.Scene,
    public readonly townContext: ShopTownThemeConfig,
    state: CampaignState,
    items: ShopItem[],
    initialIndex = 0
  ) {
    this.buildPlazaFloor(townContext);
    this.crowd = new ShopMarketCrowd(townContext);
    this.root.add(this.crowd.group);

    const slots = getShopBoothSlotsForCount(items.length);
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      const item = items[i];
      const built = this.buildBooth(i, slot.x, slot.z, item, townContext, state);
      this.booths.push(built);
      this.root.add(built.group);
    }

    // Build the wandering Donkey Supply Cart (rerolls & restocks all 5 shops for 100g)
    this.donkeyCart = this.buildDonkeyCart(this.booths.length, townContext);
    this.root.add(this.donkeyCart.group);

    // Place the player's own Necromancer in the plaza (or right beside initialIndex on refresh)
    this.playerRig = buildUnitRig('necromancer', 1.22, 'player');
    this.setSelectedIndex(initialIndex);
    const active = this.getStationPos(this.selectedIndex);
    if (active && initialIndex > 0) {
      const dxC = SHOP_PLAZA_CENTER.x - active.x;
      const dzC = SHOP_PLAZA_CENTER.z - active.z;
      const len = Math.max(0.01, Math.hypot(dxC, dzC));
      const standDist = this.selectedIndex === this.donkeyCart.index ? 3.25 : 3.1;
      this.playerX = active.x + (dxC / len) * standDist;
      this.playerZ = active.z + (dzC / len) * standDist;
      this.playerFacing = Math.atan2(active.x - this.playerX, active.z - this.playerZ);
    }
    this.playerRig.root.position.set(this.playerX, 0, this.playerZ);
    this.playerRig.body.rotation.y = this.playerFacing;
    this.root.add(this.playerRig.root);

    this.scene.add(this.root);
  }

  private buildPlazaFloor(ctx: ShopTownThemeConfig): void {
    // Market plaza cobbled carpet & thematic perimeter trim
    const outerRing = new THREE.Mesh(
      new THREE.RingGeometry(8.8, 9.6, 48),
      new THREE.MeshBasicMaterial({
        color: ctx.plazaRingHex,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    outerRing.rotation.x = -Math.PI / 2;
    outerRing.position.set(-0.6, 0.04, -0.6);
    this.root.add(outerRing);

    const innerCarpet = new THREE.Mesh(
      new THREE.CircleGeometry(3.4, 24),
      new THREE.MeshBasicMaterial({
        color: ctx.awningPrimary,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    innerCarpet.rotation.x = -Math.PI / 2;
    innerCarpet.position.set(SHOP_PLAZA_CENTER.x, 0.035, SHOP_PLAZA_CENTER.z);
    this.root.add(innerCarpet);

    // Central town-themed market brazier / signpost beacon behind the plaza
    const hubX = -0.35;
    const hubZ = -0.35;
    const hub = new THREE.Group();
    hub.position.set(hubX, 0, hubZ);
    addBox(hub, 1.35, 0.4, 1.35, 0, 0.2, 0, ctx.postColor);
    addBox(hub, 0.9, 0.55, 0.9, 0, 0.65, 0, ctx.counterColor);

    const flame = new THREE.Group();
    flame.position.set(0, 1.15, 0);
    addBox(flame, 0.42, 0.68, 0.42, 0, 0.24, 0, ctx.lanternHex, ctx.lanternHex, 2.2);
    addBox(flame, 0.22, 0.42, 0.22, 0, 0.48, 0, 0xfff3c4, 0xffe07a, 2.5);
    hub.add(flame);
    this.campFlames.push(flame);

    const hubLight = new THREE.PointLight(ctx.lanternHex, 22, 18, 1.5);
    hubLight.position.set(0, 2.5, 0);
    hub.add(hubLight);
    this.root.add(hub);
  }

  private buildBooth(
    index: number,
    x: number,
    z: number,
    item: ShopItem,
    ctx: ShopTownThemeConfig,
    state: CampaignState
  ): BuiltBooth {
    const arch = getShopBoothArchetype(item.id);
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.lookAt(SHOP_PLAZA_CENTER.x, 0, SHOP_PLAZA_CENTER.z);

    // 1. Booth Platform & Market Counter (reusing town material palette!)
    addBox(group, 3.5, 0.22, 2.5, 0, 0.11, -0.1, ctx.postColor);
    addBox(group, 3.0, 0.95, 0.9, 0, 0.68, 0.55, ctx.counterColor);
    // Decorative counter trim / cloth runner
    addBox(group, 3.12, 0.16, 0.98, 0, 1.18, 0.55, ctx.awningPrimary);
    addBox(group, 1.35, 0.55, 0.08, 0, 0.72, 1.03, arch.accentHex, arch.accentHex, 0.45);

    // 2. Four Corner Timber/Stone Support Posts
    const postPositions: Array<[number, number]> = [
      [-1.48, -1.05],
      [1.48, -1.05],
      [-1.48, 0.9],
      [1.48, 0.9],
    ];
    for (const [px, pz] of postPositions) {
      addBox(group, 0.22, 2.85, 0.22, px, 1.52, pz, ctx.postColor);
    }

    // 3. Striped Sloped Town-Themed Canopy Awning
    const stripeCount = 5;
    for (let s = 0; s < stripeCount; s++) {
      const sx = -1.32 + s * 0.66;
      const col = s % 2 === 0 ? ctx.awningPrimary : ctx.awningTrim;
      const roof = addBox(group, 0.64, 0.18, 2.45, sx, 2.98, -0.05, col);
      roof.rotation.x = 0.12;
    }
    // Front valance banner with glowing emblem bar
    addBox(group, 3.4, 0.28, 0.14, 0, 2.75, 1.05, ctx.awningPrimary);
    addBox(group, 1.4, 0.12, 0.18, 0, 2.76, 1.12, arch.accentHex, arch.accentHex, 1.6);

    // 4. Town-Specific Architectural Accents (reusing existing town assets!)
    this.addTownThemeBoothAccents(group, ctx);

    // 5. Hanging Glowing Booth Lantern
    addBox(group, 0.12, 0.35, 0.12, 1.32, 2.52, 0.96, 0x222026);
    addBox(group, 0.28, 0.36, 0.28, 1.32, 2.24, 0.96, ctx.lanternHex, ctx.lanternHex, 2.2);
    const lanternLight = new THREE.PointLight(arch.accentHex, 12, 10, 1.6);
    lanternLight.position.set(0, 2.4, 1.2);
    group.add(lanternLight);

    // 6. Live Voxel Vendor Miniature behind the counter (using existing buildUnitRig!)
    const vendorKind =
      arch.propKind === 'foundry' && state.dragons.length > 0
        ? state.dragons[0].element === 'ice'
          ? 'ally_dragon_ice'
          : state.dragons[0].element === 'lightning'
            ? 'ally_dragon_lightning'
            : 'ally_dragon_fire'
        : arch.vendorKind;
    const vendorScale =
      vendorKind.startsWith('ally_dragon') ? 0.56 : vendorKind === 'golem_clay' ? 0.68 : 0.92;
    const vendorRig = buildUnitRig(vendorKind, vendorScale, 'player');
    vendorRig.root.position.set(-0.28, 0.22, -0.45);
    group.add(vendorRig.root);

    // 7. Specialized Floating Display Relic / Wares on the Counter (hidden once Sold Out!)
    const isSoldOut = Boolean(item.disabledReason?.startsWith('Sold Out'));
    const { display, baseY } = this.buildBoothDisplayProps(group, arch.propKind, arch.accentHex);
    if (isSoldOut) {
      display.visible = false;
      lanternLight.intensity = 4;
    }

    // 8. Ground Selection Ring in front of the booth
    const selectRing = new THREE.Mesh(
      new THREE.RingGeometry(1.75, 2.15, 28),
      new THREE.MeshBasicMaterial({
        color: arch.accentHex,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    selectRing.rotation.x = -Math.PI / 2;
    selectRing.position.set(0, 0.06, 0.2);
    group.add(selectRing);

    return {
      index,
      x,
      z,
      accentHex: arch.accentHex,
      group,
      vendorRig,
      floatingDisplay: display,
      floatingBaseY: baseY,
      lanternLight,
      selectRing,
    };
  }

  /**
   * Reuses the iconic 3D voxel motifs from each town's ArenaScene theme right onto every shop booth!
   */
  private addTownThemeBoothAccents(group: THREE.Group, ctx: ShopTownThemeConfig): void {
    switch (ctx.theme) {
      case 'neutral':
        // Rustic village hay bale & wooden barrel beside stall
        addBox(group, 0.72, 0.52, 0.58, -1.95, 0.26, 0.35, 0x8f743e);
        addBox(group, 0.56, 0.65, 0.56, 1.92, 0.33, 0.25, PALETTE.woodMuted);
        addBox(group, 0.6, 0.1, 0.6, 1.92, 0.52, 0.25, 0x2e2a28);
        break;
      case 'forest':
        // Mossy woodland boulders & mini pine sapling flanking the canopy stall
        addBox(group, 0.78, 0.48, 0.7, -1.98, 0.24, 0.25, 0x3b403c);
        addBox(group, 0.72, 0.14, 0.64, -1.98, 0.5, 0.25, 0x2f5232);
        addBox(group, 0.26, 0.9, 0.26, 1.98, 0.45, -0.35, PALETTE.woodDark);
        addBox(group, 1.1, 0.7, 1.1, 1.98, 1.15, -0.35, 0x294c2c);
        addBox(group, 0.72, 0.62, 0.72, 1.98, 1.72, -0.35, 0x315932);
        break;
      case 'temple':
        // Temple carved runic obelisks & stacked leather spellbooks
        addBox(group, 0.36, 1.55, 0.36, -1.92, 0.78, 0.1, 0x3b314d);
        addBox(group, 0.4, 0.18, 0.4, -1.92, 1.62, 0.1, 0xc77dff, 0xc77dff, 1.8);
        addBox(group, 0.36, 1.55, 0.36, 1.92, 0.78, 0.1, 0x3b314d);
        addBox(group, 0.4, 0.18, 0.4, 1.92, 1.62, 0.1, 0x7ce8ff, 0x7ce8ff, 1.8);
        break;
      case 'mountain':
        // Snow-dusted granite boulders & glowing alpine ore crystal
        addBox(group, 0.85, 0.68, 0.75, -1.98, 0.34, 0.15, 0x4b5463);
        addBox(group, 0.76, 0.18, 0.68, -1.98, 0.74, 0.15, 0xdbe9f6);
        addBox(group, 0.42, 0.36, 0.36, 1.92, 0.45, 0.35, 0x8cc8f5, 0x62aee8, 1.4);
        break;
      case 'fire':
        // Volcanic obsidian coal braziers with roaring ember cores
        for (const sx of [-1.92, 1.92]) {
          addBox(group, 0.62, 0.65, 0.62, sx, 0.33, 0.45, 0x24171a);
          const f = addBox(group, 0.36, 0.58, 0.36, sx, 0.85, 0.45, 0xff5a18, 0xff6b24, 2.2);
          this.campFlames.push(f);
        }
        break;
      case 'ice': {
        // Jagged glacier crystal cones flanking each stall
        const coneGeo = new THREE.ConeGeometry(0.42, 1.75, 5);
        const iceMat = new THREE.MeshStandardMaterial({
          color: 0x78d8f5,
          emissive: 0x1e5c7a,
          emissiveIntensity: 0.75,
          roughness: 0.2,
          flatShading: true,
          transparent: true,
          opacity: 0.86,
        });
        for (const sx of [-1.92, 1.92]) {
          const shard = new THREE.Mesh(coneGeo, iceMat);
          shard.position.set(sx, 0.85, 0.25);
          shard.rotation.z = sx < 0 ? 0.14 : -0.14;
          group.add(shard);
        }
        break;
      }
      case 'lightning':
        // Storm conductor Tesla coils crackling beside the stall
        for (const sx of [-1.92, 1.92]) {
          addBox(group, 0.32, 1.65, 0.32, sx, 0.82, 0.3, 0x2c304f);
          addBox(group, 0.48, 0.14, 0.48, sx, 1.32, 0.3, 0x8af0ff, 0x8af0ff, 1.9);
          addBox(group, 0.42, 0.38, 0.42, sx, 1.76, 0.3, 0xb78cff, 0xb78cff, 2.2);
        }
        break;
      case 'omni':
        // Gilded obsidian pillars with celestial gold crowns
        for (const sx of [-1.92, 1.92]) {
          addBox(group, 0.44, 1.8, 0.44, sx, 0.9, 0.2, 0x261d30);
          addBox(group, 0.56, 0.24, 0.56, sx, 1.88, 0.2, 0xffe07a, 0xffd166, 2.0);
        }
        break;
    }
  }

  private buildBoothDisplayProps(
    group: THREE.Group,
    propKind: ShopBoothPropKind,
    accentHex: number
  ): { display: THREE.Object3D; baseY: number } {
    const display = new THREE.Group();
    const baseY = 1.68;
    display.position.set(0.55, baseY, 0.55);

    if (propKind === 'ossuary') {
      // Stacked glowing bone skulls on the counter + hovering emerald soul skull
      addBox(group, 0.34, 0.32, 0.32, -0.82, 1.42, 0.58, PALETTE.bone);
      addBox(group, 0.3, 0.28, 0.28, -0.45, 1.4, 0.62, PALETTE.boneDark);
      addBox(display, 0.44, 0.42, 0.42, 0, 0, 0, PALETTE.bone);
      addBox(display, 0.1, 0.08, 0.08, -0.1, 0.04, 0.22, accentHex, accentHex, 2.5);
      addBox(display, 0.1, 0.08, 0.08, 0.1, 0.04, 0.22, accentHex, accentHex, 2.5);
    } else if (propKind === 'grimoire') {
      // Stacked leather books + hovering open glowing spellbook (Temple motif!)
      addBox(group, 0.38, 0.14, 0.28, -0.85, 1.33, 0.52, 0x7c1f29);
      addBox(group, 0.34, 0.12, 0.25, -0.83, 1.46, 0.52, 0x2b3f73);
      addBox(display, 0.36, 0.06, 0.5, -0.17, 0, 0, 0x521d36);
      addBox(display, 0.36, 0.06, 0.5, 0.17, 0, 0, 0x521d36);
      addBox(display, 0.31, 0.07, 0.44, -0.15, 0.04, 0, 0xf2e6cc, accentHex, 0.8);
      addBox(display, 0.31, 0.07, 0.44, 0.15, 0.04, 0, 0xf2e6cc, accentHex, 0.8);
      display.rotation.x = 0.25;
    } else if (propKind === 'foundry') {
      // Iron anvil + hovering molten runestone core
      addBox(group, 0.68, 0.38, 0.36, -0.78, 1.44, 0.55, 0x3b3f47);
      addBox(group, 0.88, 0.14, 0.42, -0.78, 1.66, 0.55, 0x555c69);
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.32, 0),
        new THREE.MeshBasicMaterial({ color: accentHex })
      );
      display.add(gem);
    } else if (propKind === 'apothecary') {
      // Glowing crimson & emerald phylactery potion flasks
      addBox(group, 0.24, 0.44, 0.24, -0.88, 1.46, 0.55, 0xc92a2a, 0xff4d4d, 1.4);
      addBox(group, 0.22, 0.36, 0.22, -0.52, 1.42, 0.62, 0x38b87c, 0x62e688, 1.5);
      addBox(display, 0.34, 0.48, 0.34, 0, 0, 0, accentHex, accentHex, 1.8);
      addBox(display, 0.18, 0.16, 0.18, 0, 0.32, 0, 0xd4a644);
    } else if (propKind === 'armory') {
      // Orbiting miniature Bone Aegis shards above counter
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        addBox(
          display,
          0.12,
          0.42,
          0.1,
          Math.cos(a) * 0.34,
          0,
          Math.sin(a) * 0.34,
          PALETTE.bone,
          accentHex,
          1.2
        );
      }
    } else {
      // Overflowing stolen-gold chest + glowing tax ledger
      addBox(group, 0.72, 0.42, 0.48, -0.78, 1.46, 0.55, 0x5c3a1e);
      addBox(group, 0.6, 0.14, 0.38, -0.78, 1.7, 0.55, 0xffd166, 0xffb830, 1.6);
      addBox(display, 0.44, 0.32, 0.34, 0, 0, 0, 0xffd166, 0xffb830, 1.9);
    }

    group.add(display);
    return { display, baseY };
  }

  /**
   * Builds the procedural 3D wandering Donkey Supply Cart (donkey with long animated ears,
   * wooden flatbed cart with spoked wheels, overflowing contraband cargo, hooded driver,
   * hanging lantern & golden floating reroll die) for restocking & rerolling all 5 shops!
   */
  private buildDonkeyCart(index: number, ctx: ShopTownThemeConfig): BuiltDonkeyCart {
    const { x, z, accentHex } = SHOP_DONKEY_CART_SLOT;
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.lookAt(SHOP_PLAZA_CENTER.x, 0, SHOP_PLAZA_CENTER.z);
    // Slight 3/4 turn so both the donkey in front and loaded cargo cart behind shine clearly
    group.rotation.y -= 0.34;

    // 1. Hitched Voxel Donkey (local z = +1.35, facing +z)
    const donkeyBody = new THREE.Group();
    donkeyBody.position.set(0, 0, 1.32);
    // Torso, cream belly, dark dorsal stripe & leather collar harness
    addBox(donkeyBody, 0.7, 0.58, 1.18, 0, 0.86, 0, 0x7d7670);
    addBox(donkeyBody, 0.56, 0.16, 1.0, 0, 0.56, 0, 0xb5aa9e);
    addBox(donkeyBody, 0.14, 0.08, 1.14, 0, 1.16, -0.02, 0x453f3b);
    addBox(donkeyBody, 0.76, 0.5, 0.18, 0, 0.88, 0.44, 0x593a22);
    addBox(donkeyBody, 0.18, 0.18, 0.22, 0, 0.88, 0.46, 0xd4a644, 0xd4a644, 0.5);

    // 4 Donkey Legs with dark hooves
    const donkeyLegs: THREE.Object3D[] = [];
    const legOffsets: Array<[number, number]> = [
      [-0.24, 0.38],
      [0.24, 0.38],
      [-0.24, -0.38],
      [0.24, -0.38],
    ];
    for (const [lx, lz] of legOffsets) {
      const legPivot = new THREE.Group();
      legPivot.position.set(lx, 0.6, lz);
      addBox(legPivot, 0.17, 0.46, 0.17, 0, -0.23, 0, 0x6f6862);
      addBox(legPivot, 0.19, 0.14, 0.19, 0, -0.52, 0, 0x2b2624);
      donkeyBody.add(legPivot);
      donkeyLegs.push(legPivot);
    }

    // Neck, Head, Cream Muzzle & Iconic Long Animated Ears!
    const donkeyHead = new THREE.Group();
    donkeyHead.position.set(0, 1.06, 0.52);
    // Neck & tufted dark mane
    const neck = addBox(donkeyHead, 0.38, 0.52, 0.36, 0, 0.16, 0.14, 0x7a736d);
    neck.rotation.x = 0.36;
    addBox(donkeyHead, 0.12, 0.48, 0.14, 0, 0.24, 0.02, 0x3b3531);
    // Cranium & muzzle
    addBox(donkeyHead, 0.44, 0.38, 0.5, 0, 0.44, 0.34, 0x7d7670);
    addBox(donkeyHead, 0.36, 0.28, 0.36, 0, 0.36, 0.64, 0xc9bfb2);
    // Nostrils & bright expressive eyes
    addBox(donkeyHead, 0.07, 0.06, 0.06, -0.09, 0.39, 0.82, 0x2a2422);
    addBox(donkeyHead, 0.07, 0.06, 0.06, 0.09, 0.39, 0.82, 0x2a2422);
    addBox(donkeyHead, 0.07, 0.08, 0.07, -0.22, 0.48, 0.44, 0x1e1a18);
    addBox(donkeyHead, 0.07, 0.08, 0.07, 0.22, 0.48, 0.44, 0x1e1a18);
    // Leather bridle straps
    addBox(donkeyHead, 0.46, 0.07, 0.08, 0, 0.38, 0.5, 0x593a22);

    const buildEar = (side: -1 | 1): THREE.Group => {
      const earPivot = new THREE.Group();
      earPivot.position.set(side * 0.15, 0.62, 0.24);
      earPivot.rotation.z = side * -0.22;
      earPivot.rotation.x = -0.15;
      addBox(earPivot, 0.11, 0.56, 0.12, 0, 0.26, 0, 0x6f6862);
      addBox(earPivot, 0.06, 0.42, 0.06, 0, 0.25, 0.05, 0xa88479);
      return earPivot;
    };
    const leftEar = buildEar(-1);
    const rightEar = buildEar(1);
    donkeyHead.add(leftEar, rightEar);
    donkeyBody.add(donkeyHead);

    // Swishing tufted tail
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.94, -0.58);
    addBox(tailPivot, 0.09, 0.42, 0.09, 0, -0.2, -0.04, 0x6f6862);
    addBox(tailPivot, 0.14, 0.18, 0.14, 0, -0.44, -0.06, 0x35302c);
    donkeyBody.add(tailPivot);

    group.add(donkeyBody);

    // 2. Twin Wooden Hitch Shafts connecting Donkey to Cart
    for (const sx of [-0.52, 0.52]) {
      addBox(group, 0.1, 0.1, 1.75, sx, 0.8, 0.72, 0x5c3e24);
    }

    // 3. Wooden Supply Cart Body (local z = -0.78)
    const cartZ = -0.78;
    // Flatbed & iron underside axle
    addBox(group, 1.88, 0.16, 2.2, 0, 0.66, cartZ, 0x6e4b2c);
    addBox(group, 2.28, 0.14, 0.16, 0, 0.56, cartZ, 0x2e2a28);
    // Slatted wooden side walls & tailgate
    for (const sx of [-0.9, 0.9]) {
      addBox(group, 0.12, 0.62, 2.18, sx, 1.04, cartZ, 0x5b3d24);
      addBox(group, 0.14, 0.1, 2.22, sx, 1.38, cartZ, ctx.awningTrim);
    }
    addBox(group, 1.88, 0.62, 0.12, 0, 1.04, cartZ - 1.06, 0x5b3d24);
    addBox(group, 1.88, 0.42, 0.12, 0, 0.94, cartZ + 1.04, 0x5b3d24);
    // Driver bench & hooded caravan peddler holding reins
    addBox(group, 1.65, 0.14, 0.42, 0, 1.14, cartZ + 0.8, 0x7c5532);
    addBox(group, 0.54, 0.56, 0.44, -0.25, 1.48, cartZ + 0.78, ctx.awningPrimary);
    addBox(group, 0.4, 0.38, 0.4, -0.25, 1.94, cartZ + 0.78, 0x3b2a22);
    addBox(group, 0.58, 0.1, 0.58, -0.25, 2.12, cartZ + 0.78, 0x593e24);

    // 4. Two Large Spoked Wooden Wheels
    const wheels: THREE.Group[] = [];
    for (const wx of [-1.08, 1.08]) {
      const wheel = new THREE.Group();
      wheel.position.set(wx, 0.58, cartZ);
      addBox(wheel, 0.18, 0.24, 0.24, 0, 0, 0, 0x2e2a28);
      // 4 spokes (vertical, horizontal & 2 diagonals)
      for (let sp = 0; sp < 4; sp++) {
        const spoke = addBox(wheel, 0.1, 1.08, 0.1, 0, 0, 0, 0x6f4c2b);
        spoke.rotation.x = (sp * Math.PI) / 4;
      }
      // Octagonal iron-rimmed tire segments
      for (let seg = 0; seg < 8; seg++) {
        const ang = (seg / 8) * Math.PI * 2;
        const rim = addBox(
          wheel,
          0.14,
          0.14,
          0.44,
          0,
          Math.sin(ang) * 0.54,
          Math.cos(ang) * 0.54,
          0x3c2c1e
        );
        rim.rotation.x = -ang;
      }
      group.add(wheel);
      wheels.push(wheel);
    }

    // 5. Overflowing Dark-Market Contraband Cargo inside the cart!
    // Banded barrel
    addBox(group, 0.62, 0.72, 0.62, -0.42, 1.12, cartZ - 0.48, PALETTE.woodMuted);
    addBox(group, 0.66, 0.09, 0.66, -0.42, 1.28, cartZ - 0.48, 0x2b2726);
    // Gold-bound treasure chest
    addBox(group, 0.72, 0.48, 0.54, 0.36, 1.0, cartZ - 0.52, 0x4f3018);
    addBox(group, 0.66, 0.12, 0.46, 0.36, 1.28, cartZ - 0.52, 0xffd166, 0xffb830, 1.6);
    // Tied burlap supply sacks & glowing arcane scrolls
    addBox(group, 0.58, 0.48, 0.56, 0.32, 0.98, cartZ + 0.12, 0xa89268);
    addBox(group, 0.24, 0.52, 0.24, -0.35, 1.02, cartZ + 0.18, ctx.lanternHex, ctx.lanternHex, 1.5);

    // 6. Hanging Brass Lantern Pole on Cart Corner
    addBox(group, 0.12, 1.55, 0.12, 0.88, 1.78, cartZ + 0.96, 0x3b2c1e);
    addBox(group, 0.1, 0.1, 0.48, 0.88, 2.52, cartZ + 1.18, 0x3b2c1e);
    const lantern = new THREE.Group();
    lantern.position.set(0.88, 2.48, cartZ + 1.38);
    addBox(lantern, 0.06, 0.24, 0.06, 0, -0.12, 0, 0x222026);
    addBox(lantern, 0.28, 0.34, 0.28, 0, -0.38, 0, 0xffd166, 0xffb830, 2.4);
    group.add(lantern);

    const lanternLight = new THREE.PointLight(0xffc95c, 16, 12, 1.5);
    lanternLight.position.set(0.4, 2.4, cartZ + 1.2);
    group.add(lanternLight);

    // 7. Hovering Spinning Golden Reroll Relic above the Cargo
    const floatingDice = new THREE.Group();
    floatingDice.position.set(0, 2.25, cartZ - 0.2);
    addBox(floatingDice, 0.44, 0.44, 0.44, 0, 0, 0, 0xffd166, 0xffb830, 1.45);
    addBox(floatingDice, 0.5, 0.12, 0.12, 0, 0, 0, 0xfff5c8, 0xffe07a, 2.2);
    addBox(floatingDice, 0.12, 0.5, 0.12, 0, 0, 0, 0xfff5c8, 0xffe07a, 2.2);
    group.add(floatingDice);

    // 8. Golden Ground Selection Ring under the Donkey Cart
    const selectRing = new THREE.Mesh(
      new THREE.RingGeometry(2.1, 2.55, 32),
      new THREE.MeshBasicMaterial({
        color: accentHex,
        transparent: true,
        opacity: 0.26,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    selectRing.rotation.x = -Math.PI / 2;
    selectRing.position.set(0, 0.06, 0.2);
    group.add(selectRing);

    return {
      index,
      x,
      z,
      accentHex,
      group,
      donkeyBody,
      donkeyHead,
      leftEar,
      rightEar,
      tailPivot,
      donkeyLegs,
      wheels,
      lantern,
      lanternLight,
      selectRing,
      floatingDice,
    };
  }

  private getStationPos(index: number): { x: number; z: number; accentHex: number } | null {
    if (index === this.donkeyCart.index) {
      return {
        x: this.donkeyCart.x,
        z: this.donkeyCart.z,
        accentHex: this.donkeyCart.accentHex,
      };
    }
    const b = this.booths[index];
    return b ? { x: b.x, z: b.z, accentHex: b.accentHex } : null;
  }

  public getDonkeyCartIndex(): number {
    return this.donkeyCart.index;
  }

  public triggerDonkeyCartCelebration(): void {
    this.cartCelebrationTimer = 1.35;
  }

  public setSelectedIndex(index: number): void {
    const total = this.booths.length + 1;
    if (total === 0) return;
    this.selectedIndex = ((index % total) + total) % total;
  }

  public getSelectedBooth(): BuiltBooth | null {
    return this.booths[this.selectedIndex] ?? null;
  }

  public getBoothPosition(index: number): { x: number; z: number; accentHex: number } | null {
    return this.getStationPos(index);
  }

  public getBoothCount(): number {
    return this.booths.length + 1;
  }

  public pickBoothAtGround(gx: number, gz: number): number | null {
    let bestIdx: number | null = null;
    let bestDist = 3.2;
    for (const b of this.booths) {
      const d = Math.hypot(b.x - gx, b.z - gz);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = b.index;
      }
    }
    const cartDist = Math.hypot(this.donkeyCart.x - gx, this.donkeyCart.z - gz);
    if (cartDist < Math.min(bestDist, 3.45)) {
      bestIdx = this.donkeyCart.index;
    }
    return bestIdx;
  }

  public update(dt: number): { camX: number; camZ: number; spotlightX: number; spotlightZ: number; spotlightHex: number } {
    this.elapsed += dt;

    // Animate booth displays, vendor idle bobs, selection rings & lantern flicker
    for (const b of this.booths) {
      const isSelected = b.index === this.selectedIndex;
      b.floatingDisplay.position.y =
        b.floatingBaseY + Math.sin(this.elapsed * 2.8 + b.index * 1.1) * (isSelected ? 0.2 : 0.11);
      b.floatingDisplay.rotation.y = this.elapsed * (isSelected ? 2.1 : 1.0) + b.index;

      // Subtle animated merchant idle
      b.vendorRig.body.position.y = Math.sin(this.elapsed * 3.1 + b.index * 1.4) * 0.04;
      b.vendorRig.weaponPivot.rotation.x = isSelected
        ? -0.25 + Math.sin(this.elapsed * 5.2) * 0.14
        : 0;
      if (b.vendorRig.leftWing && b.vendorRig.rightWing) {
        const flap = Math.sin(this.elapsed * (isSelected ? 6.0 : 3.2)) * 0.35;
        b.vendorRig.leftWing.rotation.z = flap;
        b.vendorRig.rightWing.rotation.z = -flap;
      }

      b.lanternLight.intensity =
        (isSelected ? 24 : 11) + Math.sin(this.elapsed * 7.5 + b.index * 2.1) * 3.0;
      const ringMat = b.selectRing.material as THREE.MeshBasicMaterial;
      ringMat.opacity = isSelected ? 0.78 + Math.sin(this.elapsed * 5.0) * 0.15 : 0.16;
      const ringScale = isSelected ? 1.08 + Math.sin(this.elapsed * 4.5) * 0.05 : 0.88;
      b.selectRing.scale.set(ringScale, ringScale, 1);
    }

    for (let i = 0; i < this.campFlames.length; i++) {
      const fl = this.campFlames[i];
      const sy = 0.88 + Math.sin(this.elapsed * 9.0 + i * 1.7) * 0.22;
      fl.scale.set(1, sy, 1);
      fl.rotation.y = this.elapsed * 1.5 + i;
    }

    this.crowd.update(dt);

    // Animate the wandering Donkey Supply Cart (ears, head nod, tail swish, lantern & reroll celebration!)
    const dc = this.donkeyCart;
    const cartSelected = this.selectedIndex === dc.index;
    if (this.cartCelebrationTimer > 0) {
      this.cartCelebrationTimer = Math.max(0, this.cartCelebrationTimer - dt);
    }
    const celebrating = this.cartCelebrationTimer > 0;
    const earTwitch = celebrating ? Math.sin(this.elapsed * 20) * 0.35 : Math.sin(this.elapsed * 3.4) * 0.14;
    dc.leftEar.rotation.x = -0.15 + earTwitch;
    dc.rightEar.rotation.x = -0.15 - earTwitch * 0.85;
    dc.donkeyHead.rotation.x = celebrating
      ? -0.22 + Math.sin(this.elapsed * 16) * 0.18
      : Math.sin(this.elapsed * 1.9) * 0.08;
    dc.tailPivot.rotation.z = Math.sin(this.elapsed * (celebrating ? 14 : 4.2)) * 0.34;
    dc.donkeyBody.position.y = celebrating ? Math.abs(Math.sin(this.elapsed * 15)) * 0.22 : 0;
    for (let li = 0; li < dc.donkeyLegs.length; li++) {
      dc.donkeyLegs[li].rotation.x = celebrating
        ? Math.sin(this.elapsed * 16 + li * Math.PI * 0.5) * 0.45
        : 0;
    }
    if (celebrating) {
      for (const w of dc.wheels) {
        w.rotation.x += dt * 7.5;
      }
    }
    dc.lantern.rotation.z = Math.sin(this.elapsed * 2.8) * (celebrating ? 0.26 : 0.09);
    dc.lanternLight.intensity =
      (cartSelected || celebrating ? 28 : 14) + Math.sin(this.elapsed * 7.2) * 3.0;
    dc.floatingDice.position.y =
      2.28 + Math.sin(this.elapsed * 3.2) * (cartSelected || celebrating ? 0.22 : 0.11);
    dc.floatingDice.rotation.y = this.elapsed * (celebrating ? 6.5 : cartSelected ? 2.4 : 1.1);
    dc.floatingDice.rotation.x = this.elapsed * (celebrating ? 4.2 : 0.7);
    const dcRingMat = dc.selectRing.material as THREE.MeshBasicMaterial;
    dcRingMat.opacity =
      cartSelected || celebrating ? 0.84 + Math.sin(this.elapsed * 5.2) * 0.14 : 0.22;
    const dcRingScale =
      cartSelected || celebrating ? 1.08 + Math.sin(this.elapsed * 4.8) * 0.05 : 0.9;
    dc.selectRing.scale.set(dcRingScale, dcRingScale, 1);

    // Move the player's Necromancer smoothly toward the front of the selected booth or Donkey Cart!
    const active = this.getStationPos(this.selectedIndex);
    if (active) {
      const dxC = SHOP_PLAZA_CENTER.x - active.x;
      const dzC = SHOP_PLAZA_CENTER.z - active.z;
      const len = Math.max(0.01, Math.hypot(dxC, dzC));
      const standDist = cartSelected ? 3.25 : 3.1;
      const destX = active.x + (dxC / len) * standDist;
      const destZ = active.z + (dzC / len) * standDist;

      const moveDx = destX - this.playerX;
      const moveDz = destZ - this.playerZ;
      const moveDist = Math.hypot(moveDx, moveDz);
      const lerp = 1 - Math.exp(-5.8 * dt);
      this.playerX += moveDx * lerp;
      this.playerZ += moveDz * lerp;
      this.playerRig.root.position.set(this.playerX, 0, this.playerZ);

      // Turn Necromancer to face the booth (or walking direction while moving)
      const lookX = moveDist > 0.35 ? moveDx : active.x - this.playerX;
      const lookZ = moveDist > 0.35 ? moveDz : active.z - this.playerZ;
      const targetAngle = Math.atan2(lookX, lookZ);
      let diff = targetAngle - this.playerFacing;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.playerFacing += diff * Math.min(1, dt * 9);
      this.playerRig.body.rotation.y = this.playerFacing;

      // Walking stride animation while moving between booths
      const stride = moveDist > 0.15 ? Math.sin(this.elapsed * 13) * Math.min(0.65, moveDist * 0.5) : 0;
      this.playerRig.leftLeg.rotation.x = stride;
      this.playerRig.rightLeg.rotation.x = -stride;
      this.playerRig.body.position.y = Math.abs(stride) * 0.08;

      return {
        camX: active.x * 0.26 - 0.85,
        camZ: active.z * 0.26 - 0.85,
        spotlightX: active.x,
        spotlightZ: active.z,
        spotlightHex: active.accentHex,
      };
    }

    return {
      camX: -0.8,
      camZ: -0.8,
      spotlightX: 0,
      spotlightZ: 0,
      spotlightHex: this.townContext.lanternHex,
    };
  }

  public dispose(): void {
    this.scene.remove(this.root);
    disposeObject3DResources(this.root);
  }
}
