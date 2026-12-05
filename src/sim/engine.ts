import * as THREE from 'three';
import {
  attachRuneTattoosToRig,
  buildArcaneDemonPortalMesh,
  buildBossSoulMesh,
  buildCorpseMesh,
  buildEndlessPortalMesh,
  buildEnemySoulDropMesh,
  buildInteractiveSarcophagusMesh,
  buildMagicMissileSkullMesh,
  buildMinionFadingSoulMesh,
  buildTreasureChestMesh,
  buildUnitRig,
  PALETTE,
  type BossSoulVisual,
} from '../art/voxelBuilder';
import { InputManager } from '../core/input';
import { grantRuneToCampaignState, resolvePlayerCharacterName } from '../core/progression';
import { telemetry } from '../core/telemetry';
import type { ArenaScene, ArenaTheme } from '../scene/arenaScene';
import { disposeObject3DResources } from '../scene/webglLifecycle';
import {
  isPointInsideAncientTree,
  resolveAncientTreeCollision,
} from '../scene/biomeSetSpec';
import { computeStartingGraveyardLayout } from '../scene/startingGraveyardSpec';
import { ShopScene3D } from '../scene/shopScene3d';
import { resolveShopTownContext, type ShopTownThemeConfig } from '../scene/shopSceneLayout';
import type { ShopItem } from '../campaign/mapGen';
import {
  ARCANE_DEMON_PORTAL_TUNING,
  BIOME_ENEMY_VARIANTS,
  canProceedPastAbyssalDemon,
  computeEarthElementalRise,
  EARTH_ELEMENTAL_TUNING,
  getBiomeVariantSpec,
  shouldSpawnArcaneDemonPortal,
  shouldSpawnRareEarthElemental,
} from './biomeVariants';
import { sound } from './audio';
import {
  canEndTownRound,
  canUnsealBossSoul,
  isKingBossKind,
  resolveBossSoulSpec,
  shouldRewardTalentPointOnSoulPickup,
  stepBossSoulPickup,
  type BossSoulSpec,
} from './bossSouls';
import {
  buildDecisionDialogueScript,
  computeTwoShotCameraFrame,
  getActiveDecisionBeat,
  resolveDecisionDialogueKind,
  type DecisionDialogueKind,
  type DecisionDialogueScript,
} from './decisionDialogue';
import {
  computeOmnikingRivalScaling,
  OMNIKING_ELEMENT_VISUALS,
  OMNIKING_STAGES,
  pickOmnikingRivalStage,
  resolveOmnikingStage,
  type OmnikingElement,
  type OmnikingStageNumber,
} from './bossPhases';
import {
  DEATH_REPLAY_CONFIG,
  DeathReplayRecorder,
  describeAttackerLabel,
  type DeathReplayData,
  type DeathReplayFrame,
} from './deathReplay';
import {
  BOSS_DEATH_SCENE_CONFIG,
  evaluateBossDeathScene,
  evaluatePlayerDeathScene,
  PLAYER_DEATH_SCENE_CONFIG,
} from './deathScenes';
import { HazardSystem, type HazardKind } from './hazards';
import {
  ALLY_DRAGON_BREATH_CONE,
  ALLY_DRAGON_FLY_DASH,
  applyDamageToBoneShield,
  applyHordeIncomingDamageMitigation,
  BEAR_CHARGE_TUNING,
  BOSS_ATTACK_TUNING,
  capBossHitDamageToPlayer,
  computeBoneShieldMaxHp,
  computeBossKillGoldReward,
  computeBossProgressionScaling,
  computeChainLightningManaRefund,
  computeClearBossSpawnPos,
  computeDragonArrivalPhase,
  computeDragonBreathConeOrigin,
  computeFlyDashArc,
  computeFrostNovaRadius,
  computeGroundEmergeArrival,
  computeKingRoyalKnightSummon,
  computeLionKingPosture,
  computeOffscreenSpawnRadius,
  computePlayerHordeScaling,
  computeSkirmishScaling,
  computeTownTeleportPhase,
  computeUnitScaling,
  computeZombieLumberGait,
  DRAGON_ARRIVAL_TOTAL_SEC,
  ENEMY_DRAGON_FLY_POUNCE,
  getBiomeEnemyScaling,
  getBossDialogue,
  getRoyalGoldAlert,
  HILL_GIANT_CLUB_CONE,
  ICE_STORM_ULT_TUNING,
  isAllyDragonKind,
  isAllyZombieKingKind,
  isBearKind,
  isBossDamageSource,
  isDragonBossKind,
  isLumberingUndeadKind,
  isTargetInClubCone,
  isTargetInDragonBreathCone,
  isValidCombatTarget,
  LION_KING_TUNING,
  mapDefeatedKingToAllyKind,
  pickDragonIntroHordeVictimId,
  pickNextSkeletonKind,
  pickRivalUniqueSpell,
  ROGUE_DRAGON_TUNING,
  ROYAL_GOLD_ACCRUAL,
  shouldAutoZombifyKingOnKill,
  shouldZombifySpiderOnKill,
  stepBoneShieldTick,
  TOWN_TELEPORT_ARRIVE_SEC,
  TOWN_TELEPORT_DEPART_SEC,
  ZOMBIE_LUMBER_TUNING,
  type SkeletonBreakdown,
} from './hordeRules';
import {
  applyRivalHordeMagicSteal,
  canRaiseCorpseWithSouls,
  computeHordeReplenishSpiritCost,
  computeMaxSouls,
  computeStartingSouls,
  evaluateMinionSoulFade,
  getEnemySoulDropSpec,
  resolveSoulPickupAllocation,
  RIVAL_SOUL_STEAL_TUNING,
  shouldMissileBeSkull,
  SOUL_ECONOMY,
  stepEnemySoulDrop,
  stepSoulMeterHealFirst,
  stepSoulMeterUpkeep,
  type EnemySoulDropSpec,
} from './soulEconomy';
import { SpatialHashGrid } from './spatialHash';
import {
  ARCANE_UPRISING_TUNING,
  computeSquirrelEventWaveCount,
  getSpecialEventCutscene,
  isUprisingEligibleLieutenant,
  isUprisingEligibleSkeleton,
  pickRivalNecroSpell,
  RIVAL_NECRO_TUNING,
  ROYAL_RETINUE_BOSS_NAMES,
  ROYAL_RETINUE_TUNING,
  selectUprisingTargets,
  SPECIAL_EVENT_META,
  SQUIRREL_EVENT_TUNING,
  stepRoyalRetinueTrigger,
  type SpecialEventCutsceneId,
} from './specialEvents';
import { VfxSystem } from './vfx';
import {
  computeCampaignWaveCounts,
  computeSkirmishWaveCounts,
  computeThemedWaveExtras,
  isCaveGoblinTheme,
  isForestAnimalOnlyTheme,
  isPlainsSavannaTheme,
  rollRandomSkirmishLevel,
  type SkirmishLevelConfig,
} from './waves';
import {
  buildProceduralDungeonScene,
  type DungeonVisualBundle,
} from '../scene/dungeonBuilder';
import {
  DUNGEON_LAYOUT_TUNING,
  generateProceduralDungeon,
  type DungeonRect,
  type ProceduralDungeonMap,
} from './levelMap';
import {
  pickUnownedRune,
  RUNE_DEFS,
  shouldSpawnEndlessChest,
  TREASURE_CHEST_BONUS_GOLD,
} from './runes';
import {
  computeSarcophagusSoulCosts,
  getSpiritSpecByKind,
  getSpiritSpecForTheme,
  SARCOPHAGUS_TUNING,
  stepSarcophagusChannel,
} from './spirits';
import {
  getSpellDisplayDamage,
  getSpellTierSpec,
  isFlyingKind,
  isSkeletonKind,
  isSpiritKind,
  SPELL_DEFS,
  SPELL_ORDER,
  UNIT_STATS,
  type CampaignNode,
  type CampaignState,
  type Corpse,
  type DragonElement,
  type Faction,
  type GolemVariant,
  type HordeStance,
  type SkeletonKind,
  type SpecialEventId,
  type SpellId,
  type TownTheme,
  type Unit,
  type UnitKind,
  type ZombieKingAllyKind,
} from '../types';
import { computeTitleMenuHordePlan } from '../ui/characterStats';
import type { CutsceneBannerState, HudSnapshot } from '../ui/hud';
import {
  buildEnemyHoverPreview,
  pickHoveredEnemyUnit,
} from '../ui/enemyPreview';
import {
  classifyMinimapUnitDot,
  type MinimapDot,
  type MinimapPoiMarker,
  type MinimapSnapshot,
} from '../ui/minimap';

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
  homingRate: number;
  homingRange: number;
  preferredTargetId: number | null;
  splashRadius?: number;
  fromPlayer?: boolean;
  isSkullShot?: boolean;
  sourceLabel?: string;
  sourceUnitId?: number;
  sourceKind?: UnitKind;
  hitIds: Set<number>;
  mesh: THREE.Object3D;
}

interface DroppedEnemySoul {
  x: number;
  z: number;
  value: number;
  tier: EnemySoulDropSpec['tier'];
  primaryHex: number;
  cssColor: string;
  age: number;
  maxAge: number;
  root: THREE.Group;
  core: THREE.Mesh;
  ring: THREE.Mesh;
}

interface DyingMinionAnim {
  x: number;
  z: number;
  baseScale: number;
  elapsed: number;
  bodyRoot: THREE.Group;
  bodyGroup: THREE.Group;
  bodyMats: THREE.MeshStandardMaterial[];
  soulGroup: THREE.Group;
  soulMats: THREE.MeshBasicMaterial[];
}

interface FallenLieutenantRecord {
  kind: UnitKind;
  name: string;
  maxHp: number;
  damage: number;
  golemVariant?: GolemVariant;
  golemInfusion?: string;
  allyDragonElement?: DragonElement;
  allySquirrelKingName?: string;
  allySquirrelSwarmSize?: number;
  allyZombieKingKind?: ZombieKingAllyKind;
  allyZombieKingName?: string;
  apprenticeElement?: DragonElement;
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
  hostile?: boolean;
  mesh: THREE.Group;
}

export interface EngineCallbacks {
  onBanner: (text: string) => void;
  onKingSoulPickup?: (bossKind: UnitKind, soulLabel: string) => void;
  onEndlessMilestoneBoon?: (floor: number, bossName: string, theme: TownTheme) => void;
  onAbyssalDemonSlain?: (demonName: string) => void;
  onNodeVictory: (node: CampaignNode | null) => void;
  onDefeat: (reason: string, deathReplay?: DeathReplayData) => void;
}

const projectileGeo = new THREE.BoxGeometry(0.28, 0.24, 0.56);

export class GameEngine {
  private readonly units: Unit[] = [];
  private readonly unitMap = new Map<number, Unit>();
  private readonly corpses: Corpse[] = [];
  private readonly projectiles: Projectile[] = [];
  private readonly lingeringZones: LingeringZone[] = [];

  private readonly vfx: VfxSystem;
  private readonly hazards: HazardSystem;
  private readonly deathReplay = new DeathReplayRecorder();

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
  // Soul Resource Meter & Collectible Dropped Enemy Souls + Dying Minion Soul-Fade Animations
  private souls = 12;
  private maxSouls = 30;
  private soulUpkeepPerSec = 0;
  private soulsStarving = false;
  private soulsHealingPlayer = false;
  private soulStarveTimer = 0;
  private droppedSouls: DroppedEnemySoul[] = [];
  private dyingMinions: DyingMinionAnim[] = [];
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

  // Cutscene state (Boss Intro, Dragon Fly-In/Roast, Boss Death Zoom, Player Slow-Mo Death, Decision Dialogue, Flame Ascension, Special Events & Town Teleport)
  private cutsceneMode:
    | 'none'
    | 'boss_intro'
    | 'ascension'
    | 'special_event'
    | 'town_teleport'
    | 'dragon_arrival'
    | 'boss_death'
    | 'player_death'
    | 'decision_dialogue' = 'none';
  private cutsceneTimer = 0;
  private cutsceneDuration = 3.5;
  private cutsceneBanner: CutsceneBannerState = {
    mode: 'none',
    speaker: '',
    role: '',
    quote: '',
    accentColor: '#f6d48a',
  };
  private cutsceneEventId: SpecialEventCutsceneId | null = null;
  private cutsceneFocusUnit: Unit | null = null;
  private cutsceneFocusPos = { x: 0, z: 0 };
  private cutsceneSpotlightHex = 0xffd166;
  private cutsceneVfxTimer = 0;
  private ascensionFlameTimer = 0;
  private pendingVictoryNode: CampaignNode | null = null;
  private pendingTeleportState: CampaignState | null = null;
  private pendingTeleportNode: CampaignNode | null = null;
  private townTeleportHasDeparture = false;
  private townTeleportSwapped = false;
  private dragonCutsceneUnit: Unit | null = null;
  private dragonCutsceneVictim: Unit | null = null;
  private dragonCutsceneElement: DragonElement = 'fire';
  private dragonCutsceneStartPos = { x: 0, z: 0 };
  private dragonCutsceneLandPos = { x: 0, z: 0 };
  private dragonCutsceneVictimPos = { x: 0, z: 0 };
  private dragonCutsceneLanded = false;
  private dragonCutsceneRoastStarted = false;
  private dragonCutsceneVictimRoasted = false;

  // Brief Boss Zoom-In Death Scene + Persistent Boss Soul Pickup (round waits until player claims it!)
  private bossDeathUnit: Unit | null = null;
  private bossDeathPos = { x: 0, z: 0 };
  private bossDeathSpec: BossSoulSpec | null = null;
  private bossDeathBurstDone = false;
  private activeBossSoul: {
    x: number;
    z: number;
    spec: BossSoulSpec;
    visual: BossSoulVisual;
    age: number;
    collected: boolean;
    sealed: boolean;
    sealedToastCooldown: number;
    vfxTimer: number;
  } | null = null;
  private bossSoulPostClaimTimer = 0;

  // Boss-Player Decision Dialogue scene (5-10s two-shot with heroic town-themed music!)
  private decisionDialogueScript: DecisionDialogueScript | null = null;
  private decisionDialoguePlayed = false;
  private decisionBossRig: THREE.Group | null = null;
  private decisionBossPos = { x: 0, z: 0 };
  private decisionPlayerPos = { x: 0, z: 0 };
  private lastDefeatedBossKind: UnitKind = 'champion';
  private lastDefeatedBossName = 'Champion';

  // Slow-Mo Player Death Scene (2.65s fade into particles) + Live Game Over Background state
  private pendingDefeatReason = '';
  private pendingDefeatReplay: DeathReplayData | undefined = undefined;
  private playerDeathPos = { x: 0, z: 0 };
  private playerDeathFadeMats: THREE.MeshStandardMaterial[] = [];
  private gameOverBgActive = false;
  private gameOverBgVfxTimer = 0;

  // Wave & battle flow
  private battleElapsed = 0;
  private hoverCursorX = 0;
  private hoverCursorZ = 0;
  private hoverCursorValid = false;
  private waveIndex = 0;
  private totalWaves = 3;
  private waveTimer = 0;
  private bossSpawned = false;
  private bossReinforceTimer = 10;
  private kingKnightSummonTimer = 0;
  private skirmishWaveTimer = 0;
  private skirmishWaveNum = 1;
  private skirmishLevel: SkirmishLevelConfig | null = null;
  private lastSkirmishTheme: TownTheme | null = null;
  private battleEnded = false;
  private activeChest: {
    x: number;
    z: number;
    opened: boolean;
    openAnim: number;
    visual: ReturnType<typeof buildTreasureChestMesh>;
  } | null = null;
  private activeSarcophagi: Array<{
    x: number;
    z: number;
    theme: TownTheme;
    opened: boolean;
    channelProgress: number;
    lidSlide: number;
    visual: ReturnType<typeof buildInteractiveSarcophagusMesh>;
  }> = [];
  private endlessPortal: {
    x: number;
    z: number;
    triggered: boolean;
    visual: ReturnType<typeof buildEndlessPortalMesh>;
  } | null = null;
  private arcaneDemonPortal: {
    x: number;
    z: number;
    triggered: boolean;
    visual: ReturnType<typeof buildArcaneDemonPortalMesh>;
  } | null = null;
  private arcaneDemonBossUnit: Unit | null = null;
  private earthElementalSpawnedThisBattle = false;
  private endlessBreatherTimer = 0;
  private interactPromptText: string | null = null;
  private activeDungeon: ProceduralDungeonMap | null = null;
  private dungeonVisual: DungeonVisualBundle | null = null;
  private recallAnchorX = 0;
  private recallAnchorZ = 0;

  // Royal Gold ambush, 100% Royal Retinue event, special events, Omniking multi-stage + random-stage Rival, talent ultimates & dynamic audio mood
  private bountyHunterSpawned = false;
  private royalRetinueCountdown = 0;
  private royalRetinueActive = false;
  private royalRetinueRemaining = 0;
  private royalRetinueBossUnit: Unit | null = null;
  private royalRetinueEscorts: Unit[] = [];
  private royalRetinueCount = 0;
  private rogueDragonSpawned = false;
  private uprisingCutsceneShown = false;
  private omnikingStage: OmnikingStageNumber = 1;
  private omnikingAmbientStormTimer = 0;
  private omnikingRivalTriggerStage: OmnikingStageNumber = 2;
  private omnikingRivalSpawned = false;
  private omnikingRivalUnit: Unit | null = null;
  private squirrelAmbushTimer = 9.0;
  private squirrelAmbushCount = 0;
  private telemetryHeartbeatTimer = 5.0;
  private battleMinHpRatio = 1.0;
  private battleOomSec = 0;
  private currentDynamicMood: 'battle' | 'miniboss' | 'boss' = 'battle';
  private missileCastCount = 0;
  private conjureGolemTimer = 26;
  private conjuredGolemsThisBattle = 0;
  private emergencyShieldCd = 0;
  private bossSpawnedAtSec = 0;
  private battleKills = 0;
  private burnDotTimer = 0.9;
  private readonly fallenLieutenants: FallenLieutenantRecord[] = [];

  // Sustain & feedback timers
  private lowManaToastTimer = 0;
  private regenTickDisplayTimer = 0;
  private siphonHealAccum = 0;
  private siphonToastTimer = 0;

  // Debug render timer
  private debugLines: THREE.LineSegments | null = null;
  private debugCellsGroup = new THREE.Group();

  // Title screen 3D fire showcase & live 3D town-themed shop diorama
  private titleFireActive = false;
  private titleFireGroup = new THREE.Group();
  private titleFireLight: THREE.PointLight | null = null;
  private titleEmberTimer = 0;
  private omniCycleIdx = 0;
  private shopScene: ShopScene3D | null = null;

  // Cached input state
  private lastGamepadConnected = false;

  constructor(
    private readonly arena: ArenaScene,
    private readonly input: InputManager,
    floatingLayer: HTMLElement,
    private readonly callbacks: EngineCallbacks
  ) {
    this.vfx = new VfxSystem(
      this.arena.scene,
      (x, y, z) => this.arena.worldToScreen(x, y, z),
      floatingLayer
    );
    this.hazards = new HazardSystem(this.arena, this.vfx, {
      queryRadius: (x, z, r) => this.grid.queryRadius(x, z, r, []),
      getUnits: () => this.units,
      damageUnit: (u, dmg, col, sourceLabel) =>
        this.damageUnit(u, dmg, col, sourceLabel ? { label: sourceLabel } : undefined),
      spawnForestBear: (x, z) => {
        const bear = this.spawnUnit('bear', 'wild', x, z);
        bear.bossName = 'Dire Forest Bear';
      },
      spawnCaveSpiders: (x, z, count) => {
        for (let i = 0; i < count; i++) {
          const a = (i / Math.max(1, count)) * Math.PI * 2 + Math.random() * 0.6;
          const r = 0.6 + Math.random() * 1.4;
          const sp = this.spawnUnit('spider', 'enemy', x + Math.cos(a) * r, z + Math.sin(a) * r);
          sp.enteringArena = false;
          sp.dropHeight = 13.5 + Math.random() * 2.5;
          sp.dropVy = -3.0;
          this.clampToArena(sp);
        }
      },
      countKind: (k) => this.countKind(k),
      onBanner: (text) => this.callbacks.onBanner(text),
    });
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

  public recordTelemetryBookmark(): void {
    const p = this.player;
    telemetry.log('player_marker', {
      nodeId: this.activeNode?.id ?? 'none',
      nodeName: this.activeNode?.name ?? 'Menu',
      theme: this.activeNode?.townTheme ?? this.skirmishLevel?.theme ?? 'default',
      specialEvent: this.activeNode?.specialEvent ?? null,
      battleSec: +this.battleElapsed.toFixed(1),
      hpPct: p ? Math.round((p.hp / Math.max(1, p.maxHp)) * 100) : null,
      manaPct: Math.round((this.mana / Math.max(1, this.maxMana)) * 100),
      enemies: this.countFaction('enemy'),
      skeletons: this.countAllSkeletons(),
    });
    void telemetry.flush();
  }

  private finishCutscene(): void {
    const prevMode = this.cutsceneMode;
    this.cutsceneMode = 'none';
    this.cutsceneTimer = 0;
    this.cutsceneEventId = null;
    if (this.cutsceneFocusUnit && !this.cutsceneFocusUnit.dead && this.cutsceneFocusUnit.dropHeight === undefined) {
      this.cutsceneFocusUnit.rig.root.position.y = 0;
    }
    this.cutsceneFocusUnit = null;
    this.cutsceneBanner = {
      mode: 'none',
      speaker: '',
      role: '',
      quote: '',
      accentColor: '#f6d48a',
    };
    this.arena.setSpotlight(false);
    this.arena.restorePlayerZoom();
    this.input.resetAll();

    if (this.player) {
      this.player.rig.root.position.y = 0;
    }

    if (prevMode === 'dragon_arrival') {
      const dragon = this.dragonCutsceneUnit;
      if (dragon && !dragon.dead) {
        dragon.x = this.dragonCutsceneLandPos.x;
        dragon.z = this.dragonCutsceneLandPos.z;
        dragon.enteringArena = false;
        dragon.rig.root.position.set(dragon.x, 0, dragon.z);
        dragon.rig.body.rotation.x = 0;
        dragon.rig.weaponPivot.rotation.x = 0;
        if (dragon.rig.leftWing && dragon.rig.rightWing) {
          dragon.rig.leftWing.rotation.z = 0;
          dragon.rig.rightWing.rotation.z = 0;
        }
      }
      const victim = this.dragonCutsceneVictim;
      if (victim && !victim.dead && !this.dragonCutsceneVictimRoasted) {
        this.dragonCutsceneVictimRoasted = true;
        victim.rig.root.visible = false;
        this.killUnit(victim);
      }
      this.dragonCutsceneUnit = null;
      this.dragonCutsceneVictim = null;
      this.dragonCutsceneLanded = false;
      this.dragonCutsceneRoastStarted = false;
      this.dragonCutsceneVictimRoasted = false;
    }

    if (prevMode === 'town_teleport') {
      // Ensure target town is loaded if the player skipped during the departure phase
      if (!this.townTeleportSwapped && this.pendingTeleportState) {
        this.startBattle(this.pendingTeleportState, this.pendingTeleportNode);
        this.townTeleportSwapped = true;
      }
      this.pendingTeleportState = null;
      this.pendingTeleportNode = null;
      this.restoreAllUnitRigTransforms();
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

    if (prevMode === 'boss_death') {
      const deadBoss = this.bossDeathUnit;
      const spec = this.bossDeathSpec;
      const bx = this.bossDeathPos.x;
      const bz = this.bossDeathPos.z;
      if (deadBoss) {
        if (!this.bossDeathBurstDone) {
          this.triggerBossDeathShatter(bx, bz, spec);
        }
        this.arena.scene.remove(deadBoss.rig.root);
        disposeObject3DResources(deadBoss.rig.root);
        this.unitMap.delete(deadBoss.id);
        const idx = this.units.indexOf(deadBoss);
        if (idx >= 0) this.units.splice(idx, 1);
      }
      this.bossDeathUnit = null;
      this.bossDeathSpec = null;
      this.bossDeathBurstDone = false;

      if (spec) {
        this.spawnBossSoulPickup(bx, bz, spec);
      }
    }

    if (prevMode === 'decision_dialogue') {
      if (this.decisionBossRig) {
        this.arena.scene.remove(this.decisionBossRig);
        disposeObject3DResources(this.decisionBossRig);
        this.decisionBossRig = null;
      }
      this.decisionDialogueScript = null;
      this.decisionDialoguePlayed = true;
      this.completeNodeVictory(true);
    }

    if (prevMode === 'player_death') {
      if (this.player) {
        this.player.rig.root.visible = false;
      }
      this.playerDeathFadeMats = [];
      this.gameOverBgActive = true;
      this.gameOverBgVfxTimer = 0;
      this.battleEnded = true;
      this.paused = true;
      this.input.resetAll();
      // Keep the zoomed-in ambient camera gently hovering over the dissolved spot behind Game Over!
      this.arena.setTargetZoom(14.8);
      this.arena.setSpotlight(true, this.playerDeathPos.x, this.playerDeathPos.z, 0x3b8c6e);
      this.callbacks.onDefeat(this.pendingDefeatReason, this.pendingDefeatReplay);
      this.pendingDefeatReplay = undefined;
    }
  }

  private restoreAllUnitRigTransforms(): void {
    for (let i = 0; i < this.units.length; i++) {
      const u = this.units[i];
      if (u.dead) continue;
      const baseScale = UNIT_STATS[u.kind].scale;
      u.rig.root.scale.set(baseScale, baseScale, baseScale);
      u.rig.root.position.set(u.x, u.dropHeight ?? 0, u.z);
      u.rig.body.rotation.x = 0;
      u.rig.weaponPivot.rotation.x = 0;
      u.rig.leftLeg.rotation.x = 0;
      u.rig.rightLeg.rotation.x = 0;
    }
  }

  /**
   * Plays a dramatic 2-phase Town-to-Town Teleportation Animation showing the Necromancer
   * and their entire undead horde warping out of the previous arena and materializing in the next town!
   */
  public teleportToBattle(state: CampaignState, node: CampaignNode | null): void {
    if (!node) {
      this.startBattle(state, null);
      return;
    }

    const hasDeparture = Boolean(this.player && !this.player.dead);
    this.input.resetAll();
    this.running = true;
    this.paused = false;
    this.battleEnded = false;
    this.pendingTeleportState = state;
    this.pendingTeleportNode = node;
    this.townTeleportHasDeparture = hasDeparture;
    this.townTeleportSwapped = false;

    const totalDur = (hasDeparture ? TOWN_TELEPORT_DEPART_SEC : 0) + TOWN_TELEPORT_ARRIVE_SEC;
    if (!hasDeparture) {
      this.startBattle(state, node);
      this.townTeleportSwapped = true;
      this.hideHordeForArrivalBeam();
    }

    this.cutsceneMode = 'town_teleport';
    this.cutsceneDuration = totalDur;
    this.cutsceneTimer = totalDur;
    this.cutsceneVfxTimer = 0;
    const heroName = resolvePlayerCharacterName(state.playerName);
    this.cutsceneBanner = {
      mode: 'town_teleport',
      speaker: node.name,
      role: `🌀 Horde Teleportation · Realm ${state.realmLevel}`,
      quote: hasDeparture
        ? `"A necrotic rift opens beneath ${heroName}'s legion — teleporting ${heroName} and the undead horde to ${node.name}!"`
        : `"Emerald lightning splits the sky as ${heroName} and the undead horde materialize in ${node.name}!"`,
      accentColor: '#b994ff',
    };

    const px = this.player?.x ?? 0;
    const pz = this.player?.z ?? 0;
    this.arena.setTargetZoom(16.5);
    this.arena.setSpotlight(true, px, pz, 0x9b5de5);
    this.spawnRingVfx(px, pz, 6.2, 0x9b5de5, 0.9);
    this.spawnRingVfx(px, pz, 4.2, PALETTE.necroGlow, 0.75);
    sound.playTownTeleport();
  }

  private hideHordeForArrivalBeam(): void {
    // Bury the Necromancer & entire undead horde underground so they erupt & crawl out of the dirt over 2.0s!
    for (let i = 0; i < this.units.length; i++) {
      const u = this.units[i];
      if (u.dead || u.faction !== 'player') continue;
      const baseScale = UNIT_STATS[u.kind].scale;
      u.rig.root.scale.set(baseScale, baseScale, baseScale);
      u.rig.root.position.set(u.x, -1.65, u.z);
      u.rig.body.rotation.x = 0.62;
    }
  }

  /**
   * Launches the full 3D town-themed Dark Market Bazaar scene inside the live ArenaScene,
   * reusing the current town's existing environment, weather & voxel character assets.
   */
  public enterShopScene(state: CampaignState, items: ShopItem[], initialIndex = 0): ShopTownThemeConfig {
    this.clearArena();
    const ctx = resolveShopTownContext(state);
    this.arena.setEnvironmentTheme(ctx.theme, ctx.isCastle);
    this.arena.reticleGroup.visible = false;
    this.shopScene = new ShopScene3D(this.arena.scene, ctx, state, items, initialIndex);
    this.running = true;
    this.paused = true;
    this.arena.setTargetZoom(18.2);
    sound.setMusicTheme(ctx.theme);
    sound.setMusicMood('title');
    return ctx;
  }

  public isShopSceneActive(): boolean {
    return this.shopScene !== null;
  }

  public selectShopBooth(index: number): void {
    this.shopScene?.setSelectedIndex(index);
  }

  public pickShopBoothAtScreen(clientX: number, clientY: number): number | null {
    if (!this.shopScene) return null;
    const ground = this.arena.screenToGround(clientX, clientY);
    return this.shopScene.pickBoothAtGround(ground.x, ground.z);
  }

  public celebrateShopPurchase(index: number): void {
    if (!this.shopScene) return;
    const pos = this.shopScene.getBoothPosition(index);
    if (!pos) return;
    this.arena.addShake(0.28);
    this.spawnRingVfx(pos.x, pos.z, 3.8, 0xffd166, 0.7);
    this.spawnRingVfx(pos.x, pos.z, 2.8, pos.accentHex, 0.55);
    this.spawnBurstParticles(pos.x, 1.8, pos.z, 0xffd166, 18, 5.8);
    this.spawnBurstParticles(pos.x, 1.5, pos.z, pos.accentHex, 12, 4.6);
    this.spawnFloatText(pos.x, 3.4, pos.z, 'PURCHASED!', '#ffe07a');
  }

  public celebrateShopReroll(): void {
    if (!this.shopScene) return;
    this.shopScene.triggerDonkeyCartCelebration();
    const cartIdx = this.shopScene.getDonkeyCartIndex();
    const cartPos = this.shopScene.getBoothPosition(cartIdx);
    this.arena.addShake(0.32);
    if (cartPos) {
      this.spawnRingVfx(cartPos.x, cartPos.z, 4.6, 0xffd166, 0.8);
      this.spawnRingVfx(cartPos.x, cartPos.z, 3.2, 0xffe89e, 0.6);
      this.spawnBurstParticles(cartPos.x, 1.9, cartPos.z, 0xffd166, 22, 6.2);
      this.spawnFloatText(cartPos.x, 3.3, cartPos.z, 'SHOPS REROLLED!', '#ffe07a');
    }
    // Restock shimmer bursts across all 5 newly rolled merchant booths!
    for (let i = 0; i < cartIdx; i++) {
      const pos = this.shopScene.getBoothPosition(i);
      if (!pos) continue;
      this.spawnRingVfx(pos.x, pos.z, 2.8, pos.accentHex, 0.65);
      this.spawnBurstParticles(pos.x, 1.6, pos.z, pos.accentHex, 10, 4.4);
      this.spawnBurstParticles(pos.x, 1.7, pos.z, 0xffd166, 6, 3.8);
    }
  }

  public getShopBoothScreenAnchors(): Array<{ index: number; sx: number; sy: number }> {
    if (!this.shopScene) return [];
    const out: Array<{ index: number; sx: number; sy: number }> = [];
    const count = this.shopScene.getBoothCount();
    const cartIdx = this.shopScene.getDonkeyCartIndex();
    for (let i = 0; i < count; i++) {
      const pos = this.shopScene.getBoothPosition(i);
      if (!pos) continue;
      const anchorY = i === cartIdx ? 3.05 : 3.55;
      const { sx, sy } = this.arena.worldToScreen(pos.x, anchorY, pos.z);
      out.push({ index: i, sx, sy });
    }
    return out;
  }

  public exitShopScene(): void {
    if (this.shopScene) {
      this.shopScene.dispose();
      this.shopScene = null;
    }
    this.arena.reticleGroup.visible = true;
    this.arena.setSpotlight(false);
    this.arena.restorePlayerZoom();
    sound.setMusicTheme('default');
  }

  /**
   * Sets up a dark-fantasy battle diorama ringed in roaring 3D fire behind the title screen,
   * reflecting the player's FULL horde + ALL recruited Lieutenants and progressively zooming
   * the camera out as more character types accumulate!
   */
  public startBackgroundShowcase(state?: CampaignState | null): void {
    this.clearArena();
    this.arena.setEnvironmentTheme('default');
    sound.setMusicTheme('default');
    sound.setMusicMood('title');
    this.running = true;
    this.paused = true;
    this.titleFireActive = true;
    this.gameOverBgActive = false;
    this.titleEmberTimer = 0;

    const plan = computeTitleMenuHordePlan(state);

    // Place Necromancer center-stage surrounded by ALL recruited Lieutenants & undead ranks!
    this.player = this.spawnUnit('necromancer', 'player', 0, 0);
    for (let i = 0; i < plan.placements.length; i++) {
      const p = plan.placements[i];
      const u = this.spawnUnit(p.kind, 'player', p.x, p.z);
      u.enteringArena = false;
      u.facing = Math.atan2(p.x, p.z);
      u.rig.body.rotation.y = u.facing;
    }
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.3;
      const kind: UnitKind = i % 4 === 0 ? 'mage' : i % 3 === 0 ? 'knight' : 'militia';
      const foe = this.spawnUnit(kind, 'enemy', Math.cos(a) * plan.enemyRingR, Math.sin(a) * plan.enemyRingR);
      foe.enteringArena = false;
    }

    // Zoom camera out smoothly as the horde accumulates more character types & Lieutenants!
    this.arena.setTargetZoom(plan.titleFrustum);

    // Ring of roaring voxel bonfires & warm hellfire glow sized cleanly outside the growing horde
    const flameColors = [0xff4d14, 0xff7b24, 0xffb830];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r = i % 2 === 0 ? plan.bonfireInnerR : plan.bonfireOuterR;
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
    this.kingKnightSummonTimer = 0;
    this.activeBoss = null;
    this.skirmishWaveNum = 1;
    this.skirmishWaveTimer = 14;
    this.stance = 'aggressive';
    this.recallTimer = 0;
    this.lowManaToastTimer = 0;
    this.regenTickDisplayTimer = 0;
    this.siphonHealAccum = 0;
    this.siphonToastTimer = 0;

    // Reset spells, mana & Soul Economy Meter
    this.maxMana = 100 + state.manaRegenBonus * 4 + (state.maxManaBonus ?? 0);
    this.mana = this.maxMana;
    this.maxSouls = computeMaxSouls(state.skeletonCap, state.soulMeterUpgradeBonus ?? 0);
    this.souls = computeStartingSouls(state.skeletonCap);
    this.soulUpkeepPerSec = 0;
    this.soulsStarving = false;
    this.soulsHealingPlayer = false;
    this.soulStarveTimer = 0;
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
    this.bossDeathUnit = null;
    this.bossDeathSpec = null;
    this.bossDeathBurstDone = false;
    this.bossSoulPostClaimTimer = 0;
    this.decisionDialogueScript = null;
    this.decisionDialoguePlayed = false;
    if (this.decisionBossRig) {
      this.arena.scene.remove(this.decisionBossRig);
      this.decisionBossRig = null;
    }
    this.gameOverBgActive = false;
    this.playerDeathFadeMats = [];
    this.pendingDefeatReason = '';
    this.pendingDefeatReplay = undefined;
    this.cutsceneBanner = { mode: 'none', speaker: '', role: '', quote: '', accentColor: '#f6d48a' };
    this.arena.setSpotlight(false);
    this.arena.restorePlayerZoom();

    // Match the 3D arena environment to the node's town theme & trigger monumental buildings on Castles!
    // In Endless Skirmish mode, roll a fresh random level (biome, hazards, music & optional castle ruins) every time!
    let theme: ArenaTheme = 'default';
    let isCastle = node?.type === 'castle';
    this.skirmishLevel = null;
    if (node?.townTheme) {
      theme = node.townTheme;
    } else if (state.mode === 'skirmish') {
      this.skirmishLevel = rollRandomSkirmishLevel(this.lastSkirmishTheme);
      this.lastSkirmishTheme = this.skirmishLevel.theme;
      theme = this.skirmishLevel.theme;
      isCastle = this.skirmishLevel.isCastle;
    } else if (state.mode === 'campaign') {
      theme = state.activeKingElement;
    }
    this.arena.setEnvironmentTheme(theme, isCastle, node?.specialEvent);
    this.arena.setCameraMode(state.mode === 'expedition' ? 'third_person' : 'iso');
    this.hazards.reset(theme);
    this.bountyHunterSpawned = false;
    this.royalRetinueCountdown = 0;
    this.royalRetinueActive = false;
    this.royalRetinueRemaining = 0;
    this.royalRetinueBossUnit = null;
    this.royalRetinueEscorts = [];
    this.rogueDragonSpawned = false;
    this.uprisingCutsceneShown = false;
    this.omnikingStage = 1;
    this.omnikingAmbientStormTimer = 2.6;
    this.omnikingRivalTriggerStage = pickOmnikingRivalStage();
    this.omnikingRivalSpawned = false;
    this.omnikingRivalUnit = null;
    this.squirrelAmbushTimer = 8.5;
    this.squirrelAmbushCount = 0;
    this.telemetryHeartbeatTimer = 5.0;
    this.battleMinHpRatio = 1.0;
    this.battleOomSec = 0;
    this.currentDynamicMood = 'battle';
    this.missileCastCount = 0;
    this.conjureGolemTimer = 26;
    this.conjuredGolemsThisBattle = 0;
    this.emergencyShieldCd = 0;
    this.bossSpawnedAtSec = 0;
    this.battleKills = 0;
    this.fallenLieutenants.length = 0;
    sound.setMusicTheme(theme === 'default' ? 'default' : theme);
    sound.setMusicMood('battle');

    // Spawn Necromancer (with Talent Tree HP, speed, and armor bonuses + etched Body Rune Tattoos!)
    this.player = this.spawnUnit('necromancer', 'player', 0, 0);
    attachRuneTattoosToRig(this.player.rig, state.runes);
    this.player.maxHp = Math.max(80, UNIT_STATS.necromancer.maxHp + state.maxHpBonus);
    this.player.hp = this.player.maxHp;
    this.player.speed = UNIT_STATS.necromancer.speed * (state.moveSpeedMult ?? 1);
    this.player.armor = UNIT_STATS.necromancer.armor + (state.armorBonus ?? 0);

    // Spawn interactive Biome Graveyard Sarcophagus in EVERY level's graveyard (all 3 modes)!
    const activeTownTheme: TownTheme = theme === 'default' ? 'neutral' : theme;
    this.spawnInteractiveSarcophagus(-4.4, -5.6, activeTownTheme);

    // Optional Arcane Abyssal Demon Portal in Arcane (`temple`) environments!
    if (shouldSpawnArcaneDemonPortal(activeTownTheme) && state.mode !== 'expedition') {
      this.spawnArcaneDemonPortal(
        ARCANE_DEMON_PORTAL_TUNING.portalOffsetX,
        ARCANE_DEMON_PORTAL_TUNING.portalOffsetZ
      );
    }

    // Campaign (`expedition`) Mode: generate Procedural Spine-and-Branch Dungeon + Hybrid Locked Boss Door!
    const shouldSpawnChest =
      state.mode === 'skirmish'
        ? shouldSpawnEndlessChest(state.endlessFloor ?? 1, state.lastEndlessChestFloor ?? 0)
        : Boolean(node?.hasTreasureChest && !state.chestSpawnedInRegion);

    if (state.mode === 'expedition') {
      const dungSeed =
        (state.realmLevel ?? 1) * 97 +
        (node?.tier ?? 0) * 31 +
        (node?.lane ?? 0) * 17 +
        (state.conqueredCount ?? 0) * 13;
      this.activeDungeon = generateProceduralDungeon({
        seed: dungSeed,
        hasTreasureChest: shouldSpawnChest,
        difficulty: state.difficulty,
      });
      this.dungeonVisual = buildProceduralDungeonScene(this.activeDungeon, activeTownTheme);
      this.arena.scene.add(this.dungeonVisual.root);
      this.arena.thirdPersonSpringArmCheck = (x: number, z: number) =>
        this.activeDungeon ? this.activeDungeon.isPointWalkable(x, z, 0.2, true) : true;

      // Populate Zero-Dud Offshoot Branches (Treasure Chest Vault, extra Sarcophagus Crypt)
      for (const room of this.activeDungeon.rooms) {
        if (room.kind === 'branch_chest' && shouldSpawnChest) {
          this.spawnTreasureChest(room.x, room.z);
          state.chestSpawnedInRegion = true;
        } else if (room.kind === 'branch_sarcophagus') {
          this.spawnInteractiveSarcophagus(room.x, room.z, activeTownTheme);
        } else if (
          room.kind === 'combat_hall' &&
          !this.arcaneDemonPortal &&
          shouldSpawnArcaneDemonPortal(activeTownTheme)
        ) {
          this.spawnArcaneDemonPortal(room.x + 5.2, room.z);
        }
      }
    } else {
      this.activeDungeon = null;
      this.arena.thirdPersonSpringArmCheck = null;
      // Conquest & Endless: spawn gleaming Treasure Chest in the open arena when eligible!
      if (shouldSpawnChest) {
        const chestAngle = ((state.realmLevel ?? 1) * 1.37 + (state.endlessFloor ?? 1) * 2.1) % (Math.PI * 2);
        const chestDist = Math.min(this.arena.arenaRadius - 7.5, 16.5);
        this.spawnTreasureChest(Math.cos(chestAngle) * chestDist, Math.sin(chestAngle) * chestDist);
        if (state.mode === 'skirmish') {
          state.lastEndlessChestFloor = state.endlessFloor ?? 1;
        } else {
          state.chestSpawnedInRegion = true;
        }
      }
    }

    const cmdMult = 1 + (state.talents?.talent_command ?? 0) * 0.18;
    const iceLieutMult = 1 + (state.talents?.talent_ice ?? 0) * 0.2;

    // Spawn persistent Undead Dragon lieutenants (towering above Golems!)
    (state.dragons ?? []).forEach((d, idx) => {
      const angle = (idx / Math.max(1, state.dragons.length)) * Math.PI * 2 + 1.1;
      const kind: UnitKind =
        d.element === 'fire'
          ? 'ally_dragon_fire'
          : d.element === 'ice'
            ? 'ally_dragon_ice'
            : 'ally_dragon_lightning';
      const unit = this.spawnUnit(kind, 'player', Math.cos(angle) * 4.2, Math.sin(angle) * 4.2);
      const dmgBoost = cmdMult * (d.element === 'ice' ? iceLieutMult : 1);
      const hpRatio = d.hp / Math.max(1, d.maxHp);
      unit.maxHp = Math.max(d.maxHp, unit.maxHp);
      unit.hp = Math.min(unit.maxHp, Math.max(80, Math.round(unit.maxHp * hpRatio)));
      unit.damage = Math.round((unit.damage + d.damageBonus) * dmgBoost);
      unit.allyDragonElement = d.element;
      unit.allyDragonName = d.name;
    });

    // Spawn persistent Golem lieutenants
    state.golems.forEach((g, idx) => {
      const angle = (idx / Math.max(1, state.golems.length)) * Math.PI * 2 + 0.5;
      const kind: UnitKind =
        g.variant === 'clay' ? 'golem_clay' : g.variant === 'stone' ? 'golem_stone' : 'golem_blood';
      const unit = this.spawnUnit(kind, 'player', Math.cos(angle) * 2.8, Math.sin(angle) * 2.8);
      const hpRatio = g.hp / Math.max(1, g.maxHp);
      unit.maxHp = Math.max(g.maxHp, unit.maxHp);
      unit.hp = Math.min(unit.maxHp, Math.max(40, Math.round(unit.maxHp * hpRatio)));
      unit.damage = Math.round(unit.damage * cmdMult);
      unit.golemVariant = g.variant;
      unit.golemInfusion = g.infusion;
    });

    // Spawn recruited Cultist Mage Apprentice lieutenants (top of horde hierarchy)
    (state.apprentices ?? []).forEach((ap, idx) => {
      const angle = (idx / Math.max(1, state.apprentices.length)) * Math.PI * 2 + 2.2;
      const kind: UnitKind =
        ap.element === 'fire'
          ? 'apprentice_fire'
          : ap.element === 'ice'
            ? 'apprentice_ice'
            : 'apprentice_lightning';
      const unit = this.spawnUnit(kind, 'player', Math.cos(angle) * 3.4, Math.sin(angle) * 3.4);
      const dmgBoost = cmdMult * (ap.element === 'ice' ? iceLieutMult : 1);
      const hpRatio = ap.hp / Math.max(1, ap.maxHp);
      unit.maxHp = Math.max(ap.maxHp, unit.maxHp);
      unit.hp = Math.min(unit.maxHp, Math.max(40, Math.round(unit.maxHp * hpRatio)));
      unit.damage = Math.round(unit.damage * dmgBoost);
      unit.apprenticeElement = ap.element;
      unit.apprenticeName = ap.name;
    });

    // Spawn recruited Squirrel King Lieutenants & their initial allied canopy squirrel horde!
    (state.squirrelKings ?? []).forEach((sk, idx) => {
      const angle = (idx / Math.max(1, state.squirrelKings?.length ?? 1)) * Math.PI * 2 + 1.65;
      const sx = Math.cos(angle) * 3.8;
      const sz = Math.sin(angle) * 3.8;
      const unit = this.spawnUnit('ally_squirrel_king', 'player', sx, sz);
      const hpRatio = sk.hp / Math.max(1, sk.maxHp);
      unit.maxHp = Math.max(sk.maxHp, unit.maxHp);
      unit.hp = Math.min(unit.maxHp, Math.max(80, Math.round(unit.maxHp * hpRatio)));
      unit.damage = Math.round((unit.damage + sk.damageBonus) * cmdMult);
      unit.allySquirrelKingName = sk.name;
      unit.allySquirrelSwarmSize = sk.swarmSize;
      unit.squirrelSummonTimer = 5.5;
      this.spawnCanopySquirrels(Math.max(4, sk.swarmSize), sx, sz, 'player');
    });

    // Spawn Zombified King Lieutenants (every slain Sovereign King, Omniking, Bear King & Raccoon King!)
    (state.zombieKings ?? []).forEach((zk, idx) => {
      const angle = (idx / Math.max(1, state.zombieKings?.length ?? 1)) * Math.PI * 2 + 2.75;
      const sx = Math.cos(angle) * 4.4;
      const sz = Math.sin(angle) * 4.4;
      const unit = this.spawnUnit(zk.kind, 'player', sx, sz);
      const hpRatio = zk.hp / Math.max(1, zk.maxHp);
      unit.maxHp = Math.max(zk.maxHp, unit.maxHp);
      unit.hp = Math.min(unit.maxHp, Math.max(90, Math.round(unit.maxHp * hpRatio)));
      unit.damage = Math.round((unit.damage + zk.damageBonus) * cmdMult);
      unit.allyZombieKingKind = zk.kind;
      unit.allyZombieKingName = zk.name;
    });

    // Spawn starting Skeleton swarm following power & distribution hierarchy
    const skelCount = Math.min(state.skeletonCap, state.startingSkeletons);
    for (let i = 0; i < skelCount; i++) {
      const a = (i / Math.max(1, skelCount)) * Math.PI * 2;
      const r = 2.0 + (i % 3) * 0.9;
      const skKind = this.pickNextSkeletonKind();
      this.spawnUnit(skKind, 'player', Math.cos(a) * r, Math.sin(a) * r);
    }

    // Spawn Friendly Skeleton Ghosts rising from the starting graveyard!
    // They always aid the Necromancer in battle, cost zero cap/upkeep, and can never be recruited.
    const gyLayout = computeStartingGraveyardLayout();
    for (const gPos of gyLayout.ghostSpawns) {
      this.spawnUnit('skeleton_ghost', 'player', gPos.x, gPos.z);
    }

    // Spawn Friendly Undead Horde Bats swooping alongside your army!
    const startBats = Math.min(4, Math.max(2, Math.floor(state.startingSkeletons / 3)));
    for (let i = 0; i < startBats; i++) {
      const a = (i / Math.max(1, startBats)) * Math.PI * 2 + 0.4;
      this.spawnUnit('ally_bat', 'player', Math.cos(a) * 3.1, Math.sin(a) * 3.1);
    }

    if (state.mode === 'skirmish') {
      this.totalWaves = 999;
      const skTheme = this.skirmishLevel?.theme ?? 'neutral';
      const isBiomeSwarmOnly =
        isForestAnimalOnlyTheme(skTheme) ||
        isCaveGoblinTheme(skTheme) ||
        isPlainsSavannaTheme(skTheme);
      if (!isBiomeSwarmOnly) {
        this.spawnDefenderRing(16, 4, 2, 4, this.arena.arenaRadius + 3.5);
      }
      this.spawnThemedExtrasForWave(skTheme, 1, 1, 1, false);
      const levelLabel = this.skirmishLevel
        ? `${this.skirmishLevel.name.toUpperCase()}${this.skirmishLevel.isCastle ? ' (CASTLE)' : ''}`
        : 'SKIRMISH ARENA';
      this.callbacks.onBanner(`⚔ ENDLESS SKIRMISH: ${levelLabel} — SURVIVE THE HORDE!`);
    } else if (state.mode === 'expedition' && node) {
      this.totalWaves = 3;
      this.waveTimer = 999; // Expedition waves trigger organically as you push through rooms & reach the Boss Door!
      this.callbacks.onBanner(
        `🏰 CAMPAIGN EXPEDITION: ${node.name.toUpperCase()} — BREAK THE 3 SEALS & UNLOCK THE BOSS DOOR!`
      );
    } else if (node) {
      this.totalWaves =
        state.difficulty === 'easy'
          ? node.type === 'castle'
            ? 3
            : 2
          : state.difficulty === 'hard'
            ? node.type === 'castle'
              ? 5
              : 4
            : node.type === 'castle'
              ? 4
              : 3 + (node.tier >= 2 ? 1 : 0);
      this.waveTimer = 0.85;
      if (node.specialEvent) {
        const ev = SPECIAL_EVENT_META[node.specialEvent];
        this.callbacks.onBanner(
          `${ev.icon} ${ev.label.toUpperCase()} — ${node.name.toUpperCase()}`
        );
      } else {
        this.callbacks.onBanner(`INVADING ${node.name.toUpperCase()}`);
      }
    }

    telemetry.log('battle_start', {
      mode: state.mode,
      difficulty: state.difficulty,
      realmLevel: state.realmLevel,
      nodeId: node?.id ?? 'skirmish',
      nodeName: node?.name ?? this.skirmishLevel?.name ?? 'Skirmish',
      nodeType: node?.type ?? 'skirmish',
      theme,
      specialEvent: node?.specialEvent ?? null,
      royalGold: Math.round(state.royalGold),
      skeletons: skelCount,
      lieutenants: {
        dragons: state.dragons?.length ?? 0,
        golems: state.golems.length,
        apprentices: state.apprentices?.length ?? 0,
        squirrelKings: state.squirrelKings?.length ?? 0,
      },
    });
  }

  private clearArena(): void {
    for (const u of this.units) {
      this.arena.scene.remove(u.rig.root);
      disposeObject3DResources(u.rig.root);
    }
    this.units.length = 0;
    this.unitMap.clear();
    if (this.activeBossSoul) {
      this.arena.scene.remove(this.activeBossSoul.visual.root);
      disposeObject3DResources(this.activeBossSoul.visual.root);
      this.activeBossSoul = null;
    }
    for (const ds of this.droppedSouls) {
      this.arena.scene.remove(ds.root);
      disposeObject3DResources(ds.root);
    }
    this.droppedSouls.length = 0;
    for (const dm of this.dyingMinions) {
      this.arena.scene.remove(dm.bodyRoot);
      disposeObject3DResources(dm.bodyRoot);
      this.arena.scene.remove(dm.soulGroup);
      disposeObject3DResources(dm.soulGroup);
    }
    this.dyingMinions.length = 0;
    if (this.decisionBossRig) {
      this.arena.scene.remove(this.decisionBossRig);
      disposeObject3DResources(this.decisionBossRig);
      this.decisionBossRig = null;
    }
    this.decisionDialogueScript = null;
    this.decisionDialoguePlayed = false;
    this.bossSoulPostClaimTimer = 0;
    this.bossDeathUnit = null;
    this.bossDeathSpec = null;
    this.bossDeathBurstDone = false;
    this.playerDeathFadeMats = [];
    if (this.activeChest) {
      this.arena.scene.remove(this.activeChest.visual.root);
      disposeObject3DResources(this.activeChest.visual.root);
      this.activeChest = null;
    }
    for (const sarc of this.activeSarcophagi) {
      this.arena.scene.remove(sarc.visual.root);
      disposeObject3DResources(sarc.visual.root);
    }
    this.activeSarcophagi.length = 0;
    if (this.endlessPortal) {
      this.arena.scene.remove(this.endlessPortal.visual.root);
      disposeObject3DResources(this.endlessPortal.visual.root);
      this.endlessPortal = null;
    }
    if (this.arcaneDemonPortal) {
      this.arena.scene.remove(this.arcaneDemonPortal.visual.root);
      disposeObject3DResources(this.arcaneDemonPortal.visual.root);
      this.arcaneDemonPortal = null;
    }
    this.arcaneDemonBossUnit = null;
    this.earthElementalSpawnedThisBattle = false;
    if (this.dungeonVisual) {
      this.arena.scene.remove(this.dungeonVisual.root);
      disposeObject3DResources(this.dungeonVisual.root);
      this.dungeonVisual = null;
    }
    this.activeDungeon = null;
    this.arena.thirdPersonSpringArmCheck = null;
    this.arena.setCameraMode('iso');
    this.endlessBreatherTimer = 0;
    this.interactPromptText = null;

    for (const c of this.corpses) this.arena.scene.remove(c.mesh);
    this.corpses.length = 0;

    for (const p of this.projectiles) this.arena.scene.remove(p.mesh);
    this.projectiles.length = 0;

    for (const z of this.lingeringZones) this.arena.scene.remove(z.mesh);
    this.lingeringZones.length = 0;

    this.hazards.clear();
    this.vfx.clear();
    this.deathReplay.reset();

    while (this.titleFireGroup.children.length > 0) {
      this.titleFireGroup.remove(this.titleFireGroup.children[0]);
    }
    this.titleFireLight = null;
    this.titleFireActive = false;

    if (this.shopScene) {
      this.shopScene.dispose();
      this.shopScene = null;
    }
    this.arena.reticleGroup.visible = true;
    this.arena.shieldGroup.visible = false;
    this.arena.setSpotlight(false);
    this.arena.restorePlayerZoom();
    this.cutsceneMode = 'none';
    this.cutsceneEventId = null;
    this.cutsceneFocusUnit = null;
    this.royalRetinueCountdown = 0;
    this.royalRetinueActive = false;
    this.royalRetinueRemaining = 0;
    this.royalRetinueBossUnit = null;
    this.royalRetinueEscorts = [];
    this.kingKnightSummonTimer = 0;
    this.dragonCutsceneUnit = null;
    this.dragonCutsceneVictim = null;
    this.dragonCutsceneLanded = false;
    this.dragonCutsceneRoastStarted = false;
    this.dragonCutsceneVictimRoasted = false;
    this.grid.clear();
  }

  private spawnUnit(kind: UnitKind, faction: Faction, x: number, z: number): Unit {
    const base = UNIT_STATS[kind];
    const rig = buildUnitRig(kind, base.scale, faction);
    rig.root.position.set(x, 0, z);
    this.arena.scene.add(rig.root);

    const isSkirmish = this.campaignState?.mode === 'skirmish';
    const isPlayerHordeMinion = faction === 'player' && kind !== 'necromancer';
    const enemyScaling = computeUnitScaling({
      faction,
      difficulty: this.campaignState?.difficulty ?? 'standard',
      realmLevel: this.campaignState?.realmLevel ?? 1,
      nodeTier: this.activeNode ? this.activeNode.tier : null,
      royalGold: this.campaignState?.royalGold ?? 0,
      isCampaign: this.campaignState?.mode === 'campaign',
      skirmishWave: isSkirmish ? this.skirmishWaveNum : undefined,
    });
    const hordeScaling = isPlayerHordeMinion
      ? computePlayerHordeScaling({
          realmLevel: this.campaignState?.realmLevel ?? 1,
          nodeTier: this.activeNode ? this.activeNode.tier : null,
          isCampaign: this.campaignState?.mode === 'campaign',
          skirmishWave: isSkirmish ? this.skirmishWaveNum : undefined,
        })
      : { hpMult: 1, dmgMult: 1, bonusArmor: 0 };
    const biomeScaling =
      faction === 'enemy' || faction === 'wild'
        ? getBiomeEnemyScaling(this.getActiveTownTheme())
        : { hpMult: 1, dmgMult: 1, bonusArmor: 0 };
    const hpMult = isPlayerHordeMinion ? hordeScaling.hpMult : enemyScaling.hpMult * biomeScaling.hpMult;
    const dmgMult = isPlayerHordeMinion ? hordeScaling.dmgMult : enemyScaling.dmgMult * biomeScaling.dmgMult;
    const skirmishBonusArmor =
      isSkirmish && (faction === 'enemy' || faction === 'wild')
        ? computeSkirmishScaling(this.skirmishWaveNum).bonusArmor + biomeScaling.bonusArmor
        : isPlayerHordeMinion
          ? hordeScaling.bonusArmor
          : biomeScaling.bonusArmor;

    const flying = isFlyingKind(kind);
    const spawnedOutside =
      faction !== 'player' && Math.hypot(x, z) > this.arena.arenaRadius - base.radius - 0.5;

    const unit: Unit = {
      id: this.nextId++,
      kind,
      faction,
      x,
      z,
      vx: 0,
      vz: 0,
      facing: 0,
      hp: Math.round(base.maxHp * hpMult),
      maxHp: Math.round(base.maxHp * hpMult),
      radius: base.radius,
      speed: base.speed,
      damage: Math.round(base.damage * dmgMult),
      attackRange: base.attackRange,
      attackCooldown: base.attackCooldown,
      attackTimer: Math.random() * 0.35,
      armor: base.armor + skirmishBonusArmor,
      threatPriority: base.threatPriority,
      targetId: null,
      assignedAttackers: 0,
      hitFlash: 0,
      swingAnim: 0,
      walkPhase: Math.random() * Math.PI * 2,
      slowTimer: 0,
      burnTimer: 0,
      stunTimer: 0,
      betrayedTimer: 0,
      specialTimer: 2.5 + Math.random() * 2,
      enteringArena: spawnedOutside,
      isFlying: flying,
      flyHeight: flying
        ? kind === 'lightning_eagle'
          ? 2.35
          : kind === 'flying_demon'
            ? 2.15
            : kind === 'fire_elemental'
              ? 1.45
              : kind === 'ally_bat'
                ? 1.55
                : 1.65
        : undefined,
      teleportCooldown: 3.2 + Math.random() * 2.5,
      chargeCooldown: 1.8 + Math.random() * 2.4,
      chargeTimer: 0,
      flyDashCooldown: 2.4 + Math.random() * 1.8,
      flyDashTimer: 0,
      breathConeTimer: 0,
      breathConeTickTimer: 0,
      strafeDir: Math.random() < 0.5 ? 1 : -1,
      strafeTimer: 1.6 + Math.random() * 1.8,
      rivalSummonTimer: 4.5,
      rivalSoulStealCooldown: 4.8 + Math.random() * 2.2,
      rivalSoulCharge: 0,
      squirrelSummonTimer: 5.5,
      dead: false,
      rig,
    };

    this.units.push(unit);
    this.unitMap.set(unit.id, unit);
    return unit;
  }

  private spawnCanopySquirrels(
    count: number,
    focusX?: number,
    focusZ?: number,
    faction: Faction = 'enemy'
  ): Unit | null {
    const baseA = Math.random() * Math.PI * 2;
    let lead: Unit | null = null;
    const isAlly = faction === 'player';
    for (let s = 0; s < count; s++) {
      let sx: number;
      let sz: number;
      if (focusX !== undefined && focusZ !== undefined) {
        const a = baseA + (s / Math.max(1, count)) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
        const r = (isAlly ? 2.4 : 3.5) + Math.random() * (isAlly ? 4.4 : 6.2);
        sx = focusX + Math.cos(a) * r;
        sz = focusZ + Math.sin(a) * r;
        const limit = this.arena.arenaRadius - 2.0;
        const d = Math.hypot(sx, sz);
        if (d > limit) {
          sx = (sx / d) * limit;
          sz = (sz / d) * limit;
        }
      } else {
        const a = baseA + (s / Math.max(1, count)) * Math.PI * 1.9 + (Math.random() - 0.5) * 0.35;
        const r = 20 + Math.random() * 9.0;
        sx = Math.cos(a) * r;
        sz = Math.sin(a) * r;
      }
      const sq = this.spawnUnit('squirrel', faction, sx, sz);
      sq.dropHeight = 7.0 + Math.random() * 4.5;
      sq.dropVy = -2.6;
      if (!lead) lead = sq;
      this.spawnBurstParticles(sx, 6.2, sz, isAlly ? PALETTE.necroGlow : 0x4ca64c, 4, 3.6);
    }
    return lead;
  }

  private spawnRivalHorde(centerX: number, centerZ: number, count: number): void {
    const kinds: UnitKind[] = [
      'skeleton',
      'skeleton',
      'skeleton_archer',
      'skeleton_mage',
      'skeleton',
      'skeleton_archer',
      'skeleton_mage',
      'skeleton_brute',
    ];
    for (let i = 0; i < count; i++) {
      const a = (i / Math.max(1, count)) * Math.PI * 2 + Math.random() * 0.35;
      const dist = 2.0 + (i % 3) * 1.1;
      const sx = centerX + Math.cos(a) * dist;
      const sz = centerZ + Math.sin(a) * dist;
      const kind = kinds[i % kinds.length];
      const minion = this.spawnUnit(kind, 'enemy', sx, sz);
      minion.isRivalMinion = true;
      // Rival skeletons spawn off-screen with their master or right inside the ring when summoned
      minion.enteringArena = Math.hypot(sx, sz) > this.arena.arenaRadius - minion.radius - 0.5;
      this.spawnRingVfx(sx, sz, 1.35, 0xff3864, 0.4);
    }
  }

  private spawnDefenderRing(
    militia: number,
    knights: number,
    clerics: number,
    mages: number,
    radius = this.arena.arenaRadius + 6.0,
    archers = 0,
    crossbowmen = 0,
    giants = 0
  ): void {
    const list: UnitKind[] = [];
    for (let i = 0; i < militia; i++) list.push('militia');
    for (let i = 0; i < knights; i++) list.push('knight');
    for (let i = 0; i < giants; i++) list.push('giant');
    for (let i = 0; i < archers; i++) list.push('archer');
    for (let i = 0; i < crossbowmen; i++) list.push('crossbowman');
    for (let i = 0; i < clerics; i++) list.push('cleric');
    for (let i = 0; i < mages; i++) list.push('mage');

    const total = list.length;
    const baseAngle = Math.random() * Math.PI * 2;
    const offscreenBase = Math.max(radius, computeOffscreenSpawnRadius(this.arena.arenaRadius, 0));

    for (let i = 0; i < total; i++) {
      const kind = list[i];
      const a = baseAngle + (i / total) * Math.PI * 2 + (Math.random() - 0.5) * 0.18;
      // Place ranged defenders slightly behind frontline melee & giants as they charge in from off-screen
      const isRanged =
        kind === 'mage' || kind === 'cleric' || kind === 'archer' || kind === 'crossbowman';
      const extraR = isRanged ? 2.8 : kind === 'knight' || kind === 'giant' ? 0.2 : 1.0;
      const r = offscreenBase + extraR + Math.random() * 2.4;
      this.spawnUnit(kind, 'enemy', Math.cos(a) * r, Math.sin(a) * r);
    }
  }

  private spawnNextCampaignWave(): void {
    if (!this.activeNode) return;
    this.waveIndex++;
    const rg = this.campaignState?.royalGold ?? 0;
    const counts = computeCampaignWaveCounts(
      this.activeNode.tier,
      this.waveIndex,
      this.campaignState?.realmLevel ?? 1,
      rg,
      this.campaignState?.difficulty ?? 'standard'
    );
    const isForestAnimalsOnly =
      isForestAnimalOnlyTheme(this.activeNode.townTheme) &&
      this.activeNode.type !== 'castle' &&
      this.activeNode.type !== 'dragon_lair' &&
      this.activeNode.specialEvent !== 'rival_necromancer';
    const isCaveGoblinsOnly =
      isCaveGoblinTheme(this.activeNode.townTheme) &&
      this.activeNode.type !== 'castle' &&
      this.activeNode.type !== 'dragon_lair' &&
      this.activeNode.specialEvent !== 'rival_necromancer';
    const isPlainsSavannaOnly =
      isPlainsSavannaTheme(this.activeNode.townTheme) &&
      this.activeNode.type !== 'castle' &&
      this.activeNode.type !== 'dragon_lair' &&
      this.activeNode.specialEvent !== 'rival_necromancer';

    if (!isForestAnimalsOnly && !isCaveGoblinsOnly && !isPlainsSavannaOnly) {
      this.spawnDefenderRing(
        counts.militia,
        counts.knights,
        counts.clerics,
        counts.mages,
        computeOffscreenSpawnRadius(this.arena.arenaRadius, 0),
        counts.archers,
        counts.crossbowmen,
        counts.giants
      );
    }

    const extras = this.spawnThemedExtrasForWave(
      this.activeNode.townTheme,
      this.activeNode.tier,
      this.waveIndex,
      this.campaignState?.realmLevel ?? 1,
      this.activeNode.specialEvent === 'rival_necromancer'
    );

    telemetry.log('wave_spawn', {
      waveIndex: this.waveIndex,
      totalWaves: this.totalWaves,
      royalGold: Math.round(rg),
      counts,
      extras,
    });
    this.callbacks.onBanner(
      rg >= 75
        ? `WAVE ${this.waveIndex} / ${this.totalWaves} — ROYAL BOUNTY LEGION!`
        : rg >= 50
          ? `WAVE ${this.waveIndex} / ${this.totalWaves} — CROWN MOBILIZED!`
          : `WAVE ${this.waveIndex} / ${this.totalWaves}`
    );
  }

  private spawnThemedExtrasForWave(
    theme: TownTheme,
    tier: number,
    waveIndex: number,
    realmLevel: number,
    isRivalEvent = false
  ) {
    // Theme-specific creatures & off-screen flying enemies (Forest is strictly animal-only: majority squirrels, snakes, spiders, wolves, Bear King & Raccoon King!)
    const extras = computeThemedWaveExtras({
      theme,
      tier,
      waveIndex,
      realmLevel,
      difficulty: this.campaignState?.difficulty ?? 'standard',
      isRivalEvent,
    });

    const spawnOffscreenPack = (kind: UnitKind, qty: number, isFlying = false): void => {
      if (qty <= 0) return;
      const packAngle = Math.random() * Math.PI * 2;
      for (let i = 0; i < qty; i++) {
        const a = packAngle + (i - (qty - 1) / 2) * 0.22 + (Math.random() - 0.5) * 0.14;
        const r = computeOffscreenSpawnRadius(this.arena.arenaRadius, Math.random() * 4.0, isFlying);
        this.spawnUnit(kind, 'enemy', Math.cos(a) * r, Math.sin(a) * r);
      }
    };

    spawnOffscreenPack('bat', extras.bats, true);
    spawnOffscreenPack('flying_demon', extras.flyingDemons, true);
    spawnOffscreenPack('fire_elemental', extras.fireElementals, true);
    spawnOffscreenPack('gryphon', extras.gryphons, true);
    spawnOffscreenPack('gargoyle', extras.gargoyles, true);
    spawnOffscreenPack('imp', extras.imps, false);
    spawnOffscreenPack('wolf', extras.wolves, false);
    spawnOffscreenPack('spider', extras.spiders, false);
    spawnOffscreenPack('snake', extras.snakes, false);
    spawnOffscreenPack('lumberjack', extras.lumberjacks, false);
    if (extras.squirrels > 0) {
      // Scatter majority forest squirrel packs around the woodland perimeter
      const sqGroups = 3;
      for (let g = 0; g < sqGroups; g++) {
        const q = Math.floor(extras.squirrels / sqGroups) + (g < extras.squirrels % sqGroups ? 1 : 0);
        spawnOffscreenPack('squirrel', q, false);
      }
    }
    if (extras.goblins > 0) {
      // Cave primary enemy: scatter Goblin packs around the cavern
      const gGroups = 3;
      for (let g = 0; g < gGroups; g++) {
        const q = Math.floor(extras.goblins / gGroups) + (g < extras.goblins % gGroups ? 1 : 0);
        spawnOffscreenPack('goblin', q, false);
      }
    }
    spawnOffscreenPack('bear', extras.caveBears, false);
    for (let cs = 0; cs < extras.caveSkeletons; cs++) {
      const a = Math.random() * Math.PI * 2;
      const r = computeOffscreenSpawnRadius(this.arena.arenaRadius, Math.random() * 3.5, false);
      this.spawnUnit(cs % 3 === 0 ? 'skeleton_archer' : 'skeleton', 'enemy', Math.cos(a) * r, Math.sin(a) * r);
    }
    spawnOffscreenPack('polar_bear', extras.polarBears, false);
    spawnOffscreenPack('chicken', extras.chickens, false);
    // Dust Bowl Plains Savanna Herd & Supporting Pride
    spawnOffscreenPack('bison', extras.bison, false);
    spawnOffscreenPack('zebra', extras.zebras, false);
    spawnOffscreenPack('monkey', extras.monkeys, false);
    spawnOffscreenPack('plains_shaman', extras.plainsShamans, false);
    spawnOffscreenPack('lion', extras.lions, false);
    for (let elIdx = 0; elIdx < extras.elephants; elIdx++) {
      const a = Math.random() * Math.PI * 2;
      const r = computeOffscreenSpawnRadius(this.arena.arenaRadius, 2.5, false);
      const ele = this.spawnUnit('elephant', 'enemy', Math.cos(a) * r, Math.sin(a) * r);
      if (elIdx === 0 && extras.elephants > 0) {
        ele.bossName = 'Bull Savanna Elephant';
      }
    }

    // Three Thematic Enemy Variants unique to this Biome!
    for (const bv of extras.biomeVariants) {
      spawnOffscreenPack(bv.kind, bv.count, isFlyingKind(bv.kind));
    }

    // Rare Giant Earth Elemental rising dramatically out of the ground!
    const activeEarthCount = this.units.filter((u) => !u.dead && u.kind === 'earth_elemental').length;
    if (
      shouldSpawnRareEarthElemental({
        tier,
        waveIndex,
        isEndless: this.campaignState?.mode === 'skirmish',
        alreadyActiveCount: activeEarthCount,
        alreadySpawnedThisBattle: this.earthElementalSpawnedThisBattle,
      })
    ) {
      this.spawnRareEarthElemental();
    }

    // Biome Mini-Bosses: Electrical Eagle (Lightning), Bear King & Raccoon King (Forest), Frost Yeti (Ice), Huge Cave Ogre (Cave)!
    const spawnBiomeMiniBoss = (kind: UnitKind, title: string, banner: string, isFlying = false): void => {
      const a = Math.random() * Math.PI * 2;
      const r = computeOffscreenSpawnRadius(this.arena.arenaRadius, 2.5, isFlying);
      const mb = this.spawnUnit(kind, 'enemy', Math.cos(a) * r, Math.sin(a) * r);
      mb.bossName = title;
      this.callbacks.onBanner(banner);
    };
    for (let i = 0; i < extras.lightningEagles; i++) {
      spawnBiomeMiniBoss('lightning_eagle', 'Voltalon, Storm Eagle', '⚡ ELECTRICAL EAGLE MINIBOSS SWOOPS FROM THE CLOUDS!', true);
    }
    for (let i = 0; i < extras.bearKings; i++) {
      spawnBiomeMiniBoss('bear_king', 'Ursus, Forest Bear King', '🐻 FOREST BEAR KING CHARGES INTO BATTLE!', false);
    }
    for (let i = 0; i < extras.raccoonKings; i++) {
      spawnBiomeMiniBoss('raccoon_king', 'Bandit-King Slyclaw', '🦝 RACCOON KING AMBUSHES FROM THE UNDERBRUSH!', false);
    }
    for (let i = 0; i < extras.yetis; i++) {
      spawnBiomeMiniBoss('yeti', 'Glacius, Abominable Yeti', '❄ FROST YETI MINIBOSS STORMS THE ARENA!', false);
    }
    for (let i = 0; i < extras.ogres; i++) {
      spawnBiomeMiniBoss('ogre', 'Grommash, Cave Ogre Brute', '👹 HUGE CAVE OGRE MINI-BOSS SMASHES INTO THE CAVERN!', false);
    }
    // Forest Large Tusked Orc Mini-Bosses accompanied by Axe-Throwing Trolls!
    for (let i = 0; i < extras.orcs; i++) {
      const orcAngle = Math.random() * Math.PI * 2;
      const orcRadius = computeOffscreenSpawnRadius(this.arena.arenaRadius, 2.5, false);
      const ox = Math.cos(orcAngle) * orcRadius;
      const oz = Math.sin(orcAngle) * orcRadius;
      const orc = this.spawnUnit('orc', 'enemy', ox, oz);
      orc.bossName = i === 0 ? 'Grimjaw, Forest Orc Warlord' : 'Tuskbreaker Orc Chieftain';
      // Spawn accompanying Axe-Throwing Trolls flanking each Orc!
      const escortCount = Math.max(2, Math.ceil(extras.trolls / Math.max(1, extras.orcs)));
      for (let t = 0; t < escortCount; t++) {
        const ta = orcAngle + (t - (escortCount - 1) / 2) * 0.2;
        const tr = orcRadius + 1.8 + (t % 2) * 1.1;
        this.spawnUnit('troll', 'enemy', Math.cos(ta) * tr, Math.sin(ta) * tr);
      }
      if (i === 0) {
        this.callbacks.onBanner('🪓 LARGE FOREST ORC WARLORD & AXE-THROWING TROLLS CHARGE INTO THE WOODS!');
      }
    }
    // Fire Levels: Three-Headed Fire-Spitting Hydras!
    for (let i = 0; i < extras.hydras; i++) {
      spawnBiomeMiniBoss('hydra', 'Pyroscale, Three-Headed Fire Hydra', '🔥 A FIRE-SPITTING HYDRA RISES FROM THE EMBERS!', false);
    }

    for (let i = 0; i < extras.rivalAcolytes; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = computeOffscreenSpawnRadius(this.arena.arenaRadius, 2.0);
      const rx = Math.cos(a) * r;
      const rz = Math.sin(a) * r;
      const rival = this.spawnUnit('rival_necromancer', 'enemy', rx, rz);
      rival.bossName =
        theme === 'temple' ? 'Arcane Necromancer' : 'Rival Bone Acolyte';
      rival.hp = Math.round(rival.maxHp * RIVAL_NECRO_TUNING.acolyteHpRatio);
      rival.maxHp = rival.hp;
      rival.rivalMaxSpellTier = RIVAL_NECRO_TUNING.defaultSpellTier;
      this.spawnRivalHorde(rx, rz, RIVAL_NECRO_TUNING.acolyteInitialHorde);
      sound.playRivalNecroArrival();
      this.callbacks.onBanner(
        theme === 'temple'
          ? '💀 AN ARCANE NECROMANCER RISES AND SUMMONS A DARK HORDE!'
          : '💀 A RIVAL NECROMANCER MARCHES IN WITH A LARGE UNDEAD HORDE!'
      );
    }
    return extras;
  }

  /**
   * Selects one of the PLAYER'S HORDE skeletons inside the arena (or spawns a fresh
   * skeletal minion beside the player if the horde currently has zero skeletons) so an
   * arriving Dragon swoops down and dramatically roasts one of your own minions!
   * Never targets the Necromancer or permanently deletes persistent Lieutenants.
   */
  private selectOrSpawnDragonVictim(): Unit {
    const maxDist = this.arena.arenaRadius * 0.86;
    const victimId = pickDragonIntroHordeVictimId(this.units, maxDist);
    if (victimId !== null) {
      const found = this.unitMap.get(victimId);
      if (found && !found.dead) return found;
    }

    // Player currently has no living skeletons in the arena — conjure a doomed skeleton from the horde
    const px = this.player?.x ?? 0;
    const pz = this.player?.z ?? 0;
    const angle = Math.random() * Math.PI * 2;
    const offset = 4.2;
    let vx = px + Math.cos(angle) * offset;
    let vz = pz + Math.sin(angle) * offset;
    const maxR = Math.min(this.arena.arenaRadius * 0.65, 16);
    const curR = Math.hypot(vx, vz);
    if (curR > maxR) {
      vx = (vx / curR) * maxR;
      vz = (vz / curR) * maxR;
    }
    const victim = this.spawnUnit('skeleton', 'player', vx, vz);
    victim.enteringArena = false;
    victim.rig.root.position.set(vx, 0, vz);
    return victim;
  }

  /**
   * Dramatic 4-phase Dragon arrival cutscene:
   * 1) Dragon swoops in from high off-screen, 2) slams down in a seismic landing,
   * 3) blasts an elemental breath stream roasting a panicked NPC victim to ash,
   * 4) rears up and roars toward the Necromancer before battle resumes.
   */
  private startDragonArrivalCutscene(dragon: Unit, isRogue: boolean): void {
    const element: DragonElement =
      dragon.kind === 'dragon_ice'
        ? 'ice'
        : dragon.kind === 'dragon_lightning'
          ? 'lightning'
          : 'fire';
    const victim = this.selectOrSpawnDragonVictim();

    // Place landing zone ~4.8 units from the doomed NPC, clamped safely inside the arena
    let dirX = victim.x;
    let dirZ = victim.z;
    let dirLen = Math.hypot(dirX, dirZ);
    if (dirLen < 0.5) {
      const a = Math.random() * Math.PI * 2;
      dirX = Math.cos(a);
      dirZ = Math.sin(a);
      dirLen = 1;
    }
    const nx = dirX / dirLen;
    const nz = dirZ / dirLen;
    const roastGap = 4.9;
    let landX = victim.x + nx * roastGap;
    let landZ = victim.z + nz * roastGap;
    const maxLandR = Math.max(4, this.arena.arenaRadius - 3.6);
    const landR = Math.hypot(landX, landZ);
    if (landR > maxLandR) {
      // Approach from opposite side toward center if victim is near the rim
      landX = victim.x - nx * roastGap;
      landZ = victim.z - nz * roastGap;
    }

    // Start dragon high off-screen along the approach vector
    const approachX = landX - victim.x;
    const approachZ = landZ - victim.z;
    const approachLen = Math.max(0.01, Math.hypot(approachX, approachZ));
    const ax = approachX / approachLen;
    const az = approachZ / approachLen;
    const startX = landX + ax * 21;
    const startZ = landZ + az * 21;

    dragon.x = startX;
    dragon.z = startZ;
    dragon.enteringArena = false;
    dragon.facing = Math.atan2(landX - startX, landZ - startZ);
    dragon.rig.root.position.set(startX, 14.5, startZ);
    dragon.rig.body.rotation.y = dragon.facing;

    this.dragonCutsceneUnit = dragon;
    this.dragonCutsceneVictim = victim;
    this.dragonCutsceneElement = element;
    this.dragonCutsceneStartPos = { x: startX, z: startZ };
    this.dragonCutsceneLandPos = { x: landX, z: landZ };
    this.dragonCutsceneVictimPos = { x: victim.x, z: victim.z };
    this.dragonCutsceneLanded = false;
    this.dragonCutsceneRoastStarted = false;
    this.dragonCutsceneVictimRoasted = false;

    this.cutsceneMode = 'dragon_arrival';
    this.cutsceneEventId = isRogue ? 'dragon_intrusion' : null;
    this.cutsceneFocusUnit = dragon;
    this.cutsceneFocusPos = { x: landX, z: landZ };
    this.cutsceneDuration = DRAGON_ARRIVAL_TOTAL_SEC;
    this.cutsceneTimer = DRAGON_ARRIVAL_TOTAL_SEC;
    this.cutsceneVfxTimer = 0;

    if (isRogue) {
      const info = getSpecialEventCutscene('dragon_intrusion', {
        dragonElement: element,
        bossName: dragon.bossName,
        playerName: this.getPlayerName(),
      });
      this.cutsceneSpotlightHex = info.spotlightHex;
      this.cutsceneBanner = {
        mode: 'special_event',
        speaker: info.speaker,
        role: info.role,
        quote: info.quote,
        accentColor: info.accentColor,
        isSpecialEvent: true,
      };
    } else {
      const info = getBossDialogue(dragon.kind, dragon.bossName ?? 'Ancient Dragon', this.getPlayerName());
      this.cutsceneSpotlightHex = info.colorHex;
      this.cutsceneBanner = {
        mode: 'boss_intro',
        speaker: dragon.bossName ?? 'Ancient Dragon',
        role: info.role,
        quote: info.quote,
        accentColor: info.colorCss,
      };
      sound.setMusicMood('boss');
    }

    this.input.resetAll();
    this.arena.setTargetZoom(16.2);
    this.arena.setSpotlight(true, landX, landZ, this.cutsceneSpotlightHex);
    this.spawnRingVfx(landX, landZ, 4.4, this.cutsceneSpotlightHex, 1.4);
    this.spawnFloatText(victim.x, 2.3, victim.z, 'DRAGON!!', '#ffe07a');
    sound.playDragonIntrusion();
  }

  private getPlayerName(): string {
    return resolvePlayerCharacterName(this.campaignState?.playerName);
  }

  private startBossIntroCutscene(boss: Unit): void {
    const info = getBossDialogue(boss.kind, boss.bossName ?? 'Champion', this.getPlayerName());
    this.cutsceneMode = 'boss_intro';
    this.cutsceneDuration = 5.8;
    this.cutsceneTimer = this.cutsceneDuration;
    this.cutsceneBanner = {
      mode: 'boss_intro',
      speaker: boss.bossName ?? 'Champion',
      role: info.role,
      quote: info.quote,
      accentColor: info.colorCss,
      isSpecialEvent: Boolean(this.activeNode?.specialEvent),
    };
    this.input.resetAll();
    this.arena.setTargetZoom(13.5);
    this.arena.setSpotlight(true, boss.x, boss.z, info.colorHex);
    sound.setMusicMood('boss');
  }

  private startSpecialEventCutscene(
    event: SpecialEventCutsceneId,
    focusUnit: Unit | null,
    focusX: number,
    focusZ: number,
    opts?: {
      dragonElement?: DragonElement;
      bossName?: string;
      turnedCount?: number;
      turnedLieutenants?: number;
    }
  ): void {
    const info = getSpecialEventCutscene(event, { ...opts, playerName: this.getPlayerName() });
    this.cutsceneMode = 'special_event';
    this.cutsceneEventId = event;
    this.cutsceneFocusUnit = focusUnit;
    this.cutsceneFocusPos = { x: focusX, z: focusZ };
    this.cutsceneSpotlightHex = info.spotlightHex;
    this.cutsceneDuration = info.durationSec;
    this.cutsceneTimer = info.durationSec;
    this.cutsceneVfxTimer = 0;
    this.cutsceneBanner = {
      mode: 'special_event',
      speaker: info.speaker,
      role: info.role,
      quote: info.quote,
      accentColor: info.accentColor,
      isSpecialEvent: true,
    };
    this.input.resetAll();
    this.arena.setTargetZoom(info.zoomFrustum);
    this.arena.setSpotlight(true, focusX, focusZ, info.spotlightHex);
  }

  private startAscensionCutscene(node: CampaignNode | null): void {
    this.cutsceneMode = 'ascension';
    this.cutsceneDuration = 5.2;
    this.cutsceneTimer = this.cutsceneDuration;
    this.ascensionFlameTimer = 0;
    this.pendingVictoryNode = node;
    const heroName = this.getPlayerName();
    this.cutsceneBanner = {
      mode: 'ascension',
      speaker: `${heroName} · Ascension`,
      role: node?.kingElement === 'omni' ? 'Eternal Dominion' : 'Sovereign Slain',
      quote:
        node?.kingElement === 'omni'
          ? `"The Omniking's tri-elemental crown ignites within me. All ten realms belong to ${heroName} and the dead!"`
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

  private startBossDeathScene(boss: Unit): void {
    const spec = resolveBossSoulSpec(boss.kind, this.activeNode?.townTheme, boss.bossName);
    this.lastDefeatedBossKind = boss.kind;
    this.lastDefeatedBossName = boss.bossName ?? 'Champion';
    this.bossDeathUnit = boss;
    this.bossDeathPos = { x: boss.x, z: boss.z };
    this.bossDeathSpec = spec;
    this.bossDeathBurstDone = false;
    this.cutsceneMode = 'boss_death';
    this.cutsceneDuration = BOSS_DEATH_SCENE_CONFIG.durationSec;
    this.cutsceneTimer = this.cutsceneDuration;
    this.cutsceneVfxTimer = 0;
    this.cutsceneBanner = {
      mode: 'none',
      speaker: '',
      role: '',
      quote: '',
      accentColor: spec.cssColor,
    };
    this.input.resetAll();
    this.arena.addShake(0.65);
    this.arena.setTargetZoom(BOSS_DEATH_SCENE_CONFIG.zoomFrustum);
    this.arena.setSpotlight(true, boss.x, boss.z, spec.primaryHex);
    sound.playBossDeathZoom();
  }

  private triggerBossDeathShatter(x: number, z: number, spec: BossSoulSpec | null): void {
    this.bossDeathBurstDone = true;
    const primary = spec?.primaryHex ?? PALETTE.kingGold;
    const secondary = spec?.secondaryHex ?? 0xffffff;
    this.arena.addShake(0.72);
    this.spawnRingVfx(x, z, 6.4, primary, 0.62);
    this.spawnBurstParticles(x, 1.35, z, primary, 34, 8.2);
    this.spawnBurstParticles(x, 1.15, z, secondary, 22, 6.4);
    if (spec?.explosionKind === 'fire' || spec?.explosionKind === 'omni') {
      this.spawnFirePillarVfx(x, z, 2.1, 0xff6b24, 5.8);
    }
    if (spec?.explosionKind === 'ice' || spec?.explosionKind === 'omni') {
      this.spawnIceSpiresVfx(x, z, 2.5, 6);
    }
    if (spec?.explosionKind === 'lightning' || spec?.explosionKind === 'omni') {
      this.vfx.spawnSkyLightningBolt(x, z, 0x9cf0ff);
    }
  }

  private spawnBossSoulPickup(x: number, z: number, spec: BossSoulSpec): void {
    if (this.activeBossSoul) {
      this.arena.scene.remove(this.activeBossSoul.visual.root);
      this.activeBossSoul = null;
    }
    for (const ds of this.droppedSouls) this.arena.scene.remove(ds.root);
    this.droppedSouls.length = 0;
    for (const dm of this.dyingMinions) {
      this.arena.scene.remove(dm.bodyRoot);
      this.arena.scene.remove(dm.soulGroup);
    }
    this.dyingMinions.length = 0;
    // Clamp cleanly inside walkable arena so the player can always reach and claim it
    const maxR = Math.max(2, this.arena.arenaRadius - 2.6);
    const dist = Math.hypot(x, z);
    const sx = dist > maxR ? (x / dist) * maxR : x;
    const sz = dist > maxR ? (z / dist) * maxR : z;

    const visual = buildBossSoulMesh(
      spec.primaryHex,
      spec.secondaryHex,
      spec.orbScale,
      spec.autoAbsorbStream
    );
    visual.root.position.set(sx, 0, sz);
    this.arena.scene.add(visual.root);

    const remEnemies = this.countRemainingHostileEnemies();
    const isSealed = !canUnsealBossSoul(remEnemies);

    this.activeBossSoul = {
      x: sx,
      z: sz,
      spec,
      visual,
      age: 0,
      collected: false,
      sealed: isSealed,
      sealedToastCooldown: 0,
      vfxTimer: 0,
    };
    this.bossSoulPostClaimTimer = 0;

    this.spawnRingVfx(sx, sz, 4.2, spec.primaryHex, 0.72);
    this.spawnFloatText(sx, 2.6, sz, `✨ ${spec.label.toUpperCase()}`, spec.cssColor);
    if (isSealed) {
      this.callbacks.onBanner(
        `⚔ BOSS SLAIN — DEFEAT ${remEnemies} REMAINING ENEMIES TO UNSEAL ${spec.label.toUpperCase()}!`
      );
    } else {
      this.callbacks.onBanner(
        `✨ CLAIM ${spec.label.toUpperCase()} — Walk to the Boss Soul to end the round!`
      );
    }
  }

  private countRemainingHostileEnemies(): number {
    let n = 0;
    for (let i = 0; i < this.units.length; i++) {
      const u = this.units[i];
      if (u.dead) continue;
      if (u.faction === 'enemy' || u.isRogueDragon) n++;
    }
    return n;
  }

  private startDecisionDialogueCutscene(kind: DecisionDialogueKind): void {
    const townTheme = this.activeNode?.townTheme ?? 'neutral';
    const script = buildDecisionDialogueScript({
      kind,
      bossName: this.lastDefeatedBossName || this.activeNode?.bossName || 'Fallen Sovereign',
      bossKind: this.lastDefeatedBossKind,
      townTheme,
      dragonElement: this.activeNode?.dragonElement ?? this.activeNode?.specialEventDragonElement,
      playerName: this.getPlayerName(),
    });

    const px = this.player?.x ?? 0;
    const pz = this.player?.z ?? 0;
    // Stage defeated boss facing the Necromancer in a clean horizontal two-shot ~4.6m away
    const maxR = Math.max(4, this.arena.arenaRadius - 3.6);
    let bx = px + 4.4;
    let bz = pz - 1.4;
    const bDist = Math.hypot(bx, bz);
    if (bDist > maxR) {
      bx = px - 4.4;
      bz = pz + 1.4;
    }

    if (this.decisionBossRig) {
      this.arena.scene.remove(this.decisionBossRig);
      this.decisionBossRig = null;
    }
    const bossRig = buildUnitRig(script.bossKind);
    const bScale = UNIT_STATS[script.bossKind].scale;
    bossRig.root.scale.set(bScale, bScale * 0.92, bScale);
    bossRig.root.position.set(bx, 0, bz);
    bossRig.body.rotation.y = Math.atan2(px - bx, pz - bz);
    bossRig.body.rotation.x = 0.22; // Defeated kneeling/bowed parley posture
    if (bossRig.hpBarBg) bossRig.hpBarBg.visible = false;
    this.arena.scene.add(bossRig.root);
    this.decisionBossRig = bossRig.root;
    this.decisionBossPos = { x: bx, z: bz };
    this.decisionPlayerPos = { x: px, z: pz };
    this.decisionDialogueScript = script;

    if (this.player) {
      this.player.facing = Math.atan2(bx - px, bz - pz);
      this.player.rig.body.rotation.y = this.player.facing;
      this.player.rig.root.position.set(px, 0, pz);
    }

    const frame = computeTwoShotCameraFrame(this.decisionPlayerPos, this.decisionBossPos);
    const beat0 = script.beats[0];
    this.cutsceneMode = 'decision_dialogue';
    this.cutsceneDuration = script.durationSec;
    this.cutsceneTimer = script.durationSec;
    this.cutsceneVfxTimer = 0;
    this.cutsceneBanner = {
      mode: 'decision_dialogue',
      speaker: beat0.speaker,
      role: beat0.role,
      quote: beat0.quote,
      accentColor: beat0.accentColor,
      isSpecialEvent: Boolean(this.activeNode?.specialEvent),
    };

    this.input.resetAll();
    this.arena.setTargetZoom(frame.zoomFrustum);
    this.arena.setSpotlight(true, frame.camX, frame.camZ, script.spotlightHex);
    this.spawnRingVfx(bx, bz, 4.0, script.spotlightHex, 0.7);
    this.spawnRingVfx(px, pz, 3.2, PALETTE.necroGlow, 0.7);
    // Start heroic town-themed music!
    sound.setMusicTheme(townTheme);
    sound.setMusicMood('heroic');
  }

  private triggerBossSoulExplosion(x: number, z: number, spec: BossSoulSpec): void {
    sound.playBossSoulPickup(spec.theme);
    this.arena.addShake(spec.explosionKind === 'omni' ? 0.95 : 0.62);
    this.spawnFloatText(x, 2.8, z, spec.pickupToast, spec.cssColor);
    this.callbacks.onBanner(`✨ ${spec.pickupToast}`);

    switch (spec.explosionKind) {
      case 'fire': {
        this.spawnRingVfx(x, z, 9.2, 0xff5a18, 0.85);
        this.spawnRingVfx(x, z, 5.6, 0xffd166, 0.62);
        this.spawnFirePillarVfx(x, z, 2.6, 0xff5a18, 7.2);
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          this.spawnFirePillarVfx(x + Math.cos(a) * 3.6, z + Math.sin(a) * 3.6, 1.5, 0xff8c2b, 5.2);
        }
        this.spawnBurstParticles(x, 1.4, z, 0xff6b24, 42, 9.5);
        this.spawnBurstParticles(x, 1.8, z, 0xffe07a, 28, 7.6);
        break;
      }
      case 'ice': {
        this.spawnRingVfx(x, z, 9.4, 0x7ce8ff, 0.88);
        this.spawnRingVfx(x, z, 5.4, 0xffffff, 0.6);
        this.spawnIceSpiresVfx(x, z, 3.8, 10);
        this.spawnIceSpiresVfx(x, z, 6.2, 12);
        this.spawnBurstParticles(x, 1.4, z, 0x7ce8ff, 40, 8.8);
        this.spawnBurstParticles(x, 1.6, z, 0xe8fbff, 26, 7.0);
        break;
      }
      case 'lightning': {
        this.spawnRingVfx(x, z, 9.4, 0xb78cff, 0.82);
        this.spawnRingVfx(x, z, 5.5, 0x8af0ff, 0.58);
        this.vfx.spawnSkyLightningBolt(x, z, 0x8af0ff);
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2;
          const bx = x + Math.cos(a) * 4.2;
          const bz = z + Math.sin(a) * 4.2;
          this.vfx.spawnSkyLightningBolt(bx, bz, 0xc9a4ff);
          this.spawnLightningArc(x, z, bx, bz, 0x8af0ff, true);
        }
        this.spawnBurstParticles(x, 1.5, z, 0xb78cff, 38, 9.4);
        break;
      }
      case 'omni': {
        this.spawnRingVfx(x, z, 11.5, 0xffe07a, 0.96);
        this.spawnRingVfx(x, z, 8.2, 0xff6b24, 0.82);
        this.spawnRingVfx(x, z, 5.6, 0x7ce8ff, 0.68);
        this.spawnFirePillarVfx(x, z, 2.8, 0xff6b24, 8.0);
        this.spawnIceSpiresVfx(x, z, 4.6, 10);
        for (let i = 0; i < 4; i++) {
          const a = (i / 4) * Math.PI * 2 + 0.4;
          this.vfx.spawnSkyLightningBolt(x + Math.cos(a) * 4.4, z + Math.sin(a) * 4.4, 0xffe07a);
        }
        this.spawnBurstParticles(x, 1.6, z, 0xffe07a, 48, 10.2);
        this.spawnBurstParticles(x, 1.4, z, 0xff6b24, 30, 8.8);
        this.spawnBurstParticles(x, 1.4, z, 0x7ce8ff, 30, 8.8);
        break;
      }
      case 'necro_absorb': {
        // Rival Necromancer's extra-magical soul surges into the player with emerald-violet spirals!
        this.spawnRingVfx(x, z, 8.2, 0x62e688, 0.85);
        this.spawnRingVfx(x, z, 5.2, 0xdf58ff, 0.7);
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          this.spawnLightningArc(x + Math.cos(a) * 4.8, z + Math.sin(a) * 4.8, x, z, 0x62e688, true);
        }
        this.spawnBurstParticles(x, 1.5, z, 0x62e688, 36, 8.4);
        this.spawnBurstParticles(x, 1.7, z, 0xdf58ff, 32, 7.6);
        this.mana = this.maxMana;
        if (this.player && !this.player.dead) {
          this.player.hp = Math.min(this.player.maxHp, this.player.hp + 25);
        }
        break;
      }
      case 'arcane': {
        this.spawnRingVfx(x, z, 8.4, 0xdf58ff, 0.82);
        this.spawnRingVfx(x, z, 5.0, 0x7ce8ff, 0.62);
        this.spawnBurstParticles(x, 1.4, z, 0xdf58ff, 34, 8.4);
        this.spawnBurstParticles(x, 1.5, z, 0x7ce8ff, 22, 6.8);
        break;
      }
      case 'squirrel': {
        this.spawnRingVfx(x, z, 7.8, 0xffd166, 0.78);
        this.spawnBurstParticles(x, 1.3, z, 0xffd166, 32, 8.2);
        this.spawnBurstParticles(x, 1.2, z, 0x8df078, 22, 6.6);
        break;
      }
      default: {
        this.spawnRingVfx(x, z, 8.0, 0xf4c56a, 0.8);
        this.spawnRingVfx(x, z, 4.8, 0xe05246, 0.58);
        this.spawnBurstParticles(x, 1.4, z, 0xf4c56a, 34, 8.2);
        this.spawnBurstParticles(x, 1.2, z, 0xe05246, 20, 6.4);
        break;
      }
    }
  }

  private updateActiveBossSoul(dt: number): void {
    const soul = this.activeBossSoul;
    if (!soul) return;

    if (soul.collected) {
      this.bossSoulPostClaimTimer -= dt;
      if (
        this.bossSoulPostClaimTimer <= 0 &&
        canEndTownRound(this.countRemainingHostileEnemies(), true)
      ) {
        this.activeBossSoul = null;
        this.completeNodeVictory(false);
      }
      return;
    }

    const remEnemies = this.countRemainingHostileEnemies();
    const demonBlocking = this.isAbyssalDemonBlockingProceed();
    const unsealed = canUnsealBossSoul(remEnemies) && !demonBlocking;
    if (soul.sealed && unsealed) {
      soul.sealed = false;
      this.spawnRingVfx(soul.x, soul.z, 5.4, soul.spec.primaryHex, 0.75);
      this.spawnFloatText(soul.x, 2.7, soul.z, 'SOUL UNSEALED!', soul.spec.cssColor);
      this.callbacks.onBanner(
        `✨ ALL ENEMIES SLAIN — CLAIM ${soul.spec.label.toUpperCase()} TO END THE ROUND!`
      );
    } else if (!unsealed) {
      soul.sealed = true;
    }

    soul.age += dt;
    if (soul.sealedToastCooldown > 0) {
      soul.sealedToastCooldown = Math.max(0, soul.sealedToastCooldown - dt);
    }
    const bobY = 1.35 + Math.sin(soul.age * 3.8) * 0.24;
    soul.visual.core.position.y = bobY;
    soul.visual.core.rotation.y += dt * 2.4;
    soul.visual.core.rotation.x += dt * 1.1;
    soul.visual.outerRing.position.y = bobY;
    soul.visual.outerRing.rotation.z += dt * 2.2;
    soul.visual.outerRing.rotation.y += dt * 1.4;
    soul.visual.innerRing.position.y = bobY;
    soul.visual.innerRing.rotation.x -= dt * 2.6;
    soul.visual.innerRing.rotation.z -= dt * 1.5;
    soul.visual.orbitGroup.position.y = bobY;
    soul.visual.orbitGroup.rotation.y += dt * (soul.spec.autoAbsorbStream ? 4.4 : 2.8);
    const beamPulse = 0.85 + Math.sin(soul.age * 5.2) * 0.22;
    soul.visual.beam.scale.set(beamPulse, 1, beamPulse);

    soul.vfxTimer -= dt;
    if (soul.vfxTimer <= 0) {
      soul.vfxTimer = 0.22;
      this.spawnBurstParticles(soul.x, bobY, soul.z, soul.spec.primaryHex, 2, 2.4);
    }

    const player = this.player;
    if (!player || player.dead) return;

    // Town round cannot end until ALL currently spawned enemies (including any summoned Arch-Demon!) are dead!
    if (soul.sealed) {
      const dToSoul = Math.hypot(player.x - soul.x, player.z - soul.z);
      if (dToSoul <= soul.spec.pickupRadius + 1.1 && soul.sealedToastCooldown <= 0) {
        soul.sealedToastCooldown = 1.4;
        this.spawnFloatText(
          soul.x,
          2.5,
          soul.z,
          demonBlocking ? 'DEFEAT ARCH-DEMON FIRST!' : `SLAY ${remEnemies} ENEMIES FIRST!`,
          demonBlocking ? '#ff4757' : '#ffb84d'
        );
      }
      return;
    }

    const step = stepBossSoulPickup(soul, player.x, player.z, soul.spec, dt);
    soul.x = step.x;
    soul.z = step.z;
    soul.visual.root.position.set(soul.x, 0, soul.z);

    // Visual automatic absorption stream for Rival Necromancer souls!
    if (step.pulling && step.streamingAutoAbsorb && Math.random() < 0.65) {
      this.spawnLightningArc(soul.x, soul.z, player.x, player.z, soul.spec.primaryHex, false);
      this.spawnBurstParticles(
        (soul.x + player.x) * 0.5,
        1.35,
        (soul.z + player.z) * 0.5,
        soul.spec.secondaryHex,
        3,
        3.8
      );
    }

    if (step.collected) {
      soul.collected = true;
      this.arena.scene.remove(soul.visual.root);
      this.triggerBossSoulExplosion(player.x, player.z, soul.spec);
      if (shouldRewardTalentPointOnSoulPickup(soul.spec)) {
        this.callbacks.onKingSoulPickup?.(this.lastDefeatedBossKind, soul.spec.label);
        this.spawnFloatText(player.x, 3.05, player.z, '+1 ⭐ TALENT POINT!', '#ffd166');
        this.callbacks.onBanner(`⭐ ${soul.spec.label.toUpperCase()} CLAIMED — +1 TALENT POINT!`);
      }
      this.bossSoulPostClaimTimer = 0.9;
    }
  }

  private completeNodeVictory(skipDecisionDialogue = false): void {
    if (this.battleEnded) return;

    // Trigger 7.4s Boss-Player Decision Dialogue scene with Heroic Town-Themed Music on decision points!
    const decisionKind = resolveDecisionDialogueKind(this.activeNode);
    if (!skipDecisionDialogue && decisionKind && !this.decisionDialoguePlayed) {
      this.startDecisionDialogueCutscene(decisionKind);
      return;
    }

    this.syncPersistentGolems();
    telemetry.log('battle_end', {
      outcome: 'victory',
      nodeId: this.activeNode?.id ?? 'unknown',
      nodeName: this.activeNode?.name ?? 'unknown',
      durationSec: +this.battleElapsed.toFixed(1),
      kills: this.battleKills,
      playerHpPct: this.player ? Math.round((this.player.hp / Math.max(1, this.player.maxHp)) * 100) : 0,
      royalGold: Math.round(this.campaignState.royalGold),
      stolenGold: Math.round(this.campaignState.stolenGold),
    });
    if (this.activeNode?.type === 'castle') {
      this.startAscensionCutscene(this.activeNode);
    } else {
      this.battleEnded = true;
      this.paused = true;
      this.input.resetAll();
      sound.setMusicTheme(this.activeNode?.townTheme ?? 'neutral');
      sound.setMusicMood(decisionKind ? 'heroic' : 'title');
      sound.playVictory();
      this.callbacks.onNodeVictory(this.activeNode);
    }
  }

  private startPlayerDeathScene(reason: string, killerLabel?: string): void {
    if (this.cutsceneMode === 'player_death' || this.battleEnded) return;
    const replay = this.finalizeDeathReplay(reason, killerLabel);
    this.pendingDefeatReason = reason;
    this.pendingDefeatReplay = replay;
    const px = this.player?.x ?? 0;
    const pz = this.player?.z ?? 0;
    this.playerDeathPos = { x: px, z: pz };

    // Clone materials on the Necromancer rig so opacity fade only affects the player
    this.playerDeathFadeMats = [];
    if (this.player) {
      this.player.dead = true;
      this.player.rig.root.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
          const cloned = obj.material.clone();
          cloned.transparent = true;
          cloned.opacity = 1;
          obj.material = cloned;
          this.playerDeathFadeMats.push(cloned);
        }
      });
    }

    this.cutsceneMode = 'player_death';
    this.cutsceneDuration = PLAYER_DEATH_SCENE_CONFIG.durationSec;
    this.cutsceneTimer = this.cutsceneDuration;
    this.cutsceneVfxTimer = 0;
    this.cutsceneBanner = {
      mode: 'none',
      speaker: '',
      role: '',
      quote: '',
      accentColor: '#c93338',
    };
    this.arena.shieldGroup.visible = false;
    this.input.resetAll();
    this.arena.addShake(0.6);
    this.arena.setTargetZoom(PLAYER_DEATH_SCENE_CONFIG.zoomFrustum);
    this.arena.setSpotlight(true, px, pz, 0x62e688);
    this.spawnBurstParticles(px, 0.9, pz, PALETTE.necroGlow, 22, 4.4);
    sound.playPlayerDeathSlowMo();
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
    } else if (this.activeNode.specialEvent === 'arcane_uprising') {
      bossKind = 'arcane_archmage';
    } else if (this.activeNode.specialEvent === 'rival_necromancer') {
      bossKind = 'rival_necromancer';
    } else if (this.activeNode.specialEvent === 'forest_squirrels') {
      bossKind = 'squirrel_king';
    } else if (this.activeNode.specialEvent === 'two_headed_ogre') {
      bossKind = 'two_headed_ogre';
    } else if (this.activeNode.specialEvent === 'hill_giant_king') {
      bossKind = 'hill_giant_king';
    } else if (isForestAnimalOnlyTheme(this.activeNode.townTheme)) {
      // Forest levels strictly feature animal bosses rather than human champions!
      bossKind = 'bear_king';
    } else if (isCaveGoblinTheme(this.activeNode.townTheme)) {
      // Cave boss: Goblin King wielding a giant swinging war-axe!
      bossKind = 'goblin_king';
    } else if (isPlainsSavannaTheme(this.activeNode.townTheme)) {
      // Dust Bowl Plains boss: Lion King (stands bipedal to speak/roar, runs on all 4 legs in battle!)
      bossKind = 'lion_king';
    }

    // Spawn bosses far from the player AND strictly inside the unobstructed open clearing
    // (away from the +x/+z camera foreground so no cottages, trees, or towers ever block sight!)
    const { x: bx, z: bz } = computeClearBossSpawnPos(
      this.arena.arenaRadius,
      this.player?.x ?? 0,
      this.player?.z ?? 0,
      (Math.random() - 0.5) * 0.22
    );

    const boss = this.spawnUnit(bossKind, 'enemy', bx, bz);
    boss.enteringArena = false;
    boss.isBoss = true;
    boss.bossName = this.activeNode.bossName;
    // Progressive Boss Scaling across Tier, Realm Level, Conquered Towns & Difficulty!
    const bossProg = computeBossProgressionScaling({
      realmLevel: this.campaignState.realmLevel,
      nodeTier: this.activeNode.tier,
      difficulty: this.campaignState.difficulty,
      conqueredCount: this.campaignState.conqueredCount,
    });
    boss.maxHp = Math.round(boss.maxHp * bossProg.hpMult);
    boss.hp = boss.maxHp;
    boss.damage = Math.round(boss.damage * bossProg.dmgMult);
    boss.armor += bossProg.bonusArmor;
    boss.bossSpecialCdMult = bossProg.specialCdMult;
    if (bossKind === 'rival_necromancer') {
      boss.rivalMaxSpellTier = 2;
    }
    if (bossKind === 'omniking') {
      this.omnikingStage = 1;
      this.omnikingAmbientStormTimer = 2.6;
      this.omnikingRivalTriggerStage = pickOmnikingRivalStage();
      this.omnikingRivalSpawned = false;
      this.omnikingRivalUnit = null;
    }
    if (isKingBossKind(bossKind)) {
      const kSpec = computeKingRoyalKnightSummon({
        realmLevel: this.campaignState.realmLevel,
        nodeTier: this.activeNode.tier,
        difficulty: this.campaignState.difficulty,
        isOmniking: bossKind === 'omniking',
      });
      this.summonKingRoyalKnights(boss, kSpec.openingCount, kSpec, false);
      this.kingKnightSummonTimer = kSpec.cooldownSec;
    }
    this.activeBoss = boss;
    this.bossSpawnedAtSec = this.battleElapsed;
    telemetry.log('boss_spawn', {
      bossKind,
      bossName: boss.bossName,
      maxHp: boss.maxHp,
      realmLevel: this.campaignState.realmLevel,
    });

    if (bossKind === 'rival_necromancer') {
      // Rival Necromancer arrives commanding a massive crimson skeleton legion!
      this.spawnRivalHorde(bx, bz, RIVAL_NECRO_TUNING.bossInitialHorde);
      sound.playRivalNecroArrival();
      this.arena.addShake(0.55);
      sound.setMusicMood('boss');
      this.startSpecialEventCutscene('rival_necromancer', boss, bx, bz, {
        bossName: boss.bossName,
      });
      telemetry.log('special_event_trigger', {
        event: 'rival_necromancer',
        nodeId: this.activeNode.id,
        bossName: boss.bossName,
      });
      return;
    }

    if (bossKind === 'two_headed_ogre') {
      sound.playBossHorn();
      this.arena.addShake(0.65);
      sound.setMusicMood('boss');
      this.startSpecialEventCutscene('two_headed_ogre', boss, bx, bz, {
        bossName: boss.bossName,
      });
      telemetry.log('special_event_trigger', {
        event: 'two_headed_ogre',
        nodeId: this.activeNode.id,
        bossName: boss.bossName,
      });
      return;
    }

    if (bossKind === 'hill_giant_king') {
      sound.playBossHorn();
      this.arena.addShake(0.75);
      sound.setMusicMood('boss');
      this.startSpecialEventCutscene('hill_giant_king', boss, bx, bz, {
        bossName: boss.bossName,
      });
      telemetry.log('special_event_trigger', {
        event: 'hill_giant_king',
        nodeId: this.activeNode.id,
        bossName: boss.bossName,
      });
      return;
    }

    if (bossKind === 'squirrel_king') {
      // Colossal Bear-Riding Squirrel King arrives with his OWN dedicated boss music track!
      const royalGuard = Math.round(
        computeSquirrelEventWaveCount(
          this.campaignState.realmLevel,
          this.campaignState.difficulty,
          true
        ) * SQUIRREL_EVENT_TUNING.bossInitialGuardMult
      );
      this.spawnCanopySquirrels(royalGuard, bx, bz, 'enemy');
      sound.setMusicTheme('squirrel_king');
      sound.setMusicMood('boss');
      sound.playSquirrelChitter();
      sound.playBossHorn();
      this.arena.addShake(0.68);
      this.startBossIntroCutscene(boss);
      return;
    }

    // Escort: Forest levels strictly spawn an animal escort (majority squirrels + snakes + spiders + wolves)
    if (isForestAnimalOnlyTheme(this.activeNode.townTheme) && !isKing && !isDragon) {
      const forestEscort: UnitKind[] = [
        'squirrel', 'squirrel', 'squirrel', 'squirrel', 'squirrel', 'squirrel', 'squirrel', 'squirrel',
        'snake', 'snake', 'spider', 'spider', 'wolf',
      ];
      for (let i = 0; i < forestEscort.length; i++) {
        const a = (i / forestEscort.length) * Math.PI * 2 + Math.random() * 0.2;
        const r = computeOffscreenSpawnRadius(this.arena.arenaRadius, 2.0 + Math.random() * 2.5);
        this.spawnUnit(forestEscort[i], 'enemy', Math.cos(a) * r, Math.sin(a) * r);
      }
    } else if (isCaveGoblinTheme(this.activeNode.townTheme) && !isKing && !isDragon) {
      const caveEscort: UnitKind[] = [
        'goblin', 'goblin', 'goblin', 'goblin', 'goblin', 'goblin',
        'skeleton', 'skeleton_archer', 'bat', 'bat', 'bear',
      ];
      for (let i = 0; i < caveEscort.length; i++) {
        const a = (i / caveEscort.length) * Math.PI * 2 + Math.random() * 0.2;
        const r = computeOffscreenSpawnRadius(this.arena.arenaRadius, 2.0 + Math.random() * 2.5, caveEscort[i] === 'bat');
        this.spawnUnit(caveEscort[i], 'enemy', Math.cos(a) * r, Math.sin(a) * r);
      }
    } else if (isPlainsSavannaTheme(this.activeNode.townTheme) && !isKing && !isDragon) {
      const plainsEscort: UnitKind[] = [
        'lion', 'lion', 'lion', 'zebra', 'zebra', 'bison', 'bison', 'monkey', 'monkey', 'plains_shaman',
      ];
      for (let i = 0; i < plainsEscort.length; i++) {
        const a = (i / plainsEscort.length) * Math.PI * 2 + Math.random() * 0.2;
        const r = computeOffscreenSpawnRadius(this.arena.arenaRadius, 2.0 + Math.random() * 2.5, false);
        this.spawnUnit(plainsEscort[i], 'enemy', Math.cos(a) * r, Math.sin(a) * r);
      }
    } else {
      // Royal / Lair escort (with Archers, Crossbowmen, Extra Mages & Elite Giant on Castles)
      this.spawnDefenderRing(
        isKing ? 8 : 5,
        isKing ? 4 : 2,
        isKing ? 2 : 1,
        isKing ? 5 : 2 + Math.min(2, this.activeNode.tier),
        computeOffscreenSpawnRadius(this.arena.arenaRadius, 2.0),
        isKing ? 3 : 2,
        isKing ? 2 : 1,
        isKing ? 1 : 0
      );
    }

    if (isDragon) {
      this.arena.addShake(0.45);
      this.startDragonArrivalCutscene(boss, false);
      return;
    }

    sound.playBossHorn();
    this.arena.addShake(bossKind === 'omniking' ? 0.85 : 0.45);
    this.startBossIntroCutscene(boss);
  }

  public update(dt: number): void {
    const clampedDt = Math.min(0.05, dt);

    if (!this.running) {
      this.arena.render();
      return;
    }

    if (this.paused) {
      this.battleElapsed += clampedDt;

      // Live interactive 3D Town-Themed Dark Market Bazaar!
      if (this.shopScene) {
        const cam = this.shopScene.update(clampedDt);
        this.arena.setSpotlight(true, cam.spotlightX, cam.spotlightZ, cam.spotlightHex);
        this.vfx.updateAll(clampedDt);
        this.arena.updateCamera(cam.camX, cam.camZ, clampedDt, 0.9);
        this.arena.render();
        return;
      }

      // Live dissolved-battlefield backdrop behind the Game Over menu!
      if (this.gameOverBgActive) {
        this.gameOverBgVfxTimer -= clampedDt;
        if (this.gameOverBgVfxTimer <= 0) {
          this.gameOverBgVfxTimer = 0.14;
          const ox = this.playerDeathPos.x + (Math.random() - 0.5) * 2.4;
          const oz = this.playerDeathPos.z + (Math.random() - 0.5) * 2.4;
          this.spawnBurstParticles(
            ox,
            0.35 + Math.random() * 0.9,
            oz,
            Math.random() > 0.45 ? PALETTE.necroGlow : 0x8d9aa6,
            2,
            1.65
          );
        }
        this.vfx.updateAll(clampedDt);
        const orbitX = this.playerDeathPos.x + Math.cos(this.battleElapsed * 0.24) * 1.4;
        const orbitZ = this.playerDeathPos.z + Math.sin(this.battleElapsed * 0.24) * 1.4;
        this.arena.updateCamera(orbitX, orbitZ, clampedDt, 0.7);
        this.arena.render();
        return;
      }

      // Gentle idle turntable + roaring 3D fire animation on title screen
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

      if (
        snap.skipCutscenePressed &&
        elapsed >= 0.55 &&
        this.cutsceneMode !== 'boss_death' &&
        this.cutsceneMode !== 'player_death'
      ) {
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
        this.arena.setSpotlight(true, b.x, b.z, getBossDialogue(b.kind, b.bossName ?? '').colorHex);
        this.arena.updateCamera(b.x, b.z, clampedDt, 1.1);
      } else if (this.cutsceneMode === 'special_event') {
        const focusU = this.cutsceneFocusUnit && !this.cutsceneFocusUnit.dead ? this.cutsceneFocusUnit : null;
        const fx = focusU ? focusU.x : this.cutsceneFocusPos.x;
        const fz = focusU ? focusU.z : this.cutsceneFocusPos.z;
        let camY = 1.0;

        if (this.cutsceneEventId === 'dragon_intrusion' && focusU) {
          // Menacing Rogue Dragon wing flap & elemental embers around the intruder!
          if (pRef) {
            focusU.facing = Math.atan2(pRef.x - focusU.x, pRef.z - focusU.z);
            focusU.rig.body.rotation.y = focusU.facing;
          }
          if (focusU.rig.leftWing && focusU.rig.rightWing) {
            const flap = Math.sin(elapsed * 7.2) * 0.56;
            focusU.rig.leftWing.rotation.z = flap;
            focusU.rig.rightWing.rotation.z = -flap;
          }
          focusU.rig.root.position.y = Math.max(0, Math.sin(elapsed * 4.5) * 0.45 + 0.5);
          camY = 1.6;
          this.cutsceneVfxTimer -= clampedDt;
          if (this.cutsceneVfxTimer <= 0) {
            this.cutsceneVfxTimer = 0.16;
            this.spawnBurstParticles(fx, 1.6, fz, this.cutsceneSpotlightHex, 5, 5.4);
          }
        } else if (this.cutsceneEventId === 'arcane_uprising' && focusU) {
          // Archmage levitates in a pulsing crimson-magenta Uprising corruption aura!
          const hoverY = 0.45 + Math.sin(elapsed * 5.2) * 0.25;
          focusU.rig.root.position.y = hoverY;
          focusU.rig.body.rotation.y += clampedDt * 1.9;
          focusU.rig.weaponPivot.rotation.x = -0.9;
          camY = 1.3;
          this.cutsceneVfxTimer -= clampedDt;
          if (this.cutsceneVfxTimer <= 0) {
            this.cutsceneVfxTimer = 0.28;
            this.spawnRingVfx(fx, fz, 4.5 + (elapsed % 1.2) * 2.5, 0xff2e68, 0.45);
            this.spawnBurstParticles(fx, 1.4, fz, 0xdf58ff, 5, 4.6);
          }
        } else if (this.cutsceneEventId === 'rival_necromancer' && focusU) {
          // Rival Necromancer hovers in crimson necrotic flames as their rival skeleton legion rises!
          if (pRef) {
            focusU.facing = Math.atan2(pRef.x - focusU.x, pRef.z - focusU.z);
            focusU.rig.body.rotation.y = focusU.facing;
          }
          focusU.rig.root.position.y = 0.35 + Math.sin(elapsed * 4.8) * 0.2;
          focusU.rig.weaponPivot.rotation.x = -0.85;
          camY = 1.3;
          this.cutsceneVfxTimer -= clampedDt;
          if (this.cutsceneVfxTimer <= 0) {
            this.cutsceneVfxTimer = 0.24;
            this.spawnRingVfx(fx, fz, 3.8 + (elapsed % 1.4) * 3.0, 0xff3864, 0.5);
            this.spawnBurstParticles(fx, 1.3, fz, Math.random() > 0.4 ? 0xff3864 : 0xc864ff, 6, 4.8);
          }
        } else if (this.cutsceneEventId === 'royal_retinue' && focusU) {
          // Royal Retinue Knight Boss & 2 Royal Guard Escorts stand in gilded formation bathed in Royal Gold!
          if (pRef) {
            focusU.facing = Math.atan2(pRef.x - focusU.x, pRef.z - focusU.z);
            focusU.rig.body.rotation.y = focusU.facing;
          }
          focusU.rig.weaponPivot.rotation.x = -0.78 + Math.sin(elapsed * 4.2) * 0.14;
          for (const esc of this.royalRetinueEscorts) {
            if (esc.dead) continue;
            if (pRef) {
              esc.facing = Math.atan2(pRef.x - esc.x, pRef.z - esc.z);
              esc.rig.body.rotation.y = esc.facing;
            }
            esc.rig.weaponPivot.rotation.x = -0.58 + Math.sin(elapsed * 4.2 + 0.8) * 0.1;
          }
          camY = 1.4;
          this.cutsceneVfxTimer -= clampedDt;
          if (this.cutsceneVfxTimer <= 0) {
            this.cutsceneVfxTimer = 0.22;
            this.spawnRingVfx(fx, fz, 3.6 + (elapsed % 1.2) * 2.8, 0xffd166, 0.5);
            this.spawnBurstParticles(fx, 1.5, fz, Math.random() > 0.35 ? 0xffd166 : 0xffaa2b, 7, 5.2);
          }
        } else if (this.cutsceneEventId === 'forest_squirrels') {
          // Dramatic canopy ambush reveal: falling leaves & squirrels mid-drop from the tree line!
          camY = 2.2;
          if (focusU) {
            focusU.rig.root.position.set(
              focusU.x,
              Math.max(0.8, (focusU.dropHeight ?? 6) * (1 - Math.min(0.75, elapsed / this.cutsceneDuration))),
              focusU.z
            );
            focusU.rig.body.rotation.y += clampedDt * 2.2;
          }
          this.cutsceneVfxTimer -= clampedDt;
          if (this.cutsceneVfxTimer <= 0) {
            this.cutsceneVfxTimer = 0.14;
            this.spawnBurstParticles(
              fx + (Math.random() - 0.5) * 5,
              5.5 + Math.random() * 2.5,
              fz + (Math.random() - 0.5) * 5,
              Math.random() > 0.35 ? 0x52b84c : 0xffb824,
              4,
              4.2
            );
          }
        }

        this.arena.setSpotlight(true, fx, fz, this.cutsceneSpotlightHex);
        this.arena.updateCamera(fx, fz, clampedDt, camY);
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
      } else if (this.cutsceneMode === 'town_teleport') {
        const tp = computeTownTeleportPhase(elapsed, this.townTeleportHasDeparture);

        if (tp.phase === 'depart') {
          // Phase 1: Necromancer & entire horde spiral up into violet-emerald teleport beams!
          const p = tp.progress;
          const easeIn = p * p;
          const centerX = pRef?.x ?? 0;
          const centerZ = pRef?.z ?? 0;
          for (let i = 0; i < this.units.length; i++) {
            const u = this.units[i];
            if (u.dead || u.faction !== 'player') continue;
            const baseScale = UNIT_STATS[u.kind].scale;
            const horiz = Math.max(0.08, 1 - easeIn * 0.9);
            const vert = 1 + easeIn * 1.95;
            u.rig.root.scale.set(baseScale * horiz, baseScale * vert, baseScale * horiz);
            u.rig.root.position.set(u.x, easeIn * 3.8, u.z);
            u.rig.body.rotation.y += clampedDt * (4.5 + p * 8.0);
            if (u.kind === 'necromancer') {
              u.rig.weaponPivot.rotation.x = -0.95;
            }
          }

          this.cutsceneVfxTimer -= clampedDt;
          if (this.cutsceneVfxTimer <= 0) {
            this.cutsceneVfxTimer = 0.1;
            const ringR = Math.max(1.2, 6.2 * (1 - p * 0.65));
            this.spawnRingVfx(centerX, centerZ, ringR, p > 0.5 ? 0x78e08f : 0x9b5de5, 0.35);
            this.spawnBurstParticles(
              centerX + (Math.random() - 0.5) * 5.2,
              0.8 + p * 2.5,
              centerZ + (Math.random() - 0.5) * 5.2,
              Math.random() > 0.45 ? 0xb994ff : PALETTE.necroGlow,
              5,
              4.6
            );
          }

          this.arena.setSpotlight(true, centerX, centerZ, 0x9b5de5);
          this.arena.updateCamera(centerX, centerZ, clampedDt, easeIn * 1.5);
        } else if (tp.phase === 'arrive') {
          // Swap the 3D arena to the next town right at the flash boundary!
          if (!this.townTeleportSwapped && this.pendingTeleportState) {
            this.townTeleportSwapped = true;
            const targetState = this.pendingTeleportState;
            const targetNode = this.pendingTeleportNode;
            this.startBattle(targetState, targetNode);
            // Re-enter town_teleport cutscene for the arrival materialization half!
            this.cutsceneMode = 'town_teleport';
            this.cutsceneDuration = tp.totalDuration;
            this.cutsceneTimer = Math.max(0.05, tp.totalDuration - elapsed);
            const heroArriveName = resolvePlayerCharacterName(targetState.playerName);
            this.cutsceneBanner = {
              mode: 'town_teleport',
              speaker: targetNode?.name ?? 'Next Town',
              role: `💀 Horde Rising From the Earth · Realm ${targetState.realmLevel}`,
              quote: `"The ground splits in blinding necromantic light — ${heroArriveName} and the undead horde claw upward out of the soil of ${targetNode?.name ?? 'the town'}!"`,
              accentColor: '#78e08f',
            };
            this.hideHordeForArrivalBeam();
            this.arena.addShake(0.48);
            this.arena.restorePlayerZoom();
            this.arena.setSpotlight(true, 0, 0, PALETTE.necroGlow);
            this.spawnRingVfx(0, 0, 8.2, 0xffe07a, 0.85);
            this.spawnRingVfx(0, 0, 5.8, PALETTE.necroGlow, 0.78);
            // Erupting dirt & blinding light burst right as the earth cracks open!
            this.spawnBurstParticles(0, 0.4, 0, 0x6b4c32, 26, 7.6);
            this.spawnBurstParticles(0, 0.8, 0, 0xffe89e, 18, 6.8);
            this.spawnBurstParticles(0, 1.1, 0, PALETTE.necroGlow, 22, 7.4);
            sound.playTeleport();
          }

          // Phase 2 (2.0s): Erupting light & dirt as the Necromancer & horde crawl out of the ground!
          const p = tp.progress;
          for (let i = 0; i < this.units.length; i++) {
            const u = this.units[i];
            if (u.dead || u.faction !== 'player') continue;
            const stagger = u.kind === 'necromancer' ? 0 : Math.min(0.28, (i % 7) * 0.042);
            const localP = Math.max(0, Math.min(1, (p - stagger) / Math.max(0.18, 1 - stagger)));
            const pose = computeGroundEmergeArrival(localP);
            const baseScale = UNIT_STATS[u.kind].scale;
            u.rig.root.scale.set(baseScale, baseScale, baseScale);
            u.rig.root.position.set(u.x, pose.emergeY, u.z);
            u.rig.body.rotation.x = pose.crawlPitch;
            u.rig.weaponPivot.rotation.x = -0.65 + pose.clawArmWave;
            u.rig.leftLeg.rotation.x = pose.clawArmWave * 0.6;
            u.rig.rightLeg.rotation.x = -pose.clawArmWave * 0.6;
          }

          const arrPose = computeGroundEmergeArrival(p);
          this.cutsceneVfxTimer -= clampedDt;
          if (this.cutsceneVfxTimer <= 0 && arrPose.eruptionIntensity > 0.08) {
            this.cutsceneVfxTimer = 0.085;
            const a = Math.random() * Math.PI * 2;
            const r = Math.random() * 5.2;
            const gx = Math.cos(a) * r;
            const gz = Math.sin(a) * r;
            // Flying earth/dirt clods + glowing necromantic fissure light erupting from the soil!
            this.spawnBurstParticles(gx, 0.25, gz, Math.random() > 0.35 ? 0x6b4c32 : 0x453222, 6, 5.4);
            this.spawnBurstParticles(
              gx,
              0.55 + p * 0.9,
              gz,
              Math.random() > 0.4 ? PALETTE.necroGlow : 0xffe89e,
              4,
              4.6
            );
            if (Math.random() < 0.45) {
              this.spawnRingVfx(gx, gz, 1.4 + p * 1.4, PALETTE.necroGlow, 0.42);
            }
          }

          const arrX = this.player?.x ?? 0;
          const arrZ = this.player?.z ?? 0;
          this.arena.setSpotlight(true, arrX, arrZ, p < 0.35 ? 0xffe89e : PALETTE.necroGlow);
          this.arena.updateCamera(arrX, arrZ, clampedDt, (1 - p) * 0.75);
        }
      } else if (this.cutsceneMode === 'dragon_arrival' && this.dragonCutsceneUnit) {
        const dr = computeDragonArrivalPhase(elapsed);
        const dragon = this.dragonCutsceneUnit;
        const victim = this.dragonCutsceneVictim;
        const el = this.dragonCutsceneElement;
        const elColor = el === 'ice' ? 0x6ec9f0 : el === 'lightning' ? 0xc094ff : 0xff6b24;
        const landX = this.dragonCutsceneLandPos.x;
        const landZ = this.dragonCutsceneLandPos.z;
        const vx = victim && !victim.dead ? victim.x : this.dragonCutsceneVictimPos.x;
        const vz = victim && !victim.dead ? victim.z : this.dragonCutsceneVictimPos.z;

        // Articulated wing flapping throughout all arrival phases
        if (dragon.rig.leftWing && dragon.rig.rightWing) {
          const amp = dr.phase === 'fly_in' ? 0.68 : dr.phase === 'roast' ? 0.42 : 0.56;
          const flap = Math.sin(elapsed * dr.wingFlapFreq) * amp;
          dragon.rig.leftWing.rotation.z = flap;
          dragon.rig.rightWing.rotation.z = -flap;
        }

        if (dr.phase === 'fly_in') {
          const ease = 1 - Math.pow(1 - dr.progress, 1.5);
          dragon.x = this.dragonCutsceneStartPos.x + (landX - this.dragonCutsceneStartPos.x) * ease;
          dragon.z = this.dragonCutsceneStartPos.z + (landZ - this.dragonCutsceneStartPos.z) * ease;
          dragon.facing = Math.atan2(landX - this.dragonCutsceneStartPos.x, landZ - this.dragonCutsceneStartPos.z);
          dragon.rig.root.position.set(dragon.x, dr.dragonY, dragon.z);
          dragon.rig.body.rotation.y = dragon.facing;
          dragon.rig.body.rotation.x = dr.pitchRad;
          dragon.rig.weaponPivot.rotation.x = 0.14;

          // Panicked NPC looks up at the swooping dragon and trembles
          if (victim && !victim.dead) {
            victim.facing = Math.atan2(dragon.x - victim.x, dragon.z - victim.z);
            victim.rig.body.rotation.y = victim.facing;
            victim.rig.root.position.set(
              victim.x + Math.sin(elapsed * 34) * 0.06,
              0,
              victim.z + Math.cos(elapsed * 29) * 0.06
            );
          }

          this.cutsceneVfxTimer -= clampedDt;
          if (this.cutsceneVfxTimer <= 0) {
            this.cutsceneVfxTimer = 0.12;
            this.spawnBurstParticles(dragon.x, dr.dragonY + 1.2, dragon.z, elColor, 5, 5.2);
            if (dr.progress > 0.45) {
              this.spawnRingVfx(landX, landZ, 2.8 + (1 - dr.progress) * 3.0, elColor, 0.38);
            }
          }

          const camX = dragon.x * 0.55 + landX * 0.45;
          const camZ = dragon.z * 0.55 + landZ * 0.45;
          this.arena.setTargetZoom(16.2 - dr.progress * 2.4);
          this.arena.setSpotlight(true, landX, landZ, elColor);
          this.arena.updateCamera(camX, camZ, clampedDt, Math.min(4.2, dr.dragonY * 0.35 + 0.8));
        } else if (dr.phase === 'land') {
          if (!this.dragonCutsceneLanded) {
            this.dragonCutsceneLanded = true;
            dragon.x = landX;
            dragon.z = landZ;
            dragon.rig.root.position.set(landX, 0, landZ);
            this.arena.addShake(0.88);
            this.arena.setTargetZoom(13.2);
            sound.playDragonLanding();
            this.spawnRingVfx(landX, landZ, 6.8, elColor, 0.78);
            this.spawnRingVfx(landX, landZ, 4.4, 0xd8c3a5, 0.55);
            this.spawnBurstParticles(landX, 0.7, landZ, elColor, 24, 7.6);
            this.spawnBurstParticles(landX, 0.4, landZ, 0xa89880, 16, 5.8);
            if (victim && !victim.dead) {
              this.spawnFloatText(victim.x, 2.3, victim.z, 'MY BONES!!', '#ff7b7b');
            }
          }

          // Dragon swivels toward victim and inhales / rears neck back before breathing
          const toVictim = Math.atan2(vz - dragon.z, vx - dragon.x);
          dragon.facing = Math.atan2(vx - dragon.x, vz - dragon.z);
          dragon.rig.body.rotation.y = dragon.facing;
          dragon.rig.body.rotation.x = dr.pitchRad;
          dragon.rig.weaponPivot.rotation.x = -0.36 * dr.progress;

          if (victim && !victim.dead) {
            // Terrified NPC tries to backpedal a tiny step away
            const fleeX = Math.cos(toVictim);
            const fleeZ = Math.sin(toVictim);
            const nextX = victim.x + fleeX * 0.75 * clampedDt;
            const nextZ = victim.z + fleeZ * 0.75 * clampedDt;
            if (Math.hypot(nextX, nextZ) < this.arena.arenaRadius - 2.2) {
              victim.x = nextX;
              victim.z = nextZ;
              this.dragonCutsceneVictimPos = { x: victim.x, z: victim.z };
            }
            victim.rig.body.rotation.y = Math.atan2(dragon.x - victim.x, dragon.z - victim.z);
            victim.rig.root.position.set(
              victim.x + Math.sin(elapsed * 42) * 0.08,
              0,
              victim.z + Math.cos(elapsed * 37) * 0.08
            );
          }

          const midX = (dragon.x + vx) * 0.5;
          const midZ = (dragon.z + vz) * 0.5;
          this.arena.setSpotlight(true, vx, vz, elColor);
          this.arena.updateCamera(midX, midZ, clampedDt, 1.0);
        } else if (dr.phase === 'roast') {
          if (!this.dragonCutsceneRoastStarted) {
            this.dragonCutsceneRoastStarted = true;
            sound.playDragonRoast(el);
            this.arena.addShake(0.52);
          }

          dragon.facing = Math.atan2(vx - dragon.x, vz - dragon.z);
          dragon.rig.body.rotation.y = dragon.facing;
          dragon.rig.body.rotation.x = dr.pitchRad;
          dragon.rig.weaponPivot.rotation.x = 0.26;

          const snoutDist = 1.9;
          const mouthX = dragon.x + Math.sin(dragon.facing) * snoutDist;
          const mouthZ = dragon.z + Math.cos(dragon.facing) * snoutDist;

          this.cutsceneVfxTimer -= clampedDt;
          if (this.cutsceneVfxTimer <= 0) {
            this.cutsceneVfxTimer = 0.11;
            this.vfx.spawnDragonBreathStream(mouthX, 2.15, mouthZ, vx, 0.85, vz, el);
            if (el === 'fire') {
              this.spawnFirePillarVfx(vx, vz, 1.35, Math.random() > 0.35 ? 0xff5a18 : 0xffcc44, 4.2);
              this.spawnBurstParticles(vx, 0.9, vz, 0xff8c2b, 7, 5.2);
            } else if (el === 'ice') {
              this.spawnIceSpiresVfx(vx, vz, 1.1, 4);
              this.spawnBurstParticles(vx, 0.9, vz, 0xbef4ff, 7, 5.0);
            } else {
              this.spawnLightningArc(mouthX, mouthZ, vx, vz, 0xc094ff, true);
              this.spawnBurstParticles(vx, 0.9, vz, 0xd8b4ff, 7, 5.6);
            }
          }

          if (victim && !victim.dead && !this.dragonCutsceneVictimRoasted) {
            // Victim convulses and visibly chars under the dragon's breath!
            const s = UNIT_STATS[victim.kind].scale;
            const shrink = Math.max(0.45, 1 - dr.progress * 0.7);
            victim.rig.root.scale.set(s, s * shrink, s);
            victim.rig.root.position.set(
              victim.x + Math.sin(elapsed * 55) * 0.14,
              0,
              victim.z + Math.cos(elapsed * 51) * 0.14
            );
            for (const mesh of victim.rig.hitFlashMeshes) {
              const mat = mesh.material as THREE.MeshStandardMaterial;
              mat.color.setHex(dr.progress < 0.25 ? elColor : 0x261a18);
              mat.emissive.setHex(dr.progress < 0.3 ? elColor : 0x4a1608);
              mat.emissiveIntensity = dr.progress < 0.3 ? 1.8 : 0.7;
            }

            if (dr.progress >= 0.45) {
              this.dragonCutsceneVictimRoasted = true;
              this.arena.addShake(0.45);
              this.spawnRingVfx(vx, vz, 3.6, elColor, 0.62);
              this.spawnBurstParticles(vx, 1.0, vz, elColor, 20, 6.6);
              this.spawnBurstParticles(vx, 0.8, vz, 0x2a2222, 16, 4.4);
              const roastLabel =
                el === 'ice' ? 'FROZEN SOLID!' : el === 'lightning' ? 'VAPORIZED!' : 'ROASTED!';
              const roastCss =
                el === 'ice' ? '#9cf0ff' : el === 'lightning' ? '#df9cff' : '#ff9436';
              this.spawnFloatText(vx, 2.5, vz, roastLabel, roastCss);
              victim.rig.root.visible = false;
              this.killUnit(victim);
            }
          }

          const midX = dragon.x * 0.45 + vx * 0.55;
          const midZ = dragon.z * 0.45 + vz * 0.55;
          this.arena.setSpotlight(true, vx, vz, elColor);
          this.arena.updateCamera(midX, midZ, clampedDt, 1.0);
        } else {
          // Phase 4: 'roar' — Dragon turns proudly toward the Necromancer as ash rises from the victim
          if (pRef) {
            dragon.facing = Math.atan2(pRef.x - dragon.x, pRef.z - dragon.z);
            dragon.rig.body.rotation.y = dragon.facing;
          }
          dragon.rig.body.rotation.x = dr.pitchRad;
          dragon.rig.weaponPivot.rotation.x = -0.24 * Math.sin(dr.progress * Math.PI);

          this.cutsceneVfxTimer -= clampedDt;
          if (this.cutsceneVfxTimer <= 0) {
            this.cutsceneVfxTimer = 0.18;
            this.spawnBurstParticles(vx, 0.5, vz, 0x3a3232, 3, 2.2);
            this.spawnBurstParticles(dragon.x, 1.6, dragon.z, elColor, 4, 4.6);
          }

          this.arena.setSpotlight(true, dragon.x, dragon.z, elColor);
          this.arena.updateCamera(dragon.x, dragon.z, clampedDt, 1.25);
        }
      } else if (this.cutsceneMode === 'boss_death') {
        const sample = evaluateBossDeathScene(elapsed);
        const bx = this.bossDeathPos.x;
        const bz = this.bossDeathPos.z;
        const deadBoss = this.bossDeathUnit;
        const primary = this.bossDeathSpec?.primaryHex ?? PALETTE.kingGold;

        if (deadBoss) {
          const baseScale = UNIT_STATS[deadBoss.kind].scale;
          if (!sample.shouldBurst) {
            const jx = Math.sin(elapsed * 68) * sample.shudderAmp;
            const jz = Math.cos(elapsed * 61) * sample.shudderAmp;
            deadBoss.rig.root.position.set(bx + jx, sample.liftY, bz + jz);
            deadBoss.rig.root.scale.setScalar(baseScale * sample.scaleCollapse);
            deadBoss.rig.body.rotation.y += clampedDt * 5.2;
            for (const mesh of deadBoss.rig.hitFlashMeshes) {
              const mat = mesh.material as THREE.MeshStandardMaterial;
              mat.color.setHex(Math.floor(elapsed * 26) % 2 === 0 ? 0xffffff : primary);
            }
          } else {
            if (!this.bossDeathBurstDone) {
              this.triggerBossDeathShatter(bx, bz, this.bossDeathSpec);
            }
            deadBoss.rig.root.visible = false;
          }
        }

        this.cutsceneVfxTimer -= clampedDt;
        if (this.cutsceneVfxTimer <= 0 && !sample.shouldBurst) {
          this.cutsceneVfxTimer = 0.08;
          this.spawnBurstParticles(bx, 1.2 + sample.liftY, bz, primary, 5, 5.2);
        }

        this.arena.setSpotlight(true, bx, bz, primary);
        this.arena.updateCamera(bx, bz, clampedDt, 1.15);
      } else if (this.cutsceneMode === 'player_death') {
        const sample = evaluatePlayerDeathScene(elapsed);
        const px = this.playerDeathPos.x;
        const pz = this.playerDeathPos.z;
        const slowDt = clampedDt * sample.timeScale;

        // Keep ambient battlefield alive in slow motion around the falling Necromancer!
        this.updateVisualsAndCleanup(slowDt);

        if (pRef) {
          pRef.rig.root.position.set(px, 0, pz);
          pRef.rig.body.rotation.x = sample.kneelPitch;
          pRef.rig.body.position.y = -sample.kneelPitch * 0.42;
          pRef.rig.weaponPivot.rotation.x = sample.kneelPitch * 1.1;

          for (const mat of this.playerDeathFadeMats) {
            mat.opacity = sample.bodyOpacity;
          }
          if (sample.bodyOpacity <= 0.01) {
            pRef.rig.root.visible = false;
          }
        }

        this.cutsceneVfxTimer -= clampedDt;
        if (this.cutsceneVfxTimer <= 0) {
          this.cutsceneVfxTimer = sample.fadeActive ? 0.045 : 0.095;
          const burstCount = Math.max(2, Math.round(4 * sample.particleIntensity));
          this.spawnBurstParticles(
            px + (Math.random() - 0.5) * 0.9,
            0.35 + Math.random() * 1.25,
            pz + (Math.random() - 0.5) * 0.9,
            Math.random() > 0.35 ? PALETTE.necroGlow : 0xb9f5d8,
            burstCount,
            2.6
          );
          if (sample.fadeActive && Math.random() < 0.45) {
            this.spawnBurstParticles(px, 0.9, pz, 0x3b2a4d, 3, 2.0);
          }
        }

        this.arena.setSpotlight(true, px, pz, sample.fadeActive ? 0x4bc98a : 0xc93338);
        this.arena.updateCamera(px, pz, clampedDt, 0.85);
      } else if (this.cutsceneMode === 'decision_dialogue' && this.decisionDialogueScript) {
        const script = this.decisionDialogueScript;
        const beat = getActiveDecisionBeat(script, elapsed);
        this.cutsceneBanner = {
          mode: 'decision_dialogue',
          speaker: beat.speaker,
          role: beat.role,
          quote: beat.quote,
          accentColor: beat.accentColor,
          isSpecialEvent: Boolean(this.activeNode?.specialEvent),
        };

        const frame = computeTwoShotCameraFrame(this.decisionPlayerPos, this.decisionBossPos);
        if (this.decisionBossRig) {
          // Gentle breathing/kneeling idle & wing flutter for Dragon parley
          this.decisionBossRig.position.y = Math.sin(elapsed * 2.8) * 0.06;
        }
        if (pRef) {
          pRef.rig.weaponPivot.rotation.x = beat.speakerSide === 'player' ? -0.55 + Math.sin(elapsed * 4.5) * 0.14 : -0.15;
        }

        this.cutsceneVfxTimer -= clampedDt;
        if (this.cutsceneVfxTimer <= 0) {
          this.cutsceneVfxTimer = 0.22;
          const focusPos = beat.speakerSide === 'boss' ? this.decisionBossPos : this.decisionPlayerPos;
          const vfxHex = beat.speakerSide === 'boss' ? script.spotlightHex : PALETTE.necroGlow;
          this.spawnBurstParticles(
            focusPos.x + (Math.random() - 0.5) * 1.4,
            0.8 + Math.random() * 1.1,
            focusPos.z + (Math.random() - 0.5) * 1.4,
            vfxHex,
            3,
            2.6
          );
        }

        const spotPos = beat.speakerSide === 'boss' ? this.decisionBossPos : this.decisionPlayerPos;
        this.arena.setSpotlight(true, spotPos.x, spotPos.z, beat.speakerSide === 'boss' ? script.spotlightHex : PALETTE.necroGlow);
        this.arena.updateCamera(frame.camX, frame.camZ, clampedDt, 1.0);
      }

      this.updateParticles(clampedDt);
      this.updateTransients(clampedDt);
      this.vfx.updateFloatingTexts(clampedDt);
      this.arena.render();

      if (this.cutsceneTimer <= 0) {
        this.finishCutscene();
      }
      return;
    }

    this.battleElapsed += clampedDt;
    if (this.campaignState) {
      this.campaignState.runTimeSeconds += clampedDt;
      telemetry.setRunTime(this.campaignState.runTimeSeconds);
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
      if (this.emergencyShieldCd > 0) this.emergencyShieldCd = Math.max(0, this.emergencyShieldCd - clampedDt);

      const talents = this.campaignState.talents;
      const regenMult = (talents?.talent_regen ?? 0) >= 3 ? 2.0 : 1.0;

      // Passive Regeneration (Undying Regeneration + Talent Tree Undying Surge)
      const regen = this.campaignState.hpRegen * regenMult;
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
        // Also passively regenerate Lieutenants (Dragons, Golems, Cultists) and Skeletons!
        for (let i = 0; i < this.units.length; i++) {
          const ally = this.units[i];
          if (ally.dead || ally.faction !== 'player' || ally.kind === 'necromancer') continue;
          if (ally.hp < ally.maxHp) {
            const isLieut = Boolean(
              ally.golemVariant || ally.allyDragonElement || ally.apprenticeElement
            );
            const mult = isLieut ? 0.85 : 0.45;
            ally.hp = Math.min(ally.maxHp, ally.hp + regen * mult * clampedDt);
          }
        }
      }

      // Regeneration Rank 3 Ultimate: emergency Bone Shield burst when dropping below 30% HP!
      if (
        (talents?.talent_regen ?? 0) >= 3 &&
        this.emergencyShieldCd <= 0 &&
        this.shieldHp <= 0 &&
        player.hp / Math.max(1, player.maxHp) <= 0.3
      ) {
        this.emergencyShieldCd = 14;
        this.shieldActiveTimer = 1;
        this.shieldMaxHp = computeBoneShieldMaxHp(
          this.campaignState.maxHpBonus,
          this.campaignState.shieldHpBonus ?? 0,
          talents?.talent_shield ?? 0,
          95
        );
        this.shieldHp = this.shieldMaxHp;
        this.arena.shieldGroup.visible = true;
        sound.playBoneShield();
        this.spawnFloatText(player.x, 2.4, player.z, 'UNDYING SURGE!', '#62e688');
      }

      // Conjuration Rank 3 Ultimate: spawn bonus Battle Golem alongside your horde!
      if ((talents?.talent_conjure ?? 0) >= 3 && this.conjuredGolemsThisBattle < 2) {
        this.conjureGolemTimer -= clampedDt;
        if (this.conjureGolemTimer <= 0) {
          this.conjureGolemTimer = 28;
          this.conjuredGolemsThisBattle++;
          const variants: GolemVariant[] = ['clay', 'stone', 'blood'];
          const v = variants[this.conjuredGolemsThisBattle % 3];
          const gKind: UnitKind = v === 'clay' ? 'golem_clay' : v === 'stone' ? 'golem_stone' : 'golem_blood';
          const bonusG = this.spawnUnit(gKind, 'player', player.x + 2.4, player.z + 2.4);
          this.spawnRingVfx(bonusG.x, bonusG.z, 2.6, PALETTE.clayGlow, 0.5);
          this.spawnFloatText(bonusG.x, 2.4, bonusG.z, 'VANGUARD GOLEM!', '#e6b25e');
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

      if (snap.zoomResetPressed) {
        this.arena.resetPlayerZoom();
      } else if (snap.zoomPinchTarget !== null) {
        this.arena.setPlayerZoom(snap.zoomPinchTarget);
      } else if (Math.abs(snap.zoomWheelDelta) > 0.5) {
        this.arena.adjustPlayerZoomByWheel(snap.zoomWheelDelta);
      }
      if (snap.orbitResetPressed) {
        this.arena.resetThirdPersonOrbit(player.facing);
      } else if (Math.abs(snap.orbitDeltaYaw) > 0.0001 || Math.abs(snap.orbitDeltaPitch) > 0.0001) {
        this.arena.orbitThirdPerson(snap.orbitDeltaYaw, snap.orbitDeltaPitch);
      }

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
        if (this.activeDungeon) {
          // Directional Vanguard Recall: rally frontline 3.5m ahead toward cursor to plug doorway chokes!
          const rdx = snap.aimX - player.x;
          const rdz = snap.aimZ - player.z;
          const rlen = Math.max(0.01, Math.hypot(rdx, rdz));
          const lead = DUNGEON_LAYOUT_TUNING.vanguardRecallLeadDist;
          const clamped = this.activeDungeon.clampToWalkable(
            player.x + (rdx / rlen) * lead,
            player.z + (rdz / rlen) * lead,
            1.0,
            player.x,
            player.z
          );
          this.recallAnchorX = clamped.x;
          this.recallAnchorZ = clamped.z;
          this.spawnRingVfx(clamped.x, clamped.z, 4.4, PALETTE.necroGlow, 0.45);
          this.callbacks.onBanner('🛡 VANGUARD RALLY — PLUGGING THE CHOKEPOINT!');
        } else {
          this.recallAnchorX = player.x;
          this.recallAnchorZ = player.z;
          this.spawnRingVfx(player.x, player.z, 5.2, PALETTE.necroGlow, 0.45);
          this.callbacks.onBanner('RECALLING UNDEAD HORDE!');
        }
        sound.playRaiseSkeleton();
      }

      // Cycle / select / quick-cast spells (1-4 select & immediately cast toward the reticle)
      let triggeredDirectSpell = false;
      if (snap.directSpellIndex !== null) {
        const candidate = SPELL_ORDER[snap.directSpellIndex];
        if (candidate && this.campaignState.unlockedSpells.includes(candidate)) {
          this.activeSpell = candidate;
          triggeredDirectSpell = snap.directSpellCast;
        }
      } else if (snap.cycleSpellDelta !== 0 && this.campaignState.unlockedSpells.length > 1) {
        const list = this.campaignState.unlockedSpells;
        const curIdx = Math.max(0, list.indexOf(this.activeSpell));
        const nextIdx = (curIdx + snap.cycleSpellDelta + list.length) % list.length;
        this.activeSpell = list[nextIdx];
      }

      // Tick status effects on the Necromancer (Fire burn, Ice slow, Lightning shock stun!)
      if (player.slowTimer > 0) player.slowTimer = Math.max(0, player.slowTimer - clampedDt);
      if (player.burnTimer > 0) player.burnTimer = Math.max(0, player.burnTimer - clampedDt);
      if (player.stunTimer > 0) {
        player.stunTimer = Math.max(0, player.stunTimer - clampedDt);
        if (Math.random() < 0.45) {
          this.spawnBurstParticles(player.x, 1.0, player.z, 0x8af0ff, 2, 3.2);
        }
      }

      // Move Necromancer (slowed by Ice hazards, briefly locked by Lightning shock!)
      const playerShocked = player.stunTimer > 0;
      const playerSpeedMult = player.slowTimer > 0 ? 0.55 : 1.0;
      if (playerShocked) {
        player.vx *= 0.78;
        player.vz *= 0.78;
      } else {
        player.vx = snap.moveX * player.speed * playerSpeedMult;
        player.vz = snap.moveZ * player.speed * playerSpeedMult;
      }
      player.x += player.vx * clampedDt;
      player.z += player.vz * clampedDt;
      this.clampToArena(player);
      this.arena.updateAncientTreeTransparency(
        isPointInsideAncientTree(this.getActiveTownTheme(), player.x, player.z),
        clampedDt
      );

      // Aim reticle & facing
      this.hoverCursorX = snap.aimX;
      this.hoverCursorZ = snap.aimZ;
      this.hoverCursorValid = true;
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
      let reticleRadius = activeSpec.aoeRadius;
      if (reticleRadius !== undefined) {
        if (this.activeSpell === 'frost_nova') {
          reticleRadius = computeFrostNovaRadius(
            reticleRadius,
            (this.campaignState.talents?.talent_ice ?? 0) >= 3
          );
        } else if (
          this.activeSpell === 'firestorm' &&
          (this.campaignState.talents?.talent_fire ?? 0) >= 3
        ) {
          reticleRadius = reticleRadius * 1.38;
        }
      }
      this.arena.setReticle(clampedAimX, clampedAimZ, reticleColor, reticleRadius);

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

      const shieldTalentRank = this.campaignState.talents?.talent_shield ?? 0;
      if (this.shieldHp > 0) {
        // Bone Shield lasts indefinitely until broken from incoming damage (no timer decay).
        this.shieldHp = stepBoneShieldTick(
          this.shieldHp,
          this.shieldMaxHp,
          clampedDt,
          shieldTalentRank
        );
        this.shieldActiveTimer = 1;
        this.arena.shieldGroup.visible = true;
        this.arena.shieldGroup.position.set(player.x, 0, player.z);
        this.arena.shieldGroup.rotation.y += clampedDt * 2.8;
        // Bob each orbiting floating skull around the Necromancer
        for (const child of this.arena.shieldGroup.children) {
          if (child.userData.isBoneShieldSkull) {
            const idx = (child.userData.skullIndex as number) ?? 0;
            child.position.y = 1.05 + Math.sin(this.battleElapsed * 5.2 + idx * 1.05) * 0.16;
          }
        }
      } else {
        this.shieldActiveTimer = 0;
        this.arena.shieldGroup.visible = false;
      }

      // Shadow Teleport (RMB / RB) — Dash Rank 3 Ultimate is 0 Mana & near-instant!
      const dashRank = this.campaignState.talents?.talent_dash ?? 0;
      const teleportManaCost = dashRank >= 3 ? 0 : 14;
      if (snap.teleportPressed && this.teleportCooldown <= 0) {
        if (this.mana >= teleportManaCost) {
          this.performTeleport(player, clampedAimX, clampedAimZ);
        } else if (this.lowManaToastTimer <= 0) {
          this.lowManaToastTimer = 0.85;
          this.spawnFloatText(player.x, 2.2, player.z, 'LOW MANA', '#5aa8ff');
        }
      }

      // Cast Bone Shield (MMB / Shift / LT) — persists until broken by incoming damage
      if (snap.boneShieldPressed && this.shieldCooldown <= 0 && this.mana >= 20) {
        this.mana -= 20;
        this.shieldActiveTimer = 1;
        this.shieldMaxHp = computeBoneShieldMaxHp(
          this.campaignState.maxHpBonus,
          this.campaignState.shieldHpBonus ?? 0,
          shieldTalentRank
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

      // Cast Active Spell (1-4 Quick-Cast / LMB / RT) — blocked briefly while stunned by Lightning shock
      if ((snap.castPrimary || triggeredDirectSpell) && !playerShocked) {
        this.tryCastActiveSpell(player, clampedAimX, clampedAimZ);
      }

      this.arena.updateCamera(player.x, player.z, clampedDt);
    }

    // 3. Wave & Royal Gold Pool Progression + Interactables (Chests & Sarcophagi) + Hazards + Boss Soul Pickup
    this.updateInteractables(clampedDt);
    this.updateActiveBossSoul(clampedDt);
    if (this.battleEnded || this.paused) {
      this.arena.render();
      return;
    }
    this.updateWaveAndEconomy(clampedDt);
    if (this.battleEnded || this.paused) {
      this.arena.render();
      return;
    }
    if (!this.activeBossSoul) {
      this.hazards.tickSpawner(clampedDt, {
        waveIndex: this.waveIndex,
        totalWaves: this.totalWaves,
        battleElapsed: this.battleElapsed,
        realmLevel: this.campaignState?.realmLevel ?? 1,
      });
    }

    // 4. Horde & Defender AI (Spatial Hash + Boid Separation + Threat-Weighted Frontline Distribution)
    this.updateUnitsAI(clampedDt);
    if (this.battleEnded || this.paused) {
      this.arena.render();
      return;
    }

    // 5. Update Corpses (requires Souls & cap space!) + Collectible Enemy Souls + Horde Soul Upkeep
    this.updateEnemySoulDrops(clampedDt);
    this.updateSoulEconomy(clampedDt);
    this.updateCorpses(clampedDt);

    // 6. Update Projectiles, Lingering Zones, Hazards, Active Burn DoT & VFX
    this.updateProjectiles(clampedDt);
    this.updateLingeringZones(clampedDt);
    this.hazards.updateActive(clampedDt);
    this.updateBurningUnits(clampedDt);
    this.vfx.updateAll(clampedDt);

    // 7. Animate unit rigs, dying horde minion soul fades & prune dead units
    this.updateVisualsAndCleanup(clampedDt);
    this.updateDyingMinions(clampedDt);

    // 7b. Sample lightweight 15Hz kill-cam frame for Game Over Death Replay
    if (!this.battleEnded && this.player && !this.player.dead && this.deathReplay.shouldSample(clampedDt)) {
      this.deathReplay.pushFrame(this.captureDeathReplayFrame(false));
    }

    // 8. Optional Spatial Hash & AI Target Debug Overlay
    if (this.arena.debugEnabled) {
      this.renderDebugOverlay();
    }

    // 9. Render frame
    this.arena.render();
  }

  private updateWaveAndEconomy(dt: number): void {
    if (this.battleEnded) return;
    // Once the Boss Soul has dropped, pause waves & Royal Gold ticks — stay in town until player claims the Boss Soul!
    if (this.activeBossSoul) return;

    const livingEnemies = this.countFaction('enemy');

    if (this.campaignState.mode === 'skirmish') {
      // Allow Endless Mode Kings to summon Royal Knights progressively while alive!
      if (this.activeBoss && !this.activeBoss.dead && isKingBossKind(this.activeBoss.kind)) {
        this.kingKnightSummonTimer -= dt;
        if (this.kingKnightSummonTimer <= 0) {
          const kSpec = computeKingRoyalKnightSummon({
            realmLevel: 1,
            nodeTier: 0,
            difficulty: this.campaignState.difficulty,
            isOmniking: this.activeBoss.kind === 'omniking',
            skirmishWave: this.skirmishWaveNum,
          });
          this.summonKingRoyalKnights(this.activeBoss, kSpec.count, kSpec, true);
          this.kingKnightSummonTimer = kSpec.cooldownSec;
        }
      }
      if (this.endlessBreatherTimer > 0) {
        this.endlessBreatherTimer = Math.max(0, this.endlessBreatherTimer - dt);
        return;
      }
      this.skirmishWaveTimer -= dt;
      if (this.skirmishWaveTimer <= 0 || livingEnemies <= 6) {
        this.skirmishWaveNum++;
        const w = this.skirmishWaveNum;
        const sk = computeSkirmishScaling(w);
        this.skirmishWaveTimer = sk.waveIntervalSec;
        const counts = computeSkirmishWaveCounts(w);
        const skTheme = this.skirmishLevel?.theme ?? 'neutral';
        const isBiomeSwarmOnly =
        isForestAnimalOnlyTheme(skTheme) ||
        isCaveGoblinTheme(skTheme) ||
        isPlainsSavannaTheme(skTheme);
        if (!isBiomeSwarmOnly) {
          this.spawnDefenderRing(
            counts.militia,
            counts.knights,
            counts.clerics,
            counts.mages,
            24.5,
            counts.archers,
            counts.crossbowmen,
            counts.giants
          );
        }
        this.spawnThemedExtrasForWave(
          skTheme,
          Math.min(6, Math.floor(w / 2)),
          ((w - 1) % 4) + 1,
          Math.min(10, 1 + Math.floor(w / 2)),
          false
        );
        if (sk.milestoneBossKind) {
          const { x: bx, z: bz } = computeClearBossSpawnPos(
            this.arena.arenaRadius,
            this.player?.x ?? 0,
            this.player?.z ?? 0,
            (Math.random() - 0.5) * 0.45
          );
          const eBoss = this.spawnUnit(sk.milestoneBossKind, 'enemy', bx, bz);
          eBoss.enteringArena = false;
          eBoss.isBoss = true;
          const bossProg = computeBossProgressionScaling({
            realmLevel: 1,
            nodeTier: 0,
            difficulty: this.campaignState.difficulty,
            skirmishWave: w,
          });
          eBoss.maxHp = Math.round(eBoss.maxHp * bossProg.hpMult);
          eBoss.hp = eBoss.maxHp;
          eBoss.damage = Math.round(eBoss.damage * bossProg.dmgMult);
          eBoss.armor += bossProg.bonusArmor;
          eBoss.bossSpecialCdMult = bossProg.specialCdMult;
          const label =
            sk.milestoneBossKind === 'omniking'
              ? `Endless Omniking (W${w})`
              : sk.milestoneBossKind === 'king_fire'
                ? `Endless Pyre King (W${w})`
                : sk.milestoneBossKind === 'king_ice'
                  ? `Endless Frost King (W${w})`
                  : sk.milestoneBossKind === 'king_lightning'
                    ? `Endless Storm King (W${w})`
                    : sk.milestoneBossKind === 'rival_necromancer'
                      ? `Endless Rival Necromancer (W${w})`
                      : `Endless Warlord (W${w})`;
          eBoss.bossName = label;
          this.activeBoss = eBoss;
          if (isKingBossKind(sk.milestoneBossKind)) {
            const kSpec = computeKingRoyalKnightSummon({
              realmLevel: 1,
              nodeTier: 0,
              difficulty: this.campaignState.difficulty,
              isOmniking: sk.milestoneBossKind === 'omniking',
              skirmishWave: w,
            });
            this.summonKingRoyalKnights(eBoss, kSpec.openingCount, kSpec, false);
            this.kingKnightSummonTimer = kSpec.cooldownSec;
          }
          sound.playBossHorn();
          this.arena.addShake(0.42);
          this.spawnRingVfx(bx, bz, 5.2, PALETTE.kingGold, 0.7);
          this.callbacks.onBanner(
            `⚔ ENDLESS WAVE ${w} (${Math.round(sk.hpMult * 100)}% POWER) — ${label.toUpperCase()}!`
          );
        } else {
          this.callbacks.onBanner(
            `ENDLESS WAVE ${w} — ENEMY POWER ${Math.round(sk.hpMult * 100)}% HP / ${Math.round(sk.dmgMult * 100)}% DMG`
          );
        }
      }
      return;
    }

    // Campaign Mode: Royal Gold Pool slowly ticks up during battle (gentler in Easy, faster in Hard)
    const goldRate = ROYAL_GOLD_ACCRUAL[this.campaignState.difficulty].perSec;
    this.campaignState.royalGold = Math.min(100, this.campaignState.royalGold + dt * goldRate);

    // 100% Royal Gold Special Event: 10s warning -> powerful Royal Retinue (1 Knight Boss + 2 Escorts, 500G reward!)
    const retinueStep = stepRoyalRetinueTrigger(
      this.campaignState.royalGold,
      this.royalRetinueCountdown,
      this.royalRetinueActive,
      dt
    );
    this.royalRetinueCountdown = retinueStep.countdownSec;
    if (retinueStep.shouldWarn) {
      sound.playBossHorn();
      this.arena.addShake(0.32);
      this.callbacks.onBanner('👑 ROYAL GOLD 100% — ROYAL RETINUE ATTACKING IN 10 SECONDS!');
      if (this.player && !this.player.dead) {
        this.spawnFloatText(this.player.x, 2.7, this.player.z, 'ROYAL RETINUE: 10s!', '#ffd166');
      }
    } else if (retinueStep.shouldWarnFinal) {
      sound.playBossHorn();
      this.callbacks.onBanner('⚔ ROYAL RETINUE ARRIVING IN 3 SECONDS — BRACE YOUR HORDE!');
    } else if (retinueStep.shouldSpawn) {
      this.spawnRoyalRetinueEvent();
      return;
    }

    // Royal Gold >= 75% Punishment: mid-battle Royal Bounty Hunter mini-boss ambush!
    if (
      !this.bountyHunterSpawned &&
      this.campaignState.royalGold >= 75 &&
      this.battleElapsed >= 10
    ) {
      this.bountyHunterSpawned = true;
      const { x: bhx, z: bhz } = computeClearBossSpawnPos(
        this.arena.arenaRadius,
        this.player?.x ?? 0,
        this.player?.z ?? 0,
        (Math.random() - 0.5) * 0.26
      );
      const bh = this.spawnUnit('champion', 'enemy', bhx, bhz);
      bh.enteringArena = false;
      bh.bossName = 'Royal Bounty Hunter';
      bh.hp = Math.round(bh.maxHp * 0.72);
      bh.maxHp = bh.hp;
      sound.playBossHorn();
      this.arena.addShake(0.4);
      this.callbacks.onBanner('ROYAL GOLD ≥75% — BOUNTY HUNTER AMBUSH!');
    }

    // Special Event 1: Rogue Dragon Intrusion (tougher apex intruder with massive 10.2m Cataclysm AoE!)
    if (
      this.activeNode?.specialEvent === 'dragon_intrusion' &&
      !this.rogueDragonSpawned &&
      this.battleElapsed >= 15
    ) {
      this.rogueDragonSpawned = true;
      const el = this.activeNode.specialEventDragonElement ?? 'fire';
      const dKind: UnitKind =
        el === 'ice' ? 'dragon_ice' : el === 'lightning' ? 'dragon_lightning' : 'dragon_fire';
      const a = Math.random() * Math.PI * 2;
      const r = computeOffscreenSpawnRadius(this.arena.arenaRadius, 1.5);
      const rx = Math.cos(a) * r;
      const rz = Math.sin(a) * r;
      const rogue = this.spawnUnit(dKind, 'wild', rx, rz);
      rogue.isRogueDragon = true;
      rogue.bossName = `Apex Rogue ${el.charAt(0).toUpperCase() + el.slice(1)} Wyrm`;
      rogue.hp = Math.round(rogue.maxHp * ROGUE_DRAGON_TUNING.hpMult);
      rogue.maxHp = rogue.hp;
      rogue.damage = Math.round(rogue.damage * ROGUE_DRAGON_TUNING.damageMult);
      rogue.speed = +(rogue.speed * ROGUE_DRAGON_TUNING.speedMult).toFixed(2);
      this.callbacks.onBanner('🥚 APEX ROGUE DRAGON INTRUSION — BEWARE ITS CATACLYSM NOVA!');
      this.startDragonArrivalCutscene(rogue, true);
      telemetry.log('special_event_trigger', {
        event: 'dragon_intrusion',
        nodeId: this.activeNode.id,
        dragonElement: el,
      });
    }

    // Special Event 2: Forest Squirrels leap down from the canopy trees in massive, rapid ambush waves!
    if (
      this.activeNode?.specialEvent === 'forest_squirrels' &&
      this.squirrelAmbushCount < SQUIRREL_EVENT_TUNING.ambushMaxWaves
    ) {
      this.squirrelAmbushTimer -= dt;
      if (this.squirrelAmbushTimer <= 0) {
        this.squirrelAmbushCount++;
        this.squirrelAmbushTimer = SQUIRREL_EVENT_TUNING.ambushIntervalSec;
        const count = computeSquirrelEventWaveCount(
          this.campaignState.realmLevel,
          this.campaignState.difficulty,
          false
        );
        const leadSquirrel = this.spawnCanopySquirrels(count, undefined, undefined, 'enemy');
        sound.playSquirrelChitter();
        if (this.squirrelAmbushCount === 1) {
          this.callbacks.onBanner(`🐿 FOREST AMBUSH — ${count} SQUIRRELS RAIN FROM THE TREES!`);
          if (leadSquirrel) {
            this.startSpecialEventCutscene(
              'forest_squirrels',
              leadSquirrel,
              leadSquirrel.x,
              leadSquirrel.z
            );
          }
          telemetry.log('special_event_trigger', {
            event: 'forest_squirrels',
            nodeId: this.activeNode.id,
            count,
          });
        } else {
          this.callbacks.onBanner(`🐿 CANOPY WAVE ${this.squirrelAmbushCount} — ${count} MORE SQUIRRELS LEAP DOWN!`);
        }
      }
    }

    // Periodic 5-second combat telemetry heartbeat for agent feedback!
    if (this.player && !this.player.dead) {
      const hpRatio = this.player.hp / Math.max(1, this.player.maxHp);
      if (hpRatio < this.battleMinHpRatio) this.battleMinHpRatio = hpRatio;
      const activeSpec = getSpellTierSpec(
        this.activeSpell,
        this.campaignState.spellLevels[this.activeSpell] ?? 1
      );
      if (this.mana < activeSpec.manaCost) {
        this.battleOomSec += dt;
      }
      this.telemetryHeartbeatTimer -= dt;
      if (this.telemetryHeartbeatTimer <= 0) {
        this.telemetryHeartbeatTimer = 5.0;
        telemetry.log('heartbeat', {
          nodeId: this.activeNode?.id ?? 'skirmish',
          theme: this.activeNode?.townTheme ?? this.skirmishLevel?.theme ?? 'default',
          specialEvent: this.activeNode?.specialEvent ?? null,
          battleSec: +this.battleElapsed.toFixed(1),
          hpPct: Math.round(hpRatio * 100),
          minHpPct: Math.round(this.battleMinHpRatio * 100),
          shieldHp: Math.round(this.shieldHp),
          manaPct: Math.round((this.mana / Math.max(1, this.maxMana)) * 100),
          oomSec: +this.battleOomSec.toFixed(1),
          skeletons: this.countAllSkeletons(),
          enemies: livingEnemies,
          royalGold: Math.round(this.campaignState.royalGold),
        });
      }
    }

    // Dynamic music intensity stepping: battle -> miniboss (Bear / Giant / Bounty Hunter / Rival Acolyte) -> boss
    const hasMainBoss = Boolean(this.activeBoss && !this.activeBoss.dead);
    const hasMiniBoss =
      !hasMainBoss &&
      this.units.some(
        (u) =>
          !u.dead &&
          (u.kind === 'bear' ||
            u.kind === 'giant' ||
            u.isRogueDragon === true ||
            (u.kind === 'rival_necromancer' && !u.isBoss) ||
            (u.kind === 'champion' && !u.isBoss))
      );
    const desiredMood: 'battle' | 'miniboss' | 'boss' = hasMainBoss
      ? 'boss'
      : hasMiniBoss
        ? 'miniboss'
        : 'battle';
    if (desiredMood !== this.currentDynamicMood) {
      this.currentDynamicMood = desiredMood;
      sound.setMusicMood(desiredMood);
    }

    if (this.activeDungeon && !this.bossSpawned) {
      this.updateExpeditionDungeonFlow(dt, livingEnemies);
    } else if (!this.bossSpawned) {
      this.waveTimer -= dt;
      // Snappy 1.4s breather when a wave is nearly cleared for brisk, exciting pacing!
      if (this.waveIndex > 0 && livingEnemies <= 2 && this.waveTimer > 1.4) {
        this.waveTimer = 1.4;
      }
      if (this.waveIndex < this.totalWaves && this.waveTimer <= 0) {
        this.spawnNextCampaignWave();
        this.waveTimer =
          this.campaignState.difficulty === 'easy'
            ? 14.5
            : this.campaignState.difficulty === 'hard'
              ? 18.5
              : 16.5;
      } else if (this.waveIndex >= this.totalWaves && (livingEnemies <= 3 || this.waveTimer <= 0)) {
        this.spawnNodeBoss();
        this.bossReinforceTimer = 11.5;
      }
    } else if (this.activeBoss && !this.activeBoss.dead) {
      if (this.activeBoss.kind === 'omniking') {
        this.updateOmnikingMultiStage(dt);
      }
      // Kings summon progressive squads of Royal Knights (scaling up with Tier, Realm & Difficulty)!
      if (isKingBossKind(this.activeBoss.kind)) {
        this.kingKnightSummonTimer -= dt;
        if (this.kingKnightSummonTimer <= 0) {
          const kSpec = computeKingRoyalKnightSummon({
            realmLevel: this.campaignState.realmLevel,
            nodeTier: this.activeNode?.tier ?? 0,
            difficulty: this.campaignState.difficulty,
            isOmniking: this.activeBoss.kind === 'omniking',
          });
          this.summonKingRoyalKnights(this.activeBoss, kSpec.count, kSpec, true);
          this.kingKnightSummonTimer = kSpec.cooldownSec;
        }
      }
      // Periodically send small defender squads during boss fights so you always have corpses to raise/explode!
      this.bossReinforceTimer -= dt;
      if (this.bossReinforceTimer <= 0 && livingEnemies <= 7) {
        this.bossReinforceTimer = 12.5;
        if (this.activeNode && isForestAnimalOnlyTheme(this.activeNode.townTheme) && this.activeNode.type !== 'castle') {
          const reinforceAnimals: UnitKind[] = ['squirrel', 'squirrel', 'squirrel', 'squirrel', 'squirrel', 'snake', 'snake', 'spider'];
          for (let ri = 0; ri < reinforceAnimals.length; ri++) {
            const a = (ri / reinforceAnimals.length) * Math.PI * 2 + Math.random() * 0.3;
            const r = computeOffscreenSpawnRadius(this.arena.arenaRadius, 1.0);
            this.spawnUnit(reinforceAnimals[ri], 'enemy', Math.cos(a) * r, Math.sin(a) * r);
          }
        } else if (this.activeNode && isCaveGoblinTheme(this.activeNode.townTheme) && this.activeNode.type !== 'castle') {
          const reinforceCave: UnitKind[] = ['goblin', 'goblin', 'goblin', 'goblin', 'skeleton', 'bat', 'bat'];
          for (let ri = 0; ri < reinforceCave.length; ri++) {
            const a = (ri / reinforceCave.length) * Math.PI * 2 + Math.random() * 0.3;
            const r = computeOffscreenSpawnRadius(this.arena.arenaRadius, 1.0, reinforceCave[ri] === 'bat');
            this.spawnUnit(reinforceCave[ri], 'enemy', Math.cos(a) * r, Math.sin(a) * r);
          }
        } else if (this.activeNode && isPlainsSavannaTheme(this.activeNode.townTheme) && this.activeNode.type !== 'castle') {
          const reinforcePlains: UnitKind[] = ['zebra', 'zebra', 'bison', 'monkey', 'monkey', 'lion', 'plains_shaman'];
          for (let ri = 0; ri < reinforcePlains.length; ri++) {
            const a = (ri / reinforcePlains.length) * Math.PI * 2 + Math.random() * 0.3;
            const r = computeOffscreenSpawnRadius(this.arena.arenaRadius, 1.0, false);
            this.spawnUnit(reinforcePlains[ri], 'enemy', Math.cos(a) * r, Math.sin(a) * r);
          }
        } else {
          this.spawnDefenderRing(5, 1, 0, 1, computeOffscreenSpawnRadius(this.arena.arenaRadius, 0.5), 1, 0, 0);
        }
      }
    } else if (this.activeBoss && this.activeBoss.dead && !this.activeBossSoul && this.cutsceneMode !== 'boss_death') {
      // Fallback safeguard: ensure Boss Soul drops if boss died outside normal boss_death hook
      const spec = resolveBossSoulSpec(
        this.activeBoss.kind,
        this.activeNode?.townTheme,
        this.activeBoss.bossName
      );
      this.spawnBossSoulPickup(this.activeBoss.x, this.activeBoss.z, spec);
    }
  }

  private updateOmnikingMultiStage(dt: number): void {
    const boss = this.activeBoss;
    if (!boss || boss.dead || boss.kind !== 'omniking') return;

    const hpRatio = boss.hp / Math.max(1, boss.maxHp);
    const targetSpec = resolveOmnikingStage(hpRatio);

    // Stage Transition!
    if (targetSpec.stage > this.omnikingStage) {
      this.omnikingStage = targetSpec.stage;
      this.arena.addShake(0.82);
      sound.playBossHorn();
      this.spawnFloatText(boss.x, 4.9, boss.z, `STAGE ${targetSpec.stage}!`, targetSpec.accentCss);
      this.callbacks.onBanner(targetSpec.bannerText);
      this.spawnRingVfx(boss.x, boss.z, 11.5, targetSpec.accentHex, 0.9);
      this.spawnBurstParticles(boss.x, 2.0, boss.z, targetSpec.accentHex, 36, 9.2);

      // Immediate celebratory elemental ring announcing newly awakened elements
      for (let i = 0; i < targetSpec.activeElements.length; i++) {
        const el = targetSpec.activeElements[i];
        const a = (i / targetSpec.activeElements.length) * Math.PI * 2 + this.battleElapsed;
        const rx = boss.x + Math.cos(a) * 6.5;
        const rz = boss.z + Math.sin(a) * 6.5;
        this.spawnOmnikingAmbientElementBurst(el, boss, targetSpec, rx, rz);
      }

      // If the Rival Necromancer is already on the field, empower them to the new stage!
      if (this.omnikingRivalUnit && !this.omnikingRivalUnit.dead) {
        this.empowerOmnikingRival(targetSpec.stage);
      }
    }

    // Random-Stage Rival Necromancer Ambush Event inside the Omniking fight!
    if (
      !this.omnikingRivalSpawned &&
      this.omnikingStage >= this.omnikingRivalTriggerStage &&
      (this.omnikingStage > 1 || this.battleElapsed - this.bossSpawnedAtSec >= 4.5)
    ) {
      this.omnikingRivalSpawned = true;
      this.spawnOmnikingRivalEvent(this.omnikingStage);
    }

    // Escalating arena-wide elemental damage everywhere (Fire, Ice, Lightning, Arcane!)
    this.omnikingAmbientStormTimer -= dt;
    if (this.omnikingAmbientStormTimer <= 0) {
      this.omnikingAmbientStormTimer = targetSpec.ambientStormIntervalSec;
      const elems = targetSpec.activeElements;
      const maxR = Math.max(6, this.arena.arenaRadius - 2.4);
      for (let i = 0; i < targetSpec.ambientStormBurstCount; i++) {
        const el = elems[(this.omniCycleIdx + i) % elems.length];
        // Blend arena-wide chaos everywhere with occasional pressure near the player
        let tx: number;
        let tz: number;
        if (i === 0 && this.player && !this.player.dead) {
          tx = this.player.x + (Math.random() - 0.5) * 6.5;
          tz = this.player.z + (Math.random() - 0.5) * 6.5;
        } else {
          const a = Math.random() * Math.PI * 2;
          const r = Math.sqrt(Math.random()) * maxR;
          tx = Math.cos(a) * r;
          tz = Math.sin(a) * r;
        }
        this.spawnOmnikingAmbientElementBurst(el, boss, targetSpec, tx, tz);
      }
    }
  }

  private spawnOmnikingAmbientElementBurst(
    el: OmnikingElement,
    boss: Unit,
    stageSpec: (typeof OMNIKING_STAGES)[number],
    x: number,
    z: number
  ): void {
    const vis = OMNIKING_ELEMENT_VISUALS[el];
    const dmg = Math.max(14, Math.round(boss.damage * stageSpec.ambientStormDamageMult));
    const delay = el === 'lightning' ? 0.92 : el === 'arcane' ? 1.05 : 1.12;
    const hazardKind = el === 'fire' ? 'fireball' : el === 'lightning' ? 'lightning' : undefined;
    this.spawnTelegraphAoE(
      x,
      z,
      stageSpec.ambientStormRadius,
      delay,
      dmg,
      'enemy',
      vis.hex,
      hazardKind,
      `Omniking's ${vis.label}`
    );
    if (el === 'fire') {
      this.spawnFirePillarVfx(x, z, 1.35, 0xff5a18, 4.4);
    } else if (el === 'ice') {
      this.spawnIceSpiresVfx(x, z, 1.9, 4);
    } else if (el === 'lightning') {
      this.vfx.spawnSkyLightningBolt(x, z, 0xb78cff);
    } else {
      this.spawnRingVfx(x, z, stageSpec.ambientStormRadius * 0.9, 0xdf58ff, 0.72);
      this.spawnBurstParticles(x, 1.2, z, 0xdf58ff, 8, 5.2);
    }
  }

  /**
   * Summons a gilded formation of Royal Knights around an active King Boss (Elemental Kings & Omniking),
   * respecting `maxActiveKnights` so Kings progressively summon larger guards as Tier/Realm/Difficulty ramp up.
   */
  private summonKingRoyalKnights(
    king: Unit,
    requestedCount: number,
    spec: ReturnType<typeof computeKingRoyalKnightSummon>,
    announce: boolean
  ): number {
    let activeRoyalKnights = 0;
    for (const u of this.units) {
      if (!u.dead && u.isKingSummonedKnight) activeRoyalKnights++;
    }
    const slotsLeft = Math.max(0, spec.maxActiveKnights - activeRoyalKnights);
    const toSpawn = Math.min(requestedCount, slotsLeft);
    if (toSpawn <= 0) return 0;

    const px = this.player?.x ?? 0;
    const pz = this.player?.z ?? 0;
    const baseAngle = Math.atan2(pz - king.z, px - king.x);
    const clampR = this.arena.arenaRadius - 2.2;

    for (let i = 0; i < toSpawn; i++) {
      const spread = toSpawn === 1 ? 0 : (i / (toSpawn - 1) - 0.5) * 1.9;
      const a = baseAngle + spread;
      let kx = king.x + Math.cos(a) * 3.1;
      let kz = king.z + Math.sin(a) * 3.1;
      const kmag = Math.hypot(kx, kz);
      if (kmag > clampR) {
        kx = (kx / kmag) * clampR;
        kz = (kz / kmag) * clampR;
      }
      const rk = this.spawnUnit('knight', 'enemy', kx, kz);
      rk.enteringArena = false;
      rk.isKingSummonedKnight = true;
      rk.maxHp = Math.round(rk.maxHp * spec.knightHpMult);
      rk.hp = rk.maxHp;
      rk.damage = Math.round(rk.damage * spec.knightDmgMult);
      rk.rig.root.scale.setScalar(1.22);
      rk.facing = Math.atan2(px - kx, pz - kz);
      rk.rig.body.rotation.y = rk.facing;
      this.spawnRingVfx(kx, kz, 2.1, PALETTE.kingGold, 0.55);
      this.spawnBurstParticles(kx, 0.9, kz, PALETTE.kingGold, 9, 4.4);
    }

    king.swingAnim = 1.0;
    this.spawnRingVfx(king.x, king.z, 4.4, PALETTE.kingGold, 0.6);
    if (announce) {
      sound.playBossHorn();
      const plural = toSpawn === 1 ? 'ROYAL KNIGHT' : 'ROYAL KNIGHTS';
      this.spawnFloatText(king.x, 3.8, king.z, `+${toSpawn} ${plural}!`, '#ffd166');
      this.callbacks.onBanner(
        `👑 ${(king.bossName ?? 'THE KING').toUpperCase()} SUMMONS ${toSpawn} ${plural}!`
      );
    }
    return toSpawn;
  }

  /**
   * 100% Royal Gold Special Event:
   * Spends the Crown's accumulated Royal Gold Pool to deploy a difficult-but-winnable Royal Retinue
   * (1 powerful Knight Boss + 2 Royal Guard Escorts), launches a golden Royal Gold cutscene,
   * and rewards 500G upon defeating the Retinue!
   */
  private spawnRoyalRetinueEvent(): void {
    if (!this.campaignState) return;
    const prevPool = this.campaignState.royalGold;
    this.campaignState.royalGold = Math.max(
      0,
      this.campaignState.royalGold - ROYAL_RETINUE_TUNING.poolSpendOnSpawn
    );

    const px = this.player?.x ?? 0;
    const pz = this.player?.z ?? 0;
    const { x: rx, z: rz } = computeClearBossSpawnPos(
      this.arena.arenaRadius,
      px,
      pz,
      (Math.random() - 0.5) * 0.4
    );

    // 1 Powerful Royal Knight Boss (Champion chassis with royal scale & 4-move kit)
    const bossName =
      ROYAL_RETINUE_BOSS_NAMES[this.royalRetinueCount % ROYAL_RETINUE_BOSS_NAMES.length];
    this.royalRetinueCount++;
    const knightBoss = this.spawnUnit('champion', 'enemy', rx, rz);
    knightBoss.enteringArena = false;
    knightBoss.isBoss = false; // Does not prematurely end the town battle — awards 500G when Retinue falls!
    knightBoss.isRoyalRetinueBoss = true;
    knightBoss.bossName = bossName;
    knightBoss.maxHp = Math.round(knightBoss.maxHp * ROYAL_RETINUE_TUNING.bossHpMult);
    knightBoss.hp = knightBoss.maxHp;
    knightBoss.damage = Math.round(knightBoss.damage * ROYAL_RETINUE_TUNING.bossDamageMult);
    knightBoss.rig.root.scale.setScalar(ROYAL_RETINUE_TUNING.bossScale);
    knightBoss.facing = Math.atan2(px - rx, pz - rz);
    knightBoss.rig.body.rotation.y = knightBoss.facing;

    // 2 Royal Guard Knight Escorts flanking left & right in tight formation
    const toPlayerAngle = Math.atan2(pz - rz, px - rx);
    const perpX = -Math.sin(toPlayerAngle);
    const perpZ = Math.cos(toPlayerAngle);
    const clampR = this.arena.arenaRadius - 2.4;
    const escorts: Unit[] = [];
    for (let i = 0; i < ROYAL_RETINUE_TUNING.escortCount; i++) {
      const side = i === 0 ? -1 : 1;
      let ex = rx + perpX * side * 2.5 - Math.cos(toPlayerAngle) * 0.6;
      let ez = rz + perpZ * side * 2.5 - Math.sin(toPlayerAngle) * 0.6;
      const emag = Math.hypot(ex, ez);
      if (emag > clampR) {
        ex = (ex / emag) * clampR;
        ez = (ez / emag) * clampR;
      }
      const esc = this.spawnUnit('knight', 'enemy', ex, ez);
      esc.enteringArena = false;
      esc.isRoyalRetinueEscort = true;
      esc.maxHp = Math.round(esc.maxHp * ROYAL_RETINUE_TUNING.escortHpMult);
      esc.hp = esc.maxHp;
      esc.damage = Math.round(esc.damage * ROYAL_RETINUE_TUNING.escortDamageMult);
      esc.rig.root.scale.setScalar(ROYAL_RETINUE_TUNING.escortScale);
      esc.facing = knightBoss.facing;
      esc.rig.body.rotation.y = esc.facing;
      escorts.push(esc);
      this.spawnRingVfx(ex, ez, 2.2, 0xffd166, 0.55);
      this.spawnBurstParticles(ex, 0.9, ez, 0xffd166, 10, 4.6);
    }

    this.royalRetinueActive = true;
    this.royalRetinueRemaining = 1 + escorts.length;
    this.royalRetinueBossUnit = knightBoss;
    this.royalRetinueEscorts = escorts;

    sound.playBossHorn();
    this.arena.addShake(0.48);
    this.spawnRingVfx(rx, rz, 5.2, 0xffd166, 0.75);
    this.spawnBurstParticles(rx, 1.3, rz, 0xffd166, 24, 6.8);
    this.callbacks.onBanner(
      `👑 ROYAL RETINUE ARRIVES — ${bossName.toUpperCase()} & 2 ESCORTS! (500G BOUNTY)`
    );
    this.startSpecialEventCutscene('royal_retinue', knightBoss, rx, rz, { bossName });
    telemetry.log('special_event_trigger', {
      event: 'royal_retinue',
      bossName,
      royalGoldBefore: Math.round(prevPool),
      royalGoldAfter: Math.round(this.campaignState.royalGold),
      realmLevel: this.campaignState.realmLevel,
    });
  }

  private spawnOmnikingRivalEvent(stage: OmnikingStageNumber): void {
    const scaling = computeOmnikingRivalScaling(stage);
    const { x: rx, z: rz } = computeClearBossSpawnPos(
      this.arena.arenaRadius,
      this.player?.x ?? 0,
      this.player?.z ?? 0,
      (Math.random() - 0.5) * 0.6
    );
    const rival = this.spawnUnit('rival_necromancer', 'enemy', rx, rz);
    rival.enteringArena = false;
    rival.isBoss = false; // Event rival intruder — slaying grants huge bounty without ending Omniking!
    rival.isOmnikingRival = true;
    rival.omnikingRivalStage = stage;
    rival.bossName = scaling.title;
    rival.maxHp = Math.round(rival.maxHp * scaling.hpMult);
    rival.hp = rival.maxHp;
    rival.damage = Math.round(rival.damage * scaling.damageMult);
    rival.rivalMaxSpellTier = scaling.maxSpellTier;
    const baseScale = UNIT_STATS.rival_necromancer.scale * scaling.scaleMult;
    rival.rig.root.scale.set(baseScale, baseScale, baseScale);

    this.omnikingRivalUnit = rival;
    this.spawnRivalHorde(rx, rz, scaling.minionCount);
    sound.playRivalNecroArrival();
    this.arena.addShake(0.6);
    this.spawnRingVfx(rx, rz, 6.2, 0xff3864, 0.85);
    this.spawnBurstParticles(rx, 1.5, rz, 0xff3864, 24, 6.8);
    this.spawnFloatText(rx, 3.3, rz, `RIVAL INVASION · STAGE ${stage}!`, '#ff4d6d');
    this.callbacks.onBanner(
      `💀 ${scaling.title.toUpperCase()} INVADES THE ETERNAL THRONE WITH ${scaling.minionCount} UNDEAD!`
    );
    telemetry.log('special_event_trigger', {
      event: 'omniking_rival_necromancer',
      stage,
      rivalTitle: scaling.title,
      rivalHp: rival.maxHp,
    });
    if (this.cutsceneMode === 'none') {
      this.startSpecialEventCutscene('rival_necromancer', rival, rx, rz, {
        bossName: scaling.title,
      });
    }
  }

  private empowerOmnikingRival(newStage: OmnikingStageNumber): void {
    const rival = this.omnikingRivalUnit;
    if (!rival || rival.dead) return;
    const prevStage = (rival.omnikingRivalStage ?? 1) as OmnikingStageNumber;
    if (newStage <= prevStage) return;

    const prevScale = computeOmnikingRivalScaling(prevStage);
    const nextScale = computeOmnikingRivalScaling(newStage);
    const hpRatio = rival.hp / Math.max(1, rival.maxHp);
    const hpMultStep = nextScale.hpMult / prevScale.hpMult;
    const dmgMultStep = nextScale.damageMult / prevScale.damageMult;

    rival.omnikingRivalStage = newStage;
    rival.bossName = nextScale.title;
    rival.maxHp = Math.round(rival.maxHp * hpMultStep);
    rival.hp = Math.min(rival.maxHp, Math.round(rival.maxHp * Math.min(1, hpRatio + 0.25)));
    rival.damage = Math.round(rival.damage * dmgMultStep);
    rival.rivalMaxSpellTier = nextScale.maxSpellTier;
    const visualScale = UNIT_STATS.rival_necromancer.scale * nextScale.scaleMult;
    rival.rig.root.scale.set(visualScale, visualScale, visualScale);

    this.spawnRivalHorde(rival.x, rival.z, 3);
    this.spawnRingVfx(rival.x, rival.z, 5.4, 0xff3864, 0.78);
    this.spawnBurstParticles(rival.x, 1.5, rival.z, 0xdf58ff, 20, 6.2);
    this.spawnFloatText(rival.x, 3.4, rival.z, `RIVAL EMPOWERED · STAGE ${newStage}!`, '#ff4d6d');
    this.callbacks.onBanner(
      `💀 ${nextScale.title.toUpperCase()} GROWS STRONGER WITH STAGE ${newStage}!`
    );
  }

  private syncPersistentGolems(): void {
    // Save surviving persistent Lieutenants (Golems, Undead Dragons & Cultist Apprentices) with post-battle repair
    const healRatio = this.campaignState.hpRegen >= 4 ? 0.6 : 0.4;

    const aliveGolems = this.units.filter(
      (u) => !u.dead && u.faction === 'player' && u.golemVariant !== undefined
    );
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

    const aliveDragons = this.units.filter(
      (u) => !u.dead && u.faction === 'player' && u.allyDragonElement !== undefined
    );
    this.campaignState.dragons = aliveDragons.map((d, i) => {
      const el = d.allyDragonElement as DragonElement;
      const baseKey =
        el === 'fire'
          ? 'ally_dragon_fire'
          : el === 'ice'
            ? 'ally_dragon_ice'
            : 'ally_dragon_lightning';
      return {
        id: `d_${i}_${Date.now()}`,
        element: el,
        name: d.allyDragonName ?? `Undead ${el.toUpperCase()} Wyrm`,
        hp: Math.min(d.maxHp, Math.round(d.hp + d.maxHp * healRatio)),
        maxHp: d.maxHp,
        damageBonus: Math.max(0, d.damage - UNIT_STATS[baseKey].damage),
      };
    });

    const aliveApprentices = this.units.filter(
      (u) => !u.dead && u.faction === 'player' && u.apprenticeElement !== undefined
    );
    this.campaignState.apprentices = aliveApprentices.map((a, i) => ({
      id: `ap_${i}_${Date.now()}`,
      element: a.apprenticeElement as DragonElement,
      name: a.apprenticeName ?? 'Cultist Apprentice',
      hp: Math.min(a.maxHp, Math.round(a.hp + a.maxHp * healRatio)),
      maxHp: a.maxHp,
    }));

    const aliveSquirrelKings = this.units.filter(
      (u) => !u.dead && u.faction === 'player' && u.kind === 'ally_squirrel_king'
    );
    this.campaignState.squirrelKings = aliveSquirrelKings.map((sk, i) => ({
      id: `ally_sq_king_${i}_${Date.now()}`,
      name: sk.allySquirrelKingName ?? 'Zombified Squirrel King',
      hp: Math.min(sk.maxHp, Math.round(sk.hp + sk.maxHp * healRatio)),
      maxHp: sk.maxHp,
      damageBonus: Math.max(0, sk.damage - UNIT_STATS.ally_squirrel_king.damage),
      swarmSize: sk.allySquirrelSwarmSize ?? SQUIRREL_EVENT_TUNING.allyInitialSwarmSize,
    }));

    const aliveZombieKings = this.units.filter(
      (u) => !u.dead && u.faction === 'player' && isAllyZombieKingKind(u.kind)
    );
    this.campaignState.zombieKings = aliveZombieKings.map((zk, i) => {
      const zKind = zk.kind as ZombieKingAllyKind;
      return {
        id: `ally_zking_${zKind}_${i}_${Date.now()}`,
        kind: zKind,
        name: zk.allyZombieKingName ?? 'Zombified King',
        hp: Math.min(zk.maxHp, Math.round(zk.hp + zk.maxHp * healRatio)),
        maxHp: zk.maxHp,
        damageBonus: Math.max(0, zk.damage - UNIT_STATS[zKind].damage),
      };
    });
  }

  private performTeleport(player: Unit, targetX: number, targetZ: number): void {
    const dashRank = this.campaignState.talents?.talent_dash ?? 0;
    const isPhaseDash = dashRank >= 3;
    this.mana -= isPhaseDash ? 0 : 14;
    this.teleportCooldown = isPhaseDash ? 0.35 : Math.max(0.9, 2.4 * (1 - dashRank * 0.2));
    this.teleportInvulnTimer = 0.38;

    // Departure VFX
    const startX = player.x;
    const startZ = player.z;
    this.spawnRingVfx(startX, startZ, 1.9, 0x8d5cff, 0.38);
    this.spawnBurstParticles(startX, 0.9, startZ, 0x78e08f, 12, 4.5);

    const dx = targetX - player.x;
    const dz = targetZ - player.z;
    const dist = Math.hypot(dx, dz);
    const maxBlink = isPhaseDash ? 14.5 : 11.5;
    if (dist > 0.25) {
      const step = Math.min(maxBlink, dist);
      player.x += (dx / dist) * step;
      player.z += (dz / dist) * step;
      this.clampToArena(player);
    }

    // Fading 1-second spectral particle trail connecting origin to destination!
    this.vfx.spawnTeleportTrail(
      startX,
      startZ,
      player.x,
      player.z,
      isPhaseDash ? 0x62e688 : 0x9b6eff,
      0x78e08f
    );

    // Arrival VFX
    this.spawnRingVfx(player.x, player.z, 2.3, 0x78e08f, 0.42);
    this.spawnBurstParticles(player.x, 0.9, player.z, 0xb084ff, 14, 5.2);
    this.spawnFloatText(player.x, 2.1, player.z, isPhaseDash ? 'PHASE DASH' : 'BLINK', '#b994ff');
    sound.playTeleport();
  }

  private rollSpellCrit(baseDmg: number): { dmg: number; isCrit: boolean } {
    const chance = this.campaignState?.critChance ?? 0;
    if (chance > 0 && Math.random() < chance) {
      return { dmg: Math.round(baseDmg * 1.75), isCrit: true };
    }
    return { dmg: baseDmg, isCrit: false };
  }

  private tryCastActiveSpell(player: Unit, aimX: number, aimZ: number): void {
    const def = SPELL_DEFS[this.activeSpell];
    const tier = Math.max(1, Math.min(3, this.campaignState.spellLevels[this.activeSpell] ?? 1));
    const spec = getSpellTierSpec(this.activeSpell, tier);
    const tierColor = def.tierColors[tier - 1];
    const talents = this.campaignState.talents;

    if (this.spellCooldowns[this.activeSpell] > 0) return;
    if (this.mana < spec.manaCost) {
      if (this.lowManaToastTimer <= 0) {
        this.lowManaToastTimer = 0.85;
        this.spawnFloatText(player.x, 2.2, player.z, 'LOW MANA', '#5aa8ff');
      }
      return;
    }

    this.mana -= spec.manaCost;
    const cdMult =
      (this.campaignState.cooldownMult ?? 1) *
      (this.activeSpell === 'magic_missile' ? Math.max(0.65, 1 - (talents?.talent_missile ?? 0) * 0.1) : 1);
    this.spellCooldowns[this.activeSpell] = Math.max(0.18, spec.cooldown * cdMult);
    player.swingAnim = 1.0;

    const baseSpellDmg = getSpellDisplayDamage(this.activeSpell, tier, this.campaignState.spellPower);
    const missileBonus = this.activeSpell === 'magic_missile' ? 1 + (talents?.talent_missile ?? 0) * 0.1 : 1;
    const voltBonus = this.activeSpell === 'chain_lightning' ? 1 + (talents?.talent_lightning ?? 0) * 0.1 : 1;
    const rolled = this.rollSpellCrit(Math.round(baseSpellDmg * missileBonus * voltBonus));
    const dmg = rolled.dmg;
    const critTag = rolled.isCrit;

    if (this.activeSpell === 'magic_missile') {
      this.missileCastCount++;
      const dx = aimX - player.x;
      const dz = aimZ - player.z;
      const baseAngle = Math.atan2(dz, dx);
      const speed = 19.5 + (tier - 1) * 1.5;
      const omniHoming = (talents?.talent_homing ?? 0) >= 3;
      const bolts = (spec.bolts ?? 1) + (omniHoming ? 1 : 0);
      const spreadStep = tier === 2 ? 0.14 : 0.12;
      const pierce = tier >= 3 ? 1 : 0;
      const homingLvl = this.campaignState.homingLevel ?? 0;
      const homingRate = omniHoming ? 13.5 : homingLvl >= 2 ? 9.2 : homingLvl === 1 ? 5.6 : 0;
      const homingRange = omniHoming ? 48.0 : homingLvl >= 2 ? 14.5 : homingLvl === 1 ? 10.5 : 0;

      // Spread-lock multi-bolt homing missiles across distinct nearby foes when available
      const lockPool: Unit[] = [];
      if (homingRate > 0 && bolts > 1) {
        const near = this.grid
          .queryRadius(aimX, aimZ, Math.min(34, homingRange), [])
          .filter((u) => u.faction !== 'player' && !u.dead)
          .sort((a, b) => Math.hypot(a.x - aimX, a.z - aimZ) - Math.hypot(b.x - aimX, b.z - aimZ));
        lockPool.push(...near);
      }

      for (let b = 0; b < bolts; b++) {
        const offset = (b - (bolts - 1) / 2) * spreadStep;
        const a = baseAngle + offset;
        const prefId = lockPool.length > 0 ? lockPool[b % lockPool.length].id : null;
        const useSkull = shouldMissileBeSkull(b, bolts);
        this.spawnProjectile(
          player.x + Math.cos(a) * 0.75,
          player.z + Math.sin(a) * 0.75,
          Math.cos(a) * speed,
          Math.sin(a) * speed,
          dmg,
          'player',
          critTag ? 0xffe46b : homingLvl > 0 ? 0x6ef7e0 : tierColor,
          0.52 + (tier - 1) * 0.08,
          pierce,
          1 + (tier - 1) * 0.28,
          homingRate,
          homingRange,
          prefId,
          undefined,
          true,
          useSkull
        );
      }

      // Magic Missile Rank 3 Ultimate: every 3rd cast launches a Map-Wide Seeker Rocket (blazing golden skull)!
      if ((talents?.talent_missile ?? 0) >= 3 && this.missileCastCount % 3 === 0) {
        this.spawnProjectile(
          player.x + Math.cos(baseAngle) * 0.9,
          player.z + Math.sin(baseAngle) * 0.9,
          Math.cos(baseAngle) * 23,
          Math.sin(baseAngle) * 23,
          Math.round(dmg * 2.2),
          'player',
          0xffb830,
          0.75,
          0,
          1.95,
          14.0,
          64.0,
          null,
          3.4,
          true,
          true
        );
        this.spawnFloatText(player.x, 2.3, player.z, 'SEEKER ROCKET!', '#ffb830');
      }
      sound.playMissile();
    } else if (this.activeSpell === 'firestorm') {
      const fireBlizzardUlt = (talents?.talent_fire ?? 0) >= 3;
      const radius = (spec.aoeRadius ?? 3.4) * (fireBlizzardUlt ? 1.38 : 1);
      this.spawnRingVfx(aimX, aimZ, radius, tierColor, 0.58 + tier * 0.08);
      this.spawnFirePillarVfx(aimX, aimZ, radius * 0.48, tierColor, 4.2 + tier * 1.1);

      if (tier >= 2 || fireBlizzardUlt) {
        this.spawnRingVfx(aimX, aimZ, radius * 0.65, 0xffaa33, 0.45);
        this.spawnFirePillarVfx(aimX, aimZ, radius * 0.25, 0xffdd66, 6.0);
      }
      if (tier >= 3 || fireBlizzardUlt) {
        for (let s = 0; s < (fireBlizzardUlt ? 6 : 4); s++) {
          const sa = (s / (fireBlizzardUlt ? 6 : 4)) * Math.PI * 2 + Math.random() * 0.5;
          const sr = radius * 0.62;
          this.spawnFirePillarVfx(aimX + Math.cos(sa) * sr, aimZ + Math.sin(sa) * sr, 1.25, 0xff4518, 5.6);
        }
        this.spawnRingVfx(aimX, aimZ, radius * 1.06, 0xffe484, 0.85);
      }

      this.spawnBurstParticles(aimX, 0.5, aimZ, tierColor, 20 + tier * 12, 6.2 + tier * 1.4);
      this.arena.addShake(0.24 + tier * 0.14);
      sound.playFirestorm();

      const burnDur = (spec.zoneDuration ?? 0) + (fireBlizzardUlt ? 2.6 : 0);
      if (burnDur > 0) {
        this.spawnLingeringBlizzard(
          aimX,
          aimZ,
          radius * 0.92,
          burnDur,
          Math.max(16, Math.round(dmg * (fireBlizzardUlt ? 0.28 : 0.21))),
          0,
          tierColor
        );
      }

      const candidates = this.grid.queryRadius(aimX, aimZ, radius + 1.5, []);
      for (const u of candidates) {
        if (u.faction !== 'player' && !u.dead) {
          if (Math.hypot(u.x - aimX, u.z - aimZ) <= radius + u.radius) {
            u.burnTimer = Math.max(u.burnTimer, 4.5);
            this.damageUnit(u, dmg, critTag ? '#ffe866' : tier >= 3 ? '#ffd05c' : '#ff8647');
          }
        }
      }
      if (critTag) this.spawnFloatText(aimX, 2.3, aimZ, 'CRIT!', '#ffe866');
    } else if (this.activeSpell === 'frost_nova') {
      const iceStormUlt = (talents?.talent_ice ?? 0) >= 3;
      const radius = computeFrostNovaRadius(spec.aoeRadius ?? 3.8, iceStormUlt);
      const slowDur =
        (spec.slowDuration ?? 3.5) + (iceStormUlt ? ICE_STORM_ULT_TUNING.extraSlowDurationSec : 0);
      const freezeDur = Math.max(
        spec.freezeDuration ?? 0,
        iceStormUlt ? ICE_STORM_ULT_TUNING.minFreezeDurationSec : 0
      );
      const zoneDur =
        (spec.zoneDuration ?? 0) + (iceStormUlt ? ICE_STORM_ULT_TUNING.extraZoneDurationSec : 0);

      // Ring, ice spires, lingering blizzard disc, and AoE hitbox all match `radius` 1:1
      this.spawnRingVfx(aimX, aimZ, radius, tierColor, 0.65 + tier * 0.12);
      this.spawnBurstParticles(aimX, 0.45, aimZ, tierColor, 18 + tier * 10, 5.0 + tier * 1.0);
      if (tier >= 2 || iceStormUlt) {
        this.spawnRingVfx(aimX, aimZ, radius * 0.6, 0xffffff, 0.55);
      }
      if (tier >= 3 || iceStormUlt) {
        this.spawnIceSpiresVfx(aimX, aimZ, radius * 0.82, iceStormUlt ? 10 : 8);
        this.arena.addShake(0.32);
      }
      if (zoneDur > 0) {
        this.spawnLingeringBlizzard(
          aimX,
          aimZ,
          radius,
          zoneDur,
          Math.max(12, Math.round(dmg * (iceStormUlt ? ICE_STORM_ULT_TUNING.zoneDamageRatio : 0.3))),
          slowDur,
          tierColor
        );
      }

      sound.playFrostNova();
      if (iceStormUlt) {
        this.spawnFloatText(aimX, 2.5, aimZ, 'ICE STORM!', '#8ce8ff');
      }

      const candidates = this.grid.queryRadius(aimX, aimZ, radius + 1.5, []);
      for (const u of candidates) {
        if (u.faction !== 'player' && !u.dead) {
          if (Math.hypot(u.x - aimX, u.z - aimZ) <= radius + u.radius) {
            u.slowTimer = Math.max(u.slowTimer, slowDur);
            if (freezeDur > 0 && !u.isBoss) {
              u.stunTimer = Math.max(u.stunTimer, freezeDur);
            }
            this.damageUnit(
              u,
              dmg,
              critTag ? '#ffe866' : iceStormUlt || tier >= 3 ? '#d6f8ff' : '#80dcff'
            );
          }
        }
      }
    } else if (this.activeSpell === 'chain_lightning') {
      const screenChainUlt = (talents?.talent_lightning ?? 0) >= 3;
      const bounceRange = screenChainUlt ? 42 : (spec.bounceRange ?? 5.5);
      const maxBounces = screenChainUlt ? 99 : (spec.maxBounces ?? 4);
      const candidates = screenChainUlt
        ? this.units.filter((u) => u.faction !== 'player' && !u.dead)
        : this.grid
            .queryRadius(aimX, aimZ, bounceRange + 1.5, [])
            .filter((u) => u.faction !== 'player' && !u.dead);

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

        const hopDmg = Math.max(Math.round(dmg * 0.75), Math.round(dmg * (1 - hop.depth * 0.04)));
        this.damageUnit(target, hopDmg, tier >= 3 ? '#d4a6ff' : '#8af0ff');
        this.spawnBurstParticles(target.x, 0.9, target.z, tierColor, 5 + tier * 2, 3.6 + tier * 0.6);

        // Find next nearby unvisited foes within bounceRange
        const nearby = this.grid
          .queryRadius(target.x, target.z, bounceRange, [])
          .filter((n) => n.faction !== 'player' && !n.dead && !visited.has(n.id))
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

      // Modest Mana Siphon (+1 MP per enemy struck, max +6 MP) so continuous casting drains Mana!
      const manaRefund = computeChainLightningManaRefund(hitsDone);
      if (manaRefund > 0) {
        this.mana = Math.min(this.maxMana, this.mana + manaRefund);
        if (manaRefund >= 4) {
          this.spawnFloatText(player.x, 2.1, player.z, `+${manaRefund} MP`, '#80d8ff');
        }
      }

      // Boss / Lone-Target Overcharge: if Chain Lightning hit <= 2 foes, discharge +55% bonus thunderstrike on the primary target!
      const primary = candidates[0];
      if (hitsDone <= 2 && primary && !primary.dead) {
        const bonusDmg = Math.round(dmg * 0.55);
        this.spawnLightningArc(primary.x, primary.z - 0.1, primary.x, primary.z + 0.1, 0xffffff, true);
        this.spawnRingVfx(primary.x, primary.z, 2.4, tierColor, 0.35);
        this.damageUnit(primary, bonusDmg, '#ffe88a');
        this.spawnFloatText(primary.x, 2.4, primary.z, 'OVERCHARGE!', '#a8f4ff');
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

    // Detonate up to 5 nearby corpses in visceral bloody & bony shockwaves!
    for (const corpse of blastTargets.slice(0, 5)) {
      corpse.exploded = true;
      this.spawnRingVfx(corpse.x, corpse.z, blastRadius, 0xd93b32, 0.62);
      this.spawnRingVfx(corpse.x, corpse.z, blastRadius * 0.6, 0xff7b29, 0.45);
      this.vfx.spawnCorpseExplosionVfx(corpse.x, corpse.z, blastRadius);

      const enemies = this.grid.queryRadius(corpse.x, corpse.z, blastRadius + 1.5, []);
      for (const e of enemies) {
        if (
          e.faction !== 'player' &&
          !e.dead &&
          Math.hypot(e.x - corpse.x, e.z - corpse.z) <= blastRadius + e.radius
        ) {
          this.damageUnit(e, Math.round(64 * power), '#ff5544');
        }
      }
    }
  }

  /**
   * Emits one volumetric Breath of Fire / Elemental Cone pulse in front of a Friendly Undead Dragon
   * and damages every hostile unit inside the mathematical cone (including target radii).
   */
  private fireAllyDragonBreathConePulse(u: Unit, facingRad: number, isFinalTick: boolean): void {
    const el =
      u.kind === 'ally_dragon_ice'
        ? 'ice'
        : u.kind === 'ally_dragon_lightning'
          ? 'lightning'
          : 'fire';
    const elCss = el === 'ice' ? '#80dcff' : el === 'lightning' ? '#cfa6ff' : '#ff8647';
    const origin = computeDragonBreathConeOrigin(u.x, u.z, facingRad, ALLY_DRAGON_BREATH_CONE.range);

    this.vfx.spawnDragonBreathCone(
      origin.mouthX,
      origin.mouthY,
      origin.mouthZ,
      facingRad,
      ALLY_DRAGON_BREATH_CONE.range,
      ALLY_DRAGON_BREATH_CONE.halfAngleRad,
      el
    );

    const tickDmg = Math.max(8, Math.round(u.damage * ALLY_DRAGON_BREATH_CONE.tickDamageMult));
    const candidates = this.grid.queryRadius(
      origin.mouthX,
      origin.mouthZ,
      ALLY_DRAGON_BREATH_CONE.range + 2.5,
      []
    );
    let lightningArcs = 0;
    for (const foe of candidates) {
      if (foe.dead || foe.faction === 'player') continue;
      if (
        !isTargetInDragonBreathCone(
          origin.mouthX,
          origin.mouthZ,
          facingRad,
          foe.x,
          foe.z,
          foe.radius,
          ALLY_DRAGON_BREATH_CONE.range,
          ALLY_DRAGON_BREATH_CONE.halfAngleRad
        )
      ) {
        continue;
      }

      if (el === 'fire') {
        foe.burnTimer = Math.max(foe.burnTimer, 4.5);
        this.spawnBurstParticles(foe.x, 0.7, foe.z, 0xff7b29, 5, 3.8);
      } else if (el === 'ice') {
        foe.slowTimer = Math.max(foe.slowTimer, 4.5);
        this.spawnBurstParticles(foe.x, 0.7, foe.z, 0x9ee8ff, 5, 3.6);
      } else {
        foe.stunTimer = Math.max(foe.stunTimer, 0.32);
        if (lightningArcs < 4) {
          lightningArcs++;
          this.spawnLightningArc(origin.mouthX, origin.mouthZ, foe.x, foe.z, 0x8af0ff, true);
        }
      }
      this.damageUnit(foe, tickDmg, elCss);
    }

    if (isFinalTick && el === 'ice') {
      const midX = (origin.mouthX + origin.tipX) * 0.5;
      const midZ = (origin.mouthZ + origin.tipZ) * 0.5;
      this.spawnLingeringBlizzard(midX, midZ, 3.8, 2.8, Math.round(tickDmg * 0.45), 3.5, 0x6ec9f0);
    }
  }

  /**
   * Core Spatial Hash + Boid Flocking + Weighted Target Selection AI:
   * Score = BasePriority / (Distance^2 * (1 + AssignedAttackers))
   */
  private updateUnitsAI(dt: number): void {
    const player = this.player;
    const livingBears = this.countKind('bear');

    for (let i = 0; i < this.units.length; i++) {
      const u = this.units[i];
      if (u.dead || u.kind === 'necromancer') continue;

      if (u.slowTimer > 0) u.slowTimer = Math.max(0, u.slowTimer - dt);
      if (u.burnTimer > 0) u.burnTimer = Math.max(0, u.burnTimer - dt);
      if (u.betrayedTimer > 0) u.betrayedTimer = Math.max(0, u.betrayedTimer - dt);

      // Canopy leap-down arc (Forest Squirrels dropping from the trees!)
      if (u.dropHeight !== undefined && u.dropHeight > 0) {
        u.dropVy = (u.dropVy ?? -2) - 24 * dt;
        u.dropHeight = Math.max(0, u.dropHeight + u.dropVy * dt);
        if (u.dropHeight <= 0) {
          u.dropHeight = 0;
          u.dropVy = 0;
          this.spawnBurstParticles(u.x, 0.35, u.z, 0x52a84b, 5, 2.8);
        }
      }

      if (u.stunTimer > 0) {
        u.stunTimer = Math.max(0, u.stunTimer - dt);
        u.vx *= 0.8;
        u.vz *= 0.8;
        continue;
      }
      // Chilled units also recover their attack cooldown 40% slower!
      const atkRate = u.slowTimer > 0 ? 0.6 : 1.0;
      const specRate = u.bossSpecialCdMult && u.bossSpecialCdMult > 0 ? 1 / u.bossSpecialCdMult : 1;
      if (u.attackTimer > 0) u.attackTimer = Math.max(0, u.attackTimer - dt * atkRate);
      if (u.specialTimer > 0) u.specialTimer = Math.max(0, u.specialTimer - dt * specRate);
      if ((u.teleportCooldown ?? 0) > 0) u.teleportCooldown = Math.max(0, (u.teleportCooldown ?? 0) - dt);
      if ((u.chargeCooldown ?? 0) > 0) u.chargeCooldown = Math.max(0, (u.chargeCooldown ?? 0) - dt);
      if ((u.chargeTimer ?? 0) > 0) u.chargeTimer = Math.max(0, (u.chargeTimer ?? 0) - dt);
      if ((u.flyDashCooldown ?? 0) > 0) {
        u.flyDashCooldown = Math.max(0, (u.flyDashCooldown ?? 0) - dt);
      }
      if ((u.rivalSummonTimer ?? 0) > 0) u.rivalSummonTimer = Math.max(0, (u.rivalSummonTimer ?? 0) - dt);
      if ((u.rivalSoulStealCooldown ?? 0) > 0) {
        u.rivalSoulStealCooldown = Math.max(0, (u.rivalSoulStealCooldown ?? 0) - dt);
      }
      if ((u.squirrelSummonTimer ?? 0) > 0) {
        u.squirrelSummonTimer = Math.max(0, (u.squirrelSummonTimer ?? 0) - dt);
      }

      // Active Bear Running Charge Windup & Stampede (Dire Bear, Polar Bear, Bear King & Zombified Bear King!)
      if (isBearKind(u.kind) && (u.bearChargeWindup ?? 0) > 0) {
        u.bearChargeWindup = Math.max(0, (u.bearChargeWindup ?? 0) - dt);
        u.vx *= 0.4;
        u.vz *= 0.4;
        const dx = u.chargeDirX ?? Math.sin(u.facing);
        const dz = u.chargeDirZ ?? Math.cos(u.facing);
        u.facing = Math.atan2(dx, dz);
        if (Math.random() < dt * 16) {
          this.spawnBurstParticles(u.x, 0.35, u.z, u.kind === 'polar_bear' ? 0xdcf7ff : 0xd99b52, 2, 3.0);
        }
        if (u.bearChargeWindup <= 0) {
          u.chargeTimer = BEAR_CHARGE_TUNING.durationSec;
          u.bearChargeHitIds = [];
          sound.playBearRoar();
          this.arena.addShake(0.24);
          this.spawnRingVfx(u.x, u.z, 2.8, u.kind === 'ally_bear_king' ? PALETTE.necroGlow : 0xffaa44, 0.38);
        }
        continue;
      }

      if (isBearKind(u.kind) && (u.chargeTimer ?? 0) > 0) {
        const dx = u.chargeDirX ?? Math.sin(u.facing);
        const dz = u.chargeDirZ ?? Math.cos(u.facing);
        const chargeSpeed = u.speed * BEAR_CHARGE_TUNING.speedMult;
        u.vx = dx * chargeSpeed;
        u.vz = dz * chargeSpeed;
        u.x += u.vx * dt;
        u.z += u.vz * dt;
        u.facing = Math.atan2(dx, dz);
        u.walkPhase += dt * 19;
        u.swingAnim = Math.max(u.swingAnim, 0.45);
        this.clampToArena(u);

        if (Math.random() < dt * 26) {
          this.spawnBurstParticles(
            u.x - dx * 0.6,
            0.4,
            u.z - dz * 0.6,
            u.kind === 'polar_bear' ? 0x9cf0ff : u.kind === 'ally_bear_king' ? PALETTE.necroGlow : 0xc98b44,
            2,
            4.2
          );
        }

        const hitIds = u.bearChargeHitIds ?? (u.bearChargeHitIds = []);
        const bearIsLone = u.kind === 'bear' && livingBears <= 1;
        const near = this.grid.queryRadius(u.x, u.z, BEAR_CHARGE_TUNING.hitRadius + 1.4, this.targetScratch);
        const chargeDmg = Math.round(u.damage * BEAR_CHARGE_TUNING.damageMult);
        for (const victim of near) {
          if (victim.dead || victim.id === u.id || hitIds.includes(victim.id)) continue;
          const validVictim =
            u.faction === 'player'
              ? u.betrayedTimer > 0
                ? victim.faction === 'player' && victim.betrayedTimer <= 0
                : victim.faction !== 'player'
              : bearIsLone
                ? victim.faction !== 'wild'
                : victim.faction === 'player';
          if (!validVictim) continue;
          const d = Math.hypot(victim.x - u.x, victim.z - u.z);
          if (d <= BEAR_CHARGE_TUNING.hitRadius + victim.radius) {
            hitIds.push(victim.id);
            const push = victim.isBoss ? 1.0 : BEAR_CHARGE_TUNING.knockbackDist;
            const nx = d > 0.05 ? (victim.x - u.x) / d : dx;
            const nz = d > 0.05 ? (victim.z - u.z) / d : dz;
            victim.x += nx * push;
            victim.z += nz * push;
            this.clampToArena(victim);
            victim.stunTimer = Math.max(victim.stunTimer, victim.isBoss ? 0.35 : 0.65);
            if (u.kind === 'polar_bear') victim.slowTimer = Math.max(victim.slowTimer, 2.8);
            this.spawnBurstParticles(victim.x, 1.0, victim.z, 0xffaa44, 8, 5.2);
            this.damageUnit(victim, chargeDmg, '#ffaa44', {
              label: `${describeAttackerLabel(u)} Running Charge`,
              unitId: u.id,
              kind: u.kind,
            });
          }
        }
        continue;
      }

      // Active Dragon Sky-Swoop Fly-Dash / Long-Range Aerial Pounce & Lion King Pounce!
      if ((u.flyDashTimer ?? 0) > 0) {
        const isLionPounce = u.kind === 'lion_king';
        const isEnemyDragon = isDragonBossKind(u.kind);
        const cfg = isEnemyDragon ? ENEMY_DRAGON_FLY_POUNCE : ALLY_DRAGON_FLY_DASH;
        const dur = u.flyDashDuration ?? cfg.durationSec;
        u.flyDashTimer = Math.max(0, (u.flyDashTimer ?? 0) - dt);
        const progress = Math.min(1, 1 - u.flyDashTimer / Math.max(0.05, dur));
        const ease = progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        const sx = u.flyDashStartX ?? u.x;
        const sz = u.flyDashStartZ ?? u.z;
        const tx = u.flyDashTargetX ?? u.x;
        const tz = u.flyDashTargetZ ?? u.z;
        const prevX = u.x;
        const prevZ = u.z;
        u.x = sx + (tx - sx) * ease;
        u.z = sz + (tz - sz) * ease;
        u.vx = (u.x - prevX) / Math.max(0.001, dt);
        u.vz = (u.z - prevZ) / Math.max(0.001, dt);
        u.facing = Math.atan2(tx - sx, tz - sz);

        if (isLionPounce) {
          const peakAlt = u.flyDashPeakAlt ?? 3.8;
          const arc = computeFlyDashArc(progress, peakAlt);
          if (Math.random() < dt * 24) {
            this.spawnBurstParticles(u.x, arc.altitude + 0.5, u.z, 0xf2c86b, 2, 4.2);
          }
          if (u.flyDashTimer <= 0) {
            u.x = tx;
            u.z = tz;
            u.vx = 0;
            u.vz = 0;
            u.swingAnim = 1.0;
            u.flyDashHitIds = [];
            const slamR = 4.2;
            const slamDmg = Math.round(u.damage * 1.28);
            this.arena.addShake(0.42);
            sound.playBossHorn();
            this.spawnRingVfx(tx, tz, slamR, 0xffc83d, 0.58);
            this.spawnBurstParticles(tx, 0.8, tz, 0xf2b94b, 22, 6.8);
            const attackerLabel = describeAttackerLabel(u);
            const slamHits = this.grid.queryRadius(tx, tz, slamR + 1.2, []);
            for (const foe of slamHits) {
              if (foe.dead || foe.faction !== 'player') continue;
              const dFoe = Math.hypot(foe.x - tx, foe.z - tz);
              if (dFoe <= slamR + foe.radius) {
                this.damageUnit(foe, slamDmg, '#ffc83d', {
                  label: `${attackerLabel} Savanna Pounce`,
                  unitId: u.id,
                  kind: u.kind,
                });
                if (!foe.dead && !foe.isBoss && dFoe > 0.05) {
                  foe.x += ((foe.x - tx) / dFoe) * 2.0;
                  foe.z += ((foe.z - tz) / dFoe) * 2.0;
                  this.clampToArena(foe);
                }
              }
            }
            // Immediately leap/back off and prowl rapidly around the map!
            const awayAngle = Math.atan2(sz - tz, sx - tx) + (Math.random() < 0.5 ? 0.65 : -0.65);
            u.lionRetreatTimer = 2.15;
            u.lionRetreatAngle = awayAngle;
            this.spawnFloatText(u.x, 3.3, u.z, 'BACKING OFF!', '#f2c86b');
          }
          continue;
        }

        const el =
          u.kind === 'ally_dragon_ice' || u.kind === 'dragon_ice'
            ? 'ice'
            : u.kind === 'ally_dragon_lightning' || u.kind === 'dragon_lightning'
              ? 'lightning'
              : 'fire';
        const elHex = el === 'ice' ? 0x6ec9f0 : el === 'lightning' ? 0xc094ff : 0xff6b24;
        const elCss = el === 'ice' ? '#80dcff' : el === 'lightning' ? '#cfa6ff' : '#ff8647';
        const peakAlt = u.flyDashPeakAlt ?? cfg.peakAltitude;
        const arc = computeFlyDashArc(progress, peakAlt);
        const attackerLabel = describeAttackerLabel(u);

        const isValidFlyTarget = (foe: Unit): boolean => {
          if (foe.dead || foe.id === u.id) return false;
          if (!isEnemyDragon) return foe.faction !== 'player';
          return u.faction === 'wild' ? foe.faction !== 'wild' : foe.faction === 'player';
        };

        // Stream elemental wing embers across the sky during the fly-pounce
        if (Math.random() < dt * 28) {
          this.spawnBurstParticles(u.x, arc.altitude + 0.9, u.z, elHex, 3, 4.8);
        }

        // Fly-over strafe damage to enemies directly beneath the swooping dragon (once per target)
        const hitIds = u.flyDashHitIds ?? (u.flyDashHitIds = []);
        const trailDmg = Math.round(u.damage * cfg.trailDamageMult);
        const under = this.grid.queryRadius(u.x, u.z, isEnemyDragon ? 3.2 : 2.8, this.targetScratch);
        for (const foe of under) {
          if (!isValidFlyTarget(foe) || hitIds.includes(foe.id)) continue;
          if (Math.hypot(foe.x - u.x, foe.z - u.z) <= (isEnemyDragon ? 2.7 : 2.4) + foe.radius) {
            hitIds.push(foe.id);
            if (el === 'fire') foe.burnTimer = Math.max(foe.burnTimer, 3.0);
            else if (el === 'ice') foe.slowTimer = Math.max(foe.slowTimer, 3.2);
            else foe.stunTimer = Math.max(foe.stunTimer, 0.45);
            this.damageUnit(foe, trailDmg, elCss, {
              label: `${attackerLabel} Sky Pounce`,
              unitId: u.id,
              kind: u.kind,
            });
          }
        }

        // Heavy Elemental Dive-Slam Impact upon landing!
        if (u.flyDashTimer <= 0) {
          u.x = tx;
          u.z = tz;
          u.vx = 0;
          u.vz = 0;
          u.swingAnim = 1.0;
          u.flyDashHitIds = [];
          const slamDmg = Math.round(u.damage * cfg.damageMult);
          const slamR = cfg.impactRadius;
          this.arena.addShake(isEnemyDragon ? 0.48 : 0.24);
          if (isEnemyDragon) {
            sound.playDragonLanding();
          } else {
            sound.playHordeSpell(el, false);
          }
          this.spawnRingVfx(tx, tz, slamR, elHex, 0.65);
          this.spawnRingVfx(tx, tz, slamR * 0.65, 0xffe484, 0.48);
          this.spawnBurstParticles(tx, 0.8, tz, elHex, isEnemyDragon ? 26 : 18, isEnemyDragon ? 7.6 : 6.4);

          if (el === 'fire') {
            this.spawnFirePillarVfx(tx, tz, isEnemyDragon ? 2.3 : 1.8, 0xff5a18, isEnemyDragon ? 5.6 : 4.4);
          } else if (el === 'ice') {
            this.spawnIceSpiresVfx(tx, tz, slamR * 0.78, isEnemyDragon ? 8 : 6);
          }

          const slamHits = this.grid.queryRadius(tx, tz, slamR + 1.4, []);
          for (const foe of slamHits) {
            if (!isValidFlyTarget(foe)) continue;
            const dFoe = Math.hypot(foe.x - tx, foe.z - tz);
            if (dFoe <= slamR + foe.radius) {
              if (el === 'fire') {
                foe.burnTimer = Math.max(foe.burnTimer, 4.5);
              } else if (el === 'ice') {
                foe.slowTimer = Math.max(foe.slowTimer, 4.5);
              } else {
                foe.stunTimer = Math.max(foe.stunTimer, foe.kind === 'necromancer' ? 0.55 : 0.75);
                this.spawnLightningArc(tx, tz, foe.x, foe.z, 0x8af0ff, true);
              }
              this.damageUnit(foe, slamDmg, elCss, {
                label: `${attackerLabel} Aerial Pounce Slam`,
                unitId: u.id,
                kind: u.kind,
              });
              // Gentle crater knockback for non-boss targets
              if (!foe.dead && !foe.isBoss && dFoe > 0.05) {
                const push = isEnemyDragon ? 2.2 : 1.65;
                foe.x += ((foe.x - tx) / dFoe) * push;
                foe.z += ((foe.z - tz) / dFoe) * push;
                this.clampToArena(foe);
              }
            }
          }
        }
        continue;
      }

      // Active Friendly Undead Dragon Breath of Fire / Elemental Cone Channel!
      if ((u.breathConeTimer ?? 0) > 0 && isAllyDragonKind(u.kind)) {
        u.breathConeTimer = Math.max(0, (u.breathConeTimer ?? 0) - dt);
        u.breathConeTickTimer = (u.breathConeTickTimer ?? 0) - dt;
        u.vx *= 0.72;
        u.vz *= 0.72;

        // Smoothly sweep/track the cone toward the active target while channeling
        let facing = u.breathConeAngle ?? u.facing;
        const trackTarget = u.targetId ? this.unitMap.get(u.targetId) ?? null : null;
        if (trackTarget && !trackTarget.dead && trackTarget.faction !== 'player') {
          const desired = Math.atan2(trackTarget.x - u.x, trackTarget.z - u.z);
          const diff = Math.atan2(Math.sin(desired - facing), Math.cos(desired - facing));
          const maxStep = ALLY_DRAGON_BREATH_CONE.turnRateRadPerSec * dt;
          facing += Math.max(-maxStep, Math.min(maxStep, diff));
        }
        u.breathConeAngle = facing;
        u.facing = facing;

        if ((u.breathConeTickTimer ?? 0) <= 0) {
          u.breathConeTickTimer = ALLY_DRAGON_BREATH_CONE.tickIntervalSec;
          this.fireAllyDragonBreathConePulse(u, facing, u.breathConeTimer <= 0.01);
        }
        continue;
      }

      u.strafeTimer = (u.strafeTimer ?? 2.0) - dt;
      if (u.strafeTimer <= 0) {
        u.strafeTimer = 1.6 + Math.random() * 1.9;
        u.strafeDir = (u.strafeDir ?? 1) * -1;
      }

      // Lone Bear Rule: if a Bear is alive and there are NO other Bears alive, it attacks BOTH player & town NPCs!
      const isLoneBear = u.kind === 'bear' && livingBears <= 1;
      const isValidTarget = (cand: Unit): boolean => isValidCombatTarget(u, cand, livingBears);

      // --- Special Unit Behaviors (Cleric Heal, Plains Shaman Heal, Biome Variant Healers, Golem Abilities, Boss Slam) ---
      const healerVariant = getBiomeVariantSpec(u.kind);
      if (
        (u.kind === 'cleric' ||
          u.kind === 'plains_shaman' ||
          healerVariant?.archetype === 'healer_caster') &&
        u.attackTimer <= 0
      ) {
        const allies = this.grid.queryRadius(u.x, u.z, u.kind === 'cleric' ? 7.5 : 8.8, this.targetScratch);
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
          const healAmt = Math.round((u.kind === 'cleric' ? 22 : 30) + (this.activeNode?.tier ?? 0) * 5);
          mostInjured.hp = Math.min(mostInjured.maxHp, mostInjured.hp + healAmt);
          u.attackTimer = u.attackCooldown;
          u.swingAnim = 1.0;
          this.spawnRingVfx(
            mostInjured.x,
            mostInjured.z,
            1.4,
            healerVariant ? healerVariant.glowHex : u.kind === 'plains_shaman' ? 0xf2c86b : PALETTE.clericGlow,
            0.45
          );
          this.spawnFloatText(mostInjured.x, 1.9, mostInjured.z, `+${healAmt}`, '#ffe380');
        }
      }

      // Friendly Skeletal Healer (Bone Mender) heals the most injured ally within range (unless betrayed!)
      if (u.kind === 'skeleton_healer' && u.attackTimer <= 0 && u.betrayedTimer <= 0) {
        const allies = this.grid.queryRadius(u.x, u.z, 8.6, this.targetScratch);
        let mostInjured: Unit | null = null;
        let lowestRatio = 0.88;
        for (const a of allies) {
          if (a.faction === 'player' && !a.dead) {
            const ratio = a.hp / a.maxHp;
            if (ratio < lowestRatio) {
              lowestRatio = ratio;
              mostInjured = a;
            }
          }
        }
        if (mostInjured) {
          const healAmt = Math.round(28 + ((this.campaignState?.realmLevel ?? 1) - 1) * 5);
          mostInjured.hp = Math.min(mostInjured.maxHp, mostInjured.hp + healAmt);
          u.attackTimer = u.attackCooldown;
          u.swingAnim = 1.0;
          this.spawnRingVfx(mostInjured.x, mostInjured.z, 1.35, PALETTE.necroGlow, 0.45);
          this.spawnFloatText(mostInjured.x, 1.9, mostInjured.z, `+${healAmt}`, '#78e08f');
        } else if (
          (this.campaignState?.talents?.talent_command ?? 0) >= 3 &&
          this.fallenLieutenants.length > 0 &&
          u.specialTimer <= 0
        ) {
          // Command Rank 3 Ultimate: Skeletal Healers revive fallen Lieutenants (Golems, Cultists & Dragons)!
          const rec = this.fallenLieutenants.shift()!;
          const revived = this.spawnUnit(rec.kind, 'player', u.x + 1.1, u.z + 1.1);
          revived.maxHp = rec.maxHp;
          revived.hp = Math.round(rec.maxHp * 0.65);
          revived.damage = rec.damage;
          revived.golemVariant = rec.golemVariant;
          revived.golemInfusion = rec.golemInfusion;
          revived.allyDragonElement = rec.allyDragonElement;
          revived.allyDragonName = rec.allyDragonElement ? rec.name : undefined;
          revived.allySquirrelKingName = rec.allySquirrelKingName;
          revived.allySquirrelSwarmSize = rec.allySquirrelSwarmSize;
          revived.allyZombieKingKind = rec.allyZombieKingKind;
          revived.allyZombieKingName = rec.allyZombieKingName;
          revived.apprenticeElement = rec.apprenticeElement;
          revived.apprenticeName = rec.apprenticeElement ? rec.name : undefined;
          if (revived.kind === 'ally_squirrel_king') {
            this.spawnCanopySquirrels(
              Math.max(4, rec.allySquirrelSwarmSize ?? SQUIRREL_EVENT_TUNING.allyInitialSwarmSize),
              revived.x,
              revived.z,
              'player'
            );
          }
          u.attackTimer = u.attackCooldown * 1.5;
          u.specialTimer = 10.0;
          u.swingAnim = 1.0;
          this.spawnRingVfx(revived.x, revived.z, 3.0, PALETTE.necroGlow, 0.65);
          this.spawnBurstParticles(revived.x, 0.8, revived.z, 0x78e08f, 18, 5.2);
          sound.playRaiseSkeleton();
          this.callbacks.onBanner(`HEALER REVIVED ${rec.name.toUpperCase()}!`);
        }
      }

      // Friendly Undead Dragon Special Ability: Sky-Swoop Fly-Dash onto distant enemy targets!
      if (isAllyDragonKind(u.kind) && (u.flyDashCooldown ?? 0) <= 0 && (u.flyDashTimer ?? 0) <= 0) {
        let dashTarget = u.targetId ? this.unitMap.get(u.targetId) ?? null : null;
        const targetDist =
          dashTarget && !dashTarget.dead && dashTarget.faction !== 'player'
            ? Math.hypot(dashTarget.x - u.x, dashTarget.z - u.z)
            : -1;
        if (
          targetDist < ALLY_DRAGON_FLY_DASH.minRange ||
          targetDist > ALLY_DRAGON_FLY_DASH.maxRange
        ) {
          dashTarget = null;
          const scan = this.grid.queryRadius(u.x, u.z, ALLY_DRAGON_FLY_DASH.maxRange, this.targetScratch);
          let bestDist = Infinity;
          for (const cand of scan) {
            if (cand.dead || cand.faction === 'player' || cand.enteringArena) continue;
            const d = Math.hypot(cand.x - u.x, cand.z - u.z);
            if (d >= ALLY_DRAGON_FLY_DASH.minRange && d < bestDist) {
              bestDist = d;
              dashTarget = cand;
            }
          }
        }

        if (dashTarget && !dashTarget.dead) {
          const clampR = this.arena.arenaRadius - 1.8;
          const tMag = Math.hypot(dashTarget.x, dashTarget.z);
          const tx = tMag > clampR ? (dashTarget.x / tMag) * clampR : dashTarget.x;
          const tz = tMag > clampR ? (dashTarget.z / tMag) * clampR : dashTarget.z;

          u.flyDashStartX = u.x;
          u.flyDashStartZ = u.z;
          u.flyDashTargetX = tx;
          u.flyDashTargetZ = tz;
          u.flyDashDuration = ALLY_DRAGON_FLY_DASH.durationSec;
          u.flyDashPeakAlt = ALLY_DRAGON_FLY_DASH.peakAltitude;
          u.flyDashTimer = ALLY_DRAGON_FLY_DASH.durationSec;
          u.flyDashCooldown = ALLY_DRAGON_FLY_DASH.cooldownSec + Math.random() * 1.4;
          u.flyDashHitIds = [];
          u.targetId = dashTarget.id;

          const el = u.kind === 'ally_dragon_ice' ? 'ice' : u.kind === 'ally_dragon_lightning' ? 'lightning' : 'fire';
          const elHex = el === 'ice' ? 0x6ec9f0 : el === 'lightning' ? 0xc094ff : 0xff6b24;
          const elCss = el === 'ice' ? '#80dcff' : el === 'lightning' ? '#cfa6ff' : '#ff9447';
          sound.playHordeSpell(el, false);
          this.spawnRingVfx(u.x, u.z, 3.2, elHex, 0.45);
          this.spawnBurstParticles(u.x, 1.2, u.z, elHex, 14, 5.4);
          this.spawnFloatText(u.x, 2.9, u.z, 'SKY DASH!', elCss);
          continue;
        }
      }

      // Harvested Undead Dragon Lieutenant Breath of Fire / Elemental Cone Attack!
      if (
        isAllyDragonKind(u.kind) &&
        u.specialTimer <= 0 &&
        (u.flyDashTimer ?? 0) <= 0 &&
        (u.breathConeTimer ?? 0) <= 0
      ) {
        let breathTarget = u.targetId ? this.unitMap.get(u.targetId) ?? null : null;
        const validCurrent =
          breathTarget &&
          !breathTarget.dead &&
          breathTarget.faction !== 'player' &&
          Math.hypot(breathTarget.x - u.x, breathTarget.z - u.z) <= ALLY_DRAGON_BREATH_CONE.triggerRange;
        if (!validCurrent) {
          breathTarget = null;
          const nearbyFoes = this.grid.queryRadius(
            u.x,
            u.z,
            ALLY_DRAGON_BREATH_CONE.triggerRange,
            this.targetScratch
          );
          let bestDist = Infinity;
          for (const cand of nearbyFoes) {
            if (cand.dead || cand.faction === 'player' || cand.enteringArena) continue;
            const d = Math.hypot(cand.x - u.x, cand.z - u.z);
            if (d < bestDist) {
              bestDist = d;
              breathTarget = cand;
            }
          }
        }

        if (breathTarget && !breathTarget.dead) {
          const facing = Math.atan2(breathTarget.x - u.x, breathTarget.z - u.z);
          const el =
            u.kind === 'ally_dragon_ice'
              ? 'ice'
              : u.kind === 'ally_dragon_lightning'
                ? 'lightning'
                : 'fire';
          const elCss = el === 'ice' ? '#80dcff' : el === 'lightning' ? '#cfa6ff' : '#ff8647';
          const shout =
            el === 'ice' ? 'FROST BREATH!' : el === 'lightning' ? 'STORM BREATH!' : 'FIRE BREATH!';

          u.targetId = breathTarget.id;
          u.facing = facing;
          u.breathConeAngle = facing;
          u.breathConeTimer = ALLY_DRAGON_BREATH_CONE.durationSec;
          u.breathConeTickTimer = ALLY_DRAGON_BREATH_CONE.tickIntervalSec;
          u.specialTimer = ALLY_DRAGON_BREATH_CONE.cooldownSec;
          u.swingAnim = 0.7;

          sound.playHordeDragonBreath(el);
          this.spawnFloatText(u.x, 2.95, u.z, shout, elCss);
          // Immediate opening blast so the cone erupts and damages without delay
          this.fireAllyDragonBreathConePulse(u, facing, false);
          continue;
        }
      }

      if (u.kind === 'golem_clay' && u.specialTimer <= 0) {
        const betrayed = u.betrayedTimer > 0;
        u.specialTimer = 5.5;
        this.spawnRingVfx(u.x, u.z, 5.5, betrayed ? 0xff2e68 : PALETTE.clayGlow, 0.55);
        const nearby = this.grid.queryRadius(u.x, u.z, 5.5, this.targetScratch);
        if (betrayed) {
          // Corrupted Clay Golem unleashes a cursed shockwave that slows & damages loyal forces
          const pulseDmg = Math.max(8, Math.round(u.damage * 0.65));
          const src = { label: `${describeAttackerLabel(u)} Cursed Taunt`, unitId: u.id, kind: u.kind };
          for (const e of nearby) {
            if (e.faction === 'player' && e.betrayedTimer <= 0 && !e.dead && e.id !== u.id) {
              e.slowTimer = Math.max(e.slowTimer, 1.8);
              this.damageUnit(e, pulseDmg, '#ff5ca8', src);
            }
          }
          this.spawnFloatText(u.x, 2.3, u.z, 'CURSED TAUNT!', '#ff4d88');
        } else {
          // Clay Golem taunt pulse draws nearby enemies onto itself
          for (const e of nearby) {
            if (e.faction === 'enemy') e.targetId = u.id;
          }
          this.spawnFloatText(u.x, 2.3, u.z, 'TAUNT', '#e6b25e');
        }
      }

      if (u.kind === 'golem_stone' && u.specialTimer <= 0) {
        const betrayed = u.betrayedTimer > 0;
        const nearby = this.grid.queryRadius(u.x, u.z, 3.6, this.targetScratch);
        const foes = nearby.filter((e) =>
          betrayed
            ? e.faction === 'player' && e.betrayedTimer <= 0 && !e.dead && e.id !== u.id
            : e.faction === 'enemy' && !e.dead
        );
        if (foes.length >= 2 || (betrayed && foes.some((e) => e.kind === 'necromancer'))) {
          u.specialTimer = 5.0;
          u.swingAnim = 1.0;
          this.spawnRingVfx(u.x, u.z, 3.6, betrayed ? 0xff2e68 : PALETTE.stoneGlow, 0.5);
          this.arena.addShake(0.25);
          sound.playHit(true, true);
          const stoneSrc = betrayed
            ? { label: `${describeAttackerLabel(u)} Quake Slam`, unitId: u.id, kind: u.kind }
            : undefined;
          for (const e of foes) {
            const stunDur = betrayed && e.kind === 'necromancer' ? 0.7 : 1.4;
            e.stunTimer = Math.max(e.stunTimer, stunDur);
            this.damageUnit(e, betrayed ? 22 : 26, betrayed ? '#ff5ca8' : '#87e5f5', stoneSrc);
          }
        }
      }

      // Elite Giant, Huge Cave Ogre & Large Forest Orc War-Axe Cleave / Ground Smash AoE!
      if ((u.kind === 'giant' || u.kind === 'ogre' || u.kind === 'orc') && u.specialTimer <= 0) {
        u.specialTimer = u.kind === 'orc' ? 4.4 : u.kind === 'ogre' ? 4.8 : 5.6;
        u.swingAnim = 1.0;
        const slamTarget = u.targetId ? this.unitMap.get(u.targetId) : player;
        const sx = slamTarget && !slamTarget.dead ? slamTarget.x : u.x;
        const sz = slamTarget && !slamTarget.dead ? slamTarget.z : u.z;
        if (Math.hypot(sx - u.x, sz - u.z) <= (u.kind === 'ogre' ? 7.8 : u.kind === 'orc' ? 7.0 : 6.5)) {
          if (u.kind === 'ogre') {
            this.arena.addShake(0.38);
            this.spawnFloatText(u.x, 3.2, u.z, 'OGRE SMASH!', '#d9a441');
          } else if (u.kind === 'orc') {
            this.arena.addShake(0.34);
            this.spawnFloatText(u.x, 3.0, u.z, 'ORC CLEAVE!', '#78e08f');
          }
          this.spawnTelegraphAoE(
            sx,
            sz,
            u.kind === 'ogre' ? 4.1 : u.kind === 'orc' ? 3.8 : 3.1,
            1.05,
            Math.round(u.damage * (u.kind === 'ogre' || u.kind === 'orc' ? 1.35 : 1.15)),
            'enemy',
            u.kind === 'ogre' ? 0xd9a441 : u.kind === 'orc' ? 0x69c452 : 0xc97b36,
            undefined,
            u.kind === 'ogre' ? 'Cave Ogre Club Smash' : u.kind === 'orc' ? 'Orc War-Axe Cleave' : 'Giant Ground Slam'
          );
        }
      }

      // Goblin King Cave Boss: Giant Swinging War-Axe 3-Move Kit!
      if (u.kind === 'goblin_king' && u.specialTimer <= 0 && player && !player.dead) {
        u.swingAnim = 1.0;
        const gkMove = this.omniCycleIdx++ % 3;
        const gkLabel = describeAttackerLabel(u);
        if (gkMove === 0) {
          // Move 1: Giant Swinging Axe Cyclone (6.4m 360-degree war-axe whirlwind!)
          u.specialTimer = 4.1;
          this.arena.addShake(0.38);
          this.spawnFloatText(u.x, 3.6, u.z, 'GIANT AXE CYCLONE!', '#ffd166');
          this.spawnTelegraphAoE(
            u.x,
            u.z,
            6.4,
            1.1,
            Math.round(u.damage * 1.32),
            'enemy',
            0xd9a441,
            undefined,
            `${gkLabel}'s Giant Axe Cyclone`
          );
        } else if (gkMove === 1) {
          // Move 2: War-Axe Cleave Line (5 cascading shockwaves toward Necromancer!)
          u.specialTimer = 3.9;
          this.spawnFloatText(u.x, 3.6, u.z, 'WAR-AXE CLEAVE!', '#ff9f43');
          const dx = player.x - u.x;
          const dz = player.z - u.z;
          const len = Math.max(0.1, Math.hypot(dx, dz));
          for (let k = 1; k <= 5; k++) {
            this.spawnTelegraphAoE(
              u.x + (dx / len) * (k * 3.5),
              u.z + (dz / len) * (k * 3.5),
              2.9,
              0.72 + k * 0.16,
              Math.round(u.damage * 1.18),
              'enemy',
              0xd98632,
              undefined,
              `${gkLabel}'s War-Axe Cleave`
            );
          }
        } else {
          // Move 3: Cavern Leap-Chop (surges toward target & brings the giant axe crashing down!)
          u.specialTimer = 4.2;
          const dx = player.x - u.x;
          const dz = player.z - u.z;
          const dist = Math.hypot(dx, dz);
          const leap = Math.min(Math.max(0, dist - 2.4), 7.4);
          if (dist > 0.5) {
            u.x += (dx / dist) * leap;
            u.z += (dz / dist) * leap;
            this.clampToArena(u);
          }
          this.arena.addShake(0.42);
          this.spawnFloatText(u.x, 3.7, u.z, 'GIANT AXE LEAP-CHOP!', '#ffd166');
          this.spawnTelegraphAoE(
            u.x,
            u.z,
            5.8,
            1.05,
            Math.round(u.damage * 1.36),
            'enemy',
            0xff8c2b,
            undefined,
            `${gkLabel}'s Giant Axe Leap-Chop`
          );
        }
      }

      // Lion King Savanna Boss: Fast 4-legged prowler who stands upright on 2 legs to ROAR (turns horde!),
      // POUNCES on the player then backs off, and SUMMONS Pride Lions!
      if (u.kind === 'lion_king') {
        if ((u.lionRoarPoseTimer ?? 0) > 0) {
          u.lionRoarPoseTimer = Math.max(0, (u.lionRoarPoseTimer ?? 0) - dt);
        }
        if ((u.lionRetreatTimer ?? 0) > 0) {
          u.lionRetreatTimer = Math.max(0, (u.lionRetreatTimer ?? 0) - dt);
        }
      }
      if (u.kind === 'lion_king' && u.specialTimer <= 0 && player && !player.dead) {
        const lkMove = this.omniCycleIdx++ % 3;
        const cdScale = u.bossSpecialCdMult ?? 1;
        if (lkMove === 0) {
          // Move 1: DOMINION ROAR — stands tall on 2 legs and turns a slice of your horde against you!
          u.specialTimer = 4.6 * cdScale;
          u.lionRoarPoseTimer = 1.65;
          u.vx = 0;
          u.vz = 0;
          u.facing = Math.atan2(player.x - u.x, player.z - u.z);
          this.arena.addShake(0.5);
          sound.playBossHorn();
          this.spawnRingVfx(u.x, u.z, 10.5, 0xffc83d, 0.72);
          this.spawnRingVfx(u.x, u.z, 7.2, 0xff5238, 0.58);
          this.spawnBurstParticles(u.x, 2.2, u.z, 0xffc83d, 22, 7.2);
          this.spawnFloatText(u.x, 4.1, u.z, 'DOMINION ROAR!', '#ffc83d');

          const chosen = selectUprisingTargets(
            this.units,
            LION_KING_TUNING.roarBetrayRatio,
            0.3
          );
          let turned = 0;
          for (const cid of chosen) {
            const ally = this.unitMap.get(cid);
            if (ally && !ally.dead) {
              ally.betrayedTimer = Math.max(ally.betrayedTimer, LION_KING_TUNING.roarBetrayDurationSec);
              this.spawnRingVfx(ally.x, ally.z, 1.35, 0xff5238, 0.55);
              this.spawnFloatText(ally.x, 2.1, ally.z, 'FEAR-TURNED!', '#ff6b4a');
              turned++;
            }
          }
          if (turned > 0) {
            this.callbacks.onBanner(
              `🦁 LION KING'S ROAR TURNS ${turned} OF YOUR HORDE AGAINST YOU!`
            );
          } else {
            this.callbacks.onBanner('🦁 THE LION KING ROARS ACROSS THE DUST BOWL!');
          }
        } else if (lkMove === 1) {
          // Move 2: SAVANNA POUNCE — quadruped leap onto the player, claw slam, then immediately backs off!
          const distToPlayer = Math.hypot(player.x - u.x, player.z - u.z);
          if (distToPlayer >= LION_KING_TUNING.pounceMinRange && distToPlayer <= LION_KING_TUNING.pounceMaxRange) {
            u.specialTimer = 4.2 * cdScale;
            u.lionRetreatTimer = 0;
            u.flyDashStartX = u.x;
            u.flyDashStartZ = u.z;
            u.flyDashTargetX = player.x;
            u.flyDashTargetZ = player.z;
            u.flyDashDuration = 0.62;
            u.flyDashPeakAlt = 3.8;
            u.flyDashTimer = 0.62;
            u.flyDashHitIds = [];
            this.spawnFloatText(u.x, 3.8, u.z, 'SAVANNA POUNCE!', '#ffc83d');
            this.spawnRingVfx(player.x, player.z, 4.2, 0xffc83d, 0.62);
            continue;
          } else {
            // If already close, claw-slash and leap/back off immediately!
            u.specialTimer = 3.6 * cdScale;
            u.swingAnim = 1.0;
            const awayA = Math.atan2(u.z - player.z, u.x - player.x) + (Math.random() < 0.5 ? 0.55 : -0.55);
            u.lionRetreatTimer = 2.1;
            u.lionRetreatAngle = awayA;
            this.spawnFloatText(u.x, 3.6, u.z, 'CLAW & SPRING BACK!', '#f2c86b');
            this.spawnTelegraphAoE(
              u.x,
              u.z,
              4.6,
              0.78,
              Math.round(u.damage * 1.24),
              'enemy',
              0xffc83d,
              undefined,
              `${describeAttackerLabel(u)}'s Royal Claw Swipe`
            );
          }
        } else {
          // Move 3: SUMMON PRIDE — stands upright on 2 legs, roars & summons swift Pride Lions!
          u.specialTimer = 4.9 * cdScale;
          u.lionRoarPoseTimer = 1.1;
          this.arena.addShake(0.35);
          sound.playBossHorn();
          this.spawnRingVfx(u.x, u.z, 6.0, 0xf2c86b, 0.6);
          const activeLions = this.units.filter((x) => !x.dead && x.kind === 'lion' && x.faction === 'enemy').length;
          const canSpawn = Math.max(0, LION_KING_TUNING.maxPrideLions - activeLions);
          const toSpawn = Math.min(LION_KING_TUNING.summonPrideCount, canSpawn);
          if (toSpawn > 0) {
            this.spawnFloatText(u.x, 4.0, u.z, `SUMMON PRIDE (+${toSpawn})!`, '#ffd166');
            for (let li = 0; li < toSpawn; li++) {
              const ang = (li / toSpawn) * Math.PI * 2 + Math.random() * 0.4;
              const lx = u.x + Math.cos(ang) * 3.4;
              const lz = u.z + Math.sin(ang) * 3.4;
              const lion = this.spawnUnit('lion', 'enemy', lx, lz);
              lion.enteringArena = false;
              this.clampToArena(lion);
              this.spawnRingVfx(lion.x, lion.z, 1.5, 0xf2c86b, 0.45);
            }
            this.callbacks.onBanner('🦁 THE LION KING SUMMONS HIS SAVANNA PRIDE!');
          } else {
            this.spawnFloatText(u.x, 3.8, u.z, 'PRIDE FURY!', '#ffc83d');
          }
        }
      }

      // Rare Giant Earth Elemental: Dramatic Ground-Rise emergence + 4-Move Elemental Cataclysm Kit!
      if (u.kind === 'earth_elemental') {
        if ((u.earthRiseTimer ?? 0) > 0) {
          u.earthRiseTimer = Math.max(0, (u.earthRiseTimer ?? 0) - dt);
          u.vx = 0;
          u.vz = 0;
          if (Math.random() < dt * 18) {
            this.spawnBurstParticles(
              u.x + (Math.random() - 0.5) * 2.4,
              0.4,
              u.z + (Math.random() - 0.5) * 2.4,
              0x7a654b,
              3,
              4.6
            );
          }
          if (u.earthRiseTimer <= 0) {
            this.arena.addShake(0.6);
            this.spawnRingVfx(u.x, u.z, 6.2, 0xd9a452, 0.7);
            this.spawnFloatText(u.x, 4.4, u.z, 'EARTH AWAKENED!', '#ffd166');
          }
          continue;
        }
        if (u.specialTimer <= 0 && player && !player.dead) {
          u.swingAnim = 1.0;
          const eMove = this.omniCycleIdx++ % 4;
          const eLabel = describeAttackerLabel(u);
          if (eMove === 0) {
            // Move 1: EARTHQUAKE SHOCKWAVE — massive tremor that knocks back & stuns the player + horde!
            u.specialTimer = 4.6;
            const eqR = EARTH_ELEMENTAL_TUNING.earthquakeRadius;
            this.arena.addShake(0.75);
            sound.playBossHorn();
            this.spawnRingVfx(u.x, u.z, eqR, 0xd9a452, 0.72);
            this.spawnRingVfx(u.x, u.z, eqR * 0.55, 0xffb838, 0.52);
            this.spawnBurstParticles(u.x, 1.1, u.z, 0x8c7356, 26, 7.6);
            this.spawnFloatText(u.x, 4.4, u.z, 'EARTHQUAKE SHOCKWAVE!', '#ffd166');
            const eqHits = this.grid.queryRadius(u.x, u.z, eqR + 1.4, []);
            for (const foe of eqHits) {
              if (foe.dead || foe.faction !== 'player') continue;
              const dx = foe.x - u.x;
              const dz = foe.z - u.z;
              const d = Math.hypot(dx, dz);
              if (d <= eqR + foe.radius) {
                foe.stunTimer = Math.max(foe.stunTimer, EARTH_ELEMENTAL_TUNING.earthquakeStunSec);
                const pushDist = EARTH_ELEMENTAL_TUNING.earthquakeKnockbackDist;
                if (d > 0.05) {
                  foe.x += (dx / d) * pushDist;
                  foe.z += (dz / d) * pushDist;
                  this.clampToArena(foe);
                }
                this.damageUnit(foe, Math.round(u.damage * 1.15), '#ffd166', {
                  label: `${eLabel}'s Earthquake Shockwave`,
                  unitId: u.id,
                  kind: u.kind,
                });
                if (foe.kind === 'necromancer') {
                  this.spawnFloatText(foe.x, 2.4, foe.z, 'STUNNED!', '#ffb838');
                }
              }
            }
          } else if (eMove === 1) {
            // Move 2: GIANT BOULDER THROW — hurled colossal rock + crater impact!
            u.specialTimer = 4.1;
            this.spawnFloatText(u.x, 4.3, u.z, 'GIANT BOULDER THROW!', '#d4be98');
            const dx = player.x - u.x;
            const dz = player.z - u.z;
            const len = Math.max(0.01, Math.hypot(dx, dz));
            this.spawnProjectile(
              u.x,
              u.z,
              (dx / len) * 12.6,
              (dz / len) * 12.6,
              Math.round(u.damage * 1.18),
              'enemy',
              0x8c7b66,
              0.92,
              0,
              1.9
            );
            this.tagLastProjectile(u, `${eLabel}'s Giant Boulder`);
            this.spawnTelegraphAoE(
              player.x,
              player.z,
              EARTH_ELEMENTAL_TUNING.boulderRadius,
              1.15,
              Math.round(u.damage * 1.15),
              'enemy',
              0xa69276,
              'rockslide',
              `${eLabel}'s Crushing Boulder`
            );
          } else if (eMove === 2) {
            // Move 3: SKY LIGHTNING STRIKES — jagged elemental thunderbolts!
            u.specialTimer = 4.4;
            this.spawnFloatText(u.x, 4.3, u.z, 'EARTH-STORM LIGHTNING!', '#8af0ff');
            for (let li = 0; li < EARTH_ELEMENTAL_TUNING.lightningBoltCount; li++) {
              const tx = player.x + (li === 0 ? 0 : (Math.random() - 0.5) * 9.0);
              const tz = player.z + (li === 0 ? 0 : (Math.random() - 0.5) * 9.0);
              this.spawnTelegraphAoE(
                tx,
                tz,
                3.0,
                1.1 + li * 0.22,
                Math.round(u.damage * 1.1),
                'enemy',
                0x8af0ff,
                'lightning',
                `${eLabel}'s Sky Lightning`
              );
            }
          } else {
            // Move 4: VOLCANIC METEOR RAIN — raining scorching fireballs across the battlefield!
            u.specialTimer = 4.8;
            this.spawnFloatText(u.x, 4.3, u.z, 'VOLCANIC METEOR RAIN!', '#ff7b29');
            for (let fi = 0; fi < EARTH_ELEMENTAL_TUNING.fireballRainCount; fi++) {
              const ang = (fi / EARTH_ELEMENTAL_TUNING.fireballRainCount) * Math.PI * 2 + Math.random() * 0.5;
              const rad = fi === 0 ? 0.5 : 4.2 + Math.random() * 5.2;
              this.spawnTelegraphAoE(
                player.x + Math.cos(ang) * rad,
                player.z + Math.sin(ang) * rad,
                2.9,
                1.15 + fi * 0.18,
                Math.round(u.damage * 1.12),
                'enemy',
                0xff6b24,
                'fireball',
                `${eLabel}'s Meteor Fireball`
              );
            }
          }
        }
      }

      // Optional Arcane Portal Arch-Demon Boss: Summons Imps & Hellish Beasts + Hellfire Cataclysm + Blink-Rend!
      if (u.kind === 'abyssal_demon' && u.specialTimer <= 0 && player && !player.dead) {
        u.swingAnim = 1.0;
        const dMove = this.omniCycleIdx++ % 3;
        const dLabel = describeAttackerLabel(u);
        const cdScale = u.bossSpecialCdMult ?? 1;
        if (dMove === 0) {
          // Move 1: SUMMON HELLSPAWN — calls Imps, Hellhounds & Flying Demons from the rift!
          u.specialTimer = 5.4 * cdScale;
          const activeHell = this.units.filter(
            (x) => !x.dead && x.faction === 'enemy' && (x.kind === 'imp' || x.kind === 'hell_hound' || x.kind === 'flying_demon')
          ).length;
          const roomLeft = Math.max(0, ARCANE_DEMON_PORTAL_TUNING.maxSummonedMinions - activeHell);
          this.arena.addShake(0.45);
          sound.playBossHorn();
          this.spawnRingVfx(u.x, u.z, 6.4, 0xff2846, 0.65);
          if (roomLeft > 0) {
            const spawnPack: UnitKind[] = [];
            for (let k = 0; k < ARCANE_DEMON_PORTAL_TUNING.summonWaveImps; k++) spawnPack.push('imp');
            for (let k = 0; k < ARCANE_DEMON_PORTAL_TUNING.summonWaveHellHounds; k++) spawnPack.push('hell_hound');
            for (let k = 0; k < ARCANE_DEMON_PORTAL_TUNING.summonWaveFlyingDemons; k++) spawnPack.push('flying_demon');
            const toSpawn = spawnPack.slice(0, roomLeft);
            for (let si = 0; si < toSpawn.length; si++) {
              const a = (si / Math.max(1, toSpawn.length)) * Math.PI * 2 + Math.random() * 0.4;
              const sx = u.x + Math.cos(a) * (3.2 + (si % 2) * 1.4);
              const sz = u.z + Math.sin(a) * (3.2 + (si % 2) * 1.4);
              const m = this.spawnUnit(toSpawn[si], 'enemy', sx, sz);
              m.enteringArena = false;
              this.clampToArena(m);
              this.spawnRingVfx(m.x, m.z, 1.4, 0xff3b24, 0.45);
            }
            this.spawnFloatText(u.x, 4.4, u.z, `SUMMON HELLSPAWN (+${toSpawn.length})!`, '#ff4757');
            this.callbacks.onBanner('🔥 THE ARCH-DEMON RIPS OPEN THE RIFT — IMPS & HELLHOUNDS SWARM!');
          } else {
            this.spawnFloatText(u.x, 4.4, u.z, 'ABYSSAL FURY!', '#ff4757');
          }
        } else if (dMove === 1) {
          // Move 2: ABYSSAL CATACLYSM — concentric crimson hellfire blasts!
          u.specialTimer = 4.4 * cdScale;
          this.arena.addShake(0.48);
          this.spawnFloatText(u.x, 4.4, u.z, 'ABYSSAL CATACLYSM!', '#ff4757');
          for (let ci = 0; ci < 4; ci++) {
            const ang = (ci / 4) * Math.PI * 2 + this.battleElapsed * 0.6;
            const tx = ci === 0 ? player.x : player.x + Math.cos(ang) * 4.8;
            const tz = ci === 0 ? player.z : player.z + Math.sin(ang) * 4.8;
            this.spawnTelegraphAoE(
              tx,
              tz,
              3.6,
              1.05 + ci * 0.16,
              Math.round(u.damage * 1.24),
              'enemy',
              0xff2846,
              'fireball',
              `${dLabel}'s Abyssal Cataclysm`
            );
          }
        } else {
          // Move 3: HELLBLADE BLINK-REND — teleports in crimson fire near player & unleashes huge cleave!
          u.specialTimer = 4.5 * cdScale;
          this.spawnRingVfx(u.x, u.z, 3.0, 0xff2846, 0.45);
          const blinkA = Math.atan2(u.z - player.z, u.x - player.x) + (Math.random() < 0.5 ? 0.5 : -0.5);
          u.x = player.x + Math.cos(blinkA) * 3.1;
          u.z = player.z + Math.sin(blinkA) * 3.1;
          this.clampToArena(u);
          this.arena.addShake(0.5);
          this.spawnRingVfx(u.x, u.z, 3.2, 0xff4757, 0.5);
          this.spawnFloatText(u.x, 4.4, u.z, 'HELLBLADE BLINK-REND!', '#ff4757');
          this.spawnTelegraphAoE(
            u.x,
            u.z,
            5.6,
            0.95,
            Math.round(u.damage * 1.32),
            'enemy',
            0xff2846,
            undefined,
            `${dLabel}'s Hellblade Rend`
          );
        }
      }

      // Two-Headed Cyclops Ogre Boss (Goblin Camp Special Event): Twin-Head Seismic Smash & Dual Boulder Hurl!
      if (u.kind === 'two_headed_ogre' && u.specialTimer <= 0 && player && !player.dead) {
        u.swingAnim = 1.0;
        const ogMove = this.omniCycleIdx++ % 2;
        const ogLabel = describeAttackerLabel(u);
        if (ogMove === 0) {
          u.specialTimer = 4.2 * (u.bossSpecialCdMult ?? 1);
          this.arena.addShake(0.45);
          this.spawnFloatText(u.x, 4.0, u.z, 'TWIN-HEAD CRUSH!', '#ff9457');
          this.spawnTelegraphAoE(
            u.x,
            u.z,
            6.2,
            1.15,
            Math.round(u.damage * 1.32),
            'enemy',
            0xff7c38,
            undefined,
            `${ogLabel}'s Twin-Head Crush`
          );
        } else {
          u.specialTimer = 4.5 * (u.bossSpecialCdMult ?? 1);
          this.spawnFloatText(u.x, 4.0, u.z, 'CYCLOPS TWIN BOULDERS!', '#ffb36b');
          // Left head aims at player, right head aims at nearby horde clump or flanking offset!
          const flankTarget = this.units.find(
            (t) => !t.dead && t.faction === 'player' && t.id !== player.id && Math.hypot(t.x - u.x, t.z - u.z) <= 18
          );
          const targets = [
            { x: player.x, z: player.z },
            flankTarget
              ? { x: flankTarget.x, z: flankTarget.z }
              : { x: player.x + (Math.random() - 0.5) * 5.5, z: player.z + (Math.random() - 0.5) * 5.5 },
          ];
          for (let bi = 0; bi < targets.length; bi++) {
            this.spawnTelegraphAoE(
              targets[bi].x,
              targets[bi].z,
              3.5,
              1.1 + bi * 0.25,
              Math.round(u.damage * 1.15),
              'enemy',
              0xc97b42,
              undefined,
              `${ogLabel}'s Cyclops Boulder`
            );
          }
        }
      }

      // Colossal Hill Giant King (Mountain Special Event Boss & Recruited Allied Giant King):
      // Sweeps enormous war-club in a WIDE CONE SHAPE dealing massive area damage & knockback!
      if (
        (u.kind === 'hill_giant_king' || u.kind === 'ally_hill_giant_king') &&
        u.specialTimer <= 0 &&
        !u.dead
      ) {
        const isAllyGiant = u.faction === 'player' || u.kind === 'ally_hill_giant_king';
        const coneRange = isAllyGiant ? HILL_GIANT_CLUB_CONE.allyRange : HILL_GIANT_CLUB_CONE.range;
        const primaryTarget =
          (u.targetId ? this.unitMap.get(u.targetId) : null) ??
          (!isAllyGiant && player && !player.dead ? player : null);
        const nearbyInConeRange = this.grid
          .queryRadius(u.x, u.z, coneRange + 1.5, [])
          .filter((t) => !t.dead && (isAllyGiant ? t.faction !== 'player' : t.faction === 'player'));
        if (nearbyInConeRange.length > 0) {
          const aimTarget =
            primaryTarget && !primaryTarget.dead && Math.hypot(primaryTarget.x - u.x, primaryTarget.z - u.z) <= coneRange + 2.5
              ? primaryTarget
              : nearbyInConeRange[0];
          const sweepFacing = Math.atan2(aimTarget.x - u.x, aimTarget.z - u.z);
          u.facing = sweepFacing;
          u.swingAnim = 1.0;
          u.specialTimer = isAllyGiant
            ? HILL_GIANT_CLUB_CONE.allyCooldownSec
            : HILL_GIANT_CLUB_CONE.cooldownSec * (u.bossSpecialCdMult ?? 1);
          this.arena.addShake(isAllyGiant ? 0.34 : 0.56);
          this.vfx.spawnClubSweepConeVfx(
            u.x,
            u.z,
            sweepFacing,
            coneRange,
            HILL_GIANT_CLUB_CONE.halfAngleRad,
            isAllyGiant ? PALETTE.necroGlow : 0xe2cba0,
            isAllyGiant ? 0x456b58 : 0x8b7d6b
          );
          this.spawnFloatText(
            u.x,
            4.3,
            u.z,
            isAllyGiant ? 'UNDEAD GREATCLUB CONE!' : 'GREATCLUB CONE SWEEP!',
            isAllyGiant ? '#78e08f' : '#ffe4a3'
          );
          const sweepDmg = Math.round(u.damage * HILL_GIANT_CLUB_CONE.damageMult);
          const label = isAllyGiant
            ? `${u.allyZombieKingName ?? 'Undead Hill Giant King'} Cone Sweep`
            : `${describeAttackerLabel(u)}'s Greatclub Cone Sweep`;
          for (const tgt of nearbyInConeRange) {
            if (
              isTargetInClubCone(
                u.x,
                u.z,
                sweepFacing,
                tgt.x,
                tgt.z,
                tgt.radius,
                coneRange,
                HILL_GIANT_CLUB_CONE.halfAngleRad
              )
            ) {
              this.damageUnit(tgt, sweepDmg, isAllyGiant ? '#78e08f' : '#ffe4a3', {
                label,
                unitId: u.id,
                kind: u.kind,
              });
              // Heavy outward cone knockback!
              const kdx = tgt.x - u.x;
              const kdz = tgt.z - u.z;
              const kdist = Math.max(0.1, Math.hypot(kdx, kdz));
              const kb = tgt.isBoss ? HILL_GIANT_CLUB_CONE.knockback * 0.35 : HILL_GIANT_CLUB_CONE.knockback;
              tgt.x += (kdx / kdist) * kb;
              tgt.z += (kdz / kdist) * kb;
              this.clampToArena(tgt);
            }
          }
        }
      }

      // Bear Running Charge Attack (Dire Bear, Polar Bear, Bear King & Zombified Bear King!)
      if (
        isBearKind(u.kind) &&
        !u.enteringArena &&
        (u.chargeCooldown ?? 0) <= 0 &&
        (u.chargeTimer ?? 0) <= 0 &&
        (u.bearChargeWindup ?? 0) <= 0
      ) {
        const chargeTarget = u.targetId ? this.unitMap.get(u.targetId) ?? null : u.faction === 'player' ? null : player;
        if (chargeTarget && !chargeTarget.dead) {
          const dx = chargeTarget.x - u.x;
          const dz = chargeTarget.z - u.z;
          const dist = Math.hypot(dx, dz);
          if (dist >= BEAR_CHARGE_TUNING.minRange && dist <= BEAR_CHARGE_TUNING.maxRange) {
            u.chargeDirX = dx / dist;
            u.chargeDirZ = dz / dist;
            u.bearChargeWindup = BEAR_CHARGE_TUNING.windupSec;
            u.chargeCooldown = BEAR_CHARGE_TUNING.cooldownSec + Math.random() * 1.6;
            u.facing = Math.atan2(dx, dz);
            this.spawnFloatText(
              u.x,
              2.8,
              u.z,
              u.kind === 'polar_bear' ? 'GLACIAL CHARGE!' : 'BEAR CHARGE!',
              u.kind === 'ally_bear_king' ? '#70ffaa' : '#ffaa44'
            );
            this.spawnRingVfx(u.x, u.z, 2.4, u.kind === 'polar_bear' ? 0x7ce8ff : 0xff9436, BEAR_CHARGE_TUNING.windupSec);
            continue;
          }
        }
      }

      // Forest Dire Bear Mini-Boss Feral Mauling Slam!
      if (u.kind === 'bear' && u.specialTimer <= 0) {
        u.specialTimer = 5.2;
        u.swingAnim = 1.0;
        const maulTarget = u.targetId ? this.unitMap.get(u.targetId) : player;
        const mx = maulTarget && !maulTarget.dead ? maulTarget.x : u.x;
        const mz = maulTarget && !maulTarget.dead ? maulTarget.z : u.z;
        if (Math.hypot(mx - u.x, mz - u.z) <= 5.8) {
          sound.playBearRoar();
          this.spawnFloatText(u.x, 2.8, u.z, 'FERAL MAUL!', '#ffaa44');
          this.spawnTelegraphAoE(
            mx,
            mz,
            3.3,
            1.05,
            Math.round(u.damage * 1.15),
            isLoneBear ? 'wild' : 'enemy',
            0xd98632
          );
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
        const moveIdx = this.omniCycleIdx++;
        const bossLabel = describeAttackerLabel(u);
        const kTune = BOSS_ATTACK_TUNING.king;
        const oTune = BOSS_ATTACK_TUNING.omniking;
        const cTune = BOSS_ATTACK_TUNING.champion;

        if (u.kind === 'king_fire') {
          const move = moveIdx % 5;
          if (move === 0) {
            // Move 1: Sovereign Cataclysm (11.5m blazing inferno + 6 outer solar flares!)
            u.specialTimer = 4.3;
            this.arena.addShake(0.42);
            this.spawnFloatText(u.x, 3.6, u.z, 'SOVEREIGN CATACLYSM!', '#ff7b29');
            this.spawnTelegraphAoE(
              targetPos.x,
              targetPos.z,
              kTune.fireCataclysmRadius,
              1.65,
              Math.round(u.damage * kTune.cataclysmDamageMult),
              'enemy',
              0xff5518,
              'fireball',
              `${bossLabel}'s Sovereign Cataclysm`
            );
            for (let k = 0; k < 6; k++) {
              const a = (k / 6) * Math.PI * 2 + this.battleElapsed * 0.4;
              this.spawnTelegraphAoE(
                targetPos.x + Math.cos(a) * (kTune.fireCataclysmRadius * 0.78),
                targetPos.z + Math.sin(a) * (kTune.fireCataclysmRadius * 0.78),
                kTune.outerFlareRadius,
                1.78 + (k % 2) * 0.14,
                Math.round(u.damage * 1.1),
                'enemy',
                0xff7b29,
                undefined,
                `${bossLabel}'s Solar Flare`
              );
            }
          } else if (move === 1) {
            // Move 2: Quad Crown of Hellfire around player
            u.specialTimer = 3.8;
            this.spawnFloatText(u.x, 3.4, u.z, 'CROWN OF HELLFIRE!', '#ff8c42');
            for (let k = 0; k < 4; k++) {
              const a = (k / 4) * Math.PI * 2 + this.battleElapsed;
              this.spawnTelegraphAoE(
                targetPos.x + Math.cos(a) * 4.4,
                targetPos.z + Math.sin(a) * 4.4,
                kTune.fireCrownRadius,
                1.15,
                Math.round(u.damage * 1.2),
                'enemy',
                0xff6b24,
                undefined,
                `${bossLabel}'s Crown of Hellfire`
              );
            }
          } else if (move === 2) {
            // Move 3: Royal Fire Ring (8 massive pillars encircling the King)
            u.specialTimer = 4.0;
            this.spawnFloatText(u.x, 3.4, u.z, 'ROYAL FIRE RING!', '#ff9436');
            for (let k = 0; k < 8; k++) {
              const a = (k / 8) * Math.PI * 2 + this.battleElapsed * 0.5;
              this.spawnTelegraphAoE(
                u.x + Math.cos(a) * 7.6,
                u.z + Math.sin(a) * 7.6,
                kTune.fireRingPillarRadius,
                1.18,
                Math.round(u.damage * 1.18),
                'enemy',
                0xff9436,
                undefined,
                `${bossLabel}'s Royal Fire Ring`
              );
            }
          } else if (move === 3) {
            // Move 4: Magma Cross-Barrage (X-shaped scorching volcanic cross sweeping outward!)
            u.specialTimer = 3.8;
            this.spawnFloatText(u.x, 3.5, u.z, 'MAGMA CROSS-BARRAGE!', '#ff5a18');
            const dirs = [
              [1, 1],
              [-1, 1],
              [1, -1],
              [-1, -1],
            ];
            for (const [dx, dz] of dirs) {
              for (let step = 1; step <= 2; step++) {
                this.spawnTelegraphAoE(
                  targetPos.x + dx * step * 3.6,
                  targetPos.z + dz * step * 3.6,
                  3.1,
                  0.88 + step * 0.22,
                  Math.round(u.damage * 1.15),
                  'enemy',
                  0xff4d14,
                  'fireball',
                  `${bossLabel}'s Magma Cross`
                );
              }
            }
          } else {
            // Move 5: Cinder Meteor Spiral (8 spiraling meteor impacts tightening around the player!)
            u.specialTimer = 3.9;
            this.spawnFloatText(u.x, 3.5, u.z, 'CINDER METEOR SPIRAL!', '#ffb830');
            for (let k = 0; k < 8; k++) {
              const a = k * 0.85 + this.battleElapsed;
              const r = 8.4 - k * 0.85;
              this.spawnTelegraphAoE(
                targetPos.x + Math.cos(a) * r,
                targetPos.z + Math.sin(a) * r,
                2.8,
                0.78 + k * 0.14,
                Math.round(u.damage * 1.12),
                'enemy',
                0xff7b29,
                'fireball',
                `${bossLabel}'s Cinder Spiral`
              );
            }
          }
        } else if (u.kind === 'king_ice') {
          const move = moveIdx % 5;
          if (move === 0) {
            // Move 1: Absolute Winter (11.8m permafrost storm + 6 outer glacier spires!)
            u.specialTimer = 4.5;
            this.arena.addShake(0.42);
            this.spawnFloatText(u.x, 3.6, u.z, 'ABSOLUTE WINTER!', '#7beeff');
            this.spawnTelegraphAoE(
              targetPos.x,
              targetPos.z,
              kTune.iceWinterRadius,
              1.7,
              Math.round(u.damage * kTune.cataclysmDamageMult),
              'enemy',
              0x6ec9f0,
              undefined,
              `${bossLabel}'s Absolute Winter`
            );
            for (let k = 0; k < 6; k++) {
              const a = (k / 6) * Math.PI * 2 + this.battleElapsed * 0.3;
              this.spawnTelegraphAoE(
                targetPos.x + Math.cos(a) * (kTune.iceWinterRadius * 0.78),
                targetPos.z + Math.sin(a) * (kTune.iceWinterRadius * 0.78),
                kTune.outerFlareRadius,
                1.82 + (k % 2) * 0.14,
                Math.round(u.damage * 1.08),
                'enemy',
                0x8ce8ff,
                undefined,
                `${bossLabel}'s Glacier Spire`
              );
            }
          } else if (move === 1) {
            // Move 2: Glacial Lance Line (5 massive cascading ice blasts toward Necromancer)
            u.specialTimer = 3.9;
            this.spawnFloatText(u.x, 3.4, u.z, 'GLACIAL LANCE!', '#9cf0ff');
            const dx = targetPos.x - u.x;
            const dz = targetPos.z - u.z;
            const len = Math.max(0.1, Math.hypot(dx, dz));
            for (let k = 1; k <= 5; k++) {
              this.spawnTelegraphAoE(
                u.x + (dx / len) * (k * 4.4),
                u.z + (dz / len) * (k * 4.4),
                kTune.iceLanceRadius,
                0.75 + k * 0.2,
                Math.round(u.damage * 1.18),
                'enemy',
                0x6ec9f0,
                undefined,
                `${bossLabel}'s Glacial Lance`
              );
            }
          } else if (move === 2) {
            // Move 3: Frozen Bastion Nova (9.2m shattering frost ring around King)
            u.specialTimer = 4.1;
            this.spawnFloatText(u.x, 3.4, u.z, 'FROZEN BASTION!', '#7beeff');
            this.spawnTelegraphAoE(
              u.x,
              u.z,
              kTune.iceBastionRadius,
              1.25,
              Math.round(u.damage * 1.25),
              'enemy',
              0x6ec9f0,
              undefined,
              `${bossLabel}'s Frozen Bastion`
            );
          } else if (move === 3) {
            // Move 4: Permafrost Prison Ring (8 frost pillars enclosing the player + central shatter!)
            u.specialTimer = 4.1;
            this.spawnFloatText(u.x, 3.5, u.z, 'PERMAFROST PRISON!', '#a4f4ff');
            for (let k = 0; k < 8; k++) {
              const a = (k / 8) * Math.PI * 2;
              const px = targetPos.x + Math.cos(a) * 5.6;
              const pz = targetPos.z + Math.sin(a) * 5.6;
              this.spawnTelegraphAoE(
                px,
                pz,
                2.7,
                1.05,
                Math.round(u.damage * 1.1),
                'enemy',
                0x8ce8ff,
                undefined,
                `${bossLabel}'s Permafrost Prison`
              );
            }
            this.spawnTelegraphAoE(
              targetPos.x,
              targetPos.z,
              3.9,
              1.55,
              Math.round(u.damage * 1.25),
              'enemy',
              0x6ec9f0,
              undefined,
              `${bossLabel}'s Prison Shatter`
            );
          } else {
            // Move 5: Blizzard Shatter Fan (6 sweeping cold-front blasts fanning out from King!)
            u.specialTimer = 3.8;
            this.spawnFloatText(u.x, 3.5, u.z, 'BLIZZARD SHATTER FAN!', '#7ce8ff');
            const baseA = Math.atan2(targetPos.z - u.z, targetPos.x - u.x);
            for (let k = -2; k <= 2; k++) {
              const a = baseA + k * 0.27;
              this.spawnTelegraphAoE(
                u.x + Math.cos(a) * 8.2,
                u.z + Math.sin(a) * 8.2,
                3.4,
                0.92 + Math.abs(k) * 0.14,
                Math.round(u.damage * 1.16),
                'enemy',
                0x6ec9f0,
                undefined,
                `${bossLabel}'s Blizzard Fan`
              );
            }
          }
        } else if (u.kind === 'king_lightning') {
          const move = moveIdx % 5;
          if (move === 0) {
            // Move 1: Royal Maelstrom (11.6m storm cataclysm + 6 outer thunderbolts!)
            u.specialTimer = 4.2;
            this.arena.addShake(0.42);
            this.spawnFloatText(u.x, 3.6, u.z, 'ROYAL MAELSTROM!', '#cfa6ff');
            this.spawnTelegraphAoE(
              targetPos.x,
              targetPos.z,
              kTune.lightningMaelstromRadius,
              1.65,
              Math.round(u.damage * kTune.cataclysmDamageMult),
              'enemy',
              0xc094ff,
              'lightning',
              `${bossLabel}'s Royal Maelstrom`
            );
            for (let k = 0; k < 6; k++) {
              const a = (k / 6) * Math.PI * 2 + this.battleElapsed * 0.5;
              this.spawnTelegraphAoE(
                targetPos.x + Math.cos(a) * (kTune.lightningMaelstromRadius * 0.78),
                targetPos.z + Math.sin(a) * (kTune.lightningMaelstromRadius * 0.78),
                kTune.lightningRingRadius,
                1.78 + (k % 2) * 0.14,
                Math.round(u.damage * 1.08),
                'enemy',
                0x8af0ff,
                undefined,
                `${bossLabel}'s Storm Surge`
              );
            }
          } else if (move === 1) {
            // Move 2: 7-Strike Skyrend Volley
            u.specialTimer = 3.6;
            this.spawnFloatText(u.x, 3.4, u.z, 'SKYREND VOLLEY!', '#8af0ff');
            for (let k = 0; k < 7; k++) {
              this.spawnTelegraphAoE(
                targetPos.x + (Math.random() - 0.5) * 13,
                targetPos.z + (Math.random() - 0.5) * 13,
                kTune.lightningVolleyRadius,
                0.98 + k * 0.06,
                Math.round(u.damage * 1.15),
                'enemy',
                0xc094ff,
                undefined,
                `${bossLabel}'s Skyrend Volley`
              );
            }
          } else if (move === 2) {
            // Move 3: 8-Pillar Storm Ring encircling the King
            u.specialTimer = 3.9;
            this.spawnFloatText(u.x, 3.4, u.z, 'STORM RING!', '#b78cff');
            for (let k = 0; k < 8; k++) {
              const a = (k / 8) * Math.PI * 2;
              this.spawnTelegraphAoE(
                u.x + Math.cos(a) * 8.0,
                u.z + Math.sin(a) * 8.0,
                kTune.lightningRingRadius,
                1.1,
                Math.round(u.damage * 1.18),
                'enemy',
                0x8af0ff,
                undefined,
                `${bossLabel}'s Storm Ring`
              );
            }
          } else if (move === 3) {
            // Move 4: Cross-Thunder Lattice (intersecting horizontal + vertical bolt lines!)
            u.specialTimer = 3.7;
            this.spawnFloatText(u.x, 3.5, u.z, 'CROSS-THUNDER LATTICE!', '#9cf0ff');
            for (let k = -2; k <= 2; k++) {
              this.spawnTelegraphAoE(
                targetPos.x + k * 3.4,
                targetPos.z,
                2.5,
                0.85 + Math.abs(k) * 0.1,
                Math.round(u.damage * 1.12),
                'enemy',
                0xc094ff,
                'lightning',
                `${bossLabel}'s Thunder Lattice`
              );
              if (k !== 0) {
                this.spawnTelegraphAoE(
                  targetPos.x,
                  targetPos.z + k * 3.4,
                  2.5,
                  0.92 + Math.abs(k) * 0.1,
                  Math.round(u.damage * 1.12),
                  'enemy',
                  0x8af0ff,
                  'lightning',
                  `${bossLabel}'s Thunder Lattice`
                );
              }
            }
          } else {
            // Move 5: Tempest Blink-Strike (lightning warp near player + immediate 7.6m Thunderclad Nova!)
            u.specialTimer = 3.9;
            const prevX = u.x;
            const prevZ = u.z;
            const blinkA = Math.atan2(u.z - targetPos.z, u.x - targetPos.x) + (Math.random() > 0.5 ? 1.1 : -1.1);
            u.x = targetPos.x + Math.cos(blinkA) * 5.2;
            u.z = targetPos.z + Math.sin(blinkA) * 5.2;
            this.clampToArena(u);
            this.spawnLightningArc(prevX, prevZ, u.x, u.z, 0x8af0ff, true);
            this.vfx.spawnSkyLightningBolt(u.x, u.z, 0xc094ff);
            this.spawnFloatText(u.x, 3.5, u.z, 'TEMPEST BLINK-STRIKE!', '#8af0ff');
            this.spawnTelegraphAoE(
              u.x,
              u.z,
              7.6,
              1.1,
              Math.round(u.damage * 1.24),
              'enemy',
              0xc094ff,
              'lightning',
              `${bossLabel}'s Tempest Blink-Strike`
            );
          }
        } else if (u.kind === 'omniking') {
          // THE OMNIKING: Multi-stage 6-move Sovereign kit scaling in speed & unleashing Fire, Ice, Lightning & Arcane!
          const stageSpec = resolveOmnikingStage(u.hp / Math.max(1, u.maxHp));
          const cdMult = stageSpec.specialCooldownMult;
          const phase = moveIdx % stageSpec.unlockedMoveCount;
          if (phase === 0) {
            u.specialTimer = 4.1 * cdMult;
            this.arena.addShake(0.62);
            this.spawnFloatText(u.x, 4.6, u.z, 'OMNICROWN CATACLYSM!', '#ffe07a');
            this.spawnTelegraphAoE(
              targetPos.x,
              targetPos.z,
              oTune.cataclysmRadius,
              1.8,
              Math.round(u.damage * oTune.cataclysmDamageMult),
              'enemy',
              0xffb830,
              undefined,
              `${bossLabel}'s Omnicrown Cataclysm`
            );
            const quadColors = [0xff5518, 0x6ec9f0, 0xc094ff, 0xdf58ff];
            for (let k = 0; k < oTune.outerEruptionCount; k++) {
              const a = (k / oTune.outerEruptionCount) * Math.PI * 2 + this.battleElapsed * 0.4;
              this.spawnTelegraphAoE(
                targetPos.x + Math.cos(a) * (oTune.cataclysmRadius * 0.8),
                targetPos.z + Math.sin(a) * (oTune.cataclysmRadius * 0.8),
                oTune.outerEruptionRadius,
                1.92 + (k % 2) * 0.14,
                Math.round(u.damage * 1.2),
                'enemy',
                quadColors[k % quadColors.length],
                undefined,
                `${bossLabel}'s Elemental Eruption`
              );
            }
          } else if (phase === 1) {
            u.specialTimer = 3.4 * cdMult;
            this.spawnFloatText(u.x, 4.4, u.z, 'INFERNAL SOVEREIGNTY!', '#ff7b29');
            for (let k = 0; k < oTune.flameCrownCount; k++) {
              const a = (k / oTune.flameCrownCount) * Math.PI * 2 + this.battleElapsed;
              this.spawnTelegraphAoE(
                targetPos.x + Math.cos(a) * 5.2,
                targetPos.z + Math.sin(a) * 5.2,
                oTune.flameCrownRadius,
                1.15,
                Math.round(u.damage * 1.25),
                'enemy',
                0xff6b24,
                'fireball',
                `${bossLabel}'s Infernal Crown`
              );
            }
          } else if (phase === 2) {
            u.specialTimer = 3.5 * cdMult;
            this.spawnFloatText(u.x, 4.4, u.z, 'GLACIAL ANNIHILATION!', '#7beeff');
            const dx = targetPos.x - u.x;
            const dz = targetPos.z - u.z;
            const len = Math.max(0.1, Math.hypot(dx, dz));
            for (let k = 1; k <= oTune.glacialLanceCount; k++) {
              this.spawnTelegraphAoE(
                u.x + (dx / len) * (k * 4.4),
                u.z + (dz / len) * (k * 4.4),
                oTune.glacialLanceRadius,
                0.72 + k * 0.18,
                Math.round(u.damage * 1.25),
                'enemy',
                0x6ec9f0,
                undefined,
                `${bossLabel}'s Glacial Annihilation`
              );
            }
            this.spawnTelegraphAoE(
              u.x,
              u.z,
              8.8,
              1.25,
              Math.round(u.damage * 1.25),
              'enemy',
              0x8ce8ff,
              undefined,
              `${bossLabel}'s Frost Nova`
            );
          } else if (phase === 3) {
            u.specialTimer = 3.3 * cdMult;
            this.spawnFloatText(u.x, 4.4, u.z, 'OMNISTORM JUDGMENT!', '#cfa6ff');
            for (let k = 0; k < oTune.stormVolleyCount; k++) {
              this.spawnTelegraphAoE(
                targetPos.x + (Math.random() - 0.5) * 14,
                targetPos.z + (Math.random() - 0.5) * 14,
                oTune.stormVolleyRadius,
                0.95 + k * 0.06,
                Math.round(u.damage * 1.25),
                'enemy',
                0xc094ff,
                'lightning',
                `${bossLabel}'s Omnistorm Judgment`
              );
            }
          } else if (phase === 4) {
            // Move 5 (Unlocked Stage II+): ARCANE OBLITERATION (star of 7 arcane void rifts + central collapse!)
            u.specialTimer = 3.3 * cdMult;
            this.spawnFloatText(u.x, 4.5, u.z, 'ARCANE OBLITERATION!', '#e47dff');
            this.spawnRingVfx(u.x, u.z, 9.2, 0xdf58ff, 0.72);
            this.spawnTelegraphAoE(
              targetPos.x,
              targetPos.z,
              5.8,
              1.35,
              Math.round(u.damage * 1.35),
              'enemy',
              0xdf58ff,
              undefined,
              `${bossLabel}'s Arcane Obliteration`
            );
            for (let k = 0; k < 6; k++) {
              const a = (k / 6) * Math.PI * 2 + this.battleElapsed * 0.6;
              this.spawnTelegraphAoE(
                targetPos.x + Math.cos(a) * 6.8,
                targetPos.z + Math.sin(a) * 6.8,
                3.4,
                1.0 + k * 0.1,
                Math.round(u.damage * 1.18),
                'enemy',
                0xc77dff,
                undefined,
                `${bossLabel}'s Arcane Rift`
              );
            }
          } else {
            // Move 6 (Unlocked Stage III+): FOUR-ELEMENT CONFLUX (Fire + Ice + Lightning + Arcane quadrants everywhere!)
            u.specialTimer = 3.5 * cdMult;
            this.arena.addShake(0.55);
            this.spawnFloatText(u.x, 4.6, u.z, 'FOUR-ELEMENT CONFLUX!', '#ffe07a');
            const quadElems: OmnikingElement[] = ['fire', 'ice', 'lightning', 'arcane'];
            for (let q = 0; q < 4; q++) {
              const el = quadElems[q];
              const vis = OMNIKING_ELEMENT_VISUALS[el];
              const baseAngle = (q / 4) * Math.PI * 2 + this.battleElapsed * 0.35;
              for (let step = 1; step <= 2; step++) {
                const px = targetPos.x + Math.cos(baseAngle) * (step * 4.6);
                const pz = targetPos.z + Math.sin(baseAngle) * (step * 4.6);
                this.spawnTelegraphAoE(
                  px,
                  pz,
                  3.8,
                  0.95 + step * 0.24,
                  Math.round(u.damage * 1.22),
                  'enemy',
                  vis.hex,
                  el === 'fire' ? 'fireball' : el === 'lightning' ? 'lightning' : undefined,
                  `${bossLabel}'s ${vis.label}`
                );
              }
            }
          }
        } else if (u.kind === 'champion') {
          // Town Champion 4-Move Kit: Crushing Slam, Whirlwind War-Ring, Shieldbreaker Fissure Line & Warlord Leap-Slam!
          const move = moveIdx % 4;
          if (move === 0) {
            u.specialTimer = 4.2;
            this.spawnTelegraphAoE(
              targetPos.x,
              targetPos.z,
              cTune.slamRadius,
              1.15,
              Math.round(u.damage * cTune.damageMult),
              'enemy',
              0xd93b32,
              undefined,
              `${bossLabel}'s Crushing Slam`
            );
          } else if (move === 1) {
            u.specialTimer = 4.3;
            this.spawnFloatText(u.x, 2.9, u.z, 'WHIRLWIND SLAM!', '#f2c14e');
            this.spawnTelegraphAoE(
              u.x,
              u.z,
              cTune.whirlwindRadius,
              1.2,
              Math.round(u.damage * 1.15),
              'enemy',
              0xe06d32,
              undefined,
              `${bossLabel}'s Whirlwind Slam`
            );
          } else if (move === 2) {
            // Move 3: Shieldbreaker Fissure Line (4 cascading ground-shatter slams toward Necromancer)
            u.specialTimer = 4.0;
            this.spawnFloatText(u.x, 3.0, u.z, 'SHIELDBREAKER FISSURE!', '#ff8a47');
            const dx = targetPos.x - u.x;
            const dz = targetPos.z - u.z;
            const len = Math.max(0.1, Math.hypot(dx, dz));
            for (let k = 1; k <= 4; k++) {
              this.spawnTelegraphAoE(
                u.x + (dx / len) * (k * 3.4),
                u.z + (dz / len) * (k * 3.4),
                2.8,
                0.72 + k * 0.18,
                Math.round(u.damage * 1.12),
                'enemy',
                0xe05246,
                undefined,
                `${bossLabel}'s Shieldbreaker Fissure`
              );
            }
          } else {
            // Move 4: Warlord Leap-Slam (surges toward player + seismic shockwave crater!)
            u.specialTimer = 4.2;
            const dx = targetPos.x - u.x;
            const dz = targetPos.z - u.z;
            const dist = Math.hypot(dx, dz);
            const jumpDist = Math.min(Math.max(0, dist - 2.2), 6.2);
            if (dist > 0.5) {
              u.x += (dx / dist) * jumpDist;
              u.z += (dz / dist) * jumpDist;
              this.clampToArena(u);
            }
            this.arena.addShake(0.32);
            this.spawnFloatText(u.x, 3.1, u.z, 'WARLORD LEAP-SLAM!', '#ffd166');
            this.spawnTelegraphAoE(
              u.x,
              u.z,
              5.6,
              1.02,
              Math.round(u.damage * 1.22),
              'enemy',
              0xd93b32,
              undefined,
              `${bossLabel}'s Warlord Leap-Slam`
            );
          }
        } else {
          // Classic King 4-Move Kit
          const move = moveIdx % 4;
          if (move === 0) {
            u.specialTimer = 4.2;
            this.spawnFloatText(u.x, 3.5, u.z, 'SOVEREIGN WRATH!', '#ff6b47');
            this.spawnTelegraphAoE(
              targetPos.x,
              targetPos.z,
              kTune.classicLargeRadius,
              1.6,
              Math.round(u.damage * kTune.cataclysmDamageMult),
              'enemy',
              0xd93b32,
              undefined,
              `${bossLabel}'s Sovereign Wrath`
            );
          } else if (move === 1) {
            u.specialTimer = 3.9;
            this.spawnFloatText(u.x, 3.4, u.z, 'ROYAL SHOCKWAVE!', '#ffd166');
            for (let k = 0; k < 6; k++) {
              const a = (k / 6) * Math.PI * 2;
              this.spawnTelegraphAoE(
                u.x + Math.cos(a) * 6.8,
                u.z + Math.sin(a) * 6.8,
                3.2,
                1.1,
                Math.round(u.damage * 1.18),
                'enemy',
                0xf2c14e,
                undefined,
                `${bossLabel}'s Royal Shockwave`
              );
            }
          } else if (move === 2) {
            u.specialTimer = 3.8;
            this.spawnFloatText(u.x, 3.4, u.z, 'CROWN CLEAVE LINE!', '#ff7b29');
            const dx = targetPos.x - u.x;
            const dz = targetPos.z - u.z;
            const len = Math.max(0.1, Math.hypot(dx, dz));
            for (let k = 1; k <= 5; k++) {
              this.spawnTelegraphAoE(
                u.x + (dx / len) * (k * 3.8),
                u.z + (dz / len) * (k * 3.8),
                3.0,
                0.76 + k * 0.16,
                Math.round(u.damage * 1.15),
                'enemy',
                0xe05246,
                undefined,
                `${bossLabel}'s Crown Cleave`
              );
            }
          } else {
            u.specialTimer = 4.0;
            this.spawnFloatText(u.x, 3.5, u.z, 'EXECUTIONER DROP!', '#ff4d4d');
            for (let k = 0; k < 5; k++) {
              this.spawnTelegraphAoE(
                targetPos.x + (Math.random() - 0.5) * 10,
                targetPos.z + (Math.random() - 0.5) * 10,
                3.4,
                0.95 + k * 0.12,
                Math.round(u.damage * 1.2),
                'enemy',
                0xd93b32,
                undefined,
                `${bossLabel}'s Executioner Drop`
              );
            }
          }
        }
      }

      // Enemy Mages, Rare Archmage & Rival Necromancer can Teleport when pressured!
      if (
        (u.kind === 'mage' || u.kind === 'arcane_archmage' || u.kind === 'rival_necromancer') &&
        !u.enteringArena &&
        (u.teleportCooldown ?? 0) <= 0
      ) {
        const threat = u.targetId ? this.unitMap.get(u.targetId) : player;
        const nearestThreatDist =
          threat && !threat.dead ? Math.hypot(threat.x - u.x, threat.z - u.z) : Infinity;
        const playerDist =
          player && !player.dead ? Math.hypot(player.x - u.x, player.z - u.z) : Infinity;
        const closestThreat = playerDist < nearestThreatDist ? player : threat;
        const minDist = Math.min(nearestThreatDist, playerDist);
        const triggerDist = u.kind === 'mage' ? 6.2 : 5.2;
        if (closestThreat && !closestThreat.dead && minDist <= triggerDist) {
          this.performEnemyMageTeleport(u, closestThreat);
        }
      }

      // Rival Necromancer Boss / Elite: casts full Tier II spells + unique dark spells, steals horde magic to upgrade the Soul Meter & commands massive hordes!
      if (u.kind === 'rival_necromancer' && !u.enteringArena) {
        if ((u.rivalSoulStealCooldown ?? 0) <= 0 && player && !player.dead && Math.hypot(player.x - u.x, player.z - u.z) <= 22) {
          this.triggerRivalHordeMagicSteal(u);
        }
        if ((u.rivalSummonTimer ?? 0) <= 0) {
          const isMajorRival = u.isBoss || u.isOmnikingRival;
          const maxMinions = isMajorRival
            ? RIVAL_NECRO_TUNING.bossMaxMinions
            : RIVAL_NECRO_TUNING.acolyteMaxMinions;
          let livingRivalMinions = 0;
          for (let k = 0; k < this.units.length; k++) {
            if (!this.units[k].dead && this.units[k].isRivalMinion) livingRivalMinions++;
          }
          if (livingRivalMinions < maxMinions) {
            u.rivalSummonTimer = isMajorRival
              ? RIVAL_NECRO_TUNING.bossSummonCooldownSec
              : RIVAL_NECRO_TUNING.acolyteSummonCooldownSec;
            u.swingAnim = 1.0;
            const batchSize = isMajorRival
              ? RIVAL_NECRO_TUNING.bossSummonBatch
              : RIVAL_NECRO_TUNING.acolyteSummonBatch;
            const toRaise = Math.min(batchSize, maxMinions - livingRivalMinions);
            // Steal nearby fallen corpses if available, otherwise conjure fresh rival skeletons!
            let raised = 0;
            for (let cIdx = this.corpses.length - 1; cIdx >= 0 && raised < toRaise; cIdx--) {
              const c = this.corpses[cIdx];
              if (!c.raised && !c.exploded && Math.hypot(c.x - u.x, c.z - u.z) <= 15) {
                c.raised = true;
                this.arena.scene.remove(c.mesh);
                this.corpses.splice(cIdx, 1);
                const rKind: UnitKind =
                  raised % 4 === 0
                    ? 'skeleton_brute'
                    : raised % 4 === 1
                      ? 'skeleton_mage'
                      : raised % 4 === 2
                        ? 'skeleton_archer'
                        : 'skeleton';
                const m = this.spawnUnit(rKind, 'enemy', c.x, c.z);
                m.isRivalMinion = true;
                this.spawnRingVfx(c.x, c.z, 1.6, 0xff3864, 0.45);
                raised++;
              }
            }
            if (raised < toRaise) {
              this.spawnRivalHorde(u.x, u.z, toRaise - raised);
            }
            this.spawnRingVfx(u.x, u.z, 5.0, 0xff3864, 0.55);
            this.spawnFloatText(u.x, 2.9, u.z, `RAISE ${toRaise} UNDEAD!`, '#ff4d6d');
            sound.playRaiseSkeleton();
          } else {
            u.rivalSummonTimer = 4.2;
          }
        }

        if (u.specialTimer <= 0 && player && !player.dead) {
          this.castRivalNecroSpell(u, player);
        }
      }

      // Zombified King Lieutenants (Mounted Sovereign Kings, Omniking, Bear King, Two-Headed Ogre): periodic Necrotic Shockwave!
      if (
        isAllyZombieKingKind(u.kind) &&
        u.kind !== 'ally_raccoon_king' &&
        u.kind !== 'ally_hill_giant_king' &&
        u.faction === 'player' &&
        !u.dead
      ) {
        if (u.specialTimer <= 0) {
          const nearbyFoes = this.grid
            .queryRadius(u.x, u.z, 6.2, [])
            .filter((f) => !f.dead && f.faction !== 'player');
          if (nearbyFoes.length > 0) {
            u.specialTimer = 5.2;
            u.swingAnim = 1.0;
            const blastR = u.kind === 'ally_omniking' ? 6.4 : u.kind === 'ally_two_headed_ogre' ? 5.8 : 5.0;
            const ringCol =
              u.kind === 'ally_king_fire'
                ? 0xff7b29
                : u.kind === 'ally_king_ice'
                  ? 0x7ce8ff
                  : u.kind === 'ally_king_lightning'
                    ? 0xc094ff
                    : u.kind === 'ally_two_headed_ogre'
                      ? 0xff9457
                      : PALETTE.necroGlow;
            this.spawnRingVfx(u.x, u.z, blastR, ringCol, 0.52);
            this.spawnBurstParticles(u.x, 1.3, u.z, PALETTE.necroGlow, 14, 5.8);
            this.spawnFloatText(
              u.x,
              3.2,
              u.z,
              u.kind === 'ally_bear_king'
                ? 'UNDEAD MAUL SLAM!'
                : u.kind === 'ally_two_headed_ogre'
                  ? 'TWIN-HEAD UNDEAD CRUSH!'
                  : 'NECROTIC SOVEREIGN WAVE!',
              '#78e08f'
            );
            for (const foe of nearbyFoes) {
              if (Math.hypot(foe.x - u.x, foe.z - u.z) <= blastR + foe.radius) {
                if (u.kind === 'ally_king_ice') foe.slowTimer = Math.max(foe.slowTimer, 3.0);
                if (u.kind === 'ally_king_fire') foe.burnTimer = Math.max(foe.burnTimer, 3.5);
                this.damageUnit(foe, Math.round(u.damage * 1.25), '#78e08f', {
                  label: `${u.allyZombieKingName ?? 'Zombified King'} Wave`,
                  unitId: u.id,
                  kind: u.kind,
                });
              }
            }
          }
        }
      }

      // Recruited Allied Squirrel King Lieutenant: continuously summons friendly squirrels & unleashes allied Acorn/Cyclone attacks!
      if (u.kind === 'ally_squirrel_king' && u.faction === 'player' && !u.dead) {
        if ((u.squirrelSummonTimer ?? 0) <= 0 && !this.activeBossSoul) {
          u.squirrelSummonTimer = SQUIRREL_EVENT_TUNING.allySummonCooldownSec;
          let livingAllySquirrels = 0;
          for (let k = 0; k < this.units.length; k++) {
            const o = this.units[k];
            if (!o.dead && o.faction === 'player' && o.kind === 'squirrel') livingAllySquirrels++;
          }
          const allyCap =
            (u.allySquirrelSwarmSize ?? SQUIRREL_EVENT_TUNING.allyInitialSwarmSize) +
            SQUIRREL_EVENT_TUNING.allyMaxLivingBonus;
          if (livingAllySquirrels < allyCap) {
            const qty = Math.min(allyCap - livingAllySquirrels, SQUIRREL_EVENT_TUNING.allySummonBatch);
            this.spawnCanopySquirrels(qty, u.x, u.z, 'player');
            u.swingAnim = 1.0;
            sound.playSquirrelChitter();
            this.spawnRingVfx(u.x, u.z, 3.8, PALETTE.necroGlow, 0.45);
            this.spawnFloatText(u.x, 3.0, u.z, `+${qty} SQUIRRELS!`, '#8df078');
          }
        }

        if (u.specialTimer <= 0) {
          const nearbyFoes = this.grid
            .queryRadius(u.x, u.z, 13.5, [])
            .filter((f) => !f.dead && f.faction !== 'player');
          if (nearbyFoes.length > 0) {
            u.specialTimer = 4.8;
            u.swingAnim = 1.0;
            const primary = nearbyFoes[0];
            if (Math.hypot(primary.x - u.x, primary.z - u.z) <= 5.2) {
              // Allied Tail Cyclone!
              this.spawnRingVfx(u.x, u.z, 5.2, 0xffd166, 0.52);
              this.spawnBurstParticles(u.x, 1.2, u.z, PALETTE.necroGlow, 14, 5.6);
              this.spawnFloatText(u.x, 3.1, u.z, 'TAIL CYCLONE!', '#8df078');
              for (const foe of nearbyFoes) {
                if (Math.hypot(foe.x - u.x, foe.z - u.z) <= 5.2 + foe.radius) {
                  this.damageUnit(foe, Math.round(u.damage * 1.25), '#ffd166', {
                    label: `${u.allySquirrelKingName ?? 'Squirrel King'} Tail Cyclone`,
                    unitId: u.id,
                    kind: u.kind,
                  });
                }
              }
            } else {
              // Allied Acorn Barrage onto clustered enemies!
              this.spawnFloatText(u.x, 3.1, u.z, 'ACORN BARRAGE!', '#ffd166');
              for (let k = 0; k < 3; k++) {
                const targetFoe = nearbyFoes[k % nearbyFoes.length];
                const ax = targetFoe.x + (Math.random() - 0.5) * 2.2;
                const az = targetFoe.z + (Math.random() - 0.5) * 2.2;
                this.spawnRingVfx(ax, az, 2.8, 0xffb824, 0.42);
                this.spawnBurstParticles(ax, 1.0, az, 0xffd166, 10, 4.8);
                const blastHits = this.grid.queryRadius(ax, az, 3.2, []);
                for (const foe of blastHits) {
                  if (!foe.dead && foe.faction !== 'player' && Math.hypot(foe.x - ax, foe.z - az) <= 2.8 + foe.radius) {
                    this.damageUnit(foe, Math.round(u.damage * 1.05), '#ffd166', {
                      label: `${u.allySquirrelKingName ?? 'Squirrel King'} Acorn Barrage`,
                      unitId: u.id,
                      kind: u.kind,
                    });
                  }
                }
              }
            }
          }
        }
      }

      // Squirrel King Boss: endlessly summons massive squirrel swarms from the canopy as long as he lives + Acorn/Tail moves!
      if (u.kind === 'squirrel_king' && !u.enteringArena) {
        if ((u.squirrelSummonTimer ?? 0) <= 0) {
          u.squirrelSummonTimer = SQUIRREL_EVENT_TUNING.bossSummonCooldownSec;
          let livingHostileSquirrels = 0;
          for (let k = 0; k < this.units.length; k++) {
            const o = this.units[k];
            if (!o.dead && o.faction !== 'player' && o.kind === 'squirrel') livingHostileSquirrels++;
          }
          if (livingHostileSquirrels < SQUIRREL_EVENT_TUNING.bossLivingSquirrelCap) {
            const summonQty = Math.min(
              SQUIRREL_EVENT_TUNING.bossLivingSquirrelCap - livingHostileSquirrels,
              computeSquirrelEventWaveCount(
                this.campaignState?.realmLevel ?? 1,
                this.campaignState?.difficulty ?? 'standard',
                true
              )
            );
            this.spawnCanopySquirrels(summonQty, u.x, u.z, 'enemy');
            u.swingAnim = 1.0;
            sound.playSquirrelChitter();
            this.spawnRingVfx(u.x, u.z, 5.2, 0xffb824, 0.58);
            this.spawnFloatText(u.x, 3.4, u.z, `SUMMON ${summonQty} SQUIRRELS!`, '#ffd166');
            this.callbacks.onBanner(`🐿 ${u.bossName?.toUpperCase() ?? 'SQUIRREL KING'} SUMMONS ${summonQty} SQUIRRELS!`);
          }
        }

        if (u.specialTimer <= 0 && player && !player.dead) {
          u.swingAnim = 1.0;
          const sMove = this.omniCycleIdx++ % 4;
          if (sMove === 0) {
            // Move 1: Giant Acorn Bombardment around the Necromancer!
            u.specialTimer = 4.4;
            this.spawnFloatText(u.x, 3.1, u.z, 'ACORN BARRAGE!', '#ffb824');
            for (let k = 0; k < 4; k++) {
              this.spawnTelegraphAoE(
                player.x + (Math.random() - 0.5) * 9.5,
                player.z + (Math.random() - 0.5) * 9.5,
                2.7,
                1.0 + k * 0.16,
                Math.round(u.damage * 1.05),
                'enemy',
                0xd99632,
                undefined,
                `${describeAttackerLabel(u)}'s Acorn Barrage`
              );
            }
          } else if (sMove === 1) {
            // Move 2: Frenzied Tail Cyclone around the Squirrel King!
            u.specialTimer = 4.1;
            this.spawnFloatText(u.x, 3.1, u.z, 'TAIL CYCLONE!', '#ffd166');
            this.spawnTelegraphAoE(
              u.x,
              u.z,
              BOSS_ATTACK_TUNING.squirrelKing.cycloneRadius,
              1.15,
              Math.round(u.damage * 1.28),
              'enemy',
              0xffb824,
              undefined,
              `${describeAttackerLabel(u)}'s Tail Cyclone`
            );
          } else if (sMove === 2) {
            // Move 3: Nutcracker Stampede Line (5 rolling giant acorns toward player!)
            u.specialTimer = 4.0;
            this.spawnFloatText(u.x, 3.1, u.z, 'NUTCRACKER STAMPEDE!', '#ffb824');
            const dx = player.x - u.x;
            const dz = player.z - u.z;
            const len = Math.max(0.1, Math.hypot(dx, dz));
            for (let k = 1; k <= 5; k++) {
              this.spawnTelegraphAoE(
                u.x + (dx / len) * (k * 3.3),
                u.z + (dz / len) * (k * 3.3),
                2.5,
                0.7 + k * 0.16,
                Math.round(u.damage * 1.12),
                'enemy',
                0xe6b038,
                undefined,
                `${describeAttackerLabel(u)}'s Nutcracker Stampede`
              );
            }
          } else {
            // Move 4: Golden Canopy Ring (6 falling golden acorns surrounding the Necromancer!)
            u.specialTimer = 4.2;
            this.spawnFloatText(u.x, 3.1, u.z, 'GOLDEN CANOPY RING!', '#ffe07a');
            for (let k = 0; k < 6; k++) {
              const a = (k / 6) * Math.PI * 2 + this.battleElapsed;
              this.spawnTelegraphAoE(
                player.x + Math.cos(a) * 4.8,
                player.z + Math.sin(a) * 4.8,
                2.6,
                0.98 + k * 0.08,
                Math.round(u.damage * 1.1),
                'enemy',
                0xffd166,
                undefined,
                `${describeAttackerLabel(u)}'s Golden Canopy`
              );
            }
          }
        }
      }

      // Rare Temple Archmage Boss: 4-Move Kit (Arcane Uprising, Arcane Barrage, Prismatic Mirror Star & Singularity Collapse!)
      if (u.kind === 'arcane_archmage' && u.specialTimer <= 0) {
        const targetPos = player && !player.dead ? player : u;
        u.swingAnim = 1.0;
        const archMove = this.omniCycleIdx++ % 4;
        if (archMove === 0) {
          u.specialTimer = ARCANE_UPRISING_TUNING.castCooldownSec;
          const victimIds = selectUprisingTargets(
            this.units,
            ARCANE_UPRISING_TUNING.skeletonRatio,
            ARCANE_UPRISING_TUNING.lieutenantRatio
          );
          sound.playUprising();
          this.arena.addShake(0.42);
          this.spawnRingVfx(u.x, u.z, 9.5, 0xff2e68, 0.8);
          this.spawnRingVfx(u.x, u.z, 6.0, 0xdf58ff, 0.65);
          this.spawnFloatText(u.x, 3.3, u.z, 'UPRISING!', '#ff5ca8');
          // Friendly Undead Dragons visibly shrug off the Archmage's mind-control curse!
          for (const ally of this.units) {
            if (!ally.dead && ally.faction === 'player' && isAllyDragonKind(ally.kind)) {
              this.spawnRingVfx(ally.x, ally.z, 2.8, 0xffd166, 0.55);
              this.spawnFloatText(ally.x, 2.7, ally.z, 'DRACONIC WILL!', '#ffe07a');
            }
          }
          if (victimIds.length > 0) {
            const victimSet = new Set(victimIds);
            let turnedSkeletons = 0;
            let turnedLieutenants = 0;
            for (const ally of this.units) {
              if (victimSet.has(ally.id)) {
                ally.betrayedTimer = ARCANE_UPRISING_TUNING.durationSec;
                ally.targetId = player?.id ?? null;
                const isLt = isUprisingEligibleLieutenant(ally.kind);
                if (isLt) {
                  turnedLieutenants++;
                  this.spawnRingVfx(ally.x, ally.z, 2.4, 0xff2e68, 0.65);
                  this.spawnFloatText(ally.x, 2.4, ally.z, 'LIEUTENANT BETRAYED!', '#ff3864');
                } else {
                  if (isUprisingEligibleSkeleton(ally.kind)) turnedSkeletons++;
                  this.spawnRingVfx(ally.x, ally.z, 1.6, 0xff2e68, 0.45);
                  this.spawnFloatText(ally.x, 1.9, ally.z, 'BETRAYED!', '#ff4d88');
                }
              }
            }
            const durLabel = `${Math.round(ARCANE_UPRISING_TUNING.durationSec)}s`;
            const ltLabel = turnedLieutenants === 1 ? 'LIEUTENANT' : 'LIEUTENANTS';
            let bannerBody = '';
            if (turnedSkeletons > 0 && turnedLieutenants > 0) {
              bannerBody = `${turnedSkeletons} SKELETONS & ${turnedLieutenants} ${ltLabel}`;
            } else if (turnedLieutenants > 0) {
              bannerBody = `${turnedLieutenants} ${ltLabel}`;
            } else {
              bannerBody = `${turnedSkeletons} SKELETONS`;
            }
            this.callbacks.onBanner(
              `👁 UPRISING! ${bannerBody} TURNED AGAINST YOU (${durLabel})!`
            );
            if (!this.uprisingCutsceneShown) {
              this.uprisingCutsceneShown = true;
              this.startSpecialEventCutscene('arcane_uprising', u, u.x, u.z, {
                bossName: u.bossName,
                turnedCount: turnedSkeletons,
                turnedLieutenants,
              });
            }
            telemetry.log('special_event_trigger', {
              event: 'arcane_uprising',
              nodeId: this.activeNode?.id ?? null,
              turnedCount: victimIds.length,
              turnedSkeletons,
              turnedLieutenants,
              durationSec: ARCANE_UPRISING_TUNING.durationSec,
            });
          } else {
            // Fallback arcane shockwave if player currently has no susceptible forces
            this.spawnTelegraphAoE(
              targetPos.x,
              targetPos.z,
              BOSS_ATTACK_TUNING.archmage.fallbackRadius,
              1.15,
              Math.round(u.damage * 1.2),
              'enemy',
              0xdf58ff,
              undefined,
              `${describeAttackerLabel(u)}'s Arcane Nova`
            );
          }
        } else if (archMove === 1) {
          // Move 2: Expanded 5-Sigil Arcane Barrage
          u.specialTimer = 4.4;
          this.spawnFloatText(u.x, 3.2, u.z, 'ARCANE BARRAGE!', '#df78ff');
          for (let k = 0; k < BOSS_ATTACK_TUNING.archmage.barrageCount; k++) {
            this.spawnTelegraphAoE(
              targetPos.x + (Math.random() - 0.5) * 11,
              targetPos.z + (Math.random() - 0.5) * 11,
              BOSS_ATTACK_TUNING.archmage.barrageRadius,
              1.05 + k * 0.13,
              Math.round(u.damage * 1.15),
              'enemy',
              0xc77dff,
              undefined,
              `${describeAttackerLabel(u)}'s Arcane Barrage`
            );
          }
        } else if (archMove === 2) {
          // Move 3: Prismatic Mirror Star (8 rotating violet-cyan arcane sigils!)
          u.specialTimer = 4.3;
          this.spawnFloatText(u.x, 3.2, u.z, 'PRISMATIC MIRROR STAR!', '#8af0ff');
          for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2 + this.battleElapsed;
            const r = k % 2 === 0 ? 4.4 : 7.6;
            this.spawnTelegraphAoE(
              targetPos.x + Math.cos(a) * r,
              targetPos.z + Math.sin(a) * r,
              2.8,
              1.0 + k * 0.08,
              Math.round(u.damage * 1.14),
              'enemy',
              k % 2 === 0 ? 0xdf58ff : 0x7ce8ff,
              undefined,
              `${describeAttackerLabel(u)}'s Prismatic Star`
            );
          }
        } else {
          // Move 4: Arcane Singularity Collapse (huge 8.6m void-purple nova!)
          u.specialTimer = 4.6;
          this.spawnFloatText(u.x, 3.3, u.z, 'ARCANE SINGULARITY!', '#df58ff');
          this.spawnRingVfx(targetPos.x, targetPos.z, 8.6, 0xdf58ff, 0.9);
          this.spawnTelegraphAoE(
            targetPos.x,
            targetPos.z,
            8.6,
            1.45,
            Math.round(u.damage * 1.32),
            'enemy',
            0x9e3bff,
            undefined,
            `${describeAttackerLabel(u)}'s Arcane Singularity`
          );
        }
      }

      // Enemy & Rogue Dragons: Long-Range Aerial Jump/Fly Pounce Attack (up to 28m!)
      if (
        isDragonBossKind(u.kind) &&
        !u.enteringArena &&
        (u.flyDashCooldown ?? 0) <= 0 &&
        (u.flyDashTimer ?? 0) <= 0
      ) {
        const lockedTarget = u.targetId ? this.unitMap.get(u.targetId) : null;
        const pounceTarget =
          lockedTarget && !lockedTarget.dead
            ? lockedTarget
            : player && !player.dead
              ? player
              : null;
        if (pounceTarget) {
          const dPounce = Math.hypot(pounceTarget.x - u.x, pounceTarget.z - u.z);
          if (dPounce >= ENEMY_DRAGON_FLY_POUNCE.minRange && dPounce <= ENEMY_DRAGON_FLY_POUNCE.maxRange) {
            this.launchEnemyDragonFlyPounce(u, pounceTarget.x, pounceTarget.z);
            continue;
          }
        }
      }

      if (
        (u.kind === 'dragon_fire' || u.kind === 'dragon_ice' || u.kind === 'dragon_lightning') &&
        u.specialTimer <= 0
      ) {
        const lockedTarget = u.targetId ? this.unitMap.get(u.targetId) : null;
        const targetPos =
          lockedTarget && !lockedTarget.dead
            ? lockedTarget
            : player && !player.dead
              ? player
              : u;
        const aoeFaction: Faction = u.faction === 'wild' ? 'wild' : 'enemy';
        u.swingAnim = 1.0;
        const isRogue = u.isRogueDragon === true;
        const cdScale = isRogue ? ROGUE_DRAGON_TUNING.specialCooldownScale : 1.0;
        const dMove = this.omniCycleIdx++ % (isRogue ? 6 : 5);
        const dragonLabel = describeAttackerLabel(u);
        const dTune = BOSS_ATTACK_TUNING.dragon;

        // Signature Apex Rogue Dragon Large AoE Ability (11.4m colossal telegraphed cataclysm!)
        if (isRogue && dMove === 5) {
          const el = u.kind === 'dragon_ice' ? 'ice' : u.kind === 'dragon_lightning' ? 'lightning' : 'fire';
          const elHex = el === 'ice' ? 0x6ec9f0 : el === 'lightning' ? 0xc094ff : 0xff5a18;
          const elCss = el === 'ice' ? '#80dcff' : el === 'lightning' ? '#d4a6ff' : '#ff7b29';
          const megaLabel =
            el === 'ice'
              ? 'ABSOLUTE ZERO NOVA!'
              : el === 'lightning'
                ? 'APOCALYPSE TEMPEST!'
                : 'WYRM CATACLYSM!';
          u.specialTimer = 5.2 * cdScale;
          const megaDmg = Math.round(u.damage * ROGUE_DRAGON_TUNING.megaAoeDamageMult);
          const megaR = ROGUE_DRAGON_TUNING.megaAoeRadius;
          const megaDelay = ROGUE_DRAGON_TUNING.megaAoeDelaySec;

          this.arena.addShake(0.55);
          sound.playDragonRoast(el);
          this.spawnFloatText(u.x, 4.3, u.z, megaLabel, elCss);
          this.callbacks.onBanner(`🔥 ${u.bossName?.toUpperCase() ?? 'ROGUE DRAGON'} — ${megaLabel}`);
          this.spawnRingVfx(u.x, u.z, megaR, elHex, megaDelay * 0.9);
          this.spawnBurstParticles(u.x, 2.2, u.z, elHex, 26, 7.6);

          // Primary colossal 11.4m shockwave centered on the Rogue Dragon
          this.spawnTelegraphAoE(
            u.x,
            u.z,
            megaR,
            megaDelay,
            megaDmg,
            aoeFaction,
            elHex,
            undefined,
            `${dragonLabel}'s ${megaLabel}`
          );

          // Secondary outer ring of 8 massive elemental eruptions fanning out around the blast perimeter!
          for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2 + this.battleElapsed * 0.5;
            const ox = u.x + Math.cos(a) * (megaR * 0.74);
            const oz = u.z + Math.sin(a) * (megaR * 0.74);
            this.spawnTelegraphAoE(
              ox,
              oz,
              4.0,
              megaDelay + 0.12 + (k % 2) * 0.14,
              Math.round(u.damage * 1.05),
              aoeFaction,
              elHex,
              undefined,
              `${dragonLabel}'s Cataclysm Eruption`
            );
            if (el === 'fire') {
              this.spawnFirePillarVfx(ox, oz, 1.45, 0xff5a18, 4.9);
            } else if (el === 'ice') {
              this.spawnIceSpiresVfx(ox, oz, 2.0, 3);
            } else {
              this.spawnLightningArc(u.x, u.z, ox, oz, 0xc094ff, true);
            }
          }
        } else if (u.kind === 'dragon_fire') {
          if (dMove === 0) {
            // Move 1: Wide 5-lobe Flame Breath fan
            u.specialTimer = 4.0 * cdScale;
            const baseA = Math.atan2(targetPos.z - u.z, targetPos.x - u.x);
            for (let k = -2; k <= 2; k++) {
              const a = baseA + k * 0.28;
              const dist = 7.4 + (k === 0 ? 2.2 : 0);
              this.spawnTelegraphAoE(
                u.x + Math.cos(a) * dist,
                u.z + Math.sin(a) * dist,
                dTune.fireBreathRadius,
                1.12,
                Math.round(u.damage * 1.15),
                aoeFaction,
                0xff6b24,
                undefined,
                `${dragonLabel}'s Flame Breath`
              );
            }
          } else if (dMove === 1) {
            // Move 2: Magma Meteor Rain (7 huge craters)
            u.specialTimer = 4.2 * cdScale;
            this.spawnFloatText(u.x, 4.0, u.z, 'MAGMA METEORS!', '#ff8a47');
            for (let k = 0; k < 7; k++) {
              this.spawnTelegraphAoE(
                targetPos.x + (Math.random() - 0.5) * 13,
                targetPos.z + (Math.random() - 0.5) * 13,
                dTune.fireMeteorRadius,
                0.98 + k * 0.12,
                Math.round(u.damage * 1.15),
                aoeFaction,
                0xff4d14,
                'fireball',
                `${dragonLabel}'s Magma Meteor`
              );
            }
          } else if (dMove === 2) {
            // Move 3: Huge 8.8m Infernal Wing Buffet around Dragon
            u.specialTimer = 4.1 * cdScale;
            this.spawnFloatText(u.x, 4.0, u.z, 'INFERNAL BUFFET!', '#ff7b29');
            this.spawnTelegraphAoE(
              u.x,
              u.z,
              dTune.fireWingBuffetRadius,
              1.25,
              Math.round(u.damage * dTune.novaDamageMult),
              aoeFaction,
              0xff6b24,
              undefined,
              `${dragonLabel}'s Infernal Buffet`
            );
          } else if (dMove === 3) {
            // Move 4: Scorching Sweep Arc (7 cascading crescent fire blasts across the frontline!)
            u.specialTimer = 3.9 * cdScale;
            this.spawnFloatText(u.x, 4.0, u.z, 'SCORCHING SWEEP!', '#ff9436');
            const baseA = Math.atan2(targetPos.z - u.z, targetPos.x - u.x);
            for (let k = -3; k <= 3; k++) {
              const a = baseA + k * 0.24;
              this.spawnTelegraphAoE(
                u.x + Math.cos(a) * 9.5,
                u.z + Math.sin(a) * 9.5,
                3.1,
                0.78 + (k + 3) * 0.1,
                Math.round(u.damage * 1.16),
                aoeFaction,
                0xff5a18,
                'fireball',
                `${dragonLabel}'s Scorching Sweep`
              );
            }
          } else {
            // Move 5: Long-Range Aerial Volcanic Sky-Pounce across the arena!
            u.specialTimer = 4.3 * cdScale;
            this.launchEnemyDragonFlyPounce(u, targetPos.x, targetPos.z, 'VOLCANIC SKY-POUNCE!');
          }
        } else if (u.kind === 'dragon_ice') {
          if (dMove === 0) {
            // Move 1: Wide 7.8m Glacial Blizzard
            u.specialTimer = 4.2 * cdScale;
            this.spawnTelegraphAoE(
              targetPos.x,
              targetPos.z,
              dTune.iceBlizzardRadius,
              1.28,
              Math.round(u.damage * dTune.novaDamageMult),
              aoeFaction,
              0x6ec9f0,
              undefined,
              `${dragonLabel}'s Glacial Blizzard`
            );
          } else if (dMove === 1) {
            // Move 2: Frost Spike Line (5 huge cascading blasts)
            u.specialTimer = 4.1 * cdScale;
            this.spawnFloatText(u.x, 4.0, u.z, 'GLACIAL SPIKES!', '#7beeff');
            const dx = targetPos.x - u.x;
            const dz = targetPos.z - u.z;
            const len = Math.max(0.1, Math.hypot(dx, dz));
            for (let k = 1; k <= 5; k++) {
              this.spawnTelegraphAoE(
                u.x + (dx / len) * (k * 4.2),
                u.z + (dz / len) * (k * 4.2),
                dTune.iceSpikeRadius,
                0.75 + k * 0.18,
                Math.round(u.damage * 1.15),
                aoeFaction,
                0x6ec9f0,
                undefined,
                `${dragonLabel}'s Glacial Spikes`
              );
            }
          } else if (dMove === 2) {
            // Move 3: Massive 9.0m Permafrost Nova around Dragon
            u.specialTimer = 4.2 * cdScale;
            this.spawnFloatText(u.x, 4.0, u.z, 'PERMAFROST NOVA!', '#8ce8ff');
            this.spawnTelegraphAoE(
              u.x,
              u.z,
              dTune.iceNovaRadius,
              1.28,
              Math.round(u.damage * dTune.novaDamageMult),
              aoeFaction,
              0x6ec9f0,
              undefined,
              `${dragonLabel}'s Permafrost Nova`
            );
          } else if (dMove === 3) {
            // Move 4: Rime Sweep Arc (7 cascading crescent frost blasts!)
            u.specialTimer = 4.0 * cdScale;
            this.spawnFloatText(u.x, 4.0, u.z, 'RIME SWEEP ARC!', '#7ce8ff');
            const baseA = Math.atan2(targetPos.z - u.z, targetPos.x - u.x);
            for (let k = -3; k <= 3; k++) {
              const a = baseA + k * 0.24;
              this.spawnTelegraphAoE(
                u.x + Math.cos(a) * 9.5,
                u.z + Math.sin(a) * 9.5,
                3.2,
                0.8 + (k + 3) * 0.1,
                Math.round(u.damage * 1.15),
                aoeFaction,
                0x6ec9f0,
                undefined,
                `${dragonLabel}'s Rime Sweep`
              );
            }
          } else {
            // Move 5: Long-Range Aerial Glacier Sky-Pounce across the arena!
            u.specialTimer = 4.3 * cdScale;
            this.launchEnemyDragonFlyPounce(u, targetPos.x, targetPos.z, 'GLACIER SKY-POUNCE!');
          }
        } else {
          if (dMove === 0) {
            // Move 1: 5 rapid Storm Strikes
            u.specialTimer = 3.7 * cdScale;
            for (let k = 0; k < 5; k++) {
              this.spawnTelegraphAoE(
                targetPos.x + (Math.random() - 0.5) * 11,
                targetPos.z + (Math.random() - 0.5) * 11,
                dTune.lightningStrikeRadius,
                0.95 + k * 0.08,
                Math.round(u.damage * 1.15),
                aoeFaction,
                0xb78cff,
                undefined,
                `${dragonLabel}'s Storm Strike`
              );
            }
          } else if (dMove === 1) {
            // Move 2: Wide Thunder Cross (5 huge X-formation blasts!)
            u.specialTimer = 3.9 * cdScale;
            this.spawnFloatText(u.x, 4.0, u.z, 'THUNDER CROSS!', '#cfa6ff');
            const offsets = [
              [0, 0],
              [4.8, 4.8],
              [-4.8, 4.8],
              [4.8, -4.8],
              [-4.8, -4.8],
            ];
            for (const [ox, oz] of offsets) {
              this.spawnTelegraphAoE(
                targetPos.x + ox,
                targetPos.z + oz,
                dTune.lightningCrossRadius,
                1.08,
                Math.round(u.damage * 1.15),
                aoeFaction,
                0x8af0ff,
                undefined,
                `${dragonLabel}'s Thunder Cross`
              );
            }
          } else if (dMove === 2) {
            // Move 3: Massive 8.6m Tempest Surge around Dragon
            u.specialTimer = 3.9 * cdScale;
            this.spawnFloatText(u.x, 4.0, u.z, 'TEMPEST SURGE!', '#cfa6ff');
            this.spawnTelegraphAoE(
              u.x,
              u.z,
              dTune.lightningSurgeRadius,
              1.2,
              Math.round(u.damage * dTune.novaDamageMult),
              aoeFaction,
              0xb78cff,
              'lightning',
              `${dragonLabel}'s Tempest Surge`
            );
          } else if (dMove === 3) {
            // Move 4: Arc Sweep Fan (7 rapid skybolt strikes across a crescent!)
            u.specialTimer = 3.8 * cdScale;
            this.spawnFloatText(u.x, 4.0, u.z, 'ARC SWEEP FAN!', '#8af0ff');
            const baseA = Math.atan2(targetPos.z - u.z, targetPos.x - u.x);
            for (let k = -3; k <= 3; k++) {
              const a = baseA + k * 0.24;
              this.spawnTelegraphAoE(
                u.x + Math.cos(a) * 9.5,
                u.z + Math.sin(a) * 9.5,
                3.0,
                0.76 + (k + 3) * 0.09,
                Math.round(u.damage * 1.15),
                aoeFaction,
                0xc094ff,
                'lightning',
                `${dragonLabel}'s Arc Sweep`
              );
            }
          } else {
            // Move 5: Long-Range Aerial Skybolt Sky-Pounce across the arena!
            u.specialTimer = 4.1 * cdScale;
            this.launchEnemyDragonFlyPounce(u, targetPos.x, targetPos.z, 'SKYBOLT POUNCE!');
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
        if (locked && !locked.dead && locked.kind === 'golem_clay' && locked.betrayedTimer <= 0) {
          const d = Math.hypot(locked.x - u.x, locked.z - u.z);
          if (d < 6.5) bestTarget = locked;
        }
      }

      if (!bestTarget) {
        for (let c = 0; c < candidates.length; c++) {
          const cand = candidates[c];
          if (!isValidTarget(cand)) continue;
          const dx = cand.x - u.x;
          const dz = cand.z - u.z;
          const distSq = Math.max(0.65, dx * dx + dz * dz);

          // Exact spec formula: Score = BasePriority / (Distance^2 * (1 + AssignedAttackers))
          let score = cand.threatPriority / (distSq * (1 + cand.assignedAttackers));

          // Flying enemies (Bats & Flying Demons) dive aggressively toward the Necromancer!
          if (u.isFlying && cand.kind === 'necromancer') {
            score *= 8.5;
          }
          // Hostile / rival skeleton warriors & betrayed lieutenants love hunting the player!
          if (
            (u.kind === 'skeleton' || u.kind === 'skeleton_brute' || isUprisingEligibleLieutenant(u.kind)) &&
            (u.faction === 'enemy' || u.betrayedTimer > 0) &&
            cand.kind === 'necromancer'
          ) {
            score *= 4.0;
          }

          // Small hysteresis bonus for keeping current target to prevent jitter
          if (cand.id === u.targetId) score *= 1.18;

          if (score > bestScore) {
            bestScore = score;
            bestTarget = cand;
          }
        }
      }

      // Fallback global scan only if nothing within local spatial radius
      if (!bestTarget && (u.faction !== 'player' || u.betrayedTimer > 0 || this.stance === 'aggressive')) {
        for (let k = 0; k < this.units.length; k++) {
          const cand = this.units[k];
          if (!isValidTarget(cand)) continue;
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

      // 1. Separation (strong short-range repulsion via Spatial Hash neighbors; flyers only separate from flyers)
      const sepRadius = u.radius * 2.55;
      const neighbors = this.grid.queryRadius(u.x, u.z, sepRadius, this.neighborScratch);
      for (let n = 0; n < neighbors.length; n++) {
        const other = neighbors[n];
        if (other.id === u.id || other.dead) continue;
        if (Boolean(u.isFlying) !== Boolean(other.isFlying)) continue;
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

      // 1b. Off-screen Entry Steering: units spawned outside the circle run/fly straight into the arena!
      if (u.enteringArena) {
        const distFromCenter = Math.hypot(u.x, u.z);
        if (distFromCenter > 0.1) {
          steerX += (-u.x / distFromCenter) * 3.1;
          steerZ += (-u.z / distFromCenter) * 3.1;
        }
      }

      // 2. Cohesion / Leash toward Necromancer (with Directional Vanguard Recall & Flow-Field Dungeon Pathing!)
      if (u.faction === 'player' && player && !player.dead) {
        const goalX = this.recallTimer > 0 && this.activeDungeon ? this.recallAnchorX : player.x;
        const goalZ = this.recallTimer > 0 && this.activeDungeon ? this.recallAnchorZ : player.z;
        const dxP = goalX - u.x;
        const dzP = goalZ - u.z;
        const distP = Math.hypot(dxP, dzP);
        if (this.recallTimer > 0) {
          if (distP > 1.8) {
            const flow = this.activeDungeon
              ? this.activeDungeon.getFlowDirection(u.x, u.z, goalX, goalZ)
              : { dx: dxP / distP, dz: dzP / distP };
            steerX += flow.dx * 3.8;
            steerZ += flow.dz * 3.8;
          }
        } else if (this.stance === 'defensive') {
          const guardRadius = 4.2;
          if (distP > guardRadius) {
            const flow = this.activeDungeon
              ? this.activeDungeon.getFlowDirection(u.x, u.z, goalX, goalZ)
              : { dx: dxP / distP, dz: dzP / distP };
            steerX += flow.dx * 2.2;
            steerZ += flow.dz * 2.2;
          }
        } else {
          if (distP > 13.0) {
            const flow = this.activeDungeon
              ? this.activeDungeon.getFlowDirection(u.x, u.z, goalX, goalZ)
              : { dx: dxP / distP, dz: dzP / distP };
            steerX += flow.dx * 1.4;
            steerZ += flow.dz * 1.4;
          }
        }
      }

      // 3. Goal / Combat engagement (with Skeleton Warrior Charge & Ranged Strafe-and-Move!)
      let attackingNow = false;
      let moveWhileAttacking = false;
      let chargeSpeedBoost = 1.0;

      const isSkelWarrior = u.kind === 'skeleton' || u.kind === 'skeleton_brute';
      const isStrafingRanged =
        u.kind === 'skeleton_archer' ||
        u.kind === 'skeleton_mage' ||
        u.kind === 'apprentice_fire' ||
        u.kind === 'apprentice_ice' ||
        u.kind === 'apprentice_lightning' ||
        u.kind === 'imp' ||
        u.kind === 'flying_demon' ||
        u.kind === 'rival_necromancer';

      if (bestTarget && !(u.faction === 'player' && u.betrayedTimer <= 0 && this.recallTimer > 0)) {
        const dx = bestTarget.x - u.x;
        const dz = bestTarget.z - u.z;
        const dist = Math.hypot(dx, dz);
        const effectiveRange = u.attackRange + bestTarget.radius;

        // Skeleton Warriors (and Wolves) trigger a distance Charge burst toward their target!
        if (
          (isSkelWarrior || u.kind === 'wolf') &&
          !u.enteringArena &&
          (u.chargeTimer ?? 0) <= 0 &&
          (u.chargeCooldown ?? 0) <= 0 &&
          dist >= 4.5 &&
          dist <= 13.5
        ) {
          u.chargeTimer = u.kind === 'wolf' ? 0.85 : 1.15;
          u.chargeCooldown = (u.kind === 'wolf' ? 4.2 : 5.4) + Math.random() * 2.2;
          u.chargeDirX = dx / Math.max(0.01, dist);
          u.chargeDirZ = dz / Math.max(0.01, dist);
          this.spawnBurstParticles(
            u.x,
            0.35,
            u.z,
            u.faction === 'enemy' ? 0xff4d6d : PALETTE.bone,
            5,
            3.2
          );
        }

        const isCharging = (u.chargeTimer ?? 0) > 0;
        if (isCharging) {
          chargeSpeedBoost = u.kind === 'wolf' ? 1.7 : 1.95;
          steerX += (dx / Math.max(0.01, dist)) * 3.4;
          steerZ += (dz / Math.max(0.01, dist)) * 3.4;
          if (Math.random() < dt * 12) {
            this.spawnBurstParticles(
              u.x,
              0.25,
              u.z,
              u.faction === 'enemy' ? 0xff4d6d : PALETTE.boneDark,
              1,
              1.6
            );
          }
        }

        // Units entering from off-screen run inside the arena circle before stopping to shoot!
        const insideForAttack = !u.enteringArena || dist <= 2.4;

        if (dist <= effectiveRange && insideForAttack) {
          attackingNow = true;
          u.facing = Math.atan2(dx, dz);

          const invD = 1 / Math.max(0.1, dist);
          const nx = dx * invD;
          const nz = dz * invD;

          if (isStrafingRanged) {
            // Skeleton Archers, Skeleton Mages, Cultists, Imps, Flying Demons & Rival Necros
            // shoot from a distance AND continuously strafe / kite while moving!
            moveWhileAttacking = true;
            const sDir = u.strafeDir ?? 1;
            steerX += -nz * sDir * 1.45;
            steerZ += nx * sDir * 1.45;
            if (dist < 6.0) {
              steerX -= nx * 1.4;
              steerZ -= nz * 1.4;
            } else if (dist > effectiveRange * 0.88) {
              steerX += nx * 0.65;
              steerZ += nz * 0.65;
            }
          } else if (
            (u.kind === 'mage' ||
              u.kind === 'cleric' ||
              u.kind === 'plains_shaman' ||
              u.kind === 'monkey' ||
              u.kind === 'archer' ||
              u.kind === 'crossbowman' ||
              u.kind === 'skeleton_healer' ||
              (() => {
                const bv = getBiomeVariantSpec(u.kind);
                return (
                  bv !== null &&
                  (bv.archetype === 'ranged' ||
                    bv.archetype === 'caster' ||
                    bv.archetype === 'healer_caster' ||
                    bv.archetype === 'flyer_ranged')
                );
              })()) &&
            dist < 4.8
          ) {
            steerX -= nx * 1.15;
            steerZ -= nz * 1.15;
          } else if (isSkelWarrior) {
            // Skeleton warriors keep agile flanking motion while fighting!
            moveWhileAttacking = true;
            const sDir = u.strafeDir ?? 1;
            steerX += -nz * sDir * 0.75;
            steerZ += nx * sDir * 0.75;
          }

          if (u.attackTimer <= 0) {
            this.performUnitAttack(u, bestTarget);
          }
        } else if (!isCharging) {
          steerX += (dx / Math.max(0.01, dist)) * 1.9;
          steerZ += (dz / Math.max(0.01, dist)) * 1.9;
          // Lion King dynamically circles & prowls very fast around the map!
          if (u.kind === 'lion_king') {
            const sDir = u.strafeDir ?? 1;
            const invD = 1 / Math.max(0.01, dist);
            steerX += -(dz * invD) * sDir * 1.35;
            steerZ += (dx * invD) * sDir * 1.35;
          }
        }
      }

      // Lion King post-pounce sprint back-off or bipedal roar hold!
      if (u.kind === 'lion_king') {
        if ((u.lionRoarPoseTimer ?? 0) > 0) {
          steerX = 0;
          steerZ = 0;
        } else if ((u.lionRetreatTimer ?? 0) > 0) {
          const rAng = u.lionRetreatAngle ?? 0;
          steerX = Math.cos(rAng) * 2.4;
          steerZ = Math.sin(rAng) * 2.4;
          chargeSpeedBoost = Math.max(chargeSpeedBoost, 1.38);
        }
      }

      // Apply steering to velocity (lumbering zombies/undead move slightly slower & weave with a disoriented sway!)
      const slowMult = u.slowTimer > 0 ? 0.5 : 1.0;
      const isLumbering = isLumberingUndeadKind(u.kind) && chargeSpeedBoost <= 1.01;
      const lumberSpeedMult =
        isLumbering && !(this.recallTimer > 0 && u.faction === 'player')
          ? ZOMBIE_LUMBER_TUNING.speedMult
          : 1.0;
      const speedCap =
        u.speed *
        slowMult *
        lumberSpeedMult *
        chargeSpeedBoost *
        (this.recallTimer > 0 && u.faction === 'player' ? 1.45 : 1.0);
      const steerLen = Math.hypot(steerX, steerZ);

      let desiredVx = 0;
      let desiredVz = 0;
      if (steerLen > 0.05) {
        const maxFactor = attackingNow ? (moveWhileAttacking ? 0.85 : 0.45) : 1.0;
        const factor = Math.min(maxFactor, steerLen);
        let dirX = steerX / steerLen;
        let dirZ = steerZ / steerLen;
        if (isLumbering && !attackingNow) {
          const gait = computeZombieLumberGait(this.battleElapsed, u.id, u.walkPhase);
          const cosW = Math.cos(gait.wanderAngleRad);
          const sinW = Math.sin(gait.wanderAngleRad);
          const rx = dirX * cosW - dirZ * sinW;
          const rz = dirX * sinW + dirZ * cosW;
          dirX = rx;
          dirZ = rz;
        }
        desiredVx = dirX * speedCap * factor;
        desiredVz = dirZ * speedCap * factor;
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

  private performEnemyMageTeleport(mage: Unit, threat: Unit): void {
    const isBossCaster = mage.kind === 'arcane_archmage' || mage.kind === 'rival_necromancer';
    mage.teleportCooldown = isBossCaster ? 8.5 + Math.random() * 2.5 : 6.8 + Math.random() * 2.6;

    const blinkColor =
      mage.kind === 'rival_necromancer'
        ? 0xff3864
        : mage.kind === 'arcane_archmage'
          ? 0xdf58ff
          : PALETTE.mageGlow;

    // Departure VFX
    this.spawnRingVfx(mage.x, mage.z, 1.8, blinkColor, 0.42);
    this.spawnBurstParticles(mage.x, 1.0, mage.z, blinkColor, 12, 4.8);

    // Blink 7.5–11.5m away from the threat while staying cleanly inside the arena circle!
    const awayAngle = Math.atan2(mage.z - threat.z, mage.x - threat.x) + (Math.random() - 0.5) * 1.3;
    const blinkDist = 7.5 + Math.random() * 4.0;
    let nx = mage.x + Math.cos(awayAngle) * blinkDist;
    let nz = mage.z + Math.sin(awayAngle) * blinkDist;
    const limit = this.arena.arenaRadius - mage.radius - 3.2;
    const rNow = Math.hypot(nx, nz);
    if (rNow > limit) {
      // If fleeing outward would hit the wall, blink laterally across the arena instead
      const crossAngle = Math.atan2(-mage.z, -mage.x) + (Math.random() - 0.5) * 1.2;
      nx = mage.x + Math.cos(crossAngle) * blinkDist;
      nz = mage.z + Math.sin(crossAngle) * blinkDist;
      const r2 = Math.hypot(nx, nz);
      if (r2 > limit) {
        nx = (nx / r2) * limit;
        nz = (nz / r2) * limit;
      }
    }

    mage.x = nx;
    mage.z = nz;
    mage.vx = 0;
    mage.vz = 0;
    mage.enteringArena = false;

    // Arrival VFX
    this.spawnRingVfx(mage.x, mage.z, 2.1, blinkColor, 0.48);
    this.spawnBurstParticles(mage.x, 1.0, mage.z, 0xffffff, 10, 4.4);
    this.spawnFloatText(mage.x, 2.2, mage.z, 'BLINK', '#d49eff');
    sound.playHordeTeleport();
  }

  private launchEnemyDragonFlyPounce(
    dragon: Unit,
    rawTargetX: number,
    rawTargetZ: number,
    calloutOverride?: string
  ): void {
    const dx = rawTargetX - dragon.x;
    const dz = rawTargetZ - dragon.z;
    const dist = Math.hypot(dx, dz);
    const clampedDist = Math.min(ENEMY_DRAGON_FLY_POUNCE.maxRange, Math.max(ENEMY_DRAGON_FLY_POUNCE.minRange, dist));
    let tx = dist > 0.1 ? dragon.x + (dx / dist) * clampedDist : rawTargetX;
    let tz = dist > 0.1 ? dragon.z + (dz / dist) * clampedDist : rawTargetZ;
    const clampR = this.arena.arenaRadius - 2.0;
    const tMag = Math.hypot(tx, tz);
    if (tMag > clampR) {
      tx = (tx / tMag) * clampR;
      tz = (tz / tMag) * clampR;
    }

    dragon.flyDashStartX = dragon.x;
    dragon.flyDashStartZ = dragon.z;
    dragon.flyDashTargetX = tx;
    dragon.flyDashTargetZ = tz;
    dragon.flyDashDuration = ENEMY_DRAGON_FLY_POUNCE.durationSec;
    dragon.flyDashPeakAlt = ENEMY_DRAGON_FLY_POUNCE.peakAltitude;
    dragon.flyDashTimer = ENEMY_DRAGON_FLY_POUNCE.durationSec;
    dragon.flyDashCooldown = ENEMY_DRAGON_FLY_POUNCE.cooldownSec + Math.random() * 1.8;
    dragon.flyDashHitIds = [];
    dragon.facing = Math.atan2(tx - dragon.x, tz - dragon.z);

    const el =
      dragon.kind === 'dragon_ice'
        ? 'ice'
        : dragon.kind === 'dragon_lightning'
          ? 'lightning'
          : 'fire';
    const elHex = el === 'ice' ? 0x6ec9f0 : el === 'lightning' ? 0xc094ff : 0xff5a18;
    const elCss = el === 'ice' ? '#80dcff' : el === 'lightning' ? '#cfa6ff' : '#ff8647';

    sound.playDragonRoast(el);
    this.arena.addShake(0.28);
    this.spawnRingVfx(dragon.x, dragon.z, 3.8, elHex, 0.52);
    // Landing zone danger ring so player can see where the dragon is pouncing!
    this.spawnRingVfx(tx, tz, ENEMY_DRAGON_FLY_POUNCE.impactRadius, elHex, ENEMY_DRAGON_FLY_POUNCE.durationSec);
    this.spawnBurstParticles(dragon.x, 1.6, dragon.z, elHex, 18, 6.2);
    this.spawnFloatText(dragon.x, 4.1, dragon.z, calloutOverride ?? 'DRAGON SKY-POUNCE!', elCss);
  }

  private triggerRivalHordeMagicSteal(caster: Unit): void {
    const player = this.player;
    const livingSkels = this.countAllSkeletons();
    const res = applyRivalHordeMagicSteal({
      currentSouls: this.souls,
      currentUpgradeBonus: this.campaignState.soulMeterUpgradeBonus ?? 0,
      livingSkeletonCount: livingSkels,
    });
    this.souls = res.newSouls;
    caster.rivalSoulStealCooldown = RIVAL_SOUL_STEAL_TUNING.cooldownSec;
    caster.rivalSoulCharge = (caster.rivalSoulCharge ?? 0) + Math.max(1, res.soulsStolen);
    caster.damage += res.rivalDamageBuff;

    // Visual emerald-crimson siphon beams pulling horde magic from the player & nearby skeletons!
    if (player && !player.dead) {
      this.spawnLightningArc(player.x, player.z, caster.x, caster.z, 0xff3864, true);
      this.spawnBurstParticles(player.x, 1.1, player.z, 0x56f0c8, 8, 4.2);
    }
    let siphonedSkels = 0;
    for (let i = 0; i < this.units.length && siphonedSkels < 4; i++) {
      const ally = this.units[i];
      if (!ally.dead && ally.faction === 'player' && isSkeletonKind(ally.kind)) {
        this.spawnLightningArc(ally.x, ally.z, caster.x, caster.z, 0xdf58ff, false);
        this.spawnBurstParticles(ally.x, 0.9, ally.z, 0x62e688, 4, 3.2);
        siphonedSkels++;
      }
    }
    this.spawnRingVfx(caster.x, caster.z, 3.6, 0xff3864, 0.55);
    this.spawnFloatText(caster.x, 3.1, caster.z, 'HORDE MAGIC STOLEN!', '#ff5ca8');

    if (res.upgradeBonusGain > 0) {
      this.campaignState.soulMeterUpgradeBonus = res.newUpgradeBonus;
      this.maxSouls = computeMaxSouls(this.campaignState.skeletonCap, res.newUpgradeBonus);
      if (player && !player.dead) {
        this.spawnRingVfx(player.x, player.z, 2.8, 0x56f0c8, 0.55);
        this.spawnFloatText(
          player.x,
          2.6,
          player.z,
          `SOUL METER UPGRADED! +${res.upgradeBonusGain} MAX`,
          '#6df2cf'
        );
      }
      this.callbacks.onBanner(
        `💀 RIVAL NECROMANCER SIPHONS HORDE MAGIC — SOUL METER UPGRADED (${this.maxSouls} MAX SOULS)!`
      );
    }
  }

  private castRivalNecroSpell(caster: Unit, target: Unit): void {
    const rawMaxTier = caster.rivalMaxSpellTier ?? RIVAL_NECRO_TUNING.defaultSpellTier;
    const cycle = this.omniCycleIdx++;

    // Unique Enemy Necromancer Dark Spells (alternating alongside the 4 spells the player knows!)
    if (cycle % 2 === 1) {
      const unique = pickRivalUniqueSpell(Math.floor(cycle / 2));
      caster.swingAnim = 1.0;
      caster.specialTimer = caster.isOmnikingRival
        ? 3.2
        : caster.isBoss
          ? RIVAL_NECRO_TUNING.bossSpellCooldownSec
          : RIVAL_NECRO_TUNING.acolyteSpellCooldownSec;
      const uniqueDmg = Math.max(18, Math.round(caster.damage * (rawMaxTier >= 3 ? 1.22 : 1.04)));
      this.spawnFloatText(caster.x, 3.0, caster.z, unique.name, unique.cssColor);

      if (unique.id === 'soul_rend') {
        // Unique Spell 1: Soul Rend — steals horde magic from player & upgrades the Soul Meter + dark blast!
        this.triggerRivalHordeMagicSteal(caster);
        this.spawnTelegraphAoE(
          target.x,
          target.z,
          3.8,
          1.15,
          uniqueDmg,
          'enemy',
          0xff3864,
          undefined,
          `${describeAttackerLabel(caster)}'s Soul Rend`
        );
      } else if (unique.id === 'bone_prison') {
        // Unique Spell 2: Bone Prison — ring of erupting spectral bone spires trapping the target!
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2 + this.battleElapsed * 0.4;
          this.spawnTelegraphAoE(
            target.x + Math.cos(a) * 3.6,
            target.z + Math.sin(a) * 3.6,
            2.4,
            0.95 + k * 0.08,
            Math.round(uniqueDmg * 0.85),
            'enemy',
            0xdf58ff,
            'void_rune',
            `${describeAttackerLabel(caster)}'s Bone Prison`
          );
        }
      } else if (unique.id === 'plague_nova') {
        // Unique Spell 3: Blight Miasma — toxic emerald-crimson necrosis ring around caster & target!
        this.spawnRingVfx(caster.x, caster.z, 5.8, 0x62e688, 0.65);
        for (let k = 0; k < 4; k++) {
          const a = (k / 4) * Math.PI * 2 + this.battleElapsed;
          this.spawnTelegraphAoE(
            target.x + Math.cos(a) * 4.2,
            target.z + Math.sin(a) * 4.2,
            3.2,
            1.1 + k * 0.1,
            uniqueDmg,
            'enemy',
            0x62e688,
            undefined,
            `${describeAttackerLabel(caster)}'s Blight Miasma`
          );
        }
      } else {
        // Unique Spell 4: Wraith Skull Volley — 5 homing screaming violet-crimson wraith skulls!
        const baseA = Math.atan2(target.z - caster.z, target.x - caster.x);
        for (let k = -2; k <= 2; k++) {
          const a = baseA + k * 0.22;
          this.spawnProjectile(
            caster.x + Math.cos(a) * 0.9,
            caster.z + Math.sin(a) * 0.9,
            Math.cos(a) * 14.5,
            Math.sin(a) * 14.5,
            Math.max(12, Math.round(caster.damage * 0.72)),
            'enemy',
            0xc05cff,
            0.46,
            0,
            1.5,
            3.8,
            12.0,
            null,
            undefined,
            false,
            true
          );
        }
        sound.playHordeSpell('missile', true);
      }
      return;
    }

    // Extra Move: Necrotic Soul Ring (5 crimson-emerald blasts ringing the player!)
    if ((caster.isBoss || caster.isOmnikingRival || rawMaxTier >= 2) && cycle % 6 === 4) {
      caster.swingAnim = 1.0;
      caster.specialTimer = caster.isOmnikingRival
        ? 3.2
        : caster.isBoss
          ? RIVAL_NECRO_TUNING.bossSpellCooldownSec
          : RIVAL_NECRO_TUNING.acolyteSpellCooldownSec;
      this.spawnFloatText(caster.x, 2.9, caster.z, 'NECROTIC SOUL RING!', '#ff4d6d');
      const blastDmg = Math.max(20, Math.round(caster.damage * (rawMaxTier >= 3 ? 1.24 : 1.06)));
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 + this.battleElapsed;
        this.spawnTelegraphAoE(
          target.x + Math.cos(a) * 4.4,
          target.z + Math.sin(a) * 4.4,
          3.1,
          1.02 + k * 0.09,
          blastDmg,
          'enemy',
          k % 2 === 0 ? 0xff3864 : 0x62e688,
          undefined,
          `${describeAttackerLabel(caster)}'s Necrotic Soul Ring`
        );
      }
      return;
    }

    const baseMaxTier: 1 | 2 = rawMaxTier >= 2 ? 2 : 1;
    const picked = pickRivalNecroSpell(cycle, baseMaxTier);
    const spellId = picked.spellId;
    const tier: 1 | 2 | 3 = rawMaxTier >= 3 && cycle % 2 === 1 ? 3 : picked.tier;
    const spec = getSpellTierSpec(spellId, tier);
    const tierTag = tier === 3 ? 'III' : tier === 2 ? 'II' : 'I';
    const powerScale = caster.isOmnikingRival
      ? 0.76
      : caster.isBoss
        ? RIVAL_NECRO_TUNING.bossSpellPowerScale
        : RIVAL_NECRO_TUNING.acolyteSpellPowerScale;
    const dmg = Math.max(16, Math.round(spec.baseDamage * powerScale));

    caster.swingAnim = 1.0;
    caster.specialTimer = caster.isOmnikingRival
      ? 3.3
      : caster.isBoss
        ? RIVAL_NECRO_TUNING.bossSpellCooldownSec
        : RIVAL_NECRO_TUNING.acolyteSpellCooldownSec;

    if (spellId === 'magic_missile') {
      // Rival Magic Missile (Tier I = 1 bolt, Tier II = 2 spread bolts)
      const dx = target.x - caster.x;
      const dz = target.z - caster.z;
      const baseA = Math.atan2(dz, dx);
      const bolts = spec.bolts ?? 1;
      for (let b = 0; b < bolts; b++) {
        const offset = (b - (bolts - 1) / 2) * 0.16;
        const a = baseA + offset;
        this.spawnProjectile(
          caster.x + Math.cos(a) * 0.8,
          caster.z + Math.sin(a) * 0.8,
          Math.cos(a) * 16.5,
          Math.sin(a) * 16.5,
          Math.max(11, Math.round(caster.damage * (tier === 3 ? 0.85 : tier === 2 ? 0.72 : 0.62))),
          'enemy',
          0xff3864,
          0.44,
          0,
          1.15,
          tier >= 2 ? 3.2 : 0,
          tier >= 2 ? 11.0 : 0
        );
      }
      sound.playHordeSpell('missile', true);
      this.spawnFloatText(caster.x, 2.8, caster.z, `MISSILE ${tierTag}`, '#ff5ca8');
    } else if (spellId === 'firestorm') {
      // Rival Firestorm (Tier I: 3.8m, Tier II: 5.0m, Tier III: 6.0m telegraphed inferno!)
      const radius = spec.aoeRadius ?? 3.8;
      this.spawnTelegraphAoE(
        target.x,
        target.z,
        radius,
        tier >= 2 ? 1.32 : 1.15,
        Math.round(dmg * 0.65),
        'enemy',
        0xff5a18,
        'fireball'
      );
      this.spawnFloatText(caster.x, 2.8, caster.z, `FIRESTORM ${tierTag}!`, '#ff7b29');
    } else if (spellId === 'frost_nova') {
      // Rival Blizzard Nova (Tier I: 4.2m, Tier II: 5.4m, Tier III: 6.2m chilling telegraphed frost blast!)
      const radius = Math.min(tier >= 3 ? 6.2 : 5.4, spec.aoeRadius ?? 4.2);
      this.spawnTelegraphAoE(
        target.x,
        target.z,
        radius,
        tier >= 2 ? 1.28 : 1.1,
        Math.round(dmg * 0.72),
        'enemy',
        0x6ec9f0
      );
      this.spawnFloatText(caster.x, 2.8, caster.z, `FROST NOVA ${tierTag}!`, '#7ce8ff');
    } else {
      // Rival Chain Lightning (Tier I: 4 bounces, Tier II: 6 bounces, Tier III: 8 forked bounces!)
      const maxHops = tier >= 3 ? 8 : tier === 2 ? 6 : 4;
      const visited = new Set<number>([target.id]);
      let fromX = caster.x;
      let fromZ = caster.z;
      let cur: Unit | null = target;
      sound.playHordeSpell('lightning', true);
      this.spawnFloatText(caster.x, 2.8, caster.z, `CHAIN VOLT ${tierTag}!`, '#c68aff');
      for (let hop = 0; hop < maxHops && cur && !cur.dead; hop++) {
        this.spawnLightningArc(fromX, fromZ, cur.x, cur.z, 0xc68aff, tier >= 2);
        this.spawnBurstParticles(cur.x, 0.9, cur.z, 0xc68aff, 5, 3.6);
        const hopDmg = Math.max(8, Math.round(dmg * (cur.kind === 'necromancer' ? 0.55 : 0.7) * (1 - hop * 0.08)));
        this.damageUnit(cur, hopDmg, '#cfa6ff', {
          label: `${describeAttackerLabel(caster)} Chain Lightning`,
          unitId: caster.id,
          kind: caster.kind,
        });
        fromX = cur.x;
        fromZ = cur.z;
        const nxt: Unit | undefined = this.grid
          .queryRadius(cur.x, cur.z, 6.2, [])
          .filter((n) => n.faction === 'player' && !n.dead && !visited.has(n.id))
          .sort((a, b) => Math.hypot(a.x - fromX, a.z - fromZ) - Math.hypot(b.x - fromX, b.z - fromZ))[0];
        if (nxt) {
          visited.add(nxt.id);
          cur = nxt;
        } else {
          cur = null;
        }
      }
    }
  }

  private performUnitAttack(attacker: Unit, target: Unit): void {
    attacker.attackTimer = attacker.attackCooldown;
    attacker.swingAnim = 1.0;

    if (attacker.kind === 'skeleton_archer') {
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      const hostile = attacker.faction === 'enemy' || attacker.betrayedTimer > 0;
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 16.5,
        (dz / len) * 16.5,
        attacker.damage,
        hostile ? 'enemy' : 'player',
        hostile ? 0xff3864 : PALETTE.necroGlow,
        0.34,
        0,
        0.82
      );
      if (hostile) this.tagLastProjectile(attacker, 'Arrow');
      return;
    }

    if (attacker.kind === 'skeleton_mage') {
      // Skeleton Mage throws blazing Fireballs from a distance (with fireball splash + Burn)!
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      const hostile = attacker.faction === 'enemy' || attacker.betrayedTimer > 0;
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 14.2,
        (dz / len) * 14.2,
        attacker.damage,
        hostile ? 'enemy' : 'player',
        0xff6b24,
        0.44,
        0,
        1.15,
        0,
        0,
        null,
        1.95
      );
      if (hostile) this.tagLastProjectile(attacker, 'Fireball');
      sound.playHordeSpell('fire', true);
      return;
    }

    if (attacker.kind === 'skeleton_ghost') {
      // Friendly Graveyard Skeleton Ghost hurls glowing spectral soul wisps at enemies!
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 14.5,
        (dz / len) * 14.5,
        attacker.damage,
        'player',
        0x7be8c4,
        0.34,
        0,
        0.95
      );
      return;
    }

    if (isSpiritKind(attacker.kind)) {
      const spec = getSpiritSpecByKind(attacker.kind);
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      if (spec.attackPattern === 'storm_arc') {
        // Storm Phantom: instant 3-jump chain lightning arc!
        const visited = new Set<number>([target.id]);
        let fromX = attacker.x;
        let fromZ = attacker.z;
        let cur: Unit | null = target;
        for (let hop = 0; hop < 3 && cur && !cur.dead; hop++) {
          this.spawnLightningArc(fromX, fromZ, cur.x, cur.z, spec.glowHex, false);
          this.damageUnit(cur, Math.round(attacker.damage * (1 - hop * 0.12)), spec.cssColor);
          fromX = cur.x;
          fromZ = cur.z;
          cur =
            this.grid
              .queryRadius(cur.x, cur.z, 5.4, [])
              .filter((n) => n.faction !== 'player' && !n.dead && !visited.has(n.id))
              .sort((a, b) => Math.hypot(a.x - fromX, a.z - fromZ) - Math.hypot(b.x - fromX, b.z - fromZ))[0] ?? null;
          if (cur) visited.add(cur.id);
        }
        return;
      }
      if (spec.attackPattern === 'sonic_shriek') {
        // Echo Poltergeist: echoing cavern shockwave with knockback!
        const blastR = attacker.isEmpoweredSpirit ? 3.8 : 3.0;
        this.spawnRingVfx(target.x, target.z, blastR, spec.primaryHex, 0.42);
        this.spawnBurstParticles(target.x, 0.8, target.z, spec.glowHex, 10, 4.2);
        for (const foe of this.grid.queryRadius(target.x, target.z, blastR + 1.0, [])) {
          if (foe.faction !== 'player' && !foe.dead && Math.hypot(foe.x - target.x, foe.z - target.z) <= blastR + foe.radius) {
            this.damageUnit(foe, attacker.damage, spec.cssColor);
            if (!foe.isBoss) {
              const kdx = foe.x - attacker.x;
              const kdz = foe.z - attacker.z;
              const kd = Math.max(0.1, Math.hypot(kdx, kdz));
              foe.x += (kdx / kd) * 1.9;
              foe.z += (kdz / kd) * 1.9;
              this.clampToArena(foe);
            }
          }
        }
        return;
      }
      if (spec.attackPattern === 'void_siphon') {
        // Void Apparition: seeking arcane orb + restores +1 Mana to Necromancer!
        this.mana = Math.min(this.maxMana, this.mana + (attacker.isEmpoweredSpirit ? 2 : 1));
        this.spawnProjectile(
          attacker.x,
          attacker.z,
          (dx / len) * 15.8,
          (dz / len) * 15.8,
          attacker.damage,
          'player',
          spec.primaryHex,
          0.38,
          0,
          1.15,
          5.5,
          9.5
        );
        return;
      }
      if (spec.attackPattern === 'ember_burst') {
        target.burnTimer = Math.max(target.burnTimer, 4.0);
        this.spawnProjectile(
          attacker.x,
          attacker.z,
          (dx / len) * 14.5,
          (dz / len) * 14.5,
          attacker.damage,
          'player',
          spec.primaryHex,
          0.42,
          0,
          1.05,
          0,
          0,
          null,
          attacker.isEmpoweredSpirit ? 2.8 : 2.1
        );
        return;
      }
      if (spec.attackPattern === 'frost_lance' || spec.attackPattern === 'briar_wail') {
        target.slowTimer = Math.max(target.slowTimer, 3.8);
        this.spawnProjectile(
          attacker.x,
          attacker.z,
          (dx / len) * 15.5,
          (dz / len) * 15.5,
          attacker.damage,
          'player',
          spec.primaryHex,
          0.36,
          0,
          1.05
        );
        return;
      }
      if (spec.attackPattern === 'crag_heave') {
        this.spawnProjectile(
          attacker.x,
          attacker.z,
          (dx / len) * 12.8,
          (dz / len) * 12.8,
          attacker.damage,
          'player',
          spec.primaryHex,
          0.48,
          0,
          1.0,
          0,
          0,
          null,
          attacker.isEmpoweredSpirit ? 2.6 : 1.9
        );
        return;
      }
      // Neutral Grave Wraith: piercing necrotic soul-bolt
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 15.0,
        (dz / len) * 15.0,
        attacker.damage,
        'player',
        spec.primaryHex,
        0.35,
        0,
        1.0
      );
      return;
    }

    if (attacker.kind === 'troll') {
      // Forest Troll hurls a heavy spinning throwing axe from range!
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 14.8,
        (dz / len) * 14.8,
        attacker.damage,
        'enemy',
        0xcbd4e0,
        0.48,
        0,
        1.15
      );
      this.tagLastProjectile(attacker, 'Troll Throwing Axe');
      return;
    }

    if (attacker.kind === 'monkey') {
      // Savanna Monkey hurls a quick ranged stone!
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 15.2,
        (dz / len) * 15.2,
        attacker.damage,
        'enemy',
        0xb89f74,
        0.34,
        0,
        1.0
      );
      this.tagLastProjectile(attacker, 'Monkey Hurled Stone');
      return;
    }

    if (attacker.kind === 'plains_shaman') {
      // Savanna Plains Shaman fires a golden-ochre dust bolt!
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 13.8,
        (dz / len) * 13.8,
        attacker.damage,
        'enemy',
        0xf2c86b,
        0.42,
        0,
        1.25
      );
      this.tagLastProjectile(attacker, 'Savanna Dust Bolt');
      return;
    }

    // Ranged / Caster / Flying-Ranged Thematic Biome Enemy Variants!
    const atkVariant = getBiomeVariantSpec(attacker.kind);
    if (
      atkVariant &&
      (atkVariant.archetype === 'ranged' ||
        atkVariant.archetype === 'caster' ||
        atkVariant.archetype === 'healer_caster' ||
        atkVariant.archetype === 'flyer_ranged')
    ) {
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 14.2,
        (dz / len) * 14.2,
        attacker.damage,
        'enemy',
        atkVariant.projectileColor ?? atkVariant.glowHex,
        0.4,
        0,
        1.2
      );
      this.tagLastProjectile(attacker, atkVariant.projectileLabel ?? `${atkVariant.label} Shot`);
      if (atkVariant.statusOnHit === 'burn') target.burnTimer = Math.max(target.burnTimer, 2.4);
      else if (atkVariant.statusOnHit === 'slow') target.slowTimer = Math.max(target.slowTimer, 2.2);
      else if (atkVariant.statusOnHit === 'stun') target.stunTimer = Math.max(target.stunTimer, 0.35);
      return;
    }

    if (attacker.kind === 'hydra') {
      // Three-Headed Fire Hydra spits a triple-head blazing magma fireball fan!
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const baseAngle = Math.atan2(dz, dx);
      for (const spread of [-0.22, 0, 0.22]) {
        const ang = baseAngle + spread;
        this.spawnProjectile(
          attacker.x,
          attacker.z,
          Math.cos(ang) * 10.6,
          Math.sin(ang) * 10.6,
          Math.round(attacker.damage * (spread === 0 ? 1.0 : 0.78)),
          'enemy',
          0xff5a18,
          0.66,
          0,
          1.65,
          0,
          0,
          null,
          2.1
        );
        this.tagLastProjectile(attacker, 'Hydra Fire Spit');
      }
      sound.playFirestorm();
      return;
    }

    if (attacker.kind === 'fire_elemental') {
      // Minecraft-Blaze-inspired hovering Fire Elemental shoots HUGE, SLOW, blazing fireballs at the player!
      const focusTarget = this.player && !this.player.dead ? this.player : target;
      const dx = focusTarget.x - attacker.x;
      const dz = focusTarget.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 6.2,
        (dz / len) * 6.2,
        attacker.damage,
        'enemy',
        0xff6b24,
        0.92,
        0,
        2.35,
        0,
        0,
        null,
        2.85
      );
      this.tagLastProjectile(attacker, 'Colossal Blaze Fireball');
      sound.playFirestorm();
      return;
    }

    if (attacker.kind === 'lightning_eagle') {
      // Electrical Eagle Mini-Boss unleashes forked storm lightning bolts from overhead!
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const baseAngle = Math.atan2(dz, dx);
      for (const offset of [-0.14, 0, 0.14]) {
        const ang = baseAngle + offset;
        this.spawnProjectile(
          attacker.x,
          attacker.z,
          Math.cos(ang) * 16.5,
          Math.sin(ang) * 16.5,
          Math.round(attacker.damage * (offset === 0 ? 1.0 : 0.72)),
          'enemy',
          0x8af0ff,
          0.42,
          0,
          1.15
        );
        this.tagLastProjectile(attacker, 'Storm Talon Bolt');
      }
      sound.playLightning();
      return;
    }

    if (attacker.kind === 'raccoon_king' || attacker.kind === 'ally_raccoon_king') {
      // Raccoon King (or Zombified Raccoon King Lieutenant) flings a fan volley of bandit daggers!
      const isAlly = attacker.faction === 'player';
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const baseAngle = Math.atan2(dz, dx);
      for (const offset of [-0.22, 0, 0.22]) {
        const ang = baseAngle + offset;
        this.spawnProjectile(
          attacker.x,
          attacker.z,
          Math.cos(ang) * 15.2,
          Math.sin(ang) * 15.2,
          Math.round(attacker.damage * (isAlly ? 0.88 : 0.8)),
          isAlly ? 'player' : 'enemy',
          isAlly ? PALETTE.necroGlow : 0xffd166,
          0.34,
          0,
          0.95
        );
        if (!isAlly) this.tagLastProjectile(attacker, 'Bandit Dagger');
      }
      return;
    }

    if (attacker.kind === 'imp') {
      // Forest Imp slings fast darting ember-thorn bolts from range!
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 14.0,
        (dz / len) * 14.0,
        attacker.damage,
        'enemy',
        0xff8c32,
        0.34,
        0,
        0.88
      );
      this.tagLastProjectile(attacker, 'Ember Bolt');
      return;
    }

    if (attacker.kind === 'flying_demon') {
      // Mountain Flying Demon launches scorching aerial hellbolts toward the player!
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 15.2,
        (dz / len) * 15.2,
        attacker.damage,
        'enemy',
        0xff5a18,
        0.42,
        0,
        1.1,
        0,
        0,
        null,
        1.65
      );
      this.tagLastProjectile(attacker, 'Hellbolt');
      return;
    }

    if (attacker.kind === 'rival_necromancer') {
      // Basic Rival Necromancer bolt (Tier I necrotic missile between main spells)
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 15.8,
        (dz / len) * 15.8,
        Math.round(attacker.damage * 0.7),
        'enemy',
        0xff3864,
        0.4,
        0,
        1.0
      );
      this.tagLastProjectile(attacker, 'Dark Bolt');
      return;
    }

    if (attacker.kind === 'skeleton_healer') {
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      const betrayed = attacker.betrayedTimer > 0;
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 13.5,
        (dz / len) * 13.5,
        attacker.damage,
        betrayed ? 'enemy' : 'player',
        betrayed ? 0xff2e68 : PALETTE.soulCyan,
        0.38,
        0,
        0.85
      );
      if (betrayed) this.tagLastProjectile(attacker, 'Hex Bolt');
      return;
    }

    // Cultist Mage Apprentices: cast basic versions of the PC's Fire, Ice, and Lightning spells!
    // When betrayed by Arcane Uprising, their spells turn crimson and target loyal player forces!
    if (attacker.kind === 'apprentice_fire') {
      const betrayed = attacker.betrayedTimer > 0;
      const radius = 2.7;
      const spellDmg = Math.round(
        attacker.damage * (betrayed ? 0.65 : (this.campaignState?.spellPower ?? 1))
      );
      this.spawnRingVfx(target.x, target.z, radius, betrayed ? 0xff2e68 : 0xe8612c, 0.45);
      this.spawnFirePillarVfx(target.x, target.z, radius * 0.42, betrayed ? 0xff3864 : 0xff6b24, 3.2);
      this.spawnBurstParticles(target.x, 0.45, target.z, betrayed ? 0xff4d88 : 0xff7b29, 12, 4.8);
      sound.playHordeSpell('fire', true);
      const hits = this.grid.queryRadius(target.x, target.z, radius + 1.2, []);
      for (const foe of hits) {
        const validFoe = betrayed
          ? foe.faction === 'player' && foe.betrayedTimer <= 0
          : foe.faction !== 'player';
        if (validFoe && !foe.dead && Math.hypot(foe.x - target.x, foe.z - target.z) <= radius + foe.radius) {
          foe.burnTimer = Math.max(foe.burnTimer, 3.0);
          this.damageUnit(
            foe,
            spellDmg,
            betrayed ? '#ff5ca8' : '#ff8647',
            betrayed
              ? { label: `${describeAttackerLabel(attacker)} Firestorm`, unitId: attacker.id, kind: attacker.kind }
              : undefined
          );
        }
      }
      return;
    }

    if (attacker.kind === 'apprentice_ice') {
      const betrayed = attacker.betrayedTimer > 0;
      const radius = 3.0;
      const spellDmg = Math.round(
        attacker.damage * (betrayed ? 0.65 : (this.campaignState?.spellPower ?? 1))
      );
      const fxCol = betrayed ? 0xff4d88 : 0x6ec9f0;
      this.spawnRingVfx(target.x, target.z, radius, fxCol, 0.48);
      this.spawnBurstParticles(target.x, 0.45, target.z, betrayed ? 0xff7aa8 : 0x8ce8ff, 12, 4.0);
      this.spawnLingeringBlizzard(
        target.x,
        target.z,
        radius * 0.9,
        2.2,
        Math.max(8, Math.round(spellDmg * 0.28)),
        betrayed ? 2.2 : 3.2,
        fxCol,
        betrayed
      );
      sound.playHordeSpell('ice', true);
      const hits = this.grid.queryRadius(target.x, target.z, radius + 1.2, []);
      for (const foe of hits) {
        const validFoe = betrayed
          ? foe.faction === 'player' && foe.betrayedTimer <= 0
          : foe.faction !== 'player';
        if (validFoe && !foe.dead && Math.hypot(foe.x - target.x, foe.z - target.z) <= radius + foe.radius) {
          foe.slowTimer = Math.max(foe.slowTimer, betrayed ? 2.2 : 3.5);
          this.damageUnit(
            foe,
            spellDmg,
            betrayed ? '#ff6ba6' : '#80dcff',
            betrayed
              ? { label: `${describeAttackerLabel(attacker)} Blizzard`, unitId: attacker.id, kind: attacker.kind }
              : undefined
          );
        }
      }
      return;
    }

    if (attacker.kind === 'apprentice_lightning') {
      const betrayed = attacker.betrayedTimer > 0;
      const spellDmg = Math.round(
        attacker.damage * (betrayed ? 0.65 : (this.campaignState?.spellPower ?? 1))
      );
      const arcHex = betrayed ? 0xff4d88 : 0x8af0ff;
      const arcCss = betrayed ? '#ff5ca8' : '#8af0ff';
      const visited = new Set<number>([target.id]);
      let fromX = attacker.x;
      let fromZ = attacker.z;
      let cur: Unit | null = target;
      sound.playHordeSpell('lightning', true);
      for (let hop = 0; hop < 4 && cur && !cur.dead; hop++) {
        this.spawnLightningArc(fromX, fromZ, cur.x, cur.z, arcHex, false);
        this.spawnBurstParticles(cur.x, 0.85, cur.z, arcHex, 5, 3.2);
        this.damageUnit(
          cur,
          Math.round(spellDmg * (1 - hop * 0.08)),
          arcCss,
          betrayed
            ? { label: `${describeAttackerLabel(attacker)} Chain Lightning`, unitId: attacker.id, kind: attacker.kind }
            : undefined
        );
        fromX = cur.x;
        fromZ = cur.z;
        const nxt: Unit | undefined = this.grid
          .queryRadius(cur.x, cur.z, 5.6, [])
          .filter((n) => {
            const validHop = betrayed
              ? n.faction === 'player' && n.betrayedTimer <= 0
              : n.faction !== 'player';
            return validHop && !n.dead && !visited.has(n.id);
          })
          .sort((a, b) => Math.hypot(a.x - fromX, a.z - fromZ) - Math.hypot(b.x - fromX, b.z - fromZ))[0];
        if (nxt) {
          visited.add(nxt.id);
          cur = nxt;
        } else {
          cur = null;
        }
      }
      return;
    }

    if (attacker.kind === 'mage' || attacker.kind === 'arcane_archmage') {
      // Telegraphed arcane AoE spell zone (wider & deadlier for Rare Archmage!)
      this.spawnTelegraphAoE(
        target.x,
        target.z,
        attacker.kind === 'arcane_archmage' ? 3.1 : 2.3,
        attacker.kind === 'arcane_archmage' ? 0.95 : 1.05,
        attacker.damage,
        'enemy',
        attacker.kind === 'arcane_archmage' ? 0xdf58ff : PALETTE.mageGlow
      );
      return;
    }

    if (attacker.kind === 'archer') {
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 14.5,
        (dz / len) * 14.5,
        attacker.damage,
        'enemy',
        0xd9c28c,
        0.34,
        0,
        0.8
      );
      this.tagLastProjectile(attacker, 'Arrow');
      return;
    }

    if (attacker.kind === 'crossbowman') {
      // Heavy piercing iron bolt
      const dx = target.x - attacker.x;
      const dz = target.z - attacker.z;
      const len = Math.max(0.01, Math.hypot(dx, dz));
      this.spawnProjectile(
        attacker.x,
        attacker.z,
        (dx / len) * 18.5,
        (dz / len) * 18.5,
        attacker.damage,
        'enemy',
        0xffd27a,
        0.38,
        1,
        0.95
      );
      this.tagLastProjectile(attacker, 'Bolt');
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
      this.tagLastProjectile(attacker, 'Radiant Bolt');
      return;
    }

    // Melee strike (Skeleton Warriors deal bonus charged strike damage at the end of a Charge!)
    let meleeDamage = attacker.damage;
    let charged = false;
    if ((attacker.chargeTimer ?? 0) > 0) {
      meleeDamage = Math.round(attacker.damage * 1.35);
      attacker.chargeTimer = 0;
      charged = true;
      this.spawnBurstParticles(target.x, 0.9, target.z, attacker.faction === 'enemy' ? 0xff4d6d : 0xffe484, 7, 4.2);
    }
    const attackerName = describeAttackerLabel(attacker);
    this.damageUnit(target, meleeDamage, undefined, {
      label: charged ? `${attackerName} Charge` : attackerName,
      unitId: attacker.id,
      kind: attacker.kind,
    });

    // Blood Golem vampiric life-leech
    if (attacker.kind === 'golem_blood') {
      const leech = Math.round(attacker.damage * 0.35);
      attacker.hp = Math.min(attacker.maxHp, attacker.hp + leech);
      this.spawnBurstParticles(attacker.x, 1.1, attacker.z, PALETTE.bloodGlow, 4, 2.4);
    }

    // Friendly cleave for Armored Skeletal Brutes, Harvested Undead Dragons, Squirrel Kings & Zombified Kings!
    if (
      attacker.kind === 'skeleton_brute' ||
      attacker.kind === 'ally_dragon_fire' ||
      attacker.kind === 'ally_dragon_ice' ||
      attacker.kind === 'ally_dragon_lightning' ||
      attacker.kind === 'ally_squirrel_king' ||
      isAllyZombieKingKind(attacker.kind)
    ) {
      const isDragon = attacker.kind !== 'skeleton_brute';
      const cleaveR = isDragon ? 2.9 : 1.85;
      const cleave = this.grid.queryRadius(target.x, target.z, cleaveR, []);
      const betrayed = attacker.betrayedTimer > 0;
      for (const c of cleave) {
        const validCleaveTarget = betrayed
          ? c.faction === 'player' && c.betrayedTimer <= 0
          : c.faction !== 'player';
        if (validCleaveTarget && c.id !== target.id && c.id !== attacker.id && !c.dead) {
          this.damageUnit(c, Math.round(attacker.damage * (isDragon ? 0.6 : 0.52)), undefined, {
            label: `${attackerName} Cleave`,
            unitId: attacker.id,
            kind: attacker.kind,
          });
        }
      }
      if (isDragon) this.arena.addShake(0.14);
    }

    // Hill Giant King (Boss & Recruited Ally): EVERY melee club swing sweeps across a wide frontal cone!
    if (attacker.kind === 'hill_giant_king' || attacker.kind === 'ally_hill_giant_king') {
      const isAllyGiant = attacker.faction === 'player' || attacker.kind === 'ally_hill_giant_king';
      const meleeConeRange = isAllyGiant ? 5.8 : 6.4;
      const facing = Math.atan2(target.x - attacker.x, target.z - attacker.z);
      attacker.facing = facing;
      this.vfx.spawnClubSweepConeVfx(
        attacker.x,
        attacker.z,
        facing,
        meleeConeRange,
        HILL_GIANT_CLUB_CONE.halfAngleRad,
        isAllyGiant ? PALETTE.necroGlow : 0xd8be8c,
        isAllyGiant ? 0x456b58 : 0x7c6f5e
      );
      const coneHits = this.grid.queryRadius(attacker.x, attacker.z, meleeConeRange + 1.4, []);
      for (const c of coneHits) {
        if (c.id === target.id || c.id === attacker.id || c.dead) continue;
        const canHit = isAllyGiant ? c.faction !== 'player' : c.faction === 'player';
        if (
          canHit &&
          isTargetInClubCone(
            attacker.x,
            attacker.z,
            facing,
            c.x,
            c.z,
            c.radius,
            meleeConeRange,
            HILL_GIANT_CLUB_CONE.halfAngleRad
          )
        ) {
          this.damageUnit(c, Math.round(attacker.damage * 0.78), undefined, {
            label: `${attackerName} Club Cone Cleave`,
            unitId: attacker.id,
            kind: attacker.kind,
          });
        }
      }
      this.arena.addShake(isAllyGiant ? 0.16 : 0.24);
    }

    // Apply Biome Variant melee status effects (burn/slow/stun) + Hellhound burn!
    const meleeVariant = getBiomeVariantSpec(attacker.kind);
    if (meleeVariant?.statusOnHit === 'burn' || attacker.kind === 'hell_hound') {
      target.burnTimer = Math.max(target.burnTimer, 2.6);
    } else if (meleeVariant?.statusOnHit === 'slow') {
      target.slowTimer = Math.max(target.slowTimer, 2.4);
    } else if (meleeVariant?.statusOnHit === 'stun' && target.kind !== 'necromancer') {
      target.stunTimer = Math.max(target.stunTimer, 0.45);
    }

    // Heavy cleave for Elite Giants, Ogres, Forest Bears, Bear King, Polar Bear, Yeti, Squirrel King, Dragons, Champions, Kings, Earth Elemental, Arch-Demon & Heavy Biome Variants
    if (
      attacker.kind === 'giant' ||
      attacker.kind === 'ogre' ||
      attacker.kind === 'two_headed_ogre' ||
      attacker.kind === 'goblin_king' ||
      attacker.kind === 'lion_king' ||
      attacker.kind === 'elephant' ||
      attacker.kind === 'earth_elemental' ||
      attacker.kind === 'abyssal_demon' ||
      meleeVariant?.visualStyle === 'golem_colossus' ||
      meleeVariant?.visualStyle === 'knight_heavy' ||
      attacker.kind === 'bear' ||
      attacker.kind === 'bear_king' ||
      attacker.kind === 'polar_bear' ||
      attacker.kind === 'yeti' ||
      attacker.kind === 'squirrel_king' ||
      attacker.kind === 'champion' ||
      attacker.kind === 'dragon_fire' ||
      attacker.kind === 'dragon_ice' ||
      attacker.kind === 'dragon_lightning' ||
      attacker.kind === 'king' ||
      attacker.kind === 'king_fire' ||
      attacker.kind === 'king_ice' ||
      attacker.kind === 'king_lightning' ||
      attacker.kind === 'omniking'
    ) {
      const cleaveR =
        attacker.kind === 'omniking'
          ? BOSS_ATTACK_TUNING.omniking.cleaveRadius
          : attacker.kind === 'king' ||
              attacker.kind === 'king_fire' ||
              attacker.kind === 'king_ice' ||
              attacker.kind === 'king_lightning'
            ? BOSS_ATTACK_TUNING.king.cleaveRadius
            : isDragonBossKind(attacker.kind)
              ? BOSS_ATTACK_TUNING.dragon.cleaveRadius
              : attacker.kind === 'champion' || attacker.kind === 'squirrel_king'
                ? BOSS_ATTACK_TUNING.champion.cleaveRadius
                : 2.3;
      const cleave = this.grid.queryRadius(target.x, target.z, cleaveR, []);
      const loneBear = attacker.kind === 'bear' && this.countKind('bear') <= 1;
      const isThreeWay = loneBear || attacker.isRogueDragon === true;
      for (const c of cleave) {
        if (c.id === target.id || c.id === attacker.id || c.dead) continue;
        const canHit = isThreeWay
          ? c.faction === 'player' || c.faction === 'enemy'
          : c.faction === 'player';
        if (canHit) {
          if (attacker.kind === 'yeti' || attacker.kind === 'polar_bear') {
            c.slowTimer = Math.max(c.slowTimer, 2.8);
          }
          this.damageUnit(c, Math.round(attacker.damage * 0.58), undefined, {
            label: `${attackerName} Cleave`,
            unitId: attacker.id,
            kind: attacker.kind,
          });
        }
      }
      this.arena.addShake(attacker.kind === 'omniking' ? 0.24 : 0.14);
    }
  }

  private captureDeathReplayFrame(playerDead = false): DeathReplayFrame {
    const p = this.player;
    const px = p?.x ?? 0;
    const pz = p?.z ?? 0;
    const r = DEATH_REPLAY_CONFIG.captureRadius;

    const units: DeathReplayFrame['units'] = [];
    for (let i = 0; i < this.units.length; i++) {
      const u = this.units[i];
      if (u.dead || u.kind === 'necromancer') continue;
      if (Math.abs(u.x - px) > r || Math.abs(u.z - pz) > r) continue;
      units.push({
        id: u.id,
        x: +u.x.toFixed(2),
        z: +u.z.toFixed(2),
        kind: u.kind,
        faction: u.faction,
        radius: u.radius,
        hpRatio: Math.max(0, Math.min(1, u.hp / Math.max(1, u.maxHp))),
        isBoss: Boolean(u.isBoss),
        betrayed: u.betrayedTimer > 0,
      });
    }

    const projectiles: DeathReplayFrame['projectiles'] = [];
    for (let i = 0; i < this.projectiles.length; i++) {
      const pr = this.projectiles[i];
      if (Math.abs(pr.x - px) > r || Math.abs(pr.z - pz) > r) continue;
      projectiles.push({
        x: +pr.x.toFixed(2),
        z: +pr.z.toFixed(2),
        color: pr.color,
        hostile: pr.faction !== 'player',
      });
    }

    const hazards = this.hazards
      .getActiveTelegraphsSnapshot()
      .filter((h) => Math.abs(h.x - px) <= r + h.radius && Math.abs(h.z - pz) <= r + h.radius)
      .map((h) => ({
        x: +h.x.toFixed(2),
        z: +h.z.toFixed(2),
        radius: +h.radius.toFixed(2),
        progress: +h.progress.toFixed(2),
        color: h.color,
      }));

    return {
      t: this.battleElapsed,
      playerX: +px.toFixed(2),
      playerZ: +pz.toFixed(2),
      playerHp: playerDead ? 0 : Math.max(0, Math.ceil(p?.hp ?? 0)),
      playerMaxHp: Math.max(1, Math.round(p?.maxHp ?? 160)),
      shieldHp: this.shieldHp > 0 ? Math.max(0, Math.ceil(this.shieldHp)) : 0,
      playerHitFlash: (p?.hitFlash ?? 0) > 0.01,
      playerDead,
      units,
      projectiles,
      hazards,
    };
  }

  private finalizeDeathReplay(causeReason: string, fallbackKiller?: string): DeathReplayData {
    const waveLabel =
      this.campaignState.mode === 'skirmish'
        ? `Skirmish Wave ${Math.max(1, this.waveIndex)}`
        : this.bossSpawned
          ? 'Boss Wave'
          : `Wave ${Math.max(1, this.waveIndex)} / ${Math.max(1, this.totalWaves)}`;
    return this.deathReplay.finalize({
      playerName: this.getPlayerName(),
      deathTimeSec: this.battleElapsed,
      townName: this.activeNode?.name ?? this.campaignState.activeRegionName ?? 'The Frontier',
      townTheme: this.activeNode?.townTheme ?? this.skirmishLevel?.theme ?? 'neutral',
      waveLabel,
      realmLevel: this.campaignState.realmLevel,
      skeletonsRemaining: this.countAllSkeletons(),
      causeReason,
      fallbackKiller,
      finalFrame: this.captureDeathReplayFrame(true),
    });
  }

  private damageUnit(
    target: Unit,
    rawDamage: number,
    colorOverride?: string,
    source?: { label: string; unitId?: number; kind?: UnitKind }
  ): void {
    if (target.dead || this.battleEnded) return;
    if (target.kind === 'necromancer' && this.teleportInvulnTimer > 0) return;

    const isPlayer = target.kind === 'necromancer';
    const hpBefore = target.hp;
    let blockedAmt = 0;

    // Hard safety cap: NO single boss hit may deal more damage than the player's full health!
    const sourceUnit = source?.unitId !== undefined ? this.unitMap.get(source.unitId) : undefined;
    const fromBoss =
      isPlayer &&
      isBossDamageSource({
        label: source?.label,
        kind: source?.kind ?? sourceUnit?.kind,
        isBoss: Boolean(sourceUnit?.isBoss || sourceUnit?.isRoyalRetinueBoss),
      });
    if (fromBoss) {
      rawDamage = capBossHitDamageToPlayer(rawDamage, target.maxHp, true);
    }

    // Bone shield absorbs damage for Necromancer until broken
    if (isPlayer && this.shieldHp > 0) {
      const res = applyDamageToBoneShield(this.shieldHp, rawDamage);
      blockedAmt = Math.round(res.absorbed);
      this.shieldHp = res.shieldHpAfter;
      rawDamage = res.remainingDamage;
      if (res.broke) {
        this.shieldActiveTimer = 0;
        this.arena.shieldGroup.visible = false;
        this.vfx.spawnBurstParticles(target.x, 1.1, target.z, 0x9df5dc, 12, 4.6);
        this.spawnFloatText(target.x, 2.2, target.z, 'SHIELD BROKEN!', '#ffb37a');
      } else {
        this.spawnFloatText(target.x, 2.0, target.z, 'BLOCKED', '#7be8c4');
      }
      if (rawDamage <= 0) {
        this.deathReplay.recordHit({
          t: this.battleElapsed,
          damage: 0,
          blocked: blockedAmt,
          hpBefore,
          hpAfter: target.hp,
          sourceLabel: source?.label ?? 'Enemy Attack',
          sourceUnitId: source?.unitId,
          sourceKind: source?.kind,
          fatal: false,
          x: target.x,
          z: target.z,
        });
        return;
      }
    }

    // Firestorm Burn debuff amplifies all incoming damage by +20%!
    if (target.burnTimer > 0 && target.faction !== 'player') {
      rawDamage *= 1.2;
    }

    // Friendly undead horde resilience: reduce incoming hits & prevent one-shot AoE wipes
    const isHordeMinion = target.faction === 'player' && !isPlayer;
    if (isHordeMinion) {
      rawDamage = applyHordeIncomingDamageMitigation(rawDamage, target.maxHp, true);
    }

    let dmg = Math.max(1, Math.round(rawDamage - target.armor * 0.55));
    if (fromBoss) {
      dmg = capBossHitDamageToPlayer(dmg, target.maxHp, true);
    }
    target.hp -= dmg;
    target.hitFlash = 0.14;

    if (isPlayer) {
      this.deathReplay.recordHit({
        t: this.battleElapsed,
        damage: dmg,
        blocked: blockedAmt,
        hpBefore,
        hpAfter: Math.max(0, target.hp),
        sourceLabel: source?.label ?? 'Enemy Attack',
        sourceUnitId: source?.unitId,
        sourceKind: source?.kind,
        fatal: target.hp <= 0,
        x: target.x,
        z: target.z,
      });
    }

    if (target.faction !== 'player' && this.campaignState) {
      this.campaignState.totalDamageDealt += dmg;
    }

    if (target.faction !== 'player' || isPlayer) {
      const col = colorOverride ?? (isPlayer ? '#ff4d4d' : '#f0e2c6');
      this.spawnFloatText(
        target.x + (Math.random() - 0.5) * 0.4,
        1.6 * target.rig.root.scale.y,
        target.z,
        `${dmg}`,
        col
      );
    }

    if (target.hp <= 0) {
      this.killUnit(target, source?.label);
    }
  }

  private killUnit(u: Unit, killerLabel?: string): void {
    if (u.dead) return;
    u.dead = true;

    if (u.kind === 'necromancer') {
      const heroName = this.getPlayerName();
      const reason = killerLabel
        ? `${heroName} was slain by ${killerLabel}. The horde crumbles to dust.`
        : `${heroName} has fallen in battle. The horde crumbles to dust.`;
      this.startPlayerDeathScene(reason, killerLabel);
      return;
    }

    if (u.faction === 'enemy' || u.faction === 'wild') {
      this.campaignState.totalKills++;
      this.battleKills++;
      this.spawnBurstParticles(
        u.x,
        u.isFlying ? (u.flyHeight ?? 1.6) : 0.6,
        u.z,
        u.kind === 'chicken' ? 0xf5f0e6 : u.faction === 'wild' ? 0xd98632 : 0x8f1d21,
        u.kind === 'chicken' ? 14 : 9,
        4.2
      );
      if (u.kind === 'chicken') {
        this.spawnFloatText(u.x, 1.8, u.z, 'BAWK!', '#fff3d1');
      }

      // Stolen Gold drops for the Dark Market!
      if (this.campaignState.mode !== 'skirmish') {
        let goldGain = 0;
        let goldLabel = '';
        if (u.kind === 'bear') {
          goldGain = 25;
          goldLabel = '+25g BEAR BOUNTY';
          sound.playCoin();
        } else if (u.isRogueDragon) {
          goldGain = ROGUE_DRAGON_TUNING.goldBounty;
          goldLabel = `+${ROGUE_DRAGON_TUNING.goldBounty}g APEX DRAGON!`;
          this.campaignState.dragonsSlain++;
          sound.playCoin();
        } else if (u.kind === 'rival_necromancer' && !u.isBoss) {
          if (u.isOmnikingRival) {
            const st = (u.omnikingRivalStage ?? this.omnikingStage) as OmnikingStageNumber;
            const sc = computeOmnikingRivalScaling(st);
            goldGain = sc.goldBounty;
            goldLabel = `+${sc.goldBounty}g RIVAL VANQUISHED!`;
            this.omnikingRivalUnit = null;
          } else {
            goldGain = 30;
            goldLabel = '+30g RIVAL NECRO!';
          }
          sound.playCoin();
        } else if (u.isRoyalRetinueBoss || u.isRoyalRetinueEscort) {
          this.royalRetinueRemaining = Math.max(0, this.royalRetinueRemaining - 1);
          if (u.isRoyalRetinueBoss && this.royalRetinueRemaining > 0) {
            this.royalRetinueBossUnit = null;
            this.spawnBurstParticles(u.x, 1.4, u.z, 0xffd166, 20, 6.2);
            this.callbacks.onBanner('👑 ROYAL KNIGHT COMMANDER SLAIN — FINISH THE ESCORTS FOR 500G!');
          }
          if (this.royalRetinueActive && this.royalRetinueRemaining <= 0) {
            this.royalRetinueActive = false;
            this.royalRetinueBossUnit = null;
            this.royalRetinueEscorts = [];
            goldGain = ROYAL_RETINUE_TUNING.rewardGold;
            goldLabel = `+${ROYAL_RETINUE_TUNING.rewardGold}G ROYAL TREASURY!`;
            this.campaignState.royalGold = Math.max(
              0,
              this.campaignState.royalGold - ROYAL_RETINUE_TUNING.poolReliefOnDefeat
            );
            this.arena.addShake(0.42);
            this.spawnRingVfx(u.x, u.z, 5.8, 0xffd166, 0.75);
            this.spawnBurstParticles(u.x, 1.5, u.z, 0xffd166, 32, 7.6);
            sound.playCoin();
            this.callbacks.onBanner(
              `👑 ROYAL RETINUE VANQUISHED — +${ROYAL_RETINUE_TUNING.rewardGold}G PLUNDERED!`
            );
          }
        } else if (u.kind === 'champion' && !u.isBoss) {
          // Royal Bounty Hunter slain: steals 50g & cuts Royal Gold Pool!
          goldGain = 50;
          this.campaignState.royalGold = Math.max(0, this.campaignState.royalGold - 6);
          goldLabel = '+50g · -6% POOL';
          sound.playCoin();
        } else if (u.kind === 'earth_elemental') {
          goldGain = EARTH_ELEMENTAL_TUNING.killGoldBonus;
          goldLabel = `+${goldGain}g RARE TITAN BOUNTY`;
          this.spawnBurstParticles(u.x, 1.5, u.z, 0xffd166, 20, 6.2);
          sound.playCoin();
          this.callbacks.onBanner(`🪨 GIANT EARTH ELEMENTAL SHATTERED! (+${goldGain}g)`);
        } else if (u.isArcanePortalDemon || u.kind === 'abyssal_demon') {
          goldGain = ARCANE_DEMON_PORTAL_TUNING.killGoldReward;
          goldLabel = `+${goldGain}g ABYSSAL SPOILS!`;
          this.souls = Math.min(this.maxSouls, this.souls + ARCANE_DEMON_PORTAL_TUNING.killSoulReward);
          if (this.player && !this.player.dead) {
            this.player.hp = Math.min(
              this.player.maxHp,
              this.player.hp + Math.round(this.player.maxHp * ARCANE_DEMON_PORTAL_TUNING.killHealRatio)
            );
            this.mana = this.maxMana;
          }
          if (this.arcaneDemonBossUnit?.id === u.id) {
            this.arcaneDemonBossUnit = null;
          }
          this.arena.addShake(0.65);
          this.spawnRingVfx(u.x, u.z, 7.2, 0xff4757, 0.8);
          this.spawnBurstParticles(u.x, 1.8, u.z, 0xffd166, 28, 7.6);
          sound.playCoin();
          this.callbacks.onBanner(
            `🔥 ABYSSAL ARCH-DEMON VANQUISHED! +${goldGain}g · +${ARCANE_DEMON_PORTAL_TUNING.killSoulReward} SOULS · CHOOSE YOUR POWERFUL REWARD!`
          );
          this.callbacks.onAbyssalDemonSlain?.(u.bossName ?? 'Malgrath, Abyssal Riftlord');
        } else if (u.kind === 'giant') {
          goldGain = 15;
          goldLabel = '+15g';
        } else if (u.kind === 'chicken') {
          goldGain = 2;
        } else if (u.isBoss) {
          goldGain = computeBossKillGoldReward(u.kind);
          goldLabel = `+${goldGain}g BOSS BOUNTY`;
          this.spawnBurstParticles(u.x, 1.3, u.z, 0xffd166, 16, 5.6);
          sound.playCoin();
        } else if (Math.random() < 0.18) {
          goldGain = 2;
        }
        if (goldGain > 0) {
          this.campaignState.stolenGold += goldGain;
          if (goldLabel) {
            this.spawnFloatText(u.x, 2.3, u.z, goldLabel, '#ffd166');
          }
        }
      }

      if (u.kind === 'arcane_archmage') {
        // Slaying the Rare Archmage instantly frees any betrayed skeletons & lieutenants!
        for (const ally of this.units) {
          if (ally.betrayedTimer > 0) {
            ally.betrayedTimer = 0;
            ally.targetId = null;
          }
        }
        // Also disperse any cursed hostile blizzard zones left by betrayed apprentices
        for (let zi = this.lingeringZones.length - 1; zi >= 0; zi--) {
          if (this.lingeringZones[zi].hostile) {
            this.arena.scene.remove(this.lingeringZones[zi].mesh);
            this.lingeringZones.splice(zi, 1);
          }
        }
        this.callbacks.onBanner('👁 ARCHMAGE SLAIN — UPRISING BROKEN!');
      }

      // Only wandering Bear Kings & Raccoon Kings (non-boss mini-bosses) auto-zombify on kill;
      // Squirrel Kings and all Sovereign Kings/Bosses ONLY join the horde if chosen as a post-battle reward!
      if (shouldAutoZombifyKingOnKill(u.kind, Boolean(u.isBoss))) {
        this.raiseZombifiedKingLieutenant(u);
      }

      // Slain Forest Spiders can immediately rise as Zombified Spiders joining the player's horde!
      if (shouldZombifySpiderOnKill(u.kind) && this.countKind('ally_spider') < 8) {
        const clampR = Math.max(2, this.arena.arenaRadius - 2.0);
        const distU = Math.hypot(u.x, u.z);
        const sx = distU > clampR ? (u.x / distU) * clampR : u.x;
        const sz = distU > clampR ? (u.z / distU) * clampR : u.z;
        const zSpider = this.spawnUnit('ally_spider', 'player', sx, sz);
        const hordeScale = computePlayerHordeScaling({
          isCampaign: this.campaignState.mode === 'campaign',
          realmLevel: this.campaignState.realmLevel,
          nodeTier: this.activeNode?.tier ?? 0,
          skirmishWave: this.waveIndex,
        });
        zSpider.maxHp = Math.round(zSpider.maxHp * hordeScale.hpMult);
        zSpider.hp = zSpider.maxHp;
        zSpider.damage = Math.round(zSpider.damage * hordeScale.dmgMult);
        zSpider.armor += hordeScale.bonusArmor;
        this.spawnRingVfx(sx, sz, 1.9, PALETTE.necroGlow, 0.48);
        this.spawnBurstParticles(sx, 0.7, sz, PALETTE.necroGlow, 10, 4.2);
        this.spawnFloatText(sx, 1.8, sz, '🕷 ZOMBIE SPIDER!', '#78e08f');
      }

      // Drop collectible 3D Enemy Soul pickup graded basic < elite < miniboss < boss & themed to character!
      const soulSpec = getEnemySoulDropSpec(u.kind, u.isBoss);
      this.spawnEnemySoulDrop(u.x, u.z, soulSpec);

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

      if (u.isBoss && !u.isArcanePortalDemon) {
        if (u.kind === 'dragon_fire' || u.kind === 'dragon_ice' || u.kind === 'dragon_lightning') {
          this.campaignState.dragonsSlain++;
        }
        telemetry.log('boss_kill', {
          bossKind: u.kind,
          bossName: u.bossName ?? 'Boss',
          timeToKillSec: +(this.battleElapsed - this.bossSpawnedAtSec).toFixed(1),
          realmLevel: this.campaignState.realmLevel,
        });
        const bossGold = computeBossKillGoldReward(u.kind);
        this.callbacks.onBanner(
          `${u.bossName?.toUpperCase() ?? 'CHAMPION'} VANQUISHED!${this.campaignState.mode !== 'skirmish' ? ` (+${bossGold}G)` : ''}`
        );
        if (this.campaignState.mode !== 'skirmish') {
          this.startBossDeathScene(u);
        } else {
          this.arena.addShake(0.5);
          this.spawnBurstParticles(u.x, 1.2, u.z, PALETTE.kingGold, 28, 7.5);
          // Endless Milestone Boss slain: open walk-through Necrotic Teleport Portal + ~20s Victory Breather + 1-of-3 Boon!
          const px = Math.max(-(this.arena.arenaRadius - 6), Math.min(this.arena.arenaRadius - 6, u.x));
          const pz = Math.max(-(this.arena.arenaRadius - 6), Math.min(this.arena.arenaRadius - 6, u.z));
          this.spawnEndlessPortal(px, pz);
          this.endlessBreatherTimer = 20.0;
          this.callbacks.onEndlessMilestoneBoon?.(
            this.campaignState.endlessFloor ?? 1,
            u.bossName ?? 'Endless Boss',
            this.skirmishLevel?.theme ?? 'neutral'
          );
        }
      } else if (u.kind === 'bear') {
        this.arena.addShake(0.32);
        this.callbacks.onBanner('DIRE FOREST BEAR SLAIN — +25g!');
      }
    } else {
      // Fire Cinder Wraith death ignition burst!
      if (u.kind === 'spirit_fire') {
        const burstR = u.isEmpoweredSpirit ? 4.4 : 3.4;
        this.spawnRingVfx(u.x, u.z, burstR, 0xff6b24, 0.45);
        this.spawnBurstParticles(u.x, 1.0, u.z, 0xff8a47, 16, 5.5);
        for (const foe of this.grid.queryRadius(u.x, u.z, burstR + 1.0, [])) {
          if (foe.faction !== 'player' && !foe.dead && Math.hypot(foe.x - u.x, foe.z - u.z) <= burstR + foe.radius) {
            foe.burnTimer = Math.max(foe.burnTimer, 4.5);
            this.damageUnit(foe, Math.round(u.damage * 1.4), '#ff8a47');
          }
        }
      }
      // Track fallen Lieutenants so Healers with Command Rank 3 Ultimate can revive them!
      if (
        u.golemVariant ||
        u.allyDragonElement ||
        u.apprenticeElement ||
        u.kind === 'ally_squirrel_king' ||
        isAllyZombieKingKind(u.kind)
      ) {
        this.fallenLieutenants.push({
          kind: u.kind,
          name:
            u.allyDragonName ??
            u.allySquirrelKingName ??
            u.allyZombieKingName ??
            u.apprenticeName ??
            (u.golemVariant === 'clay'
              ? 'Clay Colossus'
              : u.golemVariant === 'stone'
                ? 'Stone Monolith'
                : 'Blood Reaver'),
          maxHp: u.maxHp,
          damage: u.damage,
          golemVariant: u.golemVariant,
          golemInfusion: u.golemInfusion,
          allyDragonElement: u.allyDragonElement,
          allySquirrelKingName: u.allySquirrelKingName,
          allySquirrelSwarmSize: u.allySquirrelSwarmSize,
          allyZombieKingKind: u.allyZombieKingKind,
          allyZombieKingName: u.allyZombieKingName,
          apprenticeElement: u.apprenticeElement,
        });
      }
      // Friendly skeleton / lieutenant dying collapse + rising fading soul phantom animation!
      this.spawnBurstParticles(u.x, 0.7, u.z, PALETTE.bone, 8, 3.8);
      this.startMinionSoulFadeAnim(u);
    }
  }

  private raiseZombifiedKingLieutenant(slainKing: Unit): void {
    if (!shouldAutoZombifyKingOnKill(slainKing.kind, Boolean(slainKing.isBoss))) return;
    const allyKind = mapDefeatedKingToAllyKind(slainKing.kind);
    if (!allyKind || allyKind === 'ally_squirrel_king' || !this.campaignState) return;
    const cmdMult = 1 + (this.campaignState.talents?.talent_command ?? 0) * 0.18;
    const rawName = slainKing.bossName ?? 'Fallen Sovereign';
    const zombieName = rawName.startsWith('Zombified') ? rawName : `Zombified ${rawName}`;

    const clampR = Math.max(2, this.arena.arenaRadius - 2.4);
    const d = Math.hypot(slainKing.x, slainKing.z);
    const sx = d > clampR ? (slainKing.x / d) * clampR : slainKing.x;
    const sz = d > clampR ? (slainKing.z / d) * clampR : slainKing.z;

    if (!this.campaignState.zombieKings) this.campaignState.zombieKings = [];
    const existing = this.campaignState.zombieKings.find((zk) => zk.kind === allyKind);
    const baseHp = Math.round(UNIT_STATS[allyKind].maxHp * cmdMult);
    if (existing) {
      existing.maxHp += 180;
      existing.hp = existing.maxHp;
      existing.damageBonus += 14;
    } else {
      this.campaignState.zombieKings.push({
        id: `ally_zking_${allyKind}_${Date.now()}`,
        kind: allyKind,
        name: zombieName,
        hp: baseHp,
        maxHp: baseHp,
        damageBonus: 0,
      });
    }
    const alreadyAlive = this.units.find((o) => !o.dead && o.faction === 'player' && o.kind === allyKind);
    if (!alreadyAlive) {
      const unit = this.spawnUnit(allyKind, 'player', sx, sz);
      unit.maxHp = Math.max(baseHp, unit.maxHp);
      unit.hp = unit.maxHp;
      unit.damage = Math.round(unit.damage * cmdMult);
      unit.allyZombieKingKind = allyKind;
      unit.allyZombieKingName = zombieName;
    } else {
      alreadyAlive.maxHp += 180;
      alreadyAlive.hp = alreadyAlive.maxHp;
      alreadyAlive.damage += 14;
    }

    this.spawnRingVfx(sx, sz, 4.2, PALETTE.necroGlow, 0.7);
    this.spawnBurstParticles(sx, 1.3, sz, PALETTE.necroGlow, 22, 6.4);
    this.spawnFloatText(sx, 3.0, sz, `🧟👑 ${zombieName.toUpperCase()} JOINS!`, '#78e08f');
    sound.playRaiseSkeleton();
    this.callbacks.onBanner(`🧟👑 ${zombieName.toUpperCase()} RISES AS A ZOMBIFIED KING LIEUTENANT!`);
  }

  private spawnEnemySoulDrop(x: number, z: number, spec: EnemySoulDropSpec): void {
    // Clamp cleanly inside walkable arena so dropped souls are always reachable
    const maxR = Math.max(2, this.arena.arenaRadius - 1.8);
    const ox = x + (Math.random() - 0.5) * 0.9;
    const oz = z + (Math.random() - 0.5) * 0.9;
    const dist = Math.hypot(ox, oz);
    const sx = dist > maxR ? (ox / dist) * maxR : ox;
    const sz = dist > maxR ? (oz / dist) * maxR : oz;

    const { root, core, ring } = buildEnemySoulDropMesh(spec);
    root.position.set(sx, 0, sz);
    this.arena.scene.add(root);
    this.droppedSouls.push({
      x: sx,
      z: sz,
      value: spec.value,
      tier: spec.tier,
      primaryHex: spec.primaryHex,
      cssColor: spec.cssColor,
      age: 0,
      maxAge: SOUL_ECONOMY.soulLifetimeSec,
      root,
      core,
      ring,
    });
  }

  private updateEnemySoulDrops(dt: number): void {
    const player = this.player;
    for (let i = this.droppedSouls.length - 1; i >= 0; i--) {
      const ds = this.droppedSouls[i];
      ds.age += dt;
      ds.core.position.y = 0.62 + Math.sin(ds.age * 4.5 + i) * 0.14;
      ds.core.rotation.y += dt * 3.1;
      ds.core.rotation.x += dt * 1.4;
      // Gently blink ring in the final 4 seconds before fading out
      const remLife = ds.maxAge - ds.age;
      if (remLife < 4.0) {
        ds.root.visible = Math.floor(ds.age * 10) % 2 === 0;
      }

      const px = player && !player.dead ? player.x : 9999;
      const pz = player && !player.dead ? player.z : 9999;
      const step = stepEnemySoulDrop(ds, px, pz, dt);
      ds.x = step.x;
      ds.z = step.z;
      ds.root.position.set(ds.x, 0, ds.z);

      if (step.collected && player && !player.dead) {
        const effectiveMaxShield = Math.max(
          this.shieldMaxHp,
          computeBoneShieldMaxHp(
            this.campaignState.maxHpBonus,
            this.campaignState.shieldHpBonus,
            this.campaignState.talents?.talent_shield ?? 0
          )
        );
        // Priority 1: Collected Souls heal the Necromancer FIRST before filling the Soul Meter / summoning horde!
        // Priority 2: Remaining Souls fill the Soul Meter; full-meter overflow regenerates Bone Shield HP.
        const soulRes = resolveSoulPickupAllocation({
          playerHp: player.hp,
          playerMaxHp: player.maxHp,
          currentSouls: this.souls,
          maxSouls: this.maxSouls,
          pickedSoulValue: ds.value,
          soulSiphonHeal: this.campaignState.soulSiphonHeal,
          currentShieldHp: this.shieldHp,
          maxShieldHp: effectiveMaxShield,
        });
        player.hp = soulRes.hpAfter;
        this.souls = soulRes.soulsAfter;

        if (soulRes.hpGained > 0) {
          this.siphonHealAccum += soulRes.hpGained;
          if (this.siphonToastTimer <= 0) this.siphonToastTimer = 0.22;
        }

        // If the Soul Meter is full, overflow Souls regenerate the Necromancer's Bone Shield!
        if (soulRes.shieldGained > 0) {
          this.shieldMaxHp = effectiveMaxShield;
          this.shieldHp = soulRes.shieldHpAfter;
          this.shieldActiveTimer = 1;
          this.arena.shieldGroup.visible = true;
          this.spawnBurstParticles(player.x, 1.15, player.z, 0x7be8c4, 8, 4.2);
          this.spawnFloatText(
            player.x,
            2.35,
            player.z,
            `+${Math.round(soulRes.shieldGained)} 🦴 SHIELD`,
            '#7be8c4'
          );
        }

        this.mana = Math.min(this.maxMana, this.mana + ds.value * SOUL_ECONOMY.soulManaRestorePerPoint);
        this.spawnBurstParticles(
          player.x,
          1.0,
          player.z,
          soulRes.hpGained > 0 ? 0x62e688 : ds.primaryHex,
          ds.tier === 'boss' ? 14 : ds.tier === 'miniboss' ? 10 : 6,
          3.8
        );
        if (ds.value >= 3 && soulRes.shieldGained <= 0 && soulRes.soulsAddedToMeter >= 1) {
          const tierTag =
            ds.tier === 'boss' ? 'BOSS SOULS' : ds.tier === 'miniboss' ? 'MINIBOSS SOULS' : 'ELITE SOULS';
          this.spawnFloatText(player.x, 2.15, player.z, `+${Math.round(soulRes.soulsAddedToMeter)} ${tierTag}`, ds.cssColor);
        }
        this.arena.scene.remove(ds.root);
        this.droppedSouls.splice(i, 1);
        continue;
      }

      if (step.expired) {
        this.arena.scene.remove(ds.root);
        this.droppedSouls.splice(i, 1);
      }
    }
  }

  private updateSoulEconomy(dt: number): void {
    // Keep maxSouls synced if cap or Rival Soul-Steal upgrades grew mid-run
    this.maxSouls = computeMaxSouls(
      this.campaignState.skeletonCap,
      this.campaignState.soulMeterUpgradeBonus ?? 0
    );

    // Channel stored Souls into healing an injured Necromancer FIRST before summoning new horde!
    const player = this.player;
    const playerInjured = Boolean(player && !player.dead && player.hp < player.maxHp - 0.5);
    this.soulsHealingPlayer = playerInjured;
    if (player && playerInjured && this.souls > 0) {
      const healStep = stepSoulMeterHealFirst({
        playerHp: player.hp,
        playerMaxHp: player.maxHp,
        currentSouls: this.souls,
        soulSiphonHeal: this.campaignState.soulSiphonHeal,
        dt,
      });
      if (healStep.isHealing) {
        player.hp = healStep.hpAfter;
        this.souls = healStep.soulsAfter;
        this.siphonHealAccum += healStep.hpGained;
        if (this.siphonToastTimer <= 0) this.siphonToastTimer = 0.28;
        if (Math.random() < 0.35) {
          this.spawnBurstParticles(player.x, 1.0, player.z, 0x62e688, 2, 2.6);
        }
      }
      this.soulsHealingPlayer = player.hp < player.maxHp - 0.5;
    }

    // Pause upkeep drain after the boss is slain so exploring the conquered town never starves your horde
    if (this.activeBossSoul) {
      this.soulUpkeepPerSec = 0;
      this.soulsStarving = false;
      return;
    }

    const skelCount = this.countAllSkeletons();
    let ltCount = 0;
    for (let i = 0; i < this.units.length; i++) {
      const u = this.units[i];
      if (
        !u.dead &&
        u.faction === 'player' &&
        (u.golemVariant ||
          u.allyDragonElement ||
          u.apprenticeElement ||
          u.kind === 'ally_squirrel_king' ||
          isAllyZombieKingKind(u.kind))
      ) {
        ltCount++;
      }
    }

    const spiritRootsRank = this.campaignState.talents?.talent_spirit_roots ?? 0;
    const res = stepSoulMeterUpkeep(
      this.souls,
      this.maxSouls,
      skelCount,
      ltCount,
      dt,
      spiritRootsRank
    );
    this.souls = res.soulsAfter;
    this.soulUpkeepPerSec = res.upkeepPerSec;
    this.soulsStarving = res.starving;

    // When Souls run completely dry with an oversized horde (>5 skeletons), excess skeletons slowly lose tether HP!
    if (res.starving && skelCount > SOUL_ECONOMY.freeSkeletonGrace) {
      this.soulStarveTimer -= dt;
      if (this.soulStarveTimer <= 0) {
        this.soulStarveTimer = 1.0;
        const excess = skelCount - SOUL_ECONOMY.freeSkeletonGrace;
        const targetsToDrain = Math.min(excess, 3);
        let drained = 0;
        for (let i = 0; i < this.units.length && drained < targetsToDrain; i++) {
          const u = this.units[i];
          if (!u.dead && u.faction === 'player' && isSkeletonKind(u.kind)) {
            u.hp -= SOUL_ECONOMY.starveDamagePerSec;
            this.spawnBurstParticles(u.x, 1.0, u.z, 0x56f0c8, 3, 2.0);
            if (u.hp <= 0) {
              this.killUnit(u, 'Soul Starvation');
            }
            drained++;
          }
        }
      }
    } else {
      this.soulStarveTimer = 0.5;
    }
  }

  private startMinionSoulFadeAnim(u: Unit): void {
    const bodyMats: THREE.MeshStandardMaterial[] = [];
    u.rig.root.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
        const cloned = obj.material.clone();
        cloned.transparent = true;
        cloned.opacity = 1;
        obj.material = cloned;
        bodyMats.push(cloned);
      }
    });
    if (u.rig.hpBarBg) u.rig.hpBarBg.visible = false;

    const soulColor = u.allyDragonElement
      ? 0xffe07a
      : u.apprenticeElement
        ? 0xdf78ff
        : 0x6df2cf;
    const { group: soulGroup, materials: soulMats } = buildMinionFadingSoulMesh(soulColor);
    soulGroup.position.set(u.x, 0.65, u.z);
    this.arena.scene.add(soulGroup);

    this.dyingMinions.push({
      x: u.x,
      z: u.z,
      baseScale: UNIT_STATS[u.kind].scale,
      elapsed: 0,
      bodyRoot: u.rig.root,
      bodyGroup: u.rig.body,
      bodyMats,
      soulGroup,
      soulMats,
    });
  }

  private updateDyingMinions(dt: number): void {
    for (let i = this.dyingMinions.length - 1; i >= 0; i--) {
      const dm = this.dyingMinions[i];
      dm.elapsed += dt;
      const sample = evaluateMinionSoulFade(dm.elapsed);

      dm.bodyRoot.scale.set(dm.baseScale, dm.baseScale * sample.bodyScaleY, dm.baseScale);
      dm.bodyGroup.rotation.x = sample.bodyTiltRad;
      for (const mat of dm.bodyMats) {
        mat.opacity = sample.bodyOpacity;
      }
      if (sample.bodyOpacity <= 0.01) {
        dm.bodyRoot.visible = false;
      }

      const driftR = 0.24 * sample.progress;
      dm.soulGroup.position.set(
        dm.x + Math.cos(sample.soulDriftRad) * driftR,
        sample.soulY,
        dm.z + Math.sin(sample.soulDriftRad) * driftR
      );
      dm.soulGroup.rotation.y += dt * 2.8;
      dm.soulGroup.scale.setScalar(sample.soulScale);
      for (const sm of dm.soulMats) {
        sm.opacity = sample.soulOpacity;
      }

      if (sample.done) {
        this.arena.scene.remove(dm.bodyRoot);
        disposeObject3DResources(dm.bodyRoot);
        this.arena.scene.remove(dm.soulGroup);
        disposeObject3DResources(dm.soulGroup);
        this.dyingMinions.splice(i, 1);
      }
    }
  }

  private updateCorpses(dt: number): void {
    let skeletonCount = this.countAllSkeletons();

    for (let i = this.corpses.length - 1; i >= 0; i--) {
      const c = this.corpses[i];
      c.age += dt;

      if (c.exploded) {
        this.arena.scene.remove(c.mesh);
        this.corpses.splice(i, 1);
        continue;
      }

      const spiritRootsRank = this.campaignState.talents?.talent_spirit_roots ?? 0;
      const raiseCost = computeHordeReplenishSpiritCost(spiritRootsRank);
      const progress = Math.min(1, c.age / c.raiseDuration);
      const hasCap = skeletonCount < this.campaignState.skeletonCap;
      const playerNeedsHealing = Boolean(
        this.player && !this.player.dead && this.player.hp < this.player.maxHp - 0.5
      );
      const canRaise = canRaiseCorpseWithSouls(
        skeletonCount,
        this.campaignState.skeletonCap,
        this.souls,
        spiritRootsRank,
        playerNeedsHealing
      );

      // Visual pulse on rising ring (cyan-green when ready, emerald when healing player first, dim violet when waiting for Souls, brown when at cap)
      const scale = 0.55 + progress * 0.55;
      c.ringMesh.scale.set(scale, scale, 1);
      (c.ringMesh.material as THREE.MeshBasicMaterial).color.setHex(
        canRaise ? PALETTE.necroGlow : playerNeedsHealing && hasCap ? 0x46e07f : hasCap ? 0x8a52c4 : 0x7a5c4a
      );
      (c.ringMesh.material as THREE.MeshBasicMaterial).opacity = canRaise
        ? 0.4 + progress * 0.55
        : 0.28;

      if (canRaise && c.age >= c.raiseDuration) {
        c.raised = true;
        this.souls = Math.max(0, this.souls - raiseCost);
        skeletonCount++;
        if (this.campaignState) this.campaignState.corpsesRaised++;
        // Allow up to 2 friendly fireball-throwing Skeleton Mages once the player has >= 8 skeletons,
        // while keeping the wide-pyramid hierarchy dominant!
        const friendlySkelMages = this.units.filter(
          (u) => !u.dead && u.faction === 'player' && u.kind === 'skeleton_mage'
        ).length;
        const nextKind: UnitKind =
          skeletonCount >= 8 && friendlySkelMages < 2 && skeletonCount % 6 === 0
            ? 'skeleton_mage'
            : this.pickNextSkeletonKind();
        this.spawnUnit(nextKind, 'player', c.x, c.z);
        // Periodically summon an extra swooping Horde Bat alongside raised skeletons!
        if (skeletonCount % 3 === 0 && this.countKind('ally_bat') < 6) {
          this.spawnUnit('ally_bat', 'player', c.x + 0.5, c.z + 0.5);
        }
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

  private tagLastProjectile(attacker: Unit, weaponSuffix: string): void {
    const last = this.projectiles[this.projectiles.length - 1];
    if (!last) return;
    last.sourceLabel = `${describeAttackerLabel(attacker)} ${weaponSuffix}`;
    last.sourceUnitId = attacker.id;
    last.sourceKind = attacker.kind;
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
    visualScale = 1,
    homingRate = 0,
    homingRange = 0,
    preferredTargetId: number | null = null,
    splashRadius?: number,
    fromPlayer = false,
    useSkullMesh = false
  ): void {
    const mesh: THREE.Object3D = useSkullMesh
      ? buildMagicMissileSkullMesh(color)
      : new THREE.Mesh(projectileGeo, new THREE.MeshBasicMaterial({ color }));
    mesh.position.set(x, 0.85, z);
    mesh.rotation.y = Math.atan2(vx, vz);
    mesh.scale.setScalar(useSkullMesh ? visualScale * 0.92 : visualScale);
    this.arena.scene.add(mesh);

    this.projectiles.push({
      x,
      z,
      vx,
      vz,
      radius,
      damage,
      faction,
      life: splashRadius ? 3.2 : homingRate > 0 ? 2.1 : 1.5,
      color,
      pierceLeft,
      homingRate,
      homingRange,
      preferredTargetId,
      splashRadius,
      fromPlayer,
      isSkullShot: useSkullMesh,
      hitIds: new Set<number>(),
      mesh,
    });
  }

  private updateProjectiles(dt: number): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];

      // Homing steering for upgraded Magic Missiles (prefers spread-locked target first!)
      if (p.homingRate > 0 && p.homingRange > 0) {
        let nearest: Unit | null = null;
        if (p.preferredTargetId !== null) {
          const pref = this.unitMap.get(p.preferredTargetId);
          if (
            pref &&
            !pref.dead &&
            pref.faction !== p.faction &&
            !p.hitIds.has(pref.id) &&
            Math.hypot(pref.x - p.x, pref.z - p.z) <= p.homingRange * 1.25
          ) {
            nearest = pref;
          } else {
            p.preferredTargetId = null;
          }
        }
        if (!nearest) {
          const candidates = this.grid.queryRadius(p.x, p.z, p.homingRange, this.targetScratch);
          let bestDistSq = Infinity;
          for (let c = 0; c < candidates.length; c++) {
            const cand = candidates[c];
            if (cand.faction === p.faction || cand.dead || p.hitIds.has(cand.id)) continue;
            const dx = cand.x - p.x;
            const dz = cand.z - p.z;
            const dSq = dx * dx + dz * dz;
            if (dSq < bestDistSq) {
              bestDistSq = dSq;
              nearest = cand;
            }
          }
        }
        if (nearest) {
          const speed = Math.hypot(p.vx, p.vz);
          const curA = Math.atan2(p.vz, p.vx);
          const desA = Math.atan2(nearest.z - p.z, nearest.x - p.x);
          let diff = desA - curA;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          const maxTurn = p.homingRate * dt;
          const nextA = curA + Math.max(-maxTurn, Math.min(maxTurn, diff));
          p.vx = Math.cos(nextA) * speed;
          p.vz = Math.sin(nextA) * speed;
          p.mesh.rotation.y = Math.atan2(p.vx, p.vz);
        }
      }

      p.x += p.vx * dt;
      p.z += p.vz * dt;
      p.life -= dt;
      p.mesh.position.set(p.x, 0.85, p.z);
      if (p.isSkullShot) {
        p.mesh.rotation.z = Math.sin(this.battleElapsed * 18 + i) * 0.28;
      }

      let expired = false;
      const nearby = this.grid.queryRadius(p.x, p.z, p.radius + 1.2, this.neighborScratch);
      for (const u of nearby) {
        if (u.faction !== p.faction && !u.dead && !p.hitIds.has(u.id)) {
          const dist = Math.hypot(u.x - p.x, u.z - p.z);
          if (dist <= u.radius + p.radius) {
            p.hitIds.add(u.id);
            const isFireProj = p.color === 0xff6b24 || p.color === 0xff5a18;
            if (isFireProj) {
              u.burnTimer = Math.max(u.burnTimer, 2.8);
            }
            const projSrc = p.sourceLabel
              ? { label: p.sourceLabel, unitId: p.sourceUnitId, kind: p.sourceKind }
              : p.faction !== 'player'
                ? { label: isFireProj ? 'Enemy Fireball' : 'Enemy Projectile' }
                : undefined;
            this.damageUnit(u, p.damage, undefined, projSrc);
            this.spawnBurstParticles(p.x, 0.85, p.z, p.color, p.splashRadius ? 16 : 6, p.splashRadius ? 6.5 : 3.8);
            if (p.splashRadius) {
              this.spawnRingVfx(p.x, p.z, p.splashRadius, 0xff9436, 0.45);
              if (p.fromPlayer) {
                this.arena.addShake(0.24);
                sound.playFirestorm();
              } else {
                sound.playHordeSpell('fire', true);
              }
              const splashHits = this.grid.queryRadius(p.x, p.z, p.splashRadius + 1.2, []);
              for (const sUnit of splashHits) {
                if (
                  sUnit.faction !== p.faction &&
                  !sUnit.dead &&
                  sUnit.id !== u.id &&
                  Math.hypot(sUnit.x - p.x, sUnit.z - p.z) <= p.splashRadius + sUnit.radius
                ) {
                  if (isFireProj) {
                    sUnit.burnTimer = Math.max(sUnit.burnTimer, 2.6);
                  }
                  this.damageUnit(
                    sUnit,
                    Math.round(p.damage * 0.75),
                    '#ffb830',
                    p.sourceLabel
                      ? { label: `${p.sourceLabel} Splash`, unitId: p.sourceUnitId, kind: p.sourceKind }
                      : { label: 'Fireball Splash' }
                  );
                }
              }
            } else {
              sound.playHit(false, !p.fromPlayer);
            }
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
    color: number,
    hostile = false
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
        color: hostile ? 0xff7aa8 : 0xd8f8ff,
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
      hostile,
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
          const validZoneHit = z.hostile
            ? u.faction === 'player' && u.betrayedTimer <= 0
            : u.faction !== 'player';
          if (validZoneHit && !u.dead && Math.hypot(u.x - z.x, u.z - z.z) <= z.radius + u.radius) {
            if (z.slowDuration > 0) {
              u.slowTimer = Math.max(u.slowTimer, z.slowDuration * 0.6);
              this.damageUnit(
                u,
                z.damagePerTick,
                z.hostile ? '#ff6ba6' : '#9ee8ff',
                z.hostile ? { label: 'Corrupted Blizzard Zone' } : undefined
              );
            } else {
              u.burnTimer = Math.max(u.burnTimer, 2.8);
              this.damageUnit(u, z.damagePerTick, '#ff9947');
            }
          }
        }
      }

      if (z.life <= 0) {
        this.arena.scene.remove(z.mesh);
        this.lingeringZones.splice(i, 1);
      }
    }
  }

  // Thin delegation helpers to HazardSystem & VfxSystem
  private spawnTelegraphAoE(
    x: number,
    z: number,
    radius: number,
    delay: number,
    damage: number,
    faction: Faction,
    color: number,
    hazardKind?: HazardKind,
    sourceLabel?: string
  ): void {
    this.hazards.spawnTelegraphAoE(x, z, radius, delay, damage, faction, color, hazardKind, sourceLabel);
  }

  private spawnBurstParticles(x: number, y: number, z: number, color: number, count: number, speed: number): void {
    this.vfx.spawnBurstParticles(x, y, z, color, count, speed);
  }

  private updateParticles(dt: number): void {
    this.vfx.updateParticles(dt);
  }

  private spawnRingVfx(x: number, z: number, radius: number, color: number, duration: number): void {
    this.vfx.spawnRingVfx(x, z, radius, color, duration);
  }

  private spawnFirePillarVfx(x: number, z: number, radius: number, color = 0xff6b24, height = 4.2): void {
    this.vfx.spawnFirePillarVfx(x, z, radius, color, height);
  }

  private spawnIceSpiresVfx(x: number, z: number, ringRadius: number, count: number): void {
    this.vfx.spawnIceSpiresVfx(x, z, ringRadius, count);
  }

  private spawnLightningArc(x1: number, z1: number, x2: number, z2: number, color = 0x8af0ff, doubleFork = false): void {
    this.vfx.spawnLightningArc(x1, z1, x2, z2, color, doubleFork);
  }

  private updateTransients(dt: number): void {
    this.vfx.updateTransients(dt);
  }

  private spawnFloatText(x: number, y: number, z: number, text: string, color: string): void {
    this.vfx.spawnFloatText(x, y, z, text, color);
  }

  private updateBurningUnits(dt: number): void {
    this.burnDotTimer -= dt;
    const doTick = this.burnDotTimer <= 0;
    if (doTick) this.burnDotTimer = 0.9;

    for (let i = 0; i < this.units.length; i++) {
      const u = this.units[i];
      if (u.dead || u.burnTimer <= 0) continue;

      // Visible flickering flame sparks on any burning player, minion, or enemy!
      if (Math.random() < dt * 7.5) {
        this.spawnBurstParticles(
          u.x + (Math.random() - 0.5) * u.radius,
          0.95,
          u.z + (Math.random() - 0.5) * u.radius,
          Math.random() > 0.4 ? 0xff5a18 : 0xffcc44,
          1,
          2.2
        );
      }

      if (doTick) {
        const burnDmg = u.faction === 'player' ? 4 : 7;
        this.damageUnit(u, burnDmg, '#ff7b29', { label: 'Burning Flames' });
      }
    }
  }

  private updateVisualsAndCleanup(dt: number): void {
    const camQuat = this.arena.camera.quaternion;

    for (let i = this.units.length - 1; i >= 0; i--) {
      const u = this.units[i];
      if (u.dead) {
        // Keep dying boss, player, or fading minion rigs alive until their death animation completes
        if (u === this.bossDeathUnit && this.cutsceneMode === 'boss_death') continue;
        if (u === this.player && this.cutsceneMode === 'player_death') continue;
        const isDyingMinion = this.dyingMinions.some((dm) => dm.bodyRoot === u.rig.root);
        if (!isDyingMinion) {
          this.arena.scene.remove(u.rig.root);
          disposeObject3DResources(u.rig.root);
        }
        this.unitMap.delete(u.id);
        this.units.splice(i, 1);
        continue;
      }

      const { rig } = u;
      const isFlyDashing = (u.flyDashTimer ?? 0) > 0;
      const isBreathingCone = (u.breathConeTimer ?? 0) > 0;
      const flyDashProgress = isFlyDashing
        ? Math.min(1, 1 - (u.flyDashTimer ?? 0) / Math.max(0.05, u.flyDashDuration ?? ALLY_DRAGON_FLY_DASH.durationSec))
        : 0;
      const flyDashArc = isFlyDashing
        ? computeFlyDashArc(flyDashProgress, u.flyDashPeakAlt ?? ALLY_DRAGON_FLY_DASH.peakAltitude)
        : null;

      const earthRiseOffset =
        u.kind === 'earth_elemental' && (u.earthRiseTimer ?? 0) > 0
          ? computeEarthElementalRise(
              1 - (u.earthRiseTimer ?? 0) / Math.max(0.1, EARTH_ELEMENTAL_TUNING.riseDurationSec)
            ).y
          : 0;
      rig.root.position.set(
        u.x,
        flyDashArc ? flyDashArc.altitude : (u.dropHeight ?? 0) + earthRiseOffset,
        u.z
      );
      rig.body.rotation.y = u.facing;
      const speed = Math.hypot(u.vx, u.vz);
      if (u.kind === 'lion_king') {
        const isTalkingOrRoaring = this.cutsceneMode !== 'none' || (u.lionRoarPoseTimer ?? 0) > 0;
        const posture = computeLionKingPosture(isTalkingOrRoaring, isFlyDashing || speed > 0.35);
        rig.body.rotation.x = flyDashArc ? Math.max(posture.torsoPitchRad, flyDashArc.pitchRad) : posture.torsoPitchRad;
      } else {
        rig.body.rotation.x = flyDashArc ? flyDashArc.pitchRad : isBreathingCone ? 0.14 : 0;
      }

      // Chunky pixel-art walk bob, realistic 4-leg horse/bear gallop, wing flaps & Blaze rod spin!
      if (rig.orbitRing) {
        rig.orbitRing.rotation.y += dt * 3.4;
      }
      if (rig.leftWing && rig.rightWing && (u.isFlying || isFlyDashing)) {
        const flapSpeed = u.kind === 'ally_bat' || u.kind === 'bat' ? 18 : u.kind === 'lightning_eagle' ? 11 : 13;
        const flap = Math.sin(this.battleElapsed * flapSpeed + u.id) * 0.52;
        rig.leftWing.rotation.z = flap;
        rig.rightWing.rotation.z = -flap;
      }
      if (isFlyDashing) {
        rig.body.position.y = 0;
        rig.leftLeg.rotation.x = 0.45;
        rig.rightLeg.rotation.x = 0.45;
      } else if (u.kind === 'skeleton_ghost' || isSpiritKind(u.kind)) {
        rig.body.position.y = 0.45 + Math.sin(this.battleElapsed * 3.8 + u.id) * 0.17;
        rig.body.rotation.z = Math.sin(this.battleElapsed * 2.2 + u.id) * 0.08;
        if (rig.orbitRing) {
          rig.orbitRing.rotation.y += dt * 2.8;
        }
      } else if (u.isFlying) {
        const hoverY = (u.flyHeight ?? 1.7) + Math.sin(this.battleElapsed * 6.5 + u.id) * 0.22;
        rig.body.position.y = hoverY;
        rig.leftLeg.rotation.x = 0.25;
        rig.rightLeg.rotation.x = -0.15;
      } else if (rig.mountLegs) {
        // Realistic 4-legged Warhorse gallop / War-Bear lumber + mount head bob + rider saddle sway!
        const [fl, fr, bl, br] = rig.mountLegs;
        if (speed > 0.2) {
          u.walkPhase += dt * (6.2 + speed * 1.35);
          const stride = Math.sin(u.walkPhase) * 0.62;
          const oppStride = Math.sin(u.walkPhase + Math.PI) * 0.62;
          fl.rotation.x = stride;
          br.rotation.x = stride * 0.92;
          fr.rotation.x = oppStride;
          bl.rotation.x = oppStride * 0.92;
          rig.body.position.y = Math.abs(Math.sin(u.walkPhase)) * 0.14;
          if (rig.mountHead) rig.mountHead.rotation.x = Math.sin(u.walkPhase) * 0.14;
          if (rig.riderGroup) {
            rig.riderGroup.rotation.x = -Math.sin(u.walkPhase) * 0.07;
            rig.riderGroup.position.y =
              (u.kind === 'squirrel_king' || u.kind === 'ally_squirrel_king' ? 1.02 : 1.14) +
              Math.abs(Math.sin(u.walkPhase)) * 0.05;
          }
        } else {
          const idleBreath = Math.sin(this.battleElapsed * 2.2 + u.id);
          fl.rotation.x *= 0.82;
          fr.rotation.x *= 0.82;
          bl.rotation.x *= 0.82;
          br.rotation.x *= 0.82;
          rig.body.position.y = idleBreath * 0.025;
          if (rig.mountHead) rig.mountHead.rotation.x = idleBreath * 0.07;
          if (rig.riderGroup) rig.riderGroup.rotation.x = idleBreath * 0.03;
        }
      } else if (speed > 0.25) {
        if (isLumberingUndeadKind(u.kind)) {
          u.walkPhase += dt * (5.2 + speed * 0.85) * ZOMBIE_LUMBER_TUNING.strideFreqMult;
          const gait = computeZombieLumberGait(this.battleElapsed, u.id, u.walkPhase);
          rig.body.position.y = gait.bobY;
          rig.body.rotation.z = gait.torsoRollZ;
          rig.body.rotation.x = gait.torsoPitchX;
          rig.leftLeg.rotation.x = gait.leftLegX;
          rig.rightLeg.rotation.x = gait.rightLegX;
        } else {
          u.walkPhase += dt * (7.5 + speed * 1.1);
          rig.body.position.y = Math.abs(Math.sin(u.walkPhase)) * 0.1;
          rig.body.rotation.z *= 0.8;
          rig.leftLeg.rotation.x = Math.sin(u.walkPhase) * 0.55;
          rig.rightLeg.rotation.x = -Math.sin(u.walkPhase) * 0.55;
        }
      } else {
        rig.body.position.y *= 0.85;
        if (isLumberingUndeadKind(u.kind)) {
          // Subtle disoriented zombie sway even while idling!
          rig.body.rotation.z = Math.sin(this.battleElapsed * 1.45 + u.id * 1.7) * 0.1;
          rig.body.rotation.x = ZOMBIE_LUMBER_TUNING.forwardSlouchRad * 0.8;
        } else {
          rig.body.rotation.z *= 0.85;
        }
        rig.leftLeg.rotation.x *= 0.8;
        rig.rightLeg.rotation.x *= 0.8;
      }

      // Weapon swing / dragon head lunge animation
      if (isBreathingCone) {
        rig.weaponPivot.rotation.x = 0.24 + Math.sin(this.battleElapsed * 22) * 0.05;
      } else if (u.swingAnim > 0) {
        u.swingAnim = Math.max(0, u.swingAnim - dt * 4.5);
        rig.weaponPivot.rotation.x = Math.sin(u.swingAnim * Math.PI) * 1.15;
      } else {
        rig.weaponPivot.rotation.x = 0;
      }

      // Gentle wind/stride flutter on the Necromancer's ragged cape!
      if (u.kind === 'necromancer') {
        for (const child of rig.body.children) {
          if (child.userData.isRaggedCape) {
            child.rotation.x = 0.2 + Math.min(0.45, speed * 0.08) + Math.sin(this.battleElapsed * 6.5) * 0.07;
          }
        }
      }

      // Wing-flapping animation (Bats rapid flutter, Chickens flap, Flying Demons & Dragons beat powerfully)
      if (rig.leftWing && rig.rightWing) {
        const flapRate = flyDashArc
          ? flyDashArc.wingFlapRate
          : isBreathingCone
            ? 9.5
            : u.kind === 'bat'
              ? 14.5
              : u.kind === 'chicken'
                ? 11.5
                : u.kind === 'flying_demon'
                  ? 7.8
                  : 5.2;
        const flapAmp = flyDashArc
          ? 0.68
          : isBreathingCone
            ? 0.56
            : u.kind === 'bat'
              ? 0.72
              : u.kind === 'chicken'
                ? 0.42
                : u.kind === 'flying_demon'
                  ? 0.54
                  : 0.42;
        const flap = Math.sin(this.battleElapsed * flapRate + u.id) * flapAmp;
        rig.leftWing.rotation.z = flap;
        rig.rightWing.rotation.z = -flap;
      }

      // Hit flash / lightning shock / frost chill / fire burn tint
      if (u.hitFlash > 0) {
        u.hitFlash = Math.max(0, u.hitFlash - dt);
        for (let m = 0; m < rig.hitFlashMeshes.length; m++) {
          (rig.hitFlashMeshes[m].material as THREE.MeshStandardMaterial).color.setHex(0xffffff);
        }
      } else if (u.stunTimer > 0) {
        const flashHex = Math.floor(this.battleElapsed * 22) % 2 === 0 ? 0xa8f4ff : 0xffffff;
        for (let m = 0; m < rig.hitFlashMeshes.length; m++) {
          (rig.hitFlashMeshes[m].material as THREE.MeshStandardMaterial).color
            .setHex(rig.originalColors[m])
            .lerp(new THREE.Color(flashHex), 0.65);
        }
      } else if (u.betrayedTimer > 0) {
        // Pulsing cursed crimson-magenta corruption tint while turned by Archmage "Uprising"!
        const pulse = 0.55 + Math.sin(this.battleElapsed * 16) * 0.25;
        for (let m = 0; m < rig.hitFlashMeshes.length; m++) {
          (rig.hitFlashMeshes[m].material as THREE.MeshStandardMaterial).color
            .setHex(rig.originalColors[m])
            .lerp(new THREE.Color(0xff2e68), pulse);
        }
      } else if (u.slowTimer > 0) {
        for (let m = 0; m < rig.hitFlashMeshes.length; m++) {
          (rig.hitFlashMeshes[m].material as THREE.MeshStandardMaterial).color
            .setHex(rig.originalColors[m])
            .lerp(new THREE.Color(0x5ec8f5), 0.55);
        }
      } else if (u.burnTimer > 0) {
        for (let m = 0; m < rig.hitFlashMeshes.length; m++) {
          (rig.hitFlashMeshes[m].material as THREE.MeshStandardMaterial).color
            .setHex(rig.originalColors[m])
            .lerp(new THREE.Color(0xff6b24), 0.48);
        }
      } else {
        for (let m = 0; m < rig.hitFlashMeshes.length; m++) {
          (rig.hitFlashMeshes[m].material as THREE.MeshStandardMaterial).color.setHex(
            rig.originalColors[m]
          );
        }
      }

      // Overhead mini HP bar (billboarded toward camera, visible only when injured & not main Boss)
      if (rig.hpBarBg && rig.hpBarFill) {
        const damaged = !u.isBoss && u.hp < u.maxHp;
        rig.hpBarBg.visible = damaged;
        if (damaged) {
          if (u.isFlying) {
            rig.hpBarBg.position.y = (u.flyHeight ?? 1.7) + 1.45;
          }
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
    if (this.activeDungeon) {
      u.enteringArena = false;
      const clamped = this.activeDungeon.clampToWalkable(u.x, u.z, u.radius);
      u.x = clamped.x;
      u.z = clamped.z;
      return;
    }
    const limit = this.arena.arenaRadius - u.radius - 0.35;
    const dist = Math.hypot(u.x, u.z);
    if (u.enteringArena) {
      // Allow off-screen enemies to run/fly into the arena; once inside, lock them in the ring!
      if (dist <= limit - 0.8) {
        u.enteringArena = false;
      }
      return;
    }
    if (dist > limit) {
      u.x = (u.x / dist) * limit;
      u.z = (u.z / dist) * limit;
    }
    // Enforce the Hollowed-Out Ancient Forest Tree's solid wooden barriers & arched choke points!
    const treeHit = resolveAncientTreeCollision(
      this.getActiveTownTheme(),
      u.x,
      u.z,
      u.radius,
      u.isFlying
    );
    if (treeHit.collided) {
      u.x = treeHit.x;
      u.z = treeHit.z;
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

  private getSkeletonBreakdown(): SkeletonBreakdown {
    let basic = 0;
    let archer = 0;
    let healer = 0;
    let brute = 0;
    for (let i = 0; i < this.units.length; i++) {
      const u = this.units[i];
      if (u.dead || u.faction !== 'player') continue;
      if (u.kind === 'skeleton') basic++;
      else if (u.kind === 'skeleton_archer') archer++;
      else if (u.kind === 'skeleton_healer') healer++;
      else if (u.kind === 'skeleton_brute') brute++;
    }
    return { basic, archer, healer, brute };
  }

  private countAllSkeletons(): number {
    let n = 0;
    for (let i = 0; i < this.units.length; i++) {
      const u = this.units[i];
      if (!u.dead && u.faction === 'player' && isSkeletonKind(u.kind)) n++;
    }
    return n;
  }

  private pickNextSkeletonKind(): SkeletonKind {
    return pickNextSkeletonKind(
      this.getSkeletonBreakdown(),
      this.campaignState?.talents?.talent_command ?? 0
    );
  }

  /** Returns living enemy/wild unit kinds currently active on the battlefield for the Pause diorama. */
  public getActiveEnemyKinds(): UnitKind[] {
    const out: UnitKind[] = [];
    for (let i = 0; i < this.units.length; i++) {
      const u = this.units[i];
      if (!u.dead && (u.faction === 'enemy' || u.faction === 'wild')) {
        out.push(u.kind);
      }
    }
    return out;
  }

  /** Returns the current battle's active TownTheme (supporting both Campaign nodes & randomized Endless Skirmish). */
  public getActiveTownTheme(): TownTheme {
    return this.activeNode?.townTheme ?? this.skirmishLevel?.theme ?? this.campaignState?.activeKingElement ?? 'neutral';
  }

  public getHudSnapshot(): HudSnapshot {
    const player = this.player;
    const lieutenants: Array<{
      name: string;
      hp: number;
      maxHp: number;
      color: string;
      badge: string;
      betrayedSec?: number;
    }> = [];

    for (const u of this.units) {
      if (u.dead || u.faction !== 'player') continue;
      if (u.allyDragonElement) {
        const el = u.allyDragonElement;
        lieutenants.push({
          name: u.allyDragonName ?? 'Undead Dragon',
          hp: u.hp,
          maxHp: u.maxHp,
          color: el === 'fire' ? '#ff6f24' : el === 'ice' ? '#6ec9f0' : '#b78cff',
          badge: el === 'fire' ? '🔥🐉' : el === 'ice' ? '❄🐉' : '⚡🐉',
          betrayedSec: 0,
        });
      } else if (u.kind === 'ally_squirrel_king') {
        lieutenants.push({
          name: u.allySquirrelKingName ?? 'Zombified Squirrel King',
          hp: u.hp,
          maxHp: u.maxHp,
          color: '#ffd166',
          badge: '👑🐿',
          betrayedSec: 0,
        });
      } else if (isAllyZombieKingKind(u.kind)) {
        const badge =
          u.kind === 'ally_two_headed_ogre'
            ? '👹'
            : u.kind === 'ally_hill_giant_king'
              ? '🏔'
              : '🧟👑';
        const color =
          u.kind === 'ally_two_headed_ogre'
            ? '#ff9457'
            : u.kind === 'ally_hill_giant_king'
              ? '#e2cba0'
              : '#78e08f';
        lieutenants.push({
          name: u.allyZombieKingName ?? 'Zombified King',
          hp: u.hp,
          maxHp: u.maxHp,
          color,
          badge,
          betrayedSec: 0,
        });
      } else if (u.golemVariant) {
        const v = u.golemVariant;
        lieutenants.push({
          name: v === 'clay' ? 'Clay Colossus' : v === 'stone' ? 'Stone Monolith' : 'Blood Reaver',
          hp: u.hp,
          maxHp: u.maxHp,
          color: v === 'clay' ? '#b37a42' : v === 'stone' ? '#67b7cc' : '#c93338',
          badge: '🗿',
          betrayedSec: u.betrayedTimer > 0 ? Math.ceil(u.betrayedTimer) : 0,
        });
      } else if (u.apprenticeElement) {
        const el = u.apprenticeElement;
        lieutenants.push({
          name: u.apprenticeName ?? 'Cultist Apprentice',
          hp: u.hp,
          maxHp: u.maxHp,
          color: el === 'fire' ? '#ff7b29' : el === 'ice' ? '#70e4ff' : '#c08aff',
          badge: el === 'fire' ? '🔥🧙' : el === 'ice' ? '❄🧙' : '⚡🧙',
          betrayedSec: u.betrayedTimer > 0 ? Math.ceil(u.betrayedTimer) : 0,
        });
      }
    }

    const skeletonBreakdown = this.getSkeletonBreakdown();
    const skeletonCount = this.countAllSkeletons();

    const isSkirmish = this.campaignState?.mode === 'skirmish';
    const skScaleHud = isSkirmish ? computeSkirmishScaling(this.skirmishWaveNum) : null;
    const nodeTitle = isSkirmish
      ? `Endless Area ${this.campaignState?.endlessFloor ?? 1} · ${this.skirmishLevel?.name ?? 'Arena'}`
      : `${this.campaignState?.mode === 'expedition' ? 'Campaign · ' : ''}Realm ${this.campaignState?.realmLevel ?? 1}/${this.campaignState?.maxRealmLevels ?? 10} · ${this.activeNode?.name ?? 'Undead Conquest'}`;
    const remainingHostiles = this.countRemainingHostileEnemies();
    const dungeonDoor = this.activeDungeon?.bossDoor;
    const nodeSubtitle = this.isAbyssalDemonBlockingProceed()
      ? `🔥 DEFEAT ${(this.arcaneDemonBossUnit?.bossName ?? 'MALGRATH, ABYSSAL RIFTLORD').toUpperCase()} TO PROCEED & CLAIM RARE REWARD!`
      : isSkirmish && skScaleHud
        ? `Endless Wave ${this.skirmishWaveNum} • Enemy Power ${Math.round(skScaleHud.hpMult * 100)}% HP / ${Math.round(skScaleHud.dmgMult * 100)}% DMG`
        : this.activeBossSoul && !this.activeBossSoul.collected
          ? this.activeBossSoul.sealed && remainingHostiles > 0
            ? `⚔ Slay ${remainingHostiles} remaining ${remainingHostiles === 1 ? 'enemy' : 'enemies'} to unseal ${this.activeBossSoul.spec.label}!`
            : `✨ Claim ${this.activeBossSoul.spec.label} to conquer ${this.activeNode?.name ?? 'the town'}!`
          : this.bossSpawned
            ? `Boss Climax • Slay ${this.activeNode?.bossName ?? 'Champion'}`
            : dungeonDoor
              ? dungeonDoor.unlocked
                ? `🔓 Boss Door Unsealed! Enter the Northern Chamber!`
                : `🔒 Boss Door Seals: ${dungeonDoor.sealsBroken} / ${dungeonDoor.totalSeals} • Push North or Detour Branches`
              : `Tier ${(this.activeNode?.tier ?? 0) + 1} • Wave ${Math.max(1, this.waveIndex)} / ${this.totalWaves}${this.activeNode?.modifier ? ` • ${this.activeNode.modifier}` : ''}`;

    // Build player-centered compass minimap dots (corpses, friendly horde, enemies, enemy necromancy horde, bosses)
    const minimapDots: MinimapDot[] = [];
    for (let i = 0; i < this.corpses.length; i++) {
      const c = this.corpses[i];
      if (!c.raised && !c.exploded) {
        minimapDots.push({ x: c.x, z: c.z, category: 'corpse' });
      }
    }
    for (let i = 0; i < this.units.length; i++) {
      const u = this.units[i];
      const cat = classifyMinimapUnitDot(u);
      if (cat) {
        minimapDots.push({ x: u.x, z: u.z, category: cat });
      }
    }
    const poiMarkers: MinimapPoiMarker[] = [];
    if (this.activeChest && !this.activeChest.opened) {
      poiMarkers.push({ x: this.activeChest.x, z: this.activeChest.z, kind: 'chest' });
    }
    for (const sarc of this.activeSarcophagi) {
      if (!sarc.opened) {
        poiMarkers.push({ x: sarc.x, z: sarc.z, kind: 'sarcophagus' });
      }
    }
    if (this.endlessPortal && !this.endlessPortal.triggered) {
      poiMarkers.push({ x: this.endlessPortal.x, z: this.endlessPortal.z, kind: 'portal' });
    }
    if (this.arcaneDemonPortal && !this.arcaneDemonPortal.triggered) {
      poiMarkers.push({ x: this.arcaneDemonPortal.x, z: this.arcaneDemonPortal.z, kind: 'portal' });
    }
    if (this.activeDungeon) {
      for (const r of this.activeDungeon.rooms) {
        if (r.kind === 'branch_mass_grave' && r.visited && !r.triggered) {
          poiMarkers.push({ x: r.x, z: r.z, kind: 'mass_grave' });
        }
      }
    }
    const minimap: MinimapSnapshot = {
      playerX: player?.x ?? 0,
      playerZ: player?.z ?? 0,
      playerFacing: player?.facing ?? 0,
      arenaRadius: this.arena.arenaRadius,
      dots: minimapDots,
      dungeonRooms: this.activeDungeon
        ? this.activeDungeon.rooms.map((r) => ({
            x: r.x,
            z: r.z,
            halfW: r.halfW,
            halfH: r.halfH,
            kind: r.kind,
            visited: r.visited,
            cleared: r.cleared,
          }))
        : undefined,
      dungeonCorridors: this.activeDungeon
        ? this.activeDungeon.corridors.map((c) => ({
            x1: c.x1,
            z1: c.z1,
            x2: c.x2,
            z2: c.z2,
            halfWidth: c.halfWidth,
          }))
        : undefined,
      bossDoor: this.activeDungeon
        ? {
            x: this.activeDungeon.bossDoor.x,
            z: this.activeDungeon.bossDoor.z,
            unlocked: this.activeDungeon.bossDoor.unlocked,
            sealsBroken: this.activeDungeon.bossDoor.sealsBroken,
            totalSeals: this.activeDungeon.bossDoor.totalSeals,
          }
        : undefined,
      poiMarkers: poiMarkers.length > 0 ? poiMarkers : undefined,
    };

    const hoveredUnit =
      this.running && !this.paused && this.cutsceneMode === 'none' && this.hoverCursorValid
        ? pickHoveredEnemyUnit(this.units, this.hoverCursorX, this.hoverCursorZ)
        : null;
    const hoveredEnemy = hoveredUnit ? buildEnemyHoverPreview(hoveredUnit) : null;

    return {
      visible: this.running && !this.paused,
      mode: this.campaignState?.mode ?? 'campaign',
      nodeTitle,
      nodeSubtitle,
      royalGold: this.campaignState?.royalGold ?? 0,
      royalGoldAlert: getRoyalGoldAlert(this.campaignState?.royalGold ?? 0),
      royalRetinueCountdown: this.royalRetinueCountdown,
      royalRetinueActive: this.royalRetinueActive,
      stolenGold: this.campaignState?.stolenGold ?? 0,
      hp: player?.hp ?? 0,
      maxHp: player?.maxHp ?? 160,
      mana: this.mana,
      maxMana: this.maxMana,
      skeletonCount,
      skeletonCap: this.campaignState?.skeletonCap ?? 20,
      skeletonBreakdown,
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
      homingLevel: this.campaignState?.homingLevel ?? 0,
      spellPower: this.campaignState?.spellPower ?? 1,
      activeSpell: this.activeSpell,
      spellCooldowns: { ...this.spellCooldowns },
      teleportCooldown: this.teleportCooldown,
      shieldCooldown: this.shieldCooldown,
      shieldActiveTimer: this.shieldActiveTimer,
      shieldHp: this.shieldHp,
      shieldMaxHp: this.shieldMaxHp,
      explosionCooldown: this.explosionCooldown,
      bossName:
        this.activeBoss && !this.activeBoss.dead
          ? this.activeBoss.kind === 'omniking'
            ? `${this.activeBoss.bossName ?? 'The Omniking'} · ${resolveOmnikingStage(this.activeBoss.hp / Math.max(1, this.activeBoss.maxHp)).title}`
            : (this.activeBoss.bossName ?? 'Champion')
          : this.arcaneDemonBossUnit && !this.arcaneDemonBossUnit.dead
            ? `🔥 ${this.arcaneDemonBossUnit.bossName ?? 'Malgrath, Abyssal Riftlord'} (Abyssal Portal Boss)`
            : this.royalRetinueBossUnit && !this.royalRetinueBossUnit.dead
              ? `👑 ${this.royalRetinueBossUnit.bossName ?? 'Royal Knight Commander'} (Royal Retinue)`
              : null,
      bossHp:
        this.activeBoss && !this.activeBoss.dead
          ? this.activeBoss.hp
          : this.arcaneDemonBossUnit && !this.arcaneDemonBossUnit.dead
            ? this.arcaneDemonBossUnit.hp
            : this.royalRetinueBossUnit && !this.royalRetinueBossUnit.dead
              ? this.royalRetinueBossUnit.hp
              : 0,
      bossMaxHp:
        this.activeBoss && !this.activeBoss.dead
          ? this.activeBoss.maxHp
          : this.arcaneDemonBossUnit && !this.arcaneDemonBossUnit.dead
            ? this.arcaneDemonBossUnit.maxHp
            : this.royalRetinueBossUnit && !this.royalRetinueBossUnit.dead
              ? this.royalRetinueBossUnit.maxHp
              : 1,
      lieutenants,
      gamepadConnected: this.lastGamepadConnected,
      debugEnabled: this.arena.debugEnabled,
      muted: sound.muted,
      musicMuted: sound.musicMuted,
      hpRegen: this.campaignState?.hpRegen ?? 0,
      soulSiphonHeal: this.campaignState?.soulSiphonHeal ?? 3,
      souls: this.souls,
      maxSouls: this.maxSouls,
      soulUpkeepPerSec: this.soulUpkeepPerSec,
      soulsStarving: this.soulsStarving,
      soulsHealingPlayer: this.soulsHealingPlayer,
      droppedSoulCount: this.droppedSouls.length,
      cutscene: this.cutsceneBanner,
      minimap,
      hoveredEnemy,
      runes: this.campaignState?.runes ?? [],
      interactPrompt: this.interactPromptText,
    };
  }

  private spawnTreasureChest(x: number, z: number): void {
    if (this.activeChest) {
      this.arena.scene.remove(this.activeChest.visual.root);
      disposeObject3DResources(this.activeChest.visual.root);
    }
    const visual = buildTreasureChestMesh();
    visual.root.position.set(x, 0, z);
    this.arena.scene.add(visual.root);
    this.activeChest = { x, z, opened: false, openAnim: 0, visual };
  }

  private spawnInteractiveSarcophagus(x: number, z: number, theme: TownTheme): void {
    const visual = buildInteractiveSarcophagusMesh(theme);
    visual.root.position.set(x, 0, z);
    this.arena.scene.add(visual.root);
    this.activeSarcophagi.push({
      x,
      z,
      theme,
      opened: false,
      channelProgress: 0,
      lidSlide: 0,
      visual,
    });
  }

  private updateInteractables(dt: number): void {
    const player = this.player;
    this.interactPromptText = null;
    if (!player || player.dead) return;

    // 1. Rare Treasure Chest (instant zero-pause Rune Tattoo etching on approach!)
    if (this.activeChest) {
      const ch = this.activeChest;
      const pulse = 1 + Math.sin(this.battleElapsed * 4.2) * 0.08;
      ch.visual.beaconRing.scale.set(pulse, pulse, 1);
      if (ch.opened) {
        ch.openAnim = Math.min(1, ch.openAnim + dt * 3.4);
        ch.visual.lidPivot.rotation.x = -ch.openAnim * 1.45;
        ch.visual.beaconRing.visible = false;
        ch.visual.glowLight.intensity = Math.max(0, 14 * (1 - ch.openAnim));
      } else {
        const dist = Math.hypot(player.x - ch.x, player.z - ch.z);
        if (dist <= 4.2 && dist > 2.4) {
          this.interactPromptText = '✨ Rare Treasure Chest — Approach to etch a Rune Tattoo & claim Gold!';
        }
        if (dist <= 2.4) {
          ch.opened = true;
          this.campaignState.stolenGold += TREASURE_CHEST_BONUS_GOLD;
          const seed =
            (this.campaignState.realmLevel ?? 1) * 31 +
            (this.campaignState.endlessFloor ?? 1) * 17 +
            (this.campaignState.runes?.length ?? 0) * 13 +
            Math.floor(this.battleElapsed);
          const runeId = pickUnownedRune(this.campaignState.runes ?? [], seed);
          sound.playCoin();
          this.arena.addShake(0.28);
          this.spawnRingVfx(ch.x, ch.z, 4.4, 0xffd166, 0.7);
          this.spawnBurstParticles(ch.x, 1.2, ch.z, 0xffd166, 26, 6.2);
          if (runeId && grantRuneToCampaignState(this.campaignState, runeId)) {
            const def = RUNE_DEFS[runeId];
            // Live-refresh player body tattoos & stat caps immediately mid-battle!
            attachRuneTattoosToRig(player.rig, this.campaignState.runes);
            const newMaxHp = Math.max(80, UNIT_STATS.necromancer.maxHp + this.campaignState.maxHpBonus);
            const hpDelta = Math.max(0, newMaxHp - player.maxHp);
            player.maxHp = newMaxHp;
            player.hp = Math.min(player.maxHp, player.hp + hpDelta);
            player.speed = UNIT_STATS.necromancer.speed * (this.campaignState.moveSpeedMult ?? 1);
            player.armor = UNIT_STATS.necromancer.armor + (this.campaignState.armorBonus ?? 0);
            this.maxMana = 100 + this.campaignState.manaRegenBonus * 4 + (this.campaignState.maxManaBonus ?? 0);
            this.spawnFloatText(ch.x, 2.8, ch.z, `${def.glyph} ${def.name.toUpperCase()}!`, def.cssColor);
            this.callbacks.onBanner(
              `✨ TREASURE CHEST: ${def.glyph} ${def.name.toUpperCase()} ETCHED (+1 Free ${def.talentLabel} & +${TREASURE_CHEST_BONUS_GOLD}g)!`
            );
          } else {
            this.campaignState.stolenGold += 120;
            this.spawnFloatText(ch.x, 2.5, ch.z, `+${TREASURE_CHEST_BONUS_GOLD + 120}G TREASURE!`, '#ffd166');
            this.callbacks.onBanner(`💰 ROYAL TREASURE CHEST PLUNDERED (+${TREASURE_CHEST_BONUS_GOLD + 120}g)!`);
          }
        }
      }
    }

    // 2. Interactive Graveyard Sarcophagi (1.2s stand-in-circle Soul channel -> Biome Ghost Spirits!)
    const spiritRootsRank = this.campaignState.talents?.talent_spirit_roots ?? 0;
    const { baseCost, overchargeCost } = computeSarcophagusSoulCosts(spiritRootsRank);
    for (const sarc of this.activeSarcophagi) {
      const spec = getSpiritSpecForTheme(sarc.theme);
      if (sarc.opened) {
        sarc.lidSlide = Math.min(1, sarc.lidSlide + dt * 2.5);
        sarc.visual.lidMesh.position.z = sarc.lidSlide * 1.15;
        sarc.visual.lidMesh.rotation.y = sarc.lidSlide * 0.28;
        sarc.visual.outerRing.visible = false;
        sarc.visual.progressDisc.visible = false;
        sarc.visual.spiritLight.intensity = Math.max(2, 12 * (1 - sarc.lidSlide * 0.7));
        continue;
      }
      const dist = Math.hypot(player.x - sarc.x, player.z - sarc.z);
      const inCircle = dist <= SARCOPHAGUS_TUNING.channelRadius;
      const step = stepSarcophagusChannel({
        inCircle,
        currentProgress: sarc.channelProgress,
        currentSouls: this.souls,
        spiritRootsRank,
        dt,
        alreadyOpened: sarc.opened,
      });
      sarc.channelProgress = step.progress;
      const sc = Math.max(0.01, sarc.channelProgress);
      sarc.visual.progressDisc.scale.set(sc, sc, 1);

      if (inCircle) {
        if (step.insufficientSouls) {
          this.interactPromptText = `⚰ ${spec.biomeLabel} Sarcophagus — Need ${baseCost} Souls to raise ${spec.name}s (${Math.floor(this.souls)}/${baseCost})`;
        } else if (!step.triggered) {
          const pct = Math.round(step.progress * 100);
          this.interactPromptText = step.overcharged
            ? `⚰ Overcharging Sarcophagus (${pct}%) · ${overchargeCost} Souls → 1 ${spec.empoweredName} + 2 ${spec.name}s`
            : `⚰ Channeling Sarcophagus (${pct}%) · ${baseCost} Souls → 2 ${spec.name}s`;
        }
      } else if (dist <= SARCOPHAGUS_TUNING.channelRadius + 2.4) {
        this.interactPromptText = `⚰ Stand in Sarcophagus Ring (${baseCost} Souls, ${overchargeCost} Overcharge) to raise ${spec.name}s`;
      }

      if (step.triggered) {
        sarc.opened = true;
        this.souls = Math.max(0, this.souls - step.soulCostSpent);
        this.arena.addShake(step.overcharged ? 0.34 : 0.2);
        this.spawnRingVfx(sarc.x, sarc.z, 4.2, spec.glowHex, 0.65);
        this.spawnBurstParticles(sarc.x, 1.1, sarc.z, spec.primaryHex, 24, 5.8);
        sound.playBoneShield();

        // Enforce active Spirit cap cleanly (replace oldest spirit if above cap)
        const existingSpirits = this.units.filter((u) => !u.dead && u.faction === 'player' && isSpiritKind(u.kind));
        const overflow = existingSpirits.length + step.spiritCount - SARCOPHAGUS_TUNING.maxActiveSpirits;
        for (let oi = 0; oi < overflow && oi < existingSpirits.length; oi++) {
          this.killUnit(existingSpirits[oi]);
        }

        for (let si = 0; si < step.spiritCount; si++) {
          const a = (si / Math.max(1, step.spiritCount)) * Math.PI * 2 + 0.35;
          const sx = sarc.x + Math.cos(a) * 1.9;
          const sz = sarc.z + Math.sin(a) * 1.9;
          const spUnit = this.spawnUnit(spec.kind, 'player', sx, sz);
          const isGreater = step.overcharged && si === 0;
          if (isGreater) {
            spUnit.isEmpoweredSpirit = true;
            spUnit.maxHp = Math.round(spUnit.maxHp * SARCOPHAGUS_TUNING.empoweredHpMult);
            spUnit.hp = spUnit.maxHp;
            spUnit.damage = Math.round(spUnit.damage * SARCOPHAGUS_TUNING.empoweredDamageMult);
            spUnit.rig.root.scale.multiplyScalar(SARCOPHAGUS_TUNING.empoweredScaleMult);
          }
        }
        this.spawnFloatText(
          sarc.x,
          2.8,
          sarc.z,
          step.overcharged ? `OVERCHARGED ${spec.empoweredName.toUpperCase()}!` : `${spec.name.toUpperCase()}S RISEN!`,
          spec.cssColor
        );
        this.callbacks.onBanner(
          step.overcharged
            ? `👻 SARCOPHAGUS OVERCHARGED — 1 ${spec.empoweredName.toUpperCase()} & 2 ${spec.name.toUpperCase()}S JOIN YOUR HORDE!`
            : `👻 SARCOPHAGUS AWAKENED — 2 ${spec.name.toUpperCase()}S JOIN YOUR HORDE!`
        );
      }
    }

    // 3. Endless Mode Walk-Through Necrotic Teleport Portal -> next random area's Starting Graveyard!
    if (this.endlessPortal && !this.endlessPortal.triggered) {
      const ep = this.endlessPortal;
      ep.visual.vortexRing.rotation.z += dt * 2.6;
      const pPulse = 1 + Math.sin(this.battleElapsed * 4.5) * 0.1;
      ep.visual.beaconRing.scale.set(pPulse, pPulse, 1);
      const dist = Math.hypot(player.x - ep.x, player.z - ep.z);
      if (this.isAbyssalDemonBlockingProceed()) {
        if (dist <= 7.0) {
          this.interactPromptText = '🔥 Defeat Malgrath, Abyssal Riftlord before entering the portal!';
        }
      } else {
        if (dist <= 7.0) {
          this.interactPromptText = `🌀 Necrotic Teleport Portal — Walk in to warp to Endless Area ${(this.campaignState.endlessFloor ?? 1) + 1}'s Graveyard!`;
        }
        if (dist <= 2.3) {
          ep.triggered = true;
          this.enterNextEndlessArea();
        }
      }
    }

    // 4. Optional Arcane Abyssal Demon Portal (Magic Temple environments only): touching it summons the Arch-Demon Boss!
    if (this.arcaneDemonPortal && !this.arcaneDemonPortal.triggered) {
      const dp = this.arcaneDemonPortal;
      dp.visual.vortexRing.rotation.z -= dt * 3.1;
      const dPulse = 1 + Math.sin(this.battleElapsed * 5.2) * 0.12;
      dp.visual.beaconRing.scale.set(dPulse, dPulse, 1);
      const dist = Math.hypot(player.x - dp.x, player.z - dp.z);
      if (dist <= 7.8) {
        this.interactPromptText =
          '🔥 OPTIONAL ABYSSAL PORTAL — Touch to summon the Arch-Demon Boss & Hellspawn (+320g, +10 Souls)!';
      }
      if (dist <= ARCANE_DEMON_PORTAL_TUNING.touchRadius) {
        dp.triggered = true;
        dp.visual.root.visible = false;
        this.summonArcaneAbyssalDemon(dp.x, dp.z);
      }
    }
  }

  public applyLiveCampaignStatsToPlayer(): void {
    const p = this.player;
    if (!p || p.dead) return;
    attachRuneTattoosToRig(p.rig, this.campaignState.runes);
    const newMaxHp = Math.max(80, UNIT_STATS.necromancer.maxHp + this.campaignState.maxHpBonus);
    p.maxHp = newMaxHp;
    p.hp = p.maxHp;
    p.speed = UNIT_STATS.necromancer.speed * (this.campaignState.moveSpeedMult ?? 1);
    p.armor = UNIT_STATS.necromancer.armor + (this.campaignState.armorBonus ?? 0);
    this.maxMana = 100 + this.campaignState.manaRegenBonus * 4 + (this.campaignState.maxManaBonus ?? 0);
    this.mana = this.maxMana;
    for (const u of this.units) {
      if (!u.dead && u.faction === 'player' && u.kind !== 'necromancer') {
        u.hp = u.maxHp;
      }
    }
  }

  private spawnEndlessPortal(x: number, z: number): void {
    if (this.endlessPortal) {
      this.arena.scene.remove(this.endlessPortal.visual.root);
      disposeObject3DResources(this.endlessPortal.visual.root);
    }
    const visual = buildEndlessPortalMesh();
    visual.root.position.set(x, 0, z);
    this.arena.scene.add(visual.root);
    this.endlessPortal = { x, z, triggered: false, visual };
    this.spawnRingVfx(x, z, 5.2, 0x62e688, 0.8);
    sound.playTeleport();
  }

  private isAbyssalDemonBlockingProceed(): boolean {
    return !canProceedPastAbyssalDemon(Boolean(this.arcaneDemonBossUnit && !this.arcaneDemonBossUnit.dead));
  }

  public spawnAbyssalRewardGolem(): void {
    const p = this.player;
    if (!p || p.dead) return;
    const g = this.spawnUnit('golem_blood', 'player', p.x + 2.2, p.z + 1.6);
    g.golemVariant = 'blood';
    g.golemInfusion = 'Abyssal Hellforge';
    this.clampToArena(g);
    this.spawnRingVfx(g.x, g.z, 3.2, 0xff4757, 0.7);
  }

  private spawnArcaneDemonPortal(x: number, z: number): void {
    if (this.arcaneDemonPortal) {
      this.arena.scene.remove(this.arcaneDemonPortal.visual.root);
      disposeObject3DResources(this.arcaneDemonPortal.visual.root);
    }
    const visual = buildArcaneDemonPortalMesh();
    visual.root.position.set(x, 0, z);
    this.arena.scene.add(visual.root);
    this.arcaneDemonPortal = { x, z, triggered: false, visual };
    this.callbacks.onBanner(
      '🔥 A RARE ABYSSAL PORTAL PULSES IN THIS SANCTUM — TOUCH IT TO CHALLENGE THE ARCH-DEMON!'
    );
  }

  private spawnRareEarthElemental(): void {
    this.earthElementalSpawnedThisBattle = true;
    const ang = Math.random() * Math.PI * 2;
    const rad = 11.5 + Math.random() * 6.5;
    const ex = Math.cos(ang) * rad;
    const ez = Math.sin(ang) * rad;
    const titan = this.spawnUnit('earth_elemental', 'enemy', ex, ez);
    titan.enteringArena = false;
    titan.bossName = 'Terragor, Ancient Earth Colossus';
    titan.earthRiseTimer = EARTH_ELEMENTAL_TUNING.riseDurationSec;
    titan.specialTimer = 2.8;
    const prog = computeBossProgressionScaling({
      realmLevel: this.campaignState?.realmLevel ?? 1,
      nodeTier: this.activeNode?.tier ?? 1,
      difficulty: this.campaignState?.difficulty ?? 'standard',
      conqueredCount: this.campaignState?.conqueredCount ?? 0,
    });
    titan.maxHp = Math.round(titan.maxHp * prog.hpMult * 0.85);
    titan.hp = titan.maxHp;
    titan.damage = Math.round(titan.damage * prog.dmgMult);
    this.clampToArena(titan);
    this.arena.addShake(0.65);
    sound.playBossHorn();
    this.spawnRingVfx(titan.x, titan.z, 7.0, 0xd9a452, 1.1);
    this.spawnBurstParticles(titan.x, 0.6, titan.z, 0x7a654b, 28, 6.8);
    this.callbacks.onBanner('🪨 RARE TITAN! A GIANT EARTH ELEMENTAL RISES OUT OF THE GROUND!');
  }

  private summonArcaneAbyssalDemon(x: number, z: number): void {
    const demon = this.spawnUnit('abyssal_demon', 'enemy', x, z);
    demon.enteringArena = false;
    demon.isBoss = true;
    demon.isArcanePortalDemon = true;
    demon.bossName = 'Malgrath, Abyssal Riftlord';
    const prog = computeBossProgressionScaling({
      realmLevel: this.campaignState?.realmLevel ?? 1,
      nodeTier: this.activeNode?.tier ?? 1,
      difficulty: this.campaignState?.difficulty ?? 'standard',
      conqueredCount: this.campaignState?.conqueredCount ?? 0,
    });
    demon.maxHp = Math.round(demon.maxHp * prog.hpMult);
    demon.hp = demon.maxHp;
    demon.damage = Math.round(demon.damage * prog.dmgMult);
    demon.armor += prog.bonusArmor;
    demon.bossSpecialCdMult = prog.specialCdMult;
    demon.specialTimer = 2.2;
    this.clampToArena(demon);
    this.arcaneDemonBossUnit = demon;

    // Summon opening legion of Imps, Hellhounds & Flying Demons pouring from the rift!
    const openingPack: UnitKind[] = [];
    for (let i = 0; i < ARCANE_DEMON_PORTAL_TUNING.openingImps; i++) openingPack.push('imp');
    for (let i = 0; i < ARCANE_DEMON_PORTAL_TUNING.openingHellHounds; i++) openingPack.push('hell_hound');
    for (let i = 0; i < ARCANE_DEMON_PORTAL_TUNING.openingFlyingDemons; i++) openingPack.push('flying_demon');
    for (let i = 0; i < openingPack.length; i++) {
      const a = (i / Math.max(1, openingPack.length)) * Math.PI * 2 + 0.15;
      const r = 3.0 + (i % 3) * 1.4;
      const m = this.spawnUnit(openingPack[i], 'enemy', x + Math.cos(a) * r, z + Math.sin(a) * r);
      m.enteringArena = false;
      this.clampToArena(m);
    }

    this.arena.addShake(0.85);
    sound.playBossHorn();
    sound.setMusicMood('boss');
    this.spawnRingVfx(x, z, 8.2, 0xff2846, 0.9);
    this.spawnFirePillarVfx(x, z, 2.8, 0xff2846, 7.5);
    this.spawnBurstParticles(x, 2.0, z, 0xff4757, 34, 8.2);
    this.callbacks.onBanner(
      '🔥 ABYSSAL RIFT SHATTERED! MALGRATH, ARCH-DEMON BOSS & HIS HELLISH LEGION DESCEND!'
    );
  }

  private enterNextEndlessArea(): void {
    this.syncPersistentGolems();
    const prevWave = this.skirmishWaveNum;
    this.campaignState.endlessFloor = (this.campaignState.endlessFloor ?? 1) + 1;
    sound.playTeleport();
    this.startBattle(this.campaignState, null);
    this.skirmishWaveNum = prevWave;
    this.skirmishWaveTimer = 4.0;
    const areaName = this.skirmishLevel?.name ?? 'Unknown Graveyard';
    this.callbacks.onBanner(
      `🌀 ENDLESS AREA ${this.campaignState.endlessFloor}: ${areaName.toUpperCase()} — YOUR HORDE RISES ANEW!`
    );
  }

  private updateExpeditionDungeonFlow(dt: number, livingEnemies: number): void {
    const dungeon = this.activeDungeon;
    const player = this.player;
    if (!dungeon || !player || player.dead) return;

    // 1. Animate 3D Locked Boss Door seals & swinging iron gates!
    if (this.dungeonVisual) {
      const door = dungeon.bossDoor;
      for (let i = 0; i < this.dungeonVisual.sealOrbs.length; i++) {
        const orb = this.dungeonVisual.sealOrbs[i];
        const broken = i < door.sealsBroken;
        (orb.material as THREE.MeshBasicMaterial).color.setHex(broken ? 0x62e688 : 0xff4d6d);
        orb.rotation.y += dt * (broken ? 0.6 : 2.6);
      }
      if (door.unlocked) {
        this.dungeonVisual.doorRuneBarrier.visible = false;
        this.dungeonVisual.doorOpenProgress = Math.min(1, this.dungeonVisual.doorOpenProgress + dt * 1.4);
        const swing = this.dungeonVisual.doorOpenProgress * (Math.PI * 0.48);
        this.dungeonVisual.leftDoorPivot.rotation.y = -swing;
        this.dungeonVisual.rightDoorPivot.rotation.y = swing;
      }
    }

    // 2. Fog-of-War Room Discovery & Encounter Triggers
    const newlyEntered = dungeon.revealAround(player.x, player.z, 24);
    if (newlyEntered) {
      this.handleDungeonRoomEntered(newlyEntered);
    }

    // 3. Clearing Spine Combat Halls shatters Seals 1 & 2 on the Locked Boss Door!
    for (const r of dungeon.rooms) {
      if (
        r.kind === 'combat_hall' &&
        r.triggered &&
        !r.cleared &&
        livingEnemies <= 0 &&
        !this.isAbyssalDemonBlockingProceed()
      ) {
        r.cleared = true;
        dungeon.breakBossDoorSeal();
        sound.playCoin();
        this.arena.addShake(0.28);
        this.callbacks.onBanner(
          `🔓 BOSS DOOR SEAL ${dungeon.bossDoor.sealsBroken}/${dungeon.bossDoor.totalSeals} SHATTERED! PUSH NORTH TO THE GATES!`
        );
      }
    }

    // 4. Hybrid Boss Door Holdout: reaching the Locked Boss Door triggers the Final Wave Siege!
    const door = dungeon.bossDoor;
    const distToDoor = Math.hypot(player.x - door.x, player.z - door.z);
    if (!door.unlocked && distToDoor <= 11.5) {
      if (!door.holdoutTriggered) {
        door.holdoutTriggered = true;
        this.waveIndex = this.totalWaves;
        this.spawnDungeonRoomSquad({
          id: 'door_holdout',
          kind: 'combat_hall',
          x: door.x,
          z: door.z + 9.5,
          halfW: 12,
          halfH: 9,
          visited: true,
          triggered: true,
          cleared: false,
          isBranch: false,
        });
        sound.playBossHorn();
        this.arena.addShake(0.45);
        this.callbacks.onBanner(
          '⚔ FINAL WAVE HOLDOUT AT THE LOCKED GATES — SURVIVE TO SHATTER THE FINAL SEAL!'
        );
      } else if (livingEnemies > 0) {
        this.interactPromptText = `🔒 Sealed Boss Door (${door.sealsBroken}/${door.totalSeals} Seals) — Slay ${livingEnemies} siege foes to break the lock!`;
      }
    }

    // 5. Once the Final Wave Holdout is cleared, shatter Seal 3, open the Boss Door & summon the Boss in Boss Room!
    if (door.holdoutTriggered && !door.unlocked && livingEnemies <= 0) {
      door.sealsBroken = door.totalSeals;
      door.unlocked = true;
      sound.playBossHorn();
      this.arena.addShake(0.65);
      this.spawnRingVfx(door.x, door.z, 7.5, 0x62e688, 0.9);
      this.callbacks.onBanner('🔓 FINAL SEAL SHATTERED — THE BOSS GATES SWING OPEN!');
      this.spawnNodeBoss();
      if (this.activeBoss) {
        const bRoom = dungeon.getBossRoom();
        this.activeBoss.x = bRoom.x;
        this.activeBoss.z = bRoom.z;
        this.activeBoss.rig.root.position.set(bRoom.x, 0, bRoom.z);
      }
    }
  }

  private handleDungeonRoomEntered(room: DungeonRect): void {
    const theme = this.getActiveTownTheme();
    if (room.kind === 'combat_hall') {
      this.waveIndex = Math.min(this.totalWaves, this.waveIndex + 1);
      this.spawnDungeonRoomSquad(room);
      this.callbacks.onBanner(`⚔ BREACHING CHAMBER ${this.waveIndex} — CLEAR THE ROOM TO WEAKEN THE BOSS SEAL!`);
      return;
    }
    if (room.kind === 'branch_miniboss') {
      const miniKind: UnitKind =
        theme === 'cave'
          ? 'ogre'
          : theme === 'ice'
            ? 'yeti'
            : theme === 'forest'
              ? 'bear_king'
              : theme === 'lightning'
                ? 'lightning_eagle'
                : theme === 'mountain'
                  ? 'troll'
                  : 'orc';
      const mb = this.spawnUnit(miniKind, 'enemy', room.x, room.z);
      mb.enteringArena = false;
      mb.bossName = `Dungeon Guardian (${miniKind.replace(/_/g, ' ')})`;
      // Guard escorts
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const esc = this.spawnUnit('militia', 'enemy', room.x + Math.cos(a) * 4.5, room.z + Math.sin(a) * 4.5);
        esc.enteringArena = false;
      }
      sound.playBossHorn();
      this.callbacks.onBanner('⚔ SIDE-BRANCH MINI-BOSS ALCOVE — SLAY THE GUARDIAN FOR SOULS & BOUNTY!');
      return;
    }
    if (room.kind === 'branch_mass_grave') {
      // Zero-dud reward: 6 ready-to-raise corpses + 4 glowing Soul wisps!
      for (let ci = 0; ci < 6; ci++) {
        const a = (ci / 6) * Math.PI * 2;
        const cx = room.x + Math.cos(a) * 3.8;
        const cz = room.z + Math.sin(a) * 3.8;
        const { mesh, ringMesh } = buildCorpseMesh();
        mesh.position.set(cx, 0, cz);
        this.arena.scene.add(mesh);
        this.corpses.push({
          id: this.nextId++,
          x: cx,
          z: cz,
          age: 0,
          raiseDuration: 1.2,
          maxAge: 35,
          raised: false,
          exploded: false,
          mesh,
          ringMesh,
        });
      }
      this.souls = Math.min(this.maxSouls, this.souls + 6);
      this.spawnRingVfx(room.x, room.z, 5.0, PALETTE.necroGlow, 0.7);
      sound.playRaiseSkeleton();
      this.callbacks.onBanner('💀 MASS GRAVE FOUND — 6 CORPSES & +6 SOULS READY TO REBUILD YOUR HORDE!');
    }
  }

  private spawnDungeonRoomSquad(room: DungeonRect): void {
    const theme = this.getActiveTownTheme();
    const tier = this.activeNode?.tier ?? 1;
    const realm = this.campaignState?.realmLevel ?? 1;
    const diff = this.campaignState?.difficulty ?? 'standard';
    const counts = computeCampaignWaveCounts(tier, Math.max(1, this.waveIndex), realm, this.campaignState?.royalGold ?? 0, diff);
    const pack: UnitKind[] = [];
    if (isForestAnimalOnlyTheme(theme)) {
      for (let i = 0; i < 8; i++) pack.push('squirrel');
      pack.push('wolf', 'wolf', 'spider', 'snake', 'lumberjack');
    } else if (isCaveGoblinTheme(theme)) {
      for (let i = 0; i < 7; i++) pack.push('goblin');
      pack.push('skeleton', 'skeleton_archer', 'bat', 'bat', 'bear');
    } else if (isPlainsSavannaTheme(theme)) {
      pack.push('zebra', 'zebra', 'zebra', 'bison', 'bison', 'monkey', 'monkey', 'lion', 'lion', 'plains_shaman', 'elephant');
    } else {
      const mCount = Math.min(7, counts.militia);
      for (let i = 0; i < mCount; i++) pack.push('militia');
      for (let i = 0; i < Math.min(3, counts.knights); i++) pack.push('knight');
      for (let i = 0; i < Math.min(2, counts.archers); i++) pack.push('archer');
      for (let i = 0; i < Math.min(2, counts.mages); i++) pack.push('mage');
      if (counts.clerics > 0) pack.push('cleric');
      if (theme === 'mountain') pack.push('gryphon', 'gryphon');
      if (theme === 'fire') pack.push('fire_elemental', 'imp');
      if (theme === 'ice') pack.push('polar_bear');
      if (theme === 'neutral' || theme === 'temple' || theme === 'lightning') pack.push('gargoyle');
    }
    // Include this biome's 3 thematic enemy variants inside Campaign dungeon rooms too!
    const roomVariants = BIOME_ENEMY_VARIANTS[theme] ?? [];
    for (const rv of roomVariants) {
      pack.push(rv.kind);
    }
    for (let i = 0; i < pack.length; i++) {
      const a = (i / Math.max(1, pack.length)) * Math.PI * 2 + 0.2;
      const r = 3.2 + (i % 3) * 2.2;
      const ux = room.x + Math.cos(a) * Math.min(r, room.halfW - 2.2);
      const uz = room.z + Math.sin(a) * Math.min(r, room.halfH - 2.2);
      const u = this.spawnUnit(pack[i], 'enemy', ux, uz);
      u.enteringArena = false;
    }
  }
}
