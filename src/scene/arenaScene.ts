import * as THREE from 'three';
import { buildEnvironmentProps, PALETTE } from '../art/voxelBuilder';

/**
 * Isometric Three.js Orthographic scene with Diablo II dark-fantasy lighting,
 * tiled cobblestone ground, ground aim reticle, bone shield ring, and spatial debug lines.
 */
export class ArenaScene {
  public readonly renderer: THREE.WebGLRenderer;
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.OrthographicCamera;
  public readonly arenaRadius = 32;

  // Isometric camera offset (classic 45° yaw, elevated pitch)
  private readonly camOffset = new THREE.Vector3(26, 31, 26);
  private readonly camTarget = new THREE.Vector3(0, 0, 0);
  private frustumSize = 25.5;
  private targetFrustumSize = 25.5;
  private shakeIntensity = 0;

  // Boss cutscene highlight beacon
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
      165
    );
    this.camera.position.copy(this.camOffset);
    this.camera.lookAt(this.camTarget);

    // Lighting: moody blue-grey moonlight + warm rim + deep shadow contrast
    const hemi = new THREE.HemisphereLight(0x6e7c99, 0x1b1518, 0.75);
    this.scene.add(hemi);

    const moonLight = new THREE.DirectionalLight(0xc2d0f0, 1.55);
    moonLight.position.set(22, 42, 16);
    moonLight.castShadow = true;
    moonLight.shadow.mapSize.set(2048, 2048);
    moonLight.shadow.camera.near = 2;
    moonLight.shadow.camera.far = 120;
    const d = 46;
    moonLight.shadow.camera.left = -d;
    moonLight.shadow.camera.right = d;
    moonLight.shadow.camera.top = d;
    moonLight.shadow.camera.bottom = -d;
    moonLight.shadow.bias = -0.0008;
    this.scene.add(moonLight);

    // Stark rim light from opposite angle for crisp voxel silhouettes
    const rimLight = new THREE.DirectionalLight(0x9a4c3b, 0.65);
    rimLight.position.set(-28, 18, -24);
    this.scene.add(rimLight);

    // Ground plane with procedural dark gothic cobblestone tile canvas texture
    const groundTex = this.createStoneTileTexture();
    groundTex.wrapS = THREE.RepeatWrapping;
    groundTex.wrapT = THREE.RepeatWrapping;
    groundTex.repeat.set(42, 42);

    const groundGeo = new THREE.PlaneGeometry(180, 180);
    const groundMat = new THREE.MeshStandardMaterial({
      map: groundTex,
      roughness: 0.95,
      metalness: 0.05,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Subtle arena boundary rune ring
    const borderRing = new THREE.Mesh(
      new THREE.RingGeometry(this.arenaRadius - 0.22, this.arenaRadius + 0.14, 80),
      new THREE.MeshBasicMaterial({
        color: 0x5c362c,
        transparent: true,
        opacity: 0.52,
        side: THREE.DoubleSide,
      })
    );
    borderRing.rotation.x = -Math.PI / 2;
    borderRing.position.y = 0.03;
    this.scene.add(borderRing);

    // Subtle spatial tile reference grid lines
    const gridHelper = new THREE.GridHelper(this.arenaRadius * 2, 26, 0x332d2b, 0x221f22);
    gridHelper.position.y = 0.015;
    const gridMats = Array.isArray(gridHelper.material) ? gridHelper.material : [gridHelper.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.25;
    });
    this.scene.add(gridHelper);

    // Modular environment props
    const env = buildEnvironmentProps(this.arenaRadius);
    this.scene.add(env.group);
    this.braziers = env.braziers;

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

    // Bone Shield orbiting shards group
    this.shieldGroup = new THREE.Group();
    this.shieldGroup.visible = false;
    const boneGeo = new THREE.BoxGeometry(0.16, 0.56, 0.12);
    const boneMat = new THREE.MeshStandardMaterial({
      color: PALETTE.bone,
      emissive: 0x3b6e58,
      emissiveIntensity: 0.9,
      flatShading: true,
    });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const shard = new THREE.Mesh(boneGeo, boneMat);
      shard.position.set(Math.cos(a) * 1.15, 0.95, Math.sin(a) * 1.15);
      shard.rotation.y = -a;
      shard.rotation.z = 0.25;
      this.shieldGroup.add(shard);
    }
    const shieldDome = new THREE.Mesh(
      new THREE.RingGeometry(0.95, 1.15, 24),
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

    // Debug group for spatial hash + target lines
    this.debugGroup = new THREE.Group();
    this.scene.add(this.debugGroup);

    // Cutscene highlight beacon (used for Boss Intro spotlight & Necromancer Flame Ascension)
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
  }

  private createStoneTileTexture(): THREE.CanvasTexture {
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#18161a';
    ctx.fillRect(0, 0, size, size);

    // Subtle gothic flagstone blocks with muted variation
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

      // Subtle weathered specks
      ctx.fillStyle = 'rgba(255,245,220,0.035)';
      ctx.fillRect(x + 6, y + 8, 12, 6);
      ctx.fillStyle = 'rgba(0,0,0,0.14)';
      ctx.fillRect(x + 34, y + 38, 14, 10);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.LinearMipMapLinearFilter;
    return tex;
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

    // Smooth camera follow
    const lerpFactor = 1 - Math.exp(-7.5 * dt);
    this.camTarget.x += (targetX - this.camTarget.x) * lerpFactor;
    this.camTarget.y += (targetY - this.camTarget.y) * lerpFactor;
    this.camTarget.z += (targetZ - this.camTarget.z) * lerpFactor;

    // Smooth orthographic zoom for boss intro & ascension cutscenes
    if (Math.abs(this.frustumSize - this.targetFrustumSize) > 0.02) {
      this.frustumSize += (this.targetFrustumSize - this.frustumSize) * (1 - Math.exp(-6.0 * dt));
      const aspect = window.innerWidth / window.innerHeight;
      this.camera.left = (-this.frustumSize * aspect) / 2;
      this.camera.right = (this.frustumSize * aspect) / 2;
      this.camera.top = this.frustumSize / 2;
      this.camera.bottom = -this.frustumSize / 2;
      this.camera.updateProjectionMatrix();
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

    // Subtle torch flicker on arena perimeter braziers
    for (let i = 0; i < this.braziers.length; i++) {
      this.braziers[i].intensity = 15 + Math.sin(this.elapsed * 7.3 + i * 2.1) * 2.8;
    }

    // Rotate reticle gently
    this.reticleRing.rotation.z = this.elapsed * 1.4;
  }

  public worldToScreen(x: number, y: number, z: number): { sx: number; sy: number } {
    const v = new THREE.Vector3(x, y, z);
    v.project(this.camera);
    return {
      sx: (v.x * 0.5 + 0.5) * window.innerWidth,
      sy: (-v.y * 0.5 + 0.5) * window.innerHeight,
    };
  }

  public screenToGround(clientX: number, clientY: number): { x: number; z: number } {
    const ndcX = (clientX / window.innerWidth) * 2 - 1;
    const ndcY = -(clientY / window.innerHeight) * 2 + 1;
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

  private handleResize = (): void => {
    const aspect = window.innerWidth / window.innerHeight;
    this.camera.left = (-this.frustumSize * aspect) / 2;
    this.camera.right = (this.frustumSize * aspect) / 2;
    this.camera.top = this.frustumSize / 2;
    this.camera.bottom = -this.frustumSize / 2;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  };
}
