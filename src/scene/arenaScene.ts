import * as THREE from 'three';
import { buildEnvironmentProps, PALETTE } from '../art/voxelBuilder';
import {
  CAMERA_ZOOM_CONFIG,
  clampCameraZoomFrustum,
  computeResponsiveFrustum,
  computeWheelZoomFrustum,
} from '../core/mobileControls';
import { AmbientNpcSystem } from './ambientNpcs';
import type { SpecialEventId, TownTheme } from '../types';

export type ArenaTheme = 'default' | TownTheme;

interface FlamePillarAnim {
  group: THREE.Group;
  phase: number;
  baseScaleY: number;
}

interface StormCloudAnim {
  group: THREE.Group;
  angle: number;
  radius: number;
  baseY: number;
  speed: number;
  flashLight?: THREE.PointLight;
}

interface AmbientFlake {
  mesh: THREE.Mesh;
  x: number;
  y: number;
  z: number;
  vy: number;
  driftPhase: number;
}

interface FloatingCrystalAnim {
  mesh: THREE.Object3D;
  baseY: number;
  phase: number;
}

const sharedBoxGeo = new THREE.BoxGeometry(1, 1, 1);

function addThemeBox(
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
    metalness: 0.14,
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

/**
 * Isometric Three.js Orthographic scene with dynamic town & elemental environments:
 * - Neutral: Non-magical rustic medieval town with wooden stalls, hay bales & torches
 * - Forest: Lush dark-fantasy woodland ringed by towering trees, boulders & fireflies
 * - Temple: Arcane magic temple with glowing floor hexagram symbols & crystal stone altars
 * - Fire: Scorched volcanic floor + roaring fire ring around the arena perimeter
 * - Ice: Glossy frozen glacier ice arena + jagged ice shards + falling snow
 * - Lightning: Storm-slick slate + drifting overhead storm clouds + ambient lightning flashes
 * - Omni: Tri-elemental celestial throne
 * - Castle mode: Adds colossal cathedral spires, fortified keeps & tall citadel walls in the background!
 */
export class ArenaScene {
  public readonly renderer: THREE.WebGLRenderer;
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.OrthographicCamera;
  public readonly arenaRadius = 32;

  private readonly camOffset = new THREE.Vector3(26, 31, 26);
  private readonly camTarget = new THREE.Vector3(0, 0, 0);
  private frustumSize: number = CAMERA_ZOOM_CONFIG.defaultFrustum;
  private targetFrustumSize: number = CAMERA_ZOOM_CONFIG.defaultFrustum;
  private playerZoomFrustum: number = CAMERA_ZOOM_CONFIG.defaultFrustum;
  private shakeIntensity = 0;

  // Dynamic environment references
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly moonLight: THREE.DirectionalLight;
  private readonly rimLight: THREE.DirectionalLight;
  private readonly groundMat: THREE.MeshStandardMaterial;
  private readonly borderRingMat: THREE.MeshBasicMaterial;
  private readonly themeTextures: Record<ArenaTheme, THREE.CanvasTexture>;
  private readonly themeGroup = new THREE.Group();
  private currentThemeKey = '';

  // Animated environment pools
  private firePillars: FlamePillarAnim[] = [];
  private fireLights: THREE.PointLight[] = [];
  private stormClouds: StormCloudAnim[] = [];
  private ambientFlakes: AmbientFlake[] = [];
  private floatingCrystals: FloatingCrystalAnim[] = [];
  private stormFlashTimer = 2.2;
  private ambientBoltLine: THREE.Line | null = null;
  private ambientBoltLife = 0;

  // Cutscene highlight beacon
  public readonly spotlightGroup: THREE.Group;
  private readonly spotlightBeam: THREE.Mesh;
  private readonly spotlightRing: THREE.Mesh;
  private readonly spotlightLight: THREE.PointLight;

  // Ground aim reticle
  public readonly reticleGroup: THREE.Group;
  private readonly reticleRing: THREE.Mesh;
  private readonly reticleAoeRing: THREE.Mesh;

  // Bone shield visual ring attached around player
  public readonly shieldGroup: THREE.Group;

  // Optional spatial hash + AI target visualization
  public readonly debugGroup: THREE.Group;
  public debugEnabled = false;

  private readonly braziers: THREE.PointLight[];
  private readonly windmillRotors: THREE.Object3D[];
  private readonly ambientNpcs: AmbientNpcSystem;
  private elapsed = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0c0b0f);
    this.scene.fog = new THREE.FogExp2(0x0c0b0f, 0.0082);

    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.OrthographicCamera(
      (-this.frustumSize * aspect) / 2,
      (this.frustumSize * aspect) / 2,
      this.frustumSize / 2,
      -this.frustumSize / 2,
      0.1,
      175
    );
    this.camera.position.copy(this.camOffset);
    this.camera.lookAt(this.camTarget);

    this.hemiLight = new THREE.HemisphereLight(0x6e7c99, 0x1b1518, 0.75);
    this.scene.add(this.hemiLight);

    this.moonLight = new THREE.DirectionalLight(0xc2d0f0, 1.55);
    this.moonLight.position.set(22, 42, 16);
    this.moonLight.castShadow = true;
    this.moonLight.shadow.mapSize.set(2048, 2048);
    this.moonLight.shadow.camera.near = 2;
    this.moonLight.shadow.camera.far = 125;
    const d = 46;
    this.moonLight.shadow.camera.left = -d;
    this.moonLight.shadow.camera.right = d;
    this.moonLight.shadow.camera.top = d;
    this.moonLight.shadow.camera.bottom = -d;
    this.moonLight.shadow.bias = -0.0008;
    this.scene.add(this.moonLight);

    this.rimLight = new THREE.DirectionalLight(0x9a4c3b, 0.65);
    this.rimLight.position.set(-28, 18, -24);
    this.scene.add(this.rimLight);

    // Procedural themed ground textures
    this.themeTextures = {
      default: this.createThemeTileTexture('default'),
      neutral: this.createThemeTileTexture('neutral'),
      mountain: this.createThemeTileTexture('mountain'),
      fire: this.createThemeTileTexture('fire'),
      ice: this.createThemeTileTexture('ice'),
      lightning: this.createThemeTileTexture('lightning'),
      temple: this.createThemeTileTexture('temple'),
      forest: this.createThemeTileTexture('forest'),
      omni: this.createThemeTileTexture('omni'),
    };

    const groundGeo = new THREE.PlaneGeometry(185, 185);
    this.groundMat = new THREE.MeshStandardMaterial({
      map: this.themeTextures.default,
      roughness: 0.95,
      metalness: 0.05,
    });
    const ground = new THREE.Mesh(groundGeo, this.groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);

    this.borderRingMat = new THREE.MeshBasicMaterial({
      color: 0x5c362c,
      transparent: true,
      opacity: 0.52,
      side: THREE.DoubleSide,
    });
    const borderRing = new THREE.Mesh(
      new THREE.RingGeometry(this.arenaRadius - 0.25, this.arenaRadius + 0.18, 84),
      this.borderRingMat
    );
    borderRing.rotation.x = -Math.PI / 2;
    borderRing.position.y = 0.03;
    this.scene.add(borderRing);

    const gridHelper = new THREE.GridHelper(this.arenaRadius * 2, 26, 0x332d2b, 0x221f22);
    gridHelper.position.y = 0.015;
    const gridMats = Array.isArray(gridHelper.material) ? gridHelper.material : [gridHelper.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.2;
    });
    this.scene.add(gridHelper);

    const env = buildEnvironmentProps(this.arenaRadius);
    this.scene.add(env.group);
    this.braziers = env.braziers;
    this.windmillRotors = env.rotors;

    this.ambientNpcs = new AmbientNpcSystem(this.arenaRadius);
    this.ambientNpcs.rebuildForTheme('default');
    this.scene.add(this.ambientNpcs.group);

    this.scene.add(this.themeGroup);

    // Ground aim reticle
    this.reticleGroup = new THREE.Group();
    this.reticleRing = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.62, 24),
      new THREE.MeshBasicMaterial({
        color: PALETTE.necroGlow,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.reticleRing.rotation.x = -Math.PI / 2;
    this.reticleRing.position.y = 0.06;
    this.reticleGroup.add(this.reticleRing);

    const reticleDot = new THREE.Mesh(
      new THREE.CircleGeometry(0.14, 12),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      })
    );
    reticleDot.rotation.x = -Math.PI / 2;
    reticleDot.position.y = 0.07;
    this.reticleGroup.add(reticleDot);

    this.reticleAoeRing = new THREE.Mesh(
      new THREE.RingGeometry(0.92, 1.0, 32),
      new THREE.MeshBasicMaterial({
        color: PALETTE.necroGlow,
        transparent: true,
        opacity: 0.38,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.reticleAoeRing.rotation.x = -Math.PI / 2;
    this.reticleAoeRing.position.y = 0.05;
    this.reticleAoeRing.visible = false;
    this.reticleGroup.add(this.reticleAoeRing);
    this.scene.add(this.reticleGroup);

    // Bone Shield orbiting floating 3D skulls group
    this.shieldGroup = new THREE.Group();
    this.shieldGroup.visible = false;
    const skullBoneMat = new THREE.MeshStandardMaterial({
      color: PALETTE.bone,
      emissive: 0x3b6e58,
      emissiveIntensity: 0.85,
      flatShading: true,
    });
    const skullEyeMat = new THREE.MeshBasicMaterial({ color: 0x7be8c4 });
    const skullCavityMat = new THREE.MeshBasicMaterial({ color: 0x11181c });
    const craniumGeo = new THREE.BoxGeometry(0.28, 0.24, 0.26);
    const jawGeo = new THREE.BoxGeometry(0.18, 0.1, 0.16);
    const eyeGeo = new THREE.BoxGeometry(0.06, 0.055, 0.04);
    const noseGeo = new THREE.BoxGeometry(0.04, 0.045, 0.04);
    const wispGeo = new THREE.OctahedronGeometry(0.06, 0);
    const wispMat = new THREE.MeshBasicMaterial({
      color: 0x7be8c4,
      transparent: true,
      opacity: 0.72,
    });

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const skull = new THREE.Group();
      skull.userData.isBoneShieldSkull = true;
      skull.userData.skullIndex = i;

      const cranium = new THREE.Mesh(craniumGeo, skullBoneMat);
      cranium.position.y = 0.06;
      skull.add(cranium);

      const jaw = new THREE.Mesh(jawGeo, skullBoneMat);
      jaw.position.set(0, -0.09, 0.03);
      skull.add(jaw);

      // Glowing spectral eye sockets facing outward
      const eyeL = new THREE.Mesh(eyeGeo, skullEyeMat);
      eyeL.position.set(-0.065, 0.05, 0.125);
      skull.add(eyeL);
      const eyeR = new THREE.Mesh(eyeGeo, skullEyeMat);
      eyeR.position.set(0.065, 0.05, 0.125);
      skull.add(eyeR);

      const nose = new THREE.Mesh(noseGeo, skullCavityMat);
      nose.position.set(0, -0.015, 0.125);
      skull.add(nose);

      // Trailing soul wisp behind each floating skull
      const wisp = new THREE.Mesh(wispGeo, wispMat);
      wisp.position.set(0, 0.02, -0.17);
      skull.add(wisp);

      skull.position.set(Math.cos(a) * 1.24, 1.05, Math.sin(a) * 1.24);
      // Orient skull face outward from the Necromancer
      skull.rotation.y = Math.atan2(Math.cos(a), Math.sin(a));
      this.shieldGroup.add(skull);
    }
    const shieldDome = new THREE.Mesh(
      new THREE.RingGeometry(0.95, 1.18, 28),
      new THREE.MeshBasicMaterial({
        color: 0x7be8c4,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    shieldDome.rotation.x = -Math.PI / 2;
    shieldDome.position.y = 0.08;
    this.shieldGroup.add(shieldDome);
    this.scene.add(this.shieldGroup);

    this.debugGroup = new THREE.Group();
    this.scene.add(this.debugGroup);

    this.spotlightGroup = new THREE.Group();
    this.spotlightGroup.visible = false;
    this.spotlightBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.4, 2.2, 16, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xffd166,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.spotlightBeam.position.y = 8;
    this.spotlightGroup.add(this.spotlightBeam);

    this.spotlightRing = new THREE.Mesh(
      new THREE.RingGeometry(1.75, 2.35, 32),
      new THREE.MeshBasicMaterial({
        color: 0xffd166,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.spotlightRing.rotation.x = -Math.PI / 2;
    this.spotlightRing.position.y = 0.08;
    this.spotlightGroup.add(this.spotlightRing);

    this.spotlightLight = new THREE.PointLight(0xffd166, 36, 22, 1.5);
    this.spotlightLight.position.set(0, 4.5, 0);
    this.spotlightGroup.add(this.spotlightLight);
    this.scene.add(this.spotlightGroup);

    window.addEventListener('resize', this.handleResize);
    window.addEventListener('orientationchange', this.handleResize);
    window.visualViewport?.addEventListener('resize', this.handleResize);
    this.handleResize();
  }

  private createThemeTileTexture(theme: ArenaTheme): THREE.CanvasTexture {
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;

    if (theme === 'ice') {
      ctx.fillStyle = '#1b3042';
      ctx.fillRect(0, 0, size, size);
      const tiles = [
        [2, 2, 60, 60, '#2a4a63'],
        [66, 2, 60, 60, '#254259'],
        [2, 66, 60, 60, '#27465e'],
        [66, 66, 60, 60, '#2f536e'],
      ] as const;
      for (const [x, y, w, h, color] of tiles) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = '#6ec9f0';
        ctx.globalAlpha = 0.25;
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, w, h);
        ctx.fillStyle = '#b8f0ff';
        ctx.globalAlpha = 0.16;
        ctx.fillRect(x + 8, y + 8, 22, 6);
        ctx.fillRect(x + 28, y + 36, 18, 4);
        ctx.globalAlpha = 1;
      }
    } else if (theme === 'fire') {
      ctx.fillStyle = '#2b100b';
      ctx.fillRect(0, 0, size, size);
      const tiles = [
        [2, 2, 60, 60, '#241818'],
        [66, 2, 60, 60, '#1f1515'],
        [2, 66, 60, 60, '#211616'],
        [66, 66, 60, 60, '#271a19'],
      ] as const;
      for (const [x, y, w, h, color] of tiles) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = '#993314';
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, w, h);
        ctx.fillStyle = '#ff6b24';
        ctx.globalAlpha = 0.12;
        ctx.fillRect(x + 12, y + 44, 14, 4);
        ctx.globalAlpha = 1;
      }
    } else if (theme === 'lightning') {
      ctx.fillStyle = '#121320';
      ctx.fillRect(0, 0, size, size);
      const tiles = [
        [2, 2, 60, 60, '#1c1e2e'],
        [66, 2, 60, 60, '#191b29'],
        [2, 66, 60, 60, '#1a1c2b'],
        [66, 66, 60, 60, '#202234'],
      ] as const;
      for (const [x, y, w, h, color] of tiles) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = '#3b4a75';
        ctx.globalAlpha = 0.35;
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, w, h);
        ctx.fillStyle = '#8af0ff';
        ctx.globalAlpha = 0.08;
        ctx.fillRect(x + 6, y + 10, 18, 6);
        ctx.globalAlpha = 1;
      }
    } else if (theme === 'temple') {
      // Deep amethyst & carved obsidian temple tiles with subtle purple rune etchings
      ctx.fillStyle = '#171122';
      ctx.fillRect(0, 0, size, size);
      const tiles = [
        [2, 2, 60, 60, '#231a30'],
        [66, 2, 60, 60, '#1f172b'],
        [2, 66, 60, 60, '#20182d'],
        [66, 66, 60, 60, '#271e36'],
      ] as const;
      for (const [x, y, w, h, color] of tiles) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = '#8b54c4';
        ctx.globalAlpha = 0.38;
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, w, h);
        ctx.strokeStyle = '#c490ff';
        ctx.globalAlpha = 0.16;
        ctx.strokeRect(x + 14, y + 14, 32, 32);
        ctx.globalAlpha = 1;
      }
    } else if (theme === 'forest') {
      // Muted dark-fantasy woodland moss & earthen stone pavers
      ctx.fillStyle = '#161f16';
      ctx.fillRect(0, 0, size, size);
      const tiles = [
        [2, 2, 60, 60, '#1f2b1e'],
        [66, 2, 60, 60, '#1b261b'],
        [2, 66, 60, 60, '#232e21'],
        [66, 66, 60, 60, '#1d281c'],
      ] as const;
      for (const [x, y, w, h, color] of tiles) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
        ctx.fillStyle = '#2d4029';
        ctx.fillRect(x + 8, y + 10, 16, 10);
        ctx.fillStyle = '#2c2620';
        ctx.fillRect(x + 30, y + 32, 22, 18);
      }
    } else if (theme === 'neutral') {
      // Non-magical medieval village dirt & worn brown-grey cobbles
      ctx.fillStyle = '#211c17';
      ctx.fillRect(0, 0, size, size);
      const tiles = [
        [2, 2, 60, 60, '#2c2620'],
        [66, 2, 60, 60, '#28221d'],
        [2, 66, 60, 60, '#2a241e'],
        [66, 66, 60, 60, '#302922'],
      ] as const;
      for (const [x, y, w, h, color] of tiles) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = '#191410';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, w, h);
        ctx.fillStyle = 'rgba(220,195,155,0.05)';
        ctx.fillRect(x + 8, y + 8, 16, 8);
      }
    } else if (theme === 'omni') {
      ctx.fillStyle = '#140f19';
      ctx.fillRect(0, 0, size, size);
      const tiles = [
        [2, 2, 60, 60, '#1e1726'],
        [66, 2, 60, 60, '#191320'],
        [2, 66, 60, 60, '#1b1523'],
        [66, 66, 60, 60, '#221a2b'],
      ] as const;
      for (const [x, y, w, h, color] of tiles) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = '#9e7a34';
        ctx.globalAlpha = 0.42;
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, w, h);
        ctx.globalAlpha = 1;
      }
    } else if (theme === 'mountain') {
      ctx.fillStyle = '#252a32';
      ctx.fillRect(0, 0, size, size);
      const stones = [
        [2, 2, 60, 58, '#363d47'],
        [66, 2, 60, 62, '#2f3640'],
        [2, 64, 58, 62, '#323943'],
        [64, 68, 62, 58, '#3d4550'],
      ] as const;
      for (const [x, y, w, h, color] of stones) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = '#1b2028';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, w, h);
        ctx.fillStyle = 'rgba(205,226,245,0.12)';
        ctx.fillRect(x + 4, y + 4, w - 10, 5);
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(x + 12, y + 26, 18, 6);
      }
    } else {
      ctx.fillStyle = '#18161a';
      ctx.fillRect(0, 0, size, size);
      const tiles = [
        [2, 2, 60, 60, '#201e23'],
        [66, 2, 60, 60, '#1d1b20'],
        [2, 66, 60, 60, '#1c1a1f'],
        [66, 66, 60, 60, '#222025'],
      ] as const;
      for (const [x, y, w, h, color] of tiles) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = '#110f13';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, w, h);
        ctx.fillStyle = 'rgba(255,245,220,0.035)';
        ctx.fillRect(x + 6, y + 8, 12, 6);
        ctx.fillStyle = 'rgba(0,0,0,0.14)';
        ctx.fillRect(x + 34, y + 38, 14, 10);
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(42, 42);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.LinearMipMapLinearFilter;
    return tex;
  }

  /**
   * Switches the 3D arena atmosphere & perimeter props to match the town's theme
   * (neutral, forest, temple, fire, ice, lightning, omni) and optionally adds massive Castle structures!
   */
  public setEnvironmentTheme(
    theme: ArenaTheme,
    isCastle = false,
    specialEvent?: SpecialEventId
  ): void {
    const key = `${theme}:${isCastle ? 'castle' : 'town'}:${specialEvent ?? 'none'}`;
    if (this.currentThemeKey === key && this.themeGroup.children.length > 0) return;
    this.currentThemeKey = key;

    while (this.themeGroup.children.length > 0) {
      this.themeGroup.remove(this.themeGroup.children[0]);
    }
    this.firePillars = [];
    this.fireLights = [];
    this.stormClouds = [];
    this.ambientFlakes = [];
    this.floatingCrystals = [];
    if (this.ambientBoltLine) {
      this.scene.remove(this.ambientBoltLine);
      this.ambientBoltLine = null;
    }

    this.groundMat.map = this.themeTextures[theme];
    this.groundMat.roughness =
      theme === 'ice' ? 0.36 : theme === 'lightning' ? 0.56 : theme === 'temple' ? 0.65 : 0.92;
    this.groundMat.metalness =
      theme === 'ice' ? 0.24 : theme === 'lightning' ? 0.16 : theme === 'temple' ? 0.18 : 0.06;
    this.groundMat.needsUpdate = true;

    if (theme === 'fire') {
      this.scene.background = new THREE.Color(0x160a08);
      (this.scene.fog as THREE.FogExp2).color.setHex(0x160a08);
      this.hemiLight.color.setHex(0xc96b4b);
      this.hemiLight.groundColor.setHex(0x2b100a);
      this.moonLight.color.setHex(0xffb07c);
      this.rimLight.color.setHex(0xff5224);
      this.borderRingMat.color.setHex(0xff6b24);
      this.borderRingMat.opacity = 0.85;
      this.braziers.forEach((b) => b.color.setHex(0xff6b24));

      this.buildFireRingPerimeter(36);
      this.buildAmbientParticles('ember', 48);
    } else if (theme === 'ice') {
      this.scene.background = new THREE.Color(0x0b1622);
      (this.scene.fog as THREE.FogExp2).color.setHex(0x0b1622);
      this.hemiLight.color.setHex(0x8bc9eb);
      this.hemiLight.groundColor.setHex(0x172b3d);
      this.moonLight.color.setHex(0xd4f2ff);
      this.rimLight.color.setHex(0x52c4f0);
      this.borderRingMat.color.setHex(0x7beeff);
      this.borderRingMat.opacity = 0.82;
      this.braziers.forEach((b) => b.color.setHex(0x6ec9f0));

      this.buildIceArenaPerimeter(26);
      this.buildAmbientParticles('snow', 75);
    } else if (theme === 'lightning') {
      this.scene.background = new THREE.Color(0x090a15);
      (this.scene.fog as THREE.FogExp2).color.setHex(0x090a15);
      this.hemiLight.color.setHex(0x6d79b8);
      this.hemiLight.groundColor.setHex(0x121324);
      this.moonLight.color.setHex(0xb8d4ff);
      this.rimLight.color.setHex(0x9b6eff);
      this.borderRingMat.color.setHex(0x8af0ff);
      this.borderRingMat.opacity = 0.78;
      this.braziers.forEach((b) => b.color.setHex(0x8a9eff));

      this.buildStormCloudsSky(14);
      this.stormFlashTimer = 1.6;
    } else if (theme === 'temple') {
      this.scene.background = new THREE.Color(0x110b1c);
      (this.scene.fog as THREE.FogExp2).color.setHex(0x110b1c);
      this.hemiLight.color.setHex(0x9e78d4);
      this.hemiLight.groundColor.setHex(0x1c1229);
      this.moonLight.color.setHex(0xdcc7ff);
      this.rimLight.color.setHex(0x9b5de5);
      this.borderRingMat.color.setHex(0xc77dff);
      this.borderRingMat.opacity = 0.82;
      this.braziers.forEach((b) => b.color.setHex(0xb86bff));

      this.buildMagicTempleTheme();
      this.buildAmbientParticles('arcane', 46);
    } else if (theme === 'forest') {
      this.scene.background = new THREE.Color(0x09120b);
      (this.scene.fog as THREE.FogExp2).color.setHex(0x09120b);
      this.hemiLight.color.setHex(0x6fa678);
      this.hemiLight.groundColor.setHex(0x142116);
      this.moonLight.color.setHex(0xc8e8c8);
      this.rimLight.color.setHex(0x4b8f54);
      this.borderRingMat.color.setHex(0x52b068);
      this.borderRingMat.opacity = 0.58;
      this.braziers.forEach((b) => b.color.setHex(0x7be088));

      this.buildForestTheme();
      this.buildAmbientParticles('firefly', 55);
    } else if (theme === 'neutral') {
      this.scene.background = new THREE.Color(0x110f0d);
      (this.scene.fog as THREE.FogExp2).color.setHex(0x110f0d);
      this.hemiLight.color.setHex(0x8e867a);
      this.hemiLight.groundColor.setHex(0x211b15);
      this.moonLight.color.setHex(0xe0d7c3);
      this.rimLight.color.setHex(0xa87c4f);
      this.borderRingMat.color.setHex(0x73624f);
      this.borderRingMat.opacity = 0.45;
      this.braziers.forEach((b) => b.color.setHex(0xe89643));

      this.buildNeutralVillageTheme();
    } else if (theme === 'mountain') {
      this.scene.background = new THREE.Color(0x0d131b);
      (this.scene.fog as THREE.FogExp2).color.setHex(0x0d131b);
      this.hemiLight.color.setHex(0x9ab4cc);
      this.hemiLight.groundColor.setHex(0x1e252e);
      this.moonLight.color.setHex(0xdcebff);
      this.rimLight.color.setHex(0x6e94b8);
      this.borderRingMat.color.setHex(0x8faac2);
      this.borderRingMat.opacity = 0.65;
      this.braziers.forEach((b) => b.color.setHex(0x9ec8f0));

      this.buildMountainTheme();
      this.buildAmbientParticles('snow', 42);
    } else if (theme === 'omni') {
      this.scene.background = new THREE.Color(0x110a16);
      (this.scene.fog as THREE.FogExp2).color.setHex(0x110a16);
      this.hemiLight.color.setHex(0xa88bc9);
      this.hemiLight.groundColor.setHex(0x1c1220);
      this.moonLight.color.setHex(0xffe7b3);
      this.rimLight.color.setHex(0xd9663b);
      this.borderRingMat.color.setHex(0xffe07a);
      this.borderRingMat.opacity = 0.88;
      this.braziers.forEach((b) => b.color.setHex(0xffb84d));

      this.buildFireRingPerimeter(18);
      this.buildIceArenaPerimeter(14);
      this.buildStormCloudsSky(10);
      this.stormFlashTimer = 2.0;
    } else {
      this.scene.background = new THREE.Color(0x0c0b0f);
      (this.scene.fog as THREE.FogExp2).color.setHex(0x0c0b0f);
      this.hemiLight.color.setHex(0x6e7c99);
      this.hemiLight.groundColor.setHex(0x1b1518);
      this.moonLight.color.setHex(0xc2d0f0);
      this.rimLight.color.setHex(0x9a4c3b);
      this.borderRingMat.color.setHex(0x5c362c);
      this.borderRingMat.opacity = 0.52;
      this.braziers.forEach((b) => b.color.setHex(0xe87d3a));
    }

    // Monumental towering castle keeps, cathedral spires & citadel walls for King's Castle battles!
    if (isCastle) {
      this.buildMonumentalCastleBackdrop(theme);
    }

    // Unique 3D scenery & ambient effects for active Special Event encounters!
    if (specialEvent) {
      this.buildSpecialEventScenery(specialEvent);
    }

    // Refresh neutral background NPCs & wildlife (dogs, squirrels, villagers, chickens, cats, crows)
    this.ambientNpcs.rebuildForTheme(theme);
  }

  /**
   * Mountain Town Theme: Layered snow-capped granite peaks, highland mine bastions & alpine pines.
   */
  private buildMountainTheme(): void {
    const peakCount = 16;
    for (let i = 0; i < peakCount; i++) {
      const a = (i / peakCount) * Math.PI * 2 + 0.1;
      const r = this.arenaRadius + 10.5 + (i % 3) * 3.8;
      const peak = new THREE.Group();
      peak.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      peak.lookAt(0, 0, 0);

      const h = 8.5 + (i % 4) * 3.2;
      const w = 7.2 + (i % 3) * 2.2;
      addThemeBox(peak, w, h * 0.48, w * 0.85, 0, h * 0.24, 0, 0x3b424d);
      addThemeBox(peak, w * 0.72, h * 0.36, w * 0.65, 0.3, h * 0.62, 0.2, 0x4b5463);
      addThemeBox(peak, w * 0.42, h * 0.26, w * 0.42, 0.1, h * 0.88, 0.1, 0x626e7f);
      addThemeBox(peak, w * 0.36, h * 0.18, w * 0.36, 0.1, h * 1.02, 0.1, 0xdbe9f6);
      this.themeGroup.add(peak);
    }

    const propCount = 18;
    for (let i = 0; i < propCount; i++) {
      const a = (i / propCount) * Math.PI * 2 + 0.22;
      const r = this.arenaRadius + 3.2 + (i % 2) * 2.1;
      const prop = new THREE.Group();
      prop.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      prop.lookAt(0, 0, 0);

      if (i % 3 === 0) {
        addThemeBox(prop, 1.1, 3.6, 1.3, -1.6, 1.8, 0, 0x4c5460);
        addThemeBox(prop, 1.1, 3.6, 1.3, 1.6, 1.8, 0, 0x4c5460);
        addThemeBox(prop, 4.6, 1.0, 1.6, 0, 3.8, 0, 0x5c6675);
        addThemeBox(prop, 2.2, 2.8, 0.6, 0, 1.4, -0.35, 0x15181e);
        addThemeBox(prop, 0.35, 0.45, 0.35, 0, 3.0, 0.7, 0xffc66d, 0xffaa33, 1.8);
      } else if (i % 3 === 1) {
        addThemeBox(prop, 0.55, 2.1, 0.55, 0, 1.05, 0, PALETTE.woodDark);
        addThemeBox(prop, 2.4, 1.3, 2.4, 0, 2.4, 0, 0x264234);
        addThemeBox(prop, 1.7, 1.2, 1.7, 0, 3.5, 0, 0x2e4f3f);
        addThemeBox(prop, 1.0, 0.9, 1.0, 0, 4.4, 0, 0xd4e6f5);
      } else {
        addThemeBox(prop, 2.2, 1.5, 1.9, -0.4, 0.75, 0, 0x454e59);
        addThemeBox(prop, 1.5, 1.0, 1.4, 1.1, 0.5, 0.3, 0x535e6b);
        addThemeBox(prop, 0.55, 0.4, 0.45, -0.2, 1.45, 0.55, 0x8cc8f5, 0x62aee8, 1.1);
      }
      this.themeGroup.add(prop);
    }
  }

  /**
   * Builds unique 3D environmental scenery & ambient effects for active Special Events!
   */
  private buildSpecialEventScenery(event: SpecialEventId): void {
    if (event === 'dragon_intrusion') {
      const nestAngle = -Math.PI * 0.72;
      const nestDist = this.arenaRadius + 4.4;
      const nest = new THREE.Group();
      nest.position.set(Math.cos(nestAngle) * nestDist, 0, Math.sin(nestAngle) * nestDist);
      nest.lookAt(0, 0, 0);

      addThemeBox(nest, 7.6, 1.5, 7.0, 0, 0.75, 0, 0x2c1b18);
      addThemeBox(nest, 6.0, 0.9, 5.6, 0, 1.85, 0, 0x45261e);
      for (let s = 0; s < 6; s++) {
        const sa = (s / 6) * Math.PI * 2;
        addThemeBox(
          nest,
          1.2,
          3.4 + (s % 2) * 1.4,
          1.2,
          Math.cos(sa) * 3.1,
          2.2,
          Math.sin(sa) * 2.8,
          0x24171a
        );
      }
      const eggGroup = new THREE.Group();
      eggGroup.position.set(0, 3.2, 0);
      addThemeBox(eggGroup, 1.9, 2.2, 1.9, 0, 0, 0, 0x4d1d16, 0xff5a18, 0.55);
      addThemeBox(eggGroup, 2.2, 1.3, 2.2, 0, -0.15, 0, 0x632519, 0xff7b24, 0.65);
      addThemeBox(eggGroup, 1.3, 0.7, 1.3, 0, 1.3, 0, 0xffb830, 0xffaa22, 1.7);
      addThemeBox(eggGroup, 2.35, 0.25, 2.35, 0, 0.1, 0, 0xffd166, 0xffb830, 2.0);
      nest.add(eggGroup);
      this.floatingCrystals.push({ mesh: eggGroup, baseY: 3.3, phase: 0.4 });

      const eggLight = new THREE.PointLight(0xff8c32, 26, 36, 1.4);
      eggLight.position.set(0, 4.8, 0.5);
      nest.add(eggLight);
      this.fireLights.push(eggLight);
      this.themeGroup.add(nest);

      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.4;
        const r = this.arenaRadius + 2.2;
        const vent = new THREE.Group();
        vent.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
        addThemeBox(vent, 1.8, 0.65, 1.8, 0, 0.32, 0, 0x2b1916);
        addThemeBox(vent, 1.0, 0.3, 1.0, 0, 0.66, 0, 0xff7b29, 0xff5a18, 2.0);
        this.themeGroup.add(vent);
      }
      this.buildAmbientParticles('ember', 44);
    } else if (event === 'arcane_uprising') {
      const obeliskCount = 5;
      for (let i = 0; i < obeliskCount; i++) {
        const a = (i / obeliskCount) * Math.PI * 2 - Math.PI * 0.5;
        const r = this.arenaRadius + (i === 0 ? 4.0 : 3.2);
        const ob = new THREE.Group();
        ob.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
        ob.lookAt(0, 0, 0);

        const h = i === 0 ? 9.2 : 6.0;
        addThemeBox(ob, 2.4, 1.0, 2.4, 0, 0.5, 0, 0x1e1129);
        addThemeBox(ob, 1.5, h, 1.5, 0, h * 0.5 + 0.8, 0, 0x2a143b);
        addThemeBox(ob, 1.65, 0.35, 1.65, 0, h * 0.55, 0, 0xff2e68, 0xff2e68, 2.1);
        addThemeBox(ob, 1.65, 0.35, 1.65, 0, h * 0.82, 0, 0xdf58ff, 0xdf58ff, 2.0);

        const shard = new THREE.Group();
        shard.position.set(0, h + 1.8, 0);
        addThemeBox(shard, 0.9, 1.5, 0.9, 0, 0, 0, 0xff2e68, 0xff2e68, 2.4);
        addThemeBox(shard, 1.35, 0.25, 1.35, 0, 0, 0, 0xdf58ff, 0xdf58ff, 2.0);
        ob.add(shard);
        this.floatingCrystals.push({ mesh: shard, baseY: h + 1.8, phase: i * 1.1 });
        this.themeGroup.add(ob);
      }

      const corruptRing = new THREE.Mesh(
        new THREE.RingGeometry(this.arenaRadius - 1.4, this.arenaRadius - 0.5, 64),
        new THREE.MeshBasicMaterial({
          color: 0xff2e68,
          transparent: true,
          opacity: 0.42,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      corruptRing.rotation.x = -Math.PI / 2;
      corruptRing.position.y = 0.045;
      this.themeGroup.add(corruptRing);
      this.buildAmbientParticles('arcane', 40);
    } else if (event === 'forest_squirrels') {
      const treeCount = 10;
      for (let i = 0; i < treeCount; i++) {
        const a = (i / treeCount) * Math.PI * 2 + 0.15;
        const r = this.arenaRadius + 2.4;
        const tree = new THREE.Group();
        tree.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
        tree.lookAt(0, 0, 0);

        addThemeBox(tree, 1.7, 6.8, 1.7, 0, 3.4, 0, 0x3b2618);
        addThemeBox(tree, 0.8, 1.1, 0.4, 0, 4.2, 0.78, 0x120b07);
        addThemeBox(tree, 5.2, 2.4, 4.8, 0, 7.2, 0.8, 0x265229);
        addThemeBox(tree, 4.0, 1.8, 3.8, 0, 9.0, 0.6, 0x366e35);
        addThemeBox(tree, 0.14, 0.12, 0.12, -0.22, 4.25, 1.0, 0xffb824, 0xffb824, 2.5);
        addThemeBox(tree, 0.14, 0.12, 0.12, 0.22, 4.25, 1.0, 0xffb824, 0xffb824, 2.5);
        addThemeBox(tree, 0.14, 0.12, 0.12, -1.1, 6.8, 3.25, 0xffb824, 0xffb824, 2.5);
        addThemeBox(tree, 0.14, 0.12, 0.12, -0.78, 6.8, 3.25, 0xffb824, 0xffb824, 2.5);
        addThemeBox(tree, 0.65, 0.72, 0.65, 1.4, 0.36, 1.3, 0xb8863b);
        addThemeBox(tree, 0.76, 0.28, 0.76, 1.4, 0.74, 1.3, 0x5c3a1e);
        this.themeGroup.add(tree);
      }
      this.buildAmbientParticles('firefly', 46);
    } else if (event === 'rival_necromancer') {
      // Cursed Rival Necromancer Bone Rift: towering obsidian-bone portal & crimson soul braziers!
      const gateAngle = -Math.PI * 0.68;
      const gateDist = this.arenaRadius + 4.2;
      const gate = new THREE.Group();
      gate.position.set(Math.cos(gateAngle) * gateDist, 0, Math.sin(gateAngle) * gateDist);
      gate.lookAt(0, 0, 0);

      addThemeBox(gate, 8.2, 1.0, 4.2, 0, 0.5, 0, 0x1b121c);
      addThemeBox(gate, 1.5, 8.8, 1.6, -3.1, 4.9, 0, 0x261829);
      addThemeBox(gate, 1.5, 8.8, 1.6, 3.1, 4.9, 0, 0x261829);
      addThemeBox(gate, 8.4, 1.4, 2.0, 0, 9.6, 0, 0x361c2e);
      // Giant bone skull keystone & swirling crimson rift core
      addThemeBox(gate, 2.2, 2.0, 1.8, 0, 10.6, 0.4, PALETTE.bone);
      addThemeBox(gate, 0.45, 0.35, 0.3, -0.5, 10.7, 1.35, 0xff3864, 0xff3864, 2.5);
      addThemeBox(gate, 0.45, 0.35, 0.3, 0.5, 10.7, 1.35, 0xff3864, 0xff3864, 2.5);

      const riftCore = new THREE.Group();
      riftCore.position.set(0, 5.2, 0);
      addThemeBox(riftCore, 3.6, 6.4, 0.35, 0, 0, 0, 0x4d0e22, 0xff3864, 1.6);
      addThemeBox(riftCore, 1.8, 3.4, 0.5, 0, 0, 0, 0xc864ff, 0xc864ff, 2.2);
      gate.add(riftCore);
      this.floatingCrystals.push({ mesh: riftCore, baseY: 5.2, phase: 0.7 });

      const gateLight = new THREE.PointLight(0xff3864, 28, 36, 1.4);
      gateLight.position.set(0, 5.5, 1.8);
      gate.add(gateLight);
      this.fireLights.push(gateLight);
      this.themeGroup.add(gate);

      // Ring of 6 crimson bone-spire obelisks around the perimeter
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.3;
        const r = this.arenaRadius + 2.8;
        const spire = new THREE.Group();
        spire.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
        spire.lookAt(0, 0, 0);
        addThemeBox(spire, 1.5, 0.8, 1.5, 0, 0.4, 0, 0x1e1320);
        addThemeBox(spire, 0.9, 4.6, 0.9, 0, 2.9, 0, PALETTE.boneDark);
        addThemeBox(spire, 0.7, 0.9, 0.7, 0, 5.6, 0, 0xff3864, 0xff3864, 2.3);
        this.themeGroup.add(spire);
      }
      this.buildAmbientParticles('arcane', 44);
    }
  }

  /**
   * Magic Temple Theme: Glowing floor hexagram symbols & stone altars with hovering arcane crystals.
   */
  private buildMagicTempleTheme(): void {
    // Giant central arcane hexagram / Star-of-Hex etched into the temple floor!
    const hexGroup = new THREE.Group();
    hexGroup.position.y = 0.04;

    const createHexLine = (radius: number, rotOffset: number, color: number, opacity: number): void => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 6; i++) {
        const a = (i / 6) * Math.PI * 2 + rotOffset;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
      }
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color, transparent: true, opacity })
      );
      hexGroup.add(line);
    };

    const createTriangleLine = (radius: number, rotOffset: number, color: number): void => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 3; i++) {
        const a = (i / 3) * Math.PI * 2 + rotOffset;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
      }
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.55 })
      );
      hexGroup.add(line);
    };

    // Concentric hex symbols + overlapping Star-of-Hex triangles
    createHexLine(12, 0, 0xc77dff, 0.55);
    createHexLine(24, Math.PI / 6, 0x8a5cff, 0.45);
    createTriangleLine(11.6, 0, 0x7ce8ff);
    createTriangleLine(11.6, Math.PI, 0xc77dff);
    createTriangleLine(23.2, Math.PI / 6, 0xc77dff);
    createTriangleLine(23.2, Math.PI / 6 + Math.PI, 0x7ce8ff);

    // Subtle glowing rune rings
    for (const r of [6.5, 16.5]) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(r - 0.14, r, 6),
        new THREE.MeshBasicMaterial({
          color: 0xc77dff,
          transparent: true,
          opacity: 0.35,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      ring.rotation.x = -Math.PI / 2;
      hexGroup.add(ring);
    }
    this.themeGroup.add(hexGroup);

    // 10 Stone Magic Altars with floating pulsing arcane crystals around the perimeter!
    const altarCount = 10;
    for (let i = 0; i < altarCount; i++) {
      const a = (i / altarCount) * Math.PI * 2;
      const r = this.arenaRadius + 1.2;
      const altar = new THREE.Group();
      altar.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      altar.lookAt(0, 0, 0);

      // Stepped stone dais & altar slab
      addThemeBox(altar, 3.0, 0.35, 2.2, 0, 0.18, 0, 0x2e263b);
      addThemeBox(altar, 2.1, 0.95, 1.3, 0, 0.82, 0, 0x453a57);
      addThemeBox(altar, 2.4, 0.22, 1.55, 0, 1.38, 0, 0x5c4f73);
      // Flanking runic obelisks
      addThemeBox(altar, 0.42, 2.6, 0.42, -1.25, 1.45, -0.35, 0x3b314d);
      addThemeBox(altar, 0.42, 2.6, 0.42, 1.25, 1.45, -0.35, 0x3b314d);
      // Open glowing arcane spellbook resting on the altar slab + stacked tomes beside it
      addThemeBox(altar, 0.84, 0.08, 0.56, 0, 1.54, 0.14, 0x4c1d2e);
      addThemeBox(altar, 0.74, 0.09, 0.48, 0, 1.59, 0.14, 0xe8dcc2, 0xc77dff, 0.45);
      addThemeBox(altar, 0.34, 0.12, 0.24, -0.78, 1.55, 0.05, 0x263f6b);
      addThemeBox(altar, 0.3, 0.11, 0.22, -0.76, 1.66, 0.06, 0x6e2430);
      addThemeBox(altar, 0.32, 0.11, 0.24, 0.78, 1.55, -0.04, 0x244f38);

      // Floating glowing hex crystal or levitating open grimoire above altar!
      if (i % 2 === 0) {
        const crystal = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.45, 0),
          new THREE.MeshBasicMaterial({ color: 0xc77dff })
        );
        crystal.position.set(0, 2.55, 0);
        altar.add(crystal);
        this.floatingCrystals.push({ mesh: crystal, baseY: 2.55, phase: i * 0.9 });
      } else {
        const tome = new THREE.Group();
        addThemeBox(tome, 0.46, 0.06, 0.62, -0.22, 0, 0, 0x521d36);
        addThemeBox(tome, 0.46, 0.06, 0.62, 0.22, 0, 0, 0x521d36);
        addThemeBox(tome, 0.4, 0.07, 0.54, -0.2, 0.04, 0, 0xf0e4c8, 0x7ce8ff, 0.55);
        addThemeBox(tome, 0.4, 0.07, 0.54, 0.2, 0.04, 0, 0xf0e4c8, 0xc77dff, 0.55);
        tome.position.set(0, 2.5, 0.05);
        tome.rotation.x = 0.28;
        altar.add(tome);
        this.floatingCrystals.push({ mesh: tome, baseY: 2.5, phase: i * 0.9 });
      }

      if (i % 2 === 0) {
        const light = new THREE.PointLight(0xb86bff, 18, 20, 1.6);
        light.position.set(0, 2.8, 0.4);
        altar.add(light);
      }

      this.themeGroup.add(altar);
    }

    // 14 Towering Gothic Temple Bookshelves & Lecterns packed with colorful leather-bound books!
    const bookColors = [0x7c1f29, 0x2b3f73, 0x29593b, 0x8c6828, 0x562b6b, 0x6b3a22];
    const shelfCount = 14;
    for (let i = 0; i < shelfCount; i++) {
      const a = (i / shelfCount) * Math.PI * 2 + 0.16;
      const r = this.arenaRadius + 4.4 + (i % 2) * 1.4;
      const bookcase = new THREE.Group();
      bookcase.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      bookcase.lookAt(0, 0, 0);

      // Dark carved wood & obsidian frame
      addThemeBox(bookcase, 2.8, 4.4, 0.95, 0, 2.2, -0.2, 0x261d2e);
      addThemeBox(bookcase, 3.05, 0.28, 1.1, 0, 4.45, -0.1, 0x3b2f47);
      // 3 rows of vertical leather books facing the arena
      for (let row = 0; row < 3; row++) {
        const shelfY = 0.95 + row * 1.15;
        addThemeBox(bookcase, 2.6, 0.14, 0.92, 0, shelfY - 0.42, 0.02, 0x3b2c22);
        for (let b = 0; b < 7; b++) {
          const bx = -1.05 + b * 0.35;
          const bh = 0.56 + ((i + row + b) % 3) * 0.11;
          const bCol = bookColors[(i * 3 + row * 2 + b) % bookColors.length];
          addThemeBox(bookcase, 0.26, bh, 0.52, bx, shelfY - 0.34 + bh / 2, 0.12, bCol);
        }
      }
      // Glowing purple candle / scroll pedestal beside the bookshelf
      addThemeBox(bookcase, 0.45, 1.35, 0.45, 1.75, 0.68, 0.25, 0x3b314d);
      addThemeBox(bookcase, 0.52, 0.12, 0.38, 1.75, 1.4, 0.25, 0xeadcc0, 0xc77dff, 0.4);

      this.themeGroup.add(bookcase);
    }
  }

  /**
   * Forest Theme: Towering dark-fantasy pines & leafy oaks ringing the clearing, mossy boulders & fireflies.
   */
  private buildForestTheme(): void {
    const treeCount = 46;
    const leafColors = [0x213d24, 0x294c2c, 0x1a331d, 0x315932];

    for (let i = 0; i < treeCount; i++) {
      const a = (i / treeCount) * Math.PI * 2 + (i % 2) * 0.06;
      const r = this.arenaRadius + 1.4 + (i % 4) * 2.6;
      const tree = new THREE.Group();
      tree.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      tree.rotation.y = i * 1.1;

      const isPine = i % 2 === 0;
      const trunkH = 2.8 + (i % 3) * 0.9;
      addThemeBox(tree, 0.72, trunkH, 0.72, 0, trunkH / 2, 0, PALETTE.woodDark);

      const leafCol = leafColors[i % leafColors.length];
      if (isPine) {
        // Layered blocky voxel conifer canopy
        addThemeBox(tree, 3.2, 1.35, 3.2, 0, trunkH + 0.4, 0, leafCol);
        addThemeBox(tree, 2.3, 1.3, 2.3, 0, trunkH + 1.65, 0, leafCol);
        addThemeBox(tree, 1.3, 1.25, 1.3, 0, trunkH + 2.8, 0, leafCol);
      } else {
        // Wide dark oak crown
        addThemeBox(tree, 3.6, 1.9, 3.4, 0, trunkH + 0.9, 0, leafCol);
        addThemeBox(tree, 2.4, 1.2, 2.5, 0.4, trunkH + 2.1, -0.3, leafCol);
      }
      this.themeGroup.add(tree);
    }

    // Mossy woodland boulders along edge
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + 0.2;
      const r = this.arenaRadius + 0.9;
      const rock = new THREE.Group();
      rock.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      addThemeBox(rock, 1.5, 0.95, 1.3, 0, 0.45, 0, 0x3b403c);
      addThemeBox(rock, 1.35, 0.22, 1.15, 0, 0.96, 0, 0x2f5232);
      this.themeGroup.add(rock);
    }
  }

  /**
   * Neutral Non-Magical Village Theme: Rustic timber fences, market stalls, wooden carts & hay bales.
   */
  private buildNeutralVillageTheme(): void {
    const count = 20;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = this.arenaRadius + 1.3;
      const prop = new THREE.Group();
      prop.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      prop.lookAt(0, 0, 0);

      if (i % 3 === 0) {
        // Wooden village market stall with cloth awning
        addThemeBox(prop, 2.6, 0.9, 1.1, 0, 0.45, 0, PALETTE.woodMuted);
        addThemeBox(prop, 0.16, 2.2, 0.16, -1.15, 1.1, 0.4, PALETTE.woodDark);
        addThemeBox(prop, 0.16, 2.2, 0.16, 1.15, 1.1, 0.4, PALETTE.woodDark);
        addThemeBox(prop, 2.8, 0.25, 1.5, 0, 2.25, 0.1, i % 2 === 0 ? 0x7a382c : 0x5c5346);
      } else if (i % 3 === 1) {
        // Stacked hay bales & wooden barrels
        addThemeBox(prop, 1.3, 0.85, 0.95, -0.5, 0.42, 0, 0x8f743e);
        addThemeBox(prop, 1.2, 0.8, 0.9, 0.65, 0.4, 0.15, 0x806635);
        addThemeBox(prop, 1.1, 0.78, 0.85, 0, 1.18, 0.05, 0x997d44);
      } else {
        // Rustic split-rail timber fence
        addThemeBox(prop, 0.22, 1.15, 0.22, -1.4, 0.58, 0, PALETTE.woodDark);
        addThemeBox(prop, 0.22, 1.15, 0.22, 1.4, 0.58, 0, PALETTE.woodDark);
        addThemeBox(prop, 3.2, 0.16, 0.14, 0, 0.88, 0, PALETTE.woodMuted);
        addThemeBox(prop, 3.2, 0.16, 0.14, 0, 0.46, 0, PALETTE.woodMuted);
      }
      this.themeGroup.add(prop);
    }
  }

  /**
   * Colossal Monumental Castle Keeps, Cathedral Spires & High Curtain Walls for King's Castle sieges!
   */
  private buildMonumentalCastleBackdrop(theme: ArenaTheme): void {
    const stoneMain =
      theme === 'ice' ? 0x4b6a82 : theme === 'fire' ? 0x3d2a28 : theme === 'omni' ? 0x2a2336 : 0x3b3842;
    const stoneTrim =
      theme === 'ice' ? 0x78b6d9 : theme === 'fire' ? 0x733022 : theme === 'omni' ? 0xc99c3c : 0x575261;
    const bannerCol =
      theme === 'ice' ? 0x4ca8db : theme === 'lightning' ? 0x6f4bc4 : theme === 'omni' ? 0xd4a644 : 0x8c1820;
    const windowGlow =
      theme === 'ice' ? 0x7ce8ff : theme === 'lightning' ? 0xc094ff : theme === 'omni' ? 0xffe484 : 0xff8c38;

    const keepCount = 12;
    for (let i = 0; i < keepCount; i++) {
      const a = (i / keepCount) * Math.PI * 2 + 0.12;
      const r = this.arenaRadius + 13.5 + (i % 2) * 3.5;
      const citadel = new THREE.Group();
      citadel.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      citadel.lookAt(0, 0, 0);

      if (i % 3 === 0) {
        // Colossal Grand Castle Keep & Twin Flanking Spires (~14-16 units tall!)
        addThemeBox(citadel, 9.5, 8.2, 6.2, 0, 4.1, 0, stoneMain);
        addThemeBox(citadel, 10.2, 0.9, 6.8, 0, 8.5, 0, stoneTrim);
        // Central grand cathedral spire
        addThemeBox(citadel, 4.4, 6.5, 4.4, 0, 11.8, -0.4, stoneMain);
        addThemeBox(citadel, 3.2, 2.2, 3.2, 0, 15.8, -0.4, stoneTrim);
        addThemeBox(citadel, 1.5, 2.4, 1.5, 0, 17.8, -0.4, bannerCol);
        // Twin flanking turrets
        for (const sx of [-4.4, 4.4]) {
          addThemeBox(citadel, 2.8, 11.2, 2.8, sx, 5.6, 1.4, stoneMain);
          addThemeBox(citadel, 3.3, 0.7, 3.3, sx, 11.4, 1.4, stoneTrim);
        }
        // Grand glowing cathedral lancet windows & royal banners
        for (const wx of [-2.0, 0, 2.0]) {
          addThemeBox(citadel, 0.85, 2.6, 0.16, wx, 5.2, 3.15, windowGlow, windowGlow, 1.6);
        }
        addThemeBox(citadel, 1.6, 4.2, 0.15, -3.6, 4.8, 3.2, bannerCol);
        addThemeBox(citadel, 1.6, 4.2, 0.15, 3.6, 4.8, 3.2, bannerCol);
      } else {
        // Massive Fortified Curtain Wall & Gatehouse Bastion
        addThemeBox(citadel, 11.0, 6.4, 3.4, 0, 3.2, 0, stoneMain);
        addThemeBox(citadel, 11.4, 0.75, 3.9, 0, 6.7, 0, stoneTrim);
        // Tall crenelations along wall top
        for (let mx = -4.8; mx <= 4.8; mx += 1.9) {
          addThemeBox(citadel, 0.95, 1.15, 0.9, mx, 7.6, 1.4, stoneTrim);
        }
        // Towering central gatehouse turret
        addThemeBox(citadel, 4.2, 10.4, 4.2, 0, 5.2, 0.3, stoneMain);
        addThemeBox(citadel, 4.7, 0.8, 4.7, 0, 10.6, 0.3, stoneTrim);
        addThemeBox(citadel, 1.2, 3.2, 0.14, 0, 6.6, 2.45, bannerCol);
        addThemeBox(citadel, 0.9, 1.8, 0.14, 0, 9.0, 2.45, windowGlow, windowGlow, 1.4);
      }

      this.themeGroup.add(citadel);
    }
  }

  private buildFireRingPerimeter(pillarCount: number): void {
    const lavaBand = new THREE.Mesh(
      new THREE.RingGeometry(this.arenaRadius - 0.15, this.arenaRadius + 1.25, 84),
      new THREE.MeshBasicMaterial({
        color: 0xd93d14,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    lavaBand.rotation.x = -Math.PI / 2;
    lavaBand.position.y = 0.04;
    this.themeGroup.add(lavaBand);

    const outerGeo = new THREE.BoxGeometry(0.95, 2.3, 0.95);
    const coreGeo = new THREE.BoxGeometry(0.48, 1.5, 0.48);
    const outerColors = [0xff4514, 0xff6f1f, 0xe83b12];

    for (let i = 0; i < pillarCount; i++) {
      const a = (i / pillarCount) * Math.PI * 2;
      const r = this.arenaRadius + 0.55;
      const group = new THREE.Group();
      group.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);

      const outer = new THREE.Mesh(
        outerGeo,
        new THREE.MeshBasicMaterial({
          color: outerColors[i % outerColors.length],
          transparent: true,
          opacity: 0.78,
        })
      );
      outer.position.y = 1.15;
      group.add(outer);

      const core = new THREE.Mesh(
        coreGeo,
        new THREE.MeshBasicMaterial({
          color: 0xffe478,
          transparent: true,
          opacity: 0.9,
        })
      );
      core.position.y = 0.8;
      group.add(core);

      this.themeGroup.add(group);
      this.firePillars.push({
        group,
        phase: i * 0.85,
        baseScaleY: 0.85 + (i % 3) * 0.25,
      });

      if (i % Math.max(1, Math.floor(pillarCount / 6)) === 0) {
        const light = new THREE.PointLight(0xff6b24, 24, 24, 1.6);
        light.position.set(Math.cos(a) * (r - 1.2), 2.8, Math.sin(a) * (r - 1.2));
        this.themeGroup.add(light);
        this.fireLights.push(light);
      }
    }
  }

  private buildIceArenaPerimeter(shardCount: number): void {
    const frostBand = new THREE.Mesh(
      new THREE.RingGeometry(this.arenaRadius - 0.5, this.arenaRadius + 1.4, 84),
      new THREE.MeshBasicMaterial({
        color: 0x7beeff,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    frostBand.rotation.x = -Math.PI / 2;
    frostBand.position.y = 0.04;
    this.themeGroup.add(frostBand);

    const crystalGeo = new THREE.ConeGeometry(0.95, 3.8, 5);
    const subGeo = new THREE.ConeGeometry(0.55, 2.3, 5);
    const iceMat = new THREE.MeshStandardMaterial({
      color: 0x78d8f5,
      emissive: 0x1e5c7a,
      emissiveIntensity: 0.65,
      roughness: 0.2,
      metalness: 0.25,
      flatShading: true,
      transparent: true,
      opacity: 0.84,
    });

    for (let i = 0; i < shardCount; i++) {
      const a = (i / shardCount) * Math.PI * 2 + 0.14;
      const r = this.arenaRadius + 1.0 + (i % 3) * 0.65;
      const cluster = new THREE.Group();
      cluster.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      cluster.rotation.y = a;

      const main = new THREE.Mesh(crystalGeo, iceMat);
      main.position.y = 1.75;
      main.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.14;
      main.castShadow = true;
      cluster.add(main);

      const sub = new THREE.Mesh(subGeo, iceMat);
      sub.position.set(0.65, 1.05, 0.35);
      sub.rotation.z = -0.32;
      cluster.add(sub);

      this.themeGroup.add(cluster);
    }

    const patchMat = new THREE.MeshBasicMaterial({
      color: 0xa8ecff,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const r = 6 + (i % 4) * 6.2;
      const patch = new THREE.Mesh(new THREE.CircleGeometry(2.2 + (i % 3) * 1.1, 7), patchMat);
      patch.rotation.x = -Math.PI / 2;
      patch.position.set(Math.cos(a) * r, 0.025, Math.sin(a) * r);
      this.themeGroup.add(patch);
    }
  }

  private buildStormCloudsSky(cloudCount: number): void {
    const cloudDarkMat = new THREE.MeshStandardMaterial({
      color: 0x1e2036,
      emissive: 0x151833,
      emissiveIntensity: 0.5,
      roughness: 0.95,
      flatShading: true,
      transparent: true,
      opacity: 0.88,
    });
    const cloudMidMat = new THREE.MeshStandardMaterial({
      color: 0x2c304f,
      emissive: 0x24335e,
      emissiveIntensity: 0.45,
      roughness: 0.92,
      flatShading: true,
      transparent: true,
      opacity: 0.84,
    });

    for (let i = 0; i < cloudCount; i++) {
      const angle = (i / cloudCount) * Math.PI * 2;
      // Half of the storm clouds drift directly overhead across the playable arena so they can cast forecasted lightning bolts underneath them!
      const isOverhead = i % 2 === 0;
      const radius = isOverhead
        ? 4.2 + ((i / 2) % 4) * 3.8
        : this.arenaRadius - 1.5 + (i % 3) * 5.2;
      const baseY = isOverhead ? 11.4 + (i % 3) * 1.4 : 13.0 + (i % 3) * 2.2;

      const cloud = new THREE.Group();
      const blocks: Array<[number, number, number, number, number, number, boolean]> = [
        [6.4, 1.8, 4.4, 0, 0, 0, true],
        [4.8, 1.7, 3.8, -2.5, 0.65, 0.7, false],
        [4.6, 1.6, 3.6, 2.7, 0.55, -0.6, false],
        [3.6, 1.4, 3.0, 0.3, 1.35, 0.2, false],
      ];
      for (const [w, h, d, x, y, z, isDark] of blocks) {
        const m = new THREE.Mesh(sharedBoxGeo, isDark ? cloudDarkMat : cloudMidMat);
        m.scale.set(w, h, d);
        m.position.set(x, y, z);
        cloud.add(m);
      }

      let flashLight: THREE.PointLight | undefined;
      if (isOverhead || i % 3 === 0) {
        flashLight = new THREE.PointLight(0x8af0ff, 2, 34, 1.5);
        flashLight.position.set(0, -1.5, 0);
        cloud.add(flashLight);
      }

      cloud.position.set(Math.cos(angle) * radius, baseY, Math.sin(angle) * radius);
      this.themeGroup.add(cloud);
      this.stormClouds.push({
        group: cloud,
        angle,
        radius,
        baseY,
        speed: isOverhead ? 0.055 + (i % 3) * 0.014 : 0.04 + (i % 3) * 0.015,
        flashLight,
      });
    }
  }

  /**
   * Returns current world coordinates of overhead storm clouds drifting inside the playable arena
   * so Lightning town environmental hazards can forecast and cast bolts directly underneath them.
   */
  public getOverheadStormCloudPositions(): Array<{ x: number; y: number; z: number; index: number }> {
    const res: Array<{ x: number; y: number; z: number; index: number }> = [];
    const maxR = this.arenaRadius - 2.0;
    for (let i = 0; i < this.stormClouds.length; i++) {
      const p = this.stormClouds[i].group.position;
      if (Math.hypot(p.x, p.z) <= maxR) {
        res.push({ x: p.x, y: p.y - 0.7, z: p.z, index: i });
      }
    }
    return res;
  }

  /** Flashes a specific overhead storm cloud's internal light when forecasting or discharging a bolt. */
  public pulseStormCloud(index: number, intensity = 75): void {
    const sc = this.stormClouds[index];
    if (sc?.flashLight) {
      sc.flashLight.intensity = Math.max(sc.flashLight.intensity, intensity);
    }
  }

  private buildAmbientParticles(
    kind: 'snow' | 'ember' | 'firefly' | 'arcane',
    count: number
  ): void {
    const color =
      kind === 'snow'
        ? 0xdcf6ff
        : kind === 'ember'
          ? 0xff9436
          : kind === 'firefly'
            ? 0xa8ff8a
            : 0xc77dff;
    const geo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.82,
    });

    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(geo, mat);
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * (this.arenaRadius + 3);
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const y = Math.random() * 14;
      mesh.position.set(x, y, z);
      this.themeGroup.add(mesh);

      const vy =
        kind === 'snow'
          ? -(1.4 + Math.random() * 1.4)
          : kind === 'firefly'
            ? 0.4 + Math.random() * 0.7
            : 1.5 + Math.random() * 2.0;

      this.ambientFlakes.push({
        mesh,
        x,
        y,
        z,
        vy,
        driftPhase: Math.random() * Math.PI * 2,
      });
    }
  }

  private triggerAmbientStormBolt(): void {
    if (this.stormClouds.length === 0) return;
    const cloud = this.stormClouds[Math.floor(Math.random() * this.stormClouds.length)];
    if (cloud.flashLight) {
      cloud.flashLight.intensity = 65;
    }

    if (this.ambientBoltLine) {
      this.scene.remove(this.ambientBoltLine);
      this.ambientBoltLine.geometry.dispose();
    }

    const startX = cloud.group.position.x;
    const startY = cloud.group.position.y - 0.5;
    const startZ = cloud.group.position.z;
    const pts: THREE.Vector3[] = [];
    const steps = 8;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const jitter = i === 0 || i === steps ? 0 : 1.1;
      pts.push(
        new THREE.Vector3(
          startX + (Math.random() - 0.5) * jitter,
          startY * (1 - t),
          startZ + (Math.random() - 0.5) * jitter
        )
      );
    }

    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({ color: 0xa8f4ff, transparent: true, opacity: 1 });
    this.ambientBoltLine = new THREE.Line(geo, mat);
    this.scene.add(this.ambientBoltLine);
    this.ambientBoltLife = 0.24;
  }

  public addShake(amount: number): void {
    this.shakeIntensity = Math.min(0.85, Math.max(this.shakeIntensity, amount));
  }

  public setReticle(x: number, z: number, color: number, aoeRadius?: number): void {
    this.reticleGroup.position.set(x, 0, z);
    (this.reticleRing.material as THREE.MeshBasicMaterial).color.setHex(color);
    if (aoeRadius && aoeRadius > 0) {
      this.reticleAoeRing.visible = true;
      this.reticleAoeRing.scale.set(aoeRadius, aoeRadius, 1);
      (this.reticleAoeRing.material as THREE.MeshBasicMaterial).color.setHex(color);
    } else {
      this.reticleAoeRing.visible = false;
    }
  }

  public setTargetZoom(frustumSize: number): void {
    this.targetFrustumSize = frustumSize;
  }

  public getPlayerZoom(): number {
    return this.playerZoomFrustum;
  }

  public setPlayerZoom(frustumSize: number): number {
    this.playerZoomFrustum = clampCameraZoomFrustum(frustumSize);
    this.targetFrustumSize = this.playerZoomFrustum;
    return this.playerZoomFrustum;
  }

  public adjustPlayerZoomByWheel(wheelDeltaY: number): number {
    this.playerZoomFrustum = computeWheelZoomFrustum(this.playerZoomFrustum, wheelDeltaY);
    this.targetFrustumSize = this.playerZoomFrustum;
    return this.playerZoomFrustum;
  }

  public resetPlayerZoom(): number {
    this.playerZoomFrustum = CAMERA_ZOOM_CONFIG.defaultFrustum;
    this.targetFrustumSize = this.playerZoomFrustum;
    return this.playerZoomFrustum;
  }

  public restorePlayerZoom(): void {
    this.targetFrustumSize = this.playerZoomFrustum;
  }

  public setSpotlight(visible: boolean, x = 0, z = 0, color = 0xffd166): void {
    this.spotlightGroup.visible = visible;
    if (!visible) return;
    this.spotlightGroup.position.set(x, 0, z);
    (this.spotlightBeam.material as THREE.MeshBasicMaterial).color.setHex(color);
    (this.spotlightRing.material as THREE.MeshBasicMaterial).color.setHex(color);
    this.spotlightLight.color.setHex(color);
  }

  public updateCamera(targetX: number, targetZ: number, dt: number, targetY = 0): void {
    this.elapsed += dt;

    const lerpFactor = 1 - Math.exp(-7.5 * dt);
    this.camTarget.x += (targetX - this.camTarget.x) * lerpFactor;
    this.camTarget.y += (targetY - this.camTarget.y) * lerpFactor;
    this.camTarget.z += (targetZ - this.camTarget.z) * lerpFactor;

    if (Math.abs(this.frustumSize - this.targetFrustumSize) > 0.02) {
      this.frustumSize += (this.targetFrustumSize - this.frustumSize) * (1 - Math.exp(-9.5 * dt));
      this.applyCameraProjection();
    }

    if (this.spotlightGroup.visible) {
      this.spotlightRing.rotation.z = this.elapsed * 2.2;
      this.spotlightBeam.rotation.y = this.elapsed * 1.1;
    }

    let sx = 0;
    let sy = 0;
    if (this.shakeIntensity > 0.005) {
      sx = (Math.random() - 0.5) * this.shakeIntensity;
      sy = (Math.random() - 0.5) * this.shakeIntensity;
      this.shakeIntensity *= Math.exp(-10 * dt);
    } else {
      this.shakeIntensity = 0;
    }

    this.camera.position.set(
      this.camTarget.x + this.camOffset.x + sx,
      this.camTarget.y + this.camOffset.y + sy,
      this.camTarget.z + this.camOffset.z
    );
    this.camera.lookAt(this.camTarget.x, this.camTarget.y, this.camTarget.z);

    for (let i = 0; i < this.braziers.length; i++) {
      this.braziers[i].intensity = 15 + Math.sin(this.elapsed * 7.3 + i * 2.1) * 2.8;
    }

    for (let i = 0; i < this.windmillRotors.length; i++) {
      this.windmillRotors[i].rotation.z -= dt * (0.68 + (i % 2) * 0.14);
    }
    this.ambientNpcs.update(dt);

    if (this.firePillars.length > 0) {
      for (let i = 0; i < this.firePillars.length; i++) {
        const fp = this.firePillars[i];
        const syFlame = fp.baseScaleY + Math.sin(this.elapsed * 8.2 + fp.phase) * 0.28;
        fp.group.scale.set(1, syFlame, 1);
        fp.group.rotation.y = this.elapsed * 0.9 + fp.phase;
      }
      for (let i = 0; i < this.fireLights.length; i++) {
        this.fireLights[i].intensity = 22 + Math.sin(this.elapsed * 9.1 + i * 1.7) * 6;
      }
    }

    if (this.floatingCrystals.length > 0) {
      for (let i = 0; i < this.floatingCrystals.length; i++) {
        const fc = this.floatingCrystals[i];
        fc.mesh.position.y = fc.baseY + Math.sin(this.elapsed * 2.4 + fc.phase) * 0.28;
        fc.mesh.rotation.y = this.elapsed * 1.6 + fc.phase;
      }
    }

    if (this.stormClouds.length > 0) {
      for (let i = 0; i < this.stormClouds.length; i++) {
        const sc = this.stormClouds[i];
        sc.angle += sc.speed * dt;
        sc.group.position.set(
          Math.cos(sc.angle) * sc.radius,
          sc.baseY + Math.sin(this.elapsed * 0.9 + i) * 0.45,
          Math.sin(sc.angle) * sc.radius
        );
        if (sc.flashLight && sc.flashLight.intensity > 2) {
          sc.flashLight.intensity = Math.max(2, sc.flashLight.intensity - dt * 160);
        }
      }

      this.stormFlashTimer -= dt;
      if (this.stormFlashTimer <= 0) {
        this.stormFlashTimer = 2.0 + Math.random() * 2.4;
        this.triggerAmbientStormBolt();
      }
    }

    if (this.ambientBoltLine) {
      this.ambientBoltLife -= dt;
      (this.ambientBoltLine.material as THREE.LineBasicMaterial).opacity = Math.max(
        0,
        this.ambientBoltLife / 0.24
      );
      if (this.ambientBoltLife <= 0) {
        this.scene.remove(this.ambientBoltLine);
        this.ambientBoltLine.geometry.dispose();
        this.ambientBoltLine = null;
      }
    }

    if (this.ambientFlakes.length > 0) {
      for (let i = 0; i < this.ambientFlakes.length; i++) {
        const f = this.ambientFlakes[i];
        f.y += f.vy * dt;
        const sway = Math.sin(this.elapsed * 1.8 + f.driftPhase) * 0.8 * dt;
        f.x += sway;
        if (f.vy < 0 && f.y < 0.1) {
          f.y = 14 + Math.random() * 3;
        } else if (f.vy > 0 && f.y > 12) {
          f.y = 0.2;
        }
        f.mesh.position.set(f.x, f.y, f.z);
      }
    }

    this.reticleRing.rotation.z = this.elapsed * 1.4;
  }

  private getViewportDims(): { width: number; height: number } {
    const vv = window.visualViewport;
    const width = Math.max(1, Math.round(vv?.width ?? window.innerWidth));
    const height = Math.max(1, Math.round(vv?.height ?? window.innerHeight));
    return { width, height };
  }

  private applyCameraProjection(): void {
    const { width, height } = this.getViewportDims();
    const aspect = width / height;
    const effectiveFrustum = computeResponsiveFrustum(width, height, this.frustumSize);
    this.camera.left = (-effectiveFrustum * aspect) / 2;
    this.camera.right = (effectiveFrustum * aspect) / 2;
    this.camera.top = effectiveFrustum / 2;
    this.camera.bottom = -effectiveFrustum / 2;
    this.camera.updateProjectionMatrix();
  }

  public worldToScreen(x: number, y: number, z: number): { sx: number; sy: number } {
    const v = new THREE.Vector3(x, y, z);
    v.project(this.camera);
    const rect = this.renderer.domElement.getBoundingClientRect();
    const w = rect.width || window.innerWidth;
    const h = rect.height || window.innerHeight;
    return {
      sx: rect.left + (v.x * 0.5 + 0.5) * w,
      sy: rect.top + (-v.y * 0.5 + 0.5) * h,
    };
  }

  public screenToGround(clientX: number, clientY: number): { x: number; z: number } {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const w = rect.width || window.innerWidth;
    const h = rect.height || window.innerHeight;
    const ndcX = ((clientX - rect.left) / w) * 2 - 1;
    const ndcY = -((clientY - rect.top) / h) * 2 + 1;
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hit = new THREE.Vector3();
    raycaster.ray.intersectPlane(groundPlane, hit);
    return { x: hit.x, z: hit.z };
  }

  public render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  public handleResize = (): void => {
    const { width, height } = this.getViewportDims();
    this.applyCameraProjection();
    this.renderer.setSize(width, height);
  };
}
