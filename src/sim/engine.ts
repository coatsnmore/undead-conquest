import * as THREE from 'three';
import { buildCorpseMesh, buildUnitRig, PALETTE } from '../art/voxelBuilder';
import { InputManager } from '../core/input';
import type { ArenaScene, ArenaTheme } from '../scene/arenaScene';
import { sound } from './audio';
import { SpatialHashGrid } from './spatialHash';
import {
  getSpellDisplayDamage,
  getSpellTierSpec,
  SPELL_DEFS,
  SPELL_ORDER,
  UNIT_STATS,
  type CampaignNode,
  type CampaignState,
  type Corpse,
  type Faction,
  type GolemVariant,
  type HordeStance,
  type SpellId,
  type Unit,
  type UnitKind,
} from '../types';
import type { CutsceneBannerState, HudSnapshot } from '../ui/hud';

interface Projectile {
  x: number;
  z: number;
  vx: number;
  vz: number;
  radius: number;
  damage: number;
  faction: Faction;
  life: number;
  color: number;
  pierceLeft: number;
  hitIds: Set<number>;
  mesh: THREE.Mesh;
}

interface LingeringZone {
  x: number;
  z: number;
  radius: number;
  life: number;
  maxLife: number;
  tickTimer: number;
  damagePerTick: number;
  slowDuration: number;
  color: number;
  mesh: THREE.Group;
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
}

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

export interface EngineCallbacks {
  onBanner: (text: string) => void;
  onNodeVictory: (node: CampaignNode | null) => void;
  onDefeat: (reason: string) => void;
}

const particleBoxGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
const projectileGeo = new THREE.BoxGeometry(0.28, 0.24, 0.56);

export class GameEngine {
  private readonly units: Unit[] = [];
  private readonly unitMap = new Map<number, Unit>();
  private readonly corpses: Corpse[] = [];
  private readonly projectiles: Projectile[] = [];
  private readonly lingeringZones: LingeringZone[] = [];
  private readonly telegraphs: TelegraphAoE[] = [];
  private readonly particles: Particle[] = [];
  private readonly transients: TransientMesh[] = [];
  private readonly floatingTexts: FloatingText[] = [];

  private readonly grid = new SpatialHashGrid<Unit>(2.5);
  private readonly neighborScratch: Unit[] = [];
  private readonly targetScratch: Unit[] = [];

  private nextId = 1;
  private player: Unit | null = null;
  private activeBoss: Unit | null = null;

  public running = false;
  public paused = true;
  public campaignState!: CampaignState;
  public activeNode: CampaignNode | null = null;

  // Player resources & spell state
  private mana = 100;
  private maxMana = 100;
  private activeSpell: SpellId = 'magic_missile';
  private spellCooldowns: Record<SpellId, number> = {
    magic_missile: 0,
    firestorm: 0,
    frost_nova: 0,
    chain_lightning: 0,
  };
  private shieldActiveTimer = 0;
  private shieldHp = 0;
  private shieldMaxHp = 85;
  private shieldCooldown = 0;
  private teleportCooldown = 0;
  private teleportInvulnTimer = 0;
  private explosionCooldown = 0;
  private recallTimer = 0;
  private stance: HordeStance = 'aggressive';

  // Cutscene state (Boss Intro & King-Slay Flame Ascension)
  private cutsceneMode: 'none' | 'boss_intro' | 'ascension' = 'none';
  private cutsceneTimer = 0;
  private cutsceneDuration = 3.5;
  private cutsceneBanner: CutsceneBannerState = {
    mode: 'none',
    speaker: '',
    role: '',
    quote: '',
    accentColor: '#f6d48a',
  };
  private ascensionFlameTimer = 0;
  private pendingVictoryNode: CampaignNode | null = null;

  // Wave & battle flow
  private battleElapsed = 0;
  private waveIndex = 0;
  private totalWaves = 3;
  private waveTimer = 0;
  private bossSpawned = false;
  private bossReinforceTimer = 10;
  private skirmishWaveTimer = 0;
  private skirmishWaveNum = 1;
  private battleEnded = false;

  // Sustain & feedback timers
  private lowManaToastTimer = 0;
  private regenTickDisplayTimer = 0;
  private siphonHealAccum = 0;
  private siphonToastTimer = 0;

  // Debug render timer
  private debugLines: THREE.LineSegments | null = null;
  private debugCellsGroup = new THREE.Group();

  // Title screen 3D fire showcase
  private titleFireActive = false;
  private titleFireGroup = new THREE.Group();
  private titleFireLight: THREE.PointLight | null = null;
  private titleEmberTimer = 0;
  private omniCycleIdx = 0;

  // Cached input state
  private lastGamepadConnected = false;

  constructor(
    private readonly arena: ArenaScene,
    private readonly input: InputManager,
    private readonly floatingLayer: HTMLElement,
    private readonly callbacks: EngineCallbacks
  ) {
    this.arena.debugGroup.add(this.debugCellsGroup);
    this.arena.scene.add(this.titleFireGroup);
  }

  public setActiveSpell(spell: SpellId): void {
    if (this.campaignState && this.campaignState.unlockedSpells.includes(spell)) {
      this.activeSpell = spell;
    }
  }

  public toggleDebug(): boolean {
    this.arena.debugEnabled = !this.arena.debugEnabled;
    this.arena.debugGroup.visible = this.arena.debugEnabled;
    return this.arena.debugEnabled;
  }

  public skipCutscene(): void {
    if (this.cutsceneMode === 'none') return;
    const elapsed = this.cutsceneDuration - this.cutsceneTimer;
    if (elapsed < 0.5) return; // Prevent instant accidental skip on frame 0
    this.finishCutscene();
  }

  private finishCutscene(): void {
    const prevMode = this.cutsceneMode;
    this.cutsceneMode = 'none';
    this.cutsceneTimer = 0;
    this.cutsceneBanner = {
      mode: 'none',
      speaker: '',
      role: '',
      quote: '',
      accentColor: '#f6d48a',
    };
    this.arena.setSpotlight(false);
    this.arena.setTargetZoom(25.5);
    this.input.resetAll();

    if (this.player) {
      this.player.rig.root.position.y = 0;
    }

    if (prevMode === 'ascension') {
      const node = this.pendingVictoryNode;
      this.pendingVictoryNode = null;
      this.battleEnded = true;
      this.paused = true;
      sound.setMusicMood('title');
      sound.playVictory();
      this.callbacks.onNodeVictory(node);
    }
  }

  /**
   * Sets up a dark-fantasy battle diorama ringed in roaring 3D fire behind the title screen.
   */
  public startBackgroundShowcase(): void {
    this.clearArena();
    this.arena.setEnvironmentTheme('default');
    this.running = true;
    this.paused = true;
    this.titleFireActive = true;
    this.titleEmberTimer = 0;

    // Place Necromancer + small honor guard for live isometric backdrop
    this.player = this.spawnUnit('necromancer', 'player', 0, 0);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      this.spawnUnit('skeleton', 'player', Math.cos(a) * 3.8, Math.sin(a) * 3.8);
    }
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.3;
      const kind: UnitKind = i % 4 === 0 ? 'mage' : i % 3 === 0 ? 'knight' : 'militia';
      this.spawnUnit(kind, 'enemy', Math.cos(a) * 11.5, Math.sin(a) * 11.5);
    }

    // Ring of roaring voxel bonfires & warm hellfire glow around the title diorama
    const flameColors = [0xff4d14, 0xff7b24, 0xffb830];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r = i % 2 === 0 ? 7.2 : 14.5;
      const fx = Math.cos(a) * r;
      const fz = Math.sin(a) * r;

      const pyre = new THREE.Group();
      pyre.position.set(fx, 0, fz);
      pyre.userData.phase = i * 1.1;

      const outerFlame = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 2.2, 0.95),
        new THREE.MeshBasicMaterial({
          color: flameColors[i % 3],
          transparent: true,
          opacity: 0.78,
        })
      );
      outerFlame.position.y = 1.1;
      pyre.add(outerFlame);

      const coreFlame = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 1.45, 0.5),
        new THREE.MeshBasicMaterial({
          color: 0xffe27a,
          transparent: true,
          opacity: 0.9,
        })
      );
      coreFlame.position.y = 0.75;
      pyre.add(coreFlame);

      this.titleFireGroup.add(pyre);
    }

    this.titleFireLight = new THREE.PointLight(0xff6b24, 48, 38, 1.4);
    this.titleFireLight.position.set(0, 5.5, 0);
    this.titleFireGroup.add(this.titleFireLight);
  }

  public startBattle(state: CampaignState, node: CampaignNode | null): void {
    this.input.resetAll();
    this.clearArena();
    this.campaignState = state;
    this.activeNode = node;
    this.running = true;
    this.paused = false;
    this.battleEnded = false;

    this.battleElapsed = 0;
    this.waveIndex = 0;
    this.bossSpawned = false;
    this.bossReinforceTimer = 10;
    this.activeBoss = null;
    this.skirmishWaveNum = 1;
    this.skirmishWaveTimer = 14;
    this.stance = 'aggressive';
    this.recallTimer = 0;
    this.lowManaToastTimer = 0;
    this.regenTickDisplayTimer = 0;
    this.siphonHealAccum = 0;
    this.siphonToastTimer = 0;

    // Reset spells & mana
    this.maxMana = 100 + state.manaRegenBonus * 4 + (state.maxManaBonus ?? 0);
    this.mana = this.maxMana;
    this.activeSpell = state.unlockedSpells[0] ?? 'magic_missile';
    this.spellCooldowns = {
      magic_missile: 0,
      firestorm: 0,
      frost_nova: 0,
      chain_lightning: 0,
    };
    this.shieldActiveTimer = 0;
    this.shieldHp = 0;
    this.shieldCooldown = 0;
    this.teleportCooldown = 0;
    this.teleportInvulnTimer = 0;
    this.explosionCooldown = 0;
    this.cutsceneMode = 'none';
    this.cutsceneTimer = 0;
    this.pendingVictoryNode = null;
    this.cutsceneBanner = { mode: 'none', speaker: '', role: '', quote: '', accentColor: '#f6d48a' };
    this.arena.setSpotlight(false);
    this.arena.setTargetZoom(25.5);

    // Match the 3D arena environment to the node's town theme & trigger monumental buildings on Castles!
    let theme: ArenaTheme = 'default';
    const isCastle = node?.type === 'castle';
    if (node?.townTheme) {
      theme = node.townTheme;
    } else if (state.mode === 'campaign') {
      theme = state.activeKingElement;
    }
    this.arena.setEnvironmentTheme(theme, isCastle);
    sound.setMusicMood('battle');

    // Spawn Necromancer
    this.player = this.spawnUnit('necromancer', 'player', 0, 0);
    this.player.maxHp = UNIT_STATS.necromancer.maxHp + state.maxHpBonus;
    this.player.hp = this.player.maxHp;

    // Spawn persistent Golem lieutenants
    state.golems.forEach((g, idx) => {
      const angle = (idx / Math.max(1, state.golems.length)) * Math.PI * 2 + 0.5;
      const kind: UnitKind =
        g.variant === 'clay' ? 'golem_clay' : g.variant === 'stone' ? 'golem_stone' : 'golem_blood';
      const unit = this.spawnUnit(kind, 'player', Math.cos(angle) * 2.8, Math.sin(angle) * 2.8);
      unit.maxHp = g.maxHp;
      unit.hp = Math.min(g.maxHp, Math.max(40, g.hp));
      unit.golemVariant = g.variant;
      unit.golemInfusion = g.infusion;
    });

    // Spawn starting Skeleton swarm
    const skelCount = Math.min(state.skeletonCap, state.startingSkeletons);
    for (let i = 0; i < skelCount; i++) {
      const a = (i / Math.max(1, skelCount)) * Math.PI * 2;
      const r = 2.0 + (i % 3) * 0.9;
      this.spawnUnit('skeleton', 'player', Math.cos(a) * r, Math.sin(a) * r);
    }

    if (state.mode === 'skirmish') {
      // Exact Milestone 1 Spec: 20 friendly skeletons + 30 defenders (mix of Militia, Knights, Clerics, Mages)
      this.totalWaves = 999;
      this.spawnDefenderRing(18, 4, 3, 5, 13.5);
      this.callbacks.onBanner('MILESTONE 1 SKIRMISH — 20 SKELETONS VS 30 DEFENDERS');
    } else if (node) {
      this.totalWaves = node.type === 'castle' ? 3 : 2 + Math.min(2, Math.floor(node.tier / 2));
      this.waveTimer = 0.6;
      this.callbacks.onBanner(`INVADING ${node.name.toUpperCase()}`);
    }
  }

  private clearArena(): void {
    for (const u of this.units) this.arena.scene.remove(u.rig.root);
    this.units.length = 0;
    this.unitMap.clear();

    for (const c of this.corpses) this.arena.scene.remove(c.mesh);
    this.corpses.length = 0;

    for (const p of this.projectiles) this.arena.scene.remove(p.mesh);
    this.projectiles.length = 0;

    for (const z of this.lingeringZones) this.arena.scene.remove(z.mesh);
    this.lingeringZones.length = 0;

    for (const t of this.telegraphs) this.arena.scene.remove(t.mesh);
    this.telegraphs.length = 0;

    for (const pt of this.particles) this.arena.scene.remove(pt.mesh);
    this.particles.length = 0;

    for (const tr of this.transients) this.arena.scene.remove(tr.mesh);
    this.transients.length = 0;

    for (const ft of this.floatingTexts) ft.el.remove();
    this.floatingTexts.length = 0;

    while (this.titleFireGroup.children.length > 0) {
      this.titleFireGroup.remove(this.titleFireGroup.children[0]);
    }
    this.titleFireLight = null;
    this.titleFireActive = false;

    this.arena.shieldGroup.visible = false;
    this.arena.setSpotlight(false);
    this.arena.setTargetZoom(25.5);
    this.cutsceneMode = 'none';
    this.grid.clear();
  }

  private spawnUnit(kind: UnitKind, faction: Faction, x: number, z: number): Unit {
    const base = UNIT_STATS[kind];
    const rig = buildUnitRig(kind, base.scale);
    rig.root.position.set(x, 0, z);
    this.arena.scene.add(rig.root);

    // Ascending Realm Level + Town Tier difficulty scaling (gets harder after every King slay!)
    const perTier = this.campaignState?.difficulty === 'easy' ? 0.1 : 0.14;
    const realmLvl = Math.max(1, this.campaignState?.realmLevel ?? 1);
    const tierScale =
      faction === 'enemy' && this.activeNode ? 1 + this.activeNode.tier * perTier : 1;
    const realmHpScale = faction === 'enemy' ? 1 + (realmLvl - 1) * 0.24 : 1;
    const realmDmgScale = faction === 'enemy' ? 1 + (realmLvl - 1) * 0.16 : 1;

    const unit: Unit = {
      id: this.nextId++,
      kind,
      faction,
      x,
      z,
      vx: 0,
      vz: 0,
      facing: 0,
      hp: Math.round(base.maxHp * tierScale * realmHpScale),
      maxHp: Math.round(base.maxHp * tierScale * realmHpScale),
      radius: base.radius,
      speed: base.speed,
      damage: Math.round(base.damage * (1 + (tierScale - 1) * 0.65) * realmDmgScale),
      attackRange: base.attackRange,
      attackCooldown: base.attackCooldown,
      attackTimer: Math.random() * 0.35,
      armor: base.armor,
      threatPriority: base.threatPriority,
      targetId: null,
      assignedAttackers: 0,
      hitFlash: 0,
      swingAnim: 0,
      walkPhase: Math.random() * Math.PI * 2,
      slowTimer: 0,
      stunTimer: 0,
      specialTimer: 2.5 + Math.random() * 2,
      dead: false,
      rig,
    };

    this.units.push(unit);
    this.unitMap.set(unit.id, unit);
    return unit;
  }

  private spawnDefenderRing(
    militia: number,
    knights: number,
    clerics: number,
    mages: number,
    radius = 18
  ): void {
    const list: UnitKind[] = [];
    for (let i = 0; i < militia; i++) list.push('militia');
    for (let i = 0; i < knights; i++) list.push('knight');
    for (let i = 0; i < clerics; i++) list.push('cleric');
    for (let i = 0; i < mages; i++) list.push('mage');

    const total = list.length;
    const baseAngle = Math.random() * Math.PI * 2;

    for (let i = 0; i < total; i++) {
      const kind = list[i];
      const a = baseAngle + (i / total) * Math.PI * 2 + (Math.random() - 0.5) * 0.18;
      // Put clerics and mages slightly further back behind frontline knights & militia
      const extraR = kind === 'mage' || kind === 'cleric' ? 2.4 : kind === 'knight' ? -0.6 : 0.4;
      const r = Math.min(this.arena.arenaRadius - 1.5, radius + extraR);
      this.spawnUnit(kind, 'enemy', Math.cos(a) * r, Math.sin(a) * r);
    }
  }

  private spawnNextCampaignWave(): void {
    if (!this.activeNode) return;
    this.waveIndex++;
    const tier = this.activeNode.tier;
    const w = this.waveIndex;
    const realmBonus = Math.floor((Math.max(1, this.campaignState?.realmLevel ?? 1) - 1) / 3);

    const militia = 8 + tier * 2 + w * 2 + Math.min(6, realmBonus * 2);
    const knights = (tier >= 1 || w >= 2 ? 1 + tier + Math.floor(w / 2) : 0) + Math.min(4, realmBonus);
    const clerics = (tier >= 1 ? 1 + Math.floor((tier + w) / 2) : w >= 2 ? 1 : 0) + Math.min(2, Math.floor(realmBonus / 2));
    const mages = 1 + Math.floor((tier + w) / 2) + Math.min(3, Math.floor(realmBonus / 2));

    this.spawnDefenderRing(militia, knights, clerics, mages, 24.5);
    this.callbacks.onBanner(`WAVE ${this.waveIndex} / ${this.totalWaves}`);
  }

  private getBossDialogue(kind: UnitKind, bossName: string): {
    role: string;
    quote: string;
    colorHex: number;
    colorCss: string;
  } {
    switch (kind) {
      case 'dragon_fire':
        return {
          role: 'Fire Dragon Boss',
          quote: `"Kneel before ${bossName}, little bone-mage — your legion shall be cinders before dawn!"`,
          colorHex: 0xff6b24,
          colorCss: '#ff8a47',
        };
      case 'dragon_ice':
        return {
          role: 'Ice Dragon Boss',
          quote: `"Centuries of frost sleep beneath my wings. Let your dead bones shatter in eternal winter!"`,
          colorHex: 0x6ec9f0,
          colorCss: '#7ce8ff',
        };
      case 'dragon_lightning':
        return {
          role: 'Storm Dragon Boss',
          quote: `"The sky obeys my voice, necromancer! Come taste the wrath of a thousand storms!"`,
          colorHex: 0xc094ff,
          colorCss: '#cfa6ff',
        };
      case 'king_fire':
        return {
          role: 'Fire Sovereign',
          quote: `"My crown was forged in hellfire! I shall burn every last skeleton back into ash!"`,
          colorHex: 0xff5a24,
          colorCss: '#ff7b47',
        };
      case 'king_ice':
        return {
          role: 'Frost Sovereign',
          quote: `"No grave-born rabble breaches my frozen citadel. Witness the stillness of absolute cold!"`,
          colorHex: 0x6ec9f0,
          colorCss: '#7ce8ff',
        };
      case 'king_lightning':
        return {
          role: 'Storm Sovereign',
          quote: `"You dare challenge the Storm Throne? My thunder will unmake your dark craft!"`,
          colorHex: 0xb78cff,
          colorCss: '#cfa6ff',
        };
      case 'omniking':
        return {
          role: 'Final Boss · Level 20',
          quote: `"Twenty realms have burned, yet Fire, Ice, and Storm all bow to ME. Face the Omniking!"`,
          colorHex: 0xffe07a,
          colorCss: '#ffe07a',
        };
      default:
        return {
          role: 'Town Champion',
          quote: `"This town will not fall to the dead! By steel and oath, ${bossName} ends your march here!"`,
          colorHex: 0xf2c14e,
          colorCss: '#f2c14e',
        };
    }
  }

  private startBossIntroCutscene(boss: Unit): void {
    const info = this.getBossDialogue(boss.kind, boss.bossName ?? 'Champion');
    this.cutsceneMode = 'boss_intro';
    this.cutsceneDuration = 3.8;
    this.cutsceneTimer = this.cutsceneDuration;
    this.cutsceneBanner = {
      mode: 'boss_intro',
      speaker: boss.bossName ?? 'Champion',
      role: info.role,
      quote: info.quote,
      accentColor: info.colorCss,
    };
    this.input.resetAll();
    this.arena.setTargetZoom(13.5);
    this.arena.setSpotlight(true, boss.x, boss.z, info.colorHex);
    sound.setMusicMood('boss');
  }

  private startAscensionCutscene(node: CampaignNode | null): void {
    this.cutsceneMode = 'ascension';
    this.cutsceneDuration = 3.4;
    this.cutsceneTimer = this.cutsceneDuration;
    this.ascensionFlameTimer = 0;
    this.pendingVictoryNode = node;
    this.cutsceneBanner = {
      mode: 'ascension',
      speaker: 'Necromancer Ascension',
      role: node?.kingElement === 'omni' ? 'Eternal Dominion' : 'Sovereign Slain',
      quote:
        node?.kingElement === 'omni'
          ? `"The Omniking's tri-elemental crown ignites within me. All twenty realms belong to the dead!"`
          : `"The fallen monarch's essence burns within me. Rise, flames of undeath — another realm awaits!"`,
      accentColor: '#ff9642',
    };
    this.input.resetAll();
    this.arena.addShake(0.55);
    this.arena.setTargetZoom(14.0);
    if (this.player) {
      this.arena.setSpotlight(true, this.player.x, this.player.z, 0xff6b24);
      this.spawnFirePillarVfx(this.player.x, this.player.z, 2.2, 0xff5a1f, 7.5);
      this.spawnRingVfx(this.player.x, this.player.z, 6.5, 0xffb830, 0.9);
    }
    sound.playAscension();
  }

  private spawnNodeBoss(): void {
    if (!this.activeNode) return;
    this.bossSpawned = true;
    const isKing = this.activeNode.type === 'castle';
    const isDragon = this.activeNode.type === 'dragon_lair';
    let bossKind: UnitKind = 'champion';
    if (isKing) {
      const kEl = this.activeNode.kingElement ?? this.campaignState.activeKingElement;
      bossKind =
        kEl === 'omni'
          ? 'omniking'
          : kEl === 'ice'
            ? 'king_ice'
            : kEl === 'lightning'
              ? 'king_lightning'
              : 'king_fire';
    } else if (isDragon) {
      bossKind =
        this.activeNode.dragonElement === 'ice'
          ? 'dragon_ice'
          : this.activeNode.dragonElement === 'lightning'
            ? 'dragon_lightning'
            : 'dragon_fire';
    }

    const angle = Math.random() * Math.PI * 2;
    const r = 21;

    const boss = this.spawnUnit(bossKind, 'enemy', Math.cos(angle) * r, Math.sin(angle) * r);
    boss.isBoss = true;
    boss.bossName = this.activeNode.bossName;
    this.activeBoss = boss;

    // Royal / Lair escort
    this.spawnDefenderRing(
      isKing ? 8 : 5,
      isKing ? 4 : 2,
      isKing ? 2 : 1,
      isKing ? 3 : 2,
      23.5
    );

    sound.playBossHorn();
    this.arena.addShake(bossKind === 'omniking' ? 0.85 : isDragon ? 0.65 : 0.45);
    this.startBossIntroCutscene(boss);
  }

  public update(dt: number): void {
    const clampedDt = Math.min(0.05, dt);

    if (!this.running) {
      this.arena.render();
      return;
    }

    if (this.paused) {
      // Gentle idle turntable + roaring 3D fire animation on title screen
      this.battleElapsed += clampedDt;
      if (this.titleFireActive) {
        if (this.titleFireLight) {
          this.titleFireLight.intensity = 44 + Math.sin(this.battleElapsed * 9.5) * 10;
        }
        for (const child of this.titleFireGroup.children) {
          if (child instanceof THREE.Group) {
            const phase = (child.userData.phase as number) ?? 0;
            const sy = 0.8 + Math.sin(this.battleElapsed * 8 + phase) * 0.3;
            child.scale.set(1, sy, 1);
            child.rotation.y += clampedDt * 1.2;
          }
        }
        this.titleEmberTimer -= clampedDt;
        if (this.titleEmberTimer <= 0) {
          this.titleEmberTimer = 0.09;
          const a = Math.random() * Math.PI * 2;
          const r = 4 + Math.random() * 12;
          this.spawnBurstParticles(
            Math.cos(a) * r,
            0.8,
            Math.sin(a) * r,
            Math.random() > 0.4 ? 0xff7b24 : 0xffd166,
            2,
            2.4
          );
        }
        this.updateParticles(clampedDt);
      }

      const px = Math.cos(this.battleElapsed * 0.22) * 3;
      const pz = Math.sin(this.battleElapsed * 0.22) * 3;
      this.arena.updateCamera(px, pz, clampedDt);
      this.arena.render();
      return;
    }

    // Active Cutscene Mode (pauses combat time while zooming camera & playing boss intro or flame ascension!)
    if (this.cutsceneMode !== 'none') {
      this.cutsceneTimer -= clampedDt;
      const elapsed = this.cutsceneDuration - this.cutsceneTimer;
      const pRef = this.player;
      const snap = this.input.poll(pRef?.x ?? 0, pRef?.z ?? 0);
      this.lastGamepadConnected = snap.gamepadConnected;

      if (snap.skipCutscenePressed && elapsed >= 0.55) {
        this.finishCutscene();
        this.arena.render();
        return;
      }

      if (this.cutsceneMode === 'boss_intro' && this.activeBoss) {
        const b = this.activeBoss;
        // Face boss toward player and play subtle menacing idle / wing flap
        if (pRef) {
          b.facing = Math.atan2(pRef.x - b.x, pRef.z - b.z);
          b.rig.body.rotation.y = b.facing;
        }
        if (b.rig.leftWing && b.rig.rightWing) {
          const flap = Math.sin(elapsed * 6.5) * 0.48;
          b.rig.leftWing.rotation.z = flap;
          b.rig.rightWing.rotation.z = -flap;
        }
        this.arena.setSpotlight(true, b.x, b.z, this.getBossDialogue(b.kind, b.bossName ?? '').colorHex);
        this.arena.updateCamera(b.x, b.z, clampedDt, 1.1);
      } else if (this.cutsceneMode === 'ascension' && pRef) {
        // Necromancer rises up in spiraling flames!
        const progress = Math.min(1, elapsed / this.cutsceneDuration);
        const riseY = Math.sin(progress * Math.PI * 0.5) * 3.6;
        pRef.rig.root.position.set(pRef.x, riseY, pRef.z);
        pRef.rig.body.rotation.y += clampedDt * 2.4;
        pRef.rig.weaponPivot.rotation.x = -0.85;

        this.ascensionFlameTimer -= clampedDt;
        if (this.ascensionFlameTimer <= 0) {
          this.ascensionFlameTimer = 0.08;
          const a = elapsed * 6.5;
          const sr = 1.45;
          this.spawnBurstParticles(
            pRef.x + Math.cos(a) * sr,
            riseY + 0.4,
            pRef.z + Math.sin(a) * sr,
            Math.random() > 0.35 ? 0xff6b24 : 0xffe27a,
            4,
            3.8
          );
          if (Math.random() < 0.28) {
            this.spawnFirePillarVfx(
              pRef.x + (Math.random() - 0.5) * 2.2,
              pRef.z + (Math.random() - 0.5) * 2.2,
              0.75,
              Math.random() > 0.5 ? 0xff4d14 : 0xffb830,
              4.2 + riseY
            );
          }
          if (Math.random() < 0.16) {
            this.spawnRingVfx(pRef.x, pRef.z, 3.8 + progress * 4.5, 0xff9436, 0.55);
          }
        }
        this.arena.updateCamera(pRef.x, pRef.z, clampedDt, riseY * 0.65);
      }

      this.updateParticles(clampedDt);
      this.updateTransients(clampedDt);
      this.arena.render();

      if (this.cutsceneTimer <= 0) {
        this.finishCutscene();
      }
      return;
    }

    this.battleElapsed += clampedDt;
    if (this.campaignState) {
      this.campaignState.runTimeSeconds += clampedDt;
    }

    // 1. Rebuild Spatial Hash Grid FIRST so player spells & AoE always query live positions
    this.grid.clear();
    for (let i = 0; i < this.units.length; i++) {
      const u = this.units[i];
      if (!u.dead) {
        u.assignedAttackers = 0;
        this.grid.insert(u);
      }
    }

    // 2. Poll input & update Necromancer
    const player = this.player;
    if (player && !player.dead) {
      if (this.lowManaToastTimer > 0) this.lowManaToastTimer = Math.max(0, this.lowManaToastTimer - clampedDt);

      // Passive Regeneration (Undying Regeneration city upgrade + Easy baseline)
      const regen = this.campaignState.hpRegen;
      if (regen > 0) {
        if (player.hp < player.maxHp) {
          const prev = player.hp;
          player.hp = Math.min(player.maxHp, player.hp + regen * clampedDt);
          this.regenTickDisplayTimer += clampedDt;
          if (this.regenTickDisplayTimer >= 2.2 && player.hp > prev) {
            this.regenTickDisplayTimer = 0;
            this.spawnFloatText(player.x, 2.0, player.z, `+${Math.max(1, Math.round(regen * 2))}`, '#62e688');
          }
        }
        // Also passively regenerate Golems and Skeletons!
        for (let i = 0; i < this.units.length; i++) {
          const ally = this.units[i];
          if (ally.dead || ally.faction !== 'player' || ally.kind === 'necromancer') continue;
          if (ally.hp < ally.maxHp) {
            const mult = ally.golemVariant ? 0.85 : 0.45;
            ally.hp = Math.min(ally.maxHp, ally.hp + regen * mult * clampedDt);
          }
        }
      }

      // Batched Soul Siphon heal popup
      if (this.siphonHealAccum > 0) {
        this.siphonToastTimer -= clampedDt;
        if (this.siphonToastTimer <= 0) {
          this.spawnFloatText(
            player.x + 0.35,
            2.15,
            player.z,
            `+${Math.round(this.siphonHealAccum)} SIPHON`,
            '#78e08f'
          );
          this.siphonHealAccum = 0;
          this.siphonToastTimer = 0.55;
        }
      }

      const snap = this.input.poll(player.x, player.z);
      this.lastGamepadConnected = snap.gamepadConnected;

      if (snap.toggleDebugPressed) {
        this.toggleDebug();
      }
      if (snap.toggleStancePressed) {
        this.stance = this.stance === 'aggressive' ? 'defensive' : 'aggressive';
        this.callbacks.onBanner(
          this.stance === 'aggressive' ? 'HORDE STANCE: AGGRESSIVE SWARM' : 'HORDE STANCE: DEFENSIVE GUARD'
        );
      }
      if (snap.recallHordePressed) {
        this.recallTimer = 2.6;
        this.spawnRingVfx(player.x, player.z, 5.2, PALETTE.necroGlow, 0.45);
        this.callbacks.onBanner('RECALLING UNDEAD HORDE!');
        sound.playRaiseSkeleton();
      }

      // Cycle / select spells
      if (snap.directSpellIndex !== null) {
        const candidate = SPELL_ORDER[snap.directSpellIndex];
        if (candidate && this.campaignState.unlockedSpells.includes(candidate)) {
          this.activeSpell = candidate;
        }
      } else if (snap.cycleSpellDelta !== 0 && this.campaignState.unlockedSpells.length > 1) {
        const list = this.campaignState.unlockedSpells;
        const curIdx = Math.max(0, list.indexOf(this.activeSpell));
        const nextIdx = (curIdx + snap.cycleSpellDelta + list.length) % list.length;
        this.activeSpell = list[nextIdx];
      }

      // Move Necromancer
      player.vx = snap.moveX * player.speed;
      player.vz = snap.moveZ * player.speed;
      player.x += player.vx * clampedDt;
      player.z += player.vz * clampedDt;
      this.clampToArena(player);

      // Aim reticle & facing
      const aimDx = snap.aimX - player.x;
      const aimDz = snap.aimZ - player.z;
      const aimDist = Math.hypot(aimDx, aimDz);
      const maxAimRange = 22.0;
      let clampedAimX = snap.aimX;
      let clampedAimZ = snap.aimZ;
      if (aimDist > maxAimRange) {
        clampedAimX = player.x + (aimDx / aimDist) * maxAimRange;
        clampedAimZ = player.z + (aimDz / aimDist) * maxAimRange;
      }
      player.facing = Math.atan2(clampedAimX - player.x, clampedAimZ - player.z);

      const spellDef = SPELL_DEFS[this.activeSpell];
      const activeTier = this.campaignState.spellLevels[this.activeSpell] ?? 1;
      const activeSpec = getSpellTierSpec(this.activeSpell, activeTier);
      const reticleColor = spellDef.tierColors[Math.min(2, activeTier - 1)];
      this.arena.setReticle(clampedAimX, clampedAimZ, reticleColor, activeSpec.aoeRadius);

      // Mana regen
      const leylineBoost =
        this.activeNode?.modifier?.includes('Arcane Leyline') ? 4.5 : 0;
      const regenRate = 11 + this.campaignState.manaRegenBonus + leylineBoost;
      this.mana = Math.min(this.maxMana, this.mana + regenRate * clampedDt);

      // Cooldown ticks
      for (const id of SPELL_ORDER) {
        if (this.spellCooldowns[id] > 0) this.spellCooldowns[id] = Math.max(0, this.spellCooldowns[id] - clampedDt);
      }
      if (this.teleportCooldown > 0) this.teleportCooldown = Math.max(0, this.teleportCooldown - clampedDt);
      if (this.teleportInvulnTimer > 0) this.teleportInvulnTimer = Math.max(0, this.teleportInvulnTimer - clampedDt);
      if (this.shieldCooldown > 0) this.shieldCooldown = Math.max(0, this.shieldCooldown - clampedDt);
      if (this.explosionCooldown > 0) this.explosionCooldown = Math.max(0, this.explosionCooldown - clampedDt);
      if (this.recallTimer > 0) this.recallTimer = Math.max(0, this.recallTimer - clampedDt);

      if (this.shieldActiveTimer > 0) {
        this.shieldActiveTimer = Math.max(0, this.shieldActiveTimer - clampedDt);
        this.arena.shieldGroup.visible = this.shieldActiveTimer > 0 && this.shieldHp > 0;
        this.arena.shieldGroup.position.set(player.x, 0, player.z);
        this.arena.shieldGroup.rotation.y += clampedDt * 3.8;
        if (this.shieldActiveTimer <= 0) this.shieldHp = 0;
      } else {
        this.arena.shieldGroup.visible = false;
      }

      // Shadow Teleport (RMB / RB)
      if (snap.teleportPressed && this.teleportCooldown <= 0) {
        if (this.mana >= 14) {
          this.performTeleport(player, clampedAimX, clampedAimZ);
        } else if (this.lowManaToastTimer <= 0) {
          this.lowManaToastTimer = 0.85;
          this.spawnFloatText(player.x, 2.2, player.z, 'LOW MANA', '#5aa8ff');
        }
      }

      // Cast Bone Shield (MMB / Shift / LT)
      if (snap.boneShieldPressed && this.shieldCooldown <= 0 && this.mana >= 20) {
        this.mana -= 20;
        this.shieldActiveTimer = 4.2 + (this.campaignState.shieldDurationBonus ?? 0);
        this.shieldMaxHp = Math.round(
          85 + this.campaignState.maxHpBonus * 0.4 + (this.campaignState.shieldHpBonus ?? 0)
        );
        this.shieldHp = this.shieldMaxHp;
        this.shieldCooldown = 6.5;
        this.arena.shieldGroup.visible = true;
        sound.playBoneShield();
        this.spawnFloatText(player.x, 2.2, player.z, 'BONE SHIELD', '#7be8c4');
      }

      // Cast Corpse Explosion (A / Space)
      if (snap.corpseExplosionPressed && this.explosionCooldown <= 0 && this.mana >= 12) {
        this.tryCorpseExplosion(clampedAimX, clampedAimZ);
      }

      // Cast Active Spell (RT / LMB)
      if (snap.castPrimary) {
        this.tryCastActiveSpell(player, clampedAimX, clampedAimZ);
      }

      this.arena.updateCamera(player.x, player.z, clampedDt);
    }

    // 3. Wave & Royal Gold Pool Progression
    this.updateWaveAndEconomy(clampedDt);
    if (this.battleEnded || this.paused) {
      this.arena.render();
      return;
    }

    // 4. Horde & Defender AI (Spatial Hash + Boid Separation + Threat-Weighted Frontline Distribution)
    this.updateUnitsAI(clampedDt);
    if (this.battleEnded || this.paused) {
      this.arena.render();
      return;
    }

    // 5. Update Corpses (1.5s automatic Skeleton Raise!)
    this.updateCorpses(clampedDt);

    // 6. Update Projectiles, Lingering Zones, Telegraphs, Particles, Transients, Floating Text
    this.updateProjectiles(clampedDt);
    this.updateLingeringZones(clampedDt);
    this.updateTelegraphs(clampedDt);
    this.updateParticles(clampedDt);
    this.updateTransients(clampedDt);
    this.updateFloatingTexts(clampedDt);

    // 7. Animate unit rigs & prune dead units
    this.updateVisualsAndCleanup(clampedDt);

    // 8. Optional Spatial Hash & AI Target Debug Overlay
    if (this.arena.debugEnabled) {
      this.renderDebugOverlay();
    }

    // 9. Render frame
    this.arena.render();
  }

  private updateWaveAndEconomy(dt: number): void {
    if (this.battleEnded) return;

    const livingEnemies = this.countFaction('enemy');

    if (this.campaignState.mode === 'skirmish') {
      this.skirmishWaveTimer -= dt;
      if (this.skirmishWaveTimer <= 0 || livingEnemies <= 6) {
        this.skirmishWaveNum++;
        this.skirmishWaveTimer = 18;
        const w = this.skirmishWaveNum;
        this.spawnDefenderRing(
          10 + Math.min(12, w * 2),
          2 + Math.min(5, Math.floor(w / 2)),
          1 + Math.min(3, Math.floor(w / 2)),
          2 + Math.min(5, Math.floor(w / 2)),
          19
        );
        this.callbacks.onBanner(`SKIRMISH REINFORCEMENTS — WAVE ${w}`);
      }
      return;
    }

    // Campaign Mode: Royal Gold Pool slowly ticks up during battle (slower in Easy / 7-Tier)
    const goldRate = this.campaignState.difficulty === 'easy' ? 0.14 : 0.24;
    this.campaignState.royalGold = Math.min(100, this.campaignState.royalGold + dt * goldRate);
    if (this.campaignState.royalGold >= 100) {
      this.battleEnded = true;
      this.paused = true;
      this.input.resetAll();
      this.callbacks.onDefeat(
        'The Royal Gold Pool reached 100%. The Crown funded an unstoppable Crusade that overwhelmed your army.'
      );
      return;
    }

    if (!this.bossSpawned) {
      this.waveTimer -= dt;
      if (this.waveIndex < this.totalWaves && (this.waveTimer <= 0 || (this.waveIndex > 0 && livingEnemies <= 3))) {
        this.spawnNextCampaignWave();
        this.waveTimer = 15.5;
      } else if (this.waveIndex >= this.totalWaves && (livingEnemies <= 4 || this.waveTimer <= 0)) {
        this.spawnNodeBoss();
        this.bossReinforceTimer = 10.5;
      }
    } else if (this.activeBoss && !this.activeBoss.dead) {
      // Periodically send small defender squads during boss fights so you always have corpses to raise/explode!
      this.bossReinforceTimer -= dt;
      if (this.bossReinforceTimer <= 0 && livingEnemies <= 7) {
        this.bossReinforceTimer = 11.5;
        this.spawnDefenderRing(5, 1, 0, 1, 24.5);
      }
    } else if (this.activeBoss && this.activeBoss.dead && livingEnemies <= 2) {
      // Node conquered!
      this.syncPersistentGolems();
      if (this.activeNode?.type === 'castle') {
        // Trigger dramatic Necromancer Flame Ascension animation after beating a King!
        this.startAscensionCutscene(this.activeNode);
      } else {
        this.battleEnded = true;
        this.paused = true;
        this.input.resetAll();
        sound.setMusicMood('title');
        sound.playVictory();
        this.callbacks.onNodeVictory(this.activeNode);
      }
    }
  }

  private syncPersistentGolems(): void {
    // Save surviving Golem HP back to campaign state (and heal 30% on conquest)
    const aliveGolems = this.units.filter(
      (u) => !u.dead && u.faction === 'player' && u.golemVariant !== undefined
    );
    const healRatio = this.campaignState.hpRegen >= 4 ? 0.6 : 0.4;
    this.campaignState.golems = aliveGolems.map((g, i) => ({
      id: `g_${i}_${Date.now()}`,
      variant: g.golemVariant as GolemVariant,
      name:
        g.golemVariant === 'clay'
          ? 'Clay Colossus'
          : g.golemVariant === 'stone'
            ? 'Stone Monolith'
            : 'Blood Reaver',
      hp: Math.min(g.maxHp, Math.round(g.hp + g.maxHp * healRatio)),
      maxHp: g.maxHp,
      infusion: g.golemInfusion,
    }));
  }

  private performTeleport(player: Unit, targetX: number, targetZ: number): void {
    this.mana -= 14;
    this.teleportCooldown = 2.4;
    this.teleportInvulnTimer = 0.35;

    // Departure VFX
    this.spawnRingVfx(player.x, player.z, 1.9, 0x8d5cff, 0.38);
    this.spawnBurstParticles(player.x, 0.9, player.z, 0x78e08f, 12, 4.5);

    const dx = targetX - player.x;
    const dz = targetZ - player.z;
    const dist = Math.hypot(dx, dz);
    const maxBlink = 11.5;
    if (dist > 0.25) {
      const step = Math.min(maxBlink, dist);
      player.x += (dx / dist) * step;
      player.z += (dz / dist) * step;
      this.clampToArena(player);
    }

    // Arrival VFX
    this.spawnRingVfx(player.x, player.z, 2.3, 0x78e08f, 0.42);
    this.spawnBurstParticles(player.x, 0.9, player.z, 0xb084ff, 14, 5.2);
    this.spawnFloatText(player.x, 2.1, player.z, 'BLINK', '#b994ff');
    sound.playTeleport();
  }

  private tryCastActiveSpell(player: Unit, aimX: number, aimZ: number): void {
    const def = SPELL_DEFS[this.activeSpell];
    const tier = Math.max(1, Math.min(3, this.campaignState.spellLevels[this.activeSpell] ?? 1));
    const spec = getSpellTierSpec(this.activeSpell, tier);
    const tierColor = def.tierColors[tier - 1];

    if (this.spellCooldowns[this.activeSpell] > 0) return;
    if (this.mana < spec.manaCost) {
      if (this.lowManaToastTimer <= 0) {
        this.lowManaToastTimer = 0.85;
        this.spawnFloatText(player.x, 2.2, player.z, 'LOW MANA', '#5aa8ff');
      }
      return;
    }

    this.mana -= spec.manaCost;
    this.spellCooldowns[this.activeSpell] = spec.cooldown;
    player.swingAnim = 1.0;

    const dmg = getSpellDisplayDamage(this.activeSpell, tier, this.campaignState.spellPower);

    if (this.activeSpell === 'magic_missile') {
      const dx = aimX - player.x;
      const dz = aimZ - player.z;
      const baseAngle = Math.atan2(dz, dx);
      const speed = 18.5 + (tier - 1) * 1.5;
      const bolts = spec.bolts ?? 1;
      const spreadStep = tier === 2 ? 0.13 : 0.11;
      const pierce = tier >= 3 ? 1 : 0;

      for (let b = 0; b < bolts; b++) {
        const offset = (b - (bolts - 1) / 2) * spreadStep;
        const a = baseAngle + offset;
        this.spawnProjectile(
          player.x + Math.cos(a) * 0.75,
          player.z + Math.sin(a) * 0.75,
          Math.cos(a) * speed,
          Math.sin(a) * speed,
          dmg,
          'player',
          tierColor,
          0.52 + (tier - 1) * 0.08,
          pierce,
          1 + (tier - 1) * 0.28
        );
      }
      sound.playMissile();
    } else if (this.activeSpell === 'firestorm') {
      const radius = spec.aoeRadius ?? 3.4;
      this.spawnRingVfx(aimX, aimZ, radius, tierColor, 0.58 + tier * 0.08);
      this.spawnFirePillarVfx(aimX, aimZ, radius * 0.48, tierColor, 4.2 + tier * 1.1);

      if (tier >= 2) {
        // Tier II: Inner crimson shockwave + secondary blast ring
        this.spawnRingVfx(aimX, aimZ, radius * 0.65, 0xffaa33, 0.45);
        this.spawnFirePillarVfx(aimX, aimZ, radius * 0.25, 0xffdd66, 6.0);
      }
      if (tier >= 3) {
        // Tier III: Cataclysm Meteor — 4 orbiting flame spires + golden core shockwave!
        for (let s = 0; s < 4; s++) {
          const sa = (s / 4) * Math.PI * 2 + Math.random() * 0.5;
          const sr = radius * 0.6;
          this.spawnFirePillarVfx(aimX + Math.cos(sa) * sr, aimZ + Math.sin(sa) * sr, 1.15, 0xff4518, 5.2);
        }
        this.spawnRingVfx(aimX, aimZ, radius * 1.06, 0xffe484, 0.85);
      }

      this.spawnBurstParticles(aimX, 0.5, aimZ, tierColor, 20 + tier * 12, 6.2 + tier * 1.4);
      this.arena.addShake(0.24 + tier * 0.14);
      sound.playFirestorm();

      const candidates = this.grid.queryRadius(aimX, aimZ, radius + 1.5, []);
      for (const u of candidates) {
        if (u.faction === 'enemy' && !u.dead) {
          if (Math.hypot(u.x - aimX, u.z - aimZ) <= radius + u.radius) {
            this.damageUnit(u, dmg, tier >= 3 ? '#ffd05c' : '#ff8647');
          }
        }
      }
    } else if (this.activeSpell === 'frost_nova') {
      const radius = spec.aoeRadius ?? 3.8;
      const slowDur = spec.slowDuration ?? 3.5;
      const freezeDur = spec.freezeDuration ?? 0;
      const zoneDur = spec.zoneDuration ?? 0;

      this.spawnRingVfx(aimX, aimZ, radius, tierColor, 0.65 + tier * 0.12);
      this.spawnBurstParticles(aimX, 0.45, aimZ, tierColor, 18 + tier * 10, 5.0 + tier * 1.0);
      if (tier >= 2) {
        this.spawnRingVfx(aimX, aimZ, radius * 0.6, 0xffffff, 0.55);
      }
      if (tier >= 3) {
        // Tier III: Ring of crystalline ice spires erupting around perimeter!
        this.spawnIceSpiresVfx(aimX, aimZ, radius * 0.78, 8);
        this.arena.addShake(0.32);
      }
      if (zoneDur > 0) {
        this.spawnLingeringBlizzard(
          aimX,
          aimZ,
          radius,
          zoneDur,
          Math.max(8, Math.round(dmg * 0.24)),
          slowDur,
          tierColor
        );
      }

      sound.playFrostNova();

      const candidates = this.grid.queryRadius(aimX, aimZ, radius + 1.5, []);
      for (const u of candidates) {
        if (u.faction === 'enemy' && !u.dead) {
          if (Math.hypot(u.x - aimX, u.z - aimZ) <= radius + u.radius) {
            u.slowTimer = Math.max(u.slowTimer, slowDur);
            if (freezeDur > 0 && !u.isBoss) {
              u.stunTimer = Math.max(u.stunTimer, freezeDur);
            }
            this.damageUnit(u, dmg, tier >= 3 ? '#d6f8ff' : '#80dcff');
          }
        }
      }
    } else if (this.activeSpell === 'chain_lightning') {
      const bounceRange = spec.bounceRange ?? 5.5;
      const maxBounces = spec.maxBounces ?? 4;
      const candidates = this.grid
        .queryRadius(aimX, aimZ, bounceRange + 1.5, [])
        .filter((u) => u.faction === 'enemy' && !u.dead);

      if (candidates.length === 0) {
        this.mana = Math.min(this.maxMana, this.mana + spec.manaCost * 0.5);
        this.spawnRingVfx(aimX, aimZ, 1.8, tierColor, 0.25);
        sound.playLightning();
        return;
      }

      candidates.sort((a, b) => Math.hypot(a.x - aimX, a.z - aimZ) - Math.hypot(b.x - aimX, b.z - aimZ));
      const visited = new Set<number>();
      const queue: Array<{ fromX: number; fromZ: number; target: Unit; depth: number }> = [
        { fromX: player.x, fromZ: player.z, target: candidates[0], depth: 0 },
      ];
      visited.add(candidates[0].id);

      sound.playLightning();
      this.arena.addShake(0.16 + tier * 0.08);

      let hitsDone = 0;
      const branchesPerHop = tier >= 3 ? 2 : 1;

      while (queue.length > 0 && hitsDone < maxBounces) {
        const hop = queue.shift()!;
        const target = hop.target;
        if (target.dead) continue;
        hitsDone++;

        // Draw primary arc (+ forked double arc on Tier II/III!)
        this.spawnLightningArc(hop.fromX, hop.fromZ, target.x, target.z, tierColor, tier >= 2);
        if (tier >= 2) {
          this.spawnRingVfx(target.x, target.z, tier >= 3 ? 2.1 : 1.4, tierColor, 0.28);
        }

        const hopDmg = Math.max(Math.round(dmg * 0.55), Math.round(dmg * (1 - hop.depth * 0.06)));
        this.damageUnit(target, hopDmg, tier >= 3 ? '#d4a6ff' : '#8af0ff');
        this.spawnBurstParticles(target.x, 0.9, target.z, tierColor, 5 + tier * 2, 3.6 + tier * 0.6);

        // Find next nearby unvisited foes within bounceRange
        const nearby = this.grid
          .queryRadius(target.x, target.z, bounceRange, [])
          .filter((n) => n.faction === 'enemy' && !n.dead && !visited.has(n.id))
          .sort(
            (a, b) =>
              Math.hypot(a.x - target.x, a.z - target.z) -
              Math.hypot(b.x - target.x, b.z - target.z)
          );

        for (let b = 0; b < Math.min(branchesPerHop, nearby.length); b++) {
          const nxt = nearby[b];
          visited.add(nxt.id);
          queue.push({ fromX: target.x, fromZ: target.z, target: nxt, depth: hop.depth + 1 });
        }
      }
    }
  }

  private tryCorpseExplosion(aimX: number, aimZ: number): void {
    const searchRange = 10.5;
    const blastRadius = 6.4;
    const blastTargets = this.corpses
      .filter((c) => !c.raised && !c.exploded && Math.hypot(c.x - aimX, c.z - aimZ) <= searchRange)
      .sort((a, b) => Math.hypot(a.x - aimX, a.z - aimZ) - Math.hypot(b.x - aimX, b.z - aimZ));

    if (blastTargets.length === 0) {
      this.spawnFloatText(aimX, 1.0, aimZ, 'NO CORPSES NEAR RETICLE', '#938a7a');
      return;
    }

    this.mana -= 12;
    this.explosionCooldown = 1.3;
    const power = this.campaignState.spellPower;
    sound.playCorpseExplosion();
    this.arena.addShake(0.48);

    // Detonate up to 5 nearby corpses in massive bloody shockwaves
    for (const corpse of blastTargets.slice(0, 5)) {
      corpse.exploded = true;
      this.spawnRingVfx(corpse.x, corpse.z, blastRadius, 0xd93b32, 0.62);
      this.spawnRingVfx(corpse.x, corpse.z, blastRadius * 0.6, 0xff7b29, 0.45);
      this.spawnBurstParticles(corpse.x, 0.35, corpse.z, 0xe04832, 24, 8.2);
      this.spawnBurstParticles(corpse.x, 0.35, corpse.z, PALETTE.bone, 10, 6.4);

      const enemies = this.grid.queryRadius(corpse.x, corpse.z, blastRadius + 1.5, []);
      for (const e of enemies) {
        if (
          e.faction === 'enemy' &&
          !e.dead &&
          Math.hypot(e.x - corpse.x, e.z - corpse.z) <= blastRadius + e.radius
        ) {
          this.damageUnit(e, Math.round(64 * power), '#ff5544');
        }
      }
    }
  }

  /**
   * Core Spatial Hash + Boid Flocking + Weighted Target Selection AI:
   * Score = BasePriority / (Distance^2 * (1 + AssignedAttackers))
   */
  private updateUnitsAI(dt: number): void {
    const player = this.player;

    for (let i = 0; i < this.units.length; i++) {
      const u = this.units[i];
      if (u.dead || u.kind === 'necromancer') continue;

      if (u.slowTimer > 0) u.slowTimer = Math.max(0, u.slowTimer - dt);
      if (u.stunTimer > 0) {
        u.stunTimer = Math.max(0, u.stunTimer - dt);
        u.vx *= 0.8;
        u.vz *= 0.8;
        continue;
      }
      if (u.attackTimer > 0) u.attackTimer = Math.max(0, u.attackTimer - dt);
      if (u.specialTimer > 0) u.specialTimer = Math.max(0, u.specialTimer - dt);

      const enemyFaction: Faction = u.faction === 'player' ? 'enemy' : 'player';

      // --- Special Unit Behaviors (Cleric Heal, Golem Abilities, Boss Slam) ---
      if (u.kind === 'cleric' && u.attackTimer <= 0) {
        const allies = this.grid.queryRadius(u.x, u.z, 7.5, this.targetScratch);
        let mostInjured: Unit | null = null;
        let lowestRatio = 0.88;
        for (const a of allies) {
          if (a.faction === 'enemy' && !a.dead) {
            const ratio = a.hp / a.maxHp;
            if (ratio < lowestRatio) {
              lowestRatio = ratio;
              mostInjured = a;
            }
          }
        }
        if (mostInjured) {
          const healAmt = Math.round(22 + (this.activeNode?.tier ?? 0) * 5);
          mostInjured.hp = Math.min(mostInjured.maxHp, mostInjured.hp + healAmt);
          u.attackTimer = u.attackCooldown;
          u.swingAnim = 1.0;
          this.spawnRingVfx(mostInjured.x, mostInjured.z, 1.3, PALETTE.clericGlow, 0.45);
          this.spawnFloatText(mostInjured.x, 1.9, mostInjured.z, `+${healAmt}`, '#ffe380');
        }
      }

      if (u.kind === 'golem_clay' && u.specialTimer <= 0) {
        // Clay Golem taunt pulse draws nearby enemies onto itself
        u.specialTimer = 5.5;
        this.spawnRingVfx(u.x, u.z, 5.5, PALETTE.clayGlow, 0.55);
        const nearby = this.grid.queryRadius(u.x, u.z, 5.5, this.targetScratch);
        for (const e of nearby) {
          if (e.faction === 'enemy') e.targetId = u.id;
        }
        this.spawnFloatText(u.x, 2.3, u.z, 'TAUNT', '#e6b25e');
      }

      if (u.kind === 'golem_stone' && u.specialTimer <= 0) {
        const nearby = this.grid.queryRadius(u.x, u.z, 3.6, this.targetScratch);
        const foes = nearby.filter((e) => e.faction === 'enemy');
        if (foes.length >= 2) {
          u.specialTimer = 5.0;
          u.swingAnim = 1.0;
          this.spawnRingVfx(u.x, u.z, 3.6, PALETTE.stoneGlow, 0.5);
          this.arena.addShake(0.25);
          sound.playHit(true);
          for (const e of foes) {
            e.stunTimer = Math.max(e.stunTimer, 1.4);
            this.damageUnit(e, 26, '#87e5f5');
          }
        }
      }

      if (
        (u.kind === 'champion' ||
          u.kind === 'king' ||
          u.kind === 'king_fire' ||
          u.kind === 'king_ice' ||
          u.kind === 'king_lightning' ||
          u.kind === 'omniking') &&
        u.specialTimer <= 0
      ) {
        const targetPos = player && !player.dead ? player : u;
        u.swingAnim = 1.0;

        if (u.kind === 'king_fire') {
          u.specialTimer = 4.6;
          for (let k = 0; k < 3; k++) {
            const a = (k / 3) * Math.PI * 2 + this.battleElapsed;
            this.spawnTelegraphAoE(
              targetPos.x + Math.cos(a) * 3.2,
              targetPos.z + Math.sin(a) * 3.2,
              3.4,
              1.1,
              u.damage,
              'enemy',
              0xff6b24
            );
          }
        } else if (u.kind === 'king_ice') {
          u.specialTimer = 5.0;
          this.spawnTelegraphAoE(targetPos.x, targetPos.z, 5.2, 1.25, u.damage, 'enemy', 0x6ec9f0);
        } else if (u.kind === 'king_lightning') {
          u.specialTimer = 4.1;
          for (let k = 0; k < 4; k++) {
            this.spawnTelegraphAoE(
              targetPos.x + (Math.random() - 0.5) * 9,
              targetPos.z + (Math.random() - 0.5) * 9,
              2.6,
              0.95,
              u.damage,
              'enemy',
              0xc094ff
            );
          }
        } else if (u.kind === 'omniking') {
          // The Omniking cycles through Fire, Ice, and Lightning sovereign barrages!
          u.specialTimer = 3.8;
          const phase = this.omniCycleIdx++ % 3;
          if (phase === 0) {
            for (let k = 0; k < 4; k++) {
              const a = (k / 4) * Math.PI * 2 + this.battleElapsed;
              this.spawnTelegraphAoE(
                targetPos.x + Math.cos(a) * 3.8,
                targetPos.z + Math.sin(a) * 3.8,
                3.6,
                1.1,
                u.damage,
                'enemy',
                0xff6b24
              );
            }
          } else if (phase === 1) {
            this.spawnTelegraphAoE(targetPos.x, targetPos.z, 5.8, 1.2, u.damage, 'enemy', 0x6ec9f0);
          } else {
            for (let k = 0; k < 5; k++) {
              this.spawnTelegraphAoE(
                targetPos.x + (Math.random() - 0.5) * 10,
                targetPos.z + (Math.random() - 0.5) * 10,
                2.7,
                0.9,
                u.damage,
                'enemy',
                0xc094ff
              );
            }
          }
        } else {
          u.specialTimer = u.kind === 'king' ? 4.8 : 6.2;
          this.spawnTelegraphAoE(
            targetPos.x,
            targetPos.z,
            u.kind === 'king' ? 4.2 : 3.2,
            1.15,
            u.kind === 'king' ? 38 : 26,
            'enemy',
            0xd93b32
          );
        }
      }

      if (
        (u.kind === 'dragon_fire' || u.kind === 'dragon_ice' || u.kind === 'dragon_lightning') &&
        u.specialTimer <= 0
      ) {
        const targetPos = player && !player.dead ? player : u;
        u.swingAnim = 1.0;

        if (u.kind === 'dragon_fire') {
          // Sweeping triple Flame Breath blast!
          u.specialTimer = 5.0;
          const dx = targetPos.x - u.x;
          const dz = targetPos.z - u.z;
          const baseA = Math.atan2(dz, dx);
          for (let k = -1; k <= 1; k++) {
            const a = baseA + k * 0.36;
            const dist = 5.5 + (k === 0 ? 1.5 : 0);
            this.spawnTelegraphAoE(
              u.x + Math.cos(a) * dist,
              u.z + Math.sin(a) * dist,
              3.2,
              1.1,
              30,
              'enemy',
              0xff6b24
            );
          }
        } else if (u.kind === 'dragon_ice') {
          // Wide Glacial Blizzard telegraphed zone!
          u.specialTimer = 5.4;
          this.spawnTelegraphAoE(targetPos.x, targetPos.z, 4.8, 1.25, 28, 'enemy', 0x6ec9f0);
        } else {
          // Storm Dragon triple rapid lightning strike rings!
          u.specialTimer = 4.4;
          for (let k = 0; k < 3; k++) {
            const ox = (Math.random() - 0.5) * 8;
            const oz = (Math.random() - 0.5) * 8;
            this.spawnTelegraphAoE(
              targetPos.x + ox,
              targetPos.z + oz,
              2.5,
              0.95,
              28,
              'enemy',
              0xb78cff
            );
          }
        }
      }

      // --- Target Acquisition via Spatial Hash + Threat-Weighting Formula ---
      const searchRadius =
        u.faction === 'player'
          ? this.stance === 'defensive'
            ? 9.0
            : 18.0
          : 22.0;

      const candidates = this.grid.queryRadius(u.x, u.z, searchRadius, this.targetScratch);
      let bestTarget: Unit | null = null;
      let bestScore = -1;

      // Sticky preference if already locked onto a taunting Clay Golem
      if (u.faction === 'enemy' && u.targetId !== null) {
        const locked = this.unitMap.get(u.targetId);
        if (locked && !locked.dead && locked.kind === 'golem_clay') {
          const d = Math.hypot(locked.x - u.x, locked.z - u.z);
          if (d < 6.5) bestTarget = locked;
        }
      }

      if (!bestTarget) {
        for (let c = 0; c < candidates.length; c++) {
          const cand = candidates[c];
          if (cand.faction !== enemyFaction || cand.dead) continue;
          const dx = cand.x - u.x;
          const dz = cand.z - u.z;
          const distSq = Math.max(0.65, dx * dx + dz * dz);

          // Exact spec formula: Score = BasePriority / (Distance^2 * (1 + AssignedAttackers))
          let score = cand.threatPriority / (distSq * (1 + cand.assignedAttackers));

          // Small hysteresis bonus for keeping current target to prevent jitter
          if (cand.id === u.targetId) score *= 1.18;

          if (score > bestScore) {
            bestScore = score;
            bestTarget = cand;
          }
        }
      }

      // Fallback global scan only if nothing within local spatial radius
      if (!bestTarget && (u.faction === 'enemy' || this.stance === 'aggressive')) {
        for (let k = 0; k < this.units.length; k++) {
          const cand = this.units[k];
          if (cand.faction !== enemyFaction || cand.dead) continue;
          const dx = cand.x - u.x;
          const dz = cand.z - u.z;
          const distSq = Math.max(1, dx * dx + dz * dz);
          const score = cand.threatPriority / (distSq * (1 + cand.assignedAttackers));
          if (score > bestScore) {
            bestScore = score;
            bestTarget = cand;
          }
        }
      }

      if (bestTarget) {
        u.targetId = bestTarget.id;
        bestTarget.assignedAttackers++;
      } else {
        u.targetId = null;
      }

      // --- Boid Steering Forces ---
      let steerX = 0;
      let steerZ = 0;

      // 1. Separation (strong short-range repulsion via Spatial Hash neighbors)
      const sepRadius = u.radius * 2.55;
      const neighbors = this.grid.queryRadius(u.x, u.z, sepRadius, this.neighborScratch);
      for (let n = 0; n < neighbors.length; n++) {
        const other = neighbors[n];
        if (other.id === u.id || other.dead) continue;
        const dx = u.x - other.x;
        const dz = u.z - other.z;
        const dist = Math.hypot(dx, dz);
        const minSep = u.radius + other.radius + 0.14;
        if (dist < minSep) {
          const push = (minSep - dist) / Math.max(0.05, minSep);
          if (dist > 0.001) {
            steerX += (dx / dist) * push * 4.4;
            steerZ += (dz / dist) * push * 4.4;
          } else {
            steerX += (Math.random() - 0.5) * 3;
            steerZ += (Math.random() - 0.5) * 3;
          }
        }
      }

      // 2. Cohesion / Leash toward Necromancer for friendly minions
      if (u.faction === 'player' && player && !player.dead) {
        const dxP = player.x - u.x;
        const dzP = player.z - u.z;
        const distP = Math.hypot(dxP, dzP);
        if (this.recallTimer > 0) {
          // Hard recall surge
          if (distP > 2.2) {
            steerX += (dxP / distP) * 3.8;
            steerZ += (dzP / distP) * 3.8;
          }
        } else if (this.stance === 'defensive') {
          const guardRadius = 4.2;
          if (distP > guardRadius) {
            steerX += (dxP / distP) * 2.2;
            steerZ += (dzP / distP) * 2.2;
          }
        } else {
          // Gentle leash in aggressive swarm so stragglers stay in the fight
          if (distP > 13.0) {
            steerX += (dxP / distP) * 1.1;
            steerZ += (dzP / distP) * 1.1;
          }
        }
      }

      // 3. Goal / Combat engagement
      let attackingNow = false;
      if (bestTarget && !(u.faction === 'player' && this.recallTimer > 0)) {
        const dx = bestTarget.x - u.x;
        const dz = bestTarget.z - u.z;
        const dist = Math.hypot(dx, dz);
        const effectiveRange = u.attackRange + bestTarget.radius;

        if (dist <= effectiveRange) {
          attackingNow = true;
          u.facing = Math.atan2(dx, dz);

          // Ranged defenders (Mages / Clerics) kite slightly if enemies get too close
          if ((u.kind === 'mage' || u.kind === 'cleric') && dist < 4.2) {
            steerX -= (dx / Math.max(0.1, dist)) * 1.1;
            steerZ -= (dz / Math.max(0.1, dist)) * 1.1;
          }

          if (u.attackTimer <= 0) {
            this.performUnitAttack(u, bestTarget);
          }
        } else {
          steerX += (dx / dist) * 1.9;
          steerZ += (dz / dist) * 1.9;
        }
      }

      // Apply steering to velocity
      const slowMult = u.slowTimer > 0 ? 0.5 : 1.0;
      const speedCap = u.speed * slowMult * (this.recallTimer > 0 && u.faction === 'player' ? 1.45 : 1.0);
      const steerLen = Math.hypot(steerX, steerZ);

      let desiredVx = 0;
      let desiredVz = 0;
      if (steerLen > 0.05) {
        const factor = attackingNow ? Math.min(0.45, steerLen) : Math.min(1, steerLen);
        desiredVx = (steerX / steerLen) * speedCap * factor;
        desiredVz = (steerZ / steerLen) * speedCap * factor;
      }

      const accel = 1 - Math.exp(-10 * dt);
      u.vx += (desiredVx - u.vx) * accel;
      u.vz += (desiredVz - u.vz) * accel;
      u.x += u.vx * dt;
      u.z += u.vz * dt;
      this.clampToArena(u);

      if (!attackingNow && Math.hypot(u.vx, u.vz) > 0.3) {
        u.facing = Math.atan2(u.vx, u.vz);
      }
    }
  }

  private performUnitAttack(attacker: Unit, target: Unit): void {
    attacker.attackTimer = attacker.attackCooldown;
    attacker.swingAnim = 1.0;

    if (attacker.kind === 'mage') {
      // Telegraphed arcane AoE spell zone!
      this.spawnTelegraphAoE(target.x, target.z, 2.3, 1.05, attacker.damage, 'enemy', PALETTE.mageGlow);
      return;
    }

    if (attacker.kind === 'cleric') {
      // Minor golden bolt if no ally needed healing
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 13,
        (dz / len) * 13,
        attacker.damage,
        'enemy',
        PALETTE.clericGlow,
        0.4
      );
      return;
    }

    // Melee strike
    this.damageUnit(target, attacker.damage);

    // Blood Golem vampiric life-leech
    if (attacker.kind === 'golem_blood') {
      const leech = Math.round(attacker.damage * 0.35);
      attacker.hp = Math.min(attacker.maxHp, attacker.hp + leech);
      this.spawnBurstParticles(attacker.x, 1.1, attacker.z, PALETTE.bloodGlow, 4, 2.4);
    }

    // Boss cleave hits nearby friendly units
    if (
      attacker.kind === 'champion' ||
      attacker.kind === 'king' ||
      attacker.kind === 'king_fire' ||
      attacker.kind === 'king_ice' ||
      attacker.kind === 'king_lightning' ||
      attacker.kind === 'omniking'
    ) {
      const cleave = this.grid.queryRadius(target.x, target.z, attacker.kind === 'omniking' ? 3.2 : 2.3, []);
      for (const c of cleave) {
        if (c.faction === 'player' && c.id !== target.id) {
          this.damageUnit(c, Math.round(attacker.damage * 0.55));
        }
      }
      this.arena.addShake(attacker.kind === 'omniking' ? 0.24 : 0.14);
    }
  }

  private damageUnit(target: Unit, rawDamage: number, colorOverride?: string): void {
    if (target.dead || this.battleEnded) return;
    if (target.kind === 'necromancer' && this.teleportInvulnTimer > 0) return;

    // Bone shield absorbs damage for Necromancer
    if (target.kind === 'necromancer' && this.shieldActiveTimer > 0 && this.shieldHp > 0) {
      const absorbed = Math.min(this.shieldHp, rawDamage);
      this.shieldHp -= absorbed;
      rawDamage -= absorbed;
      this.spawnFloatText(target.x, 2.0, target.z, `BLOCKED`, '#7be8c4');
      if (this.shieldHp <= 0) {
        this.shieldActiveTimer = 0;
        this.arena.shieldGroup.visible = false;
      }
      if (rawDamage <= 0) return;
    }

    const dmg = Math.max(1, Math.round(rawDamage - target.armor * 0.55));
    target.hp -= dmg;
    target.hitFlash = 0.14;

    if (target.faction === 'enemy' && this.campaignState) {
      this.campaignState.totalDamageDealt += dmg;
    }

    if (target.faction === 'enemy' || target.kind === 'necromancer') {
      const col =
        colorOverride ?? (target.kind === 'necromancer' ? '#ff4d4d' : '#f0e2c6');
      this.spawnFloatText(
        target.x + (Math.random() - 0.5) * 0.4,
        1.6 * target.rig.root.scale.y,
        target.z,
        `${dmg}`,
        col
      );
    }

    if (target.hp <= 0) {
      this.killUnit(target);
    }
  }

  private killUnit(u: Unit): void {
    if (u.dead) return;
    u.dead = true;

    if (u.kind === 'necromancer') {
      this.spawnBurstParticles(u.x, 0.8, u.z, PALETTE.necroGlow, 24, 6);
      this.battleEnded = true;
      this.paused = true;
      this.input.resetAll();
      this.callbacks.onDefeat('Your Necromancer has fallen in battle. The horde crumbles to dust.');
      return;
    }

    if (u.faction === 'enemy') {
      this.campaignState.totalKills++;
      this.spawnBurstParticles(u.x, 0.6, u.z, 0x8f1d21, 9, 4.2);

      // Soul Siphon (innate starting heal-on-kill passive)
      if (this.player && !this.player.dead) {
        const healAmt = this.campaignState.soulSiphonHeal * (u.isBoss ? 3 : 1);
        if (this.player.hp < this.player.maxHp) {
          const gained = Math.min(this.player.maxHp - this.player.hp, healAmt);
          this.player.hp += gained;
          this.siphonHealAccum += gained;
          if (this.siphonToastTimer <= 0) this.siphonToastTimer = 0.22;
        }
        this.mana = Math.min(this.maxMana, this.mana + 2);
      }

      // Leave corpse marker that automatically raises into a Skeleton after 1.5s!
      const raiseSpeedMult = this.activeNode?.modifier?.includes('Rich Harvest') ? 0.8 : 1.0;
      const { mesh, ringMesh } = buildCorpseMesh();
      mesh.position.set(u.x, 0, u.z);
      this.arena.scene.add(mesh);

      this.corpses.push({
        id: this.nextId++,
        x: u.x,
        z: u.z,
        age: 0,
        raiseDuration: 1.5 * raiseSpeedMult,
        maxAge: 28,
        raised: false,
        exploded: false,
        mesh,
        ringMesh,
      });

      if (u.isBoss) {
        if (u.kind === 'dragon_fire' || u.kind === 'dragon_ice' || u.kind === 'dragon_lightning') {
          this.campaignState.dragonsSlain++;
        }
        this.arena.addShake(0.5);
        this.spawnBurstParticles(u.x, 1.2, u.z, PALETTE.kingGold, 28, 7.5);
        this.callbacks.onBanner(`${u.bossName?.toUpperCase() ?? 'CHAMPION'} VANQUISHED!`);
      }
    } else {
      // Friendly skeleton / golem bone burst
      this.spawnBurstParticles(u.x, 0.7, u.z, PALETTE.bone, 10, 4.2);
    }
  }

  private updateCorpses(dt: number): void {
    let skeletonCount = this.countKind('skeleton');

    for (let i = this.corpses.length - 1; i >= 0; i--) {
      const c = this.corpses[i];
      c.age += dt;

      if (c.exploded) {
        this.arena.scene.remove(c.mesh);
        this.corpses.splice(i, 1);
        continue;
      }

      const progress = Math.min(1, c.age / c.raiseDuration);
      const canRaise = skeletonCount < this.campaignState.skeletonCap;

      // Visual pulse on rising ring
      const scale = 0.55 + progress * 0.55;
      c.ringMesh.scale.set(scale, scale, 1);
      (c.ringMesh.material as THREE.MeshBasicMaterial).color.setHex(
        canRaise ? PALETTE.necroGlow : 0x7a5c4a
      );
      (c.ringMesh.material as THREE.MeshBasicMaterial).opacity = canRaise
        ? 0.4 + progress * 0.55
        : 0.25;

      if (canRaise && c.age >= c.raiseDuration) {
        c.raised = true;
        skeletonCount++;
        if (this.campaignState) this.campaignState.corpsesRaised++;
        this.spawnUnit('skeleton', 'player', c.x, c.z);
        this.spawnRingVfx(c.x, c.z, 1.25, PALETTE.necroGlow, 0.35);
        this.spawnBurstParticles(c.x, 0.3, c.z, PALETTE.necroGlow, 7, 3.2);
        sound.playRaiseSkeleton();

        this.arena.scene.remove(c.mesh);
        this.corpses.splice(i, 1);
        continue;
      }

      if (c.age >= c.maxAge) {
        this.arena.scene.remove(c.mesh);
        this.corpses.splice(i, 1);
      }
    }
  }

  private spawnProjectile(
    x: number,
    z: number,
    vx: number,
    vz: number,
    damage: number,
    faction: Faction,
    color: number,
    radius: number,
    pierceLeft = 0,
    visualScale = 1
  ): void {
    const mat = new THREE.MeshBasicMaterial({ color });
    const mesh = new THREE.Mesh(projectileGeo, mat);
    mesh.position.set(x, 0.85, z);
    mesh.rotation.y = Math.atan2(vx, vz);
    mesh.scale.setScalar(visualScale);
    this.arena.scene.add(mesh);

    this.projectiles.push({
      x,
      z,
      vx,
      vz,
      radius,
      damage,
      faction,
      life: 1.5,
      color,
      pierceLeft,
      hitIds: new Set<number>(),
      mesh,
    });
  }

  private updateProjectiles(dt: number): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      p.life -= dt;
      p.mesh.position.set(p.x, 0.85, p.z);

      let expired = false;
      const nearby = this.grid.queryRadius(p.x, p.z, p.radius + 1.2, this.neighborScratch);
      for (const u of nearby) {
        if (u.faction !== p.faction && !u.dead && !p.hitIds.has(u.id)) {
          const dist = Math.hypot(u.x - p.x, u.z - p.z);
          if (dist <= u.radius + p.radius) {
            p.hitIds.add(u.id);
            this.damageUnit(u, p.damage);
            this.spawnBurstParticles(p.x, 0.85, p.z, p.color, 6, 3.8);
            sound.playHit(false);
            if (p.pierceLeft > 0) {
              p.pierceLeft--;
            } else {
              expired = true;
              break;
            }
          }
        }
      }

      if (expired || p.life <= 0) {
        this.arena.scene.remove(p.mesh);
        this.projectiles.splice(i, 1);
      }
    }
  }

  private spawnLingeringBlizzard(
    x: number,
    z: number,
    radius: number,
    duration: number,
    damagePerTick: number,
    slowDuration: number,
    color: number
  ): void {
    const group = new THREE.Group();
    group.position.set(x, 0.05, z);

    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(radius, 32),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.2,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    disc.rotation.x = -Math.PI / 2;
    group.add(disc);

    const rim = new THREE.Mesh(
      new THREE.RingGeometry(radius - 0.2, radius, 32),
      new THREE.MeshBasicMaterial({
        color: 0xd8f8ff,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    rim.rotation.x = -Math.PI / 2;
    rim.position.y = 0.02;
    group.add(rim);

    this.arena.scene.add(group);
    this.lingeringZones.push({
      x,
      z,
      radius,
      life: duration,
      maxLife: duration,
      tickTimer: 0.65,
      damagePerTick,
      slowDuration,
      color,
      mesh: group,
    });
  }

  private updateLingeringZones(dt: number): void {
    for (let i = this.lingeringZones.length - 1; i >= 0; i--) {
      const z = this.lingeringZones[i];
      z.life -= dt;
      z.tickTimer -= dt;
      z.mesh.rotation.y += dt * 1.4;

      if (z.tickTimer <= 0) {
        z.tickTimer = 0.7;
        this.spawnBurstParticles(
          z.x + (Math.random() - 0.5) * z.radius,
          0.35,
          z.z + (Math.random() - 0.5) * z.radius,
          z.color,
          6,
          2.6
        );
        const hits = this.grid.queryRadius(z.x, z.z, z.radius + 1.2, []);
        for (const u of hits) {
          if (u.faction === 'enemy' && !u.dead && Math.hypot(u.x - z.x, u.z - z.z) <= z.radius + u.radius) {
            u.slowTimer = Math.max(u.slowTimer, z.slowDuration * 0.6);
            this.damageUnit(u, z.damagePerTick, '#9ee8ff');
          }
        }
      }

      if (z.life <= 0) {
        this.arena.scene.remove(z.mesh);
        this.lingeringZones.splice(i, 1);
      }
    }
  }

  private spawnTelegraphAoE(
    x: number,
    z: number,
    radius: number,
    delay: number,
    damage: number,
    faction: Faction,
    color: number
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
    });
  }

  private updateTelegraphs(dt: number): void {
    for (let i = this.telegraphs.length - 1; i >= 0; i--) {
      const t = this.telegraphs[i];
      t.age += dt;
      const ratio = Math.min(1, t.age / t.delay);
      t.fillMesh.scale.setScalar(0.05 + ratio * 0.95);

      if (t.age >= t.delay) {
        // Detonate telegraphed AoE
        this.spawnRingVfx(t.x, t.z, t.radius, t.color, 0.35);
        this.spawnBurstParticles(t.x, 0.4, t.z, t.color, 14, 5.2);
        const hits = this.grid.queryRadius(t.x, t.z, t.radius, []);
        for (const u of hits) {
          if (u.faction !== t.faction) {
            this.damageUnit(u, t.damage);
          }
        }
        this.arena.scene.remove(t.mesh);
        this.telegraphs.splice(i, 1);
      }
    }
  }

  private spawnBurstParticles(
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
      this.arena.scene.add(mesh);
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

  private updateParticles(dt: number): void {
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
        this.arena.scene.remove(p.mesh);
        this.particles.splice(i, 1);
      }
    }
  }

  private spawnRingVfx(x: number, z: number, radius: number, color: number, duration: number): void {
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
    this.arena.scene.add(mesh);
    this.transients.push({ mesh, life: duration, maxLife: duration, expandRate: 1 });
  }

  private spawnFirePillarVfx(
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
    this.arena.scene.add(pillar);
    this.transients.push({ mesh: pillar, life: 0.4, maxLife: 0.4 });
  }

  private spawnIceSpiresVfx(x: number, z: number, ringRadius: number, count: number): void {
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
      this.arena.scene.add(spire);
      this.transients.push({ mesh: spire, life: 0.95, maxLife: 0.95 });
    }
  }

  private spawnLightningArc(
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
      this.arena.scene.add(line);
      this.transients.push({ mesh: line, life: 0.26, maxLife: 0.26 });
    }
  }

  private updateTransients(dt: number): void {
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
        this.arena.scene.remove(tr.mesh);
        this.transients.splice(i, 1);
      }
    }
  }

  private spawnFloatText(x: number, y: number, z: number, text: string, color: string): void {
    if (this.floatingTexts.length > 42) return;
    const el = document.createElement('div');
    el.className = 'float-text';
    el.textContent = text;
    el.style.color = color;
    this.floatingLayer.appendChild(el);
    this.floatingTexts.push({ x, y, z, life: 0.72, maxLife: 0.72, el });
  }

  private updateFloatingTexts(dt: number): void {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life -= dt;
      ft.y += dt * 1.45;
      const { sx, sy } = this.arena.worldToScreen(ft.x, ft.y, ft.z);
      ft.el.style.left = `${sx}px`;
      ft.el.style.top = `${sy}px`;
      ft.el.style.opacity = `${Math.max(0, ft.life / ft.maxLife)}`;

      if (ft.life <= 0) {
        ft.el.remove();
        this.floatingTexts.splice(i, 1);
      }
    }
  }

  private updateVisualsAndCleanup(dt: number): void {
    const camQuat = this.arena.camera.quaternion;

    for (let i = this.units.length - 1; i >= 0; i--) {
      const u = this.units[i];
      if (u.dead) {
        this.arena.scene.remove(u.rig.root);
        this.unitMap.delete(u.id);
        this.units.splice(i, 1);
        continue;
      }

      const { rig } = u;
      rig.root.position.set(u.x, 0, u.z);
      rig.body.rotation.y = u.facing;

      // Chunky pixel-art walk bob & leg stride
      const speed = Math.hypot(u.vx, u.vz);
      if (speed > 0.25) {
        u.walkPhase += dt * (7.5 + speed * 1.1);
        rig.body.position.y = Math.abs(Math.sin(u.walkPhase)) * 0.1;
        rig.leftLeg.rotation.x = Math.sin(u.walkPhase) * 0.55;
        rig.rightLeg.rotation.x = -Math.sin(u.walkPhase) * 0.55;
      } else {
        rig.body.position.y *= 0.85;
        rig.leftLeg.rotation.x *= 0.8;
        rig.rightLeg.rotation.x *= 0.8;
      }

      // Weapon swing / dragon head lunge animation
      if (u.swingAnim > 0) {
        u.swingAnim = Math.max(0, u.swingAnim - dt * 4.5);
        rig.weaponPivot.rotation.x = Math.sin(u.swingAnim * Math.PI) * 1.15;
      } else {
        rig.weaponPivot.rotation.x = 0;
      }

      // Dragon wing-flapping animation
      if (rig.leftWing && rig.rightWing) {
        const flap = Math.sin(this.battleElapsed * 5.2 + u.id) * 0.42;
        rig.leftWing.rotation.z = flap;
        rig.rightWing.rotation.z = -flap;
      }

      // Hit flash / frost tint
      if (u.hitFlash > 0) {
        u.hitFlash = Math.max(0, u.hitFlash - dt);
        for (let m = 0; m < rig.hitFlashMeshes.length; m++) {
          (rig.hitFlashMeshes[m].material as THREE.MeshStandardMaterial).color.setHex(0xffffff);
        }
      } else if (u.slowTimer > 0) {
        for (let m = 0; m < rig.hitFlashMeshes.length; m++) {
          (rig.hitFlashMeshes[m].material as THREE.MeshStandardMaterial).color
            .setHex(rig.originalColors[m])
            .lerp(new THREE.Color(0x5ec8f5), 0.55);
        }
      } else {
        for (let m = 0; m < rig.hitFlashMeshes.length; m++) {
          (rig.hitFlashMeshes[m].material as THREE.MeshStandardMaterial).color.setHex(
            rig.originalColors[m]
          );
        }
      }

      // Overhead mini HP bar (billboarded toward camera, visible only when injured)
      if (rig.hpBarBg && rig.hpBarFill) {
        const damaged = u.hp < u.maxHp;
        rig.hpBarBg.visible = damaged;
        if (damaged) {
          rig.hpBarBg.quaternion.copy(camQuat);
          const ratio = Math.max(0.01, u.hp / u.maxHp);
          rig.hpBarFill.scale.x = ratio;
          rig.hpBarFill.position.x = -(1 - ratio) * 0.43;
        }
      }
    }
  }

  private renderDebugOverlay(): void {
    // Clear previous debug geometry
    if (this.debugLines) {
      this.arena.debugGroup.remove(this.debugLines);
      this.debugLines.geometry.dispose();
      this.debugLines = null;
    }
    while (this.debugCellsGroup.children.length > 0) {
      this.debugCellsGroup.remove(this.debugCellsGroup.children[0]);
    }

    // Draw occupied Spatial Hash cells
    const cellSize = this.grid.cellSize;
    const cellGeo = new THREE.PlaneGeometry(cellSize - 0.08, cellSize - 0.08);
    const cellMat = new THREE.MeshBasicMaterial({
      color: 0x52c472,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    for (const c of this.grid.getOccupiedCells()) {
      const m = new THREE.Mesh(cellGeo, cellMat);
      m.rotation.x = -Math.PI / 2;
      m.position.set((c.cx + 0.5) * cellSize, 0.04, (c.cz + 0.5) * cellSize);
      this.debugCellsGroup.add(m);
    }

    // Draw Skeleton -> Assigned Target distribution lines
    const linePts: number[] = [];
    for (const u of this.units) {
      if (u.dead || u.faction !== 'player' || u.kind === 'necromancer' || u.targetId === null) continue;
      const t = this.unitMap.get(u.targetId);
      if (!t || t.dead) continue;
      linePts.push(u.x, 0.45, u.z, t.x, 0.45, t.z);
    }
    if (linePts.length > 0) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(linePts, 3));
      const mat = new THREE.LineBasicMaterial({ color: 0x78e08f, transparent: true, opacity: 0.65 });
      this.debugLines = new THREE.LineSegments(geo, mat);
      this.arena.debugGroup.add(this.debugLines);
    }
  }

  private clampToArena(u: Unit): void {
    const limit = this.arena.arenaRadius - u.radius - 0.35;
    const dist = Math.hypot(u.x, u.z);
    if (dist > limit) {
      u.x = (u.x / dist) * limit;
      u.z = (u.z / dist) * limit;
    }
  }

  private countFaction(faction: Faction): number {
    let n = 0;
    for (let i = 0; i < this.units.length; i++) {
      if (!this.units[i].dead && this.units[i].faction === faction) n++;
    }
    return n;
  }

  private countKind(kind: UnitKind): number {
    let n = 0;
    for (let i = 0; i < this.units.length; i++) {
      if (!this.units[i].dead && this.units[i].kind === kind) n++;
    }
    return n;
  }

  public getHudSnapshot(): HudSnapshot {
    const player = this.player;
    const golems = this.units
      .filter((u) => !u.dead && u.faction === 'player' && u.golemVariant !== undefined)
      .map((g) => ({
        name:
          g.golemVariant === 'clay'
            ? 'Clay Colossus'
            : g.golemVariant === 'stone'
              ? 'Stone Monolith'
              : 'Blood Reaver',
        hp: g.hp,
        maxHp: g.maxHp,
        variant: g.golemVariant!,
      }));

    const isSkirmish = this.campaignState?.mode === 'skirmish';
    const nodeTitle = isSkirmish
      ? 'Milestone 1 Skirmish Arena'
      : `Realm ${this.campaignState?.realmLevel ?? 1}/${this.campaignState?.maxRealmLevels ?? 20} · ${this.activeNode?.name ?? 'Undead Conquest'}`;
    const nodeSubtitle = isSkirmish
      ? `Endless Wave ${this.skirmishWaveNum} • Spatial Hash & Boid Frontline Test`
      : this.bossSpawned
        ? `Boss Climax • Slay ${this.activeNode?.bossName ?? 'Champion'}`
        : `Tier ${(this.activeNode?.tier ?? 0) + 1} • Wave ${Math.max(1, this.waveIndex)} / ${this.totalWaves}${this.activeNode?.modifier ? ` • ${this.activeNode.modifier}` : ''}`;

    return {
      visible: this.running && !this.paused,
      mode: this.campaignState?.mode ?? 'campaign',
      nodeTitle,
      nodeSubtitle,
      royalGold: this.campaignState?.royalGold ?? 0,
      hp: player?.hp ?? 0,
      maxHp: player?.maxHp ?? 160,
      mana: this.mana,
      maxMana: this.maxMana,
      skeletonCount: this.countKind('skeleton'),
      skeletonCap: this.campaignState?.skeletonCap ?? 20,
      corpseCount: this.corpses.length,
      enemyCount: this.countFaction('enemy'),
      stance: this.stance,
      unlockedSpells: this.campaignState?.unlockedSpells ?? ['magic_missile', 'firestorm', 'frost_nova', 'chain_lightning'],
      spellLevels: this.campaignState?.spellLevels ?? {
        magic_missile: 1,
        firestorm: 1,
        frost_nova: 1,
        chain_lightning: 1,
      },
      spellPower: this.campaignState?.spellPower ?? 1,
      activeSpell: this.activeSpell,
      spellCooldowns: { ...this.spellCooldowns },
      teleportCooldown: this.teleportCooldown,
      shieldCooldown: this.shieldCooldown,
      shieldActiveTimer: this.shieldActiveTimer,
      shieldHp: this.shieldHp,
      shieldMaxHp: this.shieldMaxHp,
      explosionCooldown: this.explosionCooldown,
      bossName: this.activeBoss && !this.activeBoss.dead ? (this.activeBoss.bossName ?? 'Champion') : null,
      bossHp: this.activeBoss?.hp ?? 0,
      bossMaxHp: this.activeBoss?.maxHp ?? 1,
      golems,
      gamepadConnected: this.lastGamepadConnected,
      debugEnabled: this.arena.debugEnabled,
      muted: sound.muted,
      musicMuted: sound.musicMuted,
      hpRegen: this.campaignState?.hpRegen ?? 0,
      soulSiphonHeal: this.campaignState?.soulSiphonHeal ?? 3,
      cutscene: this.cutsceneBanner,
    };
  }
}
