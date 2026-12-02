import * as THREE from 'three';
import type { ArenaScene, ArenaTheme } from '../scene/arenaScene';
import type { Faction, Unit, UnitKind } from '../types';
import { sound } from './audio';
import { pickOverheadCloudStrikeTargets } from './hordeRules';
import type { VfxSystem } from './vfx';

/**
 * Environmental hazard balance profile:
 * Hazards are high-impact, larger, and deadlier, but occur on rarer intervals
 * so each strike feels like a dramatic battlefield event rather than constant spam.
 */
export const HAZARD_TUNING = {
  initialDelaySec: 12.5,
  ice: {
    cooldownMin: 20.0,
    cooldownRange: 6.0,
    halfLength: 25.0,
    halfWidth: 4.6,
    baseDamage: 18,
    chillDuration: 4.4,
  },
  fire: {
    cooldownMin: 14.5,
    cooldownRange: 5.0,
    radius: 4.2,
    delay: 1.65,
    baseDamage: 36,
    patchRadius: 3.6,
    patchLife: 9.0,
  },
  temple: {
    cooldownMin: 18.0,
    cooldownRange: 5.5,
    hitRadius: 3.9,
    baseDamage: 25,
  },
  lightning: {
    cooldownMin: 16.5,
    cooldownRange: 5.0,
    radius: 4.1,
    delay: 2.25,
    baseDamage: 38,
    knockbackDist: 3.8,
    cloudBoltInitialDelay: 4.5,
    cloudBoltCooldownMin: 5.5,
    cloudBoltCooldownRange: 3.0,
    cloudBoltRadius: 3.3,
    cloudBoltDelay: 1.85,
    cloudBoltDamage: 30,
  },
} as const;

interface TelegraphAoE {
  x: number;
  z: number;
  radius: number;
  delay: number;
  age: number;
  damage: number;
  faction: Faction;
  color: number;
  mesh: THREE.Group;
  fillMesh: THREE.Mesh;
  hazardKind?: 'fireball' | 'lightning';
  meteorMesh?: THREE.Mesh;
  forecastBeamMesh?: THREE.Mesh;
  cloudHeight?: number;
  cloudIndex?: number;
  sourceLabel?: string;
}

interface SweepingBlizzard {
  x: number;
  z: number;
  vx: number;
  vz: number;
  angle: number;
  halfLength: number;
  halfWidth: number;
  life: number;
  maxLife: number;
  tickTimer: number;
  damage: number;
  mesh: THREE.Group;
}

interface ArcaneSpiral {
  centerX: number;
  centerZ: number;
  angle: number;
  radius: number;
  radialSpeed: number;
  angularSpeed: number;
  hitRadius: number;
  life: number;
  maxLife: number;
  tickTimer: number;
  damage: number;
  mesh: THREE.Group;
}

interface BurningPatch {
  x: number;
  z: number;
  radius: number;
  isBuildingBlaze: boolean;
  life: number;
  maxLife: number;
  tickTimer: number;
  mesh: THREE.Group;
  phase: number;
}

export interface HazardHost {
  queryRadius: (x: number, z: number, radius: number) => Unit[];
  getUnits: () => readonly Unit[];
  damageUnit: (target: Unit, rawDamage: number, colorOverride?: string, sourceLabel?: string) => void;
  spawnForestBear: (x: number, z: number) => void;
  countKind: (kind: UnitKind) => number;
  onBanner: (text: string) => void;
}

/**
 * Manages telegraphed boss/enemy AoE attacks AND thematic town environmental hazards:
 * - ice: sweeping blizzard wall
 * - fire: raining fireballs
 * - temple: twisting arcane spirals
 * - lightning: sky-to-ground storm bolts
 * - forest: wild Dire Forest Bear mini-boss
 */
export class HazardSystem {
  private readonly telegraphs: TelegraphAoE[] = [];
  private readonly sweepingBlizzards: SweepingBlizzard[] = [];
  private readonly arcaneSpirals: ArcaneSpiral[] = [];
  private readonly burningPatches: BurningPatch[] = [];

  private activeTheme: ArenaTheme = 'default';
  private hazardTimer: number = HAZARD_TUNING.initialDelaySec;
  private cloudBoltTimer: number = HAZARD_TUNING.lightning.cloudBoltInitialDelay;
  private bearSpawnsDone = 0;

  constructor(
    private readonly arena: ArenaScene,
    private readonly vfx: VfxSystem,
    private readonly host: HazardHost
  ) { }

  public reset(theme: ArenaTheme): void {
    this.clear();
    this.activeTheme = theme;
    this.hazardTimer = HAZARD_TUNING.initialDelaySec;
    this.cloudBoltTimer = HAZARD_TUNING.lightning.cloudBoltInitialDelay;
    this.bearSpawnsDone = 0;
  }

  public clear(): void {
    for (const t of this.telegraphs) this.arena.scene.remove(t.mesh);
    this.telegraphs.length = 0;

    for (const b of this.sweepingBlizzards) this.arena.scene.remove(b.mesh);
    this.sweepingBlizzards.length = 0;

    for (const sp of this.arcaneSpirals) this.arena.scene.remove(sp.mesh);
    this.arcaneSpirals.length = 0;

    for (const bp of this.burningPatches) this.arena.scene.remove(bp.mesh);
    this.burningPatches.length = 0;
  }

  public spawnTelegraphAoE(
    x: number,
    z: number,
    radius: number,
    delay: number,
    damage: number,
    faction: Faction,
    color: number,
    hazardKind?: 'fireball' | 'lightning',
    sourceLabel?: string,
    cloudMeta?: { cloudHeight: number; cloudIndex: number }
  ): void {
    const group = new THREE.Group();
    group.position.set(x, 0.05, z);

    const border = new THREE.Mesh(
      new THREE.RingGeometry(radius - 0.14, radius, 28),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    border.rotation.x = -Math.PI / 2;
    group.add(border);

    const fillMesh = new THREE.Mesh(
      new THREE.CircleGeometry(radius, 28),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.25,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    fillMesh.rotation.x = -Math.PI / 2;
    fillMesh.scale.setScalar(0.05);
    group.add(fillMesh);

    let meteorMesh: THREE.Mesh | undefined;
    let forecastBeamMesh: THREE.Mesh | undefined;
    if (hazardKind === 'fireball') {
      const mSize = radius >= 3.5 ? 1.65 : 0.95;
      meteorMesh = new THREE.Mesh(
        new THREE.BoxGeometry(mSize, mSize, mSize),
        new THREE.MeshBasicMaterial({ color: 0xff6b24 })
      );
      meteorMesh.position.set(0, 16, 0);
      group.add(meteorMesh);
    } else if (hazardKind === 'lightning' && cloudMeta) {
      // Glowing vertical charge tether connecting the overhead storm cloud directly to the forecasted ground zone!
      const h = Math.max(6, cloudMeta.cloudHeight);
      forecastBeamMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.34, h, 8, 1, true),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.18,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      forecastBeamMesh.position.set(0, h * 0.5, 0);
      group.add(forecastBeamMesh);
      this.arena.pulseStormCloud(cloudMeta.cloudIndex, 52);
    }

    this.arena.scene.add(group);
    this.telegraphs.push({
      x,
      z,
      radius,
      delay,
      age: 0,
      damage,
      faction,
      color,
      mesh: group,
      fillMesh,
      hazardKind,
      meteorMesh,
      forecastBeamMesh,
      cloudHeight: cloudMeta?.cloudHeight,
      cloudIndex: cloudMeta?.cloudIndex,
      sourceLabel,
    });
  }

  public getActiveTelegraphsSnapshot(): Array<{
    x: number;
    z: number;
    radius: number;
    progress: number;
    color: number;
  }> {
    return this.telegraphs.map((t) => ({
      x: t.x,
      z: t.z,
      radius: t.radius,
      progress: Math.min(1, t.age / Math.max(0.05, t.delay)),
      color: t.color,
    }));
  }

  public tickSpawner(
    dt: number,
    ctx: { waveIndex: number; totalWaves: number; battleElapsed: number; realmLevel: number }
  ): void {
    const theme = this.activeTheme;
    if (theme === 'default' || theme === 'neutral' || theme === 'mountain') return;

    const hazardScale = 1 + (Math.max(1, ctx.realmLevel) - 1) * 0.14;

    if (theme === 'forest') {
      const shouldSpawnFirst =
        this.bearSpawnsDone === 0 && (ctx.waveIndex >= 2 || ctx.battleElapsed >= 13);
      const shouldSpawnSecond =
        this.bearSpawnsDone === 1 &&
        ctx.totalWaves >= 4 &&
        ctx.waveIndex >= 4 &&
        this.host.countKind('bear') === 0;
      if (shouldSpawnFirst || shouldSpawnSecond) {
        this.bearSpawnsDone++;
        const a = Math.random() * Math.PI * 2;
        const r = this.arena.arenaRadius + 6.5;
        this.host.spawnForestBear(Math.cos(a) * r, Math.sin(a) * r);
        sound.playBearRoar();
        this.arena.addShake(0.35);
        this.host.onBanner('WILD DIRE BEAR CHARGES INTO THE CLEARING!');
      }
      return;
    }

    // Lightning towns: overhead storm clouds periodically forecast and drop lightning bolts directly underneath them!
    if (theme === 'lightning') {
      this.cloudBoltTimer -= dt;
      if (this.cloudBoltTimer <= 0) {
        this.cloudBoltTimer =
          HAZARD_TUNING.lightning.cloudBoltCooldownMin +
          Math.random() * HAZARD_TUNING.lightning.cloudBoltCooldownRange;
        const overheadClouds = this.arena.getOverheadStormCloudPositions();
        const strikes = pickOverheadCloudStrikeTargets(
          overheadClouds,
          this.arena.arenaRadius,
          1 + (Math.random() < 0.55 ? 1 : 0)
        );
        for (let k = 0; k < strikes.length; k++) {
          const c = strikes[k];
          this.spawnTelegraphAoE(
            c.x,
            c.z,
            HAZARD_TUNING.lightning.cloudBoltRadius,
            HAZARD_TUNING.lightning.cloudBoltDelay + k * 0.25,
            Math.round(HAZARD_TUNING.lightning.cloudBoltDamage * hazardScale),
            'wild',
            0x8af0ff,
            'lightning',
            'Storm Cloud Lightning',
            { cloudHeight: c.y, cloudIndex: c.index }
          );
        }
      }
    }

    this.hazardTimer -= dt;
    if (this.hazardTimer > 0) return;

    const effectiveTheme =
      theme === 'omni'
        ? (['fire', 'ice', 'lightning'] as const)[Math.floor(Math.random() * 3)]
        : theme;

    if (effectiveTheme === 'ice') {
      this.hazardTimer = HAZARD_TUNING.ice.cooldownMin + Math.random() * HAZARD_TUNING.ice.cooldownRange;
      this.spawnSweepingBlizzard(Math.round(HAZARD_TUNING.ice.baseDamage * hazardScale));
      this.host.onBanner('❄ A COLOSSAL BLIZZARD SWEEPS THE ARENA!');
    } else if (effectiveTheme === 'fire') {
      this.hazardTimer = HAZARD_TUNING.fire.cooldownMin + Math.random() * HAZARD_TUNING.fire.cooldownRange;
      const count = 2 + (Math.random() < 0.35 ? 1 : 0);
      for (let k = 0; k < count; k++) {
        const a = Math.random() * Math.PI * 2;
        const r = 3 + Math.random() * 17;
        this.spawnTelegraphAoE(
          Math.cos(a) * r,
          Math.sin(a) * r,
          HAZARD_TUNING.fire.radius,
          HAZARD_TUNING.fire.delay + k * 0.24,
          Math.round(HAZARD_TUNING.fire.baseDamage * hazardScale),
          'wild',
          0xff5a18,
          'fireball'
        );
      }
      // Stray giant meteor occasionally strikes & ignites an outer town building on the skyline!
      if (Math.random() < 0.65) {
        const ba = Math.random() * Math.PI * 2;
        const br = this.arena.arenaRadius + 3.8;
        this.spawnTelegraphAoE(
          Math.cos(ba) * br,
          Math.sin(ba) * br,
          4.2,
          1.75,
          0,
          'wild',
          0xff5a18,
          'fireball'
        );
      }
      this.host.onBanner('🔥 MASSIVE INFERNAL METEORS RAIN FROM THE SKY!');
    } else if (effectiveTheme === 'temple') {
      this.hazardTimer = HAZARD_TUNING.temple.cooldownMin + Math.random() * HAZARD_TUNING.temple.cooldownRange;
      const baseAngle = Math.random() * Math.PI * 2;
      for (let k = 0; k < 2; k++) {
        this.spawnArcaneSpiral(0, 0, baseAngle + k * Math.PI, Math.round(HAZARD_TUNING.temple.baseDamage * hazardScale));
      }
      this.host.onBanner('⛩ SURGING ARCANE VORTICES ERUPT FROM THE TEMPLE!');
    } else if (effectiveTheme === 'lightning') {
      // Rare, massive storm strikes cast from overhead storm clouds with clear telegraph, knockback & shock stun
      this.hazardTimer = HAZARD_TUNING.lightning.cooldownMin + Math.random() * HAZARD_TUNING.lightning.cooldownRange;
      const count = 2 + (Math.random() < 0.35 ? 1 : 0);
      const overheadClouds = pickOverheadCloudStrikeTargets(
        this.arena.getOverheadStormCloudPositions(),
        this.arena.arenaRadius,
        count
      );
      for (let k = 0; k < count; k++) {
        const cloud = overheadClouds[k];
        const a = Math.random() * Math.PI * 2;
        const r = 3 + Math.random() * 18;
        const sx = cloud ? cloud.x : Math.cos(a) * r;
        const sz = cloud ? cloud.z : Math.sin(a) * r;
        this.spawnTelegraphAoE(
          sx,
          sz,
          HAZARD_TUNING.lightning.radius,
          HAZARD_TUNING.lightning.delay + k * 0.3,
          Math.round(HAZARD_TUNING.lightning.baseDamage * hazardScale),
          'wild',
          0x8af0ff,
          'lightning',
          'Storm Cloud Lightning',
          cloud ? { cloudHeight: cloud.y, cloudIndex: cloud.index } : undefined
        );
      }
      this.host.onBanner('⚡ STORM CLOUDS CHARGE OVERHEAD — WATCH THE GROUND!');
    }
  }

  public updateActive(dt: number): void {
    this.updateTelegraphs(dt);
    this.updateSweepingBlizzards(dt);
    this.updateArcaneSpirals(dt);
    this.updateBurningPatches(dt);
  }

  private updateTelegraphs(dt: number): void {
    for (let i = this.telegraphs.length - 1; i >= 0; i--) {
      const t = this.telegraphs[i];
      t.age += dt;
      const ratio = Math.min(1, t.age / t.delay);
      t.fillMesh.scale.setScalar(0.05 + ratio * 0.95);

      if (t.meteorMesh) {
        t.meteorMesh.position.y = 14 * (1 - ratio) + 0.5;
        t.meteorMesh.rotation.x += dt * 7;
        t.meteorMesh.rotation.z += dt * 5;
      }
      if (t.forecastBeamMesh) {
        const mat = t.forecastBeamMesh.material as THREE.MeshBasicMaterial;
        mat.opacity = 0.14 + ratio * 0.56;
        const pulse = 0.75 + Math.sin(t.age * 24) * 0.22;
        t.forecastBeamMesh.scale.set(pulse, 1, pulse);
      }

      if (t.age >= t.delay) {
        const isLargeKingAoe = t.radius >= 7.0;
        this.vfx.spawnRingVfx(t.x, t.z, t.radius, t.color, isLargeKingAoe ? 0.7 : 0.35);
        if (t.hazardKind === 'lightning') {
          if (t.cloudIndex !== undefined) {
            this.arena.pulseStormCloud(t.cloudIndex, 92);
          }
          this.vfx.spawnSkyLightningBolt(t.x, t.z, t.color, t.cloudHeight ?? 15);
          this.vfx.spawnRingVfx(t.x, t.z, t.radius * 1.25, 0xffffff, 0.45);
          this.arena.addShake(0.4);
          sound.playLightning();
        } else if (t.hazardKind === 'fireball') {
          const isBuildingHit = Math.hypot(t.x, t.z) >= this.arena.arenaRadius - 0.5;
          this.vfx.spawnFirePillarVfx(t.x, t.z, t.radius * 0.52, 0xff5a18, isBuildingHit ? 7.2 : 5.4);
          this.spawnBurningPatch(
            t.x,
            t.z,
            isBuildingHit ? 4.0 : HAZARD_TUNING.fire.patchRadius,
            isBuildingHit
          );
          this.arena.addShake(0.34);
          sound.playFirestorm();
        }
        if (isLargeKingAoe) {
          this.vfx.spawnRingVfx(t.x, t.z, t.radius * 0.65, 0xffffff, 0.5);
          this.arena.addShake(0.55);
          sound.playFirestorm();
        }
        this.vfx.spawnBurstParticles(
          t.x,
          0.4,
          t.z,
          t.color,
          isLargeKingAoe ? 30 : 14,
          isLargeKingAoe ? 8.0 : 5.2
        );
        const hits = this.host.queryRadius(t.x, t.z, t.radius + 1.2);
        for (const u of hits) {
          const isValid = t.faction === 'wild' ? u.faction !== 'wild' : u.faction !== t.faction;
          if (isValid && !u.dead && Math.hypot(u.x - t.x, u.z - t.z) <= t.radius + u.radius) {
            if (t.color === 0x6ec9f0) {
              u.slowTimer = Math.max(u.slowTimer, 3.0);
            }
            if (t.hazardKind === 'fireball') {
              // Fire environmental hazard lights anything it hits (players, minions & enemies) on fire!
              const wasBurning = u.burnTimer > 0.2;
              u.burnTimer = Math.max(u.burnTimer, 4.8);
              if (!wasBurning && u.kind === 'necromancer') {
                this.vfx.spawnFloatText(u.x, 2.3, u.z, 'ON FIRE!', '#ff7b29');
              }
            }
            if (t.hazardKind === 'lightning') {
              // Radial knockback + momentary shock stun on anything hit (players, minions, enemies)!
              const dx = u.x - t.x;
              const dz = u.z - t.z;
              const dist = Math.hypot(dx, dz);
              const fallbackA = Math.random() * Math.PI * 2;
              const nx = dist > 0.05 ? dx / dist : Math.cos(fallbackA);
              const nz = dist > 0.05 ? dz / dist : Math.sin(fallbackA);
              const pushDist = u.isBoss ? 1.5 : HAZARD_TUNING.lightning.knockbackDist;
              u.x += nx * pushDist;
              u.z += nz * pushDist;
              const limit = this.arena.arenaRadius - u.radius - 0.35;
              const rNow = Math.hypot(u.x, u.z);
              if (rNow > limit) {
                u.x = (u.x / rNow) * limit;
                u.z = (u.z / rNow) * limit;
              }
              u.vx += nx * (u.isBoss ? 6.5 : 15.5);
              u.vz += nz * (u.isBoss ? 6.5 : 15.5);
              const shockDur = u.kind === 'necromancer' ? 0.8 : u.isBoss ? 0.55 : 1.05;
              u.stunTimer = Math.max(u.stunTimer, shockDur);
              this.vfx.spawnBurstParticles(u.x, 1.0, u.z, 0xa8f4ff, 8, 4.5);
              if (u.kind === 'necromancer' || u.isBoss) {
                this.vfx.spawnFloatText(u.x, 2.35, u.z, 'SHOCKED!', '#8af0ff');
              }
            }
            if (t.damage > 0) {
              const dmg =
                t.faction === 'wild' && u.kind === 'necromancer'
                  ? Math.round(t.damage * 0.75)
                  : t.damage;
              const label =
                t.sourceLabel ??
                (t.hazardKind === 'fireball'
                  ? 'Infernal Meteor'
                  : t.hazardKind === 'lightning'
                    ? 'Storm Lightning Strike'
                    : t.faction === 'wild'
                      ? 'Rogue Dragon Cataclysm'
                      : 'Enemy Spell AoE');
              this.host.damageUnit(u, dmg, undefined, label);
            }
          }
        }
        this.arena.scene.remove(t.mesh);
        this.telegraphs.splice(i, 1);
      }
    }
  }

  private spawnSweepingBlizzard(damage: number): void {
    const angle = Math.random() * Math.PI * 2;
    const dirX = Math.cos(angle);
    const dirZ = Math.sin(angle);
    const startDist = 30;
    const speed = 9.0;
    const maxLife = 6.8;
    const halfLength = HAZARD_TUNING.ice.halfLength;
    const halfWidth = HAZARD_TUNING.ice.halfWidth;

    const group = new THREE.Group();
    const band = new THREE.Mesh(
      new THREE.PlaneGeometry(halfWidth * 2, halfLength * 2),
      new THREE.MeshBasicMaterial({
        color: 0x8be4ff,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    band.rotation.x = -Math.PI / 2;
    group.add(band);

    const frostWall = new THREE.Mesh(
      new THREE.BoxGeometry(halfWidth * 0.72, 3.4, halfLength * 1.85),
      new THREE.MeshBasicMaterial({
        color: 0xd8f8ff,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      })
    );
    frostWall.position.y = 1.7;
    group.add(frostWall);

    group.position.set(-dirX * startDist, 0.08, -dirZ * startDist);
    group.rotation.y = -angle;
    this.arena.scene.add(group);

    this.sweepingBlizzards.push({
      x: -dirX * startDist,
      z: -dirZ * startDist,
      vx: dirX * speed,
      vz: dirZ * speed,
      angle,
      halfLength,
      halfWidth,
      life: maxLife,
      maxLife,
      tickTimer: 0.2,
      damage,
      mesh: group,
    });
  }

  private updateSweepingBlizzards(dt: number): void {
    const units = this.host.getUnits();
    for (let i = this.sweepingBlizzards.length - 1; i >= 0; i--) {
      const b = this.sweepingBlizzards[i];
      b.life -= dt;
      b.x += b.vx * dt;
      b.z += b.vz * dt;
      b.mesh.position.set(b.x, 0.08, b.z);
      b.tickTimer -= dt;

      const cosA = Math.cos(b.angle);
      const sinA = Math.sin(b.angle);
      if (Math.random() < 0.65) {
        const along = (Math.random() - 0.5) * b.halfLength * 1.8;
        this.vfx.spawnBurstParticles(
          b.x - sinA * along,
          0.9,
          b.z + cosA * along,
          0xd8f8ff,
          2,
          3.2
        );
      }

      if (b.tickTimer <= 0) {
        b.tickTimer = 0.55;
        for (let uIdx = 0; uIdx < units.length; uIdx++) {
          const u = units[uIdx];
          if (u.dead) continue;
          const dx = u.x - b.x;
          const dz = u.z - b.z;
          const localForward = dx * cosA + dz * sinA;
          const localAcross = -dx * sinA + dz * cosA;
          if (
            Math.abs(localForward) <= b.halfWidth + u.radius &&
            Math.abs(localAcross) <= b.halfLength + u.radius
          ) {
            const wasSlowed = u.slowTimer > 0.2;
            u.slowTimer = Math.max(u.slowTimer, HAZARD_TUNING.ice.chillDuration);
            if (!wasSlowed && u.kind === 'necromancer') {
              this.vfx.spawnFloatText(u.x, 2.25, u.z, 'CHILLED!', '#8ce8ff');
            }
            const dmg = u.kind === 'necromancer' ? Math.max(4, Math.round(b.damage * 0.7)) : b.damage;
            this.host.damageUnit(u, dmg, '#8ce8ff', 'Sweeping Blizzard');
          }
        }
      }

      if (b.life <= 0) {
        this.arena.scene.remove(b.mesh);
        this.sweepingBlizzards.splice(i, 1);
      }
    }
  }

  private spawnArcaneSpiral(cx: number, cz: number, startAngle: number, damage: number): void {
    const group = new THREE.Group();
    const hitRadius = HAZARD_TUNING.temple.hitRadius;

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(hitRadius * 0.55, hitRadius, 28),
      new THREE.MeshBasicMaterial({
        color: 0xc07dff,
        transparent: true,
        opacity: 0.68,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    group.add(ring);

    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.05, 0),
      new THREE.MeshBasicMaterial({
        color: 0x6ef7ff,
        transparent: true,
        opacity: 0.88,
      })
    );
    core.position.y = 1.25;
    group.add(core);

    const r0 = 2.8;
    group.position.set(cx + Math.cos(startAngle) * r0, 0.1, cz + Math.sin(startAngle) * r0);
    this.arena.scene.add(group);

    this.arcaneSpirals.push({
      centerX: cx,
      centerZ: cz,
      angle: startAngle,
      radius: r0,
      radialSpeed: 3.3,
      angularSpeed: 1.75,
      hitRadius,
      life: 6.8,
      maxLife: 6.8,
      tickTimer: 0.35,
      damage,
      mesh: group,
    });
  }

  private updateArcaneSpirals(dt: number): void {
    for (let i = this.arcaneSpirals.length - 1; i >= 0; i--) {
      const sp = this.arcaneSpirals[i];
      sp.life -= dt;
      sp.angle += sp.angularSpeed * dt;
      sp.radius += sp.radialSpeed * dt;
      const sx = sp.centerX + Math.cos(sp.angle) * sp.radius;
      const sz = sp.centerZ + Math.sin(sp.angle) * sp.radius;
      sp.mesh.position.set(sx, 0.1, sz);
      sp.mesh.rotation.y += dt * 5.5;
      sp.tickTimer -= dt;

      if (Math.random() < 0.35) {
        this.vfx.spawnBurstParticles(sx, 0.7, sz, 0xc07dff, 2, 2.5);
      }

      if (sp.tickTimer <= 0) {
        sp.tickTimer = 0.55;
        const hits = this.host.queryRadius(sx, sz, sp.hitRadius + 1.1);
        for (const u of hits) {
          if (!u.dead && Math.hypot(u.x - sx, u.z - sz) <= sp.hitRadius + u.radius) {
            const dmg = u.kind === 'necromancer' ? Math.max(5, Math.round(sp.damage * 0.7)) : sp.damage;
            this.host.damageUnit(u, dmg, '#d49eff', 'Arcane Spiral');
          }
        }
      }

      if (sp.life <= 0 || sp.radius > this.arena.arenaRadius) {
        this.arena.scene.remove(sp.mesh);
        this.arcaneSpirals.splice(i, 1);
      }
    }
  }

  /**
   * Spawns a lingering blazing fire patch on the arena floor OR a tall roaring blaze
   * engulfing an outer town building struck by a fireball!
   */
  private spawnBurningPatch(x: number, z: number, radius: number, isBuildingBlaze: boolean): void {
    // Cap active patches so fire fights stay crisp and fast
    if (this.burningPatches.length >= 10) {
      const oldest = this.burningPatches.shift()!;
      this.arena.scene.remove(oldest.mesh);
    }

    const group = new THREE.Group();
    group.position.set(x, isBuildingBlaze ? 1.8 : 0.06, z);

    const flameCount = isBuildingBlaze ? 4 : 3;
    for (let i = 0; i < flameCount; i++) {
      const a = (i / flameCount) * Math.PI * 2 + Math.random() * 0.5;
      const r = isBuildingBlaze ? 0.9 : radius * 0.42;
      const h = isBuildingBlaze ? 3.2 + (i % 2) * 1.4 : 1.1 + (i % 2) * 0.45;
      const w = isBuildingBlaze ? 1.1 : 0.55;
      const flame = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, w),
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? 0xff5a18 : 0xffb830,
          transparent: true,
          opacity: 0.76,
          depthWrite: false,
        })
      );
      flame.position.set(Math.cos(a) * r, h / 2, Math.sin(a) * r);
      group.add(flame);
    }

    if (!isBuildingBlaze) {
      const scorch = new THREE.Mesh(
        new THREE.CircleGeometry(radius, 18),
        new THREE.MeshBasicMaterial({
          color: 0xff4512,
          transparent: true,
          opacity: 0.22,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      scorch.rotation.x = -Math.PI / 2;
      group.add(scorch);
    }

    this.arena.scene.add(group);
    const maxLife = isBuildingBlaze ? 14.0 : HAZARD_TUNING.fire.patchLife;
    this.burningPatches.push({
      x,
      z,
      radius,
      isBuildingBlaze,
      life: maxLife,
      maxLife,
      tickTimer: 0.35,
      mesh: group,
      phase: Math.random() * Math.PI * 2,
    });
  }

  private updateBurningPatches(dt: number): void {
    for (let i = this.burningPatches.length - 1; i >= 0; i--) {
      const bp = this.burningPatches[i];
      bp.life -= dt;
      bp.phase += dt * 11;
      bp.tickTimer -= dt;

      const flicker = 0.8 + Math.sin(bp.phase) * 0.24;
      bp.mesh.scale.set(1, flicker, 1);

      if (Math.random() < (bp.isBuildingBlaze ? 0.45 : 0.25)) {
        this.vfx.spawnBurstParticles(
          bp.x + (Math.random() - 0.5) * bp.radius,
          bp.isBuildingBlaze ? 3.2 : 0.6,
          bp.z + (Math.random() - 0.5) * bp.radius,
          Math.random() > 0.35 ? 0xff6b24 : 0xffd166,
          1,
          bp.isBuildingBlaze ? 3.8 : 2.2
        );
      }

      if (!bp.isBuildingBlaze && bp.tickTimer <= 0) {
        bp.tickTimer = 0.55;
        const hits = this.host.queryRadius(bp.x, bp.z, bp.radius + 1.0);
        for (const u of hits) {
          if (!u.dead && Math.hypot(u.x - bp.x, u.z - bp.z) <= bp.radius + u.radius) {
            u.burnTimer = Math.max(u.burnTimer, 3.2);
          }
        }
      }

      if (bp.life <= 0) {
        this.arena.scene.remove(bp.mesh);
        this.burningPatches.splice(i, 1);
      }
    }
  }
}
