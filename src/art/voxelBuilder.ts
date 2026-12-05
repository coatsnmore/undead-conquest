import * as THREE from 'three';
import { pickOuterStructureKind } from '../scene/ambientWorldSpec';
import { markSharedThreeResource } from '../scene/webglLifecycle';
import { getBiomeVariantSpec } from '../sim/biomeVariants';
import { BOSS_CROWN_SPECS, type BossCrownSpec } from '../sim/hordeRules';
import { RUNE_DEFS } from '../sim/runes';
import type { EnemySoulDropSpec } from '../sim/soulEconomy';
import { getSpiritSpecByKind, getSpiritSpecForTheme, SARCOPHAGUS_TUNING } from '../sim/spirits';
import {
  isSpiritKind,
  type Faction,
  type RuneId,
  type TownTheme,
  type UnitKind,
  type UnitVisualRig,
} from '../types';

/**
 * Diablo II-inspired muted dark-fantasy hex palette.
 */
export const PALETTE = {
  // Stone & Earth
  groundDark: 0x1a191d,
  groundStone: 0x262429,
  stoneLight: 0x4b484f,
  stoneDark: 0x2d2b30,
  woodDark: 0x3b2c22,
  woodMuted: 0x523f30,
  ironDark: 0x3c3e45,
  steel: 0x707582,
  steelBright: 0x9aa0ad,

  // Undead
  cloakBlack: 0x1e1a24,
  cloakTrim: 0x4a1d24,
  bone: 0xd9cfb8,
  boneDark: 0xa69b84,
  necroGlow: 0x62e688,
  soulCyan: 0x5ce0d8,
  rustIron: 0x5d463c,

  // Golems
  clayBase: 0x6e4f35,
  clayDark: 0x4a3321,
  clayGlow: 0xd99b43,
  stoneGolem: 0x5c6068,
  stoneGolemMoss: 0x3c523c,
  stoneGlow: 0x73d8e8,
  bloodBase: 0x69181c,
  bloodDark: 0x3d0d10,
  bloodGlow: 0xe63946,

  // Defenders
  militiaTunic: 0x5c4f41,
  militiaPants: 0x38322c,
  skinMuted: 0xc29e80,
  knightSteel: 0x666d7a,
  knightTrim: 0xb89242,
  knightPlume: 0x8f2428,
  clericRobe: 0xc7bea9,
  clericTrim: 0xc99c3c,
  clericGlow: 0xffdf7a,
  mageRobe: 0x35254d,
  mageTrim: 0x7d3b72,
  mageGlow: 0xc95cff,
  championArmor: 0x7c828f,
  championCape: 0x7a1a20,
  kingGold: 0xd9a83e,
  kingCape: 0x8c1820,

  // Elemental Dragons
  dragonFireScale: 0x5e1b18,
  dragonFireBelly: 0x2b1718,
  dragonFireGlow: 0xff6f24,
  dragonIceScale: 0x3b5870,
  dragonIceBelly: 0x213242,
  dragonIceGlow: 0x7ce8ff,
  dragonVoltScale: 0x2d294d,
  dragonVoltBelly: 0x1e1a33,
  dragonVoltGlow: 0x9cf0ff,

  // Town structures
  roofSlate: 0x2c2934,
  roofRed: 0x4b2424,
  plasterMuted: 0x595148,
  windowWarm: 0xd99642,
};

// Shared geometry cache for voxel boxes to keep memory and draw setup lightweight
const unitBoxGeo = markSharedThreeResource(new THREE.BoxGeometry(1, 1, 1));

function makeMat(color: number, emissive = 0x000000, emissiveIntensity = 0): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.86,
    metalness: 0.14,
    flatShading: true,
    emissive,
    emissiveIntensity,
  });
}

function addBox(
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  color: number,
  hitCollector?: { meshes: THREE.Mesh[]; colors: number[] },
  emissive = 0x000000,
  emissiveIntensity = 0
): THREE.Mesh {
  const mesh = new THREE.Mesh(unitBoxGeo, makeMat(color, emissive, emissiveIntensity));
  mesh.scale.set(w, h, d);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  if (hitCollector && emissive === 0x000000) {
    hitCollector.meshes.push(mesh);
    hitCollector.colors.push(color);
  }
  return mesh;
}

/**
 * Builds a procedural flat-shaded voxel crown scaled cleanly by BossCrownSpec:
 * - circlet / coronet (Champions, Special Bosses, Undead Dragons)
 * - draconic (5-spire elemental Dragon War-Crown)
 * - sovereign (5-spire Grand King Crown with velvet cap & gems)
 * - giant_omnicrown (colossal 7-spire double-tiered Omniking Crown with Fire/Ice/Lightning gems!)
 */
function addBossCrown(
  parent: THREE.Object3D,
  spec: BossCrownSpec,
  opts: {
    x?: number;
    y: number;
    z?: number;
    bandColor: number;
    spireColor: number;
    gemColors: number[];
    velvetColor?: number;
  }
): THREE.Group {
  const crown = new THREE.Group();
  crown.position.set(opts.x ?? 0, opts.y, opts.z ?? 0);

  const bw = spec.bandWidth;
  const bh = spec.bandHeight;
  const isGiant = spec.tier === 'giant_omnicrown';
  const isSovereign = spec.tier === 'sovereign' || isGiant;

  // Base metallic crown circlet band
  addBox(crown, bw, bh, bw, 0, bh * 0.5, 0, opts.bandColor, undefined, opts.bandColor, isGiant ? 1.15 : 0.85);
  // Subtle lower rim molding
  addBox(crown, bw * 1.08, bh * 0.28, bw * 1.08, 0, bh * 0.14, 0, PALETTE.kingGold, undefined, opts.spireColor, 0.55);

  if (isSovereign) {
    // Flared upper diadem band + inner royal velvet cap
    addBox(
      crown,
      bw * (isGiant ? 1.18 : 1.08),
      bh * 0.45,
      bw * (isGiant ? 1.18 : 1.08),
      0,
      bh * 1.12,
      0,
      opts.spireColor,
      undefined,
      opts.spireColor,
      isGiant ? 1.45 : 1.1
    );
    addBox(
      crown,
      bw * 0.78,
      bh * (isGiant ? 1.35 : 0.95),
      bw * 0.78,
      0,
      bh * (isGiant ? 0.95 : 0.75),
      0,
      opts.velvetColor ?? 0x3b0e1c
    );
  }

  // Crown spires arranged around the front & flanks (tallest at center front!)
  const count = spec.spireCount;
  const ringR = bw * (isGiant ? 0.52 : 0.44);
  const spireBaseY = isSovereign ? bh * 1.25 : bh;
  const spireThick = isGiant ? 0.15 : isSovereign ? 0.11 : 0.09;

  for (let i = 0; i < count; i++) {
    const frac = count === 1 ? 0 : i / (count - 1) - 0.5; // -0.5 .. +0.5
    const angle = frac * (isGiant ? Math.PI * 1.55 : Math.PI * 1.22); // centered on +Z front
    const sx = Math.sin(angle) * ringR;
    const sz = Math.cos(angle) * ringR;
    const centerWeight = 1 - Math.abs(frac) * 1.1;
    const sh = Math.max(0.14, spec.maxSpireHeight * (0.58 + Math.max(0, centerWeight) * 0.42));

    addBox(
      crown,
      spireThick,
      sh,
      spireThick,
      sx,
      spireBaseY + sh * 0.5,
      sz,
      opts.spireColor,
      undefined,
      opts.spireColor,
      isGiant ? 1.85 : 1.5
    );

    // Glowing jewel perched at each spire tip (and mid-band for Sovereigns)
    const gemCol = opts.gemColors[i % opts.gemColors.length];
    const gemSz = isGiant ? 0.16 : isSovereign ? 0.11 : 0.085;
    addBox(crown, gemSz, gemSz, gemSz, sx, spireBaseY + sh + gemSz * 0.45, sz, gemCol, undefined, gemCol, 2.5);
  }

  // Front emblem jewel set directly into the crown band
  const frontGem = opts.gemColors[0];
  const fgSize = isGiant ? 0.22 : isSovereign ? 0.14 : 0.1;
  addBox(crown, fgSize, fgSize, fgSize * 0.65, 0, bh * 0.6, bw * 0.52, frontGem, undefined, frontGem, 2.6);

  if (isGiant) {
    // Colossal Omnicrown zenith arches & towering celestial centerpiece!
    const archY = spireBaseY + spec.maxSpireHeight * 0.72;
    addBox(crown, bw * 1.05, 0.1, 0.12, 0, archY, 0, PALETTE.kingGold, undefined, 0xffd166, 1.6);
    addBox(crown, 0.12, 0.1, bw * 1.05, 0, archY, 0, PALETTE.kingGold, undefined, 0xffd166, 1.6);
    // Towering royal center obelisk-orb atop the Giant Crown
    addBox(crown, 0.24, 0.46, 0.24, 0, archY + 0.3, 0, 0xffe07a, undefined, 0xffd166, 2.3);
    addBox(crown, 0.32, 0.12, 0.32, 0, archY + 0.56, 0, 0xffffff, undefined, 0xffe89e, 2.8);
    // Tri-elemental sovereign orbs inlaid around the Giant Crown's upper tier
    addBox(crown, 0.18, 0.18, 0.18, -bw * 0.58, bh * 1.15, 0.12, 0xff6b24, undefined, 0xff6b24, 2.6);
    addBox(crown, 0.18, 0.18, 0.18, bw * 0.58, bh * 1.15, 0.12, 0x7beeff, undefined, 0x7beeff, 2.6);
    addBox(crown, 0.18, 0.18, 0.18, 0, bh * 1.15, -bw * 0.58, 0xc68aff, undefined, 0xc68aff, 2.6);
  }

  parent.add(crown);
  return crown;
}

function attachMiniHpBar(root: THREE.Group, yOffset: number, width: number, isFriendly: boolean): {
  hpBarBg: THREE.Mesh;
  hpBarFill: THREE.Mesh;
} {
  const bgGeo = new THREE.PlaneGeometry(width, 0.13);
  const bgMat = new THREE.MeshBasicMaterial({
    color: 0x0e0b0d,
    side: THREE.DoubleSide,
    depthTest: false,
  });
  const hpBarBg = new THREE.Mesh(bgGeo, bgMat);
  hpBarBg.position.set(0, yOffset, 0);
  hpBarBg.renderOrder = 20;
  hpBarBg.visible = false;

  const fillGeo = new THREE.PlaneGeometry(width - 0.04, 0.08);
  const fillMat = new THREE.MeshBasicMaterial({
    color: isFriendly ? 0x52c472 : 0xc9353b,
    side: THREE.DoubleSide,
    depthTest: false,
  });
  const hpBarFill = new THREE.Mesh(fillGeo, fillMat);
  hpBarFill.position.set(0, 0, 0.005);
  hpBarFill.renderOrder = 21;
  hpBarBg.add(hpBarFill);
  root.add(hpBarBg);

  return { hpBarBg, hpBarFill };
}

/**
 * Constructs a modular flat-shaded voxel-pixel miniature for any unit kind.
 */
export function buildUnitRig(kind: UnitKind, scale = 1, faction?: Faction): UnitVisualRig {
  const root = new THREE.Group();
  const body = new THREE.Group();
  const weaponPivot = new THREE.Group();
  const leftLeg = new THREE.Group();
  const rightLeg = new THREE.Group();
  let leftWing: THREE.Object3D | undefined;
  let rightWing: THREE.Object3D | undefined;
  let mountLegs: [THREE.Object3D, THREE.Object3D, THREE.Object3D, THREE.Object3D] | undefined;
  let mountHead: THREE.Object3D | undefined;
  let riderGroup: THREE.Object3D | undefined;
  let orbitRing: THREE.Object3D | undefined;
  const isRivalSkel = faction === 'enemy';
  const skelEyeGlow = isRivalSkel ? 0xff3864 : PALETTE.necroGlow;

  root.add(body);
  body.add(leftLeg);
  body.add(rightLeg);
  body.add(weaponPivot);

  const hitCollector = { meshes: [] as THREE.Mesh[], colors: [] as number[] };

  // Ground shadow disc for crisp spatial readability in isometric view
  const shadowRing = new THREE.Mesh(
    new THREE.RingGeometry(0.01, 0.44, 12),
    new THREE.MeshBasicMaterial({
      color: 0x050406,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    })
  );
  shadowRing.rotation.x = -Math.PI / 2;
  shadowRing.position.y = 0.02;
  root.add(shadowRing);

  switch (kind) {
    case 'necromancer': {
      // Subtle necrotic ground aura ring under player
      const aura = new THREE.Mesh(
        new THREE.RingGeometry(0.52, 0.68, 22),
        new THREE.MeshBasicMaterial({
          color: PALETTE.necroGlow,
          transparent: true,
          opacity: 0.45,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      aura.rotation.x = -Math.PI / 2;
      aura.position.y = 0.03;
      root.add(aura);

      // Armored gothic boots & greaves
      addBox(leftLeg, 0.18, 0.36, 0.22, -0.14, 0.18, 0, PALETTE.cloakBlack, hitCollector);
      addBox(leftLeg, 0.19, 0.1, 0.24, -0.14, 0.06, 0.03, 0x2f3138, hitCollector);
      addBox(rightLeg, 0.18, 0.36, 0.22, 0.14, 0.18, 0, PALETTE.cloakBlack, hitCollector);
      addBox(rightLeg, 0.19, 0.1, 0.24, 0.14, 0.06, 0.03, 0x2f3138, hitCollector);

      // Complex layered gothic tunic, ribcage cuirass & gold/crimson sash
      addBox(body, 0.54, 0.66, 0.36, 0, 0.64, 0, PALETTE.cloakBlack, hitCollector);
      addBox(body, 0.58, 0.18, 0.4, 0, 0.88, 0, PALETTE.cloakTrim, hitCollector);
      // Exposed armored ribcage & belt clasp on chest
      addBox(body, 0.34, 0.06, 0.39, 0, 0.8, 0.02, PALETTE.bone, hitCollector);
      addBox(body, 0.3, 0.06, 0.39, 0, 0.7, 0.02, PALETTE.bone, hitCollector);
      addBox(body, 0.24, 0.06, 0.39, 0, 0.6, 0.02, PALETTE.boneDark, hitCollector);
      addBox(body, 0.56, 0.09, 0.4, 0, 0.48, 0.01, 0x3b2c1e, hitCollector);
      addBox(body, 0.14, 0.11, 0.42, 0, 0.48, 0.03, PALETTE.kingGold, hitCollector);
      // Hanging tattered front tabard
      addBox(body, 0.16, 0.34, 0.06, 0, 0.28, 0.19, PALETTE.cloakTrim, hitCollector);

      // Spiked layered bone pauldrons + dark gauntlets
      addBox(body, 0.24, 0.18, 0.28, -0.36, 0.94, 0, PALETTE.bone, hitCollector);
      addBox(body, 0.07, 0.16, 0.07, -0.44, 1.07, 0, PALETTE.boneDark, hitCollector);
      addBox(body, 0.24, 0.18, 0.28, 0.36, 0.94, 0, PALETTE.bone, hitCollector);
      addBox(body, 0.07, 0.16, 0.07, 0.44, 1.07, 0, PALETTE.boneDark, hitCollector);
      addBox(body, 0.14, 0.34, 0.16, -0.34, 0.66, 0.06, PALETTE.cloakBlack, hitCollector);
      addBox(body, 0.12, 0.1, 0.14, -0.34, 0.48, 0.1, 0x6f8c68, hitCollector); // Zombie left hand

      // RAGGED CAPE: Multi-panel tattered cloak draping down the back with jagged uneven strips
      const capeGroup = new THREE.Group();
      capeGroup.userData.isRaggedCape = true;
      capeGroup.position.set(0, 0.96, -0.18);
      addBox(capeGroup, 0.6, 0.14, 0.08, 0, -0.04, -0.02, PALETTE.cloakTrim, hitCollector);
      // 5 uneven tattered vertical strips tapering at the ragged hem
      addBox(capeGroup, 0.15, 0.72, 0.06, -0.22, -0.4, -0.06, 0x1a1521, hitCollector);
      addBox(capeGroup, 0.13, 0.86, 0.06, -0.11, -0.47, -0.08, 0x261a29, hitCollector);
      addBox(capeGroup, 0.15, 0.78, 0.06, 0, -0.43, -0.09, 0x16121c, hitCollector);
      addBox(capeGroup, 0.13, 0.88, 0.06, 0.11, -0.48, -0.08, 0x261a29, hitCollector);
      addBox(capeGroup, 0.15, 0.68, 0.06, 0.22, -0.38, -0.06, 0x1a1521, hitCollector);
      // Jagged crimson-trim tatters at the bottom tips
      addBox(capeGroup, 0.08, 0.14, 0.05, -0.11, -0.92, -0.1, PALETTE.cloakTrim, hitCollector);
      addBox(capeGroup, 0.09, 0.12, 0.05, 0.11, -0.94, -0.1, PALETTE.cloakTrim, hitCollector);
      addBox(capeGroup, 0.07, 0.12, 0.05, 0, -0.84, -0.1, 0x3b1c28, hitCollector);
      capeGroup.rotation.x = 0.2;
      body.add(capeGroup);

      // COMPLEX ZOMBIE HEAD & FACE (decayed mossy-pale undead visage, sculpted brow, sunken cheeks, grimacing jaw & teeth)
      const zombieSkin = 0x7a9673;
      const zombieShade = 0x566e52;
      const socketDark = 0x141a18;
      // High jagged collar / tattered mantle framing the zombie head from behind (leaves face & crown wide open!)
      addBox(body, 0.48, 0.22, 0.12, 0, 1.06, -0.18, PALETTE.cloakBlack, hitCollector);
      addBox(body, 0.12, 0.26, 0.2, -0.22, 1.08, -0.1, PALETTE.cloakTrim, hitCollector);
      addBox(body, 0.12, 0.26, 0.2, 0.22, 1.08, -0.1, PALETTE.cloakTrim, hitCollector);
      // Cranium + sculpted brow ridge + sunken cheeks
      addBox(body, 0.34, 0.3, 0.32, 0, 1.24, 0.01, zombieSkin, hitCollector);
      addBox(body, 0.36, 0.07, 0.35, 0, 1.32, 0.03, zombieShade, hitCollector); // Heavy brow ridge
      addBox(body, 0.08, 0.11, 0.08, -0.14, 1.18, 0.15, zombieShade, hitCollector); // Left sunken cheekbone
      addBox(body, 0.08, 0.11, 0.08, 0.14, 1.18, 0.15, zombieShade, hitCollector); // Right sunken cheekbone
      // Hollow dark orbital sockets with blazing necrotic emerald zombie eyes
      addBox(body, 0.1, 0.08, 0.04, -0.075, 1.25, 0.165, socketDark);
      addBox(body, 0.1, 0.08, 0.04, 0.075, 1.25, 0.165, socketDark);
      addBox(body, 0.055, 0.048, 0.05, -0.075, 1.25, 0.185, PALETTE.necroGlow, undefined, PALETTE.necroGlow, 2.5);
      addBox(body, 0.055, 0.048, 0.05, 0.075, 1.25, 0.185, PALETTE.necroGlow, undefined, PALETTE.necroGlow, 2.5);
      // Nasal cavity & grimacing undead jaw with pale jagged teeth
      addBox(body, 0.05, 0.055, 0.04, 0, 1.19, 0.175, socketDark);
      addBox(body, 0.24, 0.1, 0.24, 0, 1.08, 0.05, zombieShade, hitCollector);
      addBox(body, 0.18, 0.055, 0.04, 0, 1.11, 0.17, socketDark);
      // 3 exposed pale jagged zombie teeth
      addBox(body, 0.035, 0.045, 0.045, -0.055, 1.12, 0.18, PALETTE.bone);
      addBox(body, 0.035, 0.04, 0.045, 0, 1.115, 0.18, PALETTE.bone);
      addBox(body, 0.035, 0.045, 0.045, 0.055, 1.12, 0.18, PALETTE.bone);
      // Dark scar/stitch slash across cheek
      addBox(body, 0.09, 0.025, 0.03, 0.09, 1.16, 0.185, 0x3b1822);

      // SOVEREIGN NECROMANCER CROWN atop the zombie head (forged dark-gold band, 5 spires & emerald soul gem!)
      const crownY = 1.41;
      addBox(body, 0.38, 0.09, 0.36, 0, crownY, 0.01, PALETTE.kingGold, hitCollector);
      addBox(body, 0.34, 0.05, 0.32, 0, crownY + 0.06, 0.01, 0x3b2a1c, hitCollector);
      // 5 tiered crown spires
      addBox(body, 0.06, 0.2, 0.06, 0, crownY + 0.14, 0.17, PALETTE.kingGold, hitCollector);
      addBox(body, 0.055, 0.14, 0.055, -0.13, crownY + 0.11, 0.16, PALETTE.kingGold, hitCollector);
      addBox(body, 0.055, 0.14, 0.055, 0.13, crownY + 0.11, 0.16, PALETTE.kingGold, hitCollector);
      addBox(body, 0.055, 0.13, 0.055, -0.17, crownY + 0.1, -0.06, PALETTE.kingGold, hitCollector);
      addBox(body, 0.055, 0.13, 0.055, 0.17, crownY + 0.1, -0.06, PALETTE.kingGold, hitCollector);
      // Blazing emerald crown jewel
      addBox(body, 0.075, 0.09, 0.05, 0, crownY + 0.04, 0.2, PALETTE.necroGlow, undefined, PALETTE.necroGlow, 2.4);

      // GNARLED NECROMANCER STAFF WITH SCULPTED 3D SKULL ON TOP
      weaponPivot.position.set(0.38, 0.78, 0.14);
      // Iron-banded gnarled wooden/bone shaft
      addBox(weaponPivot, 0.085, 1.46, 0.085, 0, 0.14, 0.12, 0x3b281d, hitCollector);
      addBox(weaponPivot, 0.11, 0.07, 0.11, 0, 0.52, 0.12, PALETTE.kingGold, hitCollector);
      addBox(weaponPivot, 0.12, 0.08, 0.12, 0, 0.76, 0.12, PALETTE.boneDark, hitCollector);
      // Sculpted 3D Skull mounted on top of the staff (cranium, jaw, blazing emerald eyes, horns & soul crystal!)
      addBox(weaponPivot, 0.24, 0.2, 0.22, 0, 0.96, 0.12, PALETTE.bone, hitCollector);
      addBox(weaponPivot, 0.16, 0.09, 0.14, 0, 0.83, 0.15, PALETTE.boneDark, hitCollector);
      addBox(weaponPivot, 0.055, 0.05, 0.04, -0.055, 0.96, 0.23, PALETTE.necroGlow, undefined, PALETTE.necroGlow, 2.4);
      addBox(weaponPivot, 0.055, 0.05, 0.04, 0.055, 0.96, 0.23, PALETTE.necroGlow, undefined, PALETTE.necroGlow, 2.4);
      addBox(weaponPivot, 0.04, 0.04, 0.04, 0, 0.91, 0.23, 0x16141a);
      // Curved bone horns cradling a hovering emerald soul shard above the staff skull
      addBox(weaponPivot, 0.05, 0.16, 0.05, -0.14, 1.07, 0.12, PALETTE.boneDark, hitCollector);
      addBox(weaponPivot, 0.05, 0.16, 0.05, 0.14, 1.07, 0.12, PALETTE.boneDark, hitCollector);
      addBox(weaponPivot, 0.11, 0.15, 0.11, 0, 1.15, 0.12, PALETTE.necroGlow, undefined, PALETTE.necroGlow, 2.2);
      break;
    }

    case 'skeleton': {
      addBox(leftLeg, 0.11, 0.36, 0.11, -0.11, 0.18, 0, PALETTE.boneDark, hitCollector);
      addBox(rightLeg, 0.11, 0.36, 0.11, 0.11, 0.18, 0, PALETTE.boneDark, hitCollector);
      // Ribcage + spine
      addBox(body, 0.36, 0.46, 0.22, 0, 0.6, 0, isRivalSkel ? 0xc7b2a6 : PALETTE.bone, hitCollector);
      addBox(body, 0.4, 0.08, 0.25, 0, 0.72, 0, PALETTE.boneDark, hitCollector);
      addBox(body, 0.36, 0.08, 0.25, 0, 0.56, 0, PALETTE.boneDark, hitCollector);
      // Skull with dark sockets & faction-colored soulfire pinpoints
      addBox(body, 0.3, 0.28, 0.28, 0, 1.0, 0, isRivalSkel ? 0xc7b2a6 : PALETTE.bone, hitCollector);
      addBox(body, 0.06, 0.05, 0.04, -0.06, 1.0, 0.14, skelEyeGlow, undefined, skelEyeGlow, 1.7);
      addBox(body, 0.06, 0.05, 0.04, 0.06, 1.0, 0.14, skelEyeGlow, undefined, skelEyeGlow, 1.7);
      // Buckler shield on left arm
      addBox(body, 0.08, 0.32, 0.28, -0.26, 0.62, 0.1, isRivalSkel ? 0x6b1e2c : PALETTE.rustIron, hitCollector);
      // Rusty sword on right arm
      weaponPivot.position.set(0.24, 0.68, 0.08);
      addBox(weaponPivot, 0.07, 0.54, 0.1, 0, 0.22, 0.18, PALETTE.steel, hitCollector);
      addBox(weaponPivot, 0.18, 0.06, 0.08, 0, -0.02, 0.18, PALETTE.rustIron, hitCollector);
      break;
    }

    case 'skeleton_archer': {
      addBox(leftLeg, 0.11, 0.36, 0.11, -0.11, 0.18, 0, PALETTE.boneDark, hitCollector);
      addBox(rightLeg, 0.11, 0.36, 0.11, 0.11, 0.18, 0, PALETTE.boneDark, hitCollector);
      // Ribcage + dark hood cloak & bone quiver
      addBox(body, 0.36, 0.48, 0.24, 0, 0.6, 0, isRivalSkel ? 0x2e141c : PALETTE.cloakBlack, hitCollector);
      addBox(body, 0.32, 0.38, 0.26, 0, 0.62, 0.02, PALETTE.bone, hitCollector);
      addBox(body, 0.14, 0.42, 0.14, -0.12, 0.68, -0.18, PALETTE.woodDark, hitCollector);
      // Hooded skull with bright sniper eyes
      addBox(body, 0.34, 0.32, 0.32, 0, 1.02, -0.02, isRivalSkel ? 0x3b1824 : 0x1e2b22, hitCollector);
      addBox(body, 0.24, 0.24, 0.22, 0, 1.0, 0.08, PALETTE.bone, hitCollector);
      addBox(body, 0.06, 0.05, 0.04, -0.06, 1.01, 0.2, skelEyeGlow, undefined, skelEyeGlow, 1.9);
      addBox(body, 0.06, 0.05, 0.04, 0.06, 1.01, 0.2, skelEyeGlow, undefined, skelEyeGlow, 1.9);
      // Bone recurve bow & glowing arrow
      weaponPivot.position.set(0.26, 0.68, 0.14);
      addBox(weaponPivot, 0.07, 0.94, 0.08, 0, 0.04, 0.18, PALETTE.boneDark, hitCollector);
      addBox(weaponPivot, 0.06, 0.16, 0.22, 0, 0.44, 0.1, PALETTE.bone, hitCollector);
      addBox(weaponPivot, 0.06, 0.16, 0.22, 0, -0.36, 0.1, PALETTE.bone, hitCollector);
      addBox(weaponPivot, 0.05, 0.05, 0.46, 0, 0.04, 0.28, skelEyeGlow, undefined, skelEyeGlow, 1.8);
      break;
    }

    case 'skeleton_healer': {
      addBox(leftLeg, 0.12, 0.32, 0.14, -0.1, 0.16, 0, PALETTE.cloakBlack, hitCollector);
      addBox(rightLeg, 0.12, 0.32, 0.14, 0.1, 0.16, 0, PALETTE.cloakBlack, hitCollector);
      // Tattered emerald-trimmed bone acolyte robes
      addBox(body, 0.44, 0.6, 0.32, 0, 0.58, 0, 0x192b22, hitCollector);
      addBox(body, 0.14, 0.58, 0.35, 0, 0.58, 0.01, PALETTE.bone, hitCollector);
      // Skull & necrotic healing halo
      addBox(body, 0.3, 0.28, 0.28, 0, 1.04, 0, PALETTE.bone, hitCollector);
      addBox(body, 0.06, 0.05, 0.04, -0.06, 1.04, 0.15, 0x7ef7b2, undefined, 0x7ef7b2, 2.0);
      addBox(body, 0.06, 0.05, 0.04, 0.06, 1.04, 0.15, 0x7ef7b2, undefined, 0x7ef7b2, 2.0);
      addBox(body, 0.32, 0.06, 0.06, 0, 1.32, 0, PALETTE.necroGlow, undefined, PALETTE.necroGlow, 2.2);
      // Soul-mending staff
      weaponPivot.position.set(0.28, 0.72, 0.1);
      addBox(weaponPivot, 0.07, 1.24, 0.07, 0, 0.14, 0.12, PALETTE.boneDark, hitCollector);
      addBox(weaponPivot, 0.2, 0.2, 0.2, 0, 0.82, 0.12, PALETTE.necroGlow, undefined, PALETTE.necroGlow, 2.4);
      break;
    }

    case 'skeleton_brute': {
      addBox(leftLeg, 0.18, 0.38, 0.2, -0.15, 0.19, 0, PALETTE.ironDark, hitCollector);
      addBox(rightLeg, 0.18, 0.38, 0.2, 0.15, 0.19, 0, PALETTE.ironDark, hitCollector);
      // Heavy riveted iron breastplate & spiked bone pauldrons
      addBox(body, 0.56, 0.6, 0.38, 0, 0.66, 0, PALETTE.ironDark, hitCollector);
      addBox(body, 0.36, 0.44, 0.4, 0, 0.66, 0.01, PALETTE.boneDark, hitCollector);
      addBox(body, 0.24, 0.24, 0.3, -0.38, 0.9, 0, PALETTE.steel, hitCollector);
      addBox(body, 0.24, 0.24, 0.3, 0.38, 0.9, 0, PALETTE.steel, hitCollector);
      addBox(body, 0.08, 0.18, 0.08, -0.42, 1.08, 0, PALETTE.bone, hitCollector);
      addBox(body, 0.08, 0.18, 0.08, 0.42, 1.08, 0, PALETTE.bone, hitCollector);
      // Horned iron skull-helm
      addBox(body, 0.34, 0.32, 0.32, 0, 1.12, 0, PALETTE.bone, hitCollector);
      addBox(body, 0.38, 0.16, 0.36, 0, 1.24, 0, PALETTE.ironDark, hitCollector);
      addBox(body, 0.07, 0.06, 0.05, -0.08, 1.12, 0.17, skelEyeGlow, undefined, skelEyeGlow, 2.0);
      addBox(body, 0.07, 0.06, 0.05, 0.08, 1.12, 0.17, skelEyeGlow, undefined, skelEyeGlow, 2.0);
      // Heavy iron shield & massive bone-cleaver greataxe
      addBox(body, 0.12, 0.54, 0.4, -0.38, 0.64, 0.14, isRivalSkel ? 0x5c1824 : PALETTE.ironDark, hitCollector);
      weaponPivot.position.set(0.36, 0.74, 0.12);
      addBox(weaponPivot, 0.09, 1.18, 0.09, 0, 0.34, 0.2, PALETTE.woodDark, hitCollector);
      addBox(weaponPivot, 0.1, 0.44, 0.34, 0, 0.8, 0.28, PALETTE.steelBright, hitCollector);
      break;
    }

    case 'skeleton_mage': {
      // Pyromancer Skeleton Mage in charred robes with floating flame-orb bone staff!
      const robeCol = isRivalSkel ? 0x3b121e : 0x261a24;
      const trimCol = isRivalSkel ? 0x992438 : 0xa6441c;
      const fireOrb = 0xff6b24;
      addBox(leftLeg, 0.11, 0.34, 0.12, -0.1, 0.17, 0, PALETTE.boneDark, hitCollector);
      addBox(rightLeg, 0.11, 0.34, 0.12, 0.1, 0.17, 0, PALETTE.boneDark, hitCollector);
      addBox(body, 0.44, 0.58, 0.32, 0, 0.58, 0, robeCol, hitCollector);
      addBox(body, 0.16, 0.54, 0.35, 0, 0.58, 0.01, trimCol, hitCollector);
      addBox(body, 0.28, 0.34, 0.36, 0, 0.62, 0.02, PALETTE.bone, hitCollector);
      // Tattered ember hood & glowing orange-fire skull
      addBox(body, 0.38, 0.36, 0.38, 0, 1.04, -0.02, robeCol, hitCollector);
      addBox(body, 0.26, 0.26, 0.24, 0, 1.02, 0.08, PALETTE.bone, hitCollector);
      addBox(body, 0.06, 0.05, 0.05, -0.06, 1.03, 0.21, fireOrb, undefined, fireOrb, 2.3);
      addBox(body, 0.06, 0.05, 0.05, 0.06, 1.03, 0.21, fireOrb, undefined, fireOrb, 2.3);
      // Floating cinder orb on left hand
      addBox(body, 0.16, 0.16, 0.16, -0.34, 0.72, 0.18, fireOrb, undefined, fireOrb, 2.2);
      // Charred bone staff crowned with blazing fireball
      weaponPivot.position.set(0.3, 0.74, 0.12);
      addBox(weaponPivot, 0.07, 1.28, 0.07, 0, 0.16, 0.12, PALETTE.boneDark, hitCollector);
      addBox(weaponPivot, 0.22, 0.22, 0.22, 0, 0.86, 0.12, fireOrb, undefined, fireOrb, 2.5);
      addBox(weaponPivot, 0.12, 0.12, 0.12, 0, 1.04, 0.12, 0xffd166, undefined, 0xffd166, 2.5);
      break;
    }

    case 'skeleton_ghost': {
      // Friendly translucent spectral Skeleton Ghost — hovers above the graveyard, glowing cyan-emerald skull & wispy shroud
      const ghostMat = new THREE.MeshStandardMaterial({
        color: 0xc2fff2,
        emissive: 0x3ad9b6,
        emissiveIntensity: 0.95,
        transparent: true,
        opacity: 0.64,
        roughness: 0.35,
        flatShading: true,
      });
      const ghostCloakMat = new THREE.MeshStandardMaterial({
        color: 0x4bc4a8,
        emissive: 0x1d8a72,
        emissiveIntensity: 0.72,
        transparent: true,
        opacity: 0.46,
        roughness: 0.45,
        flatShading: true,
      });
      const addGhostBox = (
        parent: THREE.Object3D,
        w: number,
        h: number,
        d: number,
        x: number,
        y: number,
        z: number,
        mat: THREE.Material
      ): void => {
        const m = new THREE.Mesh(unitBoxGeo, mat);
        m.scale.set(w, h, d);
        m.position.set(x, y, z);
        parent.add(m);
      };

      // Ethereal wispy lower shroud (no legs — floats effortlessly!)
      addGhostBox(body, 0.36, 0.32, 0.24, 0, 0.44, 0, ghostCloakMat);
      addGhostBox(body, 0.24, 0.26, 0.18, 0, 0.22, -0.04, ghostCloakMat);
      addGhostBox(body, 0.12, 0.18, 0.12, -0.07, 0.08, -0.08, ghostCloakMat);
      addGhostBox(body, 0.1, 0.16, 0.1, 0.08, 0.1, -0.06, ghostCloakMat);

      // Spectral ribcage, hood & bright cyan-white glowing eye sockets
      addGhostBox(body, 0.42, 0.42, 0.24, 0, 0.78, 0, ghostMat);
      addGhostBox(body, 0.5, 0.14, 0.28, 0, 0.96, -0.02, ghostCloakMat);
      addGhostBox(body, 0.34, 0.34, 0.34, 0, 1.24, 0.02, ghostMat);
      addGhostBox(body, 0.4, 0.1, 0.4, 0, 1.42, -0.02, ghostCloakMat);
      addBox(body, 0.08, 0.07, 0.05, -0.08, 1.26, 0.19, 0xe8ffff, undefined, 0x7be8c4, 3.0);
      addBox(body, 0.08, 0.07, 0.05, 0.08, 1.26, 0.19, 0xe8ffff, undefined, 0x7be8c4, 3.0);

      // Floating spectral arms & glowing soul lantern wisp
      addGhostBox(body, 0.11, 0.34, 0.11, -0.3, 0.78, 0.06, ghostMat);
      weaponPivot.position.set(0.32, 0.82, 0.08);
      addGhostBox(weaponPivot, 0.11, 0.34, 0.11, 0, -0.1, 0.04, ghostMat);
      addBox(weaponPivot, 0.16, 0.16, 0.16, 0, 0.08, 0.16, 0x9cf0ff, undefined, 0x56f0c8, 2.8);
      break;
    }

    case 'ally_bat': {
      // Friendly Undead Horde Bat — sleek midnight-violet vampire bat with glowing emerald eyes & flapping wings!
      const batBody = 0x261d33;
      const batWing = 0x3b2c4f;
      addBox(body, 0.24, 0.22, 0.34, 0, 0.24, 0, batBody, hitCollector);
      addBox(body, 0.2, 0.18, 0.2, 0, 0.3, 0.2, batBody, hitCollector);
      // Pointed bat ears & tiny fangs
      addBox(body, 0.06, 0.14, 0.05, -0.08, 0.43, 0.18, batBody, hitCollector);
      addBox(body, 0.06, 0.14, 0.05, 0.08, 0.43, 0.18, batBody, hitCollector);
      addBox(body, 0.04, 0.05, 0.04, -0.04, 0.22, 0.31, PALETTE.bone, hitCollector);
      addBox(body, 0.04, 0.05, 0.04, 0.04, 0.22, 0.31, PALETTE.bone, hitCollector);
      // Glowing necrotic emerald eyes
      addBox(body, 0.05, 0.045, 0.04, -0.06, 0.32, 0.3, PALETTE.necroGlow, undefined, PALETTE.necroGlow, 2.8);
      addBox(body, 0.05, 0.045, 0.04, 0.06, 0.32, 0.3, PALETTE.necroGlow, undefined, PALETTE.necroGlow, 2.8);

      const lw = new THREE.Group();
      lw.position.set(-0.12, 0.28, 0.02);
      addBox(lw, 0.48, 0.05, 0.28, -0.24, 0, 0, batWing, hitCollector);
      addBox(lw, 0.28, 0.04, 0.18, -0.54, 0.03, -0.04, 0x1d1629, hitCollector);
      body.add(lw);
      leftWing = lw;

      const rw = new THREE.Group();
      rw.position.set(0.12, 0.28, 0.02);
      addBox(rw, 0.48, 0.05, 0.28, 0.24, 0, 0, batWing, hitCollector);
      addBox(rw, 0.28, 0.04, 0.18, 0.54, 0.03, -0.04, 0x1d1629, hitCollector);
      body.add(rw);
      rightWing = rw;
      break;
    }

    case 'lightning_eagle': {
      // Electrical Eagle Mini-Boss — huge crackling storm-feathered raptor with hooked golden beak & blazing cyan wingtips!
      const featherDark = 0x1f2b4d;
      const featherMid = 0x354b82;
      const stormArc = 0x8af0ff;
      addBox(body, 0.54, 0.42, 0.88, 0, 0.38, 0, featherDark, hitCollector);
      addBox(body, 0.44, 0.34, 0.62, 0, 0.32, 0.12, featherMid, hitCollector);
      // Tail feathers
      addBox(body, 0.46, 0.08, 0.44, 0, 0.36, -0.62, featherDark, hitCollector);
      addBox(body, 0.36, 0.06, 0.18, 0, 0.37, -0.86, stormArc, undefined, stormArc, 2.2);
      // Fierce eagle head, crest plumes & hooked golden beak
      addBox(body, 0.38, 0.36, 0.42, 0, 0.62, 0.46, 0xe8effa, hitCollector);
      addBox(body, 0.28, 0.12, 0.24, 0, 0.82, 0.36, stormArc, undefined, stormArc, 1.9);
      addBox(body, 0.14, 0.14, 0.26, 0, 0.56, 0.72, 0xffc83d, hitCollector);
      addBox(body, 0.1, 0.12, 0.1, 0, 0.48, 0.84, 0xd49b24, hitCollector);
      addBox(body, 0.08, 0.07, 0.06, -0.14, 0.66, 0.65, stormArc, undefined, stormArc, 3.0);
      addBox(body, 0.08, 0.07, 0.06, 0.14, 0.66, 0.65, stormArc, undefined, stormArc, 3.0);
      // Hanging golden talons
      addBox(leftLeg, 0.1, 0.28, 0.12, -0.16, 0.14, 0.06, 0xffc83d, hitCollector);
      addBox(rightLeg, 0.1, 0.28, 0.12, 0.16, 0.14, 0.06, 0xffc83d, hitCollector);

      // Massive articulated crackling wings!
      const lw = new THREE.Group();
      lw.position.set(-0.28, 0.48, 0.05);
      addBox(lw, 0.88, 0.1, 0.56, -0.44, 0, 0, featherMid, hitCollector);
      addBox(lw, 0.66, 0.08, 0.42, -1.16, 0.06, -0.08, featherDark, hitCollector);
      addBox(lw, 0.32, 0.07, 0.3, -1.58, 0.1, -0.14, stormArc, undefined, stormArc, 2.5);
      body.add(lw);
      leftWing = lw;

      const rw = new THREE.Group();
      rw.position.set(0.28, 0.48, 0.05);
      addBox(rw, 0.88, 0.1, 0.56, 0.44, 0, 0, featherMid, hitCollector);
      addBox(rw, 0.66, 0.08, 0.42, 1.16, 0.06, -0.08, featherDark, hitCollector);
      addBox(rw, 0.32, 0.07, 0.3, 1.58, 0.1, -0.14, stormArc, undefined, stormArc, 2.5);
      body.add(rw);
      rightWing = rw;
      break;
    }

    case 'bear_king':
    case 'ally_bear_king': {
      // Colossal Forest Bear King (or Zombified Bear King Lieutenant with decayed green-moss fur & blazing emerald eyes!)
      const isZombieBear = kind === 'ally_bear_king' || faction === 'player';
      const furMain = isZombieBear ? 0x3b4d38 : 0x4f321e;
      const furDark = isZombieBear ? 0x222d21 : 0x301d11;
      const snoutTan = isZombieBear ? 0x799175 : 0x8f6b4a;
      const eyeCol = isZombieBear ? PALETTE.necroGlow : 0xffd166;
      const eyeGlow = isZombieBear ? PALETTE.necroGlow : 0xffa826;
      if (isZombieBear) {
        const zAura = new THREE.Mesh(
          new THREE.RingGeometry(0.66, 0.86, 20),
          new THREE.MeshBasicMaterial({ color: PALETTE.necroGlow, transparent: true, opacity: 0.48, side: THREE.DoubleSide, depthWrite: false })
        );
        zAura.rotation.x = -Math.PI / 2;
        zAura.position.y = 0.03;
        root.add(zAura);
      }
      addBox(leftLeg, 0.28, 0.48, 0.34, -0.26, 0.24, 0, furDark, hitCollector);
      addBox(rightLeg, 0.28, 0.48, 0.34, 0.26, 0.24, 0, furDark, hitCollector);
      addBox(body, 0.86, 0.82, 0.72, 0, 0.84, 0, furMain, hitCollector);
      addBox(body, 0.62, 0.54, 0.76, 0, 0.78, 0.04, isZombieBear ? 0x526b4e : 0x6b472b, hitCollector);
      if (isZombieBear) {
        // Exposed pale bone ribs on zombified chest
        addBox(body, 0.42, 0.08, 0.78, 0, 0.9, 0.05, PALETTE.bone, hitCollector);
        addBox(body, 0.36, 0.08, 0.78, 0, 0.74, 0.05, PALETTE.bone, hitCollector);
      }
      // Gilded forest pauldrons & emerald royal cloak
      addBox(body, 0.3, 0.26, 0.38, -0.5, 1.14, 0, PALETTE.kingGold, hitCollector);
      addBox(body, 0.3, 0.26, 0.38, 0.5, 1.14, 0, PALETTE.kingGold, hitCollector);
      addBox(body, 0.76, 0.92, 0.12, 0, 0.78, -0.4, 0x1c592d, hitCollector);
      // Huge grizzly head, ears, roaring jaws & spiked Forest King Crown!
      addBox(body, 0.58, 0.52, 0.54, 0, 1.44, 0.12, furMain, hitCollector);
      addBox(body, 0.36, 0.28, 0.3, 0, 1.34, 0.42, snoutTan, hitCollector);
      addBox(body, 0.14, 0.1, 0.1, 0, 1.42, 0.56, 0x1a120d, hitCollector);
      addBox(body, 0.14, 0.16, 0.12, -0.24, 1.72, 0.08, furDark, hitCollector);
      addBox(body, 0.14, 0.16, 0.12, 0.24, 1.72, 0.08, furDark, hitCollector);
      addBox(body, 0.09, 0.08, 0.06, -0.15, 1.5, 0.39, eyeCol, undefined, eyeGlow, 2.7);
      addBox(body, 0.09, 0.08, 0.06, 0.15, 1.5, 0.39, eyeCol, undefined, eyeGlow, 2.7);
      addBossCrown(body, BOSS_CROWN_SPECS.squirrel_king!, {
        y: 1.72,
        z: 0.12,
        bandColor: PALETTE.kingGold,
        spireColor: 0xffe07a,
        gemColors: [0x62e688, 0xffb824, 0x62e688],
      });
      weaponPivot.position.set(0.54, 0.94, 0.14);
      addBox(weaponPivot, 0.24, 0.52, 0.28, 0, -0.16, 0.08, furDark, hitCollector);
      addBox(weaponPivot, 0.26, 0.08, 0.2, 0, -0.44, 0.18, PALETTE.bone, hitCollector);
      break;
    }

    case 'raccoon_king':
    case 'ally_raccoon_king': {
      // Forest Raccoon King (or Zombified Raccoon King Lieutenant with necrotic pale-green fur & emerald eyes!)
      const isZombieRaccoon = kind === 'ally_raccoon_king' || faction === 'player';
      const furGray = isZombieRaccoon ? 0x546b5c : 0x70747d;
      const furDark = isZombieRaccoon ? 0x1b2620 : 0x23252b;
      const furLight = isZombieRaccoon ? 0x9fc2a8 : 0xbec4cf;
      const rEyeCol = isZombieRaccoon ? PALETTE.necroGlow : 0xffd166;
      const rEyeGlow = isZombieRaccoon ? PALETTE.necroGlow : 0xffb824;
      if (isZombieRaccoon) {
        const zAura = new THREE.Mesh(
          new THREE.RingGeometry(0.54, 0.72, 20),
          new THREE.MeshBasicMaterial({ color: PALETTE.necroGlow, transparent: true, opacity: 0.48, side: THREE.DoubleSide, depthWrite: false })
        );
        zAura.rotation.x = -Math.PI / 2;
        zAura.position.y = 0.03;
        root.add(zAura);
      }
      addBox(leftLeg, 0.18, 0.34, 0.2, -0.16, 0.17, 0, furDark, hitCollector);
      addBox(rightLeg, 0.18, 0.34, 0.2, 0.16, 0.17, 0, furDark, hitCollector);
      addBox(body, 0.52, 0.56, 0.44, 0, 0.6, 0, furGray, hitCollector);
      addBox(body, 0.38, 0.42, 0.46, 0, 0.58, 0.04, furLight, hitCollector);
      // Bandit scarf & shoulder cape
      addBox(body, 0.58, 0.16, 0.48, 0, 0.86, 0.02, isZombieRaccoon ? 0x1f6e44 : 0x992434, hitCollector);
      // Pointed raccoon head with iconic black bandit eye-mask & glowing eyes!
      addBox(body, 0.46, 0.38, 0.42, 0, 1.12, 0.08, furGray, hitCollector);
      addBox(body, 0.48, 0.16, 0.14, 0, 1.14, 0.25, furDark, hitCollector);
      addBox(body, 0.26, 0.16, 0.24, 0, 1.03, 0.34, furLight, hitCollector);
      addBox(body, 0.09, 0.07, 0.08, 0, 1.07, 0.47, 0x111216, hitCollector);
      addBox(body, 0.11, 0.16, 0.09, -0.16, 1.36, 0.06, furGray, hitCollector);
      addBox(body, 0.11, 0.16, 0.09, 0.16, 1.36, 0.06, furGray, hitCollector);
      addBox(body, 0.08, 0.07, 0.05, -0.12, 1.15, 0.32, rEyeCol, undefined, rEyeGlow, 2.7);
      addBox(body, 0.08, 0.07, 0.05, 0.12, 1.15, 0.32, rEyeCol, undefined, rEyeGlow, 2.7);
      addBossCrown(body, BOSS_CROWN_SPECS.champion!, {
        y: 1.32,
        z: 0.08,
        bandColor: PALETTE.kingGold,
        spireColor: 0xffe484,
        gemColors: [0xff5252, 0xffd166],
      });
      // Iconic black-and-gray ringed bushy raccoon tail!
      addBox(body, 0.24, 0.22, 0.26, 0, 0.46, -0.34, furGray, hitCollector);
      addBox(body, 0.26, 0.24, 0.24, 0, 0.58, -0.54, furDark, hitCollector);
      addBox(body, 0.26, 0.24, 0.24, 0, 0.72, -0.72, furLight, hitCollector);
      addBox(body, 0.22, 0.22, 0.22, 0, 0.84, -0.88, furDark, hitCollector);
      // Glinting curved bandit blade
      weaponPivot.position.set(0.36, 0.72, 0.12);
      addBox(weaponPivot, 0.08, 0.68, 0.12, 0, 0.24, 0.18, PALETTE.steelBright, hitCollector);
      addBox(weaponPivot, 0.22, 0.07, 0.1, 0, -0.06, 0.18, PALETTE.kingGold, hitCollector);
      break;
    }

    case 'fire_elemental': {
      // Minecraft-Blaze-inspired hovering Fire Elemental: fiery core head, smoke column & spinning orbiting blaze rods!
      const blazeGold = 0xffb824;
      const blazeCore = 0xff5a18;
      const smokeCol = 0x2b1d1a;
      // Smoky central core pillar
      addBox(body, 0.28, 0.84, 0.28, 0, 0.62, 0, smokeCol, hitCollector);
      addBox(body, 0.34, 0.34, 0.34, 0, 0.72, 0, blazeCore, undefined, blazeCore, 2.0);
      // Iconic cubic fiery Blaze head with glowing yellow-white eyes & ember brow
      addBox(body, 0.52, 0.52, 0.52, 0, 1.32, 0, blazeGold, undefined, blazeCore, 1.65);
      addBox(body, 0.54, 0.12, 0.54, 0, 1.56, 0, 0xd4380c, undefined, 0xff4d14, 1.4);
      addBox(body, 0.12, 0.09, 0.06, -0.12, 1.34, 0.27, 0xfff8c4, undefined, 0xffe866, 3.2);
      addBox(body, 0.12, 0.09, 0.06, 0.12, 1.34, 0.27, 0xfff8c4, undefined, 0xffe866, 3.2);

      // Orbiting ring of 10 glowing vertical Blaze Rods in two staggered rings!
      const ring = new THREE.Group();
      ring.position.set(0, 0.75, 0);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        addBox(ring, 0.11, 0.62, 0.11, Math.cos(a) * 0.64, 0.18, Math.sin(a) * 0.64, blazeGold, undefined, blazeCore, 2.3);
      }
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        addBox(ring, 0.1, 0.52, 0.1, Math.cos(a) * 0.44, -0.26, Math.sin(a) * 0.44, 0xffd166, undefined, blazeGold, 2.4);
      }
      body.add(ring);
      orbitRing = ring;
      break;
    }

    case 'polar_bear': {
      // Aggressive Ice Polar Bear — snow-white & frost-blue arctic grizzly beast!
      const furWhite = 0xe6f0f7;
      const furIce = 0xb9d6e8;
      addBox(leftLeg, 0.24, 0.42, 0.3, -0.24, 0.21, 0, furIce, hitCollector);
      addBox(rightLeg, 0.24, 0.42, 0.3, 0.24, 0.21, 0, furIce, hitCollector);
      addBox(body, 0.78, 0.66, 0.88, 0, 0.68, 0, furWhite, hitCollector);
      addBox(body, 0.62, 0.28, 0.68, 0, 0.96, -0.05, furIce, hitCollector);
      // Arctic bear head, dark nose, ears & piercing frost-cyan eyes
      addBox(body, 0.48, 0.44, 0.48, 0, 0.96, 0.44, furWhite, hitCollector);
      addBox(body, 0.28, 0.22, 0.26, 0, 0.88, 0.7, furIce, hitCollector);
      addBox(body, 0.12, 0.09, 0.09, 0, 0.95, 0.83, 0x161c24, hitCollector);
      addBox(body, 0.12, 0.12, 0.1, -0.18, 1.2, 0.38, furWhite, hitCollector);
      addBox(body, 0.12, 0.12, 0.1, 0.18, 1.2, 0.38, furWhite, hitCollector);
      addBox(body, 0.08, 0.07, 0.05, -0.13, 1.02, 0.68, 0x7ce8ff, undefined, 0x7ce8ff, 2.4);
      addBox(body, 0.08, 0.07, 0.05, 0.13, 1.02, 0.68, 0x7ce8ff, undefined, 0x7ce8ff, 2.4);
      weaponPivot.position.set(0.46, 0.68, 0.26);
      addBox(weaponPivot, 0.22, 0.44, 0.24, 0, -0.14, 0.08, furIce, hitCollector);
      addBox(weaponPivot, 0.22, 0.07, 0.18, 0, -0.38, 0.16, 0x7ce8ff, undefined, 0x7ce8ff, 1.5);
      break;
    }

    case 'yeti': {
      // Towering Frost Yeti Mini-Boss — hunched abominable snow titan with curved horns, icicle shoulders & frost fists!
      const yetiWhite = 0xdcebf7;
      const yetiSlate = 0x7e99b3;
      const yetiFace = 0x4b637a;
      const iceCrystal = 0x7ce8ff;
      addBox(leftLeg, 0.3, 0.54, 0.34, -0.28, 0.27, 0, yetiSlate, hitCollector);
      addBox(rightLeg, 0.3, 0.54, 0.34, 0.28, 0.27, 0, yetiSlate, hitCollector);
      addBox(body, 0.96, 0.92, 0.68, 0, 0.96, 0, yetiWhite, hitCollector);
      addBox(body, 0.72, 0.58, 0.72, 0, 0.9, 0.04, yetiSlate, hitCollector);
      // Jagged ice spires erupting from Yeti's broad shoulders
      addBox(body, 0.16, 0.52, 0.16, -0.52, 1.48, -0.05, iceCrystal, undefined, iceCrystal, 1.9);
      addBox(body, 0.16, 0.56, 0.16, 0.52, 1.5, -0.05, iceCrystal, undefined, iceCrystal, 1.9);
      // Fierce browed Yeti head & curved glacial horns
      addBox(body, 0.56, 0.52, 0.5, 0, 1.56, 0.1, yetiWhite, hitCollector);
      addBox(body, 0.42, 0.3, 0.14, 0, 1.52, 0.32, yetiFace, hitCollector);
      addBox(body, 0.1, 0.08, 0.06, -0.12, 1.58, 0.39, 0x9ef4ff, undefined, 0x7ce8ff, 2.8);
      addBox(body, 0.1, 0.08, 0.06, 0.12, 1.58, 0.39, 0x9ef4ff, undefined, 0x7ce8ff, 2.8);
      addBox(body, 0.12, 0.34, 0.12, -0.32, 1.82, 0.12, 0x5c7288, hitCollector);
      addBox(body, 0.12, 0.34, 0.12, 0.32, 1.82, 0.12, 0x5c7288, hitCollector);
      // Left massive arm + right frost-hammer arm
      addBox(body, 0.28, 0.78, 0.28, -0.62, 0.88, 0.1, yetiWhite, hitCollector);
      weaponPivot.position.set(0.62, 1.12, 0.1);
      addBox(weaponPivot, 0.3, 0.78, 0.3, 0, -0.28, 0.08, yetiWhite, hitCollector);
      addBox(weaponPivot, 0.38, 0.34, 0.38, 0, -0.66, 0.14, iceCrystal, undefined, iceCrystal, 1.8);
      break;
    }

    case 'apprentice_fire':
    case 'apprentice_ice':
    case 'apprentice_lightning': {
      // Hooded Cultist Mage Apprentice lieutenant in dark elemental robes!
      const robeCol =
        kind === 'apprentice_fire'
          ? 0x2b1414
          : kind === 'apprentice_ice'
            ? 0x132230
            : 0x1d1630;
      const trimCol =
        kind === 'apprentice_fire'
          ? 0x8f2818
          : kind === 'apprentice_ice'
            ? 0x2a698a
            : 0x5c368f;
      const glowCol =
        kind === 'apprentice_fire'
          ? 0xff6b24
          : kind === 'apprentice_ice'
            ? 0x70e4ff
            : 0xb982ff;

      const aura = new THREE.Mesh(
        new THREE.RingGeometry(0.46, 0.6, 18),
        new THREE.MeshBasicMaterial({
          color: glowCol,
          transparent: true,
          opacity: 0.45,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      aura.rotation.x = -Math.PI / 2;
      aura.position.y = 0.03;
      root.add(aura);

      addBox(leftLeg, 0.16, 0.3, 0.18, -0.12, 0.15, 0, robeCol, hitCollector);
      addBox(rightLeg, 0.16, 0.3, 0.18, 0.12, 0.15, 0, robeCol, hitCollector);
      // Long cultist robe + ceremonial elemental stole & wide shoulders
      addBox(body, 0.52, 0.72, 0.38, 0, 0.6, 0, robeCol, hitCollector);
      addBox(body, 0.18, 0.68, 0.41, 0, 0.6, 0.01, trimCol, hitCollector);
      addBox(body, 0.58, 0.18, 0.4, 0, 0.88, 0, trimCol, hitCollector);
      // Pointed dark cultist cowl hood + shadowed face + glowing elemental eyes
      addBox(body, 0.4, 0.38, 0.42, 0, 1.16, -0.02, robeCol, hitCollector);
      addBox(body, 0.24, 0.22, 0.28, 0, 1.42, -0.06, robeCol, hitCollector);
      addBox(body, 0.26, 0.22, 0.12, 0, 1.14, 0.16, 0x0b090e, hitCollector);
      addBox(body, 0.07, 0.05, 0.05, -0.07, 1.16, 0.23, glowCol, undefined, glowCol, 2.5);
      addBox(body, 0.07, 0.05, 0.05, 0.07, 1.16, 0.23, glowCol, undefined, glowCol, 2.5);
      // Floating elemental focus gem near left hand
      addBox(body, 0.16, 0.16, 0.16, -0.38, 0.74, 0.2, glowCol, undefined, glowCol, 2.2);
      // Tall cultist staff with glowing elemental crystal
      weaponPivot.position.set(0.36, 0.76, 0.12);
      addBox(weaponPivot, 0.08, 1.38, 0.08, 0, 0.16, 0.14, PALETTE.woodDark, hitCollector);
      addBox(weaponPivot, 0.22, 0.1, 0.18, 0, 0.78, 0.14, trimCol, hitCollector);
      addBox(weaponPivot, 0.2, 0.26, 0.2, 0, 0.96, 0.14, glowCol, undefined, glowCol, 2.5);
      break;
    }

    case 'golem_clay':
    case 'golem_stone':
    case 'golem_blood': {
      const base =
        kind === 'golem_clay'
          ? PALETTE.clayBase
          : kind === 'golem_stone'
            ? PALETTE.stoneGolem
            : PALETTE.bloodBase;
      const dark =
        kind === 'golem_clay'
          ? PALETTE.clayDark
          : kind === 'golem_stone'
            ? PALETTE.stoneGolemMoss
            : PALETTE.bloodDark;
      const glow =
        kind === 'golem_clay'
          ? PALETTE.clayGlow
          : kind === 'golem_stone'
            ? PALETTE.stoneGlow
            : PALETTE.bloodGlow;

      // Hulking legs
      addBox(leftLeg, 0.28, 0.42, 0.3, -0.22, 0.21, 0, dark, hitCollector);
      addBox(rightLeg, 0.28, 0.42, 0.3, 0.22, 0.21, 0, dark, hitCollector);
      // Massive chest & broad shoulders
      addBox(body, 0.78, 0.72, 0.54, 0, 0.78, 0, base, hitCollector);
      addBox(body, 0.34, 0.36, 0.42, -0.5, 0.96, 0, dark, hitCollector);
      addBox(body, 0.34, 0.36, 0.42, 0.5, 0.96, 0, dark, hitCollector);
      // Glowing rune core
      addBox(body, 0.24, 0.24, 0.12, 0, 0.82, 0.26, glow, undefined, glow, 2.2);
      // Blocky head
      addBox(body, 0.38, 0.34, 0.36, 0, 1.28, 0.04, base, hitCollector);
      addBox(body, 0.2, 0.06, 0.06, 0, 1.3, 0.22, glow, undefined, glow, 2.0);
      // Heavy smashing arms
      addBox(body, 0.26, 0.6, 0.28, -0.52, 0.54, 0.14, base, hitCollector);
      weaponPivot.position.set(0.52, 0.76, 0.14);
      addBox(weaponPivot, 0.28, 0.66, 0.32, 0, -0.22, 0.12, base, hitCollector);
      addBox(weaponPivot, 0.32, 0.22, 0.34, 0, -0.46, 0.16, dark, hitCollector);
      break;
    }

    case 'militia': {
      addBox(leftLeg, 0.13, 0.34, 0.14, -0.11, 0.17, 0, PALETTE.militiaPants, hitCollector);
      addBox(rightLeg, 0.13, 0.34, 0.14, 0.11, 0.17, 0, PALETTE.militiaPants, hitCollector);
      addBox(body, 0.42, 0.5, 0.28, 0, 0.6, 0, PALETTE.militiaTunic, hitCollector);
      addBox(body, 0.28, 0.28, 0.28, 0, 1.0, 0, PALETTE.skinMuted, hitCollector);
      // Cloth cap
      addBox(body, 0.32, 0.12, 0.32, 0, 1.16, 0, PALETTE.woodDark, hitCollector);
      // Pitchfork / spear
      weaponPivot.position.set(0.28, 0.68, 0.1);
      addBox(weaponPivot, 0.06, 1.05, 0.06, 0, 0.22, 0.16, PALETTE.woodMuted, hitCollector);
      addBox(weaponPivot, 0.22, 0.18, 0.06, 0, 0.74, 0.16, PALETTE.steel, hitCollector);
      break;
    }

    case 'archer': {
      addBox(leftLeg, 0.13, 0.34, 0.14, -0.1, 0.17, 0, PALETTE.woodDark, hitCollector);
      addBox(rightLeg, 0.13, 0.34, 0.14, 0.1, 0.17, 0, PALETTE.woodDark, hitCollector);
      // Muted forest ranger cloak & quiver
      addBox(body, 0.4, 0.52, 0.26, 0, 0.6, 0, 0x2f4d32, hitCollector);
      addBox(body, 0.16, 0.44, 0.14, -0.1, 0.66, -0.18, PALETTE.woodMuted, hitCollector);
      addBox(body, 0.3, 0.3, 0.3, 0, 1.02, 0, 0x253d28, hitCollector);
      addBox(body, 0.22, 0.2, 0.14, 0, 1.0, 0.12, PALETTE.skinMuted, hitCollector);
      // Longbow
      weaponPivot.position.set(0.26, 0.7, 0.14);
      addBox(weaponPivot, 0.07, 0.96, 0.08, 0, 0.04, 0.2, PALETTE.woodMuted, hitCollector);
      addBox(weaponPivot, 0.05, 0.16, 0.22, 0, 0.46, 0.12, PALETTE.woodDark, hitCollector);
      addBox(weaponPivot, 0.05, 0.16, 0.22, 0, -0.38, 0.12, PALETTE.woodDark, hitCollector);
      break;
    }

    case 'crossbowman': {
      addBox(leftLeg, 0.15, 0.34, 0.16, -0.12, 0.17, 0, PALETTE.ironDark, hitCollector);
      addBox(rightLeg, 0.15, 0.34, 0.16, 0.12, 0.17, 0, PALETTE.ironDark, hitCollector);
      // Garrison half-plate & burgundy tabard
      addBox(body, 0.48, 0.54, 0.32, 0, 0.62, 0, 0x5c2628, hitCollector);
      addBox(body, 0.52, 0.18, 0.34, 0, 0.82, 0, PALETTE.knightSteel, hitCollector);
      // Kettle steel helm
      addBox(body, 0.28, 0.26, 0.28, 0, 1.02, 0, PALETTE.skinMuted, hitCollector);
      addBox(body, 0.44, 0.12, 0.44, 0, 1.16, 0, PALETTE.steelBright, hitCollector);
      addBox(body, 0.3, 0.12, 0.3, 0, 1.24, 0, PALETTE.knightSteel, hitCollector);
      // Heavy iron crossbow
      weaponPivot.position.set(0.24, 0.68, 0.18);
      addBox(weaponPivot, 0.12, 0.12, 0.72, 0, 0, 0.24, PALETTE.woodDark, hitCollector);
      addBox(weaponPivot, 0.72, 0.08, 0.12, 0, 0.04, 0.46, PALETTE.steelBright, hitCollector);
      addBox(weaponPivot, 0.05, 0.05, 0.45, 0, 0.08, 0.32, PALETTE.knightTrim, undefined, PALETTE.knightTrim, 0.8);
      break;
    }

    case 'giant': {
      // Towering elite giant brute with iron-banded hide armor & massive spiked war-club
      addBox(leftLeg, 0.3, 0.48, 0.32, -0.24, 0.24, 0, 0x3b3532, hitCollector);
      addBox(rightLeg, 0.3, 0.48, 0.32, 0.24, 0.24, 0, 0x3b3532, hitCollector);
      addBox(body, 0.84, 0.78, 0.56, 0, 0.84, 0, 0x7a6b62, hitCollector);
      // Iron harness & spiked shoulder pauldrons
      addBox(body, 0.88, 0.24, 0.6, 0, 0.68, 0, PALETTE.ironDark, hitCollector);
      addBox(body, 0.34, 0.3, 0.4, -0.52, 1.12, 0, PALETTE.ironDark, hitCollector);
      addBox(body, 0.34, 0.3, 0.4, 0.52, 1.12, 0, PALETTE.ironDark, hitCollector);
      addBox(body, 0.1, 0.22, 0.1, -0.58, 1.32, 0, PALETTE.bone, hitCollector);
      addBox(body, 0.1, 0.22, 0.1, 0.58, 1.32, 0, PALETTE.bone, hitCollector);
      // Heavy brutish head with iron brow & angry amber eyes
      addBox(body, 0.42, 0.38, 0.4, 0, 1.4, 0.04, 0x87776d, hitCollector);
      addBox(body, 0.44, 0.12, 0.42, 0, 1.56, 0.04, PALETTE.ironDark, hitCollector);
      addBox(body, 0.07, 0.05, 0.05, -0.1, 1.42, 0.24, 0xffaa33, undefined, 0xffaa33, 1.8);
      addBox(body, 0.07, 0.05, 0.05, 0.1, 1.42, 0.24, 0xffaa33, undefined, 0xffaa33, 1.8);
      // Left bulky arm
      addBox(body, 0.26, 0.62, 0.28, -0.54, 0.68, 0.12, 0x7a6b62, hitCollector);
      // Right arm wielding massive spiked war-club
      weaponPivot.position.set(0.54, 0.88, 0.12);
      addBox(weaponPivot, 0.24, 0.52, 0.24, 0, -0.18, 0.1, 0x7a6b62, hitCollector);
      addBox(weaponPivot, 0.16, 1.35, 0.16, 0, 0.32, 0.24, PALETTE.woodDark, hitCollector);
      addBox(weaponPivot, 0.36, 0.56, 0.36, 0, 0.82, 0.24, PALETTE.woodMuted, hitCollector);
      addBox(weaponPivot, 0.44, 0.12, 0.44, 0, 0.86, 0.24, PALETTE.steel, hitCollector);
      break;
    }

    case 'bear': {
      // Wild Dire Forest Bear mini-boss — hulking quadruped/rearing grizzly with amber eyes & heavy claws
      const furDark = 0x3b2618;
      const furMid = 0x573822;
      const furSnout = 0x7a563b;

      const wildAura = new THREE.Mesh(
        new THREE.RingGeometry(0.62, 0.78, 18),
        new THREE.MeshBasicMaterial({
          color: 0xd98a36,
          transparent: true,
          opacity: 0.48,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      wildAura.rotation.x = -Math.PI / 2;
      wildAura.position.y = 0.03;
      root.add(wildAura);

      // Thick legs
      addBox(leftLeg, 0.28, 0.44, 0.34, -0.32, 0.22, -0.12, furDark, hitCollector);
      addBox(rightLeg, 0.28, 0.44, 0.34, 0.32, 0.22, -0.12, furDark, hitCollector);
      // Massive hunched bear torso & shaggy back hump
      addBox(body, 0.84, 0.66, 1.12, 0, 0.62, 0, furMid, hitCollector);
      addBox(body, 0.76, 0.36, 0.64, 0, 0.98, 0.16, furDark, hitCollector);
      // Stubby tail
      addBox(body, 0.22, 0.2, 0.22, 0, 0.64, -0.62, furDark, hitCollector);
      // Broad bear head, ears, snout & glowing feral eyes
      addBox(body, 0.54, 0.46, 0.48, 0, 0.88, 0.66, furMid, hitCollector);
      addBox(body, 0.32, 0.24, 0.3, 0, 0.76, 0.94, furSnout, hitCollector);
      addBox(body, 0.14, 0.14, 0.1, -0.22, 1.14, 0.6, furDark, hitCollector);
      addBox(body, 0.14, 0.14, 0.1, 0.22, 1.14, 0.6, furDark, hitCollector);
      addBox(body, 0.08, 0.06, 0.06, -0.14, 0.94, 0.9, 0xffaa2b, undefined, 0xffaa2b, 2.2);
      addBox(body, 0.08, 0.06, 0.06, 0.14, 0.94, 0.9, 0xffaa2b, undefined, 0xffaa2b, 2.2);
      // Heavy slashing forepaws (animated via weaponPivot!)
      addBox(body, 0.26, 0.46, 0.32, -0.44, 0.26, 0.38, furDark, hitCollector);
      weaponPivot.position.set(0.44, 0.56, 0.38);
      addBox(weaponPivot, 0.28, 0.5, 0.34, 0, -0.22, 0.06, furDark, hitCollector);
      addBox(weaponPivot, 0.3, 0.08, 0.18, 0, -0.44, 0.24, PALETTE.bone, hitCollector);
      break;
    }

    case 'squirrel': {
      // Agile woodland ambusher — compact chestnut body, light tan belly, twitchy ears, amber/emerald eyes & bushy curled tail
      const isAllySq = faction === 'player';
      const furMain = isAllySq ? 0x6f4328 : 0x9c4620;
      const furDark = isAllySq ? 0x3b2419 : 0x6e2e14;
      const furHighlight = isAllySq ? 0x8e5d38 : 0xba5b2d;
      const bellyTan = isAllySq ? 0xc2d4b8 : 0xdcc096;
      const sqEyeColor = isAllySq ? PALETTE.necroGlow : 0xffb824;

      if (isAllySq) {
        // Spectral emerald collar marking allied canopy squirrels
        addBox(body, 0.34, 0.08, 0.32, 0, 0.42, 0.16, 0x2c9e5b, undefined, PALETTE.necroGlow, 1.3);
      }

      // Agile crouched hind legs & tiny paws
      addBox(leftLeg, 0.14, 0.22, 0.2, -0.15, 0.11, -0.06, furDark, hitCollector);
      addBox(leftLeg, 0.12, 0.07, 0.18, -0.15, 0.04, 0.06, furMain, hitCollector);
      addBox(rightLeg, 0.14, 0.22, 0.2, 0.15, 0.11, -0.06, furDark, hitCollector);
      addBox(rightLeg, 0.12, 0.07, 0.18, 0.15, 0.04, 0.06, furMain, hitCollector);

      // Compact hunched chestnut torso & light tan belly
      addBox(body, 0.36, 0.32, 0.52, 0, 0.3, 0, furMain, hitCollector);
      addBox(body, 0.28, 0.14, 0.42, 0, 0.2, 0.05, bellyTan, hitCollector);
      addBox(body, 0.3, 0.14, 0.28, 0, 0.44, -0.04, furHighlight, hitCollector);

      // Left tiny forepaw
      addBox(body, 0.1, 0.18, 0.12, -0.18, 0.18, 0.22, furDark, hitCollector);

      // Head, tan cheeks/snout, twitchy pointed ears & fierce glowing amber eyes
      addBox(body, 0.3, 0.26, 0.3, 0, 0.48, 0.28, furMain, hitCollector);
      addBox(body, 0.22, 0.14, 0.18, 0, 0.42, 0.42, bellyTan, hitCollector);
      addBox(body, 0.08, 0.06, 0.06, 0, 0.45, 0.52, 0x1c120e, hitCollector);
      // Pointed twitchy upright ears (base + dark pointed tips)
      addBox(body, 0.09, 0.15, 0.08, -0.11, 0.66, 0.24, furMain, hitCollector);
      addBox(body, 0.06, 0.1, 0.06, -0.12, 0.76, 0.24, furDark, hitCollector);
      addBox(body, 0.09, 0.15, 0.08, 0.11, 0.66, 0.24, furMain, hitCollector);
      addBox(body, 0.06, 0.1, 0.06, 0.12, 0.76, 0.24, furDark, hitCollector);
      // Glowing fierce eyes (amber for hostile, emerald necrotic glow for recruited allied squirrels)
      addBox(body, 0.06, 0.06, 0.05, -0.1, 0.52, 0.42, sqEyeColor, undefined, sqEyeColor, 2.3);
      addBox(body, 0.06, 0.06, 0.05, 0.1, 0.52, 0.42, sqEyeColor, undefined, sqEyeColor, 2.3);

      // Large curved upward bushy voxel tail (classic S-curve silhouette!)
      addBox(body, 0.22, 0.22, 0.24, 0, 0.34, -0.34, furDark, hitCollector);
      addBox(body, 0.28, 0.3, 0.26, 0, 0.54, -0.46, furMain, hitCollector);
      addBox(body, 0.34, 0.36, 0.3, 0, 0.82, -0.48, furHighlight, hitCollector);
      addBox(body, 0.3, 0.28, 0.32, 0, 1.06, -0.32, furMain, hitCollector);
      addBox(body, 0.22, 0.18, 0.24, 0, 1.14, -0.14, furHighlight, hitCollector);

      // Slashing right forepaw & tiny sharp claws in weaponPivot
      weaponPivot.position.set(0.18, 0.32, 0.22);
      addBox(weaponPivot, 0.11, 0.2, 0.14, 0, -0.08, 0.04, furDark, hitCollector);
      addBox(weaponPivot, 0.12, 0.05, 0.1, 0, -0.17, 0.12, PALETTE.bone, hitCollector);
      break;
    }

    case 'squirrel_king':
    case 'ally_squirrel_king': {
      // Colossal Bear-Riding Sovereign Squirrel King!
      // Articulated 4-legged War-Bear Mount + Large-Headed Bearded Squirrel Monarch seated in the saddle!
      const isAllyKing = kind === 'ally_squirrel_king' || faction === 'player';
      const bearFur = isAllyKing ? 0x3b2a22 : 0x59361e;
      const bearDark = isAllyKing ? 0x241914 : 0x382010;
      const bearSnout = isAllyKing ? 0x6f5e4f : 0x8f6b4a;
      const furMain = isAllyKing ? 0x764526 : 0x9c4620;
      const furDark = isAllyKing ? 0x3b2216 : 0x5e2510;
      const furGold = 0xdba038;
      const bellyCream = isAllyKing ? 0xcfdcc4 : 0xe8cfa4;
      const capeGreen = isAllyKing ? 0x1e7d45 : 0x1f5c2e;
      const eyeGlow = isAllyKing ? PALETTE.necroGlow : 0xffd166;
      const auraColor = isAllyKing ? PALETTE.necroGlow : 0xffb824;

      const kingAura = new THREE.Mesh(
        new THREE.RingGeometry(0.76, 0.98, 24),
        new THREE.MeshBasicMaterial({
          color: auraColor,
          transparent: true,
          opacity: 0.56,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      kingAura.rotation.x = -Math.PI / 2;
      kingAura.position.y = 0.03;
      root.add(kingAura);

      // 4 Articulated War-Bear Legs!
      const bFL = new THREE.Group();
      bFL.position.set(-0.34, 0.48, 0.42);
      addBox(bFL, 0.24, 0.48, 0.26, 0, -0.24, 0, bearDark, hitCollector);
      addBox(bFL, 0.26, 0.1, 0.3, 0, -0.44, 0.06, 0x241810, hitCollector);
      body.add(bFL);

      const bFR = new THREE.Group();
      bFR.position.set(0.34, 0.48, 0.42);
      addBox(bFR, 0.24, 0.48, 0.26, 0, -0.24, 0, bearDark, hitCollector);
      addBox(bFR, 0.26, 0.1, 0.3, 0, -0.44, 0.06, 0x241810, hitCollector);
      body.add(bFR);

      const bBL = new THREE.Group();
      bBL.position.set(-0.34, 0.48, -0.44);
      addBox(bBL, 0.26, 0.48, 0.28, 0, -0.24, 0, bearDark, hitCollector);
      addBox(bBL, 0.26, 0.1, 0.3, 0, -0.44, 0.05, 0x241810, hitCollector);
      body.add(bBL);

      const bBR = new THREE.Group();
      bBR.position.set(0.34, 0.48, -0.44);
      addBox(bBR, 0.26, 0.48, 0.28, 0, -0.24, 0, bearDark, hitCollector);
      addBox(bBR, 0.26, 0.1, 0.3, 0, -0.44, 0.05, 0x241810, hitCollector);
      body.add(bBR);
      mountLegs = [bFL, bFR, bBL, bBR];

      // Hulking War-Bear Torso, Armored Saddle & Harness
      addBox(body, 0.86, 0.62, 1.18, 0, 0.66, 0, bearFur, hitCollector);
      addBox(body, 0.9, 0.18, 0.64, 0, 0.92, -0.04, isAllyKing ? 0x1d6b3c : 0x6b2814, hitCollector);
      addBox(body, 0.72, 0.14, 0.54, 0, 1.0, -0.06, furGold, hitCollector);

      // Articulated War-Bear Head, Snout, Ears & Glowing Eyes
      const bearHead = new THREE.Group();
      bearHead.position.set(0, 0.82, 0.68);
      addBox(bearHead, 0.56, 0.48, 0.48, 0, 0, 0.1, bearFur, hitCollector);
      addBox(bearHead, 0.34, 0.24, 0.28, 0, -0.08, 0.38, bearSnout, hitCollector);
      addBox(bearHead, 0.14, 0.1, 0.1, 0, -0.02, 0.52, 0x17100c, hitCollector);
      addBox(bearHead, 0.14, 0.14, 0.1, -0.22, 0.26, 0.06, bearDark, hitCollector);
      addBox(bearHead, 0.14, 0.14, 0.1, 0.22, 0.26, 0.06, bearDark, hitCollector);
      addBox(bearHead, 0.09, 0.07, 0.06, -0.14, 0.06, 0.34, eyeGlow, undefined, auraColor, 2.2);
      addBox(bearHead, 0.09, 0.07, 0.06, 0.14, 0.06, 0.34, eyeGlow, undefined, auraColor, 2.2);
      body.add(bearHead);
      mountHead = bearHead;

      // Large-Headed, Bearded Sovereign Squirrel King Rider seated atop the War-Bear!
      const rider = new THREE.Group();
      rider.position.set(0, 1.02, -0.02);
      body.add(rider);
      riderGroup = rider;

      // Squirrel King torso, golden chestplate, cream belly & emerald cape
      addBox(rider, 0.46, 0.44, 0.44, 0, 0.28, 0, furMain, hitCollector);
      addBox(rider, 0.34, 0.32, 0.42, 0, 0.24, 0.06, bellyCream, hitCollector);
      addBox(rider, 0.52, 0.14, 0.48, 0, 0.44, 0.02, furGold, hitCollector);
      addBox(rider, 0.5, 0.62, 0.1, 0, 0.24, -0.28, capeGreen, hitCollector);

      // LARGE Royal Squirrel Head + Full Sculpted Royal Beard + Golden Acorn Coronet Crown!
      addBox(rider, 0.56, 0.5, 0.5, 0, 0.78, 0.08, furMain, hitCollector);
      addBox(rider, 0.4, 0.22, 0.26, 0, 0.68, 0.32, bellyCream, hitCollector);
      addBox(rider, 0.12, 0.09, 0.09, 0, 0.74, 0.46, 0x1c120e, hitCollector);
      // Full Flowing Royal Squirrel Beard & Mustache!
      addBox(rider, 0.44, 0.14, 0.22, 0, 0.6, 0.34, 0xe8dec5, hitCollector);
      addBox(rider, 0.36, 0.28, 0.2, 0, 0.44, 0.32, 0xd9ccb0, hitCollector);
      addBox(rider, 0.24, 0.18, 0.16, 0, 0.26, 0.3, 0xc7b897, hitCollector);
      // Tall pointed squirrel ears & blazing eyes
      addBox(rider, 0.13, 0.24, 0.11, -0.22, 1.08, 0.06, furMain, hitCollector);
      addBox(rider, 0.13, 0.24, 0.11, 0.22, 1.08, 0.06, furMain, hitCollector);
      addBox(rider, 0.1, 0.08, 0.06, -0.15, 0.84, 0.34, eyeGlow, undefined, auraColor, 2.7);
      addBox(rider, 0.1, 0.08, 0.06, 0.15, 0.84, 0.34, eyeGlow, undefined, auraColor, 2.7);
      addBossCrown(rider, BOSS_CROWN_SPECS.squirrel_king!, {
        y: 1.05,
        z: 0.08,
        bandColor: furGold,
        spireColor: 0xffe478,
        gemColors: [0xffb824, 0x8df078, 0xffd166],
      });

      // Massive towering golden-tipped bushy royal squirrel tail curving behind the saddle!
      addBox(rider, 0.3, 0.3, 0.3, 0, 0.28, -0.38, furDark, hitCollector);
      addBox(rider, 0.42, 0.44, 0.36, 0, 0.58, -0.52, furMain, hitCollector);
      addBox(rider, 0.48, 0.52, 0.42, 0, 0.96, -0.5, 0xc76832, hitCollector);
      addBox(rider, 0.42, 0.38, 0.44, 0, 1.28, -0.28, furGold, undefined, 0xffaa22, 0.45);

      // Golden Acorn Scepter / War-Mace in weaponPivot (mounted at rider's shoulder height)
      weaponPivot.position.set(0.38, 1.48, 0.14);
      addBox(weaponPivot, 0.09, 1.22, 0.09, 0, 0.24, 0.16, PALETTE.woodDark, hitCollector);
      addBox(weaponPivot, 0.32, 0.34, 0.32, 0, 0.88, 0.16, 0xffb824, undefined, 0xffaa22, 2.0);
      addBox(weaponPivot, 0.38, 0.14, 0.38, 0, 1.06, 0.16, furDark, hitCollector);
      break;
    }

    case 'bat': {
      // Arcane Temple Flying Cave Bat — dark obsidian-violet fur, pointed ears, fangs & flapping wings
      const batDark = 0x241933;
      const batWing = 0x3b2654;
      const eyeRed = 0xff3b7a;

      addBox(body, 0.32, 0.34, 0.42, 0, 0.45, 0, batDark, hitCollector);
      // Head, oversized ears, tiny white fangs & glowing magenta eyes
      addBox(body, 0.26, 0.24, 0.28, 0, 0.56, 0.22, batDark, hitCollector);
      addBox(body, 0.08, 0.22, 0.06, -0.11, 0.76, 0.18, batWing, hitCollector);
      addBox(body, 0.08, 0.22, 0.06, 0.11, 0.76, 0.18, batWing, hitCollector);
      addBox(body, 0.06, 0.05, 0.05, -0.08, 0.58, 0.36, eyeRed, undefined, eyeRed, 2.4);
      addBox(body, 0.06, 0.05, 0.05, 0.08, 0.58, 0.36, eyeRed, undefined, eyeRed, 2.4);
      addBox(body, 0.04, 0.08, 0.04, -0.05, 0.44, 0.36, PALETTE.bone, hitCollector);
      addBox(body, 0.04, 0.08, 0.04, 0.05, 0.44, 0.36, PALETTE.bone, hitCollector);

      // Articulated flapping bat wings
      const lw = new THREE.Group();
      lw.position.set(-0.16, 0.5, 0);
      addBox(lw, 0.58, 0.06, 0.36, -0.28, 0.04, -0.02, batWing, hitCollector);
      addBox(lw, 0.46, 0.05, 0.26, -0.72, 0.08, -0.08, batDark, hitCollector);
      body.add(lw);
      leftWing = lw;

      const rw = new THREE.Group();
      rw.position.set(0.16, 0.5, 0);
      addBox(rw, 0.58, 0.06, 0.36, 0.28, 0.04, -0.02, batWing, hitCollector);
      addBox(rw, 0.46, 0.05, 0.26, 0.72, 0.08, -0.08, batDark, hitCollector);
      body.add(rw);
      rightWing = rw;
      break;
    }

    case 'flying_demon': {
      // Mountain Flying Demon / Gargoyle — horned crimson-obsidian torso, glowing chest rune & wide bat wings
      const demonSkin = 0x5c181d;
      const demonDark = 0x261218;
      const demonGlow = 0xff6b24;

      addBox(leftLeg, 0.14, 0.34, 0.16, -0.14, 0.18, -0.06, demonDark, hitCollector);
      addBox(rightLeg, 0.14, 0.34, 0.16, 0.14, 0.18, -0.06, demonDark, hitCollector);
      // Muscular winged torso + glowing hellfire core
      addBox(body, 0.52, 0.58, 0.36, 0, 0.64, 0, demonSkin, hitCollector);
      addBox(body, 0.22, 0.22, 0.1, 0, 0.66, 0.18, demonGlow, undefined, demonGlow, 2.3);
      // Spiked tail
      addBox(body, 0.12, 0.12, 0.52, 0, 0.42, -0.36, demonDark, hitCollector);
      addBox(body, 0.18, 0.12, 0.18, 0, 0.42, -0.64, demonGlow, undefined, demonGlow, 1.8);
      // Horned demonic head & glowing ember eyes
      addBox(body, 0.34, 0.32, 0.34, 0, 1.1, 0.06, demonSkin, hitCollector);
      addBox(body, 0.09, 0.26, 0.09, -0.18, 1.32, 0.0, PALETTE.bone, hitCollector);
      addBox(body, 0.09, 0.26, 0.09, 0.18, 1.32, 0.0, PALETTE.bone, hitCollector);
      addBox(body, 0.07, 0.05, 0.05, -0.09, 1.12, 0.24, demonGlow, undefined, demonGlow, 2.5);
      addBox(body, 0.07, 0.05, 0.05, 0.09, 1.12, 0.24, demonGlow, undefined, demonGlow, 2.5);
      // Clawed arms
      addBox(body, 0.16, 0.42, 0.18, -0.36, 0.64, 0.12, demonDark, hitCollector);
      weaponPivot.position.set(0.36, 0.72, 0.14);
      addBox(weaponPivot, 0.18, 0.44, 0.2, 0, -0.14, 0.08, demonDark, hitCollector);
      addBox(weaponPivot, 0.16, 0.16, 0.16, 0, -0.34, 0.18, demonGlow, undefined, demonGlow, 2.2);

      // Wide articulated demon wings
      const lw = new THREE.Group();
      lw.position.set(-0.26, 0.84, -0.1);
      addBox(lw, 0.86, 0.09, 0.52, -0.42, 0.14, -0.06, demonDark, hitCollector);
      addBox(lw, 0.72, 0.07, 0.42, -1.06, 0.24, -0.16, demonSkin, hitCollector);
      addBox(lw, 0.9, 0.08, 0.08, -0.44, 0.18, 0.18, demonGlow, undefined, demonGlow, 1.5);
      body.add(lw);
      leftWing = lw;

      const rw = new THREE.Group();
      rw.position.set(0.26, 0.84, -0.1);
      addBox(rw, 0.86, 0.09, 0.52, 0.42, 0.14, -0.06, demonDark, hitCollector);
      addBox(rw, 0.72, 0.07, 0.42, 1.06, 0.24, -0.16, demonSkin, hitCollector);
      addBox(rw, 0.9, 0.08, 0.08, 0.44, 0.18, 0.18, demonGlow, undefined, demonGlow, 1.5);
      body.add(rw);
      rightWing = rw;
      break;
    }

    case 'imp': {
      // Mischievous Forest Imp — hunched crimson-green fey gremlin with big pointy ears, horns & glowing ember hands
      const impBody = 0x7a2b24;
      const impDark = 0x3b1a16;
      const impGlow = 0xffe047;

      addBox(leftLeg, 0.12, 0.26, 0.14, -0.11, 0.13, 0, impDark, hitCollector);
      addBox(rightLeg, 0.12, 0.26, 0.14, 0.11, 0.13, 0, impDark, hitCollector);
      addBox(body, 0.34, 0.38, 0.26, 0, 0.44, 0, impBody, hitCollector);
      addBox(body, 0.38, 0.12, 0.28, 0, 0.32, 0, 0x2c4a26, hitCollector); // Woodland moss loincloth
      // Pointy tail
      addBox(body, 0.08, 0.08, 0.36, 0, 0.34, -0.26, impDark, hitCollector);
      // Big imp head, wide pointed ears, tiny horns & glowing yellow eyes
      addBox(body, 0.34, 0.3, 0.3, 0, 0.78, 0.04, impBody, hitCollector);
      addBox(body, 0.22, 0.08, 0.06, -0.24, 0.82, 0.04, impBody, hitCollector);
      addBox(body, 0.22, 0.08, 0.06, 0.24, 0.82, 0.04, impBody, hitCollector);
      addBox(body, 0.06, 0.16, 0.06, -0.1, 0.98, 0.04, PALETTE.bone, hitCollector);
      addBox(body, 0.06, 0.16, 0.06, 0.1, 0.98, 0.04, PALETTE.bone, hitCollector);
      addBox(body, 0.07, 0.05, 0.05, -0.08, 0.8, 0.19, impGlow, undefined, impGlow, 2.4);
      addBox(body, 0.07, 0.05, 0.05, 0.08, 0.8, 0.19, impGlow, undefined, impGlow, 2.4);
      // Slinging ember orb in weaponPivot
      weaponPivot.position.set(0.24, 0.54, 0.12);
      addBox(weaponPivot, 0.1, 0.28, 0.12, 0, -0.06, 0.08, impDark, hitCollector);
      addBox(weaponPivot, 0.16, 0.16, 0.16, 0, -0.16, 0.2, 0xff7b29, undefined, 0xff7b29, 2.3);
      break;
    }

    case 'wolf': {
      // Forest Dire Timber Wolf — sleek quadruped pack predator with grey-silver coat, snout & amber eyes
      const coatMain = 0x565c66;
      const coatDark = 0x343840;
      const coatBelly = 0x878e99;

      // Four paws/legs animated with leftLeg/rightLeg
      addBox(leftLeg, 0.14, 0.36, 0.16, -0.18, 0.18, 0.26, coatDark, hitCollector);
      addBox(leftLeg, 0.14, 0.36, 0.16, 0.18, 0.18, -0.26, coatDark, hitCollector);
      addBox(rightLeg, 0.14, 0.36, 0.16, 0.18, 0.18, 0.26, coatDark, hitCollector);
      addBox(rightLeg, 0.14, 0.36, 0.16, -0.18, 0.18, -0.26, coatDark, hitCollector);
      // Sleek torso & shaggy mane
      addBox(body, 0.44, 0.36, 0.88, 0, 0.5, 0, coatMain, hitCollector);
      addBox(body, 0.36, 0.14, 0.68, 0, 0.34, 0, coatBelly, hitCollector);
      addBox(body, 0.48, 0.28, 0.34, 0, 0.6, 0.26, coatDark, hitCollector);
      // Bushy tail
      addBox(body, 0.16, 0.16, 0.46, 0, 0.54, -0.6, coatDark, hitCollector);
      // Wolf head, elongated snout, upright ears & glowing amber predator eyes
      weaponPivot.position.set(0, 0.66, 0.44);
      addBox(weaponPivot, 0.34, 0.28, 0.34, 0, 0.04, 0.1, coatMain, hitCollector);
      addBox(weaponPivot, 0.2, 0.16, 0.26, 0, -0.02, 0.34, coatBelly, hitCollector);
      addBox(weaponPivot, 0.08, 0.06, 0.06, 0, 0.02, 0.48, 0x18161a, hitCollector);
      addBox(weaponPivot, 0.09, 0.16, 0.08, -0.12, 0.24, 0.06, coatDark, hitCollector);
      addBox(weaponPivot, 0.09, 0.16, 0.08, 0.12, 0.24, 0.06, coatDark, hitCollector);
      addBox(weaponPivot, 0.06, 0.05, 0.05, -0.1, 0.08, 0.26, 0xffb824, undefined, 0xffb824, 2.3);
      addBox(weaponPivot, 0.06, 0.05, 0.05, 0.1, 0.08, 0.26, 0xffb824, undefined, 0xffb824, 2.3);
      break;
    }

    case 'chicken': {
      // Feisty Village Town Chicken — plump white voxel body, bright red comb & wattle, orange legs & flapping wings!
      const featherWhite = 0xeee9dc;
      const featherShade = 0xd6cfc0;
      const combRed = 0xd92b2b;
      const beakOrange = 0xe89b24;

      addBox(leftLeg, 0.06, 0.2, 0.08, -0.09, 0.1, 0, beakOrange, hitCollector);
      addBox(rightLeg, 0.06, 0.2, 0.08, 0.09, 0.1, 0, beakOrange, hitCollector);
      // Plump body & upturned tail feathers
      addBox(body, 0.36, 0.32, 0.44, 0, 0.32, 0, featherWhite, hitCollector);
      addBox(body, 0.24, 0.22, 0.18, 0, 0.46, -0.24, featherShade, hitCollector);
      // Head, comb, beak, wattle & tiny dark eyes
      weaponPivot.position.set(0, 0.48, 0.18);
      addBox(weaponPivot, 0.24, 0.26, 0.24, 0, 0.12, 0.04, featherWhite, hitCollector);
      addBox(weaponPivot, 0.08, 0.14, 0.18, 0, 0.29, 0.04, combRed, hitCollector);
      addBox(weaponPivot, 0.1, 0.08, 0.16, 0, 0.1, 0.2, beakOrange, hitCollector);
      addBox(weaponPivot, 0.08, 0.1, 0.08, 0, 0.02, 0.18, combRed, hitCollector);
      addBox(weaponPivot, 0.04, 0.04, 0.04, -0.11, 0.15, 0.1, 0x161418, hitCollector);
      addBox(weaponPivot, 0.04, 0.04, 0.04, 0.11, 0.15, 0.1, 0x161418, hitCollector);

      // Little fluttering wings
      const lw = new THREE.Group();
      lw.position.set(-0.2, 0.36, 0);
      addBox(lw, 0.08, 0.18, 0.28, -0.03, -0.02, -0.02, featherShade, hitCollector);
      body.add(lw);
      leftWing = lw;

      const rw = new THREE.Group();
      rw.position.set(0.2, 0.36, 0);
      addBox(rw, 0.08, 0.18, 0.28, 0.03, -0.02, -0.02, featherShade, hitCollector);
      body.add(rw);
      rightWing = rw;
      break;
    }

    case 'knight': {
      addBox(leftLeg, 0.17, 0.36, 0.18, -0.13, 0.18, 0, PALETTE.ironDark, hitCollector);
      addBox(rightLeg, 0.17, 0.36, 0.18, 0.13, 0.18, 0, PALETTE.ironDark, hitCollector);
      // Plate cuirass + pauldrons
      addBox(body, 0.5, 0.56, 0.36, 0, 0.64, 0, PALETTE.knightSteel, hitCollector);
      addBox(body, 0.18, 0.18, 0.38, 0, 0.66, 0.02, PALETTE.knightTrim, hitCollector);
      addBox(body, 0.2, 0.2, 0.26, -0.32, 0.84, 0, PALETTE.steelBright, hitCollector);
      addBox(body, 0.2, 0.2, 0.26, 0.32, 0.84, 0, PALETTE.steelBright, hitCollector);
      // Visored greathelm + crimson plume
      addBox(body, 0.32, 0.32, 0.32, 0, 1.08, 0, PALETTE.knightSteel, hitCollector);
      addBox(body, 0.24, 0.05, 0.06, 0, 1.08, 0.16, 0x101014, hitCollector);
      addBox(body, 0.08, 0.2, 0.24, 0, 1.28, -0.04, PALETTE.knightPlume, hitCollector);
      // Heavy heater shield
      addBox(body, 0.1, 0.52, 0.38, -0.34, 0.64, 0.14, PALETTE.knightSteel, hitCollector);
      addBox(body, 0.12, 0.34, 0.14, -0.35, 0.64, 0.14, PALETTE.knightTrim, hitCollector);
      // Broadsword
      weaponPivot.position.set(0.32, 0.72, 0.1);
      addBox(weaponPivot, 0.08, 0.76, 0.12, 0, 0.3, 0.18, PALETTE.steelBright, hitCollector);
      addBox(weaponPivot, 0.24, 0.07, 0.1, 0, -0.02, 0.18, PALETTE.knightTrim, hitCollector);
      break;
    }

    case 'cleric': {
      addBox(leftLeg, 0.14, 0.3, 0.16, -0.1, 0.15, 0, PALETTE.woodDark, hitCollector);
      addBox(rightLeg, 0.14, 0.3, 0.16, 0.1, 0.15, 0, PALETTE.woodDark, hitCollector);
      // Ivory & gold vestments
      addBox(body, 0.46, 0.64, 0.34, 0, 0.58, 0, PALETTE.clericRobe, hitCollector);
      addBox(body, 0.16, 0.62, 0.37, 0, 0.58, 0.01, PALETTE.clericTrim, hitCollector);
      addBox(body, 0.32, 0.32, 0.32, 0, 1.06, 0, PALETTE.clericRobe, hitCollector);
      addBox(body, 0.22, 0.22, 0.16, 0, 1.04, 0.12, PALETTE.skinMuted, hitCollector);
      // Golden halo indicator (makes Clerics unmistakably high-priority targets!)
      addBox(body, 0.28, 0.06, 0.06, 0, 1.36, 0, PALETTE.clericGlow, undefined, PALETTE.clericGlow, 2.0);
      // Healing staff
      weaponPivot.position.set(0.3, 0.72, 0.1);
      addBox(weaponPivot, 0.07, 1.24, 0.07, 0, 0.14, 0.12, PALETTE.clericTrim, hitCollector);
      addBox(weaponPivot, 0.2, 0.2, 0.2, 0, 0.82, 0.12, PALETTE.clericGlow, undefined, PALETTE.clericGlow, 2.2);
      break;
    }

    case 'mage': {
      addBox(leftLeg, 0.14, 0.3, 0.16, -0.1, 0.15, 0, PALETTE.cloakBlack, hitCollector);
      addBox(rightLeg, 0.14, 0.3, 0.16, 0.1, 0.15, 0, PALETTE.cloakBlack, hitCollector);
      // Deep indigo/violet robes
      addBox(body, 0.46, 0.64, 0.34, 0, 0.58, 0, PALETTE.mageRobe, hitCollector);
      addBox(body, 0.48, 0.14, 0.36, 0, 0.82, 0, PALETTE.mageTrim, hitCollector);
      addBox(body, 0.28, 0.26, 0.26, 0, 1.02, 0, PALETTE.skinMuted, hitCollector);
      // Pointed wizard hat (stacked boxes)
      addBox(body, 0.48, 0.07, 0.48, 0, 1.16, 0, PALETTE.mageRobe, hitCollector);
      addBox(body, 0.28, 0.2, 0.28, 0, 1.28, -0.02, PALETTE.mageRobe, hitCollector);
      addBox(body, 0.14, 0.18, 0.14, 0, 1.44, -0.05, PALETTE.mageTrim, hitCollector);
      // Arcane staff
      weaponPivot.position.set(0.3, 0.72, 0.1);
      addBox(weaponPivot, 0.07, 1.26, 0.07, 0, 0.16, 0.12, PALETTE.woodDark, hitCollector);
      addBox(weaponPivot, 0.2, 0.22, 0.2, 0, 0.86, 0.12, PALETTE.mageGlow, undefined, PALETTE.mageGlow, 2.3);
      break;
    }

    case 'arcane_archmage': {
      // Towering levitating hooded grand archmage in obsidian & royal violet robes with glowing magenta-gold trim
      const obsidian = 0x161020;
      const royalViolet = 0x3e1c6b;
      const deepPlum = 0x2a1447;
      const arcaneGold = 0xe0b248;
      const magentaGlow = 0xdf58ff;
      const crimsonGlow = 0xff2e68;

      // Ground pulsing arcane betrayal aura rings
      const archAura = new THREE.Mesh(
        new THREE.RingGeometry(0.6, 0.82, 24),
        new THREE.MeshBasicMaterial({
          color: magentaGlow,
          transparent: true,
          opacity: 0.55,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      archAura.rotation.x = -Math.PI / 2;
      archAura.position.y = 0.03;
      root.add(archAura);

      const innerSigil = new THREE.Mesh(
        new THREE.RingGeometry(0.34, 0.44, 6),
        new THREE.MeshBasicMaterial({
          color: crimsonGlow,
          transparent: true,
          opacity: 0.5,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      innerSigil.rotation.x = -Math.PI / 2;
      innerSigil.position.y = 0.035;
      root.add(innerSigil);

      // Levitating robe tails (lifted slightly above the ground sigil)
      addBox(leftLeg, 0.18, 0.26, 0.22, -0.14, 0.24, 0, obsidian, hitCollector);
      addBox(leftLeg, 0.2, 0.07, 0.24, -0.14, 0.13, 0, arcaneGold, hitCollector);
      addBox(rightLeg, 0.18, 0.26, 0.22, 0.14, 0.24, 0, obsidian, hitCollector);
      addBox(rightLeg, 0.2, 0.07, 0.24, 0.14, 0.13, 0, arcaneGold, hitCollector);

      // Towering obsidian & royal violet robes + ceremonial magenta-gold stole
      addBox(body, 0.56, 0.78, 0.42, 0, 0.72, 0, obsidian, hitCollector);
      addBox(body, 0.48, 0.52, 0.44, 0, 0.84, 0, royalViolet, hitCollector);
      addBox(body, 0.18, 0.76, 0.46, 0, 0.72, 0.01, arcaneGold, hitCollector);
      addBox(body, 0.08, 0.68, 0.48, 0, 0.72, 0.02, magentaGlow, undefined, magentaGlow, 1.8);
      // Wide royal violet mantle & gold shoulder pauldrons
      addBox(body, 0.74, 0.2, 0.48, 0, 1.08, -0.02, royalViolet, hitCollector);
      addBox(body, 0.24, 0.16, 0.34, -0.38, 1.14, 0, arcaneGold, hitCollector);
      addBox(body, 0.24, 0.16, 0.34, 0.38, 1.14, 0, arcaneGold, hitCollector);
      // Long draped obsidian back cloak
      addBox(body, 0.58, 0.92, 0.12, 0, 0.74, -0.26, deepPlum, hitCollector);

      // Horned arcane collar framing the hood from behind
      addBox(body, 0.54, 0.34, 0.14, 0, 1.28, -0.22, obsidian, hitCollector);
      addBox(body, 0.14, 0.38, 0.14, -0.32, 1.44, -0.18, royalViolet, hitCollector);
      addBox(body, 0.14, 0.38, 0.14, 0.32, 1.44, -0.18, royalViolet, hitCollector);
      addBox(body, 0.1, 0.24, 0.1, -0.38, 1.66, -0.14, arcaneGold, hitCollector);
      addBox(body, 0.1, 0.24, 0.1, 0.38, 1.66, -0.14, arcaneGold, hitCollector);
      addBox(body, 0.08, 0.12, 0.08, -0.4, 1.8, -0.12, crimsonGlow, undefined, crimsonGlow, 2.2);
      addBox(body, 0.08, 0.12, 0.08, 0.4, 1.8, -0.12, crimsonGlow, undefined, crimsonGlow, 2.2);

      // Deep pointed obsidian hood, shadowed void face & glowing crimson-magenta eyes
      addBox(body, 0.44, 0.42, 0.46, 0, 1.38, -0.02, obsidian, hitCollector);
      addBox(body, 0.26, 0.24, 0.3, 0, 1.66, -0.08, deepPlum, hitCollector);
      addBox(body, 0.46, 0.08, 0.48, 0, 1.2, 0.02, arcaneGold, hitCollector);
      addBox(body, 0.28, 0.26, 0.14, 0, 1.36, 0.18, 0x08040c, hitCollector);
      addBox(body, 0.08, 0.06, 0.06, -0.08, 1.39, 0.26, crimsonGlow, undefined, crimsonGlow, 2.6);
      addBox(body, 0.08, 0.06, 0.06, 0.08, 1.39, 0.26, crimsonGlow, undefined, crimsonGlow, 2.6);
      // Levitating 5-Spire Arcane Archmage Crown
      addBossCrown(body, BOSS_CROWN_SPECS.arcane_archmage!, {
        y: 1.76,
        z: -0.02,
        bandColor: arcaneGold,
        spireColor: magentaGlow,
        gemColors: [crimsonGlow, magentaGlow, 0x7beeff],
      });

      // Twin floating open grimoires flanking the shoulders
      for (const side of [-1, 1]) {
        const grimoire = new THREE.Group();
        grimoire.position.set(side * 0.72, 1.26, 0.16);
        grimoire.rotation.y = side * -0.35;
        grimoire.rotation.x = 0.28;
        // Dark crimson-violet covers
        addBox(grimoire, 0.24, 0.05, 0.34, -0.11, 0, 0, 0x4a1230, hitCollector);
        addBox(grimoire, 0.24, 0.05, 0.34, 0.11, 0, 0, 0x4a1230, hitCollector);
        // Glowing open pages
        const pageGlow = side < 0 ? magentaGlow : crimsonGlow;
        addBox(grimoire, 0.2, 0.05, 0.28, -0.1, 0.04, 0, 0xf2e4c8, undefined, pageGlow, 0.85);
        addBox(grimoire, 0.2, 0.05, 0.28, 0.1, 0.04, 0, 0xf2e4c8, undefined, pageGlow, 0.85);
        // Floating rune crystal above each grimoire
        addBox(grimoire, 0.1, 0.14, 0.1, 0, 0.24, 0, pageGlow, undefined, pageGlow, 2.4);
        body.add(grimoire);
      }

      // Corruption staff in weaponPivot with glowing crimson-violet crystal core & orbiting arcane prongs
      weaponPivot.position.set(0.46, 0.9, 0.16);
      addBox(weaponPivot, 0.09, 1.66, 0.09, 0, 0.24, 0.14, obsidian, hitCollector);
      addBox(weaponPivot, 0.14, 0.1, 0.14, 0, 0.72, 0.14, arcaneGold, hitCollector);
      addBox(weaponPivot, 0.14, 0.1, 0.14, 0, -0.34, 0.14, arcaneGold, hitCollector);
      // Horned staff cradle head
      addBox(weaponPivot, 0.38, 0.1, 0.14, 0, 1.06, 0.14, arcaneGold, hitCollector);
      addBox(weaponPivot, 0.09, 0.34, 0.1, -0.18, 1.24, 0.14, royalViolet, hitCollector);
      addBox(weaponPivot, 0.09, 0.34, 0.1, 0.18, 1.24, 0.14, royalViolet, hitCollector);
      // Glowing faceted crimson-violet corruption core
      const staffCore = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.19, 0),
        makeMat(crimsonGlow, crimsonGlow, 2.6)
      );
      staffCore.position.set(0, 1.28, 0.14);
      weaponPivot.add(staffCore);
      // Floating violet corruption shards flanking the core
      addBox(weaponPivot, 0.08, 0.18, 0.08, -0.24, 1.46, 0.14, magentaGlow, undefined, magentaGlow, 2.4);
      addBox(weaponPivot, 0.08, 0.18, 0.08, 0.24, 1.46, 0.14, magentaGlow, undefined, magentaGlow, 2.4);
      addBox(weaponPivot, 0.09, 0.18, 0.09, 0, 1.56, 0.14, crimsonGlow, undefined, crimsonGlow, 2.4);
      break;
    }

    case 'rival_necromancer': {
      // Rival Necromancer Boss / Elite — crimson-obsidian bone-armored lich with horned skull crown & soul-scythe!
      const robeBlack = 0x171019;
      const bloodCrimson = 0x7d1428;
      const rivalGlow = 0xff3864;
      const soulViolet = 0xc864ff;

      const rivalAura = new THREE.Mesh(
        new THREE.RingGeometry(0.56, 0.76, 22),
        new THREE.MeshBasicMaterial({
          color: rivalGlow,
          transparent: true,
          opacity: 0.58,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      rivalAura.rotation.x = -Math.PI / 2;
      rivalAura.position.y = 0.03;
      root.add(rivalAura);

      addBox(leftLeg, 0.18, 0.36, 0.2, -0.14, 0.18, 0, robeBlack, hitCollector);
      addBox(rightLeg, 0.18, 0.36, 0.2, 0.14, 0.18, 0, robeBlack, hitCollector);
      // Tattered obsidian & blood-crimson lich vestments + bone rib-cuirass
      addBox(body, 0.56, 0.7, 0.4, 0, 0.68, 0, robeBlack, hitCollector);
      addBox(body, 0.6, 0.2, 0.44, 0, 0.92, 0, bloodCrimson, hitCollector);
      addBox(body, 0.26, 0.5, 0.42, 0, 0.66, 0.02, PALETTE.bone, hitCollector);
      // Flowing crimson back mantle
      addBox(body, 0.56, 0.88, 0.1, 0, 0.68, -0.24, bloodCrimson, hitCollector);
      // Spiked skull pauldrons
      addBox(body, 0.26, 0.22, 0.3, -0.38, 0.98, 0, PALETTE.bone, hitCollector);
      addBox(body, 0.26, 0.22, 0.3, 0.38, 0.98, 0, PALETTE.bone, hitCollector);
      addBox(body, 0.08, 0.22, 0.08, -0.44, 1.16, 0, rivalGlow, undefined, rivalGlow, 2.0);
      addBox(body, 0.08, 0.22, 0.08, 0.44, 1.16, 0, rivalGlow, undefined, rivalGlow, 2.0);
      // Hooded lich skull + horned bone crown + glowing blood-red eyes
      addBox(body, 0.42, 0.4, 0.42, 0, 1.24, -0.02, robeBlack, hitCollector);
      addBox(body, 0.3, 0.28, 0.26, 0, 1.21, 0.1, PALETTE.bone, hitCollector);
      addBox(body, 0.09, 0.26, 0.09, -0.16, 1.5, 0.04, PALETTE.bone, hitCollector);
      addBox(body, 0.09, 0.26, 0.09, 0.16, 1.5, 0.04, PALETTE.bone, hitCollector);
      addBox(body, 0.07, 0.06, 0.06, -0.08, 1.24, 0.24, rivalGlow, undefined, rivalGlow, 2.6);
      addBox(body, 0.07, 0.06, 0.06, 0.08, 1.24, 0.24, rivalGlow, undefined, rivalGlow, 2.6);
      // Crimson Bone Lich Crown atop the Rival Necromancer's hood
      addBossCrown(body, BOSS_CROWN_SPECS.rival_necromancer!, {
        y: 1.44,
        z: 0.0,
        bandColor: bloodCrimson,
        spireColor: rivalGlow,
        gemColors: [rivalGlow, soulViolet, PALETTE.bone],
      });
      // Hovering soul-orb by left hand
      addBox(body, 0.18, 0.18, 0.18, -0.42, 0.84, 0.22, soulViolet, undefined, soulViolet, 2.4);
      // Wicked crimson bone scythe-staff
      weaponPivot.position.set(0.4, 0.82, 0.14);
      addBox(weaponPivot, 0.09, 1.55, 0.09, 0, 0.18, 0.14, PALETTE.boneDark, hitCollector);
      addBox(weaponPivot, 0.56, 0.12, 0.14, -0.2, 0.94, 0.16, rivalGlow, undefined, rivalGlow, 2.1);
      addBox(weaponPivot, 0.18, 0.26, 0.18, 0.06, 0.96, 0.14, soulViolet, undefined, soulViolet, 2.4);
      break;
    }

    case 'dragon_fire':
    case 'dragon_ice':
    case 'dragon_lightning':
    case 'ally_dragon_fire':
    case 'ally_dragon_ice':
    case 'ally_dragon_lightning': {
      const isAllyDragon =
        kind === 'ally_dragon_fire' ||
        kind === 'ally_dragon_ice' ||
        kind === 'ally_dragon_lightning';
      const isFireD = kind === 'dragon_fire' || kind === 'ally_dragon_fire';
      const isIceD = kind === 'dragon_ice' || kind === 'ally_dragon_ice';
      const scaleCol = isAllyDragon
        ? isFireD
          ? 0x3b1a1c
          : isIceD
            ? 0x203545
            : 0x241d3d
        : isFireD
          ? PALETTE.dragonFireScale
          : isIceD
            ? PALETTE.dragonIceScale
            : PALETTE.dragonVoltScale;
      const darkCol = isAllyDragon
        ? 0x17141c
        : isFireD
          ? PALETTE.dragonFireBelly
          : isIceD
            ? PALETTE.dragonIceBelly
            : PALETTE.dragonVoltBelly;
      const glowCol = isFireD
        ? PALETTE.dragonFireGlow
        : isIceD
          ? PALETTE.dragonIceGlow
          : PALETTE.dragonVoltGlow;

      // Ground elemental boss aura ring (dual necro-green ring for harvested Undead Dragon Lieutenant!)
      const bossAura = new THREE.Mesh(
        new THREE.RingGeometry(0.65, 0.85, 22),
        new THREE.MeshBasicMaterial({
          color: isAllyDragon ? PALETTE.necroGlow : glowCol,
          transparent: true,
          opacity: isAllyDragon ? 0.56 : 0.42,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      bossAura.rotation.x = -Math.PI / 2;
      bossAura.position.y = 0.03;
      root.add(bossAura);

      // Powerful hind & fore legs
      addBox(leftLeg, 0.24, 0.44, 0.28, -0.34, 0.22, 0.1, darkCol, hitCollector);
      addBox(rightLeg, 0.24, 0.44, 0.28, 0.34, 0.22, 0.1, darkCol, hitCollector);
      // Heavy reptilian torso & underbelly
      addBox(body, 0.72, 0.56, 1.05, 0, 0.68, -0.05, scaleCol, hitCollector);
      addBox(body, 0.54, 0.18, 0.9, 0, 0.42, -0.02, darkCol, hitCollector);
      // Glowing elemental dorsal ridge spines
      addBox(body, 0.12, 0.22, 0.18, 0, 1.04, 0.15, glowCol, undefined, glowCol, 2.0);
      addBox(body, 0.12, 0.24, 0.18, 0, 1.02, -0.15, glowCol, undefined, glowCol, 2.0);
      addBox(body, 0.1, 0.18, 0.18, 0, 0.94, -0.45, glowCol, undefined, glowCol, 1.8);
      // Long spiked tail
      addBox(body, 0.32, 0.26, 0.62, 0, 0.54, -0.78, scaleCol, hitCollector);
      addBox(body, 0.2, 0.18, 0.55, 0, 0.46, -1.24, darkCol, hitCollector);
      addBox(body, 0.14, 0.18, 0.24, 0, 0.5, -1.56, glowCol, undefined, glowCol, 1.8);
      // Arched neck, horned dragon head, jaws, glowing eyes
      weaponPivot.position.set(0, 0.94, 0.44);
      addBox(weaponPivot, 0.34, 0.46, 0.34, 0, 0.18, 0.08, scaleCol, hitCollector);
      addBox(weaponPivot, 0.46, 0.36, 0.54, 0, 0.46, 0.28, scaleCol, hitCollector);
      addBox(weaponPivot, 0.34, 0.16, 0.42, 0, 0.3, 0.42, darkCol, hitCollector);
      // Glowing snout / eyes
      addBox(weaponPivot, 0.09, 0.08, 0.08, -0.16, 0.52, 0.5, glowCol, undefined, glowCol, 2.4);
      addBox(weaponPivot, 0.09, 0.08, 0.08, 0.16, 0.52, 0.5, glowCol, undefined, glowCol, 2.4);
      // Swept back dragon horns (Dragons NEVER wear crowns; tamed Dragons wear golden binding chains around their necks!)
      addBox(weaponPivot, 0.09, 0.12, 0.38, -0.2, 0.68, 0.04, PALETTE.bone, hitCollector);
      addBox(weaponPivot, 0.09, 0.12, 0.38, 0.2, 0.68, 0.04, PALETTE.bone, hitCollector);
      if (isAllyDragon) {
        const neckChains = new THREE.Group();
        neckChains.userData.isTamedDragonNeckChains = true;
        const goldBright = 0xffcf40;
        const goldDeep = 0xc98916;
        // Upper forged golden collar wrapped tightly around the dragon's arched neck
        addBox(neckChains, 0.44, 0.1, 0.44, 0, 0.22, 0.08, goldBright, undefined, 0xd4961a, 0.55);
        addBox(neckChains, 0.48, 0.06, 0.08, 0, 0.22, 0.3, goldDeep, undefined, 0xb57b10, 0.4);
        addBox(neckChains, 0.48, 0.06, 0.08, 0, 0.22, -0.14, goldDeep, undefined, 0xb57b10, 0.4);
        addBox(neckChains, 0.08, 0.06, 0.48, -0.22, 0.22, 0.08, goldDeep, undefined, 0xb57b10, 0.4);
        addBox(neckChains, 0.08, 0.06, 0.48, 0.22, 0.22, 0.08, goldDeep, undefined, 0xb57b10, 0.4);
        // Second lower golden shackle ring around base of neck
        addBox(neckChains, 0.46, 0.08, 0.46, 0, 0.06, 0.07, goldBright, undefined, 0xd4961a, 0.5);
        // Central forged golden padlock clasp with necrotic binding rune at front throat
        addBox(neckChains, 0.14, 0.15, 0.08, 0, 0.14, 0.32, goldBright, undefined, 0xffb830, 0.75);
        addBox(neckChains, 0.06, 0.07, 0.05, 0, 0.14, 0.36, PALETTE.necroGlow, undefined, PALETTE.necroGlow, 2.1);

        // 3 draped & dangling golden chain strands hanging from the neck collar (left, right, and front chest)
        const strandConfigs = [
          { x: -0.24, z: 0.14, dx: -0.04, dz: 0.03 },
          { x: 0.24, z: 0.14, dx: 0.04, dz: 0.03 },
          { x: 0, z: 0.31, dx: 0, dz: 0.04 },
        ];
        for (const st of strandConfigs) {
          for (let link = 0; link < 4; link++) {
            const ly = 0.0 - link * 0.1;
            const lx = st.x + st.dx * link;
            const lz = st.z + st.dz * link;
            const even = link % 2 === 0;
            addBox(
              neckChains,
              even ? 0.08 : 0.05,
              0.09,
              even ? 0.05 : 0.08,
              lx,
              ly,
              lz,
              even ? goldBright : goldDeep,
              undefined,
              even ? 0xd99b1e : 0xa66e10,
              0.5
            );
          }
        }
        weaponPivot.add(neckChains);
      }

      // Sweeping articulated colossal voxel dragon wings!
      const lw = new THREE.Group();
      lw.position.set(-0.36, 0.88, 0.05);
      addBox(lw, 1.05, 0.11, 0.66, -0.54, 0.16, -0.05, scaleCol, hitCollector);
      addBox(lw, 0.92, 0.09, 0.52, -1.32, 0.28, -0.2, darkCol, hitCollector);
      addBox(lw, 1.15, 0.11, 0.11, -0.56, 0.2, 0.26, glowCol, undefined, glowCol, 1.5);
      body.add(lw);
      leftWing = lw;

      const rw = new THREE.Group();
      rw.position.set(0.36, 0.88, 0.05);
      addBox(rw, 1.05, 0.11, 0.66, 0.54, 0.16, -0.05, scaleCol, hitCollector);
      addBox(rw, 0.92, 0.09, 0.52, 1.32, 0.28, -0.2, darkCol, hitCollector);
      addBox(rw, 1.15, 0.11, 0.11, 0.56, 0.2, 0.26, glowCol, undefined, glowCol, 1.5);
      body.add(rw);
      rightWing = rw;
      break;
    }

    case 'champion': {
      addBox(leftLeg, 0.2, 0.4, 0.22, -0.15, 0.2, 0, PALETTE.ironDark, hitCollector);
      addBox(rightLeg, 0.2, 0.4, 0.22, 0.15, 0.2, 0, PALETTE.ironDark, hitCollector);
      addBox(body, 0.6, 0.64, 0.42, 0, 0.7, 0, PALETTE.championArmor, hitCollector);
      addBox(body, 0.24, 0.24, 0.34, -0.4, 0.94, 0, PALETTE.knightTrim, hitCollector);
      addBox(body, 0.24, 0.24, 0.34, 0.4, 0.94, 0, PALETTE.knightTrim, hitCollector);
      addBox(body, 0.56, 0.86, 0.1, 0, 0.62, -0.26, PALETTE.championCape, hitCollector);
      addBox(body, 0.36, 0.36, 0.36, 0, 1.2, 0, PALETTE.championArmor, hitCollector);
      addBossCrown(body, BOSS_CROWN_SPECS.champion!, {
        y: 1.38,
        z: 0,
        bandColor: PALETTE.steelBright,
        spireColor: PALETTE.kingGold,
        gemColors: [PALETTE.kingGold, PALETTE.kingGold],
        velvetColor: 0x521218,
      });
      weaponPivot.position.set(0.42, 0.78, 0.12);
      addBox(weaponPivot, 0.13, 1.28, 0.16, 0, 0.52, 0.22, PALETTE.steelBright, hitCollector);
      addBox(weaponPivot, 0.4, 0.1, 0.14, 0, -0.04, 0.22, PALETTE.kingGold, hitCollector);
      break;
    }

    case 'king':
    case 'king_fire':
    case 'king_ice':
    case 'king_lightning':
    case 'omniking':
    case 'ally_king':
    case 'ally_king_fire':
    case 'ally_king_ice':
    case 'ally_king_lightning':
    case 'ally_omniking': {
      // Mounted Sovereign Kings (and Zombified King Lieutenants on undead Warhorses with decayed pale-green skin & emerald eyes!)
      const isZombieKing =
        kind === 'ally_king' ||
        kind === 'ally_king_fire' ||
        kind === 'ally_king_ice' ||
        kind === 'ally_king_lightning' ||
        kind === 'ally_omniking' ||
        faction === 'player';
      const baseKind =
        kind === 'ally_omniking'
          ? 'omniking'
          : kind === 'ally_king_fire'
            ? 'king_fire'
            : kind === 'ally_king_ice'
              ? 'king_ice'
              : kind === 'ally_king_lightning'
                ? 'king_lightning'
                : kind === 'ally_king'
                  ? 'king'
                  : kind;
      const isOmni = baseKind === 'omniking';
      const armor =
        baseKind === 'king_fire'
          ? isZombieKing ? 0x45201e : 0x7c251d
          : baseKind === 'king_ice'
            ? isZombieKing ? 0x2f4d57 : 0x4f7694
            : baseKind === 'king_lightning'
              ? isZombieKing ? 0x322d4d : 0x483f78
              : isOmni
                ? 0x181c1d
                : isZombieKing ? 0x5c5b3e : PALETTE.kingGold;
      const trim =
        isZombieKing
          ? PALETTE.necroGlow
          : baseKind === 'king_fire'
            ? 0xff7b29
            : baseKind === 'king_ice'
              ? 0x7ce8ff
              : baseKind === 'king_lightning'
                ? 0xc68aff
                : isOmni
                  ? 0xf2c14e
                  : PALETTE.kingCape;
      const cape =
        isZombieKing
          ? 0x1a422b
          : baseKind === 'king_fire'
            ? 0x8f1d14
            : baseKind === 'king_ice'
              ? 0x26445e
              : baseKind === 'king_lightning'
                ? 0x2a1f4d
                : isOmni
                  ? 0x5c1124
                  : PALETTE.kingCape;
      const crownGlow =
        isZombieKing
          ? PALETTE.necroGlow
          : baseKind === 'king_fire'
            ? 0xff6b24
            : baseKind === 'king_ice'
              ? 0x7beeff
              : baseKind === 'king_lightning'
                ? 0xb78cff
                : isOmni
                  ? 0xffe484
                  : PALETTE.kingGold;
      const horseCoat = isZombieKing
        ? 0x29332b
        : baseKind === 'king_fire'
          ? 0x2b1512
          : baseKind === 'king_ice'
            ? 0xdcebf7
            : baseKind === 'king_lightning'
              ? 0x242842
              : isOmni
                ? 0x15121d
                : 0x593a24;
      const horseMane = isZombieKing
        ? PALETTE.necroGlow
        : baseKind === 'king_fire'
          ? 0xff5a18
          : baseKind === 'king_ice'
            ? 0x7ce8ff
            : baseKind === 'king_lightning'
              ? 0xb78cff
              : isOmni
                ? 0xffe07a
                : 0x24170f;
      const beardColor = isZombieKing
        ? 0x627364
        : baseKind === 'king_fire'
          ? 0x6e2618
          : baseKind === 'king_ice'
            ? 0xe8f6ff
            : baseKind === 'king_lightning'
              ? 0xc8d2e8
              : isOmni
                ? 0xf7efe0
                : 0x8c7a66;
      const skinTone = isZombieKing ? 0x7c9c78 : baseKind === 'king_ice' ? 0xcfdce8 : 0xdcb898;

      const kingAura = new THREE.Mesh(
        new THREE.RingGeometry(0.76, 0.98, 24),
        new THREE.MeshBasicMaterial({
          color: crownGlow,
          transparent: true,
          opacity: isOmni ? 0.65 : 0.45,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      kingAura.rotation.x = -Math.PI / 2;
      kingAura.position.y = 0.03;
      root.add(kingAura);

      // 4 Articulated Warhorse Legs (galloping cycle animated in engine.ts!)
      const hFL = new THREE.Group();
      hFL.position.set(-0.24, 0.66, 0.48);
      addBox(hFL, 0.16, 0.62, 0.18, 0, -0.31, 0, horseCoat, hitCollector);
      addBox(hFL, 0.18, 0.14, 0.2, 0, -0.58, 0.02, 0x1a1718, hitCollector);
      body.add(hFL);

      const hFR = new THREE.Group();
      hFR.position.set(0.24, 0.66, 0.48);
      addBox(hFR, 0.16, 0.62, 0.18, 0, -0.31, 0, horseCoat, hitCollector);
      addBox(hFR, 0.18, 0.14, 0.2, 0, -0.58, 0.02, 0x1a1718, hitCollector);
      body.add(hFR);

      const hBL = new THREE.Group();
      hBL.position.set(-0.24, 0.66, -0.48);
      addBox(hBL, 0.17, 0.62, 0.2, 0, -0.31, 0, horseCoat, hitCollector);
      addBox(hBL, 0.18, 0.14, 0.2, 0, -0.58, 0.02, 0x1a1718, hitCollector);
      body.add(hBL);

      const hBR = new THREE.Group();
      hBR.position.set(0.24, 0.66, -0.48);
      addBox(hBR, 0.17, 0.62, 0.2, 0, -0.31, 0, horseCoat, hitCollector);
      addBox(hBR, 0.18, 0.14, 0.2, 0, -0.58, 0.02, 0x1a1718, hitCollector);
      body.add(hBR);
      mountLegs = [hFL, hFR, hBL, hBR];

      // Armored Warhorse Barrel, Barding Caparison, Saddle & Flowing Tail
      addBox(body, 0.66, 0.52, 1.32, 0, 0.84, 0, horseCoat, hitCollector);
      addBox(body, 0.72, 0.44, 0.96, 0, 0.78, 0, cape, hitCollector);
      addBox(body, 0.74, 0.1, 0.98, 0, 0.58, 0, trim, hitCollector);
      addBox(body, 0.56, 0.14, 0.52, 0, 1.12, -0.04, 0x3b2416, hitCollector);
      // Swishing horse tail
      addBox(body, 0.14, 0.48, 0.16, 0, 0.78, -0.74, horseMane, hitCollector);

      // Articulated Warhorse Neck, Armored Chamfron Head, Ears, Mane & Glowing Eyes!
      const hHead = new THREE.Group();
      hHead.position.set(0, 1.06, 0.58);
      addBox(hHead, 0.3, 0.52, 0.34, 0, 0.22, 0.08, horseCoat, hitCollector);
      addBox(hHead, 0.1, 0.54, 0.14, 0, 0.24, -0.08, horseMane, hitCollector);
      addBox(hHead, 0.32, 0.3, 0.52, 0, 0.46, 0.28, horseCoat, hitCollector);
      addBox(hHead, 0.34, 0.12, 0.34, 0, 0.56, 0.32, armor, hitCollector);
      addBox(hHead, 0.08, 0.16, 0.08, -0.11, 0.68, 0.14, horseCoat, hitCollector);
      addBox(hHead, 0.08, 0.16, 0.08, 0.11, 0.68, 0.14, horseCoat, hitCollector);
      addBox(hHead, 0.06, 0.06, 0.06, -0.16, 0.5, 0.34, crownGlow, undefined, crownGlow, 2.4);
      addBox(hHead, 0.06, 0.06, 0.06, 0.16, 0.5, 0.34, crownGlow, undefined, crownGlow, 2.4);
      body.add(hHead);
      mountHead = hHead;

      // Realistic Sovereign King Rider seated proudly in the Warhorse Saddle!
      const rider = new THREE.Group();
      rider.position.set(0, 1.14, -0.04);
      body.add(rider);
      riderGroup = rider;

      // Rider armored boots gripping stirrups
      addBox(rider, 0.16, 0.4, 0.2, -0.36, -0.04, 0.08, PALETTE.ironDark, hitCollector);
      addBox(rider, 0.16, 0.4, 0.2, 0.36, -0.04, 0.08, PALETTE.ironDark, hitCollector);
      // Realistic broad armored torso, layered royal cape, left shield-arm & pauldrons
      addBox(rider, 0.58, 0.64, 0.4, 0, 0.36, 0, armor, hitCollector);
      addBox(rider, 0.24, 0.24, 0.34, -0.4, 0.6, 0, trim, hitCollector);
      addBox(rider, 0.24, 0.24, 0.34, 0.4, 0.6, 0, trim, hitCollector);
      addBox(rider, 0.16, 0.44, 0.18, -0.4, 0.32, 0.1, armor, hitCollector);
      addBox(rider, 0.58, 0.92, 0.1, 0, 0.26, -0.26, cape, hitCollector);

      // LARGE Sculpted King Head + Detailed Face + Full Flowing Royal Beard + Grand Crown!
      addBox(rider, 0.54, 0.52, 0.5, 0, 0.96, 0.04, skinTone, hitCollector);
      // Brow ridge, nose & blazing royal eyes
      addBox(rider, 0.48, 0.09, 0.1, 0, 1.08, 0.28, beardColor, hitCollector);
      addBox(rider, 0.1, 0.12, 0.12, 0, 0.96, 0.31, skinTone, hitCollector);
      addBox(rider, 0.1, 0.07, 0.06, -0.14, 1.01, 0.29, crownGlow, undefined, crownGlow, 2.5);
      addBox(rider, 0.1, 0.07, 0.06, 0.14, 1.01, 0.29, crownGlow, undefined, crownGlow, 2.5);
      // Side locks of royal hair framing the large head
      addBox(rider, 0.12, 0.42, 0.42, -0.28, 0.94, -0.02, beardColor, hitCollector);
      addBox(rider, 0.12, 0.42, 0.42, 0.28, 0.94, -0.02, beardColor, hitCollector);
      addBox(rider, 0.56, 0.44, 0.14, 0, 0.96, -0.22, beardColor, hitCollector);
      // Full Tiered Sculpted Royal Beard & Mustache cascading over the cuirass!
      addBox(rider, 0.46, 0.14, 0.18, 0, 0.84, 0.28, beardColor, hitCollector);
      addBox(rider, 0.44, 0.3, 0.2, 0, 0.66, 0.27, beardColor, hitCollector);
      addBox(rider, 0.34, 0.26, 0.18, 0, 0.44, 0.25, beardColor, hitCollector);
      addBox(rider, 0.2, 0.18, 0.14, 0, 0.26, 0.23, trim, undefined, crownGlow, isOmni ? 1.1 : 0.45);

      const royalCrownSpec = BOSS_CROWN_SPECS[baseKind] ?? BOSS_CROWN_SPECS.king!;
      addBossCrown(rider, royalCrownSpec, {
        y: 1.24,
        z: 0.04,
        bandColor: isOmni ? 0xffe07a : PALETTE.kingGold,
        spireColor: crownGlow,
        gemColors: isOmni
          ? [0xffe07a, 0xff6b24, 0x7beeff, 0xc68aff]
          : [crownGlow, 0xffe89e],
        velvetColor:
          kind === 'king_ice'
            ? 0x15354f
            : kind === 'king_lightning'
              ? 0x2a1852
              : 0x521218,
      });

      if (isOmni) {
        // Floating tri-elemental sovereign crystals flanking The Omniking's shoulders & Giant Crown!
        addBox(rider, 0.2, 0.28, 0.2, -0.78, 1.48, 0.06, 0xff6b24, undefined, 0xff6b24, 2.5);
        addBox(rider, 0.2, 0.28, 0.2, 0.78, 1.48, 0.06, 0x7beeff, undefined, 0x7beeff, 2.5);
        addBox(rider, 0.22, 0.3, 0.22, 0, 2.54, 0, 0xc68aff, undefined, 0xc68aff, 2.7);
      }

      // Elemental Sovereign Greatsword held high from the saddle!
      weaponPivot.position.set(0.46, 1.66, 0.1);
      addBox(
        weaponPivot,
        0.13,
        isOmni ? 1.58 : 1.34,
        0.16,
        0,
        0.54,
        0.22,
        crownGlow,
        undefined,
        crownGlow,
        1.35
      );
      addBox(weaponPivot, 0.42, 0.1, 0.14, 0, -0.04, 0.22, PALETTE.kingGold, hitCollector);
      break;
    }

    case 'spider':
    case 'ally_spider': {
      const isZombieSpider = kind === 'ally_spider';
      const carapace = isZombieSpider ? 0x2a4534 : 0x1c1721;
      const abdomenCol = isZombieSpider ? 0x3b6344 : 0x2c1b2e;
      const stripeCol = isZombieSpider ? PALETTE.necroGlow : 0xb82038;
      const eyeCol = isZombieSpider ? PALETTE.necroGlow : 0xff2e44;

      if (isZombieSpider) {
        const spiderAura = new THREE.Mesh(
          new THREE.RingGeometry(0.44, 0.58, 16),
          new THREE.MeshBasicMaterial({
            color: PALETTE.necroGlow,
            transparent: true,
            opacity: 0.42,
            side: THREE.DoubleSide,
            depthWrite: false,
          })
        );
        spiderAura.rotation.x = -Math.PI / 2;
        spiderAura.position.y = 0.03;
        root.add(spiderAura);
      }

      // Bulbous spider abdomen + hourglass/necrotic marking + cephalothorax head
      addBox(body, 0.54, 0.36, 0.6, 0, 0.46, -0.28, abdomenCol, hitCollector);
      addBox(body, 0.24, 0.08, 0.28, 0, 0.65, -0.28, stripeCol, undefined, stripeCol, isZombieSpider ? 1.7 : 0.9);
      addBox(body, 0.38, 0.26, 0.36, 0, 0.4, 0.2, carapace, hitCollector);
      // 4 glowing spider eyes + venomous mandibles
      addBox(body, 0.06, 0.06, 0.05, -0.1, 0.46, 0.38, eyeCol, undefined, eyeCol, 2.6);
      addBox(body, 0.06, 0.06, 0.05, 0.1, 0.46, 0.38, eyeCol, undefined, eyeCol, 2.6);
      addBox(body, 0.05, 0.05, 0.05, -0.04, 0.48, 0.39, eyeCol, undefined, eyeCol, 2.4);
      addBox(body, 0.05, 0.05, 0.05, 0.04, 0.48, 0.39, eyeCol, undefined, eyeCol, 2.4);
      addBox(body, 0.06, 0.14, 0.06, -0.09, 0.3, 0.42, isZombieSpider ? PALETTE.bone : 0xd9e0c5, hitCollector);
      addBox(body, 0.06, 0.14, 0.06, 0.09, 0.3, 0.42, isZombieSpider ? PALETTE.bone : 0xd9e0c5, hitCollector);

      // 8 articulated bent spider legs (4 left attached to leftLeg, 4 right attached to rightLeg so they scuttle!)
      for (let li = 0; li < 4; li++) {
        const lz = 0.24 - li * 0.17;
        const lUpper = addBox(leftLeg, 0.34, 0.07, 0.07, -0.26, 0.24, lz, carapace, hitCollector);
        lUpper.rotation.z = 0.42;
        const lLower = addBox(leftLeg, 0.07, 0.42, 0.07, -0.44, 0.06, lz, carapace, hitCollector);
        lLower.rotation.z = -0.22;

        const rUpper = addBox(rightLeg, 0.34, 0.07, 0.07, 0.26, 0.24, lz, carapace, hitCollector);
        rUpper.rotation.z = -0.42;
        const rLower = addBox(rightLeg, 0.07, 0.42, 0.07, 0.44, 0.06, lz, carapace, hitCollector);
        rLower.rotation.z = 0.22;
      }
      break;
    }

    case 'snake': {
      // Slithering basic forest viper: S-curved emerald & ochre scales, raised hood head & red forked tongue!
      const scaleDark = 0x2d5e2e;
      const scaleLight = 0x5c9c3d;
      const bellyCol = 0xc7b462;
      // S-curved body segments hugging the ground
      addBox(body, 0.16, 0.12, 0.26, -0.1, 0.08, -0.46, scaleDark, hitCollector);
      addBox(body, 0.2, 0.14, 0.28, 0.08, 0.09, -0.22, scaleLight, hitCollector);
      addBox(body, 0.22, 0.15, 0.28, -0.08, 0.1, 0.02, scaleDark, hitCollector);
      addBox(body, 0.2, 0.18, 0.24, 0.04, 0.18, 0.22, scaleLight, hitCollector);
      addBox(body, 0.16, 0.08, 0.22, 0.04, 0.14, 0.25, bellyCol, hitCollector);
      // Raised viper head, glowing yellow eyes & flickering red tongue
      addBox(body, 0.24, 0.16, 0.28, 0.02, 0.36, 0.34, scaleDark, hitCollector);
      addBox(body, 0.05, 0.05, 0.05, -0.07, 0.41, 0.45, 0xffd147, undefined, 0xffd147, 2.2);
      addBox(body, 0.05, 0.05, 0.05, 0.11, 0.41, 0.45, 0xffd147, undefined, 0xffd147, 2.2);
      addBox(body, 0.04, 0.03, 0.18, 0.02, 0.33, 0.54, 0xff3b52, undefined, 0xff3b52, 1.5);
      break;
    }

    case 'lumberjack': {
      // Basic Forest Lumberjack: red-black plaid tunic, suspenders, fur cap, bushy beard & woodsman axe!
      addBox(leftLeg, 0.17, 0.46, 0.18, 0, -0.23, 0, 0x2d3a4b, hitCollector);
      addBox(rightLeg, 0.17, 0.46, 0.18, 0, -0.23, 0, 0x2d3a4b, hitCollector);
      addBox(body, 0.48, 0.56, 0.3, 0, 0.78, 0, 0x992626, hitCollector);
      addBox(body, 0.49, 0.12, 0.31, 0, 0.78, 0, 0x1c181a, hitCollector);
      addBox(body, 0.07, 0.54, 0.32, -0.14, 0.78, 0, 0x3b2a1d, hitCollector);
      addBox(body, 0.07, 0.54, 0.32, 0.14, 0.78, 0, 0x3b2a1d, hitCollector);
      addBox(body, 0.34, 0.34, 0.34, 0, 1.24, 0, 0xd9b391, hitCollector);
      // Bushy lumberjack beard & fur trapper hat
      addBox(body, 0.36, 0.2, 0.24, 0, 1.12, 0.12, 0x4a2f1d, hitCollector);
      addBox(body, 0.38, 0.16, 0.38, 0, 1.44, 0, 0x5c3a22, hitCollector);
      addBox(body, 0.09, 0.18, 0.14, -0.2, 1.32, 0, 0x472d1b, hitCollector);
      addBox(body, 0.09, 0.18, 0.14, 0.2, 1.32, 0, 0x472d1b, hitCollector);
      // Woodsman chopping axe
      weaponPivot.position.set(0.32, 0.92, 0.12);
      addBox(weaponPivot, 0.08, 0.92, 0.08, 0, 0.22, 0.14, PALETTE.woodMuted, hitCollector);
      addBox(weaponPivot, 0.06, 0.32, 0.28, 0, 0.58, 0.24, 0x9aa4b2, hitCollector);
      break;
    }

    case 'goblin': {
      // Hunched Cave Goblin: olive-green skin, big pointed ears, ragged hide tunic & spiked club/dagger!
      const skin = 0x547d38;
      const rag = 0x4f3a26;
      addBox(leftLeg, 0.14, 0.36, 0.14, 0, -0.18, 0, skin, hitCollector);
      addBox(rightLeg, 0.14, 0.36, 0.14, 0, -0.18, 0, skin, hitCollector);
      addBox(body, 0.38, 0.42, 0.26, 0, 0.62, 0.04, rag, hitCollector);
      addBox(body, 0.34, 0.32, 0.32, 0, 0.98, 0.1, skin, hitCollector);
      // Wide pointed goblin ears, hooked nose & glowing yellow eyes
      addBox(body, 0.24, 0.09, 0.08, -0.24, 1.02, 0.08, skin, hitCollector);
      addBox(body, 0.24, 0.09, 0.08, 0.24, 1.02, 0.08, skin, hitCollector);
      addBox(body, 0.08, 0.08, 0.14, 0, 0.95, 0.28, 0x466b2d, hitCollector);
      addBox(body, 0.06, 0.05, 0.04, -0.08, 1.02, 0.26, 0xffe047, undefined, 0xffe047, 2.2);
      addBox(body, 0.06, 0.05, 0.04, 0.08, 1.02, 0.26, 0xffe047, undefined, 0xffe047, 2.2);
      weaponPivot.position.set(0.25, 0.72, 0.12);
      addBox(weaponPivot, 0.09, 0.62, 0.09, 0, 0.16, 0.12, PALETTE.woodDark, hitCollector);
      addBox(weaponPivot, 0.16, 0.24, 0.16, 0, 0.44, 0.14, 0x6b4f35, hitCollector);
      break;
    }

    case 'ogre': {
      // Huge, strong Cave Ogre mini-boss: massive olive-tan hulk, horned shoulder pads, tusks & spiked war-club!
      const hide = 0x737d52;
      const belly = 0x878f63;
      const armor = 0x3b2c22;
      addBox(leftLeg, 0.28, 0.52, 0.28, 0, -0.26, 0, hide, hitCollector);
      addBox(rightLeg, 0.28, 0.52, 0.28, 0, -0.26, 0, hide, hitCollector);
      addBox(body, 0.76, 0.72, 0.54, 0, 0.88, 0, hide, hitCollector);
      addBox(body, 0.58, 0.5, 0.22, 0, 0.82, 0.24, belly, hitCollector);
      addBox(body, 0.82, 0.22, 0.58, 0, 0.56, 0, armor, hitCollector);
      addBox(body, 0.26, 0.28, 0.34, -0.46, 1.16, 0, armor, hitCollector);
      addBox(body, 0.26, 0.28, 0.34, 0.46, 1.16, 0, armor, hitCollector);
      // Heavy browed ogre head & lower jaw tusks
      addBox(body, 0.44, 0.4, 0.42, 0, 1.44, 0.08, hide, hitCollector);
      addBox(body, 0.08, 0.14, 0.08, -0.12, 1.32, 0.3, PALETTE.bone, hitCollector);
      addBox(body, 0.08, 0.14, 0.08, 0.12, 1.32, 0.3, PALETTE.bone, hitCollector);
      addBox(body, 0.08, 0.06, 0.05, -0.11, 1.48, 0.29, 0xff5238, undefined, 0xff5238, 2.2);
      addBox(body, 0.08, 0.06, 0.05, 0.11, 1.48, 0.29, 0xff5238, undefined, 0xff5238, 2.2);
      // Massive spiked tree-trunk war club
      weaponPivot.position.set(0.5, 1.05, 0.14);
      addBox(weaponPivot, 0.14, 1.15, 0.14, 0, 0.25, 0.16, PALETTE.woodDark, hitCollector);
      addBox(weaponPivot, 0.3, 0.56, 0.3, 0, 0.72, 0.18, 0x523925, hitCollector);
      addBox(weaponPivot, 0.42, 0.08, 0.08, 0, 0.78, 0.18, 0xb8c0cc, hitCollector);
      addBox(weaponPivot, 0.08, 0.08, 0.42, 0, 0.64, 0.18, 0xb8c0cc, hitCollector);
      break;
    }

    case 'orc': {
      // Large Forest Orc Mini-Boss: hulking olive-green brute, iron war-pauldrons, jutting lower jaw
      // with prominent ivory tusks coming straight out of his bottom lip, and a HUGE double-headed War-Axe!
      const skin = 0x487534;
      const skinDark = 0x355926;
      const armor = 0x38322c;
      const iron = 0x767f8c;
      addBox(leftLeg, 0.26, 0.5, 0.26, 0, -0.25, 0, skinDark, hitCollector);
      addBox(rightLeg, 0.26, 0.5, 0.26, 0, -0.25, 0, skinDark, hitCollector);
      addBox(leftLeg, 0.28, 0.18, 0.28, 0, -0.4, 0, armor, hitCollector);
      addBox(rightLeg, 0.28, 0.18, 0.28, 0, -0.4, 0, armor, hitCollector);
      // Broad muscular torso & spiked leather-iron war pauldrons
      addBox(body, 0.78, 0.74, 0.52, 0, 0.88, 0, skin, hitCollector);
      addBox(body, 0.82, 0.2, 0.56, 0, 0.56, 0, armor, hitCollector);
      addBox(body, 0.2, 0.18, 0.12, 0, 0.56, 0.3, PALETTE.kingGold, hitCollector);
      addBox(body, 0.3, 0.28, 0.36, -0.48, 1.18, 0, iron, hitCollector);
      addBox(body, 0.3, 0.28, 0.36, 0.48, 1.18, 0, iron, hitCollector);
      addBox(body, 0.08, 0.18, 0.08, -0.52, 1.36, 0, PALETTE.bone, hitCollector);
      addBox(body, 0.08, 0.18, 0.08, 0.52, 1.36, 0, PALETTE.bone, hitCollector);
      // Orc head with heavy brow, pointed ears, protruding lower lip & prominent upward bottom-lip tusks!
      addBox(body, 0.44, 0.42, 0.42, 0, 1.46, 0.06, skin, hitCollector);
      addBox(body, 0.48, 0.1, 0.46, 0, 1.6, 0.08, skinDark, hitCollector);
      addBox(body, 0.18, 0.08, 0.08, -0.28, 1.5, 0.04, skin, hitCollector);
      addBox(body, 0.18, 0.08, 0.08, 0.28, 1.5, 0.04, skin, hitCollector);
      // Protruding bottom jaw/lip
      addBox(body, 0.38, 0.12, 0.16, 0, 1.29, 0.26, skinDark, hitCollector);
      // Prominent upward ivory tusks rising directly from the bottom lip!
      const lTusk = addBox(body, 0.075, 0.22, 0.075, -0.13, 1.4, 0.34, 0xf2ead6, hitCollector);
      lTusk.rotation.z = 0.18;
      lTusk.rotation.x = -0.16;
      const rTusk = addBox(body, 0.075, 0.22, 0.075, 0.13, 1.4, 0.34, 0xf2ead6, hitCollector);
      rTusk.rotation.z = -0.18;
      rTusk.rotation.x = -0.16;
      // Blazing fierce red-amber eyes
      addBox(body, 0.08, 0.06, 0.05, -0.11, 1.5, 0.28, 0xff4d2e, undefined, 0xff4d2e, 2.3);
      addBox(body, 0.08, 0.06, 0.05, 0.11, 1.5, 0.28, 0xff4d2e, undefined, 0xff4d2e, 2.3);
      // HUGE double-headed iron Battle-Axe!
      weaponPivot.position.set(0.54, 1.06, 0.14);
      addBox(weaponPivot, 0.11, 1.45, 0.11, 0, 0.36, 0.18, PALETTE.woodDark, hitCollector);
      addBox(weaponPivot, 0.16, 0.56, 0.44, 0, 0.94, 0.18, iron, hitCollector);
      addBox(weaponPivot, 0.1, 0.66, 0.18, 0, 0.94, 0.44, 0xcbd4e0, hitCollector);
      addBox(weaponPivot, 0.1, 0.66, 0.18, 0, 0.94, -0.08, 0xcbd4e0, hitCollector);
      addBox(weaponPivot, 0.14, 0.2, 0.14, 0, 1.24, 0.18, 0xb8c0cc, hitCollector);
      break;
    }

    case 'troll': {
      // Forest Axe-Throwing Troll: lanky hunched mossy-teal troll, long ears, mohawk tuft, tusks & throwing axe!
      const skin = 0x3a7c70;
      const skinDark = 0x285c54;
      const mohawk = 0xb83828;
      const loin = 0x4f3a26;
      addBox(leftLeg, 0.18, 0.52, 0.18, 0, -0.26, 0, skinDark, hitCollector);
      addBox(rightLeg, 0.18, 0.52, 0.18, 0, -0.26, 0, skinDark, hitCollector);
      // Hunched lanky torso
      const torso = addBox(body, 0.48, 0.66, 0.34, 0, 0.86, 0.04, skin, hitCollector);
      torso.rotation.x = 0.18;
      addBox(body, 0.52, 0.22, 0.38, 0, 0.54, 0, loin, hitCollector);
      // Bone necklace
      addBox(body, 0.34, 0.07, 0.08, 0, 1.14, 0.22, PALETTE.bone, hitCollector);
      // Forward-jutting Troll head, long ears, tusks & crimson mohawk crest
      addBox(body, 0.32, 0.32, 0.34, 0, 1.32, 0.16, skin, hitCollector);
      addBox(body, 0.26, 0.07, 0.08, -0.24, 1.36, 0.14, skin, hitCollector);
      addBox(body, 0.26, 0.07, 0.08, 0.24, 1.36, 0.14, skin, hitCollector);
      addBox(body, 0.1, 0.24, 0.32, 0, 1.56, 0.1, mohawk, hitCollector);
      addBox(body, 0.055, 0.14, 0.055, -0.09, 1.24, 0.35, 0xf2ead6, hitCollector);
      addBox(body, 0.055, 0.14, 0.055, 0.09, 1.24, 0.35, 0xf2ead6, hitCollector);
      addBox(body, 0.07, 0.05, 0.05, -0.08, 1.36, 0.34, 0xffd147, undefined, 0xffd147, 2.2);
      addBox(body, 0.07, 0.05, 0.05, 0.08, 1.36, 0.34, 0xffd147, undefined, 0xffd147, 2.2);
      // Barbed Throwing Axe held high!
      weaponPivot.position.set(0.36, 1.06, 0.16);
      addBox(weaponPivot, 0.07, 0.68, 0.07, 0, 0.18, 0.12, PALETTE.woodDark, hitCollector);
      addBox(weaponPivot, 0.06, 0.28, 0.24, 0, 0.42, 0.24, 0x9aa4b2, hitCollector);
      addBox(weaponPivot, 0.05, 0.32, 0.08, 0, 0.42, 0.36, 0xd8e0eb, hitCollector);
      break;
    }

    case 'hydra': {
      // Three-Headed Fire-Spitting Hydra: massive volcanic obsidian-crimson serpent beast with 3 raised horned heads!
      const scales = 0x5c1a16;
      const belly = 0xb84a1c;
      const spine = 0x261214;
      const horn = 0xdfd0b4;
      // Four sturdy clawed dragon-serpent legs
      addBox(leftLeg, 0.28, 0.44, 0.3, -0.22, -0.22, 0.22, scales, hitCollector);
      addBox(rightLeg, 0.28, 0.44, 0.3, 0.22, -0.22, 0.22, scales, hitCollector);
      addBox(body, 0.28, 0.44, 0.3, -0.44, 0.24, -0.44, scales, hitCollector);
      addBox(body, 0.28, 0.44, 0.3, 0.44, 0.24, -0.44, scales, hitCollector);
      // Heavy serpentine volcanic body & long spiked tail
      addBox(body, 0.92, 0.56, 1.18, 0, 0.62, -0.1, scales, hitCollector);
      addBox(body, 0.64, 0.18, 0.98, 0, 0.38, -0.06, belly, hitCollector);
      addBox(body, 0.22, 0.2, 0.92, 0, 0.96, -0.14, spine, hitCollector);
      const tail1 = addBox(body, 0.44, 0.32, 0.72, 0, 0.44, -0.92, scales, hitCollector);
      tail1.rotation.x = -0.18;
      const tail2 = addBox(body, 0.24, 0.2, 0.66, 0, 0.32, -1.48, spine, hitCollector);
      tail2.rotation.x = -0.12;
      // THREE distinct sinuous raised necks & horned fire-spitting heads!
      const hydraHeads: Array<[number, number, number, number]> = [
        [-0.44, 1.38, 0.42, 0.24],
        [0.0, 1.62, 0.52, 0.0],
        [0.44, 1.38, 0.42, -0.24],
      ];
      for (const [hx, hy, hz, yaw] of hydraHeads) {
        const neckGrp = new THREE.Group();
        neckGrp.position.set(hx * 0.55, 0.82, 0.34);
        neckGrp.rotation.y = yaw;
        const neckLower = addBox(neckGrp, 0.22, 0.56, 0.22, hx * 0.3, 0.24, 0.1, scales, hitCollector);
        neckLower.rotation.x = 0.26;
        const neckUpper = addBox(neckGrp, 0.2, 0.48, 0.2, hx * 0.42, hy - 0.98, hz - 0.16, scales, hitCollector);
        neckUpper.rotation.x = -0.14;
        // Glowing magma throat stripe
        addBox(neckGrp, 0.12, 0.36, 0.06, hx * 0.42, hy - 1.0, hz - 0.04, 0xff7b24, undefined, 0xff5a18, 1.5);
        // Sculpted horned serpent head & snapping jaws
        const headY = hy - 0.72;
        const headZ = hz - 0.06;
        addBox(neckGrp, 0.32, 0.24, 0.42, hx * 0.42, headY, headZ, scales, hitCollector);
        addBox(neckGrp, 0.26, 0.1, 0.34, hx * 0.42, headY - 0.14, headZ + 0.04, belly, hitCollector);
        // Blazing fire maw core
        addBox(neckGrp, 0.16, 0.08, 0.14, hx * 0.42, headY - 0.08, headZ + 0.18, 0xffe066, undefined, 0xff6b24, 2.4);
        // Horns & blazing magma eyes
        addBox(neckGrp, 0.07, 0.22, 0.07, hx * 0.42 - 0.13, headY + 0.18, headZ - 0.12, horn, hitCollector);
        addBox(neckGrp, 0.07, 0.22, 0.07, hx * 0.42 + 0.13, headY + 0.18, headZ - 0.12, horn, hitCollector);
        addBox(neckGrp, 0.07, 0.06, 0.06, hx * 0.42 - 0.11, headY + 0.05, headZ + 0.16, 0xffe46b, undefined, 0xffaa24, 2.5);
        addBox(neckGrp, 0.07, 0.06, 0.06, hx * 0.42 + 0.11, headY + 0.05, headZ + 0.16, 0xffe46b, undefined, 0xffaa24, 2.5);
        body.add(neckGrp);
      }
      weaponPivot.position.set(0, 1.35, 0.65);
      break;
    }

    case 'goblin_king': {
      // Colossal Goblin King Boss: regal tattered crimson cloak, jagged gold crown, huge pointed ears,
      // tusks & a GIANT swinging double-bladed steel-and-gold War-Axe!
      const skin = 0x4d7a32;
      const cloak = 0x7c1c24;
      const gold = PALETTE.kingGold;
      const kingAura = new THREE.Mesh(
        new THREE.RingGeometry(0.72, 0.96, 24),
        new THREE.MeshBasicMaterial({
          color: gold,
          transparent: true,
          opacity: 0.5,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      kingAura.rotation.x = -Math.PI / 2;
      kingAura.position.y = 0.03;
      root.add(kingAura);

      addBox(leftLeg, 0.26, 0.48, 0.26, 0, -0.24, 0, 0x3b2c20, hitCollector);
      addBox(rightLeg, 0.26, 0.48, 0.26, 0, -0.24, 0, 0x3b2c20, hitCollector);
      addBox(body, 0.74, 0.7, 0.54, 0, 0.84, 0, 0x3c4048, hitCollector);
      addBox(body, 0.78, 0.18, 0.58, 0, 0.58, 0, gold, hitCollector);
      addBox(body, 0.64, 0.78, 0.14, 0, 0.8, -0.32, cloak, hitCollector);
      // Large Goblin Monarch head, huge pointed ears, tusks & jagged gold crown
      addBox(body, 0.52, 0.46, 0.48, 0, 1.42, 0.06, skin, hitCollector);
      addBox(body, 0.38, 0.13, 0.1, -0.38, 1.48, 0.04, skin, hitCollector);
      addBox(body, 0.38, 0.13, 0.1, 0.38, 1.48, 0.04, skin, hitCollector);
      addBox(body, 0.08, 0.16, 0.08, -0.14, 1.26, 0.3, PALETTE.bone, hitCollector);
      addBox(body, 0.08, 0.16, 0.08, 0.14, 1.26, 0.3, PALETTE.bone, hitCollector);
      addBox(body, 0.1, 0.07, 0.06, -0.13, 1.48, 0.31, 0xffd147, undefined, 0xffd147, 2.5);
      addBox(body, 0.1, 0.07, 0.06, 0.13, 1.48, 0.31, 0xffd147, undefined, 0xffd147, 2.5);
      addBossCrown(body, BOSS_CROWN_SPECS.king!, {
        y: 1.68,
        z: 0.06,
        bandColor: PALETTE.kingGold,
        spireColor: 0xffe484,
        gemColors: [0xff3864, 0x62e688, 0xffd166],
        velvetColor: 0x7c1c24,
      });

      // GIANT Swinging Double-Bladed War-Axe on weaponPivot!
      weaponPivot.position.set(0.54, 1.06, 0.14);
      addBox(weaponPivot, 0.12, 1.68, 0.12, 0, 0.42, 0.18, PALETTE.woodDark, hitCollector);
      addBox(weaponPivot, 0.18, 0.2, 0.18, 0, 1.18, 0.18, gold, hitCollector);
      addBox(weaponPivot, 0.08, 0.68, 0.52, 0, 1.06, 0.42, 0xc8d2de, hitCollector);
      addBox(weaponPivot, 0.08, 0.62, 0.44, 0, 1.06, -0.06, 0xa8b4c2, hitCollector);
      addBox(weaponPivot, 0.1, 0.72, 0.08, 0, 1.06, 0.68, 0xffd166, undefined, 0xffb830, 1.4);
      break;
    }

    case 'two_headed_ogre':
    case 'ally_two_headed_ogre': {
      // Monstrous TWO-HEADED, ONE-EYED (Cyclops) Ogre Boss / Recruited Undead Lieutenant!
      const isUndeadOgre = kind === 'ally_two_headed_ogre' || faction === 'player';
      const hide = isUndeadOgre ? 0x4f685a : 0x6f7c4f;
      const belly = isUndeadOgre ? 0x607868 : 0x8a9262;
      const armor = isUndeadOgre ? 0x26322c : 0x3f2b1f;
      const eyeGlow = isUndeadOgre ? PALETTE.necroGlow : 0xff6224;

      const aura = new THREE.Mesh(
        new THREE.RingGeometry(0.74, 0.98, 24),
        new THREE.MeshBasicMaterial({
          color: isUndeadOgre ? PALETTE.necroGlow : 0xff7c38,
          transparent: true,
          opacity: 0.45,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      aura.rotation.x = -Math.PI / 2;
      aura.position.y = 0.03;
      root.add(aura);

      addBox(leftLeg, 0.3, 0.54, 0.3, 0, -0.27, 0, hide, hitCollector);
      addBox(rightLeg, 0.3, 0.54, 0.3, 0, -0.27, 0, hide, hitCollector);
      addBox(body, 0.94, 0.82, 0.62, 0, 0.92, 0, hide, hitCollector);
      addBox(body, 0.72, 0.56, 0.24, 0, 0.86, 0.26, belly, hitCollector);
      addBox(body, 0.98, 0.24, 0.66, 0, 0.58, 0, armor, hitCollector);
      // Iron-spiked pauldrons
      addBox(body, 0.3, 0.3, 0.38, -0.58, 1.24, 0, armor, hitCollector);
      addBox(body, 0.3, 0.3, 0.38, 0.58, 1.24, 0, armor, hitCollector);
      addBox(body, 0.09, 0.22, 0.09, -0.62, 1.46, 0, PALETTE.bone, hitCollector);
      addBox(body, 0.09, 0.22, 0.09, 0.62, 1.46, 0, PALETTE.bone, hitCollector);

      // TWO DISTINCT SIDE-BY-SIDE OGRE HEADS — EACH WITH ONE LARGE CENTRAL CYCLOPS EYE!
      for (const side of [-1, 1]) {
        const hx = side * 0.27;
        const hy = 1.52 + (side === 1 ? 0.05 : -0.02);
        // Thick muscular neck & craggy head
        addBox(body, 0.24, 0.22, 0.24, hx, 1.32, 0.04, hide, hitCollector);
        addBox(body, 0.4, 0.38, 0.4, hx, hy, 0.09, hide, hitCollector);
        // Heavy brow ridge
        addBox(body, 0.42, 0.09, 0.14, hx, hy + 0.11, 0.28, isUndeadOgre ? 0x3b5245 : 0x58633d, hitCollector);
        // SINGLE LARGE CENTRAL CYCLOPS EYE (sclera + blazing pupil!)
        addBox(body, 0.18, 0.14, 0.06, hx, hy + 0.02, 0.29, 0xf2ebd9, hitCollector);
        addBox(body, 0.11, 0.1, 0.07, hx, hy + 0.02, 0.31, eyeGlow, undefined, eyeGlow, 2.8);
        // Jutting ogre lower tusks
        addBox(body, 0.06, 0.13, 0.06, hx - 0.1, hy - 0.14, 0.29, PALETTE.bone, hitCollector);
        addBox(body, 0.06, 0.13, 0.06, hx + 0.1, hy - 0.14, 0.29, PALETTE.bone, hitCollector);
      }

      // Massive boulder-strapped twin-smash club on weaponPivot
      weaponPivot.position.set(0.62, 1.08, 0.14);
      addBox(weaponPivot, 0.15, 1.32, 0.15, 0, 0.32, 0.18, PALETTE.woodDark, hitCollector);
      addBox(weaponPivot, 0.36, 0.62, 0.36, 0, 0.86, 0.2, 0x5a5e66, hitCollector);
      addBox(weaponPivot, 0.48, 0.1, 0.1, 0, 0.96, 0.2, PALETTE.bone, hitCollector);
      addBox(weaponPivot, 0.1, 0.1, 0.48, 0, 0.78, 0.2, PALETTE.bone, hitCollector);
      break;
    }

    case 'hill_giant_king':
    case 'ally_hill_giant_king': {
      // COLOSSAL Hill Giant King Boss / Recruited Undead Giant King:
      // Huge broad craggy titan, braided beard, heavy Sovereign Crag-Crown & GIANT Tree-Trunk Greatclub!
      const isUndeadGiant = kind === 'ally_hill_giant_king' || faction === 'player';
      const skin = isUndeadGiant ? 0x586b64 : 0x9c8269;
      const fur = isUndeadGiant ? 0x2c3835 : 0x523c2a;
      const beard = isUndeadGiant ? 0x6f847d : 0x7a6a58;
      const eyeGlow = isUndeadGiant ? PALETTE.necroGlow : 0xffd166;

      const kingAura = new THREE.Mesh(
        new THREE.RingGeometry(0.84, 1.12, 28),
        new THREE.MeshBasicMaterial({
          color: isUndeadGiant ? PALETTE.necroGlow : 0xd8be8c,
          transparent: true,
          opacity: 0.46,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      kingAura.rotation.x = -Math.PI / 2;
      kingAura.position.y = 0.03;
      root.add(kingAura);

      // Colossal tree-trunk legs & fur boots
      addBox(leftLeg, 0.34, 0.62, 0.34, 0, -0.31, 0, skin, hitCollector);
      addBox(rightLeg, 0.34, 0.62, 0.34, 0, -0.31, 0, skin, hitCollector);
      addBox(leftLeg, 0.38, 0.24, 0.38, 0, -0.5, 0.02, fur, hitCollector);
      addBox(rightLeg, 0.38, 0.24, 0.38, 0, -0.5, 0.02, fur, hitCollector);
      // Massive broad giant torso, fur war-pelt, stone belt & bouldered pauldrons
      addBox(body, 1.04, 0.94, 0.68, 0, 1.06, 0, skin, hitCollector);
      addBox(body, 1.08, 0.66, 0.72, 0, 0.94, -0.02, fur, hitCollector);
      addBox(body, 1.12, 0.22, 0.76, 0, 0.66, 0, 0x666c75, hitCollector);
      addBox(body, 0.38, 0.38, 0.46, -0.66, 1.42, 0, 0x6e737c, hitCollector);
      addBox(body, 0.38, 0.38, 0.46, 0.66, 1.42, 0, 0x6e737c, hitCollector);
      // Huge bearded Hill Giant King head & Sovereign Crown!
      addBox(body, 0.56, 0.5, 0.54, 0, 1.78, 0.06, skin, hitCollector);
      addBox(body, 0.52, 0.44, 0.26, 0, 1.48, 0.28, beard, hitCollector);
      addBox(body, 0.36, 0.28, 0.22, 0, 1.24, 0.32, beard, hitCollector);
      addBox(body, 0.1, 0.08, 0.06, -0.14, 1.84, 0.33, eyeGlow, undefined, eyeGlow, 2.5);
      addBox(body, 0.1, 0.08, 0.06, 0.14, 1.84, 0.33, eyeGlow, undefined, eyeGlow, 2.5);
      addBossCrown(body, BOSS_CROWN_SPECS.hill_giant_king!, {
        y: 2.08,
        z: 0.06,
        bandColor: isUndeadGiant ? 0x6e857a : 0xb59c6c,
        spireColor: isUndeadGiant ? PALETTE.necroGlow : 0xe8d2a0,
        gemColors: isUndeadGiant ? [PALETTE.necroGlow, 0x7ce8ff] : [0xff9457, 0xffd166],
        velvetColor: isUndeadGiant ? 0x263830 : 0x5c3024,
      });

      // ENORMOUS IRON-BANDED TREE-TRUNK WAR-CLUB for massive cone sweeps!
      weaponPivot.position.set(0.68, 1.22, 0.16);
      addBox(weaponPivot, 0.18, 1.85, 0.18, 0, 0.52, 0.24, PALETTE.woodDark, hitCollector);
      addBox(weaponPivot, 0.44, 0.88, 0.44, 0, 1.22, 0.28, 0x5e4228, hitCollector);
      addBox(weaponPivot, 0.48, 0.12, 0.48, 0, 1.0, 0.28, 0x7b838e, hitCollector);
      addBox(weaponPivot, 0.48, 0.12, 0.48, 0, 1.42, 0.28, 0x7b838e, hitCollector);
      addBox(weaponPivot, 0.62, 0.12, 0.12, 0, 1.32, 0.28, 0xc8d2de, hitCollector);
      addBox(weaponPivot, 0.12, 0.12, 0.62, 0, 1.15, 0.28, 0xc8d2de, hitCollector);
      break;
    }

    case 'gryphon': {
      // Flying Mountain Gryphon: golden-tan lion hindquarters & tufted tail + feathered eagle torso, hooked beak & sweeping wings!
      const lionFur = 0xc9964c;
      const feather = 0xe8dcc2;
      const wingDark = 0x8a6034;
      const beakGold = 0xffc83d;

      // Lion hindquarters & perched talons
      addBox(leftLeg, 0.11, 0.34, 0.11, 0, -0.17, 0, lionFur, hitCollector);
      addBox(rightLeg, 0.11, 0.34, 0.11, 0, -0.17, 0, lionFur, hitCollector);
      addBox(body, 0.42, 0.34, 0.66, 0, 0.52, -0.12, lionFur, hitCollector);
      // Tufted lion tail
      addBox(body, 0.08, 0.08, 0.44, 0, 0.58, -0.62, lionFur, hitCollector);
      addBox(body, 0.14, 0.14, 0.16, 0, 0.62, -0.84, wingDark, hitCollector);
      // Feathered eagle chest, fierce eagle head, ear tufts & hooked golden beak
      addBox(body, 0.46, 0.42, 0.36, 0, 0.68, 0.24, feather, hitCollector);
      addBox(body, 0.34, 0.32, 0.36, 0, 0.98, 0.34, feather, hitCollector);
      addBox(body, 0.14, 0.12, 0.24, 0, 0.94, 0.58, beakGold, hitCollector);
      addBox(body, 0.1, 0.12, 0.08, 0, 0.87, 0.68, beakGold, hitCollector);
      addBox(body, 0.07, 0.14, 0.08, -0.16, 1.16, 0.28, wingDark, hitCollector);
      addBox(body, 0.07, 0.14, 0.08, 0.16, 1.16, 0.28, wingDark, hitCollector);
      addBox(body, 0.06, 0.06, 0.05, -0.12, 1.02, 0.5, 0xffd147, undefined, 0xffb830, 2.2);
      addBox(body, 0.06, 0.06, 0.05, 0.12, 1.02, 0.5, 0xffd147, undefined, 0xffb830, 2.2);

      // Articulated sweeping eagle wings
      leftWing = new THREE.Group();
      leftWing.position.set(-0.26, 0.78, 0.1);
      addBox(leftWing, 0.96, 0.07, 0.42, -0.48, 0.04, -0.04, wingDark, hitCollector);
      addBox(leftWing, 0.62, 0.06, 0.32, -0.96, 0.02, -0.08, feather, hitCollector);
      body.add(leftWing);

      rightWing = new THREE.Group();
      rightWing.position.set(0.26, 0.78, 0.1);
      addBox(rightWing, 0.96, 0.07, 0.42, 0.48, 0.04, -0.04, wingDark, hitCollector);
      addBox(rightWing, 0.62, 0.06, 0.32, 0.96, 0.02, -0.08, feather, hitCollector);
      body.add(rightWing);
      break;
    }

    case 'gargoyle': {
      // Gothic Carved-Stone Town Gargoyle (defends the townspeople!): weathered granite body, curved horns,
      // glowing amber sentinel eyes, spiked stone tail & articulated bat-stone wings!
      const stone = 0x676f7d;
      const stoneDark = 0x454c58;
      const stoneLight = 0x8992a3;

      addBox(leftLeg, 0.14, 0.38, 0.14, 0, -0.19, 0, stoneDark, hitCollector);
      addBox(rightLeg, 0.14, 0.38, 0.14, 0, -0.19, 0, stoneDark, hitCollector);
      addBox(body, 0.5, 0.58, 0.34, 0, 0.76, 0.04, stone, hitCollector);
      addBox(body, 0.38, 0.24, 0.12, 0, 0.86, 0.2, stoneLight, hitCollector);
      // Spiked stone tail
      addBox(body, 0.09, 0.09, 0.48, 0, 0.56, -0.34, stoneDark, hitCollector);
      addBox(body, 0.16, 0.12, 0.16, 0, 0.62, -0.6, stoneLight, hitCollector);
      // Horned gargoyle head & glowing amber sentinel eyes
      addBox(body, 0.36, 0.34, 0.36, 0, 1.22, 0.12, stone, hitCollector);
      addBox(body, 0.08, 0.26, 0.08, -0.16, 1.48, 0.08, stoneDark, hitCollector);
      addBox(body, 0.08, 0.26, 0.08, 0.16, 1.48, 0.08, stoneDark, hitCollector);
      addBox(body, 0.07, 0.06, 0.05, -0.1, 1.26, 0.31, 0xffaa33, undefined, 0xffaa33, 2.5);
      addBox(body, 0.07, 0.06, 0.05, 0.1, 1.26, 0.31, 0xffaa33, undefined, 0xffaa33, 2.5);
      // Clawed stone weapon arm
      weaponPivot.position.set(0.32, 0.88, 0.12);
      addBox(weaponPivot, 0.14, 0.46, 0.14, 0, -0.06, 0.1, stoneDark, hitCollector);
      addBox(weaponPivot, 0.18, 0.16, 0.22, 0, -0.26, 0.2, stoneLight, hitCollector);

      // Articulated jagged stone bat-wings
      leftWing = new THREE.Group();
      leftWing.position.set(-0.26, 0.96, -0.08);
      addBox(leftWing, 0.84, 0.09, 0.46, -0.42, 0.12, -0.06, stoneDark, hitCollector);
      addBox(leftWing, 0.48, 0.07, 0.32, -0.82, 0.02, -0.14, stone, hitCollector);
      body.add(leftWing);

      rightWing = new THREE.Group();
      rightWing.position.set(0.26, 0.96, -0.08);
      addBox(rightWing, 0.84, 0.09, 0.46, 0.42, 0.12, -0.06, stoneDark, hitCollector);
      addBox(rightWing, 0.48, 0.07, 0.32, 0.82, 0.02, -0.14, stone, hitCollector);
      body.add(rightWing);
      break;
    }

    case 'spirit_neutral':
    case 'spirit_fire':
    case 'spirit_ice':
    case 'spirit_lightning':
    case 'spirit_forest':
    case 'spirit_cave':
    case 'spirit_arcane':
    case 'spirit_mountain': {
      // Translucent floating Biome Ghost Spirit raised from Graveyard Sarcophagi!
      const spec = getSpiritSpecByKind(kind);
      const ghostMat = new THREE.MeshStandardMaterial({
        color: spec.primaryHex,
        emissive: spec.glowHex,
        emissiveIntensity: 0.78,
        transparent: true,
        opacity: 0.68,
        roughness: 0.35,
        metalness: 0.1,
        flatShading: true,
        depthWrite: false,
      });
      const wispMat = new THREE.MeshBasicMaterial({
        color: spec.glowHex,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
      });

      // Ethereal hovering spectral cloak & tattered ghost tail (no solid legs!)
      const shroud = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.68, 0.32), ghostMat);
      shroud.position.set(0, 0.94, 0);
      body.add(shroud);
      hitCollector.meshes.push(shroud);
      hitCollector.colors.push(spec.primaryHex);

      const lowerTail = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.56, 6), ghostMat);
      lowerTail.rotation.x = Math.PI;
      lowerTail.position.set(0, 0.38, -0.04);
      body.add(lowerTail);

      // Hooded translucent phantom head + blazing spectral eyes
      const hood = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.36), ghostMat);
      hood.position.set(0, 1.48, 0.02);
      body.add(hood);
      hitCollector.meshes.push(hood);
      hitCollector.colors.push(spec.primaryHex);

      addBox(body, 0.07, 0.06, 0.06, -0.09, 1.5, 0.2, 0xffffff, undefined, spec.glowHex, 3.0);
      addBox(body, 0.07, 0.06, 0.06, 0.09, 1.5, 0.2, 0xffffff, undefined, spec.glowHex, 3.0);

      // Floating ghostly clawed arms & elemental core
      const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 0.14), ghostMat);
      leftArm.position.set(-0.34, 1.0, 0.12);
      leftArm.rotation.x = -0.5;
      body.add(leftArm);

      weaponPivot.position.set(0.34, 1.02, 0.12);
      const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 0.14), ghostMat);
      rightArm.position.set(0, -0.04, 0.14);
      rightArm.rotation.x = -0.6;
      weaponPivot.add(rightArm);

      const spiritOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), wispMat);
      spiritOrb.position.set(0, 0.08, 0.34);
      weaponPivot.add(spiritOrb);

      // Biome-specific crown/halo silhouette so each environment's Spirit looks unmistakable!
      orbitRing = new THREE.Group();
      orbitRing.position.set(0, 1.12, 0);
      const orbCount = spec.powerTier === 'vanguard' ? 4 : 3;
      for (let oi = 0; oi < orbCount; oi++) {
        const oa = (oi / orbCount) * Math.PI * 2;
        const mote = new THREE.Mesh(
          kind === 'spirit_mountain'
            ? new THREE.BoxGeometry(0.16, 0.16, 0.16)
            : new THREE.OctahedronGeometry(0.1, 0),
          wispMat
        );
        mote.position.set(Math.cos(oa) * 0.52, (oi % 2) * 0.16, Math.sin(oa) * 0.52);
        orbitRing.add(mote);
      }
      body.add(orbitRing);
      break;
    }

    case 'bison': {
      // Massive Savanna Bison — hulking shaggy dark-brown shoulder hump, curved horns & sturdy hooves
      const furMain = 0x4f3522;
      const furHump = 0x332014;
      const hornIvory = 0xd9cfb8;

      addBox(leftLeg, 0.18, 0.44, 0.18, -0.26, 0.22, 0.34, 0x261a12, hitCollector);
      addBox(leftLeg, 0.18, 0.44, 0.18, 0.26, 0.22, -0.34, 0x261a12, hitCollector);
      addBox(rightLeg, 0.18, 0.44, 0.18, 0.26, 0.22, 0.34, 0x261a12, hitCollector);
      addBox(rightLeg, 0.18, 0.44, 0.18, -0.26, 0.22, -0.34, 0x261a12, hitCollector);

      // Barrel torso + massive raised shaggy shoulder hump
      addBox(body, 0.72, 0.56, 1.06, 0, 0.68, -0.02, furMain, hitCollector);
      addBox(body, 0.84, 0.62, 0.56, 0, 0.84, 0.24, furHump, hitCollector);
      addBox(body, 0.12, 0.28, 0.12, 0, 0.62, -0.58, furHump, hitCollector);

      // Heavy lowered horned head
      weaponPivot.position.set(0, 0.72, 0.54);
      addBox(weaponPivot, 0.52, 0.44, 0.42, 0, 0.0, 0.12, furHump, hitCollector);
      addBox(weaponPivot, 0.34, 0.24, 0.18, 0, -0.22, 0.18, 0x24160d, hitCollector); // beard
      // Curved ivory horns
      addBox(weaponPivot, 0.22, 0.09, 0.09, -0.34, 0.16, 0.1, hornIvory, hitCollector);
      addBox(weaponPivot, 0.09, 0.22, 0.09, -0.44, 0.26, 0.14, hornIvory, hitCollector);
      addBox(weaponPivot, 0.22, 0.09, 0.09, 0.34, 0.16, 0.1, hornIvory, hitCollector);
      addBox(weaponPivot, 0.09, 0.22, 0.09, 0.44, 0.26, 0.14, hornIvory, hitCollector);
      addBox(weaponPivot, 0.07, 0.06, 0.06, -0.16, 0.06, 0.34, 0xffb838, undefined, 0xff9f24, 2.0);
      addBox(weaponPivot, 0.07, 0.06, 0.06, 0.16, 0.06, 0.34, 0xffb838, undefined, 0xff9f24, 2.0);
      break;
    }

    case 'zebra': {
      // Swift Savanna Zebra — crisp black-and-white striped coat, upright striped mane & nimble legs
      const coatWhite = 0xebe7de;
      const stripeBlack = 0x1b1a1f;

      addBox(leftLeg, 0.12, 0.48, 0.12, -0.17, 0.24, 0.32, coatWhite, hitCollector);
      addBox(leftLeg, 0.12, 0.12, 0.12, -0.17, 0.06, 0.32, stripeBlack, hitCollector);
      addBox(leftLeg, 0.12, 0.48, 0.12, 0.17, 0.24, -0.32, coatWhite, hitCollector);
      addBox(leftLeg, 0.12, 0.12, 0.12, 0.17, 0.06, -0.32, stripeBlack, hitCollector);
      addBox(rightLeg, 0.12, 0.48, 0.12, 0.17, 0.24, 0.32, coatWhite, hitCollector);
      addBox(rightLeg, 0.12, 0.12, 0.12, 0.17, 0.06, 0.32, stripeBlack, hitCollector);
      addBox(rightLeg, 0.12, 0.48, 0.12, -0.17, 0.24, -0.32, coatWhite, hitCollector);
      addBox(rightLeg, 0.12, 0.12, 0.12, -0.17, 0.06, -0.32, stripeBlack, hitCollector);

      // Striped barrel torso
      addBox(body, 0.44, 0.4, 0.94, 0, 0.64, 0, coatWhite, hitCollector);
      for (const sz of [-0.3, -0.1, 0.1, 0.3]) {
        addBox(body, 0.47, 0.32, 0.09, 0, 0.66, sz, stripeBlack, hitCollector);
      }
      addBox(body, 0.09, 0.32, 0.09, 0, 0.56, -0.52, stripeBlack, hitCollector);

      // Neck, upright striped mane & snout
      weaponPivot.position.set(0, 0.82, 0.42);
      addBox(weaponPivot, 0.22, 0.42, 0.24, 0, 0.16, 0.06, coatWhite, hitCollector);
      addBox(weaponPivot, 0.24, 0.08, 0.25, 0, 0.2, 0.06, stripeBlack, hitCollector);
      addBox(weaponPivot, 0.1, 0.38, 0.1, 0, 0.24, -0.06, stripeBlack, hitCollector); // mane
      addBox(weaponPivot, 0.24, 0.22, 0.42, 0, 0.38, 0.22, coatWhite, hitCollector);
      addBox(weaponPivot, 0.18, 0.14, 0.14, 0, 0.34, 0.44, stripeBlack, hitCollector); // muzzle
      addBox(weaponPivot, 0.06, 0.14, 0.06, -0.08, 0.54, 0.12, coatWhite, hitCollector);
      addBox(weaponPivot, 0.06, 0.14, 0.06, 0.08, 0.54, 0.12, coatWhite, hitCollector);
      break;
    }

    case 'elephant': {
      // Colossal Savanna Elephant — broad pillar legs, huge flapping ears, long trunk & curved ivory tusks
      const hideMain = 0x737882;
      const hideShade = 0x575c66;
      const tuskIvory = 0xf2ead6;

      addBox(leftLeg, 0.28, 0.62, 0.28, -0.34, 0.31, 0.4, hideShade, hitCollector);
      addBox(leftLeg, 0.28, 0.62, 0.28, 0.34, 0.31, -0.4, hideShade, hitCollector);
      addBox(rightLeg, 0.28, 0.62, 0.28, 0.34, 0.31, 0.4, hideShade, hitCollector);
      addBox(rightLeg, 0.28, 0.62, 0.28, -0.34, 0.31, -0.4, hideShade, hitCollector);

      // Massive domed body
      addBox(body, 0.96, 0.78, 1.32, 0, 0.94, 0, hideMain, hitCollector);
      addBox(body, 0.84, 0.26, 1.06, 0, 1.36, 0.04, hideShade, hitCollector);
      addBox(body, 0.1, 0.42, 0.1, 0, 0.76, -0.72, hideShade, hitCollector);

      // Head, giant flat-shaded savanna ears, articulated trunk & ivory tusks
      weaponPivot.position.set(0, 1.08, 0.66);
      addBox(weaponPivot, 0.66, 0.62, 0.56, 0, 0.08, 0.16, hideMain, hitCollector);
      // Huge wide African-style ears
      addBox(weaponPivot, 0.44, 0.64, 0.1, -0.5, 0.12, 0.06, hideShade, hitCollector);
      addBox(weaponPivot, 0.44, 0.64, 0.1, 0.5, 0.12, 0.06, hideShade, hitCollector);
      // Long curved trunk
      addBox(weaponPivot, 0.22, 0.56, 0.22, 0, -0.24, 0.44, hideMain, hitCollector);
      addBox(weaponPivot, 0.18, 0.36, 0.22, 0, -0.58, 0.52, hideShade, hitCollector);
      // Curved ivory tusks
      addBox(weaponPivot, 0.1, 0.12, 0.54, -0.22, -0.12, 0.58, tuskIvory, hitCollector);
      addBox(weaponPivot, 0.09, 0.22, 0.1, -0.22, -0.02, 0.84, tuskIvory, hitCollector);
      addBox(weaponPivot, 0.1, 0.12, 0.54, 0.22, -0.12, 0.58, tuskIvory, hitCollector);
      addBox(weaponPivot, 0.09, 0.22, 0.1, 0.22, -0.02, 0.84, tuskIvory, hitCollector);
      addBox(weaponPivot, 0.07, 0.06, 0.06, -0.22, 0.14, 0.44, 0x1a181c, hitCollector);
      addBox(weaponPivot, 0.07, 0.06, 0.06, 0.22, 0.14, 0.44, 0x1a181c, hitCollector);
      break;
    }

    case 'monkey': {
      // Agile Savanna Monkey — russet fur, curled prehensile tail & throwing stone in right paw
      const fur = 0x7d4c2a;
      const tan = 0xd6b084;

      addBox(leftLeg, 0.12, 0.34, 0.12, -0.12, 0.17, 0, fur, hitCollector);
      addBox(rightLeg, 0.12, 0.34, 0.12, 0.12, 0.17, 0, fur, hitCollector);
      addBox(body, 0.34, 0.42, 0.26, 0, 0.52, 0, fur, hitCollector);
      addBox(body, 0.24, 0.32, 0.08, 0, 0.5, 0.12, tan, hitCollector);
      // Curled prehensile tail
      addBox(body, 0.08, 0.08, 0.36, 0, 0.42, -0.26, fur, hitCollector);
      addBox(body, 0.08, 0.32, 0.08, 0, 0.58, -0.42, fur, hitCollector);
      addBox(body, 0.08, 0.08, 0.16, 0, 0.74, -0.34, fur, hitCollector);
      // Head, round ears & tan muzzle
      addBox(body, 0.3, 0.28, 0.28, 0, 0.88, 0.04, fur, hitCollector);
      addBox(body, 0.22, 0.18, 0.1, 0, 0.85, 0.18, tan, hitCollector);
      addBox(body, 0.1, 0.12, 0.06, -0.18, 0.9, 0.04, tan, hitCollector);
      addBox(body, 0.1, 0.12, 0.06, 0.18, 0.9, 0.04, tan, hitCollector);
      addBox(body, 0.05, 0.05, 0.05, -0.07, 0.91, 0.22, 0x1a1412, hitCollector);
      addBox(body, 0.05, 0.05, 0.05, 0.07, 0.91, 0.22, 0x1a1412, hitCollector);
      // Left arm + right throwing arm clutching a savanna stone
      addBox(body, 0.11, 0.36, 0.11, -0.24, 0.54, 0.06, fur, hitCollector);
      weaponPivot.position.set(0.24, 0.66, 0.06);
      addBox(weaponPivot, 0.11, 0.36, 0.11, 0, -0.12, 0.08, fur, hitCollector);
      addBox(weaponPivot, 0.16, 0.16, 0.16, 0, -0.26, 0.18, 0x9e8c72, hitCollector);
      break;
    }

    case 'plains_shaman': {
      // Savanna Plains Shaman — ochre tribal hide robes, horned bone mask headdress & glowing dust totem staff
      const robe = 0x8c4e23;
      const robeTrim = 0xe8b64c;
      const skin = 0x6b4228;

      addBox(leftLeg, 0.16, 0.42, 0.16, -0.12, 0.21, 0, 0x452815, hitCollector);
      addBox(rightLeg, 0.16, 0.42, 0.16, 0.12, 0.21, 0, 0x452815, hitCollector);
      addBox(body, 0.48, 0.66, 0.34, 0, 0.72, 0, robe, hitCollector);
      addBox(body, 0.52, 0.12, 0.38, 0, 0.46, 0, robeTrim, hitCollector);
      addBox(body, 0.58, 0.2, 0.36, 0, 1.0, 0, 0xd4a448, hitCollector); // lion-pelt mantle

      // Head + ceremonial horned bone mask
      addBox(body, 0.34, 0.34, 0.34, 0, 1.26, 0, skin, hitCollector);
      addBox(body, 0.36, 0.36, 0.1, 0, 1.28, 0.16, PALETTE.bone, hitCollector);
      addBox(body, 0.08, 0.24, 0.08, -0.18, 1.5, 0.12, PALETTE.boneDark, hitCollector);
      addBox(body, 0.08, 0.24, 0.08, 0.18, 1.5, 0.12, PALETTE.boneDark, hitCollector);
      addBox(body, 0.07, 0.05, 0.06, -0.09, 1.29, 0.22, 0xffd166, undefined, 0xffb830, 2.4);
      addBox(body, 0.07, 0.05, 0.06, 0.09, 1.29, 0.22, 0xffd166, undefined, 0xffb830, 2.4);

      addBox(body, 0.14, 0.44, 0.14, -0.32, 0.76, 0.06, skin, hitCollector);
      weaponPivot.position.set(0.34, 0.84, 0.08);
      addBox(weaponPivot, 0.14, 0.42, 0.14, 0, -0.12, 0.06, skin, hitCollector);
      // Glowing savanna dust totem staff
      addBox(weaponPivot, 0.08, 1.55, 0.08, 0.06, 0.18, 0.16, 0x52361e, hitCollector);
      addBox(weaponPivot, 0.34, 0.08, 0.08, 0.06, 0.86, 0.16, PALETTE.bone, hitCollector);
      addBox(weaponPivot, 0.22, 0.24, 0.22, 0.06, 1.04, 0.16, 0xffc84a, undefined, 0xffa824, 2.6);
      break;
    }

    case 'lion': {
      // Pride Hunter Lion — swift tawny-gold quadruped with shaggy mane, tufted tail & glowing predator eyes
      const coat = 0xd99b38;
      const mane = 0x8c4c18;
      const belly = 0xf0ca78;

      addBox(leftLeg, 0.15, 0.4, 0.16, -0.2, 0.2, 0.3, coat, hitCollector);
      addBox(leftLeg, 0.15, 0.4, 0.16, 0.2, 0.2, -0.3, coat, hitCollector);
      addBox(rightLeg, 0.15, 0.4, 0.16, 0.2, 0.2, 0.3, coat, hitCollector);
      addBox(rightLeg, 0.15, 0.4, 0.16, -0.2, 0.2, -0.3, coat, hitCollector);

      addBox(body, 0.48, 0.4, 0.94, 0, 0.56, 0, coat, hitCollector);
      addBox(body, 0.38, 0.14, 0.72, 0, 0.38, 0, belly, hitCollector);
      addBox(body, 0.58, 0.46, 0.42, 0, 0.66, 0.3, mane, hitCollector); // mane ruff
      // Tail + dark tuft
      addBox(body, 0.09, 0.09, 0.56, 0, 0.58, -0.64, coat, hitCollector);
      addBox(body, 0.15, 0.15, 0.18, 0, 0.6, -0.94, mane, hitCollector);

      weaponPivot.position.set(0, 0.72, 0.48);
      addBox(weaponPivot, 0.38, 0.34, 0.34, 0, 0.04, 0.1, coat, hitCollector);
      addBox(weaponPivot, 0.22, 0.16, 0.22, 0, -0.04, 0.28, belly, hitCollector);
      addBox(weaponPivot, 0.1, 0.1, 0.08, -0.14, 0.22, 0.08, coat, hitCollector);
      addBox(weaponPivot, 0.1, 0.1, 0.08, 0.14, 0.22, 0.08, coat, hitCollector);
      addBox(weaponPivot, 0.07, 0.05, 0.05, -0.1, 0.08, 0.28, 0xffdf4d, undefined, 0xffa61a, 2.5);
      addBox(weaponPivot, 0.07, 0.05, 0.05, 0.1, 0.08, 0.28, 0xffdf4d, undefined, 0xffa61a, 2.5);
      break;
    }

    case 'lion_king': {
      // LION KING BOSS — Stands regal & bipedal when talking/roaring (body.rotation.x = 0),
      // drops forward onto all four muscular paws to sprint & pounce like a beast (body.rotation.x = 0.78)!
      const goldFur = 0xe8a838;
      const chestCream = 0xf5d487;
      const royalMane = 0x7a3810;
      const darkMane = 0x522108;

      // Strong digitigrade hind legs
      addBox(leftLeg, 0.24, 0.56, 0.24, -0.22, 0.28, -0.04, goldFur, hitCollector);
      addBox(leftLeg, 0.26, 0.14, 0.32, -0.22, 0.07, 0.04, chestCream, hitCollector);
      addBox(rightLeg, 0.24, 0.56, 0.24, 0.22, 0.28, -0.04, goldFur, hitCollector);
      addBox(rightLeg, 0.26, 0.14, 0.32, 0.22, 0.07, 0.04, chestCream, hitCollector);

      // Pivoting upper torso (pivots smoothly around hip height for bipedal <-> quadruped stance!)
      addBox(body, 0.66, 0.82, 0.44, 0, 0.94, 0, goldFur, hitCollector);
      addBox(body, 0.46, 0.64, 0.14, 0, 0.92, 0.2, chestCream, hitCollector);
      // Crimson-and-gold royal war-sash
      addBox(body, 0.7, 0.16, 0.48, 0, 0.62, 0, 0x9c1c1c, hitCollector);
      addBox(body, 0.2, 0.2, 0.5, 0, 0.62, 0, PALETTE.kingGold, hitCollector);

      // Colossal layered royal mane framing head & shoulders
      addBox(body, 0.94, 0.72, 0.64, 0, 1.44, 0.02, royalMane, hitCollector);
      addBox(body, 1.04, 0.46, 0.52, 0, 1.38, -0.06, darkMane, hitCollector);

      // Regal lion head, snout, fangs & blazing sovereign golden eyes
      addBox(body, 0.48, 0.44, 0.46, 0, 1.5, 0.18, goldFur, hitCollector);
      addBox(body, 0.32, 0.22, 0.26, 0, 1.4, 0.42, chestCream, hitCollector);
      addBox(body, 0.14, 0.09, 0.08, 0, 1.45, 0.56, 0x261510, hitCollector); // nose
      addBox(body, 0.12, 0.12, 0.08, -0.19, 1.74, 0.14, goldFur, hitCollector);
      addBox(body, 0.12, 0.12, 0.08, 0.19, 1.74, 0.14, goldFur, hitCollector);
      addBox(body, 0.08, 0.06, 0.06, -0.13, 1.55, 0.42, 0xffe866, undefined, 0xffaa00, 3.0);
      addBox(body, 0.08, 0.06, 0.06, 0.13, 1.55, 0.42, 0xffe866, undefined, 0xffaa00, 3.0);

      // Sovereign Savanna Crown nestled atop the royal mane
      addBox(body, 0.52, 0.14, 0.46, 0, 1.82, 0.14, PALETTE.kingGold, hitCollector, 0xffb824, 0.45);
      addBox(body, 0.1, 0.18, 0.1, -0.18, 1.94, 0.3, PALETTE.kingGold, hitCollector, 0xffc83d, 0.6);
      addBox(body, 0.12, 0.24, 0.12, 0, 1.97, 0.32, PALETTE.kingGold, hitCollector, 0xffd659, 0.75);
      addBox(body, 0.1, 0.18, 0.1, 0.18, 1.94, 0.3, PALETTE.kingGold, hitCollector, 0xffc83d, 0.6);

      // Long swishing lion tail with dark royal tuft
      addBox(body, 0.11, 0.11, 0.68, 0, 0.66, -0.5, goldFur, hitCollector);
      addBox(body, 0.2, 0.2, 0.24, 0, 0.7, -0.88, darkMane, hitCollector);

      // Powerful front forelegs/arms (act as arms when standing bipedal, front paws when crouched quadruped!)
      const leftArm = addBox(body, 0.22, 0.66, 0.22, -0.44, 0.94, 0.18, goldFur, hitCollector);
      leftArm.rotation.x = -0.35;
      addBox(body, 0.24, 0.14, 0.28, -0.44, 0.62, 0.34, chestCream, hitCollector);

      weaponPivot.position.set(0.44, 1.18, 0.12);
      addBox(weaponPivot, 0.22, 0.66, 0.22, 0, -0.26, 0.12, goldFur, hitCollector);
      addBox(weaponPivot, 0.24, 0.14, 0.28, 0, -0.56, 0.24, chestCream, hitCollector);
      // Gleaming golden claws on right paw
      addBox(weaponPivot, 0.05, 0.08, 0.16, -0.07, -0.58, 0.4, 0xfff0b3, hitCollector);
      addBox(weaponPivot, 0.05, 0.08, 0.18, 0, -0.58, 0.42, 0xfff0b3, hitCollector);
      addBox(weaponPivot, 0.05, 0.08, 0.16, 0.07, -0.58, 0.4, 0xfff0b3, hitCollector);
      break;
    }

    case 'earth_elemental': {
      // RARE GIANT EARTH ELEMENTAL — Colossal jagged stone-and-moss titan with glowing amber-emerald rune seams
      // and orbiting rock shards (`orbitRing`)!
      const rockMain = 0x5c5348;
      const rockDark = 0x3b352e;
      const moss = 0x456b32;
      const runeAmber = 0xffb838;

      addBox(leftLeg, 0.34, 0.62, 0.34, -0.28, 0.31, 0, rockDark, hitCollector);
      addBox(rightLeg, 0.34, 0.62, 0.34, 0.28, 0.31, 0, rockDark, hitCollector);

      // Massive craggy boulder torso with moss patches & blazing core fissure
      addBox(body, 1.05, 0.96, 0.72, 0, 1.04, 0, rockMain, hitCollector);
      addBox(body, 0.46, 0.44, 0.76, 0, 1.08, 0.02, runeAmber, undefined, 0xff9424, 2.4);
      addBox(body, 0.42, 0.32, 0.44, -0.62, 1.48, 0, rockDark, hitCollector); // left boulder shoulder
      addBox(body, 0.42, 0.32, 0.44, 0.62, 1.48, 0, rockDark, hitCollector); // right boulder shoulder
      addBox(body, 0.38, 0.14, 0.38, -0.62, 1.66, 0, moss, hitCollector);
      addBox(body, 0.38, 0.14, 0.38, 0.62, 1.66, 0, moss, hitCollector);

      // Jagged monolith head & blazing amber eyes
      addBox(body, 0.56, 0.52, 0.5, 0, 1.72, 0.06, rockMain, hitCollector);
      addBox(body, 0.28, 0.26, 0.26, 0, 2.04, 0.02, rockDark, hitCollector);
      addBox(body, 0.11, 0.08, 0.06, -0.14, 1.76, 0.32, 0xffe478, undefined, runeAmber, 2.8);
      addBox(body, 0.11, 0.08, 0.06, 0.14, 1.76, 0.32, 0xffe478, undefined, runeAmber, 2.8);

      // Colossal stone-boulder fists
      addBox(body, 0.34, 0.88, 0.34, -0.74, 0.96, 0.12, rockMain, hitCollector);
      addBox(body, 0.42, 0.36, 0.42, -0.76, 0.48, 0.16, rockDark, hitCollector);
      weaponPivot.position.set(0.74, 1.32, 0.1);
      addBox(weaponPivot, 0.34, 0.88, 0.34, 0, -0.34, 0.06, rockMain, hitCollector);
      addBox(weaponPivot, 0.44, 0.38, 0.44, 0, -0.8, 0.1, rockDark, hitCollector);

      // Orbiting floating boulders & crackling mineral shards
      orbitRing = new THREE.Group();
      orbitRing.position.set(0, 1.25, 0);
      for (let oi = 0; oi < 5; oi++) {
        const oa = (oi / 5) * Math.PI * 2;
        addBox(
          orbitRing,
          0.22,
          0.2,
          0.22,
          Math.cos(oa) * 1.15,
          (oi % 2) * 0.24 - 0.12,
          Math.sin(oa) * 1.15,
          oi % 2 === 0 ? rockMain : runeAmber,
          undefined,
          oi % 2 === 0 ? undefined : 0xff8c24,
          oi % 2 === 0 ? 0 : 1.6
        );
      }
      body.add(orbitRing);
      break;
    }

    case 'abyssal_demon': {
      // ARCANE PORTAL ARCH-DEMON BOSS — Colossal obsidian-crimson dread lord with sweeping bat wings,
      // curved ram/demon horns, molten magma core & blazing serrated Hellblade!
      const skinDark = 0x261116;
      const skinCrimson = 0x7a1622;
      const magma = 0xff3b24;

      addBox(leftLeg, 0.28, 0.62, 0.28, -0.24, 0.31, 0, skinDark, hitCollector);
      addBox(rightLeg, 0.28, 0.62, 0.28, 0.24, 0.31, 0, skinDark, hitCollector);

      // Armored obsidian-crimson torso with glowing abyssal furnace core
      addBox(body, 0.86, 0.94, 0.56, 0, 1.06, 0, skinCrimson, hitCollector);
      addBox(body, 0.96, 0.24, 0.62, 0, 1.46, 0, skinDark, hitCollector);
      addBox(body, 0.34, 0.38, 0.6, 0, 1.12, 0.02, magma, undefined, 0xff2846, 2.8);

      // Horned skull-visage head & blazing hellfire eyes
      addBox(body, 0.48, 0.48, 0.46, 0, 1.78, 0.06, skinCrimson, hitCollector);
      addBox(body, 0.12, 0.42, 0.12, -0.32, 2.02, 0.02, 0x1a0c10, hitCollector);
      addBox(body, 0.12, 0.36, 0.12, -0.44, 2.26, 0.12, 0x1a0c10, hitCollector);
      addBox(body, 0.12, 0.42, 0.12, 0.32, 2.02, 0.02, 0x1a0c10, hitCollector);
      addBox(body, 0.12, 0.36, 0.12, 0.44, 2.26, 0.12, 0x1a0c10, hitCollector);
      addBox(body, 0.1, 0.07, 0.06, -0.12, 1.82, 0.3, 0xffe478, undefined, 0xff2846, 3.2);
      addBox(body, 0.1, 0.07, 0.06, 0.12, 1.82, 0.3, 0xffe478, undefined, 0xff2846, 3.2);

      // Giant sweeping demonic bat wings!
      leftWing = new THREE.Group();
      leftWing.position.set(-0.42, 1.42, -0.24);
      addBox(leftWing, 1.15, 0.12, 0.12, -0.58, 0.22, -0.1, skinDark, hitCollector);
      addBox(leftWing, 1.1, 0.72, 0.07, -0.62, -0.12, -0.12, 0x4d121c, hitCollector);
      body.add(leftWing);

      rightWing = new THREE.Group();
      rightWing.position.set(0.42, 1.42, -0.24);
      addBox(rightWing, 1.15, 0.12, 0.12, 0.58, 0.22, -0.1, skinDark, hitCollector);
      addBox(rightWing, 1.1, 0.72, 0.07, 0.62, -0.12, -0.12, 0x4d121c, hitCollector);
      body.add(rightWing);

      // Left clawed arm + right arm wielding colossal blazing Hellblade!
      addBox(body, 0.24, 0.74, 0.24, -0.58, 1.02, 0.1, skinCrimson, hitCollector);
      weaponPivot.position.set(0.58, 1.32, 0.1);
      addBox(weaponPivot, 0.24, 0.72, 0.24, 0, -0.28, 0.06, skinCrimson, hitCollector);
      // Blazing Abyssal Hellblade
      addBox(weaponPivot, 0.12, 0.36, 0.12, 0, -0.52, 0.26, 0x1a0c10, hitCollector);
      addBox(weaponPivot, 0.44, 0.12, 0.14, 0, -0.34, 0.28, PALETTE.kingGold, hitCollector);
      addBox(weaponPivot, 0.22, 1.65, 0.08, 0, 0.52, 0.28, magma, undefined, 0xff2846, 2.4);
      break;
    }

    case 'hell_hound': {
      // Abyssal Hellhound — obsidian-crimson demonic beast with magma spine spikes & fiery jaws
      const hide = 0x261216;
      const flame = 0xff3b24;

      addBox(leftLeg, 0.15, 0.38, 0.16, -0.19, 0.19, 0.28, hide, hitCollector);
      addBox(leftLeg, 0.15, 0.38, 0.16, 0.19, 0.19, -0.28, hide, hitCollector);
      addBox(rightLeg, 0.15, 0.38, 0.16, 0.19, 0.19, 0.28, hide, hitCollector);
      addBox(rightLeg, 0.15, 0.38, 0.16, -0.19, 0.19, -0.28, hide, hitCollector);
      addBox(body, 0.48, 0.4, 0.92, 0, 0.52, 0, hide, hitCollector);
      addBox(body, 0.14, 0.16, 0.74, 0, 0.76, 0, flame, undefined, 0xff2846, 2.2);
      addBox(body, 0.12, 0.12, 0.46, 0, 0.58, -0.62, flame, undefined, 0xff2846, 1.8);

      weaponPivot.position.set(0, 0.68, 0.46);
      addBox(weaponPivot, 0.36, 0.32, 0.36, 0, 0.04, 0.1, hide, hitCollector);
      addBox(weaponPivot, 0.22, 0.18, 0.26, 0, -0.02, 0.32, 0x451218, hitCollector);
      addBox(weaponPivot, 0.08, 0.2, 0.08, -0.15, 0.24, 0.04, 0x1a0a0d, hitCollector);
      addBox(weaponPivot, 0.08, 0.2, 0.08, 0.15, 0.24, 0.04, 0x1a0a0d, hitCollector);
      addBox(weaponPivot, 0.07, 0.06, 0.06, -0.1, 0.09, 0.28, 0xffe478, undefined, flame, 2.8);
      addBox(weaponPivot, 0.07, 0.06, 0.06, 0.1, 0.09, 0.28, 0xffe478, undefined, flame, 2.8);
      break;
    }

    default: {
      // Parameterized 3D Voxel Builder for all 30 Thematic Biome Enemy Variants!
      const vSpec = getBiomeVariantSpec(kind);
      if (vSpec) {
        const p = vSpec.primaryHex;
        const s = vSpec.secondaryHex;
        const g = vSpec.glowHex;
        if (vSpec.visualStyle === 'quadruped_beast') {
          addBox(leftLeg, 0.15, 0.38, 0.16, -0.19, 0.19, 0.28, s, hitCollector);
          addBox(leftLeg, 0.15, 0.38, 0.16, 0.19, 0.19, -0.28, s, hitCollector);
          addBox(rightLeg, 0.15, 0.38, 0.16, 0.19, 0.19, 0.28, s, hitCollector);
          addBox(rightLeg, 0.15, 0.38, 0.16, -0.19, 0.19, -0.28, s, hitCollector);
          addBox(body, 0.48, 0.4, 0.92, 0, 0.54, 0, p, hitCollector);
          addBox(body, 0.42, 0.22, 0.38, 0, 0.68, 0.22, s, hitCollector);
          addBox(body, 0.12, 0.12, 0.44, 0, 0.56, -0.58, s, hitCollector);
          weaponPivot.position.set(0, 0.68, 0.46);
          addBox(weaponPivot, 0.36, 0.3, 0.34, 0, 0.04, 0.1, p, hitCollector);
          addBox(weaponPivot, 0.2, 0.16, 0.24, 0, -0.02, 0.32, s, hitCollector);
          addBox(weaponPivot, 0.08, 0.18, 0.08, -0.14, 0.22, 0.08, s, hitCollector);
          addBox(weaponPivot, 0.08, 0.18, 0.08, 0.14, 0.22, 0.08, s, hitCollector);
          addBox(weaponPivot, 0.06, 0.05, 0.05, -0.1, 0.08, 0.27, g, undefined, g, 2.4);
          addBox(weaponPivot, 0.06, 0.05, 0.05, 0.1, 0.08, 0.27, g, undefined, g, 2.4);
        } else if (vSpec.visualStyle === 'winged_flyer') {
          addBox(body, 0.38, 0.46, 0.34, 0, 0.68, 0, p, hitCollector);
          addBox(body, 0.3, 0.28, 0.3, 0, 1.04, 0.06, s, hitCollector);
          addBox(body, 0.07, 0.06, 0.06, -0.08, 1.06, 0.22, g, undefined, g, 2.6);
          addBox(body, 0.07, 0.06, 0.06, 0.08, 1.06, 0.22, g, undefined, g, 2.6);
          leftWing = new THREE.Group();
          leftWing.position.set(-0.22, 0.82, -0.04);
          addBox(leftWing, 0.72, 0.08, 0.42, -0.36, 0, 0, s, hitCollector, g, 0.35);
          body.add(leftWing);
          rightWing = new THREE.Group();
          rightWing.position.set(0.22, 0.82, -0.04);
          addBox(rightWing, 0.72, 0.08, 0.42, 0.36, 0, 0, s, hitCollector, g, 0.35);
          body.add(rightWing);
          weaponPivot.position.set(0.26, 0.72, 0.12);
          addBox(weaponPivot, 0.1, 0.62, 0.1, 0, 0.08, 0.12, g, undefined, g, 1.8);
        } else if (vSpec.visualStyle === 'golem_colossus') {
          addBox(leftLeg, 0.28, 0.56, 0.28, -0.24, 0.28, 0, p, hitCollector);
          addBox(rightLeg, 0.28, 0.56, 0.28, 0.24, 0.28, 0, p, hitCollector);
          addBox(body, 0.86, 0.84, 0.6, 0, 0.96, 0, p, hitCollector);
          addBox(body, 0.96, 0.26, 0.52, 0, 1.32, 0, s, hitCollector);
          addBox(body, 0.28, 0.28, 0.64, 0, 0.98, 0, g, undefined, g, 2.0);
          addBox(body, 0.44, 0.42, 0.4, 0, 1.56, 0.04, p, hitCollector);
          addBox(body, 0.09, 0.06, 0.06, -0.11, 1.6, 0.24, g, undefined, g, 2.6);
          addBox(body, 0.09, 0.06, 0.06, 0.11, 1.6, 0.24, g, undefined, g, 2.6);
          addBox(body, 0.26, 0.72, 0.26, -0.58, 0.88, 0.08, p, hitCollector);
          weaponPivot.position.set(0.58, 1.18, 0.08);
          addBox(weaponPivot, 0.26, 0.72, 0.26, 0, -0.28, 0.06, p, hitCollector);
          addBox(weaponPivot, 0.32, 0.32, 0.32, 0, -0.62, 0.1, s, hitCollector);
        } else if (vSpec.visualStyle === 'knight_heavy') {
          addBox(leftLeg, 0.18, 0.46, 0.18, -0.14, 0.23, 0, p, hitCollector);
          addBox(rightLeg, 0.18, 0.46, 0.18, 0.14, 0.23, 0, p, hitCollector);
          addBox(body, 0.58, 0.68, 0.4, 0, 0.78, 0, p, hitCollector);
          addBox(body, 0.66, 0.2, 0.44, 0, 1.06, 0, s, hitCollector);
          addBox(body, 0.36, 0.36, 0.36, 0, 1.34, 0, p, hitCollector);
          addBox(body, 0.38, 0.09, 0.38, 0, 1.54, 0, s, hitCollector);
          addBox(body, 0.22, 0.06, 0.06, 0, 1.35, 0.19, g, undefined, g, 2.5);
          // Shield on left arm
          addBox(body, 0.12, 0.56, 0.44, -0.4, 0.78, 0.12, s, hitCollector);
          weaponPivot.position.set(0.4, 0.94, 0.08);
          addBox(weaponPivot, 0.16, 0.44, 0.16, 0, -0.14, 0.06, p, hitCollector);
          addBox(weaponPivot, 0.14, 1.24, 0.08, 0, 0.44, 0.2, s, hitCollector, g, 0.65);
        } else if (vSpec.visualStyle === 'humanoid_polearm') {
          addBox(leftLeg, 0.16, 0.44, 0.16, -0.12, 0.22, 0, p, hitCollector);
          addBox(rightLeg, 0.16, 0.44, 0.16, 0.12, 0.22, 0, p, hitCollector);
          addBox(body, 0.5, 0.64, 0.34, 0, 0.74, 0, p, hitCollector);
          addBox(body, 0.54, 0.22, 0.38, 0, 0.96, 0, s, hitCollector);
          addBox(body, 0.34, 0.34, 0.34, 0, 1.26, 0, p, hitCollector);
          addBox(body, 0.08, 0.06, 0.06, -0.09, 1.28, 0.18, g, undefined, g, 2.0);
          addBox(body, 0.08, 0.06, 0.06, 0.09, 1.28, 0.18, g, undefined, g, 2.0);
          addBox(body, 0.14, 0.42, 0.14, -0.34, 0.76, 0.06, p, hitCollector);
          weaponPivot.position.set(0.36, 0.86, 0.08);
          addBox(weaponPivot, 0.07, 1.78, 0.07, 0.04, 0.24, 0.16, PALETTE.woodDark, hitCollector);
          addBox(weaponPivot, 0.3, 0.42, 0.08, 0.06, 1.02, 0.2, s, hitCollector, g, 0.45);
        } else {
          // humanoid_caster (robes, pointed hood/hat & glowing staff/bow)
          addBox(leftLeg, 0.15, 0.4, 0.15, -0.11, 0.2, 0, p, hitCollector);
          addBox(rightLeg, 0.15, 0.4, 0.15, 0.11, 0.2, 0, p, hitCollector);
          addBox(body, 0.46, 0.68, 0.34, 0, 0.72, 0, p, hitCollector);
          addBox(body, 0.52, 0.16, 0.38, 0, 1.02, 0, s, hitCollector);
          addBox(body, 0.34, 0.34, 0.34, 0, 1.26, 0, p, hitCollector);
          addBox(body, 0.24, 0.24, 0.24, 0, 1.52, -0.02, s, hitCollector);
          addBox(body, 0.07, 0.05, 0.06, -0.08, 1.28, 0.18, g, undefined, g, 2.6);
          addBox(body, 0.07, 0.05, 0.06, 0.08, 1.28, 0.18, g, undefined, g, 2.6);
          addBox(body, 0.13, 0.42, 0.13, -0.32, 0.76, 0.06, p, hitCollector);
          weaponPivot.position.set(0.34, 0.84, 0.08);
          addBox(weaponPivot, 0.08, 1.48, 0.08, 0.04, 0.16, 0.14, PALETTE.woodDark, hitCollector);
          addBox(weaponPivot, 0.22, 0.22, 0.22, 0.04, 0.96, 0.14, g, undefined, g, 2.6);
        }
      }
      break;
    }
  }

  root.scale.setScalar(scale);

  const isFriendly =
    faction !== undefined
      ? faction === 'player'
      : kind === 'necromancer' ||
        kind === 'skeleton' ||
        kind === 'skeleton_archer' ||
        kind === 'skeleton_healer' ||
        kind === 'skeleton_brute' ||
        kind === 'skeleton_mage' ||
        kind === 'skeleton_ghost' ||
        isSpiritKind(kind) ||
        kind === 'ally_bat' ||
        kind === 'ally_spider' ||
        kind === 'apprentice_fire' ||
        kind === 'apprentice_ice' ||
        kind === 'apprentice_lightning' ||
        kind === 'golem_clay' ||
        kind === 'golem_stone' ||
        kind === 'golem_blood' ||
        kind === 'ally_dragon_fire' ||
        kind === 'ally_dragon_ice' ||
        kind === 'ally_dragon_lightning' ||
        kind === 'ally_squirrel_king' ||
        kind === 'ally_king' ||
        kind === 'ally_king_fire' ||
        kind === 'ally_king_ice' ||
        kind === 'ally_king_lightning' ||
        kind === 'ally_omniking' ||
        kind === 'ally_bear_king' ||
        kind === 'ally_raccoon_king' ||
        kind === 'ally_two_headed_ogre' ||
        kind === 'ally_hill_giant_king';

  let hpBarBg: THREE.Mesh | undefined;
  let hpBarFill: THREE.Mesh | undefined;

  if (
    kind !== 'necromancer' &&
    kind !== 'champion' &&
    kind !== 'arcane_archmage' &&
    kind !== 'squirrel_king' &&
    kind !== 'goblin_king' &&
    kind !== 'lion_king' &&
    kind !== 'abyssal_demon' &&
    kind !== 'two_headed_ogre' &&
    kind !== 'hill_giant_king' &&
    kind !== 'king' &&
    kind !== 'king_fire' &&
    kind !== 'king_ice' &&
    kind !== 'king_lightning' &&
    kind !== 'omniking' &&
    kind !== 'dragon_fire' &&
    kind !== 'dragon_ice' &&
    kind !== 'dragon_lightning'
  ) {
    const bar = attachMiniHpBar(root, 1.65, 0.9, isFriendly);
    hpBarBg = bar.hpBarBg;
    hpBarFill = bar.hpBarFill;
  }

  return {
    root,
    body,
    weaponPivot,
    leftLeg,
    rightLeg,
    leftWing,
    rightWing,
    mountLegs,
    mountHead,
    riderGroup,
    orbitRing,
    hpBarBg,
    hpBarFill,
    hitFlashMeshes: hitCollector.meshes,
    originalColors: hitCollector.colors,
  };
}

/**
 * Builds a fallen corpse marker with necrotic rising progress ring.
 */
export function buildCorpseMesh(): { mesh: THREE.Group; ringMesh: THREE.Mesh } {
  const mesh = new THREE.Group();

  // Fallen dark body & bone ribs
  addBox(mesh, 0.56, 0.14, 0.34, 0, 0.08, 0, 0x3b2f2d);
  addBox(mesh, 0.24, 0.16, 0.24, 0.3, 0.09, 0.04, PALETTE.boneDark);
  // Dried blood pool
  const blood = new THREE.Mesh(
    new THREE.CircleGeometry(0.46, 10),
    new THREE.MeshBasicMaterial({
      color: 0x4d1014,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
    })
  );
  blood.rotation.x = -Math.PI / 2;
  blood.position.y = 0.025;
  mesh.add(blood);

  // Glowing green rising ring
  const ringMesh = new THREE.Mesh(
    new THREE.RingGeometry(0.48, 0.62, 20),
    new THREE.MeshBasicMaterial({
      color: PALETTE.necroGlow,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  ringMesh.rotation.x = -Math.PI / 2;
  ringMesh.position.y = 0.04;
  mesh.add(ringMesh);

  return { mesh, ringMesh };
}

function buildGothicHouse(seed: number): THREE.Group {
  const house = new THREE.Group();
  const w = 3.2 + (seed % 3) * 0.7;
  const h = 2.6 + (seed % 2) * 0.8;
  const d = 2.8 + ((seed + 1) % 2) * 0.6;
  const roofCol = seed % 2 === 0 ? PALETTE.roofSlate : PALETTE.roofRed;

  // Stone foundation & plaster walls
  addBox(house, w + 0.25, 0.6, d + 0.25, 0, 0.3, 0, PALETTE.stoneDark);
  addBox(house, w, h, d, 0, 0.6 + h / 2, 0, PALETTE.plasterMuted);
  // Timber beams
  addBox(house, 0.18, h, d + 0.08, -w / 2 + 0.1, 0.6 + h / 2, 0, PALETTE.woodDark);
  addBox(house, 0.18, h, d + 0.08, w / 2 - 0.1, 0.6 + h / 2, 0, PALETTE.woodDark);
  addBox(house, w + 0.08, 0.18, d + 0.08, 0, 0.6 + h * 0.55, 0, PALETTE.woodDark);
  // Stepped voxel pitched roof
  addBox(house, w + 0.5, 0.45, d + 0.5, 0, 0.6 + h + 0.22, 0, roofCol);
  addBox(house, w * 0.78, 0.45, d + 0.45, 0, 0.6 + h + 0.66, 0, roofCol);
  addBox(house, w * 0.45, 0.45, d + 0.4, 0, 0.6 + h + 1.1, 0, roofCol);
  // Chimney
  addBox(house, 0.55, 1.4, 0.55, w * 0.28, 0.6 + h + 1.2, -d * 0.2, PALETTE.stoneLight);
  // Warm candlelit windows facing arena
  addBox(house, 0.48, 0.58, 0.1, -w * 0.22, 0.6 + h * 0.52, d / 2 + 0.04, PALETTE.windowWarm, undefined, PALETTE.windowWarm, 1.1);
  addBox(house, 0.48, 0.58, 0.1, w * 0.22, 0.6 + h * 0.52, d / 2 + 0.04, PALETTE.windowWarm, undefined, PALETTE.windowWarm, 1.1);
  // Wooden door
  addBox(house, 0.68, 1.25, 0.12, 0, 0.95, d / 2 + 0.04, PALETTE.woodDark);
  return house;
}

function buildWatchtower(seed: number): THREE.Group {
  const tower = new THREE.Group();
  const h = 5.4 + (seed % 2) * 1.4;
  addBox(tower, 2.8, 0.8, 2.8, 0, 0.4, 0, PALETTE.stoneDark);
  addBox(tower, 2.3, h, 2.3, 0, 0.8 + h / 2, 0, PALETTE.stoneLight);
  // Top battlements platform
  addBox(tower, 2.8, 0.45, 2.8, 0, 0.8 + h + 0.2, 0, PALETTE.stoneDark);
  // Corner merlons (crenelations)
  const topY = 0.8 + h + 0.68;
  for (const sx of [-1.1, 1.1]) {
    for (const sz of [-1.1, 1.1]) {
      addBox(tower, 0.52, 0.58, 0.52, sx, topY, sz, PALETTE.stoneLight);
    }
  }
  // Arrow slit & royal crimson banner
  addBox(tower, 0.18, 0.85, 0.1, 0, 0.8 + h * 0.68, 1.16, 0x100e14);
  addBox(tower, 0.72, 1.55, 0.08, 0, 0.8 + h * 0.45, 1.2, PALETTE.championCape);
  return tower;
}

function buildMausoleum(): THREE.Group {
  const crypt = new THREE.Group();
  addBox(crypt, 3.6, 0.4, 3.8, 0, 0.2, 0, PALETTE.stoneDark);
  addBox(crypt, 3.0, 2.5, 3.2, 0, 1.65, 0, PALETTE.stoneLight);
  addBox(crypt, 3.4, 0.35, 3.6, 0, 3.05, 0, PALETTE.stoneDark);
  addBox(crypt, 2.3, 0.5, 2.6, 0, 3.45, 0, PALETTE.stoneLight);
  // Dark recessed doorway with faint necrotic glow
  addBox(crypt, 1.05, 1.7, 0.2, 0, 1.25, 1.56, 0x0c1410);
  addBox(crypt, 0.45, 0.9, 0.08, 0, 1.1, 1.66, PALETTE.necroGlow, undefined, PALETTE.necroGlow, 0.85);
  // Flanking pillars
  addBox(crypt, 0.36, 2.4, 0.36, -1.15, 1.6, 1.62, PALETTE.stoneDark);
  addBox(crypt, 0.36, 2.4, 0.36, 1.15, 1.6, 1.62, PALETTE.stoneDark);
  return crypt;
}

function buildRuinedArchway(): THREE.Group {
  const arch = new THREE.Group();
  addBox(arch, 0.8, 3.0, 0.8, -1.5, 1.5, 0, PALETTE.stoneLight);
  addBox(arch, 0.8, 3.0, 0.8, 1.5, 1.5, 0, PALETTE.stoneLight);
  addBox(arch, 4.0, 0.65, 0.85, 0, 3.2, 0, PALETTE.stoneDark);
  addBox(arch, 1.2, 0.45, 0.7, -1.1, 3.75, 0, PALETTE.stoneLight);
  return arch;
}

function buildWindmill(rotorsOut: THREE.Object3D[]): THREE.Group {
  const mill = new THREE.Group();
  // Tapered stone base + timber upper mill tower
  addBox(mill, 3.4, 2.2, 3.4, 0, 1.1, 0, PALETTE.stoneDark);
  addBox(mill, 2.8, 3.2, 2.8, 0, 3.8, 0, PALETTE.plasterMuted);
  addBox(mill, 2.4, 1.4, 2.4, 0, 6.1, 0, PALETTE.stoneLight);
  // Pitched shingle cap
  addBox(mill, 2.9, 0.55, 2.9, 0, 7.05, 0, PALETTE.roofSlate);
  addBox(mill, 2.0, 0.55, 2.0, 0, 7.6, 0, PALETTE.roofSlate);
  addBox(mill, 1.0, 0.5, 1.0, 0, 8.1, 0, PALETTE.roofSlate);
  // Warm mill door & loft window
  addBox(mill, 0.85, 1.45, 0.14, 0, 0.75, 1.72, PALETTE.woodDark);
  addBox(mill, 0.52, 0.62, 0.12, 0, 3.9, 1.44, PALETTE.windowWarm, undefined, PALETTE.windowWarm, 1.1);

  // Rotating 4-blade timber & canvas windmill sails!
  const hub = new THREE.Group();
  hub.position.set(0, 5.75, 1.62);
  addBox(hub, 0.48, 0.48, 0.52, 0, 0, 0, PALETTE.woodDark);
  for (let b = 0; b < 4; b++) {
    const blade = new THREE.Group();
    blade.rotation.z = (b * Math.PI) / 2;
    addBox(blade, 0.16, 3.1, 0.12, 0, 1.65, 0.12, PALETTE.woodDark);
    addBox(blade, 0.82, 2.35, 0.06, 0.42, 1.95, 0.16, 0xd8ccb4);
    hub.add(blade);
  }
  mill.add(hub);
  rotorsOut.push(hub);
  return mill;
}

function buildBlacksmithForge(braziersOut: THREE.PointLight[]): THREE.Group {
  const smithy = new THREE.Group();
  // Stone floor & timber lean-to roof
  addBox(smithy, 4.4, 0.35, 3.2, 0, 0.18, 0, PALETTE.stoneDark);
  addBox(smithy, 0.24, 2.7, 0.24, -1.9, 1.5, 1.3, PALETTE.woodDark);
  addBox(smithy, 0.24, 2.7, 0.24, 1.9, 1.5, 1.3, PALETTE.woodDark);
  addBox(smithy, 4.4, 2.5, 0.35, 0, 1.55, -1.4, PALETTE.stoneLight);
  const roof = addBox(smithy, 4.8, 0.35, 3.6, 0, 3.05, 0, PALETTE.roofRed);
  roof.rotation.x = 0.14;
  // Stone furnace chimney & glowing molten hearth
  addBox(smithy, 1.5, 4.6, 1.3, -1.15, 2.3, -0.8, PALETTE.stoneDark);
  addBox(smithy, 0.95, 0.62, 0.55, -1.15, 1.12, -0.08, 0xff6b24, undefined, 0xff5a18, 2.4);
  // Iron anvil & water quench barrel
  addBox(smithy, 0.85, 0.48, 0.45, 0.65, 0.58, 0.35, PALETTE.ironDark);
  addBox(smithy, 1.05, 0.18, 0.5, 0.65, 0.88, 0.35, PALETTE.steel);
  addBox(smithy, 0.65, 0.72, 0.65, 1.55, 0.7, -0.45, PALETTE.woodMuted);
  addBox(smithy, 0.55, 0.08, 0.55, 1.55, 1.07, -0.45, 0x3b7da8);

  const forgeLight = new THREE.PointLight(0xff7b29, 16, 16, 1.6);
  forgeLight.position.set(-0.9, 1.8, 0.7);
  smithy.add(forgeLight);
  braziersOut.push(forgeLight);
  return smithy;
}

function buildChapel(): THREE.Group {
  const chapel = new THREE.Group();
  // Main stone nave
  addBox(chapel, 4.2, 0.6, 5.0, 0, 0.3, 0, PALETTE.stoneDark);
  addBox(chapel, 3.8, 3.2, 4.4, 0, 2.2, 0, PALETTE.stoneLight);
  // Steep gothic slate roof
  addBox(chapel, 4.2, 0.55, 4.8, 0, 4.05, 0, PALETTE.roofSlate);
  addBox(chapel, 3.0, 0.6, 4.7, 0, 4.62, 0, PALETTE.roofSlate);
  addBox(chapel, 1.6, 0.6, 4.6, 0, 5.2, 0, PALETTE.roofSlate);
  // Tall belltower & spire with brass bell
  addBox(chapel, 1.9, 5.2, 1.9, 0, 5.4, 1.15, PALETTE.stoneLight);
  addBox(chapel, 0.68, 0.85, 0.68, 0, 7.2, 1.15, 0xd4a644, undefined, 0xb88628, 0.5);
  addBox(chapel, 2.2, 0.45, 2.2, 0, 8.2, 1.15, PALETTE.roofSlate);
  addBox(chapel, 1.3, 1.6, 1.3, 0, 9.2, 1.15, PALETTE.roofSlate);
  addBox(chapel, 0.45, 1.2, 0.45, 0, 10.5, 1.15, PALETTE.ironDark);
  // Glowing stained-glass rose window & heavy arched oak door
  addBox(chapel, 1.15, 1.15, 0.14, 0, 3.15, 2.22, 0xff9f43, undefined, 0xd96b24, 1.5);
  addBox(chapel, 0.95, 1.75, 0.16, 0, 1.2, 2.22, PALETTE.woodDark);
  return chapel;
}

function buildStoneWell(): THREE.Group {
  const well = new THREE.Group();
  // Stone curbing & dark water
  addBox(well, 2.1, 0.95, 2.1, 0, 0.48, 0, PALETTE.stoneLight);
  addBox(well, 2.3, 0.2, 2.3, 0, 0.98, 0, PALETTE.stoneDark);
  addBox(well, 1.5, 0.12, 1.5, 0, 0.86, 0, 0x24496b);
  // Twin roof posts, pitched wooden shingle roof & hanging bucket
  addBox(well, 0.2, 2.2, 0.2, -0.88, 1.95, 0, PALETTE.woodDark);
  addBox(well, 0.2, 2.2, 0.2, 0.88, 1.95, 0, PALETTE.woodDark);
  addBox(well, 2.4, 0.32, 1.8, 0, 3.1, 0, PALETTE.roofRed);
  addBox(well, 1.7, 0.32, 1.4, 0, 3.4, 0, PALETTE.roofRed);
  addBox(well, 1.6, 0.1, 0.1, 0, 2.4, 0, PALETTE.woodMuted);
  addBox(well, 0.08, 0.78, 0.08, 0, 1.95, 0, 0xb89f6b);
  addBox(well, 0.42, 0.42, 0.42, 0, 1.45, 0, PALETTE.woodMuted);
  return well;
}

function buildTavern(seed: number): THREE.Group {
  const inn = new THREE.Group();
  // Two-story half-timbered dark-fantasy inn
  addBox(inn, 5.4, 0.55, 3.8, 0, 0.28, 0, PALETTE.stoneDark);
  addBox(inn, 5.0, 2.4, 3.4, 0, 1.75, 0, PALETTE.stoneLight);
  // Overhanging timber second story
  addBox(inn, 5.5, 2.2, 3.9, 0, 4.0, 0, PALETTE.plasterMuted);
  for (const bx of [-2.6, 0, 2.6]) {
    addBox(inn, 0.22, 2.2, 3.98, bx, 4.0, 0, PALETTE.woodDark);
  }
  // Pitched roof & chimney
  const roofCol = seed % 2 === 0 ? PALETTE.roofRed : PALETTE.roofSlate;
  addBox(inn, 5.9, 0.5, 4.3, 0, 5.35, 0, roofCol);
  addBox(inn, 4.7, 0.55, 3.6, 0, 5.88, 0, roofCol);
  addBox(inn, 3.1, 0.55, 2.8, 0, 6.42, 0, roofCol);
  addBox(inn, 0.7, 1.8, 0.7, -1.6, 6.4, -0.7, PALETTE.stoneLight);
  // Glowing tavern windows, porch door, ale barrels & hanging signboard
  for (const wx of [-1.5, 0, 1.5]) {
    addBox(inn, 0.65, 0.72, 0.12, wx, 4.05, 1.98, PALETTE.windowWarm, undefined, PALETTE.windowWarm, 1.25);
  }
  addBox(inn, 0.65, 0.72, 0.12, -1.5, 1.8, 1.74, PALETTE.windowWarm, undefined, PALETTE.windowWarm, 1.1);
  addBox(inn, 0.65, 0.72, 0.12, 1.5, 1.8, 1.74, PALETTE.windowWarm, undefined, PALETTE.windowWarm, 1.1);
  addBox(inn, 0.95, 1.55, 0.14, 0, 1.25, 1.74, PALETTE.woodDark);
  // Hanging gilded tavern sign
  addBox(inn, 0.12, 0.12, 0.9, 1.2, 2.75, 2.15, PALETTE.ironDark);
  addBox(inn, 0.72, 0.52, 0.1, 1.2, 2.38, 2.48, 0xd4a644, undefined, 0xb88628, 0.55);
  // Stacked ale barrels beside door
  addBox(inn, 0.58, 0.68, 0.58, -2.1, 0.65, 2.05, PALETTE.woodMuted);
  addBox(inn, 0.58, 0.68, 0.58, -1.45, 0.65, 2.1, PALETTE.woodMuted);
  return inn;
}

function buildWagonAndShed(): THREE.Group {
  const group = new THREE.Group();
  // Rustic timber supply barn/shed in back
  addBox(group, 3.6, 2.1, 2.2, 0, 1.05, -0.9, PALETTE.woodMuted);
  const shedRoof = addBox(group, 4.0, 0.3, 2.7, 0, 2.25, -0.9, PALETTE.roofSlate);
  shedRoof.rotation.x = 0.18;
  // Four-wheeled wooden supply wagon parked in front
  addBox(group, 2.3, 0.65, 1.25, 0.2, 0.82, 0.85, PALETTE.woodDark);
  addBox(group, 0.85, 0.62, 0.82, -0.25, 1.42, 0.85, 0x8f743e);
  addBox(group, 0.7, 0.58, 0.75, 0.65, 1.38, 0.85, PALETTE.woodMuted);
  // 4 spoked wheels
  for (const [wx, wz] of [
    [-0.65, 0.18],
    [1.0, 0.18],
    [-0.65, 1.52],
    [1.0, 1.52],
  ]) {
    addBox(group, 0.64, 0.64, 0.14, wx, 0.36, wz, 0x2b1e14);
  }
  return group;
}

/**
 * Builds two rich rings of modular dark-fantasy structures & props outside the arena circle,
 * including windmills with animated sails, blacksmith forges, chapels, wells, taverns & wagons.
 */
export function buildEnvironmentProps(arenaRadius: number): {
  group: THREE.Group;
  braziers: THREE.PointLight[];
  rotors: THREE.Object3D[];
} {
  const group = new THREE.Group();
  const braziers: THREE.PointLight[] = [];
  const rotors: THREE.Object3D[] = [];

  // Ring 1: Immediate perimeter (braziers, ruined walls, iron fences, trees, gravestones & village wells)
  const innerCount = 44;
  for (let i = 0; i < innerCount; i++) {
    const angle = (i / innerCount) * Math.PI * 2;
    const r = arenaRadius + 1.8 + (i % 3) * 0.95;
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;

    if (i % 15 === 7) {
      const well = buildStoneWell();
      well.position.set(x, 0, z);
      well.lookAt(0, 0, 0);
      group.add(well);
    } else if (i % 5 === 0) {
      // Gothic stone pillar + flickering fire brazier
      const pillar = new THREE.Group();
      pillar.position.set(x, 0, z);
      addBox(pillar, 1.15, 0.5, 1.15, 0, 0.25, 0, PALETTE.stoneDark);
      addBox(pillar, 0.8, 2.3, 0.8, 0, 1.55, 0, PALETTE.stoneLight);
      addBox(pillar, 1.05, 0.28, 1.05, 0, 2.8, 0, PALETTE.ironDark);
      addBox(pillar, 0.5, 0.44, 0.5, 0, 3.1, 0, 0xe86c2c, undefined, 0xe86c2c, 2.6);
      const light = new THREE.PointLight(0xe87d3a, 18, 18, 1.7);
      light.position.set(0, 3.5, 0);
      pillar.add(light);
      braziers.push(light);
      group.add(pillar);
    } else if (i % 4 === 1) {
      // Leafless gnarled dark tree
      const tree = new THREE.Group();
      tree.position.set(x, 0, z);
      tree.rotation.y = i * 1.3;
      addBox(tree, 0.6, 2.7, 0.6, 0, 1.35, 0, PALETTE.woodDark);
      addBox(tree, 1.7, 0.3, 0.3, 0.55, 2.45, 0, PALETTE.woodDark);
      addBox(tree, 0.3, 0.3, 1.5, -0.35, 2.8, 0.4, PALETTE.woodDark);
      addBox(tree, 1.2, 0.25, 0.25, -0.55, 2.0, -0.1, PALETTE.woodDark);
      group.add(tree);
    } else if (i % 4 === 2) {
      // Crumbled stone wall + iron cemetery fence
      const wall = new THREE.Group();
      wall.position.set(x, 0, z);
      wall.lookAt(0, 0, 0);
      addBox(wall, 3.0, 1.15, 0.55, 0, 0.58, 0, PALETTE.stoneDark);
      for (let p = -1.1; p <= 1.1; p += 0.55) {
        addBox(wall, 0.08, 1.05, 0.08, p, 1.65, 0, PALETTE.ironDark);
      }
      addBox(wall, 2.6, 0.08, 0.1, 0, 1.9, 0, PALETTE.ironDark);
      group.add(wall);
    } else {
      // Cluster of weathered gravestones
      const grave = new THREE.Group();
      grave.position.set(x, 0, z);
      grave.rotation.y = angle + Math.PI / 2;
      addBox(grave, 0.85, 1.2, 0.26, 0, 0.6, 0, PALETTE.stoneLight);
      addBox(grave, 0.56, 0.26, 0.26, 0, 1.32, 0, PALETTE.stoneLight);
      addBox(grave, 0.5, 0.72, 0.2, 1.05, 0.36, 0.2, PALETTE.stoneDark);
      group.add(grave);
    }
  }

  // Ring 2: Expanded dark-fantasy town skyline (cottages, taverns, windmills, blacksmiths, chapels, wells, wagons & towers!)
  const outerCount = 32;
  for (let i = 0; i < outerCount; i++) {
    const angle = (i / outerCount) * Math.PI * 2 + 0.11;
    const r = arenaRadius + 7.6 + (i % 3) * 3.5;
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;

    const kind = pickOuterStructureKind(i);
    let structure: THREE.Group;
    switch (kind) {
      case 'watchtower':
        structure = buildWatchtower(i);
        break;
      case 'mausoleum':
        structure = buildMausoleum();
        break;
      case 'archway':
        structure = buildRuinedArchway();
        break;
      case 'windmill':
        structure = buildWindmill(rotors);
        break;
      case 'blacksmith':
        structure = buildBlacksmithForge(braziers);
        break;
      case 'chapel':
        structure = buildChapel();
        break;
      case 'well':
        structure = buildStoneWell();
        break;
      case 'tavern':
        structure = buildTavern(i);
        break;
      case 'wagon_shed':
        structure = buildWagonAndShed();
        break;
      default:
        structure = buildGothicHouse(i);
        break;
    }

    structure.position.set(x, 0, z);
    structure.lookAt(0, 0, 0);
    // Slight organic angle jitter so the village feels handcrafted
    structure.rotation.y += ((i % 3) - 1) * 0.18;
    group.add(structure);
  }

  // Scattered low cracked flagstones inside the arena for spatial ground reference
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + 0.2;
    const r = arenaRadius * (0.45 + (i % 4) * 0.12);
    const slab = new THREE.Mesh(
      unitBoxGeo,
      makeMat(i % 2 === 0 ? 0x26242a : 0x211f24)
    );
    slab.scale.set(1.8 + (i % 2) * 0.8, 0.06, 1.4 + ((i + 1) % 2) * 0.6);
    slab.position.set(Math.cos(a) * r, 0.02, Math.sin(a) * r);
    slab.rotation.y = (i * 0.7) % Math.PI;
    slab.receiveShadow = true;
    group.add(slab);
  }

  return { group, braziers, rotors };
}

export interface BossSoulVisual {
  root: THREE.Group;
  core: THREE.Mesh;
  outerRing: THREE.Mesh;
  innerRing: THREE.Mesh;
  orbitGroup: THREE.Group;
  beam: THREE.Mesh;
}

/**
 * Builds a gleaming, unmistakable 3D Boss Soul pickup relic with orbiting wisps,
 * counter-rotating arcane rings, glowing ground sigil, and skyward soul beacon.
 */
export function buildBossSoulMesh(
  primaryHex: number,
  secondaryHex: number,
  orbScale = 1.15,
  isNecromancer = false
): BossSoulVisual {
  const root = new THREE.Group();

  // Ground pulsing sigil ring
  const groundRing = new THREE.Mesh(
    new THREE.RingGeometry(0.95 * orbScale, 1.32 * orbScale, 28),
    new THREE.MeshBasicMaterial({
      color: primaryHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.72,
    })
  );
  groundRing.rotation.x = -Math.PI / 2;
  groundRing.position.y = 0.06;
  root.add(groundRing);

  // Tall translucent skyward beacon column so player always sees the Boss Soul across the town
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18 * orbScale, 0.56 * orbScale, 9.5, 10, 1, true),
    new THREE.MeshBasicMaterial({
      color: primaryHex,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  beam.position.y = 4.75;
  root.add(beam);

  // Faceted floating Soul Core (octahedron diamond)
  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.54 * orbScale, 0),
    new THREE.MeshStandardMaterial({
      color: secondaryHex,
      emissive: primaryHex,
      emissiveIntensity: 1.55,
      roughness: 0.2,
      metalness: 0.3,
      flatShading: true,
    })
  );
  core.position.y = 1.35;
  root.add(core);

  // Outer rotating arcane halo
  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.86 * orbScale, 0.065 * orbScale, 6, 18),
    new THREE.MeshBasicMaterial({ color: primaryHex })
  );
  outerRing.position.y = 1.35;
  outerRing.rotation.x = Math.PI * 0.34;
  root.add(outerRing);

  // Inner counter-rotating ring
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.68 * orbScale, 0.048 * orbScale, 6, 16),
    new THREE.MeshBasicMaterial({ color: secondaryHex })
  );
  innerRing.position.y = 1.35;
  innerRing.rotation.y = Math.PI * 0.28;
  root.add(innerRing);

  // Orbiting soul wisps (Rival Necromancer souls carry extra crackling wisps to signal extra magic!)
  const orbitGroup = new THREE.Group();
  orbitGroup.position.y = 1.35;
  const wispCount = isNecromancer ? 6 : 4;
  const wispGeo = new THREE.OctahedronGeometry(0.14 * orbScale, 0);
  for (let i = 0; i < wispCount; i++) {
    const a = (i / wispCount) * Math.PI * 2;
    const rad = (isNecromancer ? 1.15 : 0.96) * orbScale;
    const wisp = new THREE.Mesh(
      wispGeo,
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? secondaryHex : primaryHex })
    );
    wisp.position.set(Math.cos(a) * rad, Math.sin(a * 2) * 0.26, Math.sin(a) * rad);
    orbitGroup.add(wisp);
  }
  root.add(orbitGroup);

  return { root, core, outerRing, innerRing, orbitGroup, beam };
}

/**
 * Builds a flying 3D cackling voxel skull projectile for random Magic Missile shots.
 */
export function buildMagicMissileSkullMesh(glowHex: number): THREE.Group {
  const g = new THREE.Group();
  const boneMat = new THREE.MeshStandardMaterial({
    color: PALETTE.bone,
    emissive: glowHex,
    emissiveIntensity: 0.45,
    flatShading: true,
  });
  const eyeMat = new THREE.MeshBasicMaterial({ color: glowHex });
  const darkMat = new THREE.MeshBasicMaterial({ color: 0x121018 });

  const cranium = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.3), boneMat);
  cranium.position.y = 0.05;
  g.add(cranium);

  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.11, 0.18), boneMat);
  jaw.position.set(0, -0.11, 0.04);
  g.add(jaw);

  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 0.04), eyeMat);
  eyeL.position.set(-0.075, 0.05, 0.15);
  g.add(eyeL);
  const eyeR = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 0.04), eyeMat);
  eyeR.position.set(0.075, 0.05, 0.15);
  g.add(eyeR);

  const nose = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 0.04), darkMat);
  nose.position.set(0, -0.02, 0.15);
  g.add(nose);

  // Trailing spectral comet tail behind the flying skull
  const tail = new THREE.Mesh(
    new THREE.ConeGeometry(0.14, 0.56, 6),
    new THREE.MeshBasicMaterial({ color: glowHex, transparent: true, opacity: 0.72 })
  );
  tail.rotation.x = -Math.PI / 2;
  tail.position.set(0, 0.02, -0.34);
  g.add(tail);

  return g;
}

/**
 * Builds a collectible 3D dropped Enemy Soul pickup themed to the enemy's tier & character:
 * - basic ('wisp'): compact glowing octahedron wisp
 * - elite ('crystal'): elongated diamond shard with orbiting energy ring
 * - miniboss ('crown_orb'): radiant orb with crossed halo rings & floating elemental sparks
 * - boss ('sovereign_core'): colossal multifaceted icosahedron core with twin halo rings & crown spires
 */
export function buildEnemySoulDropMesh(specOrValue: EnemySoulDropSpec | number): {
  root: THREE.Group;
  core: THREE.Mesh;
  ring: THREE.Mesh;
} {
  const spec: EnemySoulDropSpec =
    typeof specOrValue === 'number'
      ? {
          tier: specOrValue >= 8 ? 'boss' : specOrValue >= 4 ? 'miniboss' : specOrValue >= 2 ? 'elite' : 'basic',
          value: specOrValue,
          shape: specOrValue >= 8 ? 'sovereign_core' : specOrValue >= 4 ? 'crown_orb' : specOrValue >= 2 ? 'crystal' : 'wisp',
          primaryHex: specOrValue >= 8 ? 0xffe07a : specOrValue >= 4 ? 0xffb830 : specOrValue >= 2 ? 0xc86bff : 0x56f0c8,
          secondaryHex: specOrValue >= 4 ? 0xffffff : 0xb8ffe8,
          cssColor: '#6df2cf',
          scale: specOrValue >= 8 ? 1.6 : specOrValue >= 4 ? 1.35 : specOrValue >= 2 ? 1.12 : 0.86,
        }
      : specOrValue;

  const { primaryHex, secondaryHex, scale, shape } = spec;
  const root = new THREE.Group();
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.26 * scale, 0.44 * scale, shape === 'sovereign_core' ? 24 : 16),
    new THREE.MeshBasicMaterial({
      color: primaryHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: shape === 'wisp' ? 0.58 : 0.78,
      depthWrite: false,
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.04;
  root.add(ring);

  let coreGeo: THREE.BufferGeometry;
  if (shape === 'sovereign_core') {
    coreGeo = new THREE.IcosahedronGeometry(0.28 * scale, 0);
  } else if (shape === 'crown_orb') {
    coreGeo = new THREE.DodecahedronGeometry(0.25 * scale, 0);
  } else if (shape === 'crystal') {
    coreGeo = new THREE.OctahedronGeometry(0.23 * scale, 0);
    coreGeo.scale(0.82, 1.48, 0.82);
  } else {
    coreGeo = new THREE.OctahedronGeometry(0.22 * scale, 0);
  }

  const core = new THREE.Mesh(
    coreGeo,
    new THREE.MeshBasicMaterial({
      color: primaryHex,
      transparent: true,
      opacity: 0.94,
    })
  );
  core.position.y = shape === 'sovereign_core' ? 0.84 : shape === 'crown_orb' ? 0.74 : 0.62;
  root.add(core);

  const inner = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.11 * scale, 0),
    new THREE.MeshBasicMaterial({ color: secondaryHex })
  );
  core.add(inner);

  if (shape === 'crystal' || shape === 'crown_orb' || shape === 'sovereign_core') {
    const halo1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.32 * scale, 0.028 * scale, 6, 18),
      new THREE.MeshBasicMaterial({ color: secondaryHex, transparent: true, opacity: 0.85 })
    );
    halo1.rotation.x = Math.PI / 3;
    core.add(halo1);
  }

  if (shape === 'crown_orb' || shape === 'sovereign_core') {
    const halo2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.38 * scale, 0.025 * scale, 6, 18),
      new THREE.MeshBasicMaterial({ color: primaryHex, transparent: true, opacity: 0.8 })
    );
    halo2.rotation.y = Math.PI / 2;
    halo2.rotation.x = -Math.PI / 4;
    core.add(halo2);
  }

  if (shape === 'sovereign_core') {
    // 3 vertical crown spire shards floating around Boss Souls!
    const spireGeo = new THREE.ConeGeometry(0.06 * scale, 0.28 * scale, 4);
    const spireMat = new THREE.MeshBasicMaterial({ color: secondaryHex });
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const sp = new THREE.Mesh(spireGeo, spireMat);
      sp.position.set(Math.cos(a) * 0.26 * scale, 0.34 * scale, Math.sin(a) * 0.26 * scale);
      core.add(sp);
    }
  }

  return { root, core, ring };
}

/**
 * Builds a translucent rising Soul Phantom spawned when a player horde minion dies and fades away.
 */
export function buildMinionFadingSoulMesh(colorHex = 0x7be8c4): {
  group: THREE.Group;
  materials: THREE.MeshBasicMaterial[];
} {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });
  const headMat = new THREE.MeshBasicMaterial({
    color: 0xdffef4,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
  });

  // Ghostly skull-like rising soul phantom + trailing vapor tail
  const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), headMat);
  head.position.y = 0.2;
  group.add(head);

  const wispTail = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.6, 6), bodyMat);
  wispTail.rotation.x = Math.PI;
  wispTail.position.y = -0.18;
  group.add(wispTail);

  return { group, materials: [bodyMat, headMat] };
}

/**
 * Etches discovered per-run Body Rune Tattoos visibly onto the 3D Necromancer rig
 * (chestplate ribcage, brow, pauldrons, and forearms) — callable live mid-battle or on the Character Screen!
 */
export function attachRuneTattoosToRig(
  rig: UnitVisualRig,
  runes?: readonly RuneId[]
): void {
  if (rig.runeTattooGroup) {
    rig.body.remove(rig.runeTattooGroup);
    rig.runeTattooGroup = undefined;
  }
  if (!runes || runes.length === 0) return;

  const group = new THREE.Group();
  const slotOffsets: Record<string, Array<[number, number, number, number, number, number]>> = {
    chest: [
      [0, 0.88, 0.215, 0.12, 0.24, 0.04],
      [-0.13, 0.82, 0.21, 0.08, 0.18, 0.04],
      [0.13, 0.82, 0.21, 0.08, 0.18, 0.04],
    ],
    brow: [
      [0, 1.48, 0.23, 0.14, 0.06, 0.04],
      [-0.14, 1.44, 0.22, 0.06, 0.1, 0.04],
    ],
    left_shoulder: [
      [-0.36, 1.18, 0.12, 0.12, 0.14, 0.18],
      [-0.38, 1.1, -0.06, 0.1, 0.12, 0.14],
    ],
    right_shoulder: [
      [0.36, 1.18, 0.12, 0.12, 0.14, 0.18],
      [0.38, 1.1, -0.06, 0.1, 0.12, 0.14],
    ],
    left_arm: [
      [-0.35, 0.86, 0.1, 0.08, 0.2, 0.08],
      [-0.35, 0.72, 0.14, 0.08, 0.14, 0.08],
    ],
    right_arm: [
      [0.35, 0.86, 0.1, 0.08, 0.2, 0.08],
      [0.35, 0.72, 0.14, 0.08, 0.14, 0.08],
    ],
  };
  const slotCounts: Record<string, number> = {};

  for (const runeId of runes) {
    const def = RUNE_DEFS[runeId];
    if (!def) continue;
    const count = slotCounts[def.bodySlot] ?? 0;
    slotCounts[def.bodySlot] = count + 1;
    const list = slotOffsets[def.bodySlot] ?? slotOffsets.chest;
    const [x, y, z, w, h, d] = list[count % list.length];
    addBox(group, w, h, d, x, y, z, def.colorHex, undefined, def.colorHex, 2.7);
  }

  rig.body.add(group);
  rig.runeTattooGroup = group;
}

/**
 * Builds a gleaming 3D Treasure Chest (max 1 per King's Domain) with hinged lid & glowing golden beacon ring!
 */
export function buildTreasureChestMesh(): {
  root: THREE.Group;
  lidPivot: THREE.Group;
  beaconRing: THREE.Mesh;
  glowLight: THREE.PointLight;
} {
  const root = new THREE.Group();

  // Heavy oak chest base & gilded gold trim bands
  addBox(root, 1.35, 0.68, 0.88, 0, 0.34, 0, 0x4f321e);
  addBox(root, 1.42, 0.12, 0.94, 0, 0.1, 0, PALETTE.kingGold);
  addBox(root, 1.42, 0.12, 0.94, 0, 0.62, 0, PALETTE.kingGold);
  addBox(root, 0.18, 0.24, 0.1, 0, 0.56, 0.46, 0xffe484, undefined, 0xffc83d, 2.2);

  // Hinged vaulted chest lid (swings open on discovery!)
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.68, -0.44);
  addBox(lidPivot, 1.38, 0.32, 0.9, 0, 0.16, 0.44, 0x5c3a22);
  addBox(lidPivot, 1.18, 0.14, 0.72, 0, 0.36, 0.44, 0x4b2e1b);
  addBox(lidPivot, 0.16, 0.44, 0.94, -0.46, 0.2, 0.44, PALETTE.kingGold);
  addBox(lidPivot, 0.16, 0.44, 0.94, 0.46, 0.2, 0.44, PALETTE.kingGold);
  root.add(lidPivot);

  // Glowing golden rune circle under chest
  const beaconRing = new THREE.Mesh(
    new THREE.RingGeometry(1.15, 1.55, 28),
    new THREE.MeshBasicMaterial({
      color: 0xffd166,
      transparent: true,
      opacity: 0.68,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  beaconRing.rotation.x = -Math.PI / 2;
  beaconRing.position.y = 0.06;
  root.add(beaconRing);

  const glowLight = new THREE.PointLight(0xffc83d, 14, 12, 1.6);
  glowLight.position.set(0, 1.4, 0);
  root.add(glowLight);

  return { root, lidPivot, beaconRing, glowLight };
}

/**
 * Builds a biome-themed interactive Graveyard Sarcophagus with a sliding carved stone lid
 * and glowing stand-in-circle Soul channel ring!
 */
export function buildInteractiveSarcophagusMesh(theme: TownTheme): {
  root: THREE.Group;
  lidMesh: THREE.Group;
  outerRing: THREE.Mesh;
  progressDisc: THREE.Mesh;
  spiritLight: THREE.PointLight;
} {
  const spec = getSpiritSpecForTheme(theme);
  const root = new THREE.Group();

  // Carved stone plinth & coffin body
  addBox(root, 2.3, 0.26, 1.45, 0, 0.13, 0, 0x3b3d45);
  addBox(root, 1.95, 0.62, 1.08, 0, 0.57, 0, 0x4f525c);
  // Glowing spectral seam inside the sarcophagus
  addBox(root, 1.72, 0.14, 0.86, 0, 0.86, 0, spec.glowHex, undefined, spec.glowHex, 2.4);

  // Sliding heavy carved stone lid with glowing biome rune
  const lidMesh = new THREE.Group();
  lidMesh.position.set(0, 0.96, 0);
  addBox(lidMesh, 2.08, 0.22, 1.18, 0, 0, 0, 0x5d616c);
  addBox(lidMesh, 1.4, 0.12, 0.72, 0, 0.14, 0, 0x4a4e57);
  addBox(lidMesh, 0.85, 0.06, 0.18, 0, 0.21, 0, spec.primaryHex, undefined, spec.glowHex, 2.2);
  addBox(lidMesh, 0.18, 0.06, 0.54, 0, 0.21, 0, spec.primaryHex, undefined, spec.glowHex, 2.2);
  root.add(lidMesh);

  // Stand-in-circle channel perimeter ring
  const outerRing = new THREE.Mesh(
    new THREE.RingGeometry(SARCOPHAGUS_TUNING.channelRadius - 0.16, SARCOPHAGUS_TUNING.channelRadius, 36),
    new THREE.MeshBasicMaterial({
      color: spec.glowHex,
      transparent: true,
      opacity: 0.56,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.position.y = 0.055;
  root.add(outerRing);

  // Expanding progress disc that fills cleanly from 0 -> 1 over the 1.2s channel!
  const progressDisc = new THREE.Mesh(
    new THREE.CircleGeometry(SARCOPHAGUS_TUNING.channelRadius - 0.14, 32),
    new THREE.MeshBasicMaterial({
      color: spec.primaryHex,
      transparent: true,
      opacity: 0.32,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  progressDisc.rotation.x = -Math.PI / 2;
  progressDisc.position.y = 0.05;
  progressDisc.scale.set(0.01, 0.01, 1);
  root.add(progressDisc);

  const spiritLight = new THREE.PointLight(spec.glowHex, 12, 11, 1.6);
  spiritLight.position.set(0, 1.5, 0);
  root.add(spiritLight);

  return { root, lidMesh, outerRing, progressDisc, spiritLight };
}

/**
 * Builds a swirling 3D Necrotic Teleport Portal opened after slaying an Endless Milestone Boss.
 * Walking into the portal warps your surviving horde straight into the next area's Starting Graveyard!
 */
export function buildEndlessPortalMesh(): {
  root: THREE.Group;
  vortexRing: THREE.Mesh;
  innerDisc: THREE.Mesh;
  beaconRing: THREE.Mesh;
  portalLight: THREE.PointLight;
} {
  const root = new THREE.Group();

  // Carved obsidian graveyard stone archway
  addBox(root, 0.55, 3.6, 0.72, -1.65, 1.8, 0, 0x2c2b34);
  addBox(root, 0.55, 3.6, 0.72, 1.65, 1.8, 0, 0x2c2b34);
  addBox(root, 3.9, 0.58, 0.86, 0, 3.72, 0, 0x3b3846);
  addBox(root, 0.42, 0.42, 0.42, 0, 4.18, 0.12, 0x62e688, undefined, 0x62e688, 2.4);

  // Swirling emerald-violet vortex ring & translucent core
  const vortexRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.38, 0.16, 8, 24),
    new THREE.MeshBasicMaterial({
      color: 0xa878ff,
      transparent: true,
      opacity: 0.9,
    })
  );
  vortexRing.position.set(0, 1.9, 0);
  root.add(vortexRing);

  const innerDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.26, 24),
    new THREE.MeshBasicMaterial({
      color: 0x56f0b0,
      transparent: true,
      opacity: 0.52,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  innerDisc.position.set(0, 1.9, 0);
  root.add(innerDisc);

  // Pulsing ground walk-in ring
  const beaconRing = new THREE.Mesh(
    new THREE.RingGeometry(1.85, 2.35, 32),
    new THREE.MeshBasicMaterial({
      color: 0x62e688,
      transparent: true,
      opacity: 0.68,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  beaconRing.rotation.x = -Math.PI / 2;
  beaconRing.position.y = 0.07;
  root.add(beaconRing);

  const portalLight = new THREE.PointLight(0x78e08f, 22, 16, 1.5);
  portalLight.position.set(0, 2.0, 0.5);
  root.add(portalLight);

  return { root, vortexRing, innerDisc, beaconRing, portalLight };
}

/**
 * Builds the Optional Arcane Abyssal Demon Portal for Magic Temple environments:
 * jagged obsidian-crimson horned rift archway with swirling hellfire vortex & danger ring!
 * Touching it is 100% optional — stepping inside summons the Arch-Demon Boss & its hellish legion.
 */
export function buildArcaneDemonPortalMesh(): {
  root: THREE.Group;
  vortexRing: THREE.Mesh;
  innerDisc: THREE.Mesh;
  beaconRing: THREE.Mesh;
  portalLight: THREE.PointLight;
} {
  const root = new THREE.Group();

  // Jagged horned obsidian rift pillars
  addBox(root, 0.68, 4.1, 0.78, -1.78, 2.05, 0, 0x1d121c);
  addBox(root, 0.68, 4.1, 0.78, 1.78, 2.05, 0, 0x1d121c);
  addBox(root, 4.2, 0.64, 0.9, 0, 4.18, 0, 0x2b1420);
  // Horned demonic crest atop the archway
  addBox(root, 0.24, 0.95, 0.24, -1.15, 4.72, 0, 0x5c111d);
  addBox(root, 0.24, 0.95, 0.24, 1.15, 4.72, 0, 0x5c111d);
  addBox(root, 0.56, 0.56, 0.46, 0, 4.65, 0.14, 0xff2846, undefined, 0xff2846, 2.6);

  // Swirling crimson-violet hellfire vortex ring & core
  const vortexRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.48, 0.18, 8, 24),
    new THREE.MeshBasicMaterial({
      color: 0xff2846,
      transparent: true,
      opacity: 0.92,
    })
  );
  vortexRing.position.set(0, 2.05, 0);
  root.add(vortexRing);

  const innerDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.36, 24),
    new THREE.MeshBasicMaterial({
      color: 0xb81856,
      transparent: true,
      opacity: 0.64,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  innerDisc.position.set(0, 2.05, 0);
  root.add(innerDisc);

  // Ominous pulsing crimson-gold touch ring on the floor
  const beaconRing = new THREE.Mesh(
    new THREE.RingGeometry(2.15, 2.75, 32),
    new THREE.MeshBasicMaterial({
      color: 0xff3b24,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  beaconRing.rotation.x = -Math.PI / 2;
  beaconRing.position.y = 0.08;
  root.add(beaconRing);

  const portalLight = new THREE.PointLight(0xff2846, 26, 18, 1.5);
  portalLight.position.set(0, 2.1, 0.6);
  root.add(portalLight);

  return { root, vortexRing, innerDisc, beaconRing, portalLight };
}
