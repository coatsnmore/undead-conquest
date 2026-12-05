import * as THREE from 'three';
import { attachRuneTattoosToRig, buildUnitRig, PALETTE } from '../art/voxelBuilder';
import { attachWebGLContextRecovery, disposeAuxiliaryRenderer } from '../scene/webglLifecycle';
import type { RuneId, UnitKind, UnitVisualRig } from '../types';
import {
  CHARACTER_GRAVEYARD_SCENERY_SPEC,
  CHARACTER_SHOWCASE_CAMERA_BOX,
  clampShowcaseCameraPosition,
  computeOutsideFenceTrees,
  computePerimeterGraveyardRuins,
  computeShowcaseCameraFraming,
  computeShowcaseHordeFormation,
  type ShowcaseCameraState,
} from './characterStats';
import type { HordeHoverTooltipData, ShowcaseRosterEntry } from './hordePreview';

export interface CharacterShowcaseOptions {
  heroEntry?: ShowcaseRosterEntry;
  hordeEntries?: ShowcaseRosterEntry[];
  onHoverChange?: (tooltip: HordeHoverTooltipData | null) => void;
  interactive?: boolean;
  runes?: readonly RuneId[];
}

interface AnimatedUnitEntry {
  kind: UnitKind;
  rig: UnitVisualRig;
  baseY: number;
  baseRotY: number;
  phase: number;
  isHero: boolean;
  scale: number;
  tooltip?: HordeHoverTooltipData;
}

interface GraveyardWisp {
  mesh: THREE.Mesh;
  x: number;
  y: number;
  z: number;
  vy: number;
  phase: number;
}

/**
 * Renders a live, animated 3D Graveyard Showcase diorama for the Character Screen (`C` key / Pause Menu):
 * - Moonlit foggy gothic graveyard with stone gravestones, crosses, iron cemetery fence, dead trees & glowing shadow eyes
 * - The Necromancer hero framed in front with idle breathing, staff sway & bone-crown silhouette
 * - The player's animated undead horde (Skeletons, Brutes, Archers, Healers, Skeleton Ghosts & recruited Lieutenants)
 *   arranged in tiered ranks behind the Necromancer!
 * Must always call `.dispose()` when the Character Screen closes to prevent WebGL leaks.
 */
export class CharacterShowcaseRenderer {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private rafId: number | null = null;
  private disposed = false;
  private readonly cleanupListeners: Array<() => void> = [];

  constructor(canvas: HTMLCanvasElement, hordeKinds: UnitKind[], options?: CharacterShowcaseOptions) {
    const getViewportSize = (): { w: number; h: number } => ({
      w: Math.max(320, canvas.clientWidth || window.innerWidth || 1280),
      h: Math.max(240, canvas.clientHeight || window.innerHeight || 720),
    });
    const initSize = getViewportSize();

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(initSize.w, initSize.h, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    const detachContextRecovery = attachWebGLContextRecovery(canvas, {});
    this.cleanupListeners.push(detachContextRecovery);

    const showcaseSeed = Math.floor(Math.random() * 1_000_000) + 1;
    const formations = computeShowcaseHordeFormation(hordeKinds, showcaseSeed);
    const { defaultCam } = computeShowcaseCameraFraming(hordeKinds, formations);
    const fogDensity = Math.max(0.02, 0.056 - Math.max(0, defaultCam.distance - 8.5) * 0.002);
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b1016);
    this.scene.fog = new THREE.FogExp2(0x0b1016, fogDensity);

    this.camera = new THREE.PerspectiveCamera(36, initSize.w / initSize.h, 0.1, 120);
    this.camera.position.set(0.25, 2.35, 6.8);
    this.camera.lookAt(0, 1.15, -0.55);

    const onResize = (): void => {
      if (this.disposed) return;
      const sz = getViewportSize();
      this.camera.aspect = sz.w / Math.max(1, sz.h);
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(sz.w, sz.h, false);
    };
    window.addEventListener('resize', onResize);
    this.cleanupListeners.push(() => window.removeEventListener('resize', onResize));

    // Moonlit gothic graveyard 3-point lighting
    const hemi = new THREE.HemisphereLight(0x88b4d8, 0x16211c, 0.9);
    this.scene.add(hemi);

    const moonKey = new THREE.DirectionalLight(0xcbe2ff, 1.95);
    moonKey.position.set(4.0, 6.5, 4.5);
    this.scene.add(moonKey);

    const necroRim = new THREE.DirectionalLight(PALETTE.necroGlow, 1.35);
    necroRim.position.set(-4.2, 3.2, -3.5);
    this.scene.add(necroRim);

    const lanternGlow = new THREE.PointLight(0x62e688, 5.2, 12, 1.6);
    lanternGlow.position.set(0, 1.3, 1.8);
    this.scene.add(lanternGlow);

    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const addBox = (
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
    ): THREE.Mesh => {
      const m = new THREE.Mesh(
        boxGeo,
        new THREE.MeshStandardMaterial({
          color,
          roughness: 0.9,
          metalness: 0.12,
          flatShading: true,
          emissive,
          emissiveIntensity,
        })
      );
      m.scale.set(w, h, d);
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    };

    // Graveyard mossy earth floor & stone crypt path (expanded to fit huge late-game hordes!)
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(92, 92),
      new THREE.MeshStandardMaterial({
        color: 0x17201b,
        roughness: 0.96,
        flatShading: true,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    this.scene.add(floor);

    // Cracked necromantic stone dais beneath the centrally framed Necromancer
    const daisRing = new THREE.Mesh(
      new THREE.RingGeometry(1.0, 1.26, 32),
      new THREE.MeshBasicMaterial({
        color: PALETTE.necroGlow,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    daisRing.rotation.x = -Math.PI / 2;
    daisRing.position.set(0, 0.02, 1.1);
    this.scene.add(daisRing);

    const deepestRowZ = formations.reduce((minZ, p) => Math.min(minZ, p.z), -3.2);
    const fenceZ = Math.min(-7.2, deepestRowZ - 2.6);

    // Distant gothic iron graveyard fence & stone gate pillars pushed cleanly behind the full army
    for (let i = -16; i <= 16; i++) {
      const fx = i * 1.2;
      addBox(this.scene, 0.07, 1.85, 0.07, fx, 0.92, fenceZ, 0x22262e);
    }
    addBox(this.scene, 39.2, 0.09, 0.09, 0, 1.55, fenceZ, 0x262a33);
    addBox(this.scene, 39.2, 0.09, 0.09, 0, 0.6, fenceZ, 0x262a33);
    addBox(this.scene, 0.56, 2.75, 0.56, -3.5, 1.38, fenceZ + 0.1, 0x3b3f47);
    addBox(this.scene, 0.56, 2.75, 0.56, 3.5, 1.38, fenceZ + 0.1, 0x3b3f47);
    // Lanterns atop gate pillars
    addBox(this.scene, 0.26, 0.34, 0.26, -3.5, 2.9, fenceZ + 0.1, 0x78e08f, PALETTE.necroGlow, 2.1);
    addBox(this.scene, 0.26, 0.34, 0.26, 3.5, 2.9, fenceZ + 0.1, 0x78e08f, PALETTE.necroGlow, 2.1);

    // Full glowing moon disc rising behind the dark woodland outside the graveyard fence
    const moonMesh = new THREE.Mesh(
      new THREE.CircleGeometry(1.65, 24),
      new THREE.MeshBasicMaterial({ color: 0xd8ecff, transparent: true, opacity: 0.72 })
    );
    moonMesh.position.set(-3.8, 6.4, fenceZ - 12.5);
    this.scene.add(moonMesh);

    // 1. Large ancient gnarled tree INSIDE the confines of the graveyard on the foreground left side!
    {
      const fgSpec = CHARACTER_GRAVEYARD_SCENERY_SPEC.foregroundTree;
      const fgTree = new THREE.Group();
      fgTree.position.set(fgSpec.x, 0, fgSpec.z);
      fgTree.rotation.y = 0.28;
      // Buttressed gnarled trunk & flared surface roots gripping the graveyard turf
      addBox(fgTree, 1.05, fgSpec.trunkHeight, 1.0, 0, fgSpec.trunkHeight * 0.5, 0, 0x2b1f18);
      addBox(fgTree, 0.72, fgSpec.trunkHeight * 0.62, 0.76, -0.35, fgSpec.trunkHeight * 0.31, 0.25, 0x231914);
      for (const [rx, rz, ry] of [
        [-0.85, 0.45, 0.5],
        [0.9, 0.55, -0.55],
        [0.45, -0.85, 1.2],
        [-0.55, -0.75, -1.1],
      ] as Array<[number, number, number]>) {
        const root = addBox(fgTree, 1.35, 0.42, 0.44, rx, 0.2, rz, 0x261b15);
        root.rotation.y = ry;
      }
      // Reaching crooked ancient boughs framing the left foreground without obscuring center stage
      const bough1 = addBox(fgTree, 2.8, 0.38, 0.38, 1.35, 3.85, 0.2, 0x2b1f18);
      bough1.rotation.z = 0.24;
      const bough2 = addBox(fgTree, 2.4, 0.34, 0.34, -1.15, 4.2, -0.25, 0x261b15);
      bough2.rotation.z = -0.3;
      const bough3 = addBox(fgTree, 0.34, 0.34, 2.2, 0.25, 4.35, 0.95, 0x2b1f18);
      bough3.rotation.x = 0.22;
      // Layered dark-fantasy cemetery oak canopy & hanging mossy tendrils
      addBox(fgTree, 3.9, 1.45, 3.6, 0.15, 5.2, 0.1, 0x1a3020);
      addBox(fgTree, 3.1, 1.25, 2.8, 1.45, 4.75, 0.35, 0x213b27);
      addBox(fgTree, 2.6, 1.15, 2.5, -1.15, 5.05, -0.25, 0x16291c);
      addBox(fgTree, 2.2, 1.05, 2.1, 0.1, 6.25, 0.0, 0x26422c);
      // Hanging moss vines & eerie lantern tucked in a dark trunk hollow
      addBox(fgTree, 0.14, 1.35, 0.14, 1.95, 3.85, 0.55, 0x2c5232);
      addBox(fgTree, 0.12, 1.1, 0.12, 1.2, 3.95, 0.95, 0x25472b);
      addBox(fgTree, 0.22, 0.32, 0.22, 0.48, 2.1, 0.42, 0x78e08f, PALETTE.necroGlow, 1.9);
      this.scene.add(fgTree);
    }

    // 2. Dug-Up Grave right inside the foreground graveyard: open dark pit, ajar wooden coffin, dirt heaps & shovel!
    {
      const gSpec = CHARACTER_GRAVEYARD_SCENERY_SPEC.dugUpGrave;
      const dugGrave = new THREE.Group();
      dugGrave.position.set(gSpec.x, 0, gSpec.z);
      dugGrave.rotation.y = gSpec.rotY;

      // Dark excavated rectangular pit floor & stepped soil rim
      addBox(dugGrave, 1.38, 0.06, 2.24, 0, 0.02, 0, 0x09080a);
      addBox(dugGrave, 1.56, 0.12, 0.18, 0, 0.06, -1.12, 0x271e17);
      addBox(dugGrave, 1.56, 0.12, 0.18, 0, 0.06, 1.12, 0x271e17);
      // Freshly shoveled dark earth mounds heaped beside the excavated pit
      addBox(dugGrave, 0.68, 0.38, 1.85, 0.98, 0.18, 0.05, 0x2c2119);
      addBox(dugGrave, 0.48, 0.24, 1.15, 1.04, 0.42, -0.15, 0x36281e);
      addBox(dugGrave, 0.52, 0.26, 1.45, -0.92, 0.13, 0.18, 0x261c15);
      // Cracked splintered wooden coffin resting inside the grave with lid pried ajar
      addBox(dugGrave, 0.86, 0.26, 1.72, -0.04, 0.15, 0.04, 0x422d1e);
      addBox(dugGrave, 0.72, 0.12, 1.54, -0.04, 0.24, 0.04, 0x141012);
      const ajarLid = addBox(dugGrave, 0.82, 0.08, 1.66, 0.44, 0.34, 0.16, 0x4f3624);
      ajarLid.rotation.y = 0.28;
      ajarLid.rotation.z = -0.32;
      // Bleached skeletal hand & rib fragments clawing out of the open coffin
      addBox(dugGrave, 0.12, 0.42, 0.12, -0.18, 0.4, 0.32, PALETTE.bone);
      addBox(dugGrave, 0.22, 0.1, 0.14, -0.18, 0.62, 0.35, PALETTE.bone, PALETTE.necroGlow, 0.5);
      addBox(dugGrave, 0.38, 0.09, 0.09, 0.04, 0.31, -0.25, PALETTE.boneDark);
      // Crooked weathered stone headstone at the head of the dug-up grave
      const headstone = new THREE.Group();
      headstone.position.set(0, 0, -1.42);
      headstone.rotation.z = -0.12;
      addBox(headstone, 0.86, 1.18, 0.22, 0, 0.59, 0, 0x484b54);
      addBox(headstone, 0.66, 0.26, 0.22, 0, 1.26, 0, 0x565a64);
      addBox(headstone, 0.42, 0.08, 0.24, 0, 1.4, 0, 0x2d4d30);
      dugGrave.add(headstone);
      // Rusted iron grave-digger's shovel planted diagonally into the freshly turned dirt pile!
      const shovel = new THREE.Group();
      shovel.position.set(1.06, 0.38, 0.38);
      shovel.rotation.z = -0.28;
      shovel.rotation.x = 0.14;
      addBox(shovel, 0.24, 0.34, 0.05, 0, 0.14, 0, 0x5c616b);
      addBox(shovel, 0.07, 1.15, 0.07, 0, 0.84, 0, 0x523a26);
      addBox(shovel, 0.26, 0.08, 0.08, 0, 1.42, 0, 0x453120);
      dugGrave.add(shovel);

      this.scene.add(dugGrave);
    }

    // 3. Background Woodland Trees strictly OUTSIDE the rear iron fence!
    const outerTrees = computeOutsideFenceTrees(fenceZ);
    const pineLeafCols = [0x15291c, 0x1b3322, 0x122319, 0x203b27];
    for (let i = 0; i < outerTrees.length; i++) {
      const t = outerTrees[i];
      const tg = new THREE.Group();
      tg.position.set(t.x, 0, t.z);
      tg.rotation.y = t.rotY;
      tg.scale.setScalar(t.scale);
      addBox(tg, 0.56, t.trunkH, 0.56, 0, t.trunkH * 0.5, 0, 0x241c18);
      if (t.style === 'pine') {
        const col = pineLeafCols[i % pineLeafCols.length];
        addBox(tg, 3.1, 1.5, 3.1, 0, t.trunkH + 0.3, 0, col);
        addBox(tg, 2.3, 1.4, 2.3, 0, t.trunkH + 1.55, 0, col);
        addBox(tg, 1.4, 1.35, 1.4, 0, t.trunkH + 2.75, 0, col);
      } else {
        // Twisted dead silhouette oak behind the fence
        const armL = addBox(tg, 2.2, 0.22, 0.22, -0.95, t.trunkH * 0.82, 0.15, 0x261e1a);
        armL.rotation.z = 0.32;
        const armR = addBox(tg, 1.9, 0.2, 0.2, 0.9, t.trunkH * 0.92, -0.1, 0x261e1a);
        armR.rotation.z = -0.28;
        addBox(tg, 0.22, 1.35, 0.22, -1.7, t.trunkH + 0.35, 0.15, 0x221a17);
      }
      this.scene.add(tg);
    }

    // 4. Weathered Graveyard Ruins encircling near the circumference of the scene!
    const perimeterRuins = computePerimeterGraveyardRuins(fenceZ);
    for (let i = 0; i < perimeterRuins.length; i++) {
      const r = perimeterRuins[i];
      const rg = new THREE.Group();
      rg.position.set(r.x, 0, r.z);
      rg.rotation.y = r.rotY;
      rg.scale.setScalar(r.scale);

      if (r.style === 'mausoleum') {
        // Crumbling stone graveyard crypt mausoleum with broken gable roof & mossy steps
        addBox(rg, 3.6, 0.34, 2.8, 0, 0.17, 0, 0x353942);
        addBox(rg, 3.0, 2.5, 2.2, 0, 1.55, -0.15, 0x424752);
        addBox(rg, 1.15, 1.75, 0.25, 0, 1.15, 0.96, 0x101318);
        const roofSlab = addBox(rg, 3.4, 0.42, 2.55, -0.18, 2.95, -0.12, 0x525763);
        roofSlab.rotation.z = -0.09;
        addBox(rg, 2.1, 0.16, 1.6, -0.35, 3.22, -0.1, 0x2a4a2e);
      } else if (r.style === 'broken_arch') {
        // Shattered gothic graveyard archway & toppled masonry drum
        addBox(rg, 0.78, 3.5, 0.78, -1.35, 1.75, 0, 0x454a54);
        addBox(rg, 0.78, 2.5, 0.78, 1.35, 1.25, 0, 0x40454f);
        const lintel = addBox(rg, 3.4, 0.58, 0.92, -0.3, 3.58, 0, 0x545966);
        lintel.rotation.z = -0.14;
        addBox(rg, 1.3, 0.56, 0.62, 0.75, 0.28, 0.9, 0x4b505c);
      } else if (r.style === 'crumbled_wall') {
        // Crumbled stone cemetery wall segment, broken iron pickets & fallen rubble
        addBox(rg, 3.8, 1.25, 0.68, 0, 0.62, 0, 0x3b3f48);
        addBox(rg, 1.4, 0.85, 0.72, -1.1, 1.62, 0, 0x494e59);
        addBox(rg, 0.85, 0.5, 0.75, 1.2, 0.25, 0.75, 0x424650);
        for (let b = -1; b <= 1; b++) {
          const bar = addBox(rg, 0.08, 1.2, 0.08, b * 0.55 + 0.55, 1.8, 0, 0x1e2026);
          bar.rotation.z = b * 0.16;
        }
      } else {
        // Ancient cracked graveyard obelisk with faint necrotic rune glow
        addBox(rg, 1.6, 0.42, 1.6, 0, 0.21, 0, 0x363942);
        addBox(rg, 0.92, 3.2, 0.92, 0, 2.0, 0, 0x464b57);
        addBox(rg, 0.56, 0.72, 0.56, 0, 3.92, 0, 0x585e6c);
        addBox(rg, 0.22, 1.2, 0.1, 0, 2.15, 0.48, PALETTE.necroGlow, PALETTE.necroGlow, 0.95);
      }
      this.scene.add(rg);
    }

    // Graveyard gravestones & stone crosses scattered around the burial grounds
    const stones: Array<[number, number, number, 'slab' | 'cross']> = [
      [-3.1, -0.4, 0.14, 'slab'],
      [3.2, -0.5, -0.18, 'cross'],
      [-4.2, -2.8, -0.1, 'cross'],
      [4.1, -2.6, 0.12, 'slab'],
      [-2.1, -4.6, 0.06, 'slab'],
      [2.2, -4.8, -0.09, 'slab'],
      [0.0, -5.2, 0.02, 'cross'],
    ];
    for (const [sx, sz, tilt, style] of stones) {
      const g = new THREE.Group();
      g.position.set(sx, 0, sz);
      g.rotation.z = tilt;
      addBox(g, 0.8, 0.14, 0.52, 0, 0.07, 0.12, 0x221d18);
      if (style === 'cross') {
        addBox(g, 0.2, 1.45, 0.16, 0, 0.72, 0, 0x484b54);
        addBox(g, 0.76, 0.18, 0.16, 0, 1.02, 0, 0x525660);
      } else {
        addBox(g, 0.72, 1.0, 0.2, 0, 0.5, 0, 0x464952);
        addBox(g, 0.54, 0.22, 0.2, 0, 1.08, 0, 0x555963);
        addBox(g, 0.36, 0.07, 0.22, 0, 1.2, 0, 0x2c4a2e);
      }
      this.scene.add(g);
    }

    // Two twisted dead graveyard trees flanking the rear corners
    for (const tx of [-4.1, 4.1]) {
      const sign = Math.sign(tx);
      addBox(this.scene, 0.32, 2.8, 0.32, tx, 1.4, -3.6, 0x29211d);
      addBox(this.scene, 1.15, 0.16, 0.16, tx - sign * 0.5, 2.35, -3.5, 0x29211d);
      addBox(this.scene, 0.9, 0.14, 0.14, tx + sign * 0.35, 2.7, -3.6, 0x29211d);
    }

    // 4 Flaming Gothic Iron Braziers burning in the Character Screen graveyard background!
    const brazierFlames: Array<{ outer: THREE.Mesh; core: THREE.Mesh; light: THREE.PointLight; phase: number }> = [];
    const brazierCoords: Array<[number, number]> = [
      [-2.35, -3.65],
      [2.35, -3.65],
      [-3.75, -1.6],
      [3.75, -1.6],
    ];
    for (let i = 0; i < brazierCoords.length; i++) {
      const [bx, bz] = brazierCoords[i];
      const bg = new THREE.Group();
      bg.position.set(bx, 0, bz);
      // Forged iron pedestal & bowl
      addBox(bg, 0.44, 0.14, 0.44, 0, 0.07, 0, 0x2a2c32);
      addBox(bg, 0.2, 0.82, 0.2, 0, 0.52, 0, 0x1e2026);
      addBox(bg, 0.56, 0.22, 0.56, 0, 1.0, 0, 0x2f3138);
      addBox(bg, 0.44, 0.1, 0.44, 0, 1.12, 0, 0xff4d14, 0xff4d14, 1.6);

      const outer = new THREE.Mesh(
        boxGeo,
        new THREE.MeshBasicMaterial({ color: 0xff621a, transparent: true, opacity: 0.85 })
      );
      outer.scale.set(0.36, 0.62, 0.36);
      outer.position.set(0, 1.4, 0);
      bg.add(outer);

      const core = new THREE.Mesh(
        boxGeo,
        new THREE.MeshBasicMaterial({ color: 0xffe478, transparent: true, opacity: 0.94 })
      );
      core.scale.set(0.2, 0.42, 0.2);
      core.position.set(0, 1.34, 0);
      bg.add(core);

      const bLight = new THREE.PointLight(0xff7b29, 6.2, 9.5, 1.5);
      bLight.position.set(0, 1.7, 0.2);
      bg.add(bLight);

      this.scene.add(bg);
      brazierFlames.push({ outer, core, light: bLight, phase: i * 1.65 });
    }

    // Blinking eerie glowing eyes peering from behind gravestones!
    const eyeGroups: Array<{ g: THREE.Group; phase: number }> = [];
    const eyeCoords: Array<[number, number, number, number]> = [
      [-3.15, 0.45, -1.05, 0x62e688],
      [3.15, 0.5, -1.1, 0xffd166],
      [-2.15, 0.42, -4.3, 0x7be8c4],
      [2.25, 0.46, -4.35, 0x8af0ff],
    ];
    const eyeGeo = new THREE.BoxGeometry(0.09, 0.07, 0.06);
    for (let i = 0; i < eyeCoords.length; i++) {
      const [ex, ey, ez, col] = eyeCoords[i];
      const eg = new THREE.Group();
      eg.position.set(ex, ey, ez);
      const em = new THREE.MeshBasicMaterial({ color: col });
      const l = new THREE.Mesh(eyeGeo, em);
      l.position.x = -0.08;
      const r = new THREE.Mesh(eyeGeo, em);
      r.position.x = 0.08;
      eg.add(l, r);
      this.scene.add(eg);
      eyeGroups.push({ g: eg, phase: i * 1.4 });
    }

    // Build animated Necromancer hero prominently in central view!
    const animatedUnits: AnimatedUnitEntry[] = [];
    const entryById = new Map<string, AnimatedUnitEntry>();
    const tagUnitMeshes = (rootObj: THREE.Object3D, entryId: string): void => {
      rootObj.traverse((node) => {
        node.userData.showcaseEntryId = entryId;
      });
    };

    const heroRig = buildUnitRig('necromancer', 1.26, 'player');
    attachRuneTattoosToRig(heroRig, options?.runes);
    heroRig.root.position.set(0, 0, 1.1);
    this.scene.add(heroRig.root);
    const heroAnimated: AnimatedUnitEntry = {
      kind: 'necromancer',
      rig: heroRig,
      baseY: 0,
      baseRotY: 0.1,
      phase: 0,
      isHero: true,
      scale: 1.26,
      tooltip: options?.heroEntry?.tooltip,
    };
    if (heroAnimated.tooltip) {
      tagUnitMeshes(heroRig.root, heroAnimated.tooltip.id);
      entryById.set(heroAnimated.tooltip.id, heroAnimated);
    }
    animatedUnits.push(heroAnimated);

    // Build ALL recruited Lieutenants & undead horde ranks fanning across the moonlit graveyard behind the Necromancer!
    for (let i = 0; i < formations.length; i++) {
      const slot = formations[i];
      const rig = buildUnitRig(slot.kind, slot.scale, 'player');
      if (rig.hpBarBg) rig.hpBarBg.visible = false;
      rig.root.position.set(slot.x, slot.baseY, slot.z);
      rig.body.rotation.y = slot.rotY;
      this.scene.add(rig.root);
      const rosterEntry = options?.hordeEntries?.[slot.sourceIndex];
      const animEntry: AnimatedUnitEntry = {
        kind: slot.kind,
        rig,
        baseY: slot.baseY,
        baseRotY: slot.rotY,
        phase: 0.7 + i * 0.85,
        isHero: false,
        scale: slot.scale,
        tooltip: rosterEntry?.tooltip,
      };
      if (animEntry.tooltip) {
        tagUnitMeshes(rig.root, animEntry.tooltip.id);
        entryById.set(animEntry.tooltip.id, animEntry);
      }
      animatedUnits.push(animEntry);
    }

    // Subtle glowing hover selection ring on the graveyard floor beneath the inspected horde unit
    const hoverRingMat = new THREE.MeshBasicMaterial({
      color: PALETTE.necroGlow,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const hoverRing = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.82, 28), hoverRingMat);
    hoverRing.rotation.x = -Math.PI / 2;
    hoverRing.position.y = 0.045;
    hoverRing.visible = false;
    this.scene.add(hoverRing);

    // Floating emerald spectral graveyard mist particles
    const wisps: GraveyardWisp[] = [];
    const wispGeo = new THREE.BoxGeometry(0.075, 0.075, 0.075);
    const wispMat = new THREE.MeshBasicMaterial({
      color: PALETTE.necroGlow,
      transparent: true,
      opacity: 0.72,
    });
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(wispGeo, wispMat);
      const x = (Math.random() - 0.5) * 6.8;
      const y = 0.15 + Math.random() * 3.0;
      const z = -4.5 + Math.random() * 6.2;
      m.position.set(x, y, z);
      this.scene.add(m);
      wisps.push({
        mesh: m,
        x,
        y,
        z,
        vy: 0.25 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Dynamic bounded orbit/pan/zoom camera: zooms out automatically as the horde accumulates more character types & Lieutenants!
    const isInteractive = options?.interactive !== false;
    let camState: ShowcaseCameraState = { ...defaultCam };
    let isDragging = false;
    let dragMode: 'orbit' | 'pan' = 'orbit';
    let lastPtrX = 0;
    let lastPtrY = 0;
    let userMovedCamera = false;

    canvas.style.cursor = isInteractive ? 'grab' : 'default';
    canvas.style.touchAction = isInteractive ? 'none' : 'auto';

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const unitRoots = animatedUnits.map((u) => u.rig.root);
    const projVec = new THREE.Vector3();
    let hoveredEntryId: string | null = null;
    let hoveredEntryRef: AnimatedUnitEntry | null = null;

    const setHoveredEntry = (entry: AnimatedUnitEntry | null): void => {
      const nextId = entry?.tooltip?.id ?? null;
      if (nextId === hoveredEntryId) return;
      hoveredEntryId = nextId;
      hoveredEntryRef = entry;
      if (entry && entry.tooltip) {
        hoverRing.visible = true;
        const rScale = Math.max(0.85, entry.scale * 0.92);
        hoverRing.scale.set(rScale, rScale, 1);
        hoverRing.position.set(entry.rig.root.position.x, 0.045, entry.rig.root.position.z);
        hoverRingMat.color.set(entry.tooltip.accentColor);
        if (!isDragging) canvas.style.cursor = 'pointer';
        options?.onHoverChange?.(entry.tooltip);
      } else {
        hoverRing.visible = false;
        if (!isDragging) canvas.style.cursor = 'grab';
        options?.onHoverChange?.(null);
      }
    };

    const pickHoveredUnit = (clientX: number, clientY: number): AnimatedUnitEntry | null => {
      if (!options?.onHoverChange || entryById.size === 0) return null;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) {
        return null;
      }
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, this.camera);
      const hits = raycaster.intersectObjects(unitRoots, true);
      for (let i = 0; i < hits.length; i++) {
        let cur: THREE.Object3D | null = hits[i].object;
        while (cur) {
          const eid = cur.userData?.showcaseEntryId as string | undefined;
          if (eid) {
            const found = entryById.get(eid);
            if (found) return found;
          }
          cur = cur.parent;
        }
      }

      // Generous projected screen-space fallback so slim skeletons, bats & ghosts are effortless to hover!
      let best: AnimatedUnitEntry | null = null;
      let bestDistSq = Infinity;
      const localX = clientX - rect.left;
      const localY = clientY - rect.top;
      for (let i = 0; i < animatedUnits.length; i++) {
        const entry = animatedUnits[i];
        if (!entry.tooltip) continue;
        projVec.set(
          entry.rig.root.position.x,
          entry.rig.root.position.y + 0.78 * entry.scale,
          entry.rig.root.position.z
        );
        projVec.project(this.camera);
        if (projVec.z < -1 || projVec.z > 1) continue;
        const sx = (projVec.x * 0.5 + 0.5) * rect.width;
        const sy = (-projVec.y * 0.5 + 0.5) * rect.height;
        const hitRadius = Math.max(24, Math.min(64, 28 * entry.scale));
        const dSq = (localX - sx) * (localX - sx) + (localY - sy) * (localY - sy);
        if (dSq <= hitRadius * hitRadius && dSq < bestDistSq) {
          bestDistSq = dSq;
          best = entry;
        }
      }
      return best;
    };

    const onPointerDown = (e: PointerEvent): void => {
      isDragging = true;
      userMovedCamera = true;
      dragMode = e.button === 2 || e.shiftKey ? 'pan' : 'orbit';
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
      setHoveredEntry(null);
      canvas.style.cursor = 'grabbing';
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture unsupported
      }
    };
    const onPointerMove = (e: PointerEvent): void => {
      if (!isDragging) {
        if (e.target === canvas) {
          setHoveredEntry(pickHoveredUnit(e.clientX, e.clientY));
        } else if (hoveredEntryId !== null) {
          setHoveredEntry(null);
        }
        return;
      }
      const dx = e.clientX - lastPtrX;
      const dy = e.clientY - lastPtrY;
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
      if (dragMode === 'pan') {
        const panScale = camState.distance * 0.0024;
        const rightX = Math.cos(camState.yaw);
        const rightZ = -Math.sin(camState.yaw);
        camState.targetX -= dx * rightX * panScale;
        camState.targetZ -= dx * rightZ * panScale;
        camState.targetY += dy * panScale;
      } else {
        camState.yaw -= dx * 0.0095;
        camState.pitch += dy * 0.0075;
      }
      camState = clampShowcaseCameraPosition(camState).state;
    };
    const onPointerLeave = (): void => {
      if (!isDragging) {
        setHoveredEntry(null);
      }
    };
    const onPointerUp = (e: PointerEvent): void => {
      if (!isDragging) return;
      isDragging = false;
      canvas.style.cursor = 'grab';
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    };
    const onWheel = (e: WheelEvent): void => {
      e.preventDefault();
      userMovedCamera = true;
      const delta = Math.sign(e.deltaY) * 0.65;
      camState.distance = Math.max(
        CHARACTER_SHOWCASE_CAMERA_BOX.minDistance,
        Math.min(CHARACTER_SHOWCASE_CAMERA_BOX.maxDistance, camState.distance + delta)
      );
      camState = clampShowcaseCameraPosition(camState).state;
    };
    const onDoubleClick = (): void => {
      camState = { ...defaultCam };
      userMovedCamera = false;
    };
    const onContextMenu = (e: MouseEvent): void => {
      e.preventDefault();
    };

    if (isInteractive) {
      canvas.addEventListener('pointerdown', onPointerDown);
      canvas.addEventListener('pointerleave', onPointerLeave);
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      canvas.addEventListener('wheel', onWheel, { passive: false });
      canvas.addEventListener('dblclick', onDoubleClick);
      canvas.addEventListener('contextmenu', onContextMenu);
      this.cleanupListeners.push(() => {
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        canvas.removeEventListener('wheel', onWheel);
        canvas.removeEventListener('dblclick', onDoubleClick);
        canvas.removeEventListener('contextmenu', onContextMenu);
      });
    }

    // Live idle animation loop
    let last = performance.now();
    let elapsed = 0;

    const tick = (now: number): void => {
      if (this.disposed) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;

      // Apply bounded camera position strictly inside the large invisible scene bounding box
      const activeCam = userMovedCamera
        ? camState
        : { ...camState, yaw: defaultCam.yaw + Math.sin(elapsed * 0.42) * 0.08 };
      const clamped = clampShowcaseCameraPosition(activeCam);
      this.camera.position.set(clamped.x, clamped.y, clamped.z);
      this.camera.lookAt(clamped.state.targetX, clamped.state.targetY, clamped.state.targetZ);

      for (let i = 0; i < animatedUnits.length; i++) {
        const entry = animatedUnits[i];
        const t = elapsed * (entry.isHero ? 2.1 : 2.35) + entry.phase;
        if (entry.kind === 'skeleton_ghost' || entry.kind === 'ally_bat') {
          entry.rig.root.position.y = entry.baseY + Math.sin(t * (entry.kind === 'ally_bat' ? 1.8 : 1)) * 0.16;
          entry.rig.body.rotation.y = entry.baseRotY + Math.sin(elapsed * 1.1 + entry.phase) * 0.28;
          if (entry.rig.leftWing && entry.rig.rightWing) {
            const flap = Math.sin(elapsed * 16 + entry.phase) * 0.52;
            entry.rig.leftWing.rotation.z = flap;
            entry.rig.rightWing.rotation.z = -flap;
          }
        } else {
          entry.rig.body.position.y = Math.sin(t) * (entry.isHero ? 0.045 : 0.035);
          entry.rig.body.rotation.y =
            entry.baseRotY + Math.sin(elapsed * (entry.isHero ? 0.65 : 0.9) + entry.phase) * (entry.isHero ? 0.32 : 0.2);
        }
        // Subtle idle weapon/staff flourish
        entry.rig.weaponPivot.rotation.x =
          -0.12 + Math.sin(elapsed * 1.45 + entry.phase) * (entry.isHero ? 0.22 : 0.16);
      }

      // Blinking graveyard shadow eyes
      for (let i = 0; i < eyeGroups.length; i++) {
        const e = eyeGroups[i];
        const cycle = (elapsed * 0.55 + e.phase) % 3.6;
        const blinking = cycle > 3.35 && cycle < 3.5;
        e.g.scale.set(1, blinking ? 0.1 : 1, 1);
      }

      lanternGlow.intensity = 4.6 + Math.sin(elapsed * 4.8) * 0.9;
      for (let i = 0; i < brazierFlames.length; i++) {
        const bf = brazierFlames[i];
        const flick = 0.85 + Math.sin(elapsed * 10.5 + bf.phase) * 0.24 + Math.cos(elapsed * 17.2 + bf.phase) * 0.1;
        bf.outer.scale.set(0.36, 0.62 * flick, 0.36);
        bf.outer.rotation.y = elapsed * 2.4 + bf.phase;
        bf.core.scale.set(0.2, 0.42 * (0.9 + (flick - 0.85) * 0.9), 0.2);
        bf.core.rotation.y = -elapsed * 3.1 + bf.phase;
        bf.light.intensity = 5.4 + Math.sin(elapsed * 9.8 + bf.phase) * 1.4;
      }
      daisRing.rotation.z = elapsed * 0.45;
      if (hoverRing.visible && hoveredEntryRef) {
        hoverRing.rotation.z = -elapsed * 1.8;
        hoverRingMat.opacity = 0.56 + Math.sin(elapsed * 5.2) * 0.22;
      }

      for (let i = 0; i < wisps.length; i++) {
        const w = wisps[i];
        w.y += w.vy * dt;
        w.x += Math.sin(elapsed * 1.5 + w.phase) * 0.18 * dt;
        if (w.y > 3.3) w.y = 0.12;
        w.mesh.position.set(w.x, w.y, w.z);
        w.mesh.rotation.y = elapsed * 1.8 + w.phase;
      }

      this.renderer.render(this.scene, this.camera);
      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    for (const fn of this.cleanupListeners) fn();
    this.cleanupListeners.length = 0;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    disposeAuxiliaryRenderer(this.renderer, this.scene);
  }
}
