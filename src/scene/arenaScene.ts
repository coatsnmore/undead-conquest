import * as THREE from 'three';
import { buildEnvironmentProps, PALETTE } from '../art/voxelBuilder';
import {
  CAMERA_ZOOM_CONFIG,
  clampCameraZoomFrustum,
  computeResponsiveFrustum,
  computeWheelZoomFrustum,
} from '../core/mobileControls';
import { AmbientNpcSystem } from './ambientNpcs';
import {
  BIOME_GROUND_TEXTURE_SPECS,
  CASTLE_RUINS_SET_SPEC,
  FOREST_ANCIENT_TREE_SPEC,
  getHarmfulTerrainChannelSpec,
  ICE_LIGHT_SNOW_SPEC,
  isAngleInAncientTreeDoorway,
  sampleTerrainChannelWaypoints,
} from './biomeSetSpec';
import {
  computeFullGraveyardPerimeterLayout,
  computeStartingGraveyardLayout,
  STARTING_GRAVEYARD_SPEC,
} from './startingGraveyardSpec';
import {
  attachWebGLContextRecovery,
  disposeObject3DResources,
  markSceneResourcesForContextRestore,
  markSharedThreeResource,
} from './webglLifecycle';
import {
  computeThirdPersonCameraPose,
  createDefaultThirdPersonState,
  THIRD_PERSON_CAM_CONFIG,
  type ThirdPersonCameraState,
} from '../sim/cameraRig';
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

const sharedBoxGeo = markSharedThreeResource(new THREE.BoxGeometry(1, 1, 1));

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
  public readonly perspectiveCamera: THREE.PerspectiveCamera;
  public cameraMode: 'iso' | 'third_person' = 'iso';
  public thirdPersonState: ThirdPersonCameraState = createDefaultThirdPersonState();
  public thirdPersonSpringArmCheck: ((x: number, z: number) => boolean) | null = null;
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
  private graveyardEyes: Array<{ group: THREE.Group; phase: number }> = [];
  private channelFlowMeshes: Array<{ mesh: THREE.Mesh; baseOpacity: number; phase: number; isMagma: boolean }> = [];
  private ancientTreeFadeMats: THREE.MeshStandardMaterial[] = [];
  private ancientTreeOpacity = 1.0;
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
  private contextLost = false;
  private readonly detachContextRecovery: () => void;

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

    this.perspectiveCamera = new THREE.PerspectiveCamera(
      THIRD_PERSON_CAM_CONFIG.fovDeg,
      aspect,
      0.4,
      260
    );
    this.perspectiveCamera.position.set(16, 18, 16);
    this.perspectiveCamera.lookAt(0, 1.1, 0);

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
      cave: this.createThemeTileTexture('cave'),
      plains: this.createThemeTileTexture('plains'),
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
    this.detachContextRecovery = attachWebGLContextRecovery(canvas, {
      onLost: () => {
        this.contextLost = true;
        console.warn('[ArenaScene] WebGL context lost — waiting for automatic restore.');
      },
      onRestored: () => {
        this.contextLost = false;
        markSceneResourcesForContextRestore(this.scene, Object.values(this.themeTextures));
        this.handleResize();
        this.renderer.render(this.scene, this.camera);
        console.info('[ArenaScene] WebGL context restored cleanly.');
      },
    });
    this.handleResize();
  }

  private createThemeTileTexture(theme: ArenaTheme): THREE.CanvasTexture {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;

    // Deterministic LCG for rich organic surface speckles, cracks, leaves, pebbles & seams
    let seed = 1337 + theme.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7);
    const rand = (): number => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const drawCrack = (x0: number, y0: number, segs: number, stepLen: number, stroke: string, width: number, alpha: number): void => {
      ctx.save();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      let cx = x0;
      let cy = y0;
      ctx.moveTo(cx, cy);
      let ang = rand() * Math.PI * 2;
      for (let s = 0; s < segs; s++) {
        ang += (rand() - 0.5) * 1.1;
        cx += Math.cos(ang) * stepLen;
        cy += Math.sin(ang) * stepLen;
        ctx.lineTo(cx, cy);
      }
      ctx.stroke();
      ctx.restore();
    };

    const scatterSpecks = (count: number, minR: number, maxR: number, colors: string[], alpha: number): void => {
      ctx.save();
      ctx.globalAlpha = alpha;
      for (let i = 0; i < count; i++) {
        ctx.fillStyle = colors[i % colors.length];
        const rx = rand() * size;
        const ry = rand() * size;
        const rw = minR + rand() * (maxR - minR);
        const rh = minR + rand() * (maxR - minR);
        ctx.fillRect(rx, ry, rw, rh);
      }
      ctx.restore();
    };

    if (theme === 'ice') {
      // Glacial frozen stone slabs + fracture webs + wind-blown snowdrifts + specular frost glints
      ctx.fillStyle = '#172b3c';
      ctx.fillRect(0, 0, size, size);
      const slabCols = ['#25455e', '#203d54', '#2a4d68', '#22425a'];
      for (let gx = 0; gx < 4; gx++) {
        for (let gy = 0; gy < 4; gy++) {
          const x = gx * 64 + 2;
          const y = gy * 64 + 2;
          ctx.fillStyle = slabCols[(gx + gy * 3) % slabCols.length];
          ctx.fillRect(x, y, 60, 60);
          ctx.strokeStyle = '#73d4fa';
          ctx.globalAlpha = 0.24;
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, 60, 60);
          ctx.fillStyle = '#d4f6ff';
          ctx.globalAlpha = 0.14;
          ctx.fillRect(x + 4, y + 4, 28, 5);
          ctx.fillRect(x + 26, y + 42, 22, 4);
          ctx.globalAlpha = 1;
        }
      }
      // Snowdrift patches
      for (let i = 0; i < 16; i++) {
        ctx.fillStyle = 'rgba(218, 244, 255, 0.14)';
        ctx.beginPath();
        ctx.ellipse(rand() * size, rand() * size, 12 + rand() * 20, 5 + rand() * 9, rand() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
      // Jagged ice stress cracks
      for (let i = 0; i < 14; i++) {
        drawCrack(rand() * size, rand() * size, 5, 13, '#b8f3ff', 1.4, 0.42);
      }
      scatterSpecks(120, 1.5, 4, ['#e6fbff', '#8be4ff', '#112230'], 0.35);
    } else if (theme === 'fire') {
      // Scorched volcanic basalt flagstones + glowing magma cracks + ash drifts + ember flecks
      ctx.fillStyle = '#240c07';
      ctx.fillRect(0, 0, size, size);
      const basaltCols = ['#241717', '#1e1414', '#291a18', '#1b1212'];
      for (let gx = 0; gx < 4; gx++) {
        for (let gy = 0; gy < 4; gy++) {
          const x = gx * 64 + 2;
          const y = gy * 64 + 2;
          ctx.fillStyle = basaltCols[(gx * 2 + gy) % basaltCols.length];
          ctx.fillRect(x, y, 60, 60);
          ctx.strokeStyle = '#a83412';
          ctx.globalAlpha = 0.46;
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, 60, 60);
          ctx.globalAlpha = 1;
        }
      }
      // Glowing branching lava fissures & molten lava puddles
      for (let i = 0; i < 16; i++) {
        const sx = rand() * size;
        const sy = rand() * size;
        drawCrack(sx, sy, 5, 14, '#ff4d14', 3.8, 0.42);
        drawCrack(sx, sy, 5, 14, '#ffb830', 1.5, 0.68);
      }
      for (let i = 0; i < 7; i++) {
        const lx = rand() * size;
        const ly = rand() * size;
        const rx = 8 + rand() * 14;
        const ry = 6 + rand() * 10;
        ctx.fillStyle = 'rgba(255, 78, 20, 0.42)';
        ctx.beginPath();
        ctx.ellipse(lx, ly, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 210, 72, 0.52)';
        ctx.beginPath();
        ctx.ellipse(lx, ly, rx * 0.5, ry * 0.5, rand() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
      // Charred ash smears & hot embers
      scatterSpecks(180, 2, 6, ['#120b0b', '#3a241f', '#ff6b24', '#ffcf5c'], 0.42);
    } else if (theme === 'lightning') {
      // Storm-slick slate tiles + reflective rainwater puddles + scorched lightning veins
      ctx.fillStyle = '#10121e';
      ctx.fillRect(0, 0, size, size);
      const slateCols = ['#1c1f30', '#181a29', '#212438', '#171928'];
      for (let gx = 0; gx < 4; gx++) {
        for (let gy = 0; gy < 4; gy++) {
          const x = gx * 64 + 2;
          const y = gy * 64 + 2;
          ctx.fillStyle = slateCols[(gx + gy) % slateCols.length];
          ctx.fillRect(x, y, 60, 60);
          ctx.strokeStyle = '#3d4f7d';
          ctx.globalAlpha = 0.36;
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, 60, 60);
          ctx.globalAlpha = 1;
        }
      }
      // Shimmering rain puddles reflecting storm light
      for (let i = 0; i < 11; i++) {
        const px = rand() * size;
        const py = rand() * size;
        ctx.fillStyle = 'rgba(110, 210, 255, 0.14)';
        ctx.beginPath();
        ctx.ellipse(px, py, 12 + rand() * 18, 7 + rand() * 11, rand() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(165, 240, 255, 0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      for (let i = 0; i < 9; i++) {
        drawCrack(rand() * size, rand() * size, 5, 12, '#8af0ff', 1.2, 0.32);
      }
      scatterSpecks(110, 1.5, 4, ['#0c0d16', '#334066', '#9cf0ff'], 0.32);
    } else if (theme === 'temple') {
      // Carved amethyst-obsidian mosaic pavers + gold/violet inlaid arcane glyphs & fracture lines
      ctx.fillStyle = '#150f20';
      ctx.fillRect(0, 0, size, size);
      const stoneCols = ['#241a33', '#1e162b', '#281e38', '#20172e'];
      for (let gx = 0; gx < 4; gx++) {
        for (let gy = 0; gy < 4; gy++) {
          const x = gx * 64 + 2;
          const y = gy * 64 + 2;
          ctx.fillStyle = stoneCols[(gx + gy * 2) % stoneCols.length];
          ctx.fillRect(x, y, 60, 60);
          ctx.strokeStyle = '#8b54c4';
          ctx.globalAlpha = 0.42;
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, 60, 60);
          ctx.strokeStyle = '#d4a644';
          ctx.globalAlpha = 0.18;
          ctx.strokeRect(x + 10, y + 10, 40, 40);
          // Corner rune diamond inlay
          if ((gx + gy) % 2 === 0) {
            ctx.beginPath();
            ctx.moveTo(x + 30, y + 16);
            ctx.lineTo(x + 44, y + 30);
            ctx.lineTo(x + 30, y + 44);
            ctx.lineTo(x + 16, y + 30);
            ctx.closePath();
            ctx.strokeStyle = '#c490ff';
            ctx.globalAlpha = 0.28;
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      }
      for (let i = 0; i < 8; i++) {
        drawCrack(rand() * size, rand() * size, 4, 14, '#0c0814', 1.6, 0.55);
      }
      scatterSpecks(95, 1.5, 4, ['#df78ff', '#ffd166', '#110b19'], 0.3);
    } else if (theme === 'forest') {
      // Rich woodland mossy loam + packed earth trails + gnarled roots + grass tufts + fallen autumn leaves
      ctx.fillStyle = '#172116';
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 24; i++) {
        ctx.fillStyle = i % 3 === 0 ? 'rgba(46, 38, 28, 0.42)' : 'rgba(35, 56, 31, 0.46)';
        ctx.beginPath();
        ctx.ellipse(rand() * size, rand() * size, 16 + rand() * 26, 12 + rand() * 20, rand() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
      // Winding mossy stepping stones
      for (let i = 0; i < 10; i++) {
        const sx = 12 + rand() * (size - 24);
        const sy = 12 + rand() * (size - 24);
        ctx.fillStyle = '#313630';
        ctx.fillRect(sx, sy, 18 + rand() * 14, 14 + rand() * 10);
        ctx.strokeStyle = '#1f2b1c';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(sx, sy, 18, 14);
      }
      // Gnarled roots
      for (let i = 0; i < 10; i++) {
        drawCrack(rand() * size, rand() * size, 5, 13, '#3b2c1e', 2.4, 0.55);
      }
      // Extra lush grass blades, fern patches & fallen autumn forest leaves
      for (let i = 0; i < 42; i++) {
        const gx = rand() * size;
        const gy = rand() * size;
        ctx.strokeStyle = i % 3 === 0 ? '#5a8c42' : '#3d6931';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx - 3, gy - 7);
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx + 1, gy - 9);
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx + 4, gy - 6);
        ctx.stroke();
      }
      scatterSpecks(240, 2, 5, ['#395932', '#4c733d', '#629446', '#8c5a2b', '#a84e24', '#263822'], 0.56);
    } else if (theme === 'neutral') {
      // Medieval village irregular cobblestones + packed mud ruts + moss crevices + scattered straw
      ctx.fillStyle = '#1d1814';
      ctx.fillRect(0, 0, size, size);
      const cobbleCols = ['#302a23', '#29231d', '#342d26', '#26211c', '#2d2822'];
      for (let row = 0; row < 8; row++) {
        const offset = (row % 2) * 16;
        for (let col = -1; col < 9; col++) {
          const cx = col * 32 + offset + 2;
          const cy = row * 32 + 2;
          ctx.fillStyle = cobbleCols[(row * 5 + col + 9) % cobbleCols.length];
          ctx.fillRect(cx, cy, 28, 28);
          ctx.strokeStyle = '#16120e';
          ctx.lineWidth = 2;
          ctx.strokeRect(cx, cy, 28, 28);
          ctx.fillStyle = 'rgba(230, 206, 170, 0.06)';
          ctx.fillRect(cx + 3, cy + 3, 14, 5);
        }
      }
      // Dirt & cartwheel rut bands
      ctx.fillStyle = 'rgba(42, 32, 22, 0.36)';
      ctx.fillRect(0, 52, size, 16);
      ctx.fillRect(0, 176, size, 16);
      // Scattered straw wisps & moss flecks
      scatterSpecks(130, 2, 6, ['#5c4c2e', '#324228', '#14100d', '#947c4a'], 0.35);
    } else if (theme === 'omni') {
      // Celestial obsidian-and-gold throne floor with tri-elemental energy filigree
      ctx.fillStyle = '#120d18';
      ctx.fillRect(0, 0, size, size);
      const omniCols = ['#1f1729', '#191322', '#231a2e', '#1b1525'];
      for (let gx = 0; gx < 4; gx++) {
        for (let gy = 0; gy < 4; gy++) {
          const x = gx * 64 + 2;
          const y = gy * 64 + 2;
          ctx.fillStyle = omniCols[(gx + gy) % omniCols.length];
          ctx.fillRect(x, y, 60, 60);
          ctx.strokeStyle = '#b38b3b';
          ctx.globalAlpha = 0.44;
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, 60, 60);
          ctx.globalAlpha = 1;
        }
      }
      drawCrack(30, 40, 6, 18, '#ff6b24', 1.6, 0.4);
      drawCrack(150, 90, 6, 18, '#7ce8ff', 1.6, 0.4);
      drawCrack(90, 180, 6, 18, '#c094ff', 1.6, 0.4);
      scatterSpecks(120, 1.5, 4, ['#ffd166', '#ff8a47', '#8af0ff', '#df78ff'], 0.34);
    } else if (theme === 'mountain') {
      // Alpine granite flagstones + snow-filled rock crevices + ore glints + slate rubble
      ctx.fillStyle = '#20262e';
      ctx.fillRect(0, 0, size, size);
      const rockCols = ['#363e49', '#2e3640', '#3d4652', '#323a44'];
      for (let gx = 0; gx < 4; gx++) {
        for (let gy = 0; gy < 4; gy++) {
          const x = gx * 64 + 2;
          const y = gy * 64 + 2;
          ctx.fillStyle = rockCols[(gx * 3 + gy) % rockCols.length];
          ctx.fillRect(x, y, 60, 60);
          ctx.strokeStyle = '#181d24';
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, 60, 60);
          // Snow-dusted top bevel
          ctx.fillStyle = 'rgba(218, 236, 250, 0.16)';
          ctx.fillRect(x + 3, y + 3, 52, 6);
        }
      }
      for (let i = 0; i < 14; i++) {
        drawCrack(rand() * size, rand() * size, 4, 15, '#141920', 2.0, 0.55);
      }
      // Extra rocky granite pebbles & scree stones on mountain ground
      for (let i = 0; i < 28; i++) {
        const rx = rand() * size;
        const ry = rand() * size;
        ctx.fillStyle = i % 2 === 0 ? '#4d5866' : '#5e6b7c';
        ctx.fillRect(rx, ry, 5 + rand() * 7, 4 + rand() * 6);
        ctx.strokeStyle = '#1b2129';
        ctx.lineWidth = 1;
        ctx.strokeRect(rx, ry, 5, 4);
      }
      // Subtle glinting mountain ore & alpine snow dust
      scatterSpecks(175, 2, 5, ['#d8eaf8', '#526072', '#ffb84d', '#1c222b', '#707f91'], 0.42);
    } else if (theme === 'cave') {
      // Subterranean Goblin Cavern floor: dark damp limestone, ochre dirt trails, bone splinters & puddle sheen
      ctx.fillStyle = '#171412';
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 24; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(42, 35, 29, 0.5)' : 'rgba(28, 24, 22, 0.58)';
        ctx.beginPath();
        ctx.ellipse(rand() * size, rand() * size, 16 + rand() * 28, 12 + rand() * 20, rand() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 16; i++) {
        drawCrack(rand() * size, rand() * size, 5, 14, '#0c0a09', 2.2, 0.65);
      }
      // Scattered goblin camp pebbles, bone fragments & moss/rot stains
      scatterSpecks(180, 2, 6, ['#3d342b', '#52463a', '#c9bfa8', '#596b38', '#110f0d'], 0.42);
    } else if (theme === 'plains') {
      // Dust Bowl Savanna floor: sun-baked golden ochre soil, dry earth cracks & golden prairie grass blades
      ctx.fillStyle = '#4a351d';
      ctx.fillRect(0, 0, size, size);
      for (let i = 0; i < 28; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 92, 42, 0.42)' : 'rgba(94, 65, 31, 0.48)';
        ctx.beginPath();
        ctx.ellipse(rand() * size, rand() * size, 18 + rand() * 34, 12 + rand() * 24, rand() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 16; i++) {
        drawCrack(rand() * size, rand() * size, 5, 16, '#2b1d0f', 1.8, 0.55);
      }
      // Sun-dried savanna grass tufts & ochre dust pebbles
      scatterSpecks(210, 2, 6, ['#b88a3c', '#d4a84f', '#6b4d24', '#8c6932', '#e0be70'], 0.44);
    } else {
      // Default dark-fantasy graveyard flagstones with damp moss, pebbles & cracks
      ctx.fillStyle = '#161419';
      ctx.fillRect(0, 0, size, size);
      const graveCols = ['#222026', '#1d1b21', '#25222a', '#1b191f'];
      for (let gx = 0; gx < 4; gx++) {
        for (let gy = 0; gy < 4; gy++) {
          const x = gx * 64 + 2;
          const y = gy * 64 + 2;
          ctx.fillStyle = graveCols[(gx + gy * 2) % graveCols.length];
          ctx.fillRect(x, y, 60, 60);
          ctx.strokeStyle = '#100e13';
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, 60, 60);
        }
      }
      for (let i = 0; i < 10; i++) {
        drawCrack(rand() * size, rand() * size, 4, 14, '#0c0b0f', 1.6, 0.55);
      }
      scatterSpecks(125, 2, 5, ['#2f3d2b', '#38343d', '#100e12', '#70685b'], 0.34);
    }

    const tex = markSharedThreeResource(new THREE.CanvasTexture(canvas));
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(22, 22);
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
      const child = this.themeGroup.children[0];
      this.themeGroup.remove(child);
      disposeObject3DResources(child);
    }
    this.firePillars = [];
    this.fireLights = [];
    this.stormClouds = [];
    this.ancientTreeFadeMats = [];
    this.ancientTreeOpacity = 1.0;
    this.ambientFlakes = [];
    this.floatingCrystals = [];
    this.graveyardEyes = [];
    this.channelFlowMeshes = [];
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
      this.buildFireMagmaMountainsideSet();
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
      this.buildIceFrozenRiverSet();
      this.buildAmbientParticles('snow', 75);
      this.buildLightSnowEffect();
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
    } else if (theme === 'cave') {
      this.scene.background = new THREE.Color(0x0c0a08);
      (this.scene.fog as THREE.FogExp2).color.setHex(0x0c0a08);
      this.hemiLight.color.setHex(0x8c775c);
      this.hemiLight.groundColor.setHex(0x1a1511);
      this.moonLight.color.setHex(0xdcc7a4);
      this.rimLight.color.setHex(0xe88a3a);
      this.borderRingMat.color.setHex(0xa87d44);
      this.borderRingMat.opacity = 0.62;
      this.braziers.forEach((b) => b.color.setHex(0xff9436));

      this.buildCaveGoblinEncampmentTheme();
      this.buildAmbientParticles('ember', 34);
    } else if (theme === 'plains') {
      this.scene.background = new THREE.Color(0x21160a);
      (this.scene.fog as THREE.FogExp2).color.setHex(0x21160a);
      this.hemiLight.color.setHex(0xdec08a);
      this.hemiLight.groundColor.setHex(0x362411);
      this.moonLight.color.setHex(0xffe6b3);
      this.rimLight.color.setHex(0xf2a638);
      this.borderRingMat.color.setHex(0xd9a148);
      this.borderRingMat.opacity = 0.65;
      this.braziers.forEach((b) => b.color.setHex(0xffb84d));

      this.buildPlainsSavannaTheme();
      this.buildAmbientParticles('ember', 44);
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

    // In-arena thematic ground relief patches (lava veins, frost pools, mossy dirt, temple sigils, cobble ruts)
    this.buildArenaGroundDetails(theme);

    // Starting Graveyard sanctuary right where the Necromancer rises at (0, 0): gravestones, glowing eyes & biome-specific monument!
    this.buildStartingGraveyard(theme);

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
   * Adds flush ground-level biome texture relief patches across the playable arena floor
   * (magma seams, snowdrifts/ice puddles, rain puddles, woodland moss & roots, temple runes, alpine slate, village paths).
   */
  private buildArenaGroundDetails(theme: ArenaTheme): void {
    const texSpec = BIOME_GROUND_TEXTURE_SPECS[theme] ?? BIOME_GROUND_TEXTURE_SPECS.default;
    const patchCount = texSpec.patchCount;
    const primaryCol =
      theme === 'fire'
        ? 0xff5a18
        : theme === 'ice'
          ? 0x9deeff
          : theme === 'lightning'
            ? 0x4b74b8
            : theme === 'forest'
              ? 0x2d4a26
              : theme === 'temple'
                ? 0x7a42b8
                : theme === 'mountain'
                  ? 0x5c6878
                  : theme === 'neutral'
                    ? 0x3b2f24
                    : theme === 'omni'
                      ? 0xb58932
                      : 0x272a28;
    const accentCol =
      theme === 'fire'
        ? 0x1e110f
        : theme === 'ice'
          ? 0xdcf7ff
          : theme === 'lightning'
            ? 0x8af0ff
            : theme === 'forest'
              ? 0x3b2c1d
              : theme === 'temple'
                ? 0xd4a644
                : theme === 'mountain'
                  ? 0xcfe4f5
                  : theme === 'neutral'
                    ? 0x2b3624
                    : theme === 'omni'
                      ? 0x8af0ff
                      : 0x303b2c;

    const patchMatA = new THREE.MeshBasicMaterial({
      color: primaryCol,
      transparent: true,
      opacity: theme === 'fire' || theme === 'lightning' || theme === 'temple' ? 0.22 : 0.28,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const patchMatB = new THREE.MeshBasicMaterial({
      color: accentCol,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    for (let i = 0; i < patchCount; i++) {
      const a = i * 2.39996 + 0.35; // Golden-angle spiral distribution across the arena
      const r = 6.2 + Math.sqrt((i + 0.5) / patchCount) * (this.arenaRadius - 8.2);
      const px = Math.cos(a) * r;
      const pz = Math.sin(a) * r;
      const w = 1.6 + ((i * 19) % 10) * 0.26;
      const h = 1.2 + ((i * 13) % 8) * 0.24;

      const patch = new THREE.Mesh(
        new THREE.CircleGeometry(w * 0.55, theme === 'temple' || theme === 'omni' ? 6 : 9),
        i % 3 === 0 ? patchMatB : patchMatA
      );
      patch.rotation.x = -Math.PI / 2;
      patch.rotation.z = (i * 0.9) % (Math.PI * 2);
      patch.scale.set(1, h / Math.max(0.5, w), 1);
      patch.position.set(px, 0.022 + (i % 3) * 0.002, pz);
      this.themeGroup.add(patch);

      // Extra tiny 3D flush ground pebbles / roots / ember stones / frost chips
      if (i % 2 === 0) {
        addThemeBox(
          this.themeGroup,
          0.35 + (i % 3) * 0.14,
          0.08,
          0.26 + (i % 2) * 0.14,
          px + 0.35,
          0.04,
          pz - 0.25,
          i % 4 === 0 ? accentCol : primaryCol,
          theme === 'fire' || theme === 'temple' || theme === 'omni' ? primaryCol : 0x000000,
          theme === 'fire' ? 0.65 : theme === 'temple' ? 0.45 : 0
        );
      }
    }

    // Extra 3D grass tufts & woodland fern clumps (dense in forest, light in neutral/mountain/lightning)
    const grassColors = [0x2d5929, 0x3b7332, 0x4b8739, 0x244722];
    for (let i = 0; i < texSpec.extraGrassTufts; i++) {
      const a = i * 2.39996 + 1.15;
      const r = 5.4 + Math.sqrt((i + 0.5) / Math.max(1, texSpec.extraGrassTufts)) * (this.arenaRadius - 6.6);
      const gx = Math.cos(a) * r;
      const gz = Math.sin(a) * r;
      const tuft = new THREE.Group();
      tuft.position.set(gx, 0, gz);
      tuft.rotation.y = (i * 1.37) % (Math.PI * 2);
      const col = grassColors[i % grassColors.length];
      const h1 = 0.32 + (i % 4) * 0.1;
      const b1 = addThemeBox(tuft, 0.1, h1, 0.08, -0.1, h1 * 0.45, 0, col);
      b1.rotation.z = 0.24;
      const b2 = addThemeBox(tuft, 0.1, h1 * 1.18, 0.08, 0.02, h1 * 0.52, 0.08, grassColors[(i + 1) % grassColors.length]);
      b2.rotation.x = -0.18;
      const b3 = addThemeBox(tuft, 0.1, h1 * 0.9, 0.08, 0.12, h1 * 0.4, -0.06, col);
      b3.rotation.z = -0.28;
      if (theme === 'forest' && i % 5 === 0) {
        // Tiny forest clover / wildflower accent
        addThemeBox(tuft, 0.12, 0.09, 0.12, 0.04, h1 * 0.95, 0.08, i % 10 === 0 ? 0xffd166 : 0x8df078, 0x4d8c42, 0.35);
      }
      this.themeGroup.add(tuft);
    }

    // Extra 3D granite rocks, boulders & scree outcrops (abundant in mountain, scattered across all biomes)
    const rockColors =
      theme === 'fire'
        ? [0x261a19, 0x33201e, 0x1d1414]
        : theme === 'ice'
          ? [0x4c687d, 0x5c7d96, 0x3b5366]
          : theme === 'temple'
            ? [0x3b314d, 0x4c3f63, 0x2c243b]
            : [0x4b5563, 0x5d6878, 0x3d4652];
    for (let i = 0; i < texSpec.extraRocks; i++) {
      const a = i * 2.39996 + 2.05;
      const r = 6.4 + Math.sqrt((i + 0.5) / Math.max(1, texSpec.extraRocks)) * (this.arenaRadius - 7.6);
      const rx = Math.cos(a) * r;
      const rz = Math.sin(a) * r;
      const rock = new THREE.Group();
      rock.position.set(rx, 0, rz);
      rock.rotation.y = (i * 0.88) % (Math.PI * 2);
      const big = theme === 'mountain' && i % 3 === 0;
      const rw = (big ? 0.85 : 0.46) + (i % 3) * 0.14;
      const rh = (big ? 0.42 : 0.2) + (i % 3) * 0.08;
      const rd = (big ? 0.72 : 0.38) + (i % 2) * 0.14;
      addThemeBox(rock, rw, rh, rd, 0, rh * 0.46, 0, rockColors[i % rockColors.length]);
      addThemeBox(rock, rw * 0.58, rh * 0.65, rd * 0.55, rw * 0.36, rh * 0.3, rd * 0.22, rockColors[(i + 1) % rockColors.length]);
      if (theme === 'mountain' && i % 4 === 0) {
        // Snow-dusted granite cap or glinting ore fleck
        addThemeBox(rock, rw * 0.65, 0.07, rd * 0.6, 0, rh * 0.94, 0, i % 8 === 0 ? 0xffc864 : 0xdbe9f6, i % 8 === 0 ? 0xffa62b : 0x000000, i % 8 === 0 ? 0.85 : 0);
      }
      this.themeGroup.add(rock);
    }

    // Glowing molten lava pools scattered on Fire & Omni arena floors
    for (let i = 0; i < texSpec.lavaPools; i++) {
      const a = i * 2.39996 + 0.72;
      const r = 6.8 + Math.sqrt((i + 0.5) / Math.max(1, texSpec.lavaPools)) * (this.arenaRadius - 9.0);
      const lx = Math.cos(a) * r;
      const lz = Math.sin(a) * r;
      const rad = 0.95 + (i % 4) * 0.35;
      const poolGroup = new THREE.Group();
      poolGroup.position.set(lx, 0.032, lz);
      const crust = new THREE.Mesh(
        new THREE.CircleGeometry(rad * 1.18, 9),
        new THREE.MeshBasicMaterial({ color: 0x26120e, transparent: true, opacity: 0.75, side: THREE.DoubleSide, depthWrite: false })
      );
      crust.rotation.x = -Math.PI / 2;
      poolGroup.add(crust);
      const molten = new THREE.Mesh(
        new THREE.CircleGeometry(rad * 0.88, 9),
        new THREE.MeshBasicMaterial({ color: 0xff5214, transparent: true, opacity: 0.68, side: THREE.DoubleSide, depthWrite: false })
      );
      molten.rotation.x = -Math.PI / 2;
      molten.position.y = 0.008;
      poolGroup.add(molten);
      const core = new THREE.Mesh(
        new THREE.CircleGeometry(rad * 0.45, 7),
        new THREE.MeshBasicMaterial({ color: 0xffd652, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false })
      );
      core.rotation.x = -Math.PI / 2;
      core.position.y = 0.014;
      poolGroup.add(core);
      this.channelFlowMeshes.push({ mesh: molten, baseOpacity: 0.66, phase: i * 0.9, isMagma: true });
      this.themeGroup.add(poolGroup);
    }

    // Extra crystalline ice drifts & frost ridges in Ice / Mountain / Omni
    for (let i = 0; i < texSpec.iceDrifts; i++) {
      const a = i * 2.39996 + 1.65;
      const r = 6.2 + Math.sqrt((i + 0.5) / Math.max(1, texSpec.iceDrifts)) * (this.arenaRadius - 7.8);
      const ix = Math.cos(a) * r;
      const iz = Math.sin(a) * r;
      addThemeBox(this.themeGroup, 0.75 + (i % 3) * 0.25, 0.14, 0.42 + (i % 2) * 0.18, ix, 0.07, iz, i % 2 === 0 ? 0x9ceeff : 0xdcf7ff, 0x3a92b8, 0.35);
    }

    // Extra inlaid arcane glyph slabs in Temple / Omni
    for (let i = 0; i < texSpec.arcaneSlabs; i++) {
      const a = i * 2.39996 + 0.95;
      const r = 6.6 + Math.sqrt((i + 0.5) / Math.max(1, texSpec.arcaneSlabs)) * (this.arenaRadius - 8.2);
      addThemeBox(this.themeGroup, 0.85, 0.06, 0.85, Math.cos(a) * r, 0.03, Math.sin(a) * r, 0x312345, 0xc77dff, 0.5);
    }

    // Extra storm rainwater puddles in Lightning / Omni
    for (let i = 0; i < texSpec.stormPuddles; i++) {
      const a = i * 2.39996 + 1.9;
      const r = 6.2 + Math.sqrt((i + 0.5) / Math.max(1, texSpec.stormPuddles)) * (this.arenaRadius - 7.8);
      const puddle = new THREE.Mesh(
        new THREE.CircleGeometry(0.95 + (i % 3) * 0.38, 10),
        new THREE.MeshBasicMaterial({ color: 0x76d6ff, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false })
      );
      puddle.rotation.x = -Math.PI / 2;
      puddle.position.set(Math.cos(a) * r, 0.029, Math.sin(a) * r);
      this.themeGroup.add(puddle);
    }
  }

  /**
   * Builds the Starting Graveyard right around `(0, 0)` where the Necromancer rises at the start of every level:
   * - Dark burial mound & cracked necromantic rise-seal
   * - 8 weathered 3D gravestones, gothic crosses & obelisks
   * - 6 pairs of eerie blinking glowing eyes peering from the gravestone shadows
   */
  private buildStartingGraveyard(theme: ArenaTheme = 'default'): void {
    const layout = computeStartingGraveyardLayout();
    const gyGroup = new THREE.Group();

    // Environment-specific focal monument rising right inside the Starting Graveyard for this level's biome!
    this.buildGraveyardBiomeLandmark(gyGroup, theme);

    // Hallowed burial mound & subtle necrotic ground fissure circle beneath the Necromancer's rise spot
    const mound = new THREE.Mesh(
      new THREE.CircleGeometry(STARTING_GRAVEYARD_SPEC.moundRadius, 24),
      new THREE.MeshBasicMaterial({
        color: 0x161b18,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    mound.rotation.x = -Math.PI / 2;
    mound.position.y = 0.028;
    gyGroup.add(mound);

    const riseRing = new THREE.Mesh(
      new THREE.RingGeometry(1.75, 2.02, 28),
      new THREE.MeshBasicMaterial({
        color: PALETTE.necroGlow,
        transparent: true,
        opacity: 0.26,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    riseRing.rotation.x = -Math.PI / 2;
    riseRing.position.y = 0.032;
    gyGroup.add(riseRing);

    // Cracked open central grave slab slightly behind `(0, 0)` where the Necromancer claws out
    addThemeBox(gyGroup, 1.45, 0.14, 2.05, 0, 0.07, -1.05, 0x242126);
    addThemeBox(gyGroup, 1.05, 0.08, 1.55, 0, 0.12, -1.05, 0x0e1412, PALETTE.necroGlow, 0.45);

    // 8 weathered gravestones, crosses & obelisks framing the starting burial ground
    for (const st of layout.gravestones) {
      const marker = new THREE.Group();
      marker.position.set(st.x, 0, st.z);
      marker.rotation.y = st.rotY;
      marker.rotation.z = st.tiltZ;
      marker.scale.setScalar(st.scale);

      // Freshly turned dirt mound at base
      addThemeBox(marker, 0.85, 0.14, 0.56, 0, 0.07, 0.14, 0x26201b);
      if (st.style === 'cross') {
        addThemeBox(marker, 0.22, 1.38, 0.18, 0, 0.69, 0, 0x4a4d54);
        addThemeBox(marker, 0.78, 0.2, 0.18, 0, 0.98, 0, 0x555860);
        addThemeBox(marker, 0.44, 0.18, 0.34, 0, 0.09, 0, 0x3b3d42);
      } else if (st.style === 'obelisk') {
        addThemeBox(marker, 0.48, 0.22, 0.48, 0, 0.11, 0, 0x3b3d44);
        addThemeBox(marker, 0.36, 1.15, 0.36, 0, 0.78, 0, 0x4d515c);
        addThemeBox(marker, 0.22, 0.26, 0.22, 0, 1.46, 0, 0x626775, PALETTE.necroGlow, 0.35);
      } else {
        addThemeBox(marker, 0.72, 0.96, 0.2, 0, 0.48, 0, 0x494b52);
        addThemeBox(marker, 0.56, 0.22, 0.2, 0, 1.04, 0, 0x565961);
        // Subtle moss cap & carved rune slit
        addThemeBox(marker, 0.42, 0.08, 0.22, 0, 1.16, 0, 0x2f4d31);
        addThemeBox(marker, 0.26, 0.07, 0.22, 0, 0.66, 0, 0x22252b, PALETTE.necroGlow, 0.4);
      }
      gyGroup.add(marker);
    }

    // Eerie pairs of glowing eyes peering out of the gravestone shadows!
    const eyeGeo = new THREE.BoxGeometry(0.11, 0.08, 0.08);
    for (const pair of layout.eyePairs) {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(pair.x, pair.y, pair.z);
      eyeGroup.rotation.y = pair.rotY;
      const eyeMat = new THREE.MeshBasicMaterial({ color: pair.colorHex });
      const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
      leftEye.position.set(-0.1, 0, 0);
      const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
      rightEye.position.set(0.1, 0, 0);
      eyeGroup.add(leftEye, rightEye);
      gyGroup.add(eyeGroup);
      this.graveyardEyes.push({ group: eyeGroup, phase: pair.blinkPhase });
    }

    // Expanded Full-Scene Graveyard: scattered mossy headstones, crosses, obelisks & outer shadow eyes filling the scene!
    const fullLayout = computeFullGraveyardPerimeterLayout(this.arenaRadius);
    for (const st of fullLayout.outerGravestones) {
      const marker = new THREE.Group();
      marker.position.set(st.x, 0, st.z);
      marker.rotation.y = st.rotY;
      marker.rotation.z = st.tiltZ;
      marker.scale.setScalar(st.scale);

      addThemeBox(marker, 0.78, 0.1, 0.48, 0, 0.05, 0.12, 0x241f1c);
      if (st.style === 'cross') {
        addThemeBox(marker, 0.18, 1.15, 0.15, 0, 0.58, 0, 0x45484f);
        addThemeBox(marker, 0.64, 0.16, 0.15, 0, 0.84, 0, 0x52565e);
      } else if (st.style === 'obelisk') {
        addThemeBox(marker, 0.38, 0.18, 0.38, 0, 0.09, 0, 0x393c42);
        addThemeBox(marker, 0.28, 0.96, 0.28, 0, 0.66, 0, 0x4a4e59);
        addThemeBox(marker, 0.16, 0.2, 0.16, 0, 1.22, 0, 0x5d6270);
      } else {
        addThemeBox(marker, 0.62, 0.82, 0.18, 0, 0.41, 0, 0x474950);
        addThemeBox(marker, 0.48, 0.18, 0.18, 0, 0.88, 0, 0x54575f);
        addThemeBox(marker, 0.36, 0.07, 0.2, 0, 0.98, 0, 0x2b452d);
      }
      gyGroup.add(marker);
    }

    for (const pair of fullLayout.outerEyePairs) {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(pair.x, pair.y, pair.z);
      eyeGroup.rotation.y = pair.rotY;
      const eyeMat = new THREE.MeshBasicMaterial({ color: pair.colorHex });
      const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
      leftEye.position.set(-0.09, 0, 0);
      const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
      rightEye.position.set(0.09, 0, 0);
      eyeGroup.add(leftEye, rightEye);
      gyGroup.add(eyeGroup);
      this.graveyardEyes.push({ group: eyeGroup, phase: pair.blinkPhase });
    }

    // Broken Wrought-Iron Graveyard Gate Ring encircling the entire arena circumference (with the town beyond!)
    this.buildBrokenGraveyardGateRing(gyGroup, fullLayout.gateSegments);

    this.themeGroup.add(gyGroup);
  }

  /**
   * Builds the environment-specific monument right inside the Starting Graveyard where the Necromancer rises:
   * - forest: mossy Stone Tomb Ruins
   * - ice: translucent Frozen Coffin encased in frost shards
   * - fire: ornate obsidian & gold Flaming Sarcophagus
   * - temple (arcane): ruined gothic Wizard Tower spire with glowing violet orb
   * - cave: massive ancient bleached Skeleton Remains & skull pile
   */
  private buildGraveyardBiomeLandmark(parent: THREE.Group, theme: ArenaTheme): void {
    const landmark = new THREE.Group();
    // Place just behind the central rise grave slab at (0, 0, -4.6) so it frames the Necromancer cleanly in isometric view!
    landmark.position.set(0, 0, -4.6);

    if (theme === 'forest') {
      // Stone Tomb Ruins: weathered mossy stone mausoleum arch, broken roof lintel & hanging vines
      addThemeBox(landmark, 4.4, 0.36, 2.8, 0, 0.18, 0, 0x3f4740);
      addThemeBox(landmark, 0.72, 2.9, 0.72, -1.55, 1.65, -0.2, 0x525c53);
      addThemeBox(landmark, 0.72, 2.25, 0.72, 1.55, 1.32, -0.2, 0x4b544c);
      const brokenLintel = addThemeBox(landmark, 3.8, 0.56, 1.05, -0.25, 3.15, -0.2, 0x5d685e);
      brokenLintel.rotation.z = -0.11;
      addThemeBox(landmark, 2.4, 0.22, 1.15, -0.4, 3.48, -0.2, 0x2e5e31);
      addThemeBox(landmark, 0.22, 1.6, 0.22, -1.15, 2.25, 0.38, 0x377337);
      addThemeBox(landmark, 1.6, 0.65, 0.95, 0.15, 0.68, 0.45, 0x485249);
      addThemeBox(landmark, 1.25, 0.14, 0.78, 0.15, 1.05, 0.45, 0x2f5e32);
    } else if (theme === 'ice') {
      // Frozen Coffin: glowing translucent crystalline glacier coffin resting on a frost dais!
      addThemeBox(landmark, 3.4, 0.34, 2.2, 0, 0.17, 0, 0x3b637d);
      const iceMat = new THREE.MeshStandardMaterial({
        color: 0x8ceeff,
        emissive: 0x2f8fb8,
        emissiveIntensity: 0.75,
        transparent: true,
        opacity: 0.84,
        roughness: 0.2,
        flatShading: true,
      });
      const coffinBase = new THREE.Mesh(sharedBoxGeo, iceMat);
      coffinBase.scale.set(2.35, 0.78, 1.12);
      coffinBase.position.set(0, 0.72, 0);
      landmark.add(coffinBase);
      const coffinLid = new THREE.Mesh(sharedBoxGeo, iceMat);
      coffinLid.scale.set(2.45, 0.24, 1.2);
      coffinLid.position.set(0.18, 1.2, 0.14);
      coffinLid.rotation.y = 0.16; // Slightly cracked open!
      landmark.add(coffinLid);
      // Surrounding jagged frost shards encasing the frozen coffin
      for (const [sx, sz, h] of [[-1.55, 0.5, 1.6], [1.55, 0.4, 1.4], [-1.2, -0.7, 1.9], [1.25, -0.65, 1.75]]) {
        const shard = new THREE.Mesh(new THREE.ConeGeometry(0.32, h, 5), iceMat);
        shard.position.set(sx, h * 0.5 + 0.15, sz);
        landmark.add(shard);
      }
    } else if (theme === 'fire') {
      // Flaming Sarcophagus: carved obsidian-and-gold tomb chest with glowing magma runes & flames!
      addThemeBox(landmark, 3.6, 0.38, 2.4, 0, 0.19, 0, 0x241412);
      addThemeBox(landmark, 2.55, 0.92, 1.28, 0, 0.82, 0, 0x2e1a18);
      addThemeBox(landmark, 2.7, 0.18, 1.38, 0, 1.32, 0, 0xc98b2c);
      addThemeBox(landmark, 2.2, 0.16, 0.85, 0, 1.44, 0, 0xff5a18, 0xff6b24, 1.9);
      // Glowing magma corner braziers flanking the sarcophagus
      for (const sx of [-1.65, 1.65]) {
        addThemeBox(landmark, 0.45, 1.15, 0.45, sx, 0.72, 0.3, 0x261513);
        addThemeBox(landmark, 0.34, 0.58, 0.34, sx, 1.54, 0.3, 0xff7b29, 0xff5a18, 2.1);
      }
    } else if (theme === 'temple') {
      // Arcane Wizard Tower: tall gothic amethyst spire rising behind the grave with floating crystal!
      addThemeBox(landmark, 2.6, 0.55, 2.6, 0, 0.28, 0, 0x2d213d);
      addThemeBox(landmark, 2.0, 4.4, 2.0, 0, 2.7, 0, 0x3b2c52);
      addThemeBox(landmark, 2.35, 0.38, 2.35, 0, 5.0, 0, 0x4f3c6e);
      // Glowing violet wizard windows & pointed spire roof
      addThemeBox(landmark, 0.44, 1.25, 0.16, 0, 3.3, 1.02, 0xd48cff, 0xc77dff, 2.0);
      addThemeBox(landmark, 0.44, 0.85, 0.16, 0, 1.6, 1.02, 0x7ce8ff, 0x7ce8ff, 1.6);
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(1.58, 2.6, 6),
        new THREE.MeshStandardMaterial({ color: 0x251938, roughness: 0.8, flatShading: true })
      );
      roof.position.set(0, 6.45, 0);
      landmark.add(roof);
      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.38, 0),
        new THREE.MeshBasicMaterial({ color: 0xdf78ff })
      );
      orb.position.set(0, 8.1, 0);
      landmark.add(orb);
      this.floatingCrystals.push({ mesh: orb, baseY: 8.1, phase: 0.5 });
    } else if (theme === 'cave') {
      // Ancient Skeleton Remains: giant bleached ribcage arch, massive weathered skull & scattered bone piles!
      addThemeBox(landmark, 3.6, 0.22, 2.2, 0, 0.11, 0, 0x2b241e);
      // Curved ribcage spine + 4 pairs of giant bleached ribs arching over the grave
      addThemeBox(landmark, 2.6, 0.24, 0.32, 0, 0.35, -0.35, PALETTE.boneDark);
      for (let r = 0; r < 4; r++) {
        const rx = -1.05 + r * 0.7;
        const ribL = addThemeBox(landmark, 0.16, 1.55, 0.16, rx, 1.05, -0.65, PALETTE.bone);
        ribL.rotation.x = 0.42;
        const ribR = addThemeBox(landmark, 0.16, 1.45, 0.16, rx, 1.0, 0.35, PALETTE.bone);
        ribR.rotation.x = -0.38;
      }
      // Giant weathered ancient skull & glowing pale sockets resting beside the ribcage
      addThemeBox(landmark, 0.92, 0.86, 0.9, -1.65, 0.55, 0.32, PALETTE.bone);
      addThemeBox(landmark, 0.62, 0.32, 0.55, -1.65, 0.18, 0.48, PALETTE.boneDark);
      addThemeBox(landmark, 0.18, 0.16, 0.08, -1.85, 0.62, 0.78, PALETTE.necroGlow, PALETTE.necroGlow, 1.8);
      addThemeBox(landmark, 0.18, 0.16, 0.08, -1.45, 0.62, 0.78, PALETTE.necroGlow, PALETTE.necroGlow, 1.8);
      // Scattered bone pile on right side
      addThemeBox(landmark, 0.95, 0.14, 0.14, 1.55, 0.24, 0.45, PALETTE.bone);
      addThemeBox(landmark, 0.85, 0.14, 0.14, 1.35, 0.34, 0.2, PALETTE.boneDark);
    } else if (theme === 'plains') {
      // Sun-Bleached Savanna Bone Mound: sandstone burial plinth, crossed elephant tusks & horned bison skull!
      addThemeBox(landmark, 3.6, 0.34, 2.4, 0, 0.17, 0, 0x73532c);
      addThemeBox(landmark, 2.3, 0.68, 1.6, 0, 0.66, -0.1, 0x8f6938);
      // Giant crossed sun-bleached elephant tusks
      const tuskL = addThemeBox(landmark, 0.18, 2.2, 0.18, -1.05, 1.35, 0.12, 0xf2ead6);
      tuskL.rotation.z = -0.38;
      const tuskR = addThemeBox(landmark, 0.18, 2.2, 0.18, 1.05, 1.35, 0.12, 0xf2ead6);
      tuskR.rotation.z = 0.38;
      // Horned bleached bison skull totem atop the mound
      addThemeBox(landmark, 0.95, 0.78, 0.85, 0, 1.35, 0.15, PALETTE.bone);
      addThemeBox(landmark, 0.38, 0.14, 0.14, -0.62, 1.62, 0.15, 0xebe2cc);
      addThemeBox(landmark, 0.38, 0.14, 0.14, 0.62, 1.62, 0.15, 0xebe2cc);
      addThemeBox(landmark, 0.14, 0.12, 0.08, -0.22, 1.4, 0.58, 0xffc83d, 0xffb824, 2.2);
      addThemeBox(landmark, 0.14, 0.12, 0.08, 0.22, 1.4, 0.58, 0xffc83d, 0xffb824, 2.2);
    } else if (theme === 'mountain') {
      // Highland Granite Cairn Crypt
      addThemeBox(landmark, 3.0, 0.5, 2.0, 0, 0.25, 0, 0x454e59);
      addThemeBox(landmark, 2.1, 1.4, 1.4, 0, 1.1, 0, 0x535e6b);
      addThemeBox(landmark, 1.4, 0.4, 1.1, 0, 1.9, 0, 0xdbe9f6);
    } else if (theme === 'lightning') {
      // Storm-Struck Iron Spire Tomb
      addThemeBox(landmark, 2.8, 0.4, 2.0, 0, 0.2, 0, 0x262b42);
      addThemeBox(landmark, 0.6, 3.4, 0.6, 0, 1.9, 0, 0x363d5c);
      addThemeBox(landmark, 0.26, 0.9, 0.26, 0, 3.9, 0, 0x8af0ff, 0x8af0ff, 1.9);
    } else {
      // Classic Gothic Village / Obsidian Crypt Arch
      addThemeBox(landmark, 3.2, 0.36, 2.0, 0, 0.18, 0, 0x2e2a33);
      addThemeBox(landmark, 0.65, 2.5, 0.65, -1.15, 1.4, 0, 0x3d3845);
      addThemeBox(landmark, 0.65, 2.5, 0.65, 1.15, 1.4, 0, 0x3d3845);
      addThemeBox(landmark, 3.1, 0.5, 0.85, 0, 2.8, 0, 0x4d4657);
    }

    parent.add(landmark);
  }

  /**
   * Generates a procedural primitive Cave Drawing texture (ochre, red-earth & charcoal pictographs
   * depicting goblin hunters, giant horned Ogres, spirals & cave spiders) for Goblin Cavern walls!
   */
  private createCaveDrawingTexture(variant: number): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 96;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#332a23';
    ctx.fillRect(0, 0, 128, 96);

    // Subtle stone grain
    ctx.fillStyle = 'rgba(20, 16, 13, 0.35)';
    for (let i = 0; i < 36; i++) {
      ctx.fillRect((i * 29 + variant * 13) % 122, (i * 19 + variant * 7) % 90, 6, 4);
    }

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (variant % 3 === 0) {
      // Stick-figure goblin hunters with spears & crown totem
      ctx.strokeStyle = '#d98c43';
      ctx.lineWidth = 3;
      for (const gx of [28, 64, 98]) {
        ctx.beginPath();
        ctx.arc(gx, 36, 6, 0, Math.PI * 2);
        ctx.moveTo(gx, 42);
        ctx.lineTo(gx, 66);
        ctx.moveTo(gx - 10, 50);
        ctx.lineTo(gx + 10, 48);
        ctx.moveTo(gx, 66);
        ctx.lineTo(gx - 8, 82);
        ctx.moveTo(gx, 66);
        ctx.lineTo(gx + 8, 82);
        ctx.stroke();
      }
      // Red ochre spear & goblin crown symbol
      ctx.strokeStyle = '#b8422a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(52, 24);
      ctx.lineTo(58, 14);
      ctx.lineTo(64, 22);
      ctx.lineTo(70, 14);
      ctx.lineTo(76, 24);
      ctx.stroke();
    } else if (variant % 3 === 1) {
      // Giant horned Ogre & spiral cavern sun pictograph
      ctx.strokeStyle = '#c44d31';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(46, 54, 18, 0, Math.PI * 2);
      ctx.moveTo(34, 34);
      ctx.lineTo(28, 20);
      ctx.moveTo(58, 34);
      ctx.lineTo(64, 20);
      ctx.stroke();
      // Ochre handprint & spiral
      ctx.strokeStyle = '#e0a952';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let a = 0; a < 18; a++) {
        const r = 2 + a * 1.1;
        const px = 96 + Math.cos(a * 0.7) * r;
        const py = 44 + Math.sin(a * 0.7) * r;
        if (a === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    } else {
      // Giant cave spider & skull warnings painted in chalk & ochre
      ctx.strokeStyle = '#e6d8bd';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(64, 48, 12, 0, Math.PI * 2);
      for (const dy of [-10, -3, 4, 11]) {
        ctx.moveTo(52, 48 + dy * 0.5);
        ctx.lineTo(30, 44 + dy * 1.4);
        ctx.moveTo(76, 48 + dy * 0.5);
        ctx.lineTo(98, 44 + dy * 1.4);
      }
      ctx.stroke();
      ctx.strokeStyle = '#c94c2c';
      ctx.beginPath();
      ctx.moveTo(16, 22);
      ctx.lineTo(32, 22);
      ctx.moveTo(96, 22);
      ctx.lineTo(112, 22);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.magFilter = THREE.NearestFilter;
    return tex;
  }

  /**
   * Cave Theme: Goblin Encampment inside a sprawling dark cavern —
   * towering rocky cave walls with painted primitive Cave Drawings, patched goblin hide tents,
   * wooden weapon racks, heaps of rotten food & barrels, and flickering cavern campfires!
   */
  private buildCaveGoblinEncampmentTheme(): void {
    const drawingTextures = [
      this.createCaveDrawingTexture(0),
      this.createCaveDrawingTexture(1),
      this.createCaveDrawingTexture(2),
    ];

    // 1. Towering Jagged Cavern Rock Walls & Cave Drawings ringing the entire cavern perimeter
    const wallCount = 16;
    for (let i = 0; i < wallCount; i++) {
      const a = (i / wallCount) * Math.PI * 2 + 0.08;
      const r = this.arenaRadius + 9.2 + (i % 3) * 2.4;
      const wall = new THREE.Group();
      wall.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      wall.lookAt(0, 0, 0);

      const h = 9.5 + (i % 4) * 2.4;
      const w = 9.4 + (i % 2) * 2.2;
      addThemeBox(wall, w, h, 5.2, 0, h * 0.5, -1.6, 0x26201c);
      addThemeBox(wall, w * 0.72, h * 0.55, 4.2, -1.2, h * 0.78, -0.8, 0x332b25);
      // Hanging cave stalactites projecting inward along the upper rock lip
      for (const sx of [-2.4, 0, 2.4]) {
        const stal = new THREE.Mesh(
          new THREE.ConeGeometry(0.42, 2.2 + (i % 2) * 0.6, 5),
          new THREE.MeshStandardMaterial({ color: 0x3b322b, roughness: 0.92, flatShading: true })
        );
        stal.rotation.x = Math.PI;
        stal.position.set(sx, h - 1.2, 1.3);
        wall.add(stal);
      }
      // Primitive Cave Drawings painted right onto inward-facing cavern walls!
      if (i % 2 === 0) {
        const panel = new THREE.Mesh(
          new THREE.PlaneGeometry(4.4, 3.1),
          new THREE.MeshBasicMaterial({ map: drawingTextures[(i / 2) % 3] })
        );
        panel.position.set(0, 3.8, 1.08);
        wall.add(panel);
      }
      this.themeGroup.add(wall);
    }

    // 2. Goblin Encampment Props circling the cavern rim: Hide Tents, Weapon Racks, Rotten Food & Campfires!
    const campCount = 18;
    for (let i = 0; i < campCount; i++) {
      const a = (i / campCount) * Math.PI * 2 + 0.2;
      const r = this.arenaRadius + 3.2 + (i % 2) * 1.9;
      const prop = new THREE.Group();
      prop.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      prop.lookAt(0, 0, 0);

      if (i % 3 === 0) {
        // Patched Goblin Leather/Hide Tent + flickering campfire outside
        const tentCol = i % 2 === 0 ? 0x5c432b : 0x4d3c28;
        const leftSlope = addThemeBox(prop, 2.4, 0.16, 2.9, -0.92, 1.25, 0, tentCol);
        leftSlope.rotation.z = 0.72;
        const rightSlope = addThemeBox(prop, 2.4, 0.16, 2.9, 0.92, 1.25, 0, 0x473320);
        rightSlope.rotation.z = -0.72;
        addThemeBox(prop, 0.18, 2.4, 0.18, 0, 1.2, -1.35, PALETTE.woodDark);
        addThemeBox(prop, 0.18, 2.4, 0.18, 0, 1.2, 1.35, PALETTE.woodDark);
        addThemeBox(prop, 1.4, 1.5, 0.2, 0, 0.75, 1.3, 0x120e0b);
        // Small goblin campfire & warm torchlight
        addThemeBox(prop, 0.75, 0.2, 0.75, 0, 0.1, 2.2, 0x3b2c20);
        addThemeBox(prop, 0.42, 0.62, 0.42, 0, 0.48, 2.2, 0xff6b24, 0xff5a18, 1.9);
        if (i % 6 === 0) {
          const light = new THREE.PointLight(0xff8c32, 18, 20, 1.5);
          light.position.set(0, 1.8, 2.2);
          prop.add(light);
          this.fireLights.push(light);
        }
      } else if (i % 3 === 1) {
        // Crude Goblin Weapon Rack bristling with axes, spears & jagged swords!
        addThemeBox(prop, 0.18, 2.0, 0.18, -1.25, 1.0, 0, PALETTE.woodDark);
        addThemeBox(prop, 0.18, 2.0, 0.18, 1.25, 1.0, 0, PALETTE.woodDark);
        addThemeBox(prop, 2.8, 0.16, 0.2, 0, 1.65, 0, PALETTE.woodMuted);
        addThemeBox(prop, 2.8, 0.16, 0.2, 0, 0.75, 0, PALETTE.woodMuted);
        for (let w = 0; w < 4; w++) {
          const wx = -0.9 + w * 0.6;
          addThemeBox(prop, 0.08, 1.85, 0.08, wx, 1.15, 0.14, PALETTE.woodMuted);
          addThemeBox(prop, w % 2 === 0 ? 0.34 : 0.14, 0.42, 0.1, wx, 1.92, 0.16, w % 2 === 0 ? 0x8f9aa8 : 0xb8863b);
        }
      } else {
        // Heaps of Rotten Food, cracked barrels, moldy green scraps & gnawed bones!
        addThemeBox(prop, 1.4, 0.85, 1.2, -0.5, 0.42, 0, 0x453220); // Cracked supply crate
        addThemeBox(prop, 0.75, 0.95, 0.75, 0.72, 0.48, 0.1, 0x3b2a1c); // Overturned barrel
        // Moldy green rotten food mounds, half-eaten meat slabs & bone scraps
        addThemeBox(prop, 0.92, 0.42, 0.78, -0.35, 1.02, 0.05, 0x5c7332, 0x425c1f, 0.4);
        addThemeBox(prop, 0.65, 0.28, 0.56, 0.3, 0.22, 0.75, 0x7a4236);
        addThemeBox(prop, 0.42, 0.24, 0.42, 0.72, 1.05, 0.1, 0x6f873b, 0x4c6b26, 0.45);
        addThemeBox(prop, 0.68, 0.12, 0.12, -0.1, 0.1, 0.95, PALETTE.bone);
        addThemeBox(prop, 0.52, 0.12, 0.12, 0.2, 0.16, 0.85, PALETTE.boneDark);
      }

      this.themeGroup.add(prop);
    }
  }

  /**
   * Plains / Dust Bowl Savanna Theme:
   * - Flat-top golden-olive Savanna Acacia trees ringing the outer prairie
   * - Sun-baked red-ochre sandstone kopje boulders & Lionrock outcrops
   * - Bleached savanna skulls, dry grass clusters & warm twilight fire-braziers
   */
  private buildPlainsSavannaTheme(): void {
    // 1. Flat-top Savanna Acacia Trees & Kopje Sandstone Outcrops ringing the outer rim
    const rimCount = 24;
    for (let i = 0; i < rimCount; i++) {
      const a = (i / rimCount) * Math.PI * 2 + 0.14;
      const r = this.arenaRadius + 4.8 + (i % 3) * 3.1;
      const prop = new THREE.Group();
      prop.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      prop.rotation.y = a + (i % 5) * 0.4;

      if (i % 3 !== 2) {
        // Iconic flat-top Savanna Acacia Tree
        const h = 4.2 + (i % 3) * 0.9;
        const trunk = addThemeBox(prop, 0.56, h, 0.56, 0, h * 0.5, 0, 0x5c3e24);
        trunk.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.08;
        // Branching upper limbs
        const limbL = addThemeBox(prop, 0.34, 2.2, 0.34, -0.9, h - 0.3, 0, 0x5c3e24);
        limbL.rotation.z = 0.58;
        const limbR = addThemeBox(prop, 0.34, 2.2, 0.34, 0.9, h - 0.3, 0, 0x5c3e24);
        limbR.rotation.z = -0.58;
        // Wide flat-topped olive-gold savanna canopy
        addThemeBox(prop, 5.4, 0.72, 4.4, 0, h + 0.55, 0, 0x6b7029);
        addThemeBox(prop, 3.8, 0.54, 3.2, 0.4, h + 1.05, -0.2, 0x878a34);
      } else {
        // Towering Lionrock / Red-Ochre Sandstone Kopje Boulder Formation
        const rockH = 3.2 + (i % 4) * 1.1;
        addThemeBox(prop, 4.8, rockH, 3.8, 0, rockH * 0.5, 0, 0x7a5632);
        addThemeBox(prop, 3.6, rockH * 0.6, 2.8, 0.8, rockH + rockH * 0.2, 0.3, 0x946b3e);
        addThemeBox(prop, 2.2, 1.4, 2.0, -1.6, 0.7, 1.1, 0x664628);
      }

      this.themeGroup.add(prop);
    }

    // 2. Dry golden prairie grass & sun-bleached bone clusters near the outer rim
    const tuftCount = 26;
    for (let i = 0; i < tuftCount; i++) {
      const a = (i / tuftCount) * Math.PI * 2 + 0.35;
      const r = this.arenaRadius + 1.6 + (i % 2) * 1.4;
      const tuft = new THREE.Group();
      tuft.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      addThemeBox(tuft, 0.24, 1.15, 0.24, -0.3, 0.55, 0, 0xc99c3e);
      addThemeBox(tuft, 0.22, 1.35, 0.22, 0.08, 0.65, 0.14, 0xdead4e);
      addThemeBox(tuft, 0.22, 0.95, 0.22, 0.36, 0.45, -0.1, 0xa87e2e);
      this.themeGroup.add(tuft);
    }
  }

  private buildBrokenGraveyardGateRing(
    parent: THREE.Group,
    segments: ReturnType<typeof computeFullGraveyardPerimeterLayout>['gateSegments']
  ): void {
    const stoneCol = 0x3d4048;
    const stoneCap = 0x545863;
    const ironCol = 0x1c1e24;
    const rustCol = 0x362b26;
    const arcChord = (2 * Math.PI * (this.arenaRadius + 0.18)) / Math.max(1, segments.length);

    for (const seg of segments) {
      const unit = new THREE.Group();
      unit.position.set(seg.x, 0, seg.z);
      unit.lookAt(0, 0, 0);

      if (seg.style === 'main_arch') {
        // Grand cracked Gothic Wrought-Iron Graveyard Entrance Gate with one broken open gate leaf!
        for (const sx of [-2.4, 2.4]) {
          addThemeBox(unit, 1.05, seg.pillarHeight, 1.05, sx, seg.pillarHeight * 0.5, 0, stoneCol);
          addThemeBox(unit, 1.28, 0.32, 1.28, sx, seg.pillarHeight + 0.16, 0, stoneCap);
          addThemeBox(unit, 0.32, 0.45, 0.32, sx, seg.pillarHeight + 0.54, 0, 0x262930, PALETTE.necroGlow, 0.65);
        }
        // Cracked overhead iron arch crossbar (broken slightly off-level)
        const arch = addThemeBox(unit, 5.4, 0.24, 0.26, -0.15, seg.pillarHeight - 0.15, 0, ironCol);
        arch.rotation.z = 0.05;
        for (let b = -3; b <= 3; b++) {
          if (b === 1) continue; // Missing snapped iron spike
          addThemeBox(unit, 0.1, 0.72, 0.1, b * 0.65, seg.pillarHeight + 0.25, 0, ironCol);
        }
        // Left gate leaf hanging crookedly open inward
        const leftLeaf = new THREE.Group();
        leftLeaf.position.set(-1.95, 0, 0);
        leftLeaf.rotation.y = 0.62;
        addThemeBox(leftLeaf, 1.75, 0.12, 0.12, 0.88, 0.55, 0, ironCol);
        addThemeBox(leftLeaf, 1.75, 0.12, 0.12, 0.88, 2.55, 0, ironCol);
        for (let p = 0; p < 5; p++) {
          addThemeBox(leftLeaf, 0.09, 2.75 - (p === 3 ? 0.8 : 0), 0.09, 0.18 + p * 0.36, 1.4, 0, p % 2 === 0 ? ironCol : rustCol);
        }
        unit.add(leftLeaf);
        // Right gate leaf snapped & lying collapsed on the dirt
        const fallenLeaf = addThemeBox(unit, 1.7, 0.12, 1.8, 1.45, 0.08, 1.15, rustCol);
        fallenLeaf.rotation.y = -0.35;
      } else {
        // Stone gate pillar (standing or snapped/toppled)
        if (seg.style === 'fallen_pillar') {
          addThemeBox(unit, 0.82, 0.95, 0.82, -arcChord * 0.45, 0.48, 0, stoneCol);
          const fallenStone = addThemeBox(unit, 0.72, 0.72, 1.65, -arcChord * 0.3, 0.36, 0.95, stoneCap);
          fallenStone.rotation.y = 0.44;
        } else {
          addThemeBox(unit, 0.82, seg.pillarHeight, 0.82, -arcChord * 0.45, seg.pillarHeight * 0.5, 0, stoneCol);
          addThemeBox(unit, 0.98, 0.24, 0.98, -arcChord * 0.45, seg.pillarHeight + 0.12, 0, stoneCap);
          addThemeBox(unit, 0.14, 0.42, 0.14, -arcChord * 0.45, seg.pillarHeight + 0.42, 0, ironCol);
        }

        // Low crumbling cemetery stone curb wall along circumference
        if (seg.style !== 'shattered_gap') {
          addThemeBox(unit, arcChord * 0.92, 0.46, 0.42, 0, 0.23, 0, stoneCol);
        } else {
          // Breached gap with scattered stone rubble
          addThemeBox(unit, arcChord * 0.28, 0.38, 0.42, -arcChord * 0.32, 0.19, 0, stoneCol);
          addThemeBox(unit, arcChord * 0.24, 0.32, 0.4, arcChord * 0.3, 0.16, 0.1, stoneCol);
          addThemeBox(unit, 0.52, 0.24, 0.44, 0.1, 0.12, 0.45, stoneCap);
        }

        // Broken wrought-iron cemetery pickets & rails
        const picketCount = 6;
        const rail =
          seg.style === 'shattered_gap'
            ? null
            : addThemeBox(unit, arcChord * 0.88, 0.1, 0.1, 0, 1.72, 0, seg.style === 'bent_bars' ? rustCol : ironCol);
        if (rail && seg.style === 'bent_bars') {
          rail.rotation.z = 0.08;
        }
        for (let p = 0; p < picketCount; p++) {
          const px = -arcChord * 0.36 + (p / (picketCount - 1)) * arcChord * 0.72;
          if (seg.style === 'shattered_gap' && p >= 2 && p <= 4) continue;
          const brokenShort = (seg.style === 'bent_bars' && p % 2 === 0) || (seg.style === 'fallen_pillar' && p < 3);
          const barH = brokenShort ? 1.15 : 1.98;
          const bar = addThemeBox(unit, 0.08, barH, 0.08, px, 0.46 + barH * 0.5, 0, p % 3 === 0 ? rustCol : ironCol);
          if (seg.style === 'bent_bars') {
            bar.rotation.z = (p % 2 === 0 ? 1 : -1) * 0.14;
            bar.rotation.x = 0.08;
          }
        }
      }

      parent.add(unit);
    }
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
    } else if (event === 'two_headed_ogre') {
      // Goblin Camp Special Event Scenery: Twin-Skull Cyclops Ogre Totem Pillars & Blazing War-Pits!
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.25;
        const r = this.arenaRadius + 3.4;
        const totem = new THREE.Group();
        totem.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
        totem.lookAt(0, 0, 0);
        addThemeBox(totem, 2.4, 0.9, 2.4, 0, 0.45, 0, 0x3b2c20);
        addThemeBox(totem, 1.0, 5.2, 1.0, 0, 3.2, 0, 0x523925);
        // Twin carved cyclops skulls crowning each war totem
        for (const sx of [-0.65, 0.65]) {
          addThemeBox(totem, 0.9, 0.9, 0.9, sx, 5.8, 0.15, PALETTE.bone);
          addThemeBox(totem, 0.34, 0.28, 0.14, sx, 5.85, 0.62, 0xff6b24, 0xff6b24, 2.3);
        }
        this.themeGroup.add(totem);
      }
      this.buildAmbientParticles('ember', 34);
    } else if (event === 'hill_giant_king') {
      // Mountain Special Event Scenery: Towering Giant Crag Monoliths & Planted Greatclub War-Cairns!
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.5;
        const r = this.arenaRadius + 4.2;
        const cairn = new THREE.Group();
        cairn.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
        cairn.lookAt(0, 0, 0);
        addThemeBox(cairn, 4.2, 2.4, 3.6, 0, 1.2, 0, 0x5a616d);
        addThemeBox(cairn, 2.8, 5.4 + (i % 2) * 1.8, 2.6, 0, 4.4, -0.2, 0x6f7683);
        // Giant timber war-club planted into the cairn
        addThemeBox(cairn, 0.6, 4.8, 0.6, 1.3, 3.2, 0.6, 0x593d24);
        addThemeBox(cairn, 1.3, 2.0, 1.3, 1.3, 5.8, 0.6, 0x6c4c2f);
        this.themeGroup.add(cairn);
      }
      this.buildAmbientParticles('snow', 40);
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

    // Inner-rim Arcane Library Alcove Bookshelves & Stacked Tomes right along the sanctum border!
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.39;
      const r = this.arenaRadius + 1.05;
      const alcove = new THREE.Group();
      alcove.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      alcove.lookAt(0, 0, 0);
      addThemeBox(alcove, 3.6, 5.2, 1.05, 0, 2.6, -0.25, 0x241930);
      addThemeBox(alcove, 3.9, 0.34, 1.25, 0, 5.25, -0.15, 0x453559);
      for (let row = 0; row < 4; row++) {
        const sy = 0.85 + row * 1.1;
        addThemeBox(alcove, 3.35, 0.12, 0.96, 0, sy - 0.4, 0, 0x423026);
        for (let b = 0; b < 9; b++) {
          const bx = -1.4 + b * 0.35;
          const bh = 0.54 + ((i + row + b) % 3) * 0.12;
          addThemeBox(alcove, 0.25, bh, 0.56, bx, sy - 0.32 + bh * 0.5, 0.14, bookColors[(i * 5 + row + b) % bookColors.length]);
        }
      }
      // Stacked ancient grimoire column beside each inner library alcove
      addThemeBox(alcove, 0.72, 0.22, 0.56, -2.15, 0.11, 0.28, 0x7c1f29);
      addThemeBox(alcove, 0.64, 0.2, 0.5, -2.12, 0.32, 0.26, 0x2b3f73);
      addThemeBox(alcove, 0.56, 0.18, 0.44, -2.18, 0.51, 0.28, 0x8c6828, 0xc77dff, 0.35);
      this.themeGroup.add(alcove);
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

    // Single colossal Hollowed-Out Ancient Tree inside the Forest arena (physical barriers + choke points, mostly transparent when inside!)
    this.buildForestHollowAncientTree();

    // Unique Forest Set: Overgrown Old Temple Ruins (mossy broken columns, ruined archways & ancient sanctuary slabs)
    this.buildForestOldTempleRuins();
  }

  /**
   * Builds the colossal Hollowed-Out Ancient Forest Tree at FOREST_ANCIENT_TREE_SPEC:
   * - Thick gnarled curved bark walls creating real choke points & barriers
   * - Two wide arched root-openings allowing units & the player to enter the hollow trunk cavity
   * - Towering ancient boughs & canopy whose materials fade smoothly to mostly transparent (0.18) when the player steps inside!
   */
  private buildForestHollowAncientTree(): void {
    const spec = FOREST_ANCIENT_TREE_SPEC;
    const g = new THREE.Group();
    g.position.set(spec.centerX, 0, spec.centerZ);

    const makeFadeMat = (color: number, roughness = 0.92, emissive = 0x000000, emissiveIntensity = 0): THREE.MeshStandardMaterial => {
      const m = new THREE.MeshStandardMaterial({
        color,
        roughness,
        metalness: 0.05,
        flatShading: true,
        emissive,
        emissiveIntensity,
        transparent: false,
        opacity: 1,
      });
      this.ancientTreeFadeMats.push(m);
      return m;
    };

    const barkMat = makeFadeMat(0x3a281c);
    const barkDarkMat = makeFadeMat(0x281b12);
    const mossMat = makeFadeMat(0x2d5430);
    const leafDarkMat = makeFadeMat(0x1e3f23);
    const leafMidMat = makeFadeMat(0x2b562f);
    const leafBrightMat = makeFadeMat(0x386e39);

    // Mossy hollowed interior floor clearing inside the ancient trunk
    const hollowFloor = new THREE.Mesh(
      new THREE.CircleGeometry(spec.innerRadius + 0.35, 24),
      new THREE.MeshStandardMaterial({
        color: 0x223321,
        roughness: 0.96,
        flatShading: true,
      })
    );
    hollowFloor.rotation.x = -Math.PI / 2;
    hollowFloor.position.y = 0.03;
    g.add(hollowFloor);

    // Subtle glowing emerald life-rune ring inside the hollow trunk sanctuary
    const lifeRing = new THREE.Mesh(
      new THREE.RingGeometry(spec.innerRadius - 0.55, spec.innerRadius - 0.28, 28),
      new THREE.MeshBasicMaterial({
        color: 0x6ce882,
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    lifeRing.rotation.x = -Math.PI / 2;
    lifeRing.position.y = 0.04;
    g.add(lifeRing);

    const addTreePart = (
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.MeshStandardMaterial,
      rotY = 0
    ): void => {
      const m = new THREE.Mesh(sharedBoxGeo, mat);
      m.scale.set(w, h, d);
      m.position.set(x, y, z);
      m.rotation.y = rotY;
      m.castShadow = true;
      m.receiveShadow = true;
      g.add(m);
    };

    // Build curved ring of massive trunk wall segments, leaving two wide arched choke-point doorways open!
    const segCount = 24;
    const midR = (spec.innerRadius + spec.outerRadius) * 0.5;
    const wallThick = spec.outerRadius - spec.innerRadius;
    const segArcLen = (Math.PI * 2 * midR) / segCount + 0.45;
    for (let i = 0; i < segCount; i++) {
      const ang = (i / segCount) * Math.PI * 2 - Math.PI;
      const inDoorway = isAngleInAncientTreeDoorway(ang, spec);
      const sx = Math.cos(ang) * midR;
      const sz = Math.sin(ang) * midR;

      if (inDoorway) {
        // High arched overhead wooden lintel above each hollow entryway so it looks unmistakably hollowed out!
        addTreePart(wallThick * 0.95, 2.2, segArcLen, sx, 4.9, sz, barkDarkMat, -ang);
        addTreePart(wallThick * 0.72, 0.55, segArcLen * 0.9, sx, 6.1, sz, mossMat, -ang);
      } else {
        // Solid full-height gnarled ancient bark wall segment + flared outer root buttresses!
        const wallH = 6.2 + (i % 3) * 0.45;
        addTreePart(wallThick, wallH, segArcLen, sx, wallH * 0.5, sz, i % 2 === 0 ? barkMat : barkDarkMat, -ang);
        // Mossy patch hugging the bark
        addTreePart(wallThick + 0.25, 0.85, segArcLen * 0.65, sx, 1.4 + (i % 2) * 1.1, sz, mossMat, -ang);
        // Flared outer root buttress anchoring the barrier
        if (i % 2 === 0) {
          const rx = Math.cos(ang) * (spec.outerRadius + 0.65);
          const rz = Math.sin(ang) * (spec.outerRadius + 0.65);
          addTreePart(1.85, 1.35, 1.15, rx, 0.65, rz, barkDarkMat, -ang);
        }
      }
    }

    // Towering ancient canopy boughs & lush layered foliage crown (all fade smoothly to transparent when inside!)
    for (let b = 0; b < 6; b++) {
      const ba = (b / 6) * Math.PI * 2 + 0.25;
      const bx = Math.cos(ba) * (spec.outerRadius * 0.78);
      const bz = Math.sin(ba) * (spec.outerRadius * 0.78);
      addTreePart(4.6, 1.05, 1.35, bx, 6.3, bz, barkMat, -ba);
      addTreePart(5.6, 2.4, 5.2, Math.cos(ba) * (spec.outerRadius * 0.95), 7.6 + (b % 2) * 0.7, Math.sin(ba) * (spec.outerRadius * 0.95), b % 2 === 0 ? leafMidMat : leafDarkMat, ba);
    }
    // Central towering ancient crown
    addTreePart(9.8, 2.8, 9.6, 0, 8.6, 0, leafDarkMat, 0.3);
    addTreePart(7.4, 2.4, 7.2, 0.4, 10.6, -0.3, leafMidMat, -0.2);
    addTreePart(4.8, 1.9, 4.6, -0.3, 12.2, 0.2, leafBrightMat, 0.45);

    this.themeGroup.add(g);
  }

  /**
   * Smoothly fades the Hollowed-Out Ancient Forest Tree to mostly transparent (0.18) when the player
   * steps inside it, and back to solid opaque (1.0) once outside!
   */
  public updateAncientTreeTransparency(inside: boolean, dt: number): void {
    if (this.ancientTreeFadeMats.length === 0) return;
    const target = inside ? FOREST_ANCIENT_TREE_SPEC.insideOpacity : 1.0;
    const rate = Math.min(1, Math.max(0.05, dt * 8.5));
    const next = this.ancientTreeOpacity + (target - this.ancientTreeOpacity) * rate;
    if (Math.abs(next - this.ancientTreeOpacity) < 0.002 && Math.abs(target - next) < 0.004) {
      return;
    }
    this.ancientTreeOpacity = Math.abs(target - next) < 0.005 ? target : next;
    const isTrans = this.ancientTreeOpacity < 0.99;
    for (let i = 0; i < this.ancientTreeFadeMats.length; i++) {
      const m = this.ancientTreeFadeMats[i];
      m.opacity = this.ancientTreeOpacity;
      m.transparent = isTrans;
      m.depthWrite = !isTrans;
    }
  }

  private buildForestOldTempleRuins(): void {
    const ruinCount = 8;
    for (let i = 0; i < ruinCount; i++) {
      const a = (i / ruinCount) * Math.PI * 2 + 0.28;
      const r = this.arenaRadius + 2.2 + (i % 2) * 1.6;
      const ruin = new THREE.Group();
      ruin.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      ruin.lookAt(0, 0, 0);

      // Cracked stepped temple plinth
      addThemeBox(ruin, 5.2, 0.45, 3.4, 0, 0.22, 0, 0x454d46);
      addThemeBox(ruin, 4.4, 0.35, 2.7, 0, 0.6, 0, 0x525c53);

      if (i % 2 === 0) {
        // Broken weathered stone temple archway with hanging moss & vine strips
        addThemeBox(ruin, 0.95, 4.6, 0.95, -1.7, 2.9, 0, 0x5c665d);
        addThemeBox(ruin, 0.95, 3.8, 0.95, 1.7, 2.5, 0, 0x566057);
        addThemeBox(ruin, 4.5, 0.75, 1.2, -0.2, 5.3, 0, 0x4c544d);
        // Overgrown moss caps & drooping green vines
        addThemeBox(ruin, 3.2, 0.24, 1.28, -0.4, 5.74, 0, 0x2c5c2e);
        addThemeBox(ruin, 0.24, 2.1, 0.24, -1.2, 4.2, 0.56, 0x356e35);
        addThemeBox(ruin, 0.22, 1.6, 0.22, 1.25, 3.7, 0.54, 0x29572b);
        // Glowing ancient forest shrine rune inset
        addThemeBox(ruin, 0.55, 0.55, 0.16, -1.7, 2.5, 0.5, 0x7be088, 0x52c468, 1.1);
      } else {
        // Shattered temple colonnade + fallen toppled column drum
        addThemeBox(ruin, 0.85, 3.4, 0.85, -1.45, 2.3, -0.2, 0x58635a);
        addThemeBox(ruin, 0.85, 2.1, 0.85, 0.1, 1.65, -0.2, 0x505a52);
        addThemeBox(ruin, 0.85, 4.1, 0.85, 1.55, 2.65, -0.2, 0x5d695f);
        const fallen = addThemeBox(ruin, 2.4, 0.78, 0.78, -0.35, 1.08, 0.95, 0x4c554d);
        fallen.rotation.y = 0.32;
        addThemeBox(ruin, 1.5, 0.18, 0.84, -0.35, 1.5, 0.95, 0x2f6331);
      }

      this.themeGroup.add(ruin);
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

    // Unique Castle Set: Shattered Ancient Castle Ruins ringing the King's Castle courtyard!
    this.buildCastleRuinsSet(stoneMain, stoneTrim, windowGlow);
  }

  private buildCastleRuinsSet(stoneMain: number, stoneTrim: number, accentGlow: number): void {
    const count = CASTLE_RUINS_SET_SPEC.ruinClusterCount;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + 0.31;
      const r = this.arenaRadius + 3.4 + (i % 2) * 2.2;
      const ruin = new THREE.Group();
      ruin.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      ruin.lookAt(0, 0, 0);

      if (i < CASTLE_RUINS_SET_SPEC.brokenArchCount || i % 3 === 0) {
        // Shattered gothic castle ruin archway + crumbled masonry rubble
        addThemeBox(ruin, 1.2, 5.1, 1.2, -2.0, 2.55, 0, stoneMain);
        addThemeBox(ruin, 1.2, 3.3, 1.2, 2.0, 1.65, 0, stoneMain);
        const lintel = addThemeBox(ruin, 3.6, 0.85, 1.35, -0.75, 5.15, 0, stoneTrim);
        lintel.rotation.z = -0.14;
        addThemeBox(ruin, 1.6, 0.75, 1.2, 1.1, 0.38, 1.1, stoneTrim);
        addThemeBox(ruin, 0.95, 0.55, 0.95, -0.5, 0.28, 1.35, stoneMain);
      } else {
        // Crumbling crenelated ruin wall & toppled royal pillar
        addThemeBox(ruin, 4.6, 2.8, 1.25, 0, 1.4, -0.3, stoneMain);
        addThemeBox(ruin, 1.1, 1.1, 1.3, -1.6, 3.3, -0.3, stoneTrim);
        addThemeBox(ruin, 1.1, 0.7, 1.3, 0.9, 3.1, -0.3, stoneTrim);
        const toppled = addThemeBox(ruin, 2.9, 0.9, 0.9, 0.25, 0.45, 1.15, stoneTrim);
        toppled.rotation.y = 0.42;
        addThemeBox(ruin, 0.4, 0.9, 0.16, -1.2, 1.6, 0.36, accentGlow, accentGlow, 0.8);
      }
      this.themeGroup.add(ruin);
    }
  }

  /**
   * Unique Fire Set: Towering Volcanic Mountainside at the northern perimeter pouring a cascading
   * molten magma waterfall into a winding Magma River running directly through the playable arena!
   */
  private buildFireMagmaMountainsideSet(): void {
    const spec = getHarmfulTerrainChannelSpec('fire');
    if (!spec) return;

    const pts = sampleTerrainChannelWaypoints(spec, this.arenaRadius, 26);
    // Volcanic mountainside at the northern headwaters of the magma stream
    const head = pts[0];
    const mtn = new THREE.Group();
    mtn.position.set(head.x + 1.5, 0, head.z - 5.5);
    addThemeBox(mtn, 18.0, 7.5, 12.0, 0, 3.75, -2.5, 0x261614);
    addThemeBox(mtn, 13.5, 7.0, 9.2, -1.0, 9.2, -3.4, 0x301b17);
    addThemeBox(mtn, 8.4, 5.6, 6.4, -0.4, 14.5, -4.0, 0x3b2019);
    // Glowing volcanic crater rim & magma cascade rushing down the mountain slope!
    addThemeBox(mtn, 5.2, 1.1, 4.2, -0.4, 17.2, -3.5, 0xff5a18, 0xff5a18, 1.8);
    for (let s = 0; s < 5; s++) {
      const y = 14.8 - s * 3.1;
      const z = -1.4 + s * 2.1;
      const cascade = addThemeBox(mtn, 3.6 + s * 0.22, 3.5, 1.15, -0.6, y, z, 0xff5a18, 0xff8c24, 1.75);
      cascade.rotation.x = 0.56;
      const core = addThemeBox(mtn, 1.8, 3.3, 1.28, -0.6, y, z + 0.08, 0xffd652, 0xffc83d, 2.0);
      core.rotation.x = 0.56;
    }
    const mtnLight = new THREE.PointLight(0xff6b24, 38, 42, 1.4);
    mtnLight.position.set(0, 9.5, 3.5);
    mtn.add(mtnLight);
    this.fireLights.push(mtnLight);
    this.themeGroup.add(mtn);

    // Connected winding molten Magma River flowing through the arena
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const mx = (p0.x + p1.x) * 0.5;
      const mz = (p0.z + p1.z) * 0.5;
      const segLen = Math.hypot(p1.x - p0.x, p1.z - p0.z) + 0.45;
      const yaw = Math.atan2(p1.x - p0.x, p1.z - p0.z);

      const segGroup = new THREE.Group();
      segGroup.position.set(mx, 0.036, mz);
      segGroup.rotation.y = yaw;

      // Dark obsidian lava banks
      const bank = new THREE.Mesh(
        new THREE.PlaneGeometry(spec.halfWidth * 2.38, segLen),
        new THREE.MeshBasicMaterial({ color: 0x24100c, transparent: true, opacity: 0.88, side: THREE.DoubleSide, depthWrite: false })
      );
      bank.rotation.x = -Math.PI / 2;
      segGroup.add(bank);

      // Glowing molten magma stream
      const flow = new THREE.Mesh(
        new THREE.PlaneGeometry(spec.halfWidth * 1.92, segLen),
        new THREE.MeshBasicMaterial({ color: 0xff4d14, transparent: true, opacity: 0.84, side: THREE.DoubleSide, depthWrite: false })
      );
      flow.rotation.x = -Math.PI / 2;
      flow.position.y = 0.008;
      segGroup.add(flow);
      this.channelFlowMeshes.push({ mesh: flow, baseOpacity: 0.82, phase: i * 0.55, isMagma: true });

      // Bright yellow-gold hot current veins
      const core = new THREE.Mesh(
        new THREE.PlaneGeometry(spec.halfWidth * 0.72, segLen * 0.92),
        new THREE.MeshBasicMaterial({ color: 0xffd24c, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false })
      );
      core.rotation.x = -Math.PI / 2;
      core.position.y = 0.015;
      segGroup.add(core);

      // Low scorched basalt bank stones framing the magma stream
      if (i % 2 === 0 && p0.insideArena) {
        addThemeBox(segGroup, 0.65, 0.28, 0.75, -spec.halfWidth - 0.35, 0.14, 0, 0x2c1916);
        addThemeBox(segGroup, 0.62, 0.24, 0.72, spec.halfWidth + 0.35, 0.12, 0.25, 0x261513);
      }

      this.themeGroup.add(segGroup);
    }
  }

  /**
   * Unique Ice Set: Winding glistening Frozen River cutting directly through the playable arena,
   * framed by frosted snowbanks, cracked ice seams, and glacial river stones!
   */
  private buildIceFrozenRiverSet(): void {
    const spec = getHarmfulTerrainChannelSpec('ice');
    if (!spec) return;

    const pts = sampleTerrainChannelWaypoints(spec, this.arenaRadius, 26);
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const mx = (p0.x + p1.x) * 0.5;
      const mz = (p0.z + p1.z) * 0.5;
      const segLen = Math.hypot(p1.x - p0.x, p1.z - p0.z) + 0.45;
      const yaw = Math.atan2(p1.x - p0.x, p1.z - p0.z);

      const segGroup = new THREE.Group();
      segGroup.position.set(mx, 0.036, mz);
      segGroup.rotation.y = yaw;

      // Snowbank rim framing the frozen channel
      const snowRim = new THREE.Mesh(
        new THREE.PlaneGeometry(spec.halfWidth * 2.45, segLen),
        new THREE.MeshBasicMaterial({ color: 0xcbefff, transparent: true, opacity: 0.52, side: THREE.DoubleSide, depthWrite: false })
      );
      snowRim.rotation.x = -Math.PI / 2;
      segGroup.add(snowRim);

      // Deep translucent glacial river ice
      const iceSurface = new THREE.Mesh(
        new THREE.PlaneGeometry(spec.halfWidth * 1.96, segLen),
        new THREE.MeshBasicMaterial({ color: 0x3ec5f0, transparent: true, opacity: 0.76, side: THREE.DoubleSide, depthWrite: false })
      );
      iceSurface.rotation.x = -Math.PI / 2;
      iceSurface.position.y = 0.008;
      segGroup.add(iceSurface);
      this.channelFlowMeshes.push({ mesh: iceSurface, baseOpacity: 0.74, phase: i * 0.48, isMagma: false });

      // Specular crystalline frost streak down the middle of the frozen river
      const glint = new THREE.Mesh(
        new THREE.PlaneGeometry(spec.halfWidth * 0.65, segLen * 0.9),
        new THREE.MeshBasicMaterial({ color: 0xe6fbff, transparent: true, opacity: 0.54, side: THREE.DoubleSide, depthWrite: false })
      );
      glint.rotation.x = -Math.PI / 2;
      glint.position.y = 0.015;
      segGroup.add(glint);

      // Low frosted river boulders & snow-mounds along both banks
      if (i % 2 === 0 && p0.insideArena) {
        addThemeBox(segGroup, 0.72, 0.24, 0.82, -spec.halfWidth - 0.4, 0.12, 0, 0xd8f3ff);
        addThemeBox(segGroup, 0.65, 0.28, 0.74, spec.halfWidth + 0.42, 0.14, 0.2, 0x6cb8d9);
      }

      this.themeGroup.add(segGroup);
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

  /**
   * Adds delicate light snowfall & low-lying drifting frost mist puffs specifically for Ice levels.
   */
  private buildLightSnowEffect(): void {
    const lightGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
    const lightMat = new THREE.MeshBasicMaterial({
      color: 0xf4fcff,
      transparent: true,
      opacity: 0.58,
    });
    const span = ICE_LIGHT_SNOW_SPEC.driftSpeedMax - ICE_LIGHT_SNOW_SPEC.driftSpeedMin;

    for (let i = 0; i < ICE_LIGHT_SNOW_SPEC.lightFlakeCount; i++) {
      const mesh = new THREE.Mesh(lightGeo, lightMat);
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * (this.arenaRadius + 10);
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const y = Math.random() * 16;
      const s = 0.65 + (i % 4) * 0.25;
      mesh.scale.setScalar(s);
      mesh.position.set(x, y, z);
      this.themeGroup.add(mesh);

      this.ambientFlakes.push({
        mesh,
        x,
        y,
        z,
        vy: -(ICE_LIGHT_SNOW_SPEC.driftSpeedMin + Math.random() * span),
        driftPhase: Math.random() * Math.PI * 2,
      });
    }

    // Soft low-lying winter snow mist puffs skimming lightly above the frozen floor
    const mistGeo = new THREE.CircleGeometry(1.6, 8);
    const mistMat = new THREE.MeshBasicMaterial({
      color: 0xe4f9ff,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    for (let i = 0; i < ICE_LIGHT_SNOW_SPEC.mistPuffCount; i++) {
      const puff = new THREE.Mesh(mistGeo, mistMat);
      puff.rotation.x = -Math.PI / 2;
      const a = (i / ICE_LIGHT_SNOW_SPEC.mistPuffCount) * Math.PI * 2;
      const r = 4.5 + ((i * 17) % 24);
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      puff.position.set(x, 0.12 + (i % 3) * 0.08, z);
      puff.scale.setScalar(0.85 + (i % 4) * 0.35);
      this.themeGroup.add(puff);
      this.channelFlowMeshes.push({ mesh: puff, baseOpacity: 0.12, phase: i * 0.7, isMagma: false });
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

  public setCameraMode(mode: 'iso' | 'third_person'): void {
    this.cameraMode = mode;
    if (mode === 'third_person') {
      this.thirdPersonState = createDefaultThirdPersonState();
      this.applyCameraProjection();
    } else {
      this.thirdPersonSpringArmCheck = null;
      this.applyCameraProjection();
    }
  }

  public getActiveCamera(): THREE.Camera {
    return this.cameraMode === 'third_person' ? this.perspectiveCamera : this.camera;
  }

  public getCameraYaw(): number {
    return this.cameraMode === 'third_person'
      ? this.thirdPersonState.yaw
      : THIRD_PERSON_CAM_CONFIG.defaultYaw;
  }

  public orbitThirdPerson(deltaYaw: number, deltaPitch: number): void {
    if (this.cameraMode !== 'third_person') return;
    this.thirdPersonState.yaw -= deltaYaw;
    this.thirdPersonState.pitchOffset = Math.max(
      THIRD_PERSON_CAM_CONFIG.minPitchOffsetRad,
      Math.min(
        THIRD_PERSON_CAM_CONFIG.maxPitchOffsetRad,
        this.thirdPersonState.pitchOffset + deltaPitch
      )
    );
  }

  public resetThirdPersonOrbit(facingRad?: number): void {
    this.thirdPersonState.distance = THIRD_PERSON_CAM_CONFIG.defaultDistance;
    this.thirdPersonState.pitchOffset = 0;
    if (facingRad !== undefined) {
      this.thirdPersonState.yaw = facingRad + Math.PI;
    } else {
      this.thirdPersonState.yaw = THIRD_PERSON_CAM_CONFIG.defaultYaw;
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
    if (this.cameraMode === 'third_person') {
      const step = Math.sign(wheelDeltaY) * Math.min(2.6, Math.max(0.8, Math.abs(wheelDeltaY) * 0.018));
      this.thirdPersonState.distance = Math.max(
        THIRD_PERSON_CAM_CONFIG.minDistance,
        Math.min(THIRD_PERSON_CAM_CONFIG.maxDistance, this.thirdPersonState.distance + step)
      );
      return this.thirdPersonState.distance;
    }
    this.playerZoomFrustum = computeWheelZoomFrustum(this.playerZoomFrustum, wheelDeltaY);
    this.targetFrustumSize = this.playerZoomFrustum;
    return this.playerZoomFrustum;
  }

  public resetPlayerZoom(): number {
    if (this.cameraMode === 'third_person') {
      this.resetThirdPersonOrbit();
      return this.thirdPersonState.distance;
    }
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

    if (this.cameraMode === 'third_person') {
      const pose = computeThirdPersonCameraPose(
        this.camTarget.x,
        this.camTarget.z,
        this.thirdPersonState,
        this.thirdPersonSpringArmCheck ?? undefined
      );
      const pLerp = 1 - Math.exp(-12 * dt);
      this.perspectiveCamera.position.x += (pose.camX + sx - this.perspectiveCamera.position.x) * pLerp;
      this.perspectiveCamera.position.y += (pose.camY + sy - this.perspectiveCamera.position.y) * pLerp;
      this.perspectiveCamera.position.z += (pose.camZ - this.perspectiveCamera.position.z) * pLerp;
      this.perspectiveCamera.lookAt(pose.lookX, pose.lookY, pose.lookZ);
    }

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

    // Animate flowing Magma River / Lava Pools & shimmering Frozen River!
    if (this.channelFlowMeshes.length > 0) {
      for (let i = 0; i < this.channelFlowMeshes.length; i++) {
        const cf = this.channelFlowMeshes[i];
        const mat = cf.mesh.material as THREE.MeshBasicMaterial;
        const wave = Math.sin(this.elapsed * (cf.isMagma ? 4.2 : 2.3) - cf.phase);
        mat.opacity = Math.max(0.35, Math.min(0.95, cf.baseOpacity + wave * (cf.isMagma ? 0.14 : 0.1)));
      }
    }

    // Eerie blinking glowing eyes peering from the starting graveyard gravestones!
    if (this.graveyardEyes.length > 0) {
      for (let i = 0; i < this.graveyardEyes.length; i++) {
        const ge = this.graveyardEyes[i];
        const cycle = (this.elapsed * 0.55 + ge.phase) % 3.6;
        const blinking = cycle > 3.35 && cycle < 3.5;
        const pulse = 0.85 + Math.sin(this.elapsed * 3.1 + ge.phase) * 0.2;
        ge.group.scale.set(pulse, blinking ? 0.1 : pulse, 1);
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

    this.perspectiveCamera.aspect = aspect;
    this.perspectiveCamera.updateProjectionMatrix();
  }

  public worldToScreen(x: number, y: number, z: number): { sx: number; sy: number } {
    const v = new THREE.Vector3(x, y, z);
    v.project(this.getActiveCamera());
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
    raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.getActiveCamera());
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hit = new THREE.Vector3();
    raycaster.ray.intersectPlane(groundPlane, hit);
    return { x: hit.x, z: hit.z };
  }

  public isContextLost(): boolean {
    if (this.contextLost) return true;
    const gl = this.renderer.getContext?.();
    return Boolean(gl && typeof gl.isContextLost === 'function' && gl.isContextLost());
  }

  public render(): void {
    if (this.isContextLost()) return;
    this.renderer.render(this.scene, this.getActiveCamera());
  }

  public dispose(): void {
    this.detachContextRecovery();
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('orientationchange', this.handleResize);
    window.visualViewport?.removeEventListener('resize', this.handleResize);
  }

  public handleResize = (): void => {
    const { width, height } = this.getViewportDims();
    this.applyCameraProjection();
    this.renderer.setSize(width, height);
  };
}
