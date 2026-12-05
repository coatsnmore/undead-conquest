import * as THREE from 'three';

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  mesh: THREE.Mesh;
  gravity?: number;
  spinX?: number;
  spinY?: number;
  spinZ?: number;
  bounce?: boolean;
  fadeOpacity?: boolean;
}

export const TELEPORT_TRAIL_CONFIG = {
  fadeDurationSec: 1.0,
  particleCount: 22,
  showSolidLine: true,
  lineWidth: 0.26,
  lineOpacity: 0.18,
} as const;

/**
 * Computes the exact world midpoint, length, and Y-axis yaw for a flat XZ ribbon
 * whose local length lies along the Z axis (e.g. `PlaneGeometry(w, dist).rotateX(-Math.PI / 2)`).
 * Guarantees `(0, 0, ±length/2)` rotates directly onto `(toX, toZ)` and `(fromX, fromZ)` at every angle!
 */
export function computeTeleportStreakTransform(
  fromX: number,
  fromZ: number,
  toX: number,
  toZ: number
): { midX: number; midZ: number; length: number; yawY: number } {
  const dx = toX - fromX;
  const dz = toZ - fromZ;
  return {
    midX: (fromX + toX) * 0.5,
    midZ: (fromZ + toZ) * 0.5,
    length: Math.hypot(dx, dz),
    yawY: Math.atan2(dx, dz),
  };
}

export const CORPSE_EXPLOSION_VFX_CONFIG = {
  bloodDropletCount: 28,
  flyingBoneCount: 14,
  skullChunkCount: 3,
  bloodPoolLifeSec: 3.4,
} as const;

interface TransientMesh {
  mesh: THREE.Object3D;
  life: number;
  maxLife: number;
  expandRate?: number;
  baseOpacity?: number;
}

interface FloatingText {
  x: number;
  y: number;
  z: number;
  life: number;
  maxLife: number;
  el: HTMLDivElement;
}

const particleBoxGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
const boneShardGeo = new THREE.BoxGeometry(0.44, 0.09, 0.09);
const skullShardGeo = new THREE.BoxGeometry(0.24, 0.22, 0.22);
const bloodChunkGeo = new THREE.BoxGeometry(0.2, 0.16, 0.2);

/**
 * Procedural 3D particle bursts, shockwave rings, fire pillars, ice spires,
 * jagged lightning arcs, and screen-projected floating combat numbers.
 */
export class VfxSystem {
  private readonly particles: Particle[] = [];
  private readonly transients: TransientMesh[] = [];
  private readonly floatingTexts: FloatingText[] = [];

  constructor(
    private readonly scene: THREE.Scene,
    private readonly worldToScreen: (x: number, y: number, z: number) => { sx: number; sy: number },
    private readonly floatingLayer: HTMLElement
  ) {}

  public clear(): void {
    for (const pt of this.particles) this.scene.remove(pt.mesh);
    this.particles.length = 0;

    for (const tr of this.transients) this.scene.remove(tr.mesh);
    this.transients.length = 0;

    for (const ft of this.floatingTexts) ft.el.remove();
    this.floatingTexts.length = 0;
  }

  public spawnBurstParticles(
    x: number,
    y: number,
    z: number,
    color: number,
    count: number,
    speed: number
  ): void {
    const mat = new THREE.MeshBasicMaterial({ color });
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = (0.35 + Math.random() * 0.65) * speed;
      const mesh = new THREE.Mesh(particleBoxGeo, mat);
      mesh.position.set(x, y, z);
      this.scene.add(mesh);
      const maxLife = 0.28 + Math.random() * 0.28;
      this.particles.push({
        x,
        y,
        z,
        vx: Math.cos(a) * sp,
        vy: 1.8 + Math.random() * 3.8,
        vz: Math.sin(a) * sp,
        life: maxLife,
        maxLife,
        mesh,
      });
    }
  }

  public spawnRingVfx(x: number, z: number, radius: number, color: number, duration: number): void {
    const mesh = new THREE.Mesh(
      new THREE.RingGeometry(radius * 0.72, radius, 28),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.82,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.08, z);
    mesh.scale.setScalar(0.25);
    this.scene.add(mesh);
    this.transients.push({ mesh, life: duration, maxLife: duration, expandRate: 1 });
  }

  public spawnFirePillarVfx(
    x: number,
    z: number,
    radius: number,
    color = 0xff6b24,
    height = 4.2
  ): void {
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.55, radius, height, 8, 1, true),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    pillar.position.set(x, height / 2, z);
    this.scene.add(pillar);
    this.transients.push({ mesh: pillar, life: 0.4, maxLife: 0.4 });
  }

  /**
   * Volumetric 3D elemental breath stream from a dragon's jaws onto a target point,
   * paired with directional embers/crystals/sparks along the cone.
   */
  public spawnDragonBreathStream(
    fromX: number,
    fromY: number,
    fromZ: number,
    toX: number,
    toY: number,
    toZ: number,
    element: 'fire' | 'ice' | 'lightning'
  ): void {
    const start = new THREE.Vector3(fromX, fromY, fromZ);
    const end = new THREE.Vector3(toX, toY, toZ);
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = Math.max(0.8, dir.length());
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);

    const outerColor =
      element === 'ice' ? 0x6ec9f0 : element === 'lightning' ? 0xb78cff : 0xff5a18;
    const coreColor =
      element === 'ice' ? 0xe0fbff : element === 'lightning' ? 0xf5e8ff : 0xffe066;

    const up = new THREE.Vector3(0, 1, 0);
    const quat = new THREE.Quaternion().setFromUnitVectors(up, dir.clone().normalize());

    // Outer breath cone (narrow at jaws, wide engulfing target)
    const outerCone = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 0.24, len, 9, 1, true),
      new THREE.MeshBasicMaterial({
        color: outerColor,
        transparent: true,
        opacity: 0.68,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    outerCone.position.copy(mid);
    outerCone.quaternion.copy(quat);
    this.scene.add(outerCone);
    this.transients.push({ mesh: outerCone, life: 0.22, maxLife: 0.22 });

    // Bright hot inner beam
    const innerCone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.52, 0.12, len * 0.96, 7, 1, true),
      new THREE.MeshBasicMaterial({
        color: coreColor,
        transparent: true,
        opacity: 0.84,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    innerCone.position.copy(mid);
    innerCone.quaternion.copy(quat);
    this.scene.add(innerCone);
    this.transients.push({ mesh: innerCone, life: 0.18, maxLife: 0.18 });

    // Directional roasting particles blasted from jaws onto victim
    const normDir = dir.clone().normalize();
    const matA = new THREE.MeshBasicMaterial({ color: outerColor });
    const matB = new THREE.MeshBasicMaterial({ color: coreColor });
    for (let i = 0; i < 8; i++) {
      const frac = 0.15 + Math.random() * 0.85;
      const px = fromX + (toX - fromX) * frac + (Math.random() - 0.5) * 0.75 * frac;
      const py = Math.max(0.2, fromY + (toY - fromY) * frac + (Math.random() - 0.5) * 0.55);
      const pz = fromZ + (toZ - fromZ) * frac + (Math.random() - 0.5) * 0.75 * frac;
      const mesh = new THREE.Mesh(particleBoxGeo, i % 2 === 0 ? matA : matB);
      mesh.position.set(px, py, pz);
      this.scene.add(mesh);
      const speed = 5.5 + Math.random() * 5.5;
      const maxLife = 0.24 + Math.random() * 0.24;
      this.particles.push({
        x: px,
        y: py,
        z: pz,
        vx: normDir.x * speed + (Math.random() - 0.5) * 2.4,
        vy: 1.4 + Math.random() * 3.4,
        vz: normDir.z * speed + (Math.random() - 0.5) * 2.4,
        life: maxLife,
        maxLife,
        mesh,
      });
    }
  }

  /**
   * Wide 3D Breath of Fire / Elemental Cone attack VFX sprayed from a friendly dragon's jaws:
   * renders a ground-hugging glowing cone sector wedge matching the exact damage cone,
   * dual volumetric outer/inner 3D flame cones, and billowing forward embers across the full arc.
   */
  public spawnDragonBreathCone(
    mouthX: number,
    mouthY: number,
    mouthZ: number,
    facingRad: number,
    range: number,
    halfAngleRad: number,
    element: 'fire' | 'ice' | 'lightning' = 'fire'
  ): void {
    const outerColor =
      element === 'ice' ? 0x5ecfff : element === 'lightning' ? 0xb78cff : 0xff5a18;
    const midColor =
      element === 'ice' ? 0xa9ecff : element === 'lightning' ? 0x8af0ff : 0xff9a28;
    const coreColor =
      element === 'ice' ? 0xe8fcff : element === 'lightning' ? 0xf5e8ff : 0xffe46b;

    const fx = Math.sin(facingRad);
    const fz = Math.cos(facingRad);
    const tipX = mouthX + fx * range;
    const tipZ = mouthZ + fz * range;

    // 1. Ground-hugging luminous cone sector wedge built directly in XZ (exact match to damage cone)
    const segs = 12;
    const positions = new Float32Array(segs * 3 * 3);
    const innerR = 0.25;
    for (let i = 0; i < segs; i++) {
      const a0 = facingRad - halfAngleRad + (i / segs) * (halfAngleRad * 2);
      const a1 = facingRad - halfAngleRad + ((i + 1) / segs) * (halfAngleRad * 2);
      const base = i * 9;
      positions[base] = Math.sin(facingRad) * innerR;
      positions[base + 1] = 0;
      positions[base + 2] = Math.cos(facingRad) * innerR;

      positions[base + 3] = Math.sin(a0) * range;
      positions[base + 4] = 0;
      positions[base + 5] = Math.cos(a0) * range;

      positions[base + 6] = Math.sin(a1) * range;
      positions[base + 7] = 0;
      positions[base + 8] = Math.cos(a1) * range;
    }
    const sectorGeo = new THREE.BufferGeometry();
    sectorGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const sectorMesh = new THREE.Mesh(
      sectorGeo,
      new THREE.MeshBasicMaterial({
        color: outerColor,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    sectorMesh.position.set(mouthX, 0.14, mouthZ);
    this.scene.add(sectorMesh);
    this.transients.push({ mesh: sectorMesh, life: 0.28, maxLife: 0.28 });

    // 2. Wide volumetric 3D breath cone frustum from jaws flaring out across the cone width
    const start = new THREE.Vector3(mouthX, mouthY, mouthZ);
    const end = new THREE.Vector3(tipX, 0.58, tipZ);
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = Math.max(1.2, dir.length());
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize()
    );
    const farRadius = Math.max(1.8, Math.tan(halfAngleRad) * range * 0.62);

    const outerCone = new THREE.Mesh(
      new THREE.CylinderGeometry(farRadius, 0.3, len, 12, 1, true),
      new THREE.MeshBasicMaterial({
        color: outerColor,
        transparent: true,
        opacity: 0.54,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    outerCone.position.copy(mid);
    outerCone.quaternion.copy(quat);
    this.scene.add(outerCone);
    this.transients.push({ mesh: outerCone, life: 0.26, maxLife: 0.26 });

    const innerCone = new THREE.Mesh(
      new THREE.CylinderGeometry(farRadius * 0.48, 0.14, len * 0.94, 9, 1, true),
      new THREE.MeshBasicMaterial({
        color: coreColor,
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    innerCone.position.copy(mid);
    innerCone.quaternion.copy(quat);
    this.scene.add(innerCone);
    this.transients.push({ mesh: innerCone, life: 0.22, maxLife: 0.22 });

    // 3. Billowing directional flame/elemental particles fanned across the entire cone arc
    const matOuter = new THREE.MeshBasicMaterial({ color: outerColor });
    const matMid = new THREE.MeshBasicMaterial({ color: midColor });
    const matCore = new THREE.MeshBasicMaterial({ color: coreColor });
    for (let i = 0; i < 14; i++) {
      const spreadFrac = Math.random() * 2 - 1; // [-1, 1]
      const a = facingRad + spreadFrac * halfAngleRad * 0.96;
      const distFrac = 0.08 + Math.random() * 0.72;
      const px = mouthX + Math.sin(a) * range * distFrac;
      const pz = mouthZ + Math.cos(a) * range * distFrac;
      const py = Math.max(0.22, mouthY * (1 - distFrac * 0.72) + (Math.random() - 0.4) * 0.55);
      const mat = i % 3 === 0 ? matCore : i % 3 === 1 ? matMid : matOuter;
      const mesh = new THREE.Mesh(particleBoxGeo, mat);
      const baseScale = 1.15 + distFrac * 1.25;
      mesh.scale.setScalar(baseScale);
      mesh.position.set(px, py, pz);
      this.scene.add(mesh);
      const speed = 7.5 + Math.random() * 6.5;
      const maxLife = 0.22 + Math.random() * 0.2;
      this.particles.push({
        x: px,
        y: py,
        z: pz,
        vx: Math.sin(a) * speed,
        vy: 1.2 + Math.random() * 3.1,
        vz: Math.cos(a) * speed,
        life: maxLife,
        maxLife,
        mesh,
      });
    }
  }

  public spawnIceSpiresVfx(x: number, z: number, ringRadius: number, count: number): void {
    const spireGeo = new THREE.ConeGeometry(0.45, 2.6, 5);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const spire = new THREE.Mesh(
        spireGeo,
        new THREE.MeshBasicMaterial({
          color: 0xbef4ff,
          transparent: true,
          opacity: 0.85,
        })
      );
      spire.position.set(x + Math.cos(a) * ringRadius, 1.25, z + Math.sin(a) * ringRadius);
      spire.rotation.z = (Math.random() - 0.5) * 0.25;
      this.scene.add(spire);
      this.transients.push({ mesh: spire, life: 0.95, maxLife: 0.95 });
    }
  }

  public spawnLightningArc(
    x1: number,
    z1: number,
    x2: number,
    z2: number,
    color = 0x8af0ff,
    doubleFork = false
  ): void {
    const strands = doubleFork ? 2 : 1;
    for (let s = 0; s < strands; s++) {
      const pts: THREE.Vector3[] = [];
      const segments = doubleFork ? 7 : 6;
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const jitter = i === 0 || i === segments ? 0 : s === 0 ? 0.45 : 0.78;
        pts.push(
          new THREE.Vector3(
            x1 + (x2 - x1) * t + (Math.random() - 0.5) * jitter,
            0.95 + (Math.random() - 0.5) * 0.3,
            z1 + (z2 - z1) * t + (Math.random() - 0.5) * jitter
          )
        );
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: s === 0 ? color : 0xffffff,
        transparent: true,
        opacity: 1,
      });
      const line = new THREE.Line(geo, mat);
      this.scene.add(line);
      this.transients.push({ mesh: line, life: 0.26, maxLife: 0.26 });
    }
  }

  public spawnSkyLightningBolt(
    x: number,
    z: number,
    color = 0x8af0ff,
    fromY = 15,
    fromX = x,
    fromZ = z
  ): void {
    for (let s = 0; s < 2; s++) {
      const pts: THREE.Vector3[] = [];
      const segments = 7;
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const bx = fromX + (x - fromX) * t;
        const bz = fromZ + (z - fromZ) * t;
        const y = fromY * (1 - t);
        const jitter = i === 0 || i === segments ? 0 : s === 0 ? 0.55 : 0.9;
        pts.push(
          new THREE.Vector3(
            bx + (Math.random() - 0.5) * jitter,
            y,
            bz + (Math.random() - 0.5) * jitter
          )
        );
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: s === 0 ? color : 0xffffff,
        transparent: true,
        opacity: 1,
      });
      const line = new THREE.Line(geo, mat);
      this.scene.add(line);
      this.transients.push({ mesh: line, life: 0.32, maxLife: 0.32 });
    }
  }

  /**
   * Spawns a light, accurately aligned spectral streak + shimmering dashed particle trail
   * connecting a teleport's origin and destination that fades cleanly out after ~1 second!
   */
  public spawnTeleportTrail(
    fromX: number,
    fromZ: number,
    toX: number,
    toZ: number,
    primaryHex = 0x9b6eff,
    secondaryHex = 0x78e08f
  ): void {
    const count = TELEPORT_TRAIL_CONFIG.particleCount;
    const baseDur = TELEPORT_TRAIL_CONFIG.fadeDurationSec;
    const dx = toX - fromX;
    const dz = toZ - fromZ;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.25) return;

    // Light, ethereal spectral ribbon pre-laid flat along local Z so rotation.y aligns 100% with (dx, dz)!
    if (TELEPORT_TRAIL_CONFIG.showSolidLine) {
      const tr = computeTeleportStreakTransform(fromX, fromZ, toX, toZ);
      const streakGeo = new THREE.PlaneGeometry(TELEPORT_TRAIL_CONFIG.lineWidth, tr.length);
      streakGeo.rotateX(-Math.PI / 2);
      const streak = new THREE.Mesh(
        streakGeo,
        new THREE.MeshBasicMaterial({
          color: primaryHex,
          transparent: true,
          opacity: TELEPORT_TRAIL_CONFIG.lineOpacity,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      streak.rotation.y = tr.yawY;
      streak.position.set(tr.midX, 0.42, tr.midZ);
      this.scene.add(streak);
      this.transients.push({
        mesh: streak,
        life: baseDur,
        maxLife: baseDur,
        baseOpacity: TELEPORT_TRAIL_CONFIG.lineOpacity,
      });
    }

    // Shimmering dashed trail motes spaced along the path that drift slightly & fade over ~1s
    for (let i = 0; i < count; i++) {
      const t = i / Math.max(1, count - 1);
      const px = fromX + dx * t + (Math.random() - 0.5) * 0.45;
      const pz = fromZ + dz * t + (Math.random() - 0.5) * 0.45;
      const py = 0.48 + Math.sin(t * Math.PI) * 0.55 + (Math.random() - 0.5) * 0.28;
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? primaryHex : secondaryHex,
        transparent: true,
        opacity: 0.9,
      });
      const mesh = new THREE.Mesh(particleBoxGeo, mat);
      mesh.position.set(px, py, pz);
      mesh.scale.setScalar(0.85 + Math.random() * 0.55);
      this.scene.add(mesh);
      const life = baseDur * (0.85 + Math.random() * 0.3);
      this.particles.push({
        x: px,
        y: py,
        z: pz,
        vx: (Math.random() - 0.5) * 0.9,
        vy: 0.5 + Math.random() * 0.55,
        vz: (Math.random() - 0.5) * 0.9,
        life,
        maxLife: life,
        mesh,
        gravity: 0.5,
        spinX: (Math.random() - 0.5) * 4,
        spinY: (Math.random() - 0.5) * 5,
        fadeOpacity: true,
      });
    }
  }

  /**
   * Visceral Corpse Explosion VFX: detonates a corpse with crimson blood spray, meat chunks,
   * spinning 3D femur/rib bones & skull shards bouncing across the battlefield, plus a lingering blood pool!
   */
  public spawnCorpseExplosionVfx(x: number, z: number, blastRadius: number): void {
    // 1. Expanding dark crimson ground blood splatter pool
    const pool = new THREE.Mesh(
      new THREE.CircleGeometry(Math.min(2.8, blastRadius * 0.36), 14),
      new THREE.MeshBasicMaterial({
        color: 0x7a0d16,
        transparent: true,
        opacity: 0.68,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(x, 0.045, z);
    this.scene.add(pool);
    this.transients.push({
      mesh: pool,
      life: CORPSE_EXPLOSION_VFX_CONFIG.bloodPoolLifeSec,
      maxLife: CORPSE_EXPLOSION_VFX_CONFIG.bloodPoolLifeSec,
    });

    // 2. Splattering arterial blood droplets & dark viscera flying everywhere
    const bloodCols = [0xd91c24, 0xa8111b, 0x730c14, 0xff3b3b];
    for (let i = 0; i < CORPSE_EXPLOSION_VFX_CONFIG.bloodDropletCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 2.8 + Math.random() * 7.8;
      const mat = new THREE.MeshBasicMaterial({
        color: bloodCols[i % bloodCols.length],
        transparent: true,
        opacity: 0.94,
      });
      const mesh = new THREE.Mesh(i % 3 === 0 ? bloodChunkGeo : particleBoxGeo, mat);
      mesh.position.set(x, 0.35, z);
      this.scene.add(mesh);
      const maxLife = 0.55 + Math.random() * 0.5;
      this.particles.push({
        x,
        y: 0.35,
        z,
        vx: Math.cos(a) * sp,
        vy: 3.4 + Math.random() * 5.8,
        vz: Math.sin(a) * sp,
        life: maxLife,
        maxLife,
        mesh,
        gravity: 15.5,
        spinX: (Math.random() - 0.5) * 9,
        spinY: (Math.random() - 0.5) * 9,
        bounce: true,
        fadeOpacity: true,
      });
    }

    // 3. Tumbling 3D bleached bones (femurs/ribs) & skull chunks spinning & bouncing everywhere!
    const totalBones =
      CORPSE_EXPLOSION_VFX_CONFIG.flyingBoneCount + CORPSE_EXPLOSION_VFX_CONFIG.skullChunkCount;
    for (let i = 0; i < totalBones; i++) {
      const isSkull = i >= CORPSE_EXPLOSION_VFX_CONFIG.flyingBoneCount;
      const a = (i / totalBones) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
      const sp = 3.2 + Math.random() * 6.8;
      const mat = new THREE.MeshBasicMaterial({
        color: isSkull ? 0xe8e0cf : i % 2 === 0 ? 0xd9d2c5 : 0xc2b8a3,
        transparent: true,
        opacity: 0.96,
      });
      const mesh = new THREE.Mesh(isSkull ? skullShardGeo : boneShardGeo, mat);
      mesh.position.set(x, 0.42, z);
      this.scene.add(mesh);
      const maxLife = 0.85 + Math.random() * 0.55;
      this.particles.push({
        x,
        y: 0.42,
        z,
        vx: Math.cos(a) * sp,
        vy: 4.5 + Math.random() * 5.2,
        vz: Math.sin(a) * sp,
        life: maxLife,
        maxLife,
        mesh,
        gravity: 16.0,
        spinX: (Math.random() - 0.5) * 14,
        spinY: (Math.random() - 0.5) * 12,
        spinZ: (Math.random() - 0.5) * 14,
        bounce: true,
        fadeOpacity: true,
      });
    }
  }

  /**
   * Wide sweeping cone-shaped shockwave VFX for the Hill Giant King's colossal greatclub swing!
   * Renders a glowing ground-hugging cone sector wedge oriented along `facingRad` plus sweeping dust & rock arcs.
   */
  public spawnClubSweepConeVfx(
    x: number,
    z: number,
    facingRad: number,
    range: number,
    halfAngleRad: number,
    primaryHex = 0xe2cba0,
    dustHex = 0x8b7d6b
  ): void {
    const sweepSpan = halfAngleRad * 2;
    // CircleGeometry lies in XY; rotateX(-PI/2) maps local +X -> world +X and local +Y -> world -Z.
    // Facing dir is (sin(facing), cos(facing)), which corresponds to angle atan2(-cos(facing), sin(facing)) = facing - PI/2 in XY!
    const centerTheta = Math.atan2(-Math.cos(facingRad), Math.sin(facingRad));
    const coneGeo = new THREE.CircleGeometry(range, 22, centerTheta - halfAngleRad, sweepSpan);
    coneGeo.rotateX(-Math.PI / 2);
    const coneMat = new THREE.MeshBasicMaterial({
      color: primaryHex,
      transparent: true,
      opacity: 0.44,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const coneMesh = new THREE.Mesh(coneGeo, coneMat);
    coneMesh.position.set(x, 0.08, z);
    this.scene.add(coneMesh);
    this.transients.push({ mesh: coneMesh, life: 0.52, maxLife: 0.52, baseOpacity: 0.44 });

    // Outer sweeping shockwave arc rim
    const arcGeo = new THREE.RingGeometry(
      Math.max(0.4, range - 0.75),
      range + 0.15,
      22,
      1,
      centerTheta - halfAngleRad,
      sweepSpan
    );
    arcGeo.rotateX(-Math.PI / 2);
    const arcMat = new THREE.MeshBasicMaterial({
      color: 0xffe4a3,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const arcMesh = new THREE.Mesh(arcGeo, arcMat);
    arcMesh.position.set(x, 0.12, z);
    this.scene.add(arcMesh);
    this.transients.push({ mesh: arcMesh, life: 0.46, maxLife: 0.46, baseOpacity: 0.72 });

    // Sweeping boulders & dust clods blasting across the cone arc
    const clodCount = 18;
    for (let i = 0; i < clodCount; i++) {
      const t = i / Math.max(1, clodCount - 1);
      const a = facingRad - halfAngleRad + t * sweepSpan;
      const dist = range * (0.35 + Math.random() * 0.65);
      const px = x + Math.sin(a) * dist;
      const pz = z + Math.cos(a) * dist;
      const mat = new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? primaryHex : dustHex,
        transparent: true,
        opacity: 0.9,
      });
      const mesh = new THREE.Mesh(bloodChunkGeo, mat);
      mesh.position.set(px, 0.3, pz);
      mesh.scale.setScalar(1.25 + Math.random() * 0.9);
      this.scene.add(mesh);
      const life = 0.55 + Math.random() * 0.35;
      this.particles.push({
        x: px,
        y: 0.3,
        z: pz,
        vx: Math.sin(a) * (3.2 + Math.random() * 3.8),
        vy: 3.4 + Math.random() * 3.8,
        vz: Math.cos(a) * (3.2 + Math.random() * 3.8),
        life,
        maxLife: life,
        mesh,
        gravity: 13.5,
        spinX: (Math.random() - 0.5) * 10,
        spinY: (Math.random() - 0.5) * 10,
        bounce: true,
        fadeOpacity: true,
      });
    }
  }

  public spawnFloatText(x: number, y: number, z: number, text: string, color: string): void {
    if (this.floatingTexts.length > 42) return;
    const el = document.createElement('div');
    el.className = 'float-text';
    el.textContent = text;
    el.style.color = color;
    this.floatingLayer.appendChild(el);
    this.floatingTexts.push({ x, y, z, life: 0.72, maxLife: 0.72, el });
  }

  public updateParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      const grav = p.gravity ?? 14;
      p.vy -= grav * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.y < 0.08) {
        p.y = 0.08;
        if (p.bounce && Math.abs(p.vy) > 1.2) {
          p.vy = -p.vy * 0.38;
          p.vx *= 0.62;
          p.vz *= 0.62;
        } else {
          p.vy = 0;
          if (p.bounce) {
            p.vx *= 0.8;
            p.vz *= 0.8;
          }
        }
      }
      p.z += p.vz * dt;
      p.mesh.position.set(p.x, p.y, p.z);
      if (p.spinX) p.mesh.rotation.x += p.spinX * dt;
      if (p.spinY) p.mesh.rotation.y += p.spinY * dt;
      if (p.spinZ) p.mesh.rotation.z += p.spinZ * dt;

      const ratio = Math.max(0.01, p.life / p.maxLife);
      if (p.fadeOpacity) {
        const mat = p.mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = Math.max(0, ratio);
        p.mesh.scale.setScalar(0.45 + ratio * 0.55);
      } else {
        p.mesh.scale.setScalar(ratio);
      }

      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        this.particles.splice(i, 1);
      }
    }
  }

  public updateTransients(dt: number): void {
    for (let i = this.transients.length - 1; i >= 0; i--) {
      const tr = this.transients[i];
      tr.life -= dt;
      const progress = 1 - Math.max(0, tr.life / tr.maxLife);

      if (tr.expandRate) {
        const s = 0.25 + progress * 0.85;
        tr.mesh.scale.set(s, s, 1);
      }

      const mat = (tr.mesh as THREE.Mesh).material as THREE.Material | undefined;
      if (mat && 'opacity' in mat) {
        (mat as THREE.MeshBasicMaterial).opacity = Math.max(0, (1 - progress) * (tr.baseOpacity ?? 1));
      }

      if (tr.life <= 0) {
        this.scene.remove(tr.mesh);
        this.transients.splice(i, 1);
      }
    }
  }

  public updateFloatingTexts(dt: number): void {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life -= dt;
      ft.y += dt * 1.45;
      const { sx, sy } = this.worldToScreen(ft.x, ft.y, ft.z);
      ft.el.style.left = `${sx}px`;
      ft.el.style.top = `${sy}px`;
      ft.el.style.opacity = `${Math.max(0, ft.life / ft.maxLife)}`;

      if (ft.life <= 0) {
        ft.el.remove();
        this.floatingTexts.splice(i, 1);
      }
    }
  }

  public updateAll(dt: number): void {
    this.updateParticles(dt);
    this.updateTransients(dt);
    this.updateFloatingTexts(dt);
  }
}
