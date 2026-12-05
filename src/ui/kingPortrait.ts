import * as THREE from 'three';
import { buildUnitRig } from '../art/voxelBuilder';
import { attachWebGLContextRecovery, disposeAuxiliaryRenderer } from '../scene/webglLifecycle';
import { isFlyingKind, type KingElement, type SpecialEventId, type TownTheme, type UnitKind, type UnitVisualRig } from '../types';
import {
  buildPauseDioramaSpec,
  getPauseLandscapePalette,
} from './pauseSceneSpec';

interface AnimatedPauseUnit {
  kind: UnitKind;
  rig: UnitVisualRig;
  baseY: number;
  baseRotY: number;
  phase: number;
  isKing: boolean;
  isFlying: boolean;
}

interface LandscapeSpark {
  mesh: THREE.Mesh;
  x: number;
  y: number;
  z: number;
  vy: number;
  phase: number;
}

export interface KingPauseSceneOptions {
  townTheme?: TownTheme | null;
  specialEvent?: SpecialEventId;
  liveEnemyKinds?: readonly UnitKind[];
}

/**
 * Renders a full-background animated 3D landscape diorama behind the Pause Menu —
 * styled like the Character Screen graveyard landscape — showcasing the current Realm's Sovereign King
 * grounded front-and-center alongside their enemy horde from the current level!
 * Always cancels RAF, removes resize listeners, and disposes WebGL resources on close.
 */
export class KingPortraitRenderer {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private rafId: number | null = null;
  private disposed = false;
  private readonly onResizeHandler: () => void;
  private readonly detachContextRecovery: () => void;

  constructor(canvas: HTMLCanvasElement, element: KingElement, opts?: KingPauseSceneOptions) {
    const spec = buildPauseDioramaSpec({
      kingElement: element,
      townTheme: opts?.townTheme,
      specialEvent: opts?.specialEvent,
      liveEnemyKinds: opts?.liveEnemyKinds,
    });
    const palette = getPauseLandscapePalette(element, spec.theme);

    const getViewportSize = (): { w: number; h: number } => {
      const w = Math.max(320, canvas.clientWidth || window.innerWidth || 1280);
      const h = Math.max(240, canvas.clientHeight || window.innerHeight || 720);
      return { w, h };
    };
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
    this.detachContextRecovery = attachWebGLContextRecovery(canvas, {});

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(palette.bg);
    this.scene.fog = new THREE.FogExp2(palette.fog, 0.068);

    this.camera = new THREE.PerspectiveCamera(36, initSize.w / initSize.h, 0.1, 60);
    const updateCameraFraming = (w: number, h: number): void => {
      const aspect = w / Math.max(1, h);
      this.camera.aspect = aspect;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h, false);
    };

    // Dramatic 3-point landscape lighting matching CharacterShowcaseRenderer quality
    const hemi = new THREE.HemisphereLight(palette.key, palette.bg, 0.92);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(palette.key, 2.05);
    keyLight.position.set(4.5, 7.2, 5.2);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(palette.rim, 1.6);
    rimLight.position.set(-4.8, 3.8, -4.0);
    this.scene.add(rimLight);

    const heroGlow = new THREE.PointLight(palette.glow, 6.2, 14, 1.5);
    heroGlow.position.set(0, 1.8, 2.4);
    this.scene.add(heroGlow);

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
          metalness: 0.14,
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

    // Grounded landscape terrain plane
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(38, 38),
      new THREE.MeshStandardMaterial({
        color: palette.floor,
        roughness: spec.theme === 'ice' ? 0.45 : 0.95,
        metalness: spec.theme === 'ice' ? 0.12 : 0.04,
        flatShading: true,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    this.scene.add(floor);

    // Royal stone dais & glowing sovereign rune ring beneath the mounted King
    const daisSlab = addBox(this.scene, 3.1, 0.14, 2.8, 0, 0.07, 1.05, palette.stone);
    daisSlab.receiveShadow = true;

    const daisRing = new THREE.Mesh(
      new THREE.RingGeometry(1.52, 1.84, 32),
      new THREE.MeshBasicMaterial({
        color: palette.daisRing,
        transparent: true,
        opacity: 0.46,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    daisRing.rotation.x = -Math.PI / 2;
    daisRing.position.set(0, 0.15, 1.05);
    this.scene.add(daisRing);

    // Distant gothic citadel fence, fortress pillars & royal banner silhouette (mirroring Character Screen framing!)
    for (let i = -7; i <= 7; i++) {
      const fx = i * 1.15;
      addBox(this.scene, 0.08, 1.9, 0.08, fx, 0.95, -6.4, 0x232630);
    }
    addBox(this.scene, 16.4, 0.1, 0.1, 0, 1.65, -6.4, 0x2a2d38);
    addBox(this.scene, 16.4, 0.1, 0.1, 0, 0.65, -6.4, 0x2a2d38);

    // Twin fortress gate towers behind the King's horde
    for (const px of [-3.6, 3.6]) {
      addBox(this.scene, 0.85, 4.2, 0.85, px, 2.1, -6.2, palette.stone);
      addBox(this.scene, 1.05, 0.3, 1.05, px, 4.25, -6.2, palette.stone);
      addBox(this.scene, 0.28, 0.38, 0.28, px, 4.6, -6.2, palette.flameCore, palette.glow, 2.2);
      // Hanging royal banner
      addBox(this.scene, 0.48, 1.55, 0.08, px, 2.5, -5.72, palette.rim, palette.rim, 0.32);
    }

    // Distant central fortress spire silhouette
    addBox(this.scene, 2.4, 5.2, 1.4, 0, 2.6, -9.8, 0x1b1924);
    addBox(this.scene, 1.2, 2.4, 1.1, 0, 6.2, -9.8, 0x221f2e);
    addBox(this.scene, 0.34, 0.9, 0.15, 0, 3.6, -9.05, palette.glow, palette.glow, 1.8);

    // Celestial moon / eclipse disc in the upper backdrop
    const moonMesh = new THREE.Mesh(
      new THREE.CircleGeometry(1.15, 28),
      new THREE.MeshBasicMaterial({ color: palette.key, transparent: true, opacity: 0.66 })
    );
    moonMesh.position.set(-4.2, 5.2, -12.5);
    this.scene.add(moonMesh);

    // Biome-themed landscape props flanking the left & right horizon
    this.buildBiomeLandscapeProps(spec.theme, palette, addBox);

    // 4 Flaming Gothic Braziers (tinted to the King's element, matching Character Screen ambiance!)
    const brazierFlames: Array<{ outer: THREE.Mesh; core: THREE.Mesh; light: THREE.PointLight; phase: number }> = [];
    const brazierCoords: Array<[number, number]> = [
      [-2.85, -4.1],
      [2.85, -4.1],
      [-4.65, -1.4],
      [4.65, -1.4],
    ];
    for (let i = 0; i < brazierCoords.length; i++) {
      const [bx, bz] = brazierCoords[i];
      const bg = new THREE.Group();
      bg.position.set(bx, 0, bz);
      addBox(bg, 0.5, 0.16, 0.5, 0, 0.08, 0, 0x2a2c32);
      addBox(bg, 0.22, 0.92, 0.22, 0, 0.58, 0, 0x1e2026);
      addBox(bg, 0.62, 0.24, 0.62, 0, 1.12, 0, 0x2f3138);
      addBox(bg, 0.48, 0.12, 0.48, 0, 1.24, 0, palette.flameOuter, palette.flameOuter, 1.6);

      const outer = new THREE.Mesh(
        boxGeo,
        new THREE.MeshBasicMaterial({ color: palette.flameOuter, transparent: true, opacity: 0.86 })
      );
      outer.scale.set(0.4, 0.7, 0.4);
      outer.position.set(0, 1.56, 0);
      bg.add(outer);

      const core = new THREE.Mesh(
        boxGeo,
        new THREE.MeshBasicMaterial({ color: palette.flameCore, transparent: true, opacity: 0.94 })
      );
      core.scale.set(0.22, 0.46, 0.22);
      core.position.set(0, 1.5, 0);
      bg.add(core);

      const bLight = new THREE.PointLight(palette.glow, 6.4, 11.5, 1.5);
      bLight.position.set(0, 1.9, 0.2);
      bg.add(bLight);

      this.scene.add(bg);
      brazierFlames.push({ outer, core, light: bLight, phase: i * 1.55 });
    }

    // Build grounded Sovereign King center-front on the royal dais
    const animatedUnits: AnimatedPauseUnit[] = [];
    const kingScale = spec.kingKind === 'omniking' ? 1.24 : 1.16;
    const kingRig = buildUnitRig(spec.kingKind, kingScale, 'enemy');
    kingRig.root.position.set(0, 0.14, 1.05);
    this.scene.add(kingRig.root);
    animatedUnits.push({
      kind: spec.kingKind,
      rig: kingRig,
      baseY: 0.14,
      baseRotY: 0.18,
      phase: 0,
      isKing: true,
      isFlying: false,
    });

    // Build the King's enemy horde from the current level in tiered curved ranks behind the King!
    const hordeSlots: Array<[number, number, number]> = [
      [-1.75, -0.55, 0.26],
      [1.75, -0.55, -0.26],
      [-0.95, -1.65, 0.14],
      [0.95, -1.65, -0.14],
      [-2.95, -1.95, 0.34],
      [2.95, -1.95, -0.34],
      [0.0, -2.75, 0.0],
      [-1.85, -3.25, 0.22],
      [1.85, -3.25, -0.22],
    ];

    for (let i = 0; i < Math.min(spec.hordeKinds.length, hordeSlots.length); i++) {
      const kind = spec.hordeKinds[i];
      const [hx, hz, rotY] = hordeSlots[i];
      const flying = isFlyingKind(kind);
      const isHeavy =
        kind === 'giant' ||
        kind === 'ogre' ||
        kind === 'yeti' ||
        kind === 'two_headed_ogre' ||
        kind === 'hill_giant_king' ||
        kind === 'bear_king' ||
        kind === 'squirrel_king';
      const isSmall = kind === 'squirrel' || kind === 'spider' || kind === 'snake' || kind === 'bat';
      const scale = isHeavy ? 1.18 : isSmall ? 0.85 : 0.98;
      const rig = buildUnitRig(kind, scale, 'enemy');
      const baseY = flying ? 1.55 : 0;
      rig.root.position.set(hx, baseY, hz);
      rig.body.rotation.y = rotY;
      this.scene.add(rig.root);
      animatedUnits.push({
        kind,
        rig,
        baseY,
        baseRotY: rotY,
        phase: 0.75 + i * 0.9,
        isKing: false,
        isFlying: flying,
      });
    }

    // Floating atmospheric particles (embers / snow / storm sparks / arcane motes)
    const sparks: LandscapeSpark[] = [];
    const sparkGeo = new THREE.BoxGeometry(0.08, 0.08, 0.08);
    const sparkMat = new THREE.MeshBasicMaterial({
      color: palette.spark,
      transparent: true,
      opacity: 0.84,
    });
    const isFalling = spec.theme === 'ice' || spec.theme === 'mountain';
    for (let i = 0; i < 36; i++) {
      const m = new THREE.Mesh(sparkGeo, sparkMat);
      const x = (Math.random() - 0.5) * 12.5;
      const y = 0.2 + Math.random() * 5.2;
      const z = -6.5 + Math.random() * 9.5;
      m.position.set(x, y, z);
      this.scene.add(m);
      sparks.push({
        mesh: m,
        x,
        y,
        z,
        vy: isFalling ? -(0.35 + Math.random() * 0.45) : 0.4 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
      });
    }

    this.onResizeHandler = (): void => {
      if (this.disposed) return;
      const sz = getViewportSize();
      updateCameraFraming(sz.w, sz.h);
    };
    window.addEventListener('resize', this.onResizeHandler);

    // Smooth cinematic landscape idle animation loop
    let last = performance.now();
    let elapsed = 0;

    const tick = (now: number): void => {
      if (this.disposed) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;

      // Subtle living camera drift framing the King & horde cleanly left-of-center on desktop
      // so the right-side Pause Runestone never blocks the Sovereign or their army!
      const isWide = (canvas.clientWidth || window.innerWidth) >= 920;
      const offsetX = isWide ? 1.85 : 0.0;
      const camSwayX = Math.sin(elapsed * 0.34) * 0.42;
      const camSwayY = Math.sin(elapsed * 0.48) * 0.14;
      this.camera.position.set(offsetX + 0.55 + camSwayX, 3.15 + camSwayY, isWide ? 8.35 : 9.4);
      this.camera.lookAt(offsetX - 0.15, 1.38, -1.05);

      // Animate King and every level horde unit
      for (let i = 0; i < animatedUnits.length; i++) {
        const u = animatedUnits[i];
        const t = elapsed * (u.isKing ? 1.95 : 2.3) + u.phase;
        if (u.isFlying) {
          u.rig.root.position.y = u.baseY + Math.sin(t * 1.45) * 0.24;
          u.rig.body.rotation.y = u.baseRotY + Math.sin(t * 0.55) * 0.22;
        } else {
          u.rig.body.position.y = Math.sin(t) * (u.isKing ? 0.05 : 0.038);
          u.rig.body.rotation.y = u.baseRotY + Math.sin(t * 0.38) * (u.isKing ? 0.26 : 0.16);
        }
        const flourish = Math.max(0, Math.sin(t * 0.58 - 0.9));
        u.rig.weaponPivot.rotation.x = u.isKing ? -0.18 - flourish * 0.42 : -0.12 - flourish * 0.24;
        if (u.rig.leftWing && u.rig.rightWing) {
          const flap = Math.sin(elapsed * 12 + u.phase) * 0.48;
          u.rig.leftWing.rotation.z = flap;
          u.rig.rightWing.rotation.z = -flap;
        }
      }

      // Pulse royal dais ring & elemental braziers
      daisRing.rotation.z = elapsed * 0.25;
      heroGlow.intensity = 5.6 + Math.sin(elapsed * 4.8) * 1.25;
      for (let i = 0; i < brazierFlames.length; i++) {
        const bf = brazierFlames[i];
        const flick = Math.sin(elapsed * 10.5 + bf.phase) * 0.16 + Math.cos(elapsed * 6.8 + bf.phase) * 0.08;
        bf.outer.scale.set(0.4 + flick * 0.12, 0.7 + flick * 0.38, 0.4 + flick * 0.12);
        bf.core.scale.set(0.22 + flick * 0.06, 0.46 + flick * 0.24, 0.22 + flick * 0.06);
        bf.light.intensity = 5.8 + flick * 2.8;
      }

      // Drift ambient particles across the landscape
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.y += s.vy * dt;
        s.x += Math.sin(elapsed * 1.6 + s.phase) * 0.28 * dt;
        if (s.vy > 0 && s.y > 5.4) s.y = 0.2;
        if (s.vy < 0 && s.y < 0.15) s.y = 5.3;
        s.mesh.position.set(s.x, s.y, s.z);
        s.mesh.rotation.y = elapsed * 1.8 + s.phase;
      }

      this.renderer.render(this.scene, this.camera);
      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  private buildBiomeLandscapeProps(
    theme: TownTheme,
    palette: ReturnType<typeof getPauseLandscapePalette>,
    addBox: (
      parent: THREE.Object3D,
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      color: number,
      emissive?: number,
      emissiveIntensity?: number
    ) => THREE.Mesh
  ): void {
    if (theme === 'fire') {
      // Jagged volcanic obsidian crags & glowing lava fissures
      for (const [cx, cz, h] of [
        [-5.2, -3.2, 3.4],
        [5.1, -3.4, 3.1],
        [-3.8, -5.2, 2.5],
        [3.9, -5.1, 2.7],
      ] as Array<[number, number, number]>) {
        addBox(this.scene, 1.35, h, 1.15, cx, h * 0.5, cz, 0x241918);
        addBox(this.scene, 0.42, h * 0.55, 0.35, cx * 0.94, h * 0.28, cz + 0.48, 0xff5a18, 0xff5a18, 1.4);
      }
      return;
    }
    if (theme === 'ice') {
      // Jagged crystalline glacier shards flanking the snowfield
      for (const [cx, cz, h] of [
        [-5.0, -2.8, 3.5],
        [5.0, -3.0, 3.2],
        [-3.6, -5.0, 2.8],
        [3.7, -4.9, 2.6],
      ] as Array<[number, number, number]>) {
        addBox(this.scene, 1.1, h, 0.9, cx, h * 0.5, cz, 0x56b9e6, 0x2c7ea8, 0.45);
        addBox(this.scene, 0.65, h * 0.72, 0.6, cx + Math.sign(cx) * -0.55, h * 0.36, cz + 0.5, 0x9ce8ff, 0x4db4e8, 0.35);
      }
      return;
    }
    if (theme === 'forest') {
      // Towering dark woodland pines & mossy ruins
      for (const [tx, tz] of [
        [-5.0, -2.6],
        [5.0, -2.8],
        [-3.8, -4.8],
        [3.9, -4.7],
      ] as Array<[number, number]>) {
        addBox(this.scene, 0.42, 2.4, 0.42, tx, 1.2, tz, 0x3b2a1e);
        addBox(this.scene, 1.85, 1.35, 1.85, tx, 2.6, tz, 0x1e4024);
        addBox(this.scene, 1.3, 1.15, 1.3, tx, 3.65, tz, 0x28542f);
      }
      return;
    }
    if (theme === 'cave') {
      // Cavern stalagmites & goblin skull totems
      for (const [cx, cz, h] of [
        [-5.1, -2.8, 3.6],
        [5.0, -3.1, 3.3],
        [-3.7, -5.0, 2.9],
        [3.8, -4.9, 2.7],
      ] as Array<[number, number, number]>) {
        addBox(this.scene, 1.45, h, 1.25, cx, h * 0.5, cz, 0x383028);
        addBox(this.scene, 0.85, h * 0.45, 0.85, cx, h + h * 0.2, cz, 0x453b31);
      }
      return;
    }
    if (theme === 'temple') {
      // Arcane gothic bookshelves & levitating purple crystals
      for (const [cx, cz] of [
        [-4.9, -3.0],
        [4.9, -3.0],
      ] as Array<[number, number]>) {
        addBox(this.scene, 1.35, 3.2, 0.65, cx, 1.6, cz, 0x2b1d36);
        addBox(this.scene, 0.45, 0.85, 0.45, cx, 3.7, cz, 0xd08cff, 0xc86bff, 1.5);
      }
      return;
    }
    // Mountain, Lightning, Neutral & Omni: monumental stone war-obelisk crags & ruined arches
    for (const [cx, cz, h] of [
      [-5.1, -3.0, 3.2],
      [5.1, -3.0, 3.2],
    ] as Array<[number, number, number]>) {
      addBox(this.scene, 1.2, h, 1.0, cx, h * 0.5, cz, palette.stone);
      addBox(this.scene, 0.45, 0.55, 0.45, cx, h + 0.35, cz, palette.rim, palette.glow, 0.9);
    }
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.detachContextRecovery();
    window.removeEventListener('resize', this.onResizeHandler);
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    disposeAuxiliaryRenderer(this.renderer, this.scene);
  }
}
