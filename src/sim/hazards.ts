import * as THREE from 'three';
import type { ArenaScene, ArenaTheme } from '../scene/arenaScene';
import { evaluateHarmfulTerrainChannel } from '../scene/biomeSetSpec';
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
  secondaryInitialDelaySec: 7.5,
  ice: {
    cooldownMin: 20.0,
    cooldownRange: 6.0,
    halfLength: 31.0,
    halfWidth: 6.8,
    baseDamage: 29,
    chillDuration: 5.0,
    blizzardWaveCount: 3,
    blizzardWaveDelaySec: 1.55,
    icicleCooldownMin: 11.5,
    icicleCooldownRange: 4.0,
    icicleRadius: 3.2,
    icicleDelay: 1.55,
    icicleDamage: 28,
    crackCooldownMin: 10.5,
    crackCooldownRange: 3.8,
    crackRadius: 3.6,
    crackDelay: 1.75,
    crackDamage: 30,
  },
  fire: {
    cooldownMin: 14.5,
    cooldownRange: 5.0,
    radius: 4.2,
    delay: 1.65,
    baseDamage: 36,
    patchRadius: 3.6,
    patchLife: 9.0,
    geyserCooldownMin: 11.0,
    geyserCooldownRange: 4.0,
    geyserRadius: 3.4,
    geyserDelay: 1.65,
    geyserDamage: 32,
  },
  temple: {
    cooldownMin: 18.0,
    cooldownRange: 5.5,
    hitRadius: 3.9,
    baseDamage: 25,
    voidRuneCooldownMin: 11.5,
    voidRuneCooldownRange: 4.0,
    voidRuneRadius: 3.5,
    voidRuneDelay: 1.65,
    voidRuneDamage: 29,
    arcaneLightningCooldownMin: 9.5,
    arcaneLightningCooldownRange: 3.5,
    arcaneLightningRadius: 3.5,
    arcaneLightningDelay: 1.75,
    arcaneLightningDamage: 32,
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
  mountain: {
    cooldownMin: 11.5,
    cooldownRange: 4.0,
    rockRadius: 3.5,
    rockDelay: 1.7,
    rockDamage: 30,
  },
  cave: {
    cooldownMin: 9.5,
    cooldownRange: 3.5,
    rockRadius: 3.4,
    rockDelay: 1.65,
    rockDamage: 30,
    spiderCooldownMin: 11.0,
    spiderCooldownRange: 4.0,
    spiderRadius: 3.1,
    spiderDelay: 1.55,
    spiderDropCount: 3,
  },
  forest: {
    cooldownMin: 12.0,
    cooldownRange: 4.0,
    briarRadius: 3.5,
    briarDelay: 1.6,
    briarDamage: 22,
    briarSlowDuration: 3.5,
  },
  neutral: {
    cooldownMin: 13.0,
    cooldownRange: 4.5,
    mortarRadius: 3.3,
    mortarDelay: 1.75,
    mortarDamage: 24,
  },
  plains: {
    cooldownMin: 11.5,
    cooldownRange: 4.0,
    gustRadius: 4.4,
    gustDelay: 1.65,
    gustDamage: 22,
  },
} as const;

export const DUST_BOWL_TORNADO_TUNING = {
  initialDelaySec: 4.5,
  cooldownMin: 9.0,
  cooldownRange: 3.5,
  maxActive: 2,
  speed: 3.15,
  hitRadius: 4.6,
  pullRadius: 7.4,
  pullStrength: 4.4,
  lifeSec: 16.5,
  tickIntervalSec: 0.45,
  baseDamage: 14,
  slowDurationSec: 2.2,
} as const;

export const FLAME_TORNADO_TUNING = {
  initialDelaySec: 6.5,
  cooldownMin: 10.5,
  cooldownRange: 3.5,
  maxActive: 3,
  speed: 2.35,
  hitRadius: 2.6,
  lifeSec: 14.0,
  tickIntervalSec: 0.45,
  baseDamage: 16,
  burnDurationSec: 3.5,
} as const;

export const THEME_HAZARD_CATALOG: Record<ArenaTheme, readonly string[]> = {
  default: ['Siege Mortar Volley'],
  neutral: ['Town Siege Mortar Volley'],
  mountain: ['Alpine Rockslide Boulders'],
  cave: ['Falling Cave Roof Rocks', 'Ceiling-Dropping Cave Spiders'],
  plains: ['Colossal Dust Bowl Tornadoes', 'Blinding Savanna Gale Pull'],
  forest: ['Wild Dire Forest Bear', 'Entangling Briar Thorns'],
  fire: ['Travelling Flame Tornadoes', 'Infernal Meteors', 'Volcanic Lava Geysers', 'Flowing Magma River'],
  ice: ['Multi-Wave Colossal Blizzards', 'Cracking Ice Floor Fissures', 'Falling Icicle Shatters', 'Frozen River'],
  temple: ['Purple Arcane Lightning Strikes', 'Surging Arcane Spirals', 'Cursed Void Rune Traps'],
  lightning: ['Overhead Storm Cloud Bolts', 'Cataclysmic Storm Surges'],
  omni: ['Travelling Flame Tornadoes', 'Infernal Meteors', 'Multi-Wave Blizzards', 'Storm Surges', 'Purple Arcane Lightning', 'Ice Floor Cracks'],
};

export function getThemeHazardNames(theme: ArenaTheme): readonly string[] {
  return THEME_HAZARD_CATALOG[theme] ?? THEME_HAZARD_CATALOG.default;
}

export type HazardKind =
  | 'fireball'
  | 'lightning'
  | 'arcane_lightning'
  | 'rockslide'
  | 'briar'
  | 'mortar'
  | 'geyser'
  | 'icicle'
  | 'ice_crack'
  | 'void_rune'
  | 'cave_spider_drop';

export interface HazardWarningIconSpec {
  glyph: string;
  bgHex: string;
  borderHex: string;
  textHex: string;
  label: string;
}

/**
 * Pure forecast warning-icon descriptor for every environmental hazard so players get a clear
 * floating overhead warning emblem (`!`) before impact.
 */
export function getHazardWarningIconSpec(kind: HazardKind): HazardWarningIconSpec {
  switch (kind) {
    case 'arcane_lightning':
      return { glyph: '⚡!', bgHex: '#3b1263', borderHex: '#e17dff', textHex: '#f8d4ff', label: 'Arcane Lightning' };
    case 'ice_crack':
      return { glyph: '❄!', bgHex: '#0d3b54', borderHex: '#8cf0ff', textHex: '#e8fbff', label: 'Ice Floor Crack' };
    case 'geyser':
      return { glyph: '🔥!', bgHex: '#5c1908', borderHex: '#ff9a2e', textHex: '#ffe680', label: 'Lava Geyser' };
    case 'lightning':
      return { glyph: '⚡!', bgHex: '#12294d', borderHex: '#8af0ff', textHex: '#ffffff', label: 'Lightning Strike' };
    case 'fireball':
      return { glyph: '☄!', bgHex: '#59160a', borderHex: '#ff6b24', textHex: '#ffe484', label: 'Infernal Meteor' };
    case 'icicle':
      return { glyph: '🧊!', bgHex: '#10354a', borderHex: '#7ce8ff', textHex: '#e6fbff', label: 'Falling Icicle' };
    case 'rockslide':
      return { glyph: '🪨!', bgHex: '#2f3640', borderHex: '#cfd8e3', textHex: '#ffffff', label: 'Rockslide' };
    case 'briar':
      return { glyph: '🌿!', bgHex: '#1b3d1e', borderHex: '#76e86b', textHex: '#e4ffd6', label: 'Briar Thorns' };
    case 'void_rune':
      return { glyph: '🔮!', bgHex: '#31144d', borderHex: '#c77dff', textHex: '#f3d9ff', label: 'Void Rune' };
    case 'cave_spider_drop':
      return { glyph: '🕷!', bgHex: '#26142e', borderHex: '#a864ff', textHex: '#f0d8ff', label: 'Ceiling Spiders' };
    case 'mortar':
    default:
      return { glyph: '!', bgHex: '#4f220d', borderHex: '#ffaa44', textHex: '#fff0c4', label: 'Siege Mortar' };
  }
}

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
  hazardKind?: HazardKind;
  meteorMesh?: THREE.Mesh;
  forecastBeamMesh?: THREE.Mesh;
  warningSprite?: THREE.Sprite;
  crackLinesGroup?: THREE.Group;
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

interface FlameTornado {
  x: number;
  z: number;
  heading: number;
  turnRate: number;
  speed: number;
  hitRadius: number;
  life: number;
  maxLife: number;
  tickTimer: number;
  damage: number;
  mesh: THREE.Group;
  phase: number;
}

interface DustBowlTornado {
  x: number;
  z: number;
  heading: number;
  turnRate: number;
  speed: number;
  hitRadius: number;
  pullRadius: number;
  life: number;
  maxLife: number;
  tickTimer: number;
  damage: number;
  mesh: THREE.Group;
  phase: number;
}

interface PendingBlizzardWave {
  delaySec: number;
  angle: number;
  damage: number;
}

export interface HazardHost {
  queryRadius: (x: number, z: number, radius: number) => Unit[];
  getUnits: () => readonly Unit[];
  damageUnit: (target: Unit, rawDamage: number, colorOverride?: string, sourceLabel?: string) => void;
  spawnForestBear: (x: number, z: number) => void;
  spawnCaveSpiders?: (x: number, z: number, count: number) => void;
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
  private readonly pendingBlizzardWaves: PendingBlizzardWave[] = [];
  private readonly arcaneSpirals: ArcaneSpiral[] = [];
  private readonly burningPatches: BurningPatch[] = [];
  private readonly flameTornadoes: FlameTornado[] = [];
  private readonly dustBowlTornadoes: DustBowlTornado[] = [];

  private activeTheme: ArenaTheme = 'default';
  private hazardTimer: number = HAZARD_TUNING.initialDelaySec;
  private secondaryHazardTimer: number = HAZARD_TUNING.secondaryInitialDelaySec;
  private flameTornadoTimer: number = FLAME_TORNADO_TUNING.initialDelaySec;
  private dustBowlTimer: number = DUST_BOWL_TORNADO_TUNING.initialDelaySec;
  private cloudBoltTimer: number = HAZARD_TUNING.lightning.cloudBoltInitialDelay;
  private bearSpawnsDone = 0;
  private hazardCycleIdx = 0;
  private secondaryCycleIdx = 0;
  private terrainChannelTickTimer = 0;
  private terrainChannelRealmScale = 1;
  private readonly warningTextureCache = new Map<HazardKind, THREE.CanvasTexture>();

  constructor(
    private readonly arena: ArenaScene,
    private readonly vfx: VfxSystem,
    private readonly host: HazardHost
  ) { }

  private getWarningIconTexture(kind: HazardKind): THREE.CanvasTexture | null {
    const existing = this.warningTextureCache.get(kind);
    if (existing) return existing;
    if (typeof document === 'undefined') return null;
    const spec = getHazardWarningIconSpec(kind);
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Bold isometric-readable hazard warning triangle with glowing border and emblem
    ctx.clearRect(0, 0, 128, 128);
    ctx.beginPath();
    ctx.moveTo(64, 10);
    ctx.lineTo(118, 108);
    ctx.lineTo(10, 108);
    ctx.closePath();
    ctx.fillStyle = spec.bgHex;
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = spec.borderHex;
    ctx.stroke();

    // Inner caution ring highlight
    ctx.beginPath();
    ctx.moveTo(64, 24);
    ctx.lineTo(106, 100);
    ctx.lineTo(22, 100);
    ctx.closePath();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.stroke();

    ctx.fillStyle = spec.textHex;
    ctx.font = 'bold 40px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(spec.glyph, 64, 76);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    this.warningTextureCache.set(kind, tex);
    return tex;
  }

  public reset(theme: ArenaTheme): void {
    this.clear();
    this.activeTheme = theme;
    this.hazardTimer = HAZARD_TUNING.initialDelaySec;
    this.secondaryHazardTimer = HAZARD_TUNING.secondaryInitialDelaySec;
    this.flameTornadoTimer = FLAME_TORNADO_TUNING.initialDelaySec;
    this.dustBowlTimer = DUST_BOWL_TORNADO_TUNING.initialDelaySec;
    this.cloudBoltTimer = HAZARD_TUNING.lightning.cloudBoltInitialDelay;
    this.bearSpawnsDone = 0;
    this.hazardCycleIdx = 0;
    this.secondaryCycleIdx = 0;
    this.terrainChannelTickTimer = 0.35;
    this.terrainChannelRealmScale = 1;
  }

  public clear(): void {
    for (const t of this.telegraphs) this.arena.scene.remove(t.mesh);
    this.telegraphs.length = 0;

    for (const b of this.sweepingBlizzards) this.arena.scene.remove(b.mesh);
    this.sweepingBlizzards.length = 0;
    this.pendingBlizzardWaves.length = 0;

    for (const sp of this.arcaneSpirals) this.arena.scene.remove(sp.mesh);
    this.arcaneSpirals.length = 0;

    for (const bp of this.burningPatches) this.arena.scene.remove(bp.mesh);
    this.burningPatches.length = 0;

    for (const ft of this.flameTornadoes) this.arena.scene.remove(ft.mesh);
    this.flameTornadoes.length = 0;

    for (const db of this.dustBowlTornadoes) this.arena.scene.remove(db.mesh);
    this.dustBowlTornadoes.length = 0;
  }

  public spawnTelegraphAoE(
    x: number,
    z: number,
    radius: number,
    delay: number,
    damage: number,
    faction: Faction,
    color: number,
    hazardKind?: HazardKind,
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
    let warningSprite: THREE.Sprite | undefined;
    let crackLinesGroup: THREE.Group | undefined;

    if (hazardKind) {
      const iconTex = this.getWarningIconTexture(hazardKind);
      if (iconTex) {
        warningSprite = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: iconTex,
            transparent: true,
            opacity: 0.96,
            depthTest: false,
          })
        );
        warningSprite.scale.set(1.9, 1.9, 1);
        warningSprite.position.set(0, 2.05, 0);
        group.add(warningSprite);
      }
    }

    if (hazardKind === 'fireball' || hazardKind === 'rockslide' || hazardKind === 'mortar' || hazardKind === 'icicle') {
      const mSize = hazardKind === 'icicle' ? 0.72 : radius >= 3.5 ? 1.55 : 1.05;
      const mCol =
        hazardKind === 'fireball'
          ? 0xff6b24
          : hazardKind === 'rockslide'
            ? 0x626d7d
            : hazardKind === 'icicle'
              ? 0x9cf0ff
              : 0x2c2824;
      const geo =
        hazardKind === 'icicle'
          ? new THREE.ConeGeometry(mSize * 0.7, mSize * 3.1, 6)
          : new THREE.BoxGeometry(mSize, mSize, mSize);
      meteorMesh = new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({ color: mCol })
      );
      if (hazardKind === 'icicle') meteorMesh.rotation.x = Math.PI;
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
    } else if (hazardKind === 'arcane_lightning' || hazardKind === 'cave_spider_drop') {
      // Glowing vertical sky/ceiling strand forecasting purple lightning or descending cave spiders!
      const h = 15;
      forecastBeamMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(
          hazardKind === 'cave_spider_drop' ? 0.06 : 0.16,
          hazardKind === 'cave_spider_drop' ? 0.08 : 0.42,
          h,
          8,
          1,
          true
        ),
        new THREE.MeshBasicMaterial({
          color: hazardKind === 'cave_spider_drop' ? 0xd9e6f0 : 0xd06bff,
          transparent: true,
          opacity: hazardKind === 'cave_spider_drop' ? 0.55 : 0.22,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      forecastBeamMesh.position.set(0, h * 0.5, 0);
      group.add(forecastBeamMesh);
    } else if (hazardKind === 'ice_crack') {
      // Expanding spiderwebbed glacial floor crack fissure lines forecasting an ice floor rupture!
      crackLinesGroup = new THREE.Group();
      crackLinesGroup.position.y = 0.04;
      const crackMat = new THREE.MeshBasicMaterial({
        color: 0xdcf8ff,
        transparent: true,
        opacity: 0.9,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      for (let c = 0; c < 6; c++) {
        const ang = (c / 6) * Math.PI * 2 + (c % 2) * 0.22;
        const bar = new THREE.Mesh(new THREE.PlaneGeometry(radius * 0.92, 0.16), crackMat);
        bar.rotation.x = -Math.PI / 2;
        bar.rotation.z = ang;
        bar.position.set(Math.cos(ang) * radius * 0.38, 0, Math.sin(ang) * radius * 0.38);
        crackLinesGroup.add(bar);
      }
      crackLinesGroup.scale.setScalar(0.2);
      group.add(crackLinesGroup);
    } else if (hazardKind === 'geyser') {
      // Bubbling magma vent core warning of an imminent lava geyser eruption!
      const vent = new THREE.Mesh(
        new THREE.CircleGeometry(radius * 0.45, 16),
        new THREE.MeshBasicMaterial({
          color: 0xffd147,
          transparent: true,
          opacity: 0.65,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      vent.rotation.x = -Math.PI / 2;
      vent.position.y = 0.03;
      group.add(vent);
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
      warningSprite,
      crackLinesGroup,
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
    if (theme === 'default') return;

    const hazardScale = 1 + (Math.max(1, ctx.realmLevel) - 1) * 0.14;
    this.terrainChannelRealmScale = hazardScale;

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

    // Fire levels: slow-travelling Flame Tornadoes drift and swirl around the stage!
    if (theme === 'fire' || theme === 'omni') {
      this.flameTornadoTimer -= dt;
      if (this.flameTornadoTimer <= 0 && this.flameTornadoes.length < FLAME_TORNADO_TUNING.maxActive) {
        this.flameTornadoTimer =
          FLAME_TORNADO_TUNING.cooldownMin + Math.random() * FLAME_TORNADO_TUNING.cooldownRange;
        this.spawnFlameTornado(Math.round(FLAME_TORNADO_TUNING.baseDamage * hazardScale));
        if (this.flameTornadoes.length === 1) {
          this.host.onBanner('🌪 A FLAME TORNADO SWIRLS SLOWLY ACROSS THE STAGE!');
        }
      }
    }

    // Plains / Savanna levels: Colossal Dust Bowl Tornadoes roar across the flatland pulling & slowing units!
    if (theme === 'plains') {
      this.dustBowlTimer -= dt;
      if (this.dustBowlTimer <= 0 && this.dustBowlTornadoes.length < DUST_BOWL_TORNADO_TUNING.maxActive) {
        this.dustBowlTimer =
          DUST_BOWL_TORNADO_TUNING.cooldownMin + Math.random() * DUST_BOWL_TORNADO_TUNING.cooldownRange;
        this.spawnDustBowlTornado(Math.round(DUST_BOWL_TORNADO_TUNING.baseDamage * hazardScale));
        if (this.dustBowlTornadoes.length === 1) {
          this.host.onBanner('🌪 A COLOSSAL DUST BOWL TORNADO TEARS ACROSS THE PLAINS!');
        }
      }
    }

    // Secondary biome hazards (Lava Geysers in Fire, Cracking Ice Floor Fissures in Ice, Purple Arcane Lightning in Temple, Ceiling Spiders in Cave)
    if (theme === 'fire' || theme === 'ice' || theme === 'temple' || theme === 'cave' || theme === 'omni') {
      this.secondaryHazardTimer -= dt;
      if (this.secondaryHazardTimer <= 0) {
        const secIdx = this.secondaryCycleIdx++;
        const secTheme =
          theme === 'omni'
            ? (['fire', 'ice', 'temple'] as const)[secIdx % 3]
            : theme;
        if (secTheme === 'cave') {
          this.secondaryHazardTimer =
            HAZARD_TUNING.cave.spiderCooldownMin + Math.random() * HAZARD_TUNING.cave.spiderCooldownRange;
          const dropSpots = 2;
          for (let k = 0; k < dropSpots; k++) {
            const a = Math.random() * Math.PI * 2;
            const r = 4.0 + Math.random() * 14.5;
            this.spawnTelegraphAoE(
              Math.cos(a) * r,
              Math.sin(a) * r,
              HAZARD_TUNING.cave.spiderRadius,
              HAZARD_TUNING.cave.spiderDelay + k * 0.25,
              0,
              'wild',
              0xa864ff,
              'cave_spider_drop',
              'Ceiling Cave Spiders'
            );
          }
          this.host.onBanner('🕷 WARNING! CAVE SPIDERS DROP FROM THE CEILING!');
        } else if (secTheme === 'fire') {
          this.secondaryHazardTimer =
            HAZARD_TUNING.fire.geyserCooldownMin + Math.random() * HAZARD_TUNING.fire.geyserCooldownRange;
          for (let k = 0; k < 3; k++) {
            const a = Math.random() * Math.PI * 2;
            const r = 3.2 + Math.random() * 16.5;
            this.spawnTelegraphAoE(
              Math.cos(a) * r,
              Math.sin(a) * r,
              HAZARD_TUNING.fire.geyserRadius,
              HAZARD_TUNING.fire.geyserDelay + k * 0.22,
              Math.round(HAZARD_TUNING.fire.geyserDamage * hazardScale),
              'wild',
              0xff7b29,
              'geyser',
              'Volcanic Lava Geyser'
            );
          }
          this.host.onBanner('🌋 WARNING! VOLCANIC LAVA GEYSERS ERUPT THROUGH THE FLOOR!');
        } else if (secTheme === 'ice') {
          const spawnCrack = secIdx % 2 === 0;
          if (spawnCrack) {
            this.secondaryHazardTimer =
              HAZARD_TUNING.ice.crackCooldownMin + Math.random() * HAZARD_TUNING.ice.crackCooldownRange;
            for (let k = 0; k < 3; k++) {
              const a = Math.random() * Math.PI * 2;
              const r = 3.0 + Math.random() * 16.5;
              this.spawnTelegraphAoE(
                Math.cos(a) * r,
                Math.sin(a) * r,
                HAZARD_TUNING.ice.crackRadius,
                HAZARD_TUNING.ice.crackDelay + k * 0.24,
                Math.round(HAZARD_TUNING.ice.crackDamage * hazardScale),
                'wild',
                0x8cf0ff,
                'ice_crack',
                'Cracking Ice Floor'
              );
            }
            this.host.onBanner('❄ WARNING! THE FROZEN FLOOR CRACKS BENEATH YOUR FEET!');
          } else {
            this.secondaryHazardTimer =
              HAZARD_TUNING.ice.icicleCooldownMin + Math.random() * HAZARD_TUNING.ice.icicleCooldownRange;
            for (let k = 0; k < 3; k++) {
              const a = Math.random() * Math.PI * 2;
              const r = 3 + Math.random() * 17;
              this.spawnTelegraphAoE(
                Math.cos(a) * r,
                Math.sin(a) * r,
                HAZARD_TUNING.ice.icicleRadius,
                HAZARD_TUNING.ice.icicleDelay + k * 0.2,
                Math.round(HAZARD_TUNING.ice.icicleDamage * hazardScale),
                'wild',
                0x7ce8ff,
                'icicle',
                'Falling Glacier Icicle'
              );
            }
            this.host.onBanner('🧊 JAGGED GLACIAL ICICLES SHATTER FROM ABOVE!');
          }
        } else {
          const spawnPurpleBolt = secIdx % 2 === 0;
          if (spawnPurpleBolt) {
            this.secondaryHazardTimer =
              HAZARD_TUNING.temple.arcaneLightningCooldownMin +
              Math.random() * HAZARD_TUNING.temple.arcaneLightningCooldownRange;
            for (let k = 0; k < 3; k++) {
              const a = Math.random() * Math.PI * 2;
              const r = 3.0 + Math.random() * 17;
              this.spawnTelegraphAoE(
                Math.cos(a) * r,
                Math.sin(a) * r,
                HAZARD_TUNING.temple.arcaneLightningRadius,
                HAZARD_TUNING.temple.arcaneLightningDelay + k * 0.24,
                Math.round(HAZARD_TUNING.temple.arcaneLightningDamage * hazardScale),
                'wild',
                0xd06bff,
                'arcane_lightning',
                'Purple Arcane Lightning'
              );
            }
            this.host.onBanner('⚡ WARNING! PURPLE ARCANE LIGHTNING CRACKLES ON THE GROUND!');
          } else {
            this.secondaryHazardTimer =
              HAZARD_TUNING.temple.voidRuneCooldownMin + Math.random() * HAZARD_TUNING.temple.voidRuneCooldownRange;
            for (let k = 0; k < 3; k++) {
              const a = Math.random() * Math.PI * 2;
              const r = 3 + Math.random() * 17;
              this.spawnTelegraphAoE(
                Math.cos(a) * r,
                Math.sin(a) * r,
                HAZARD_TUNING.temple.voidRuneRadius,
                HAZARD_TUNING.temple.voidRuneDelay + k * 0.2,
                Math.round(HAZARD_TUNING.temple.voidRuneDamage * hazardScale),
                'wild',
                0xc77dff,
                'void_rune',
                'Cursed Void Rune'
              );
            }
            this.host.onBanner('🔮 CURSED VOID RUNE TRAPS IGNITE ON THE TEMPLE FLOOR!');
          }
        }
      }
    }

    this.hazardTimer -= dt;
    if (this.hazardTimer > 0) return;

    const cycle = this.hazardCycleIdx++;
    const effectiveTheme =
      theme === 'omni'
        ? (['fire', 'ice', 'lightning', 'temple', 'mountain'] as const)[cycle % 5]
        : theme;

    if (effectiveTheme === 'mountain' || effectiveTheme === 'cave') {
      const cfg = effectiveTheme === 'cave' ? HAZARD_TUNING.cave : HAZARD_TUNING.mountain;
      this.hazardTimer = cfg.cooldownMin + Math.random() * cfg.cooldownRange;
      const count = 3 + (Math.random() < 0.4 ? 1 : 0);
      for (let k = 0; k < count; k++) {
        const a = Math.random() * Math.PI * 2;
        const r = 3 + Math.random() * 18;
        this.spawnTelegraphAoE(
          Math.cos(a) * r,
          Math.sin(a) * r,
          cfg.rockRadius,
          cfg.rockDelay + k * 0.22,
          Math.round(cfg.rockDamage * hazardScale),
          'wild',
          effectiveTheme === 'cave' ? 0x8f8272 : 0xaab7c7,
          'rockslide',
          effectiveTheme === 'cave' ? 'Cave Roof Rockfall' : 'Alpine Rockslide'
        );
      }
      this.host.onBanner(
        effectiveTheme === 'cave'
          ? '🪨 WARNING! FALLING ROCKS CRASH FROM THE CAVE ROOF!'
          : '🪨 ALPINE ROCKSLIDE — FALLING BOULDERS TUMBLE INTO THE ARENA!'
      );
    } else if (effectiveTheme === 'forest') {
      this.hazardTimer = HAZARD_TUNING.forest.cooldownMin + Math.random() * HAZARD_TUNING.forest.cooldownRange;
      const count = 3 + (Math.random() < 0.4 ? 1 : 0);
      for (let k = 0; k < count; k++) {
        const a = Math.random() * Math.PI * 2;
        const r = 3 + Math.random() * 17;
        this.spawnTelegraphAoE(
          Math.cos(a) * r,
          Math.sin(a) * r,
          HAZARD_TUNING.forest.briarRadius,
          HAZARD_TUNING.forest.briarDelay + k * 0.2,
          Math.round(HAZARD_TUNING.forest.briarDamage * hazardScale),
          'wild',
          0x63d455,
          'briar',
          'Briar Thorn Eruption'
        );
      }
      this.host.onBanner('🌿 ENTANGLING BRIAR THORNS ERUPT ACROSS THE WOODLAND!');
    } else if (effectiveTheme === 'neutral') {
      this.hazardTimer = HAZARD_TUNING.neutral.cooldownMin + Math.random() * HAZARD_TUNING.neutral.cooldownRange;
      const count = 2 + (Math.random() < 0.45 ? 1 : 0);
      for (let k = 0; k < count; k++) {
        const a = Math.random() * Math.PI * 2;
        const r = 3.5 + Math.random() * 16.5;
        this.spawnTelegraphAoE(
          Math.cos(a) * r,
          Math.sin(a) * r,
          HAZARD_TUNING.neutral.mortarRadius,
          HAZARD_TUNING.neutral.mortarDelay + k * 0.26,
          Math.round(HAZARD_TUNING.neutral.mortarDamage * hazardScale),
          'wild',
          0xff9436,
          'mortar',
          'Town Siege Mortar'
        );
      }
      this.host.onBanner('💣 TOWN DEFENDERS LAUNCH FLAMING SIEGE MORTARS!');
    } else if (effectiveTheme === 'ice') {
      this.hazardTimer = HAZARD_TUNING.ice.cooldownMin + Math.random() * HAZARD_TUNING.ice.cooldownRange;
      if (cycle % 2 === 0) {
        const dmg = Math.round(HAZARD_TUNING.ice.baseDamage * hazardScale);
        const baseAngle = Math.random() * Math.PI * 2;
        this.spawnSweepingBlizzard(dmg, baseAngle);
        // Schedule additional colossal blizzard waves sweeping across from shifted angles!
        for (let w = 1; w < HAZARD_TUNING.ice.blizzardWaveCount; w++) {
          this.pendingBlizzardWaves.push({
            delaySec: w * HAZARD_TUNING.ice.blizzardWaveDelaySec,
            angle: baseAngle + w * 0.58,
            damage: dmg,
          });
        }
        this.host.onBanner(`❄ COLOSSAL ${HAZARD_TUNING.ice.blizzardWaveCount}-WAVE BLIZZARD SWEEPS THE ARENA!`);
      } else {
        const count = 3 + (Math.random() < 0.4 ? 1 : 0);
        for (let k = 0; k < count; k++) {
          const a = Math.random() * Math.PI * 2;
          const r = 3 + Math.random() * 17;
          this.spawnTelegraphAoE(
            Math.cos(a) * r,
            Math.sin(a) * r,
            HAZARD_TUNING.ice.icicleRadius,
            HAZARD_TUNING.ice.icicleDelay + k * 0.2,
            Math.round(HAZARD_TUNING.ice.icicleDamage * hazardScale),
            'wild',
            0x7ce8ff,
            'icicle',
            'Falling Glacier Icicle'
          );
        }
        this.host.onBanner('🧊 JAGGED GLACIAL ICICLES SHATTER FROM ABOVE!');
      }
    } else if (effectiveTheme === 'fire') {
      this.hazardTimer = HAZARD_TUNING.fire.cooldownMin + Math.random() * HAZARD_TUNING.fire.cooldownRange;
      if (cycle % 2 === 0) {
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
      } else {
        const count = 3 + (Math.random() < 0.4 ? 1 : 0);
        for (let k = 0; k < count; k++) {
          const a = Math.random() * Math.PI * 2;
          const r = 3.2 + Math.random() * 16.5;
          this.spawnTelegraphAoE(
            Math.cos(a) * r,
            Math.sin(a) * r,
            HAZARD_TUNING.fire.geyserRadius,
            HAZARD_TUNING.fire.geyserDelay + k * 0.22,
            Math.round(HAZARD_TUNING.fire.geyserDamage * hazardScale),
            'wild',
            0xff7b29,
            'geyser',
            'Volcanic Magma Geyser'
          );
        }
        this.host.onBanner('🌋 VOLCANIC MAGMA GEYSERS ERUPT THROUGH THE FLOOR!');
      }
    } else if (effectiveTheme === 'temple') {
      this.hazardTimer = HAZARD_TUNING.temple.cooldownMin + Math.random() * HAZARD_TUNING.temple.cooldownRange;
      if (cycle % 2 === 0) {
        const baseAngle = Math.random() * Math.PI * 2;
        for (let k = 0; k < 2; k++) {
          this.spawnArcaneSpiral(0, 0, baseAngle + k * Math.PI, Math.round(HAZARD_TUNING.temple.baseDamage * hazardScale));
        }
        this.host.onBanner('⛩ SURGING ARCANE VORTICES ERUPT FROM THE TEMPLE!');
      } else {
        const count = 3 + (Math.random() < 0.4 ? 1 : 0);
        for (let k = 0; k < count; k++) {
          const a = Math.random() * Math.PI * 2;
          const r = 3 + Math.random() * 17;
          this.spawnTelegraphAoE(
            Math.cos(a) * r,
            Math.sin(a) * r,
            HAZARD_TUNING.temple.voidRuneRadius,
            HAZARD_TUNING.temple.voidRuneDelay + k * 0.2,
            Math.round(HAZARD_TUNING.temple.voidRuneDamage * hazardScale),
            'wild',
            0xc77dff,
            'void_rune',
            'Cursed Void Rune'
          );
        }
        this.host.onBanner('🔮 CURSED VOID RUNE TRAPS IGNITE ON THE TEMPLE FLOOR!');
      }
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
    this.updateFlameTornadoes(dt);
    this.updateDustBowlTornadoes(dt);
    this.updateHarmfulTerrainChannels(dt);
  }

  private updateHarmfulTerrainChannels(dt: number): void {
    if (this.activeTheme !== 'fire' && this.activeTheme !== 'ice') return;
    this.terrainChannelTickTimer -= dt;
    if (this.terrainChannelTickTimer > 0) return;

    const units = this.host.getUnits();
    let nextInterval = 0.65;
    for (let i = 0; i < units.length; i++) {
      const u = units[i];
      if (u.dead || u.isFlying || (u.flyDashTimer ?? 0) > 0) continue;
      const hit = evaluateHarmfulTerrainChannel(this.activeTheme, u.x, u.z, this.arena.arenaRadius, u.radius);
      if (!hit) continue;
      nextInterval = hit.spec.tickIntervalSec;

      if (u.kind === 'necromancer') {
        const dmg = Math.max(5, Math.round(hit.spec.baseDamagePerTick * (0.85 + (this.terrainChannelRealmScale - 1) * 0.45)));
        if (hit.spec.statusEffect === 'burn') {
          u.burnTimer = Math.max(u.burnTimer, hit.spec.statusDurationSec);
          this.vfx.spawnBurstParticles(u.x, 0.5, u.z, 0xff6b24, 5, 3.6);
          this.vfx.spawnFloatText(u.x, 2.25, u.z, 'MAGMA BURN!', '#ff7b29');
        } else {
          u.slowTimer = Math.max(u.slowTimer, hit.spec.statusDurationSec);
          this.vfx.spawnBurstParticles(u.x, 0.5, u.z, 0x8ce8ff, 5, 3.4);
          this.vfx.spawnFloatText(u.x, 2.25, u.z, 'FROZEN RIVER!', '#7ce8ff');
        }
        this.host.damageUnit(u, dmg, hit.spec.cssColor, hit.spec.label);
      } else {
        // Gentle splash hazard on grounded non-player units crossing the magma/frozen river
        if (hit.spec.statusEffect === 'burn') {
          u.burnTimer = Math.max(u.burnTimer, 1.8);
        } else {
          u.slowTimer = Math.max(u.slowTimer, 1.8);
        }
      }
    }
    this.terrainChannelTickTimer = nextInterval;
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
      if (t.warningSprite) {
        const pulseFreq = 7 + ratio * 15;
        const bob = Math.sin(t.age * pulseFreq) * 0.24;
        const sc = 1.65 + ratio * 0.65 + Math.sin(t.age * pulseFreq) * 0.14;
        t.warningSprite.position.y = 2.0 + bob;
        t.warningSprite.scale.set(sc, sc, 1);
      }
      if (t.crackLinesGroup) {
        t.crackLinesGroup.scale.setScalar(0.2 + ratio * 0.95);
      }

      if (t.age >= t.delay) {
        const isLargeKingAoe = t.radius >= 7.0;
        this.vfx.spawnRingVfx(t.x, t.z, t.radius, t.color, isLargeKingAoe ? 0.7 : 0.35);
        if (t.hazardKind === 'lightning' || t.hazardKind === 'arcane_lightning') {
          if (t.cloudIndex !== undefined) {
            this.arena.pulseStormCloud(t.cloudIndex, 92);
          }
          this.vfx.spawnSkyLightningBolt(t.x, t.z, t.hazardKind === 'arcane_lightning' ? 0xd06bff : t.color, t.cloudHeight ?? 15);
          this.vfx.spawnRingVfx(t.x, t.z, t.radius * 1.25, t.hazardKind === 'arcane_lightning' ? 0xf2b5ff : 0xffffff, 0.45);
          this.arena.addShake(0.4);
          sound.playLightning();
        } else if (t.hazardKind === 'fireball' || t.hazardKind === 'geyser' || t.hazardKind === 'mortar') {
          const isBuildingHit = Math.hypot(t.x, t.z) >= this.arena.arenaRadius - 0.5;
          this.vfx.spawnFirePillarVfx(
            t.x,
            t.z,
            t.radius * (t.hazardKind === 'geyser' ? 0.68 : 0.52),
            t.hazardKind === 'mortar' ? 0xff8c2b : 0xff5a18,
            isBuildingHit ? 7.2 : t.hazardKind === 'geyser' ? 6.8 : 5.4
          );
          if (t.hazardKind !== 'mortar') {
            this.spawnBurningPatch(
              t.x,
              t.z,
              isBuildingHit ? 4.0 : HAZARD_TUNING.fire.patchRadius,
              isBuildingHit
            );
          }
          this.arena.addShake(0.34);
          sound.playFirestorm();
        } else if (t.hazardKind === 'icicle' || t.hazardKind === 'ice_crack') {
          this.vfx.spawnIceSpiresVfx(t.x, t.z, t.radius * 0.82, t.hazardKind === 'ice_crack' ? 8 : 6);
          if (t.hazardKind === 'ice_crack') {
            this.vfx.spawnRingVfx(t.x, t.z, t.radius * 1.12, 0xd8f8ff, 0.52);
          }
          this.arena.addShake(0.32);
          sound.playFrostNova();
        } else if (t.hazardKind === 'rockslide') {
          this.vfx.spawnBurstParticles(t.x, 0.8, t.z, 0x7c8694, 18, 6.2);
          this.arena.addShake(0.36);
          sound.playCorpseExplosion();
        } else if (t.hazardKind === 'briar') {
          this.vfx.spawnBurstParticles(t.x, 0.6, t.z, 0x52cc4e, 16, 5.2);
          this.arena.addShake(0.2);
        } else if (t.hazardKind === 'void_rune') {
          this.vfx.spawnRingVfx(t.x, t.z, t.radius * 1.15, 0xdf78ff, 0.45);
          this.vfx.spawnBurstParticles(t.x, 0.9, t.z, 0xc77dff, 18, 6.0);
          this.arena.addShake(0.26);
          sound.playLightning();
        } else if (t.hazardKind === 'cave_spider_drop') {
          this.vfx.spawnRingVfx(t.x, t.z, t.radius, 0xa864ff, 0.42);
          this.vfx.spawnBurstParticles(t.x, 0.8, t.z, 0xd8e0e8, 12, 4.4);
          this.host.spawnCaveSpiders?.(t.x, t.z, HAZARD_TUNING.cave.spiderDropCount);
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
            if (t.color === 0x6ec9f0 || t.hazardKind === 'icicle' || t.hazardKind === 'ice_crack') {
              u.slowTimer = Math.max(u.slowTimer, t.hazardKind === 'ice_crack' ? 4.2 : 3.4);
              if ((t.hazardKind === 'icicle' || t.hazardKind === 'ice_crack') && !u.isBoss) {
                u.stunTimer = Math.max(u.stunTimer, t.hazardKind === 'ice_crack' ? 0.8 : 0.65);
              }
              if (t.hazardKind === 'ice_crack' && u.kind === 'necromancer') {
                this.vfx.spawnFloatText(u.x, 2.3, u.z, 'ICE FISSURE!', '#8cf0ff');
              }
            }
            if (t.hazardKind === 'briar') {
              u.slowTimer = Math.max(u.slowTimer, HAZARD_TUNING.forest.briarSlowDuration);
              if (u.kind === 'necromancer') {
                this.vfx.spawnFloatText(u.x, 2.2, u.z, 'SNARED!', '#63d455');
              }
            }
            if (t.hazardKind === 'rockslide') {
              u.stunTimer = Math.max(u.stunTimer, u.isBoss ? 0.35 : 0.7);
            }
            if (t.hazardKind === 'fireball' || t.hazardKind === 'geyser' || t.hazardKind === 'mortar') {
              // Fire environmental hazards light anything they hit (players, minions & enemies) on fire!
              const wasBurning = u.burnTimer > 0.2;
              u.burnTimer = Math.max(u.burnTimer, t.hazardKind === 'mortar' ? 3.2 : 4.8);
              if (!wasBurning && u.kind === 'necromancer') {
                this.vfx.spawnFloatText(u.x, 2.3, u.z, 'ON FIRE!', '#ff7b29');
              }
            }
            if (t.hazardKind === 'lightning' || t.hazardKind === 'arcane_lightning' || t.hazardKind === 'void_rune') {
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

  private spawnSweepingBlizzard(damage: number, angleOverride?: number): void {
    const angle = angleOverride ?? Math.random() * Math.PI * 2;
    const dirX = Math.cos(angle);
    const dirZ = Math.sin(angle);
    const startDist = 34;
    const speed = 9.4;
    const maxLife = 7.6;
    const halfLength = HAZARD_TUNING.ice.halfLength;
    const halfWidth = HAZARD_TUNING.ice.halfWidth;

    const group = new THREE.Group();
    const band = new THREE.Mesh(
      new THREE.PlaneGeometry(halfWidth * 2, halfLength * 2),
      new THREE.MeshBasicMaterial({
        color: 0x8be4ff,
        transparent: true,
        opacity: 0.34,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    band.rotation.x = -Math.PI / 2;
    group.add(band);

    const frostWall = new THREE.Mesh(
      new THREE.BoxGeometry(halfWidth * 0.82, 5.2, halfLength * 1.9),
      new THREE.MeshBasicMaterial({
        color: 0xd8f8ff,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
      })
    );
    frostWall.position.y = 2.6;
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
    // Launch queued follow-up blizzard waves
    for (let wi = this.pendingBlizzardWaves.length - 1; wi >= 0; wi--) {
      const pw = this.pendingBlizzardWaves[wi];
      pw.delaySec -= dt;
      if (pw.delaySec <= 0) {
        this.spawnSweepingBlizzard(pw.damage, pw.angle);
        this.pendingBlizzardWaves.splice(wi, 1);
      }
    }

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

  /**
   * Spawns a tall spinning 3D Flame Tornado that drifts slowly around the Fire arena stage,
   * scorching and igniting anything caught in its swirling vortex!
   */
  private spawnFlameTornado(damage: number): void {
    const spawnAngle = Math.random() * Math.PI * 2;
    const spawnR = 11 + Math.random() * 14;
    const x = Math.cos(spawnAngle) * spawnR;
    const z = Math.sin(spawnAngle) * spawnR;

    const group = new THREE.Group();
    group.position.set(x, 0.06, z);

    // Glowing swirling ground scorch ring
    const baseRing = new THREE.Mesh(
      new THREE.RingGeometry(FLAME_TORNADO_TUNING.hitRadius * 0.45, FLAME_TORNADO_TUNING.hitRadius, 24),
      new THREE.MeshBasicMaterial({
        color: 0xff5a18,
        transparent: true,
        opacity: 0.56,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    baseRing.rotation.x = -Math.PI / 2;
    group.add(baseRing);

    // 5 widening stacked spiraling flame funnel tiers (y = 0.4 .. 5.2)
    const tierColors = [0xff4512, 0xff6b24, 0xff922b, 0xffbe3d, 0xffe680];
    for (let t = 0; t < 5; t++) {
      const w = 0.85 + t * 0.44;
      const h = 0.92;
      const tier = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, w),
        new THREE.MeshBasicMaterial({
          color: tierColors[t],
          transparent: true,
          opacity: 0.78 - t * 0.08,
          depthWrite: false,
        })
      );
      tier.position.set(Math.cos(t * 1.15) * (0.14 + t * 0.07), 0.55 + t * 0.94, Math.sin(t * 1.15) * (0.14 + t * 0.07));
      tier.rotation.y = t * 0.7;
      group.add(tier);
    }

    this.arena.scene.add(group);
    this.flameTornadoes.push({
      x,
      z,
      heading: spawnAngle + Math.PI * 0.72 + (Math.random() - 0.5) * 0.8,
      turnRate: (Math.random() < 0.5 ? 1 : -1) * (0.28 + Math.random() * 0.25),
      speed: FLAME_TORNADO_TUNING.speed,
      hitRadius: FLAME_TORNADO_TUNING.hitRadius,
      life: FLAME_TORNADO_TUNING.lifeSec,
      maxLife: FLAME_TORNADO_TUNING.lifeSec,
      tickTimer: 0.3,
      damage,
      mesh: group,
      phase: Math.random() * Math.PI * 2,
    });
  }

  private updateFlameTornadoes(dt: number): void {
    const boundR = this.arena.arenaRadius - 3.6;
    for (let i = this.flameTornadoes.length - 1; i >= 0; i--) {
      const ft = this.flameTornadoes[i];
      ft.life -= dt;
      ft.phase += dt * 7.5;
      ft.heading += ft.turnRate * dt;
      ft.x += Math.cos(ft.heading) * ft.speed * dt;
      ft.z += Math.sin(ft.heading) * ft.speed * dt;

      // Steer smoothly back inward if approaching the arena boundary
      const dist = Math.hypot(ft.x, ft.z);
      if (dist > boundR) {
        ft.x = (ft.x / dist) * boundR;
        ft.z = (ft.z / dist) * boundR;
        ft.heading = Math.atan2(-ft.z, -ft.x) + (Math.random() - 0.5) * 0.8;
      }

      ft.mesh.position.set(ft.x, 0.06, ft.z);
      ft.mesh.rotation.y = ft.phase;
      const swayScale = 0.92 + Math.sin(ft.phase * 1.4) * 0.12;
      ft.mesh.scale.set(swayScale, 1 + Math.sin(ft.phase) * 0.08, swayScale);

      if (Math.random() < 0.45) {
        const sparkA = ft.phase * 2.2;
        this.vfx.spawnBurstParticles(
          ft.x + Math.cos(sparkA) * 1.1,
          1.2 + Math.random() * 3.0,
          ft.z + Math.sin(sparkA) * 1.1,
          Math.random() > 0.4 ? 0xff6b24 : 0xffe066,
          1,
          3.4
        );
      }

      ft.tickTimer -= dt;
      if (ft.tickTimer <= 0) {
        ft.tickTimer = FLAME_TORNADO_TUNING.tickIntervalSec;
        const hits = this.host.queryRadius(ft.x, ft.z, ft.hitRadius + 1.0);
        for (const u of hits) {
          if (!u.dead && Math.hypot(u.x - ft.x, u.z - ft.z) <= ft.hitRadius + u.radius) {
            u.burnTimer = Math.max(u.burnTimer, FLAME_TORNADO_TUNING.burnDurationSec);
            const dmg = u.kind === 'necromancer' ? Math.max(6, Math.round(ft.damage * 0.78)) : ft.damage;
            this.host.damageUnit(u, dmg, '#ff7b29', 'Flame Tornado');
          }
        }
      }

      if (ft.life <= 0) {
        this.arena.scene.remove(ft.mesh);
        this.flameTornadoes.splice(i, 1);
      }
    }
  }

  /**
   * Spawns a colossal 3D Dust Bowl Tornado across the Plains savanna:
   * huge widening multi-tier brown/ochre dust funnel + orbiting debris chunks + wind-pull suction vortex!
   */
  private spawnDustBowlTornado(damage: number): void {
    const spawnAngle = Math.random() * Math.PI * 2;
    const spawnR = 13 + Math.random() * 14;
    const x = Math.cos(spawnAngle) * spawnR;
    const z = Math.sin(spawnAngle) * spawnR;

    const group = new THREE.Group();
    group.position.set(x, 0.08, z);

    // Huge swirling ground dust-vortex warning ring
    const outerRing = new THREE.Mesh(
      new THREE.RingGeometry(
        DUST_BOWL_TORNADO_TUNING.hitRadius * 0.55,
        DUST_BOWL_TORNADO_TUNING.hitRadius,
        32
      ),
      new THREE.MeshBasicMaterial({
        color: 0xc9964c,
        transparent: true,
        opacity: 0.58,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    outerRing.rotation.x = -Math.PI / 2;
    group.add(outerRing);

    const eyeRing = new THREE.Mesh(
      new THREE.RingGeometry(
        DUST_BOWL_TORNADO_TUNING.hitRadius * 0.15,
        DUST_BOWL_TORNADO_TUNING.hitRadius * 0.52,
        24
      ),
      new THREE.MeshBasicMaterial({
        color: 0x6b4722,
        transparent: true,
        opacity: 0.48,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    eyeRing.rotation.x = -Math.PI / 2;
    eyeRing.position.y = 0.02;
    group.add(eyeRing);

    // 8 towering widening funnel tiers (y = 0.6 .. 10.6m) for an unmistakable colossal Dust Bowl tornado!
    const dustColors = [0x6e4b26, 0x855c30, 0x9c6e3b, 0xb5854b, 0xc7985a, 0xd4aa6c, 0xb88b4e, 0x99703c];
    for (let t = 0; t < 8; t++) {
      const w = 1.65 + t * 0.78;
      const h = 1.25;
      const tier = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, w),
        new THREE.MeshBasicMaterial({
          color: dustColors[t],
          transparent: true,
          opacity: 0.72 - t * 0.045,
          depthWrite: false,
        })
      );
      tier.position.set(
        Math.cos(t * 0.95) * (0.28 + t * 0.14),
        0.72 + t * 1.28,
        Math.sin(t * 0.95) * (0.28 + t * 0.14)
      );
      tier.rotation.y = t * 0.55;
      group.add(tier);
    }

    // Swirling savanna debris & tumbleweed chunks whipped around the colossal dust column
    for (let d = 0; d < 6; d++) {
      const da = (d / 6) * Math.PI * 2;
      const dr = 2.1 + (d % 3) * 1.15;
      const chunk = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 0.35, 0.45),
        new THREE.MeshBasicMaterial({ color: d % 2 === 0 ? 0x5c3e1e : 0xd9b36c })
      );
      chunk.position.set(Math.cos(da) * dr, 1.4 + d * 1.25, Math.sin(da) * dr);
      group.add(chunk);
    }

    this.arena.scene.add(group);
    this.dustBowlTornadoes.push({
      x,
      z,
      heading: spawnAngle + Math.PI * 0.75 + (Math.random() - 0.5) * 0.7,
      turnRate: (Math.random() < 0.5 ? 1 : -1) * (0.24 + Math.random() * 0.22),
      speed: DUST_BOWL_TORNADO_TUNING.speed,
      hitRadius: DUST_BOWL_TORNADO_TUNING.hitRadius,
      pullRadius: DUST_BOWL_TORNADO_TUNING.pullRadius,
      life: DUST_BOWL_TORNADO_TUNING.lifeSec,
      maxLife: DUST_BOWL_TORNADO_TUNING.lifeSec,
      tickTimer: 0.28,
      damage,
      mesh: group,
      phase: Math.random() * Math.PI * 2,
    });
  }

  private updateDustBowlTornadoes(dt: number): void {
    const boundR = this.arena.arenaRadius - 4.4;
    for (let i = this.dustBowlTornadoes.length - 1; i >= 0; i--) {
      const db = this.dustBowlTornadoes[i];
      db.life -= dt;
      db.phase += dt * 6.8;
      db.heading += db.turnRate * dt;
      db.x += Math.cos(db.heading) * db.speed * dt;
      db.z += Math.sin(db.heading) * db.speed * dt;

      const dist = Math.hypot(db.x, db.z);
      if (dist > boundR) {
        db.x = (db.x / dist) * boundR;
        db.z = (db.z / dist) * boundR;
        db.heading = Math.atan2(-db.z, -db.x) + (Math.random() - 0.5) * 0.75;
      }

      db.mesh.position.set(db.x, 0.08, db.z);
      db.mesh.rotation.y = db.phase;
      const sway = 0.94 + Math.sin(db.phase * 1.25) * 0.1;
      db.mesh.scale.set(sway, 1 + Math.sin(db.phase * 0.9) * 0.07, sway);

      if (Math.random() < 0.6) {
        const sparkA = db.phase * 1.9;
        const rad = 1.6 + Math.random() * 2.4;
        this.vfx.spawnBurstParticles(
          db.x + Math.cos(sparkA) * rad,
          0.9 + Math.random() * 5.2,
          db.z + Math.sin(sparkA) * rad,
          Math.random() > 0.45 ? 0xc9964c : 0x7d572c,
          1,
          4.2
        );
      }

      // Gentle continuous suction wind pull inside the wider Dust Bowl gale radius
      const pullHits = this.host.queryRadius(db.x, db.z, db.pullRadius + 1.0);
      for (const u of pullHits) {
        if (u.dead || u.kind === 'lion_king') continue;
        const dx = db.x - u.x;
        const dz = db.z - u.z;
        const d = Math.hypot(dx, dz);
        if (d > 0.7 && d <= db.pullRadius + u.radius) {
          const pullScale = (1 - d / (db.pullRadius + u.radius + 0.5)) * (u.isBoss ? 0.35 : 1.0);
          const pullStep = DUST_BOWL_TORNADO_TUNING.pullStrength * pullScale * dt;
          u.x += (dx / d) * pullStep;
          u.z += (dz / d) * pullStep;
        }
      }

      db.tickTimer -= dt;
      if (db.tickTimer <= 0) {
        db.tickTimer = DUST_BOWL_TORNADO_TUNING.tickIntervalSec;
        const hits = this.host.queryRadius(db.x, db.z, db.hitRadius + 1.2);
        for (const u of hits) {
          if (u.dead) continue;
          if (Math.hypot(u.x - db.x, u.z - db.z) <= db.hitRadius + u.radius) {
            if (u.kind === 'lion_king') continue; // Lion King thrives inside his own Dust Bowl!
            u.slowTimer = Math.max(u.slowTimer, DUST_BOWL_TORNADO_TUNING.slowDurationSec);
            const dmg = u.kind === 'necromancer' ? Math.max(5, Math.round(db.damage * 0.72)) : db.damage;
            this.host.damageUnit(u, dmg, '#e6b86a', 'Dust Bowl Tornado');
          }
        }
      }

      if (db.life <= 0) {
        this.arena.scene.remove(db.mesh);
        this.dustBowlTornadoes.splice(i, 1);
      }
    }
  }
}
