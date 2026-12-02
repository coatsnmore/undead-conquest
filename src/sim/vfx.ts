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
}

interface TransientMesh {
  mesh: THREE.Object3D;
  life: number;
  maxLife: number;
  expandRate?: number;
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
      p.vy -= 14 * dt;
      p.x += p.vx * dt;
      p.y = Math.max(0.08, p.y + p.vy * dt);
      p.z += p.vz * dt;
      p.mesh.position.set(p.x, p.y, p.z);
      const s = Math.max(0.01, p.life / p.maxLife);
      p.mesh.scale.setScalar(s);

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
        (mat as THREE.MeshBasicMaterial).opacity = Math.max(0, 1 - progress);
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
