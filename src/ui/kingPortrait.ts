import * as THREE from 'three';
import { buildUnitRig } from '../art/voxelBuilder';
import type { KingElement, UnitKind } from '../types';

interface PortraitSpark {
  mesh: THREE.Mesh;
  x: number;
  y: number;
  z: number;
  vy: number;
  phase: number;
}

/**
 * Renders a live, animated 3D closeup bust portrait of the current Region's King
 * (Fire King, Ice King, Storm King, or The Omniking) onto a portrait canvas in the Pause Menu.
 */
export class KingPortraitRenderer {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private rafId: number | null = null;
  private disposed = false;

  constructor(canvas: HTMLCanvasElement, element: KingElement) {
    const width = 200;
    const height = 220;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    const palette = this.getElementLighting(element);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(palette.bg);
    this.scene.fog = new THREE.FogExp2(palette.bg, 0.14);

    // Dramatic slightly low-angle closeup portrait camera framing the mounted, bearded Sovereign King!
    this.camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 30);
    const isOmni = element === 'omni';
    this.camera.position.set(0.75, isOmni ? 2.55 : 2.28, isOmni ? 4.15 : 3.5);
    this.camera.lookAt(0, isOmni ? 2.02 : 1.88, 0.08);

    // Dramatic dark-fantasy 3-point portrait lighting
    const hemi = new THREE.HemisphereLight(palette.key, palette.bg, 0.85);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(palette.key, 2.0);
    keyLight.position.set(2.5, 3.8, 3.2);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(palette.rim, 1.9);
    rimLight.position.set(-2.8, 2.4, -2.5);
    this.scene.add(rimLight);

    const glowLight = new THREE.PointLight(palette.rim, 6.5, 9, 1.5);
    glowLight.position.set(0, 1.1, 1.4);
    this.scene.add(glowLight);

    // Build the King's voxel miniature rig
    const kind: UnitKind =
      element === 'omni'
        ? 'omniking'
        : element === 'ice'
          ? 'king_ice'
          : element === 'lightning'
            ? 'king_lightning'
            : 'king_fire';

    const rig = buildUnitRig(kind, 1.05);
    rig.root.position.set(0, 0, 0);
    this.scene.add(rig.root);

    // Subtle gothic throne arch silhouette behind the King
    const archMat = new THREE.MeshStandardMaterial({
      color: 0x1d1924,
      roughness: 0.9,
      flatShading: true,
    });
    const pillarGeo = new THREE.BoxGeometry(0.42, 3.4, 0.42);
    const leftPillar = new THREE.Mesh(pillarGeo, archMat);
    leftPillar.position.set(-1.35, 1.5, -1.2);
    this.scene.add(leftPillar);
    const rightPillar = new THREE.Mesh(pillarGeo, archMat);
    rightPillar.position.set(1.35, 1.5, -1.2);
    this.scene.add(rightPillar);

    // Ambient elemental portrait particles (embers / snow / lightning sparks / golden motes)
    const sparks: PortraitSpark[] = [];
    const sparkGeo = new THREE.BoxGeometry(0.065, 0.065, 0.065);
    const sparkMat = new THREE.MeshBasicMaterial({
      color: palette.spark,
      transparent: true,
      opacity: 0.88,
    });

    for (let i = 0; i < 20; i++) {
      const m = new THREE.Mesh(sparkGeo, sparkMat);
      const x = (Math.random() - 0.5) * 2.4;
      const y = Math.random() * 2.4;
      const z = -0.9 + Math.random() * 1.4;
      m.position.set(x, y, z);
      this.scene.add(m);
      sparks.push({
        mesh: m,
        x,
        y,
        z,
        vy: element === 'ice' ? -(0.35 + Math.random() * 0.35) : 0.45 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Animate loop
    let last = performance.now();
    let elapsed = 0;

    const tick = (now: number): void => {
      if (this.disposed) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;

      // Regal breathing bob + slow menacing 3/4 turn
      rig.body.position.y = Math.sin(elapsed * 2.1) * 0.045;
      rig.body.rotation.y = Math.sin(elapsed * 0.72) * 0.48;

      // Periodic subtle greatsword flourish
      const flourish = Math.max(0, Math.sin(elapsed * 1.15 - 1.2));
      rig.weaponPivot.rotation.x = -0.18 - flourish * 0.42;

      // Flickering elemental rim glow
      glowLight.intensity = 5.8 + Math.sin(elapsed * 6.5) * 1.4;

      // Drift elemental particles inside the portrait
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.y += s.vy * dt;
        s.x += Math.sin(elapsed * 2.0 + s.phase) * 0.25 * dt;
        if (s.vy > 0 && s.y > 2.5) s.y = 0.05;
        if (s.vy < 0 && s.y < 0.05) s.y = 2.45;
        s.mesh.position.set(s.x, s.y, s.z);
        s.mesh.rotation.y = elapsed * 2 + s.phase;
      }

      this.renderer.render(this.scene, this.camera);
      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  private getElementLighting(element: KingElement): {
    bg: number;
    key: number;
    rim: number;
    spark: number;
  } {
    switch (element) {
      case 'fire':
        return { bg: 0x1c0b09, key: 0xffd2ad, rim: 0xff5a1f, spark: 0xff9436 };
      case 'ice':
        return { bg: 0x0b1826, key: 0xdcf4ff, rim: 0x52ccff, spark: 0xbaf2ff };
      case 'lightning':
        return { bg: 0x100c20, key: 0xd9d4ff, rim: 0xb78cff, spark: 0x9cf0ff };
      case 'omni':
      default:
        return { bg: 0x170d1c, key: 0xffe8b3, rim: 0xffb830, spark: 0xffe484 };
    }
  }

  public dispose(): void {
    this.disposed = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.renderer.dispose();
  }
}
