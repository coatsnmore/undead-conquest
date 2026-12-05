import * as THREE from 'three';
import { buildUnitRig, PALETTE } from '../art/voxelBuilder';
import type { UnitKind, UnitVisualRig } from '../types';
import {
  CHARACTER_SHOWCASE_CAMERA_BOX,
  clampShowcaseCameraPosition,
  type ShowcaseCameraState,
} from './characterStats';

interface AnimatedUnitEntry {
  kind: UnitKind;
  rig: UnitVisualRig;
  baseY: number;
  baseRotY: number;
  phase: number;
  isHero: boolean;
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

  constructor(canvas: HTMLCanvasElement, hordeKinds: UnitKind[]) {
    const width = 440;
    const height = 340;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b1016);
    this.scene.fog = new THREE.FogExp2(0x0b1016, 0.085);

    this.camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 45);
    this.camera.position.set(0.35, 2.35, 6.2);
    this.camera.lookAt(0, 1.05, -0.8);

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

    // Graveyard mossy earth floor & stone crypt path
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 24),
      new THREE.MeshStandardMaterial({
        color: 0x17201b,
        roughness: 0.96,
        flatShading: true,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    this.scene.add(floor);

    // Cracked necromantic stone dais beneath the Necromancer
    const daisRing = new THREE.Mesh(
      new THREE.RingGeometry(0.92, 1.15, 28),
      new THREE.MeshBasicMaterial({
        color: PALETTE.necroGlow,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    daisRing.rotation.x = -Math.PI / 2;
    daisRing.position.set(0, 0.02, 0.9);
    this.scene.add(daisRing);

    // Distant gothic iron graveyard fence & stone gate pillars
    for (let i = -5; i <= 5; i++) {
      const fx = i * 1.15;
      addBox(this.scene, 0.07, 1.7, 0.07, fx, 0.85, -5.6, 0x22262e);
    }
    addBox(this.scene, 12.2, 0.08, 0.08, 0, 1.45, -5.6, 0x262a33);
    addBox(this.scene, 12.2, 0.08, 0.08, 0, 0.55, -5.6, 0x262a33);
    addBox(this.scene, 0.52, 2.5, 0.52, -2.9, 1.25, -5.5, 0x3b3f47);
    addBox(this.scene, 0.52, 2.5, 0.52, 2.9, 1.25, -5.5, 0x3b3f47);
    // Lanterns atop gate pillars
    addBox(this.scene, 0.24, 0.32, 0.24, -2.9, 2.66, -5.5, 0x78e08f, PALETTE.necroGlow, 2.0);
    addBox(this.scene, 0.24, 0.32, 0.24, 2.9, 2.66, -5.5, 0x78e08f, PALETTE.necroGlow, 2.0);

    // Full crescent moon glow disc in the upper backdrop
    const moonMesh = new THREE.Mesh(
      new THREE.CircleGeometry(0.95, 24),
      new THREE.MeshBasicMaterial({ color: 0xd8ecff, transparent: true, opacity: 0.72 })
    );
    moonMesh.position.set(-2.9, 4.1, -9.2);
    this.scene.add(moonMesh);

    // Graveyard gravestones, stone crosses & twisted dead trees framing the scene
    const stones: Array<[number, number, number, 'slab' | 'cross']> = [
      [-2.8, -0.6, 0.14, 'slab'],
      [2.85, -0.5, -0.18, 'cross'],
      [-3.5, -2.5, -0.1, 'cross'],
      [3.4, -2.4, 0.12, 'slab'],
      [-1.7, -4.1, 0.06, 'slab'],
      [1.8, -4.2, -0.09, 'slab'],
      [0.0, -4.5, 0.02, 'cross'],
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

    // Build animated Necromancer hero center-front
    const animatedUnits: AnimatedUnitEntry[] = [];
    const heroRig = buildUnitRig('necromancer', 1.18, 'player');
    heroRig.root.position.set(0, 0, 0.95);
    this.scene.add(heroRig.root);
    animatedUnits.push({
      kind: 'necromancer',
      rig: heroRig,
      baseY: 0,
      baseRotY: 0.12,
      phase: 0,
      isHero: true,
    });

    // Build player's animated undead horde in curved ranks behind the Necromancer!
    const hordeSlots: Array<[number, number, number]> = [
      [-1.35, -0.55, 0.25],
      [1.35, -0.55, -0.25],
      [-0.68, -1.35, 0.14],
      [0.72, -1.35, -0.14],
      [-2.15, -1.75, 0.34],
      [2.15, -1.75, -0.34],
      [0.0, -2.25, 0.0],
      [-1.35, -2.75, 0.2],
      [1.35, -2.75, -0.2],
    ];

    const list = hordeKinds.slice(0, hordeSlots.length);
    for (let i = 0; i < list.length; i++) {
      const kind = list[i];
      const [hx, hz, rotY] = hordeSlots[i];
      const isDragon = kind === 'ally_dragon_fire' || kind === 'ally_dragon_ice' || kind === 'ally_dragon_lightning';
      const isSqKing = kind === 'ally_squirrel_king';
      const isZombieKing = kind.startsWith('ally_king') || kind === 'ally_omniking' || kind === 'ally_bear_king' || kind === 'ally_raccoon_king';
      const isGolem = kind === 'golem_clay' || kind === 'golem_stone' || kind === 'golem_blood';
      const scale = isDragon ? 1.56 : isSqKing || isZombieKing ? 1.08 : isGolem ? 1.36 : 0.92;
      const rig = buildUnitRig(kind, scale, 'player');
      if (rig.hpBarBg) rig.hpBarBg.visible = false;
      const baseY = kind === 'skeleton_ghost' ? 0.35 : kind === 'ally_bat' ? 1.15 : 0;
      // Place giant Dragons (40% larger) & Golems (30% larger) slightly further back so they tower cleanly behind the Necromancer
      const adjZ = isDragon ? hz - 1.35 : isSqKing || isZombieKing ? hz - 0.85 : isGolem ? hz - 0.45 : hz;
      rig.root.position.set(hx, baseY, adjZ);
      rig.body.rotation.y = rotY;
      this.scene.add(rig.root);
      animatedUnits.push({
        kind,
        rig,
        baseY,
        baseRotY: rotY,
        phase: 0.7 + i * 0.85,
        isHero: false,
      });
    }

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

    // Interactive bounded orbit/pan/zoom camera constrained strictly inside CHARACTER_SHOWCASE_CAMERA_BOX!
    const defaultCam: ShowcaseCameraState = {
      yaw: 0.06,
      pitch: 0.24,
      distance: 7.4,
      targetX: 0,
      targetY: 1.15,
      targetZ: -0.95,
    };
    let camState: ShowcaseCameraState = { ...defaultCam };
    let isDragging = false;
    let dragMode: 'orbit' | 'pan' = 'orbit';
    let lastPtrX = 0;
    let lastPtrY = 0;
    let userMovedCamera = false;

    canvas.style.cursor = 'grab';
    canvas.style.touchAction = 'none';

    const onPointerDown = (e: PointerEvent): void => {
      isDragging = true;
      userMovedCamera = true;
      dragMode = e.button === 2 || e.shiftKey ? 'pan' : 'orbit';
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
      canvas.style.cursor = 'grabbing';
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture unsupported
      }
    };
    const onPointerMove = (e: PointerEvent): void => {
      if (!isDragging) return;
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

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    canvas.addEventListener('dblclick', onDoubleClick);
    canvas.addEventListener('contextmenu', onContextMenu);
    this.cleanupListeners.push(() => {
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('dblclick', onDoubleClick);
      canvas.removeEventListener('contextmenu', onContextMenu);
    });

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
    this.disposed = true;
    for (const fn of this.cleanupListeners) fn();
    this.cleanupListeners.length = 0;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.renderer.dispose();
  }
}
