import assert from 'node:assert/strict';
import fs from 'node:fs';
import { describe, it } from 'node:test';
import * as THREE from 'three';
import { MENU_SHORTCUT_KEYS, resolveMenuShortcutAction } from '../src/core/input';
import {
  buildCharacterShowcaseRoster,
  buildHordeCharacterBackstory,
  buildHordePortraitSvg,
  renderHordeTooltipHtml,
  resolveHordeUnitProfile,
} from '../src/ui/hordePreview';
import {
  attachWebGLContextRecovery,
  disposeAuxiliaryRenderer,
  disposeObject3DResources,
  markSceneResourcesForContextRestore,
  markSharedThreeResource,
} from '../src/scene/webglLifecycle';
import {
  buildAbyssalDemonRewards,
  buildDragonChoiceRewards,
  buildEndlessMilestoneRewards,
  buildKingSlayRewards,
  buildNodeRewards,
  buildShopItems,
  createInitialCampaignState,
  enterRegion,
  generateKingdomMap,
  getAvailableNodeIds,
  getAvailableRegionIds,
  recordShopPurchase,
  rerollShop,
  SHOP_REROLL_COST,
} from '../src/campaign/mapGen';
import {
  computeThirdPersonCameraPose,
  createDefaultThirdPersonState,
  projectInputRelativeToYaw,
  resolveMiddleMouseAction,
  THIRD_PERSON_CAM_CONFIG,
} from '../src/sim/cameraRig';
import {
  DUNGEON_LAYOUT_TUNING,
  generateProceduralDungeon,
} from '../src/sim/levelMap';
import {
  getEffectiveTalentRanks,
  pickRegionChestNodeId,
  pickUnownedRune,
  RUNE_DEFS,
  RUNE_ORDER,
  shouldSpawnEndlessChest,
} from '../src/sim/runes';
import {
  computeSarcophagusSoulCosts,
  getSpiritSpecForTheme,
  SARCOPHAGUS_TUNING,
  SPIRIT_SPECS,
  stepSarcophagusChannel,
} from '../src/sim/spirits';
import {
  buildUniqueTownSceneSvg,
  getTownArtMetadata,
  resolveUniqueTownArtId,
} from '../src/campaign/townArt';
import {
  buildWarRoomBackgroundSvg,
  getElementalMapGlowColor,
} from '../src/campaign/mapLayout';
import {
  applyTalentsToCampaignState,
  createDefaultSaveStore,
  DEFAULT_CHARACTER_NAME,
  getActiveSlot,
  grantRuneToCampaignState,
  loadSaveStore,
  needsSaveSlotNaming,
  renameSaveSlot,
  resetSaveSlot,
  resolvePlayerCharacterName,
  sanitizeCharacterName,
  sanitizeSaveSlotName,
  saveCampaignSnapshot,
  saveStore,
  setCharacterName,
  unlockTalentPoint,
} from '../src/core/progression';
import { telemetry } from '../src/core/telemetry';
import {
  getShopBoothArchetype,
  getShopMarketCrowdPlan,
  resolveShopTownContext,
} from '../src/scene/shopSceneLayout';
import {
  ABYSSAL_DEMON_MOVES,
  ALL_BIOME_VARIANT_SPECS,
  ARCANE_DEMON_PORTAL_TUNING,
  BIOME_ENEMY_VARIANTS,
  canProceedPastAbyssalDemon,
  computeEarthElementalRise,
  EARTH_ELEMENTAL_MOVES,
  EARTH_ELEMENTAL_TUNING,
  getBiomeVariantSpec,
  shouldSpawnArcaneDemonPortal,
  shouldSpawnRareEarthElemental,
} from '../src/sim/biomeVariants';
import {
  BOSS_MUSIC_TRACKS,
  CAVE_ECHO_PROFILE,
  getHeroicTownStep,
  getKingMelodyStep,
  getSquirrelKingMelodyStep,
  HEROIC_TOWN_MELODIES,
  isKingMusicTheme,
  KING_MUSIC_SECTIONS,
  kingThemeUsesBrassHorns,
  SQUIRREL_KING_MELODY,
} from '../src/sim/audio';
import {
  BOSS_MOVE_KITS,
  computeOmnikingRivalScaling,
  resolveOmnikingStage,
} from '../src/sim/bossPhases';
import {
  canEndTownRound,
  canUnsealBossSoul,
  isKingBossKind,
  resolveBossSoulSpec,
  shouldRewardTalentPointOnSoulPickup,
  stepBossSoulPickup,
} from '../src/sim/bossSouls';
import {
  buildDeathNarrative,
  DeathReplayRecorder,
} from '../src/sim/deathReplay';
import {
  evaluateBossDeathScene,
  evaluatePlayerDeathScene,
} from '../src/sim/deathScenes';
import {
  buildDecisionDialogueScript,
  computeTwoShotCameraFrame,
  getActiveDecisionBeat,
  resolveDecisionDialogueKind,
} from '../src/sim/decisionDialogue';
import {
  ALLY_DRAGON_BREATH_CONE,
  applyHordeIncomingDamageMitigation,
  BEAR_CHARGE_TUNING,
  BOSS_CROWN_SPECS,
  BOSS_KILL_MIN_GOLD,
  capBossHitDamageToPlayer,
  CHAIN_LIGHTNING_MANA_SIPHON,
  computeBoneShieldMaxHp,
  computeBossKillGoldReward,
  computeBossProgressionScaling,
  computeChainLightningManaRefund,
  computeDragonBreathConeOrigin,
  computeFlyDashArc,
  computeFrostNovaRadius,
  computeGroundEmergeArrival,
  computeKingRoyalKnightSummon,
  computeLionKingPosture,
  computePlayerHordeScaling,
  computeSkirmishScaling,
  computeTownTeleportPhase,
  computeUnitScaling,
  computeZombieLumberGait,
  ENEMY_DRAGON_FLY_POUNCE,
  FOREST_ANIMAL_ENEMY_KINDS,
  FOREST_VITALITY_SCALING,
  getBiomeEnemyScaling,
  getBossDialogue,
  getRoyalGoldAlert,
  hasTamedDragonNeckChains,
  HILL_GIANT_CLUB_CONE,
  HORDE_RESILIENCE_TUNING,
  ICE_STORM_ULT_TUNING,
  isAllyZombieKingKind,
  isBearKind,
  isBossDamageSource,
  isDragonBossKind,
  isLumberingUndeadKind,
  isTargetInClubCone,
  isTargetInDragonBreathCone,
  LION_KING_TUNING,
  mapDefeatedKingToAllyKind,
  mapKingElementToAllyZombieKind,
  pickOverheadCloudStrikeTargets,
  pickRivalUniqueSpell,
  RIVAL_UNIQUE_SPELLS,
  ROYAL_GOLD_ACCRUAL,
  shouldAutoZombifyKingOnKill,
  shouldZombifySpiderOnKill,
  TAMED_DRAGON_CHAIN_SPEC,
  TOWN_TELEPORT_ARRIVE_SEC,
  ZOMBIE_LUMBER_TUNING,
} from '../src/sim/hordeRules';
import {
  computeTeleportStreakTransform,
  CORPSE_EXPLOSION_VFX_CONFIG,
  TELEPORT_TRAIL_CONFIG,
} from '../src/sim/vfx';
import {
  DUST_BOWL_TORNADO_TUNING,
  FLAME_TORNADO_TUNING,
  getHazardWarningIconSpec,
  getThemeHazardNames,
  HAZARD_TUNING,
  THEME_HAZARD_CATALOG,
} from '../src/sim/hazards';
import {
  BIOME_GROUND_TEXTURE_SPECS,
  BIOME_SCENE_SETS,
  CASTLE_RUINS_SET_SPEC,
  evaluateHarmfulTerrainChannel,
  FOREST_ANCIENT_TREE_SPEC,
  getHarmfulTerrainChannelSpec,
  getTerrainChannelCenterX,
  ICE_LIGHT_SNOW_SPEC,
  isPointInsideAncientTree,
  resolveAncientTreeCollision,
} from '../src/scene/biomeSetSpec';
import {
  computeFullGraveyardPerimeterLayout,
  computeStartingGraveyardLayout,
  getGraveyardBiomeLandmark,
  GRAVEYARD_BIOME_LANDMARKS,
  STARTING_GRAVEYARD_SPEC,
} from '../src/scene/startingGraveyardSpec';
import { buildTalentTreeGraveyardGatesSvg } from '../src/core/talentTreeLayout';
import {
  buildCharacterStatsSummary,
  buildFullHordeShowcaseKinds,
  CHARACTER_GRAVEYARD_SCENERY_SPEC,
  CHARACTER_SCREEN_LAYOUT_SPEC,
  CHARACTER_SHOWCASE_CAMERA_BOX,
  clampShowcaseCameraPosition,
  computeOutsideFenceTrees,
  computePerimeterGraveyardRuins,
  computeShowcaseCameraFraming,
  computeShowcaseHordeFormation,
  computeTitleMenuHordePlan,
  resolveCharacterReturnLabel,
} from '../src/ui/characterStats';
import {
  buildEnemyHoverPreview,
  buildEnemyPortraitSvg,
  pickHoveredEnemyUnit,
  resolveEnemyCombatProfile,
} from '../src/ui/enemyPreview';
import {
  classifyMinimapUnitDot,
  MINIMAP_CONFIG,
  MINIMAP_DOT_STYLES,
  projectWorldToMinimap,
  shouldShowMinimap,
} from '../src/ui/minimap';
import {
  buildPauseDioramaSpec,
  buildPauseLevelHordeKinds,
  buildPauseUnitTooltip,
  computePauseHordeFormation,
  getPauseLandscapePalette,
  isPauseBasicPopulationKind,
  renderPauseEnemyTooltipHtml,
} from '../src/ui/pauseSceneSpec';
import {
  computeSkirmishWaveCounts,
  computeThemedWaveExtras,
  isCaveGoblinTheme,
  isForestAnimalOnlyTheme,
  isPlainsSavannaTheme,
  rollRandomSkirmishLevel,
  SKIRMISH_RANDOM_THEMES,
} from '../src/sim/waves';
import {
  DRAGON_ENCOUNTER_RARITY,
  getSpecialEventCutscene,
  pickSpecialEventForNode,
  ROYAL_RETINUE_TUNING,
  shouldRealmHaveDragonLair,
  SPECIAL_EVENT_META,
  SPECIAL_EVENT_TABLET_STYLE,
  SQUIRREL_EVENT_TUNING,
  stepRoyalRetinueTrigger,
} from '../src/sim/specialEvents';
import {
  applyRivalHordeMagicSteal,
  canRaiseCorpseWithSouls,
  computeHordeReplenishSpiritCost,
  computeHordeSoulUpkeepPerSec,
  computeMaxSouls,
  computeSoulHealPerPoint,
  computeSoulOverflowShieldGain,
  computeSpiritRootsCostMultiplier,
  computeStartingSouls,
  evaluateMinionSoulFade,
  getEnemySoulDropSpec,
  getEnemySoulDropValue,
  getEnemySoulTier,
  MINION_DEATH_ANIM_DURATION_SEC,
  resolveSoulPickupAllocation,
  shouldMissileBeSkull,
  SOUL_ECONOMY,
  SOUL_TIER_VALUES,
  stepEnemySoulDrop,
  stepSoulMeterHealFirst,
  stepSoulMeterUpkeep,
} from '../src/sim/soulEconomy';
import { SpatialHashGrid } from '../src/sim/spatialHash';
import {
  getSpellTierSpec,
  isFlyingKind,
  isRecruitableUnitKind,
  isSkeletonKind,
  SPELL_ORDER,
  UNIT_STATS,
  type CampaignNode,
  type CampaignState,
  type Difficulty,
  type UnitKind,
} from '../src/types';
import { buildRewardItemArtSvg, resolveRewardArtDescriptor } from '../src/ui/rewardArt';
import { APP_VERSION, APP_VERSION_LABEL, computeNextVersion } from '../src/version';

function resolveNodeBossKind(node: CampaignNode, state: CampaignState): UnitKind {
  if (node.type === 'castle') {
    const kEl = node.kingElement ?? state.activeKingElement;
    return kEl === 'omni'
      ? 'omniking'
      : kEl === 'ice'
        ? 'king_ice'
        : kEl === 'lightning'
          ? 'king_lightning'
          : 'king_fire';
  }
  if (node.type === 'dragon_lair') {
    return node.dragonElement === 'ice'
      ? 'dragon_ice'
      : node.dragonElement === 'lightning'
        ? 'dragon_lightning'
        : 'dragon_fire';
  }
  if (node.specialEvent === 'arcane_uprising') return 'arcane_archmage';
  if (node.specialEvent === 'rival_necromancer') return 'rival_necromancer';
  if (node.specialEvent === 'forest_squirrels') return 'squirrel_king';
  return 'champion';
}

function assertCampaignStateHealthy(s: CampaignState, label: string): void {
  assert.ok(Number.isFinite(s.royalGold) && s.royalGold >= 0 && s.royalGold <= 100, `${label}: royalGold valid`);
  assert.ok(Number.isFinite(s.stolenGold) && s.stolenGold >= 0, `${label}: stolenGold non-negative`);
  assert.ok(Number.isFinite(s.skeletonCap) && s.skeletonCap >= 1, `${label}: skeletonCap >= 1`);
  assert.ok(
    Number.isFinite(s.startingSkeletons) && s.startingSkeletons <= s.skeletonCap,
    `${label}: startingSkeletons <= skeletonCap`
  );
  assert.ok(Number.isFinite(s.spellPower) && s.spellPower > 0, `${label}: spellPower finite > 0`);
  assert.ok(Number.isFinite(s.shieldHpBonus) && s.shieldHpBonus >= 0, `${label}: shieldHpBonus >= 0`);
  assert.ok(Number.isFinite(s.maxHpBonus), `${label}: maxHpBonus finite`);
  assert.ok(Number.isFinite(s.hpRegen) && s.hpRegen >= 0, `${label}: hpRegen >= 0`);
  for (const sp of SPELL_ORDER) {
    const lvl = s.spellLevels[sp];
    assert.ok(lvl >= 1 && lvl <= 3, `${label}: spell "${sp}" level must remain in 1..3 (got ${lvl})`);
  }
}

describe('Cross-Module Seam Contracts', () => {
  it('Seam 1: Full 10-Realm Atlas traversal, region entry healing & SaveStore JSON round-trip / corrupt recovery', () => {
    const difficulties: Difficulty[] = ['easy', 'standard', 'hard'];
    for (const diff of difficulties) {
      const state = createInitialCampaignState('campaign', diff);
      state.golems.push({ id: 'g0', variant: 'clay', name: 'Clay Colossus', maxHp: 380, hp: 90, damage: 20 });
      state.dragons.push({
        id: 'd0',
        element: 'fire',
        name: 'Ignis',
        maxHp: 690,
        hp: 210,
        damage: 48,
      });
      state.apprentices.push({
        id: 'a0',
        element: 'ice',
        name: 'Frost Acolyte',
        maxHp: 195,
        hp: 60,
        damage: 30,
      });

      let realmsVisited = 1;
      for (let step = 0; step < 12; step++) {
        // Walk from Tier 0 to Castle inside current region
        const availNodes = getAvailableNodeIds(state);
        assert.ok(availNodes.size >= 1, `[${diff}] Realm ${state.realmLevel} must expose start nodes`);
        const castle = state.nodes.find((n) => n.type === 'castle');
        assert.ok(castle, `[${diff}] Realm ${state.realmLevel} must contain a Castle`);

        // Mark active region cleared to advance Atlas
        const curRegion = state.regionAtlas.find((r) => r.id === state.currentRegionId);
        assert.ok(curRegion, `[${diff}] Active region must exist in regionAtlas`);
        curRegion.cleared = true;

        if (state.realmLevel >= state.maxRealmLevels) {
          assert.equal(curRegion.element, 'omni', `[${diff}] Final Realm 10 must be Omniking`);
          break;
        }

        const nextRegionIds = getAvailableRegionIds(state);
        assert.ok(nextRegionIds.size >= 1, `[${diff}] Cleared Realm ${state.realmLevel} must unlock next Realm`);
        const nextId = [...nextRegionIds][0];
        const nextRegion = state.regionAtlas.find((r) => r.id === nextId)!;

        state.royalGold = 62;
        enterRegion(state, nextRegion);
        realmsVisited++;

        const expectedBaselineGold = ROYAL_GOLD_ACCRUAL[diff].regionStart;
        assert.equal(
          state.royalGold,
          expectedBaselineGold,
          `[${diff}] Entering Realm ${state.realmLevel} must reset Royal Gold to difficulty baseline`
        );
        assert.equal(state.golems[0].hp, state.golems[0].maxHp, 'Region entry must heal Golems to 100%');
        assert.equal(state.dragons[0].hp, state.dragons[0].maxHp, 'Region entry must heal Dragons to 100%');
        assert.equal(state.apprentices[0].hp, state.apprentices[0].maxHp, 'Region entry must heal Apprentices to 100%');
        assertCampaignStateHealthy(state, `${diff} R${state.realmLevel}`);
      }
      assert.equal(realmsVisited, 10, `[${diff}] Must traverse all 10 realms up to Omniking`);
    }

    // SaveStore mid-run snapshot + localStorage persistence + corrupt payload recovery seam
    const fakeStorageMap = new Map<string, string>();
    const prevLocalStorage = (globalThis as { localStorage?: Storage }).localStorage;
    (globalThis as { localStorage?: Storage }).localStorage = {
      get length() {
        return fakeStorageMap.size;
      },
      clear: () => fakeStorageMap.clear(),
      getItem: (k: string) => fakeStorageMap.get(k) ?? null,
      key: (i: number) => [...fakeStorageMap.keys()][i] ?? null,
      removeItem: (k: string) => {
        fakeStorageMap.delete(k);
      },
      setItem: (k: string, v: string) => {
        fakeStorageMap.set(k, v);
      },
    };

    try {
      const store = createDefaultSaveStore();
      const slot = getActiveSlot(store);
      assert.equal(unlockTalentPoint(slot, 'talent_shield'), true);
      const runState = createInitialCampaignState('campaign', 'standard', slot.talents);
      applyTalentsToCampaignState(runState, slot.talents);
      runState.stolenGold = 185;
      saveCampaignSnapshot(store, runState);
      saveStore(store);

      const reloaded = loadSaveStore();
      const reloadedSlot = getActiveSlot(reloaded);
      assert.equal(reloadedSlot.talents.talent_shield, 1);
      assert.ok(reloadedSlot.savedRun, 'Saved campaign snapshot must survive localStorage round-trip');
      assert.equal(reloadedSlot.savedRun?.stolenGold, 185);
      assert.ok(
        computeBoneShieldMaxHp(
          reloadedSlot.savedRun!.maxHpBonus,
          reloadedSlot.savedRun!.shieldHpBonus,
          reloadedSlot.talents.talent_shield
        ) > 85
      );

      // Corrupt JSON in localStorage must fall back gracefully without throwing
      fakeStorageMap.set('necro_survival_saves_v1', '{broken_json');
      const recovered = loadSaveStore();
      assert.equal(recovered.slots.length, 3, 'Corrupt save payload must recover cleanly to 3 default slots');
    } finally {
      if (prevLocalStorage === undefined) {
        delete (globalThis as { localStorage?: Storage }).localStorage;
      } else {
        (globalThis as { localStorage?: Storage }).localStorage = prevLocalStorage;
      }
    }
  });

  it('Seam 2: Executing .apply(state) on every Town/Dragon/King/Shop reward preserves state invariants & valid SVG art', () => {
    const baseState = createInitialCampaignState('campaign', 'standard');
    baseState.stolenGold = 900;
    baseState.royalGold = 65;

    const syntheticNodes: CampaignNode[] = [
      { id: 's_neutral', tier: 0, lane: 0, name: 'Millbrook Hamlet', type: 'graveyard', townTheme: 'neutral', bossName: 'Warden', modifier: 'None', cleared: false, nextIds: [] },
      { id: 's_mountain', tier: 1, lane: 0, name: 'Ironpeak Hold', type: 'foundry', townTheme: 'mountain', bossName: 'Jarl', modifier: 'None', cleared: false, nextIds: [] },
      { id: 's_forest', tier: 1, lane: 1, name: 'Blackwood Clearing', type: 'graveyard', townTheme: 'forest', bossName: 'Ranger', modifier: 'None', cleared: false, nextIds: [], specialEvent: 'forest_squirrels' },
      { id: 's_temple', tier: 2, lane: 0, name: 'Moonwell Temple', type: 'treasury', townTheme: 'temple', bossName: 'Archmage', modifier: 'None', cleared: false, nextIds: [], specialEvent: 'arcane_uprising' },
      { id: 's_fire', tier: 2, lane: 1, name: 'Ashenforge Town', type: 'foundry', townTheme: 'fire', bossName: 'Forgemaster', modifier: 'None', cleared: false, nextIds: [], specialEvent: 'rival_necromancer' },
      { id: 's_ice', tier: 3, lane: 0, name: 'Rimebrook', type: 'graveyard', townTheme: 'ice', bossName: 'Frostlord', modifier: 'None', cleared: false, nextIds: [], specialEvent: 'dragon_intrusion', specialEventDragonElement: 'ice' },
      { id: 's_lair', tier: 3, lane: 1, name: 'Stormspire Summit', type: 'dragon_lair', townTheme: 'lightning', dragonElement: 'lightning', bossName: 'Voltscale', modifier: 'None', cleared: false, nextIds: [] },
    ];

    let appliedCount = 0;
    for (const node of syntheticNodes) {
      const rewards = buildNodeRewards(node, baseState);
      for (const opt of rewards) {
        const clone: CampaignState = JSON.parse(JSON.stringify(baseState));
        opt.apply(clone);
        assertCampaignStateHealthy(clone, `nodeReward:${node.id}:${opt.id}`);
        const svg = buildRewardItemArtSvg(opt);
        assert.ok(svg.includes('<svg') && svg.includes(`data-art-kind="${resolveRewardArtDescriptor(opt).kind}"`));
        appliedCount++;
      }
    }

    for (const opt of buildDragonChoiceRewards(syntheticNodes[6], baseState)) {
      const clone: CampaignState = JSON.parse(JSON.stringify(baseState));
      opt.apply(clone);
      assertCampaignStateHealthy(clone, `dragonChoice:${opt.id}`);
      appliedCount++;
    }

    for (const opt of buildKingSlayRewards(baseState)) {
      const clone: CampaignState = JSON.parse(JSON.stringify(baseState));
      opt.apply(clone);
      assertCampaignStateHealthy(clone, `kingReward:${opt.id}`);
      appliedCount++;
    }

    // Buy every shop item + reroll with Donkey Cart and buy refreshed items
    const shopState: CampaignState = JSON.parse(JSON.stringify(baseState));
    const initialShop = buildShopItems(shopState);
    assert.equal(initialShop.length, 5);
    for (const item of initialShop) {
      const beforeGold = shopState.stolenGold;
      item.apply(shopState);
      shopState.stolenGold = Math.max(0, beforeGold - item.cost);
      recordShopPurchase(shopState, item.id);
      assertCampaignStateHealthy(shopState, `shopItem:${item.id}`);
      assert.ok(getShopBoothArchetype(item.id).boothLabel.length > 0);
      appliedCount++;
    }

    shopState.stolenGold = SHOP_REROLL_COST + 500;
    assert.equal(rerollShop(shopState), true, 'Donkey Cart reroll must succeed when player has >= 100g');
    const rerolledShop = buildShopItems(shopState);
    assert.ok(rerolledShop.every((it) => !it.disabledReason?.startsWith('Sold Out')));
    assert.ok(appliedCount >= 28, `Expected >= 28 reward & shop .apply() mutations verified (got ${appliedCount})`);
  });

  it('Seam 3: Every generated node across a 10-Realm campaign resolves cleanly across Town Art, Shop, Boss Kit, Crowns, Souls, Dialogues & Music', () => {
    const state = createInitialCampaignState('campaign', 'standard');
    let checkedNodes = 0;

    for (let realm = 1; realm <= 10; realm++) {
      for (const node of state.nodes) {
        checkedNodes++;
        // 1. Town parchment vignette art
        const artId = resolveUniqueTownArtId(node);
        const meta = getTownArtMetadata(artId);
        assert.ok(meta.buildings.length >= 1 && meta.entities.length >= 2);
        const artSvg = buildUniqueTownSceneSvg(node, { variant: 'card' });
        assert.ok(artSvg.includes(`data-town-art="${artId}"`));

        // 2. Town-themed 3D Dark Market context & crowd plan
        const shopCtx = resolveShopTownContext({ ...state, currentNodeId: node.id });
        assert.equal(shopCtx.theme, node.townTheme);
        assert.ok(getShopMarketCrowdPlan(shopCtx.theme).length >= 4);

        // 3. Boss move kit, crown spec (none for dragons!) & persistent Boss Soul spec
        const bossKind = resolveNodeBossKind(node, state);
        const moveKit = BOSS_MOVE_KITS[bossKind];
        assert.ok(moveKit && moveKit.moveCount >= 4, `Boss "${bossKind}" on "${node.name}" must have >=4 moves`);
        if (isDragonBossKind(bossKind)) {
          assert.equal(BOSS_CROWN_SPECS[bossKind], undefined, `Dragon "${bossKind}" must NOT wear a crown`);
        } else {
          assert.ok(BOSS_CROWN_SPECS[bossKind], `Boss "${bossKind}" on "${node.name}" must have a crown spec`);
        }
        const soul = resolveBossSoulSpec(bossKind, node.townTheme, node.bossName);
        assert.equal(soul.neverDespawns, true);

        // 4. Decision dialogue & Heroic town-themed music (plus King multi-melody trumpet solos)
        const decisionKind = resolveDecisionDialogueKind(node);
        if (decisionKind) {
          const script = buildDecisionDialogueScript({
            kind: decisionKind,
            bossName: node.bossName,
            bossKind,
            townTheme: node.townTheme,
            dragonElement: node.dragonElement ?? node.specialEventDragonElement,
          });
          assert.ok(script.durationSec >= 5 && script.durationSec <= 10);
          assert.equal(getActiveDecisionBeat(script, 0.5).speakerSide, 'boss');
          assert.equal(getActiveDecisionBeat(script, script.beatSplitSec + 0.5).speakerSide, 'player');
          assert.ok(HEROIC_TOWN_MELODIES[node.townTheme]);
          assert.ok(getHeroicTownStep(node.townTheme, 0).note !== null);
        }
        if (node.type === 'castle' && isKingMusicTheme(node.townTheme)) {
          assert.ok(getKingMelodyStep(node.townTheme, 48).section.isTrumpetSolo);
        }
      }

      if (realm < 10) {
        const curRegion = state.regionAtlas.find((r) => r.id === state.currentRegionId)!;
        curRegion.cleared = true;
        const nextId = [...getAvailableRegionIds(state)][0];
        enterRegion(state, state.regionAtlas.find((r) => r.id === nextId)!);
      }
    }

    assert.ok(checkedNodes >= 50, `Expected full 10-realm campaign audit to verify >=50 nodes (checked ${checkedNodes})`);
  });

  it('Seam 4: Combat lifecycle seam — 2s ground-emerge -> Omniking stages -> boss death -> enemy-clear Boss Soul gate -> decision two-shot -> player death replay', () => {
    // Arrival teleportation seam (2.0s ground-emergence)
    const arriveStart = computeTownTeleportPhase(0, false);
    const arriveEnd = computeTownTeleportPhase(TOWN_TELEPORT_ARRIVE_SEC, false);
    assert.equal(arriveStart.phase, 'arrive');
    assert.equal(arriveEnd.phase, 'done');
    assert.ok(computeGroundEmergeArrival(0).emergeY < -1.5);
    assert.equal(computeGroundEmergeArrival(1).emergeY, 0);

    // Omniking multi-stage + scaling Rival ambush seam
    assert.equal(resolveOmnikingStage(0.2).activeElements.length, 4);
    assert.ok(computeOmnikingRivalScaling(4).hpMult > computeOmnikingRivalScaling(1).hpMult * 2);

    // Boss death zoom -> sealed soul -> enemy clear -> unseal -> collect -> two-shot decision dialogue
    assert.equal(evaluateBossDeathScene(1.1).done, true);
    const soulSpec = resolveBossSoulSpec('dragon_fire', 'fire', 'Ignis');
    assert.equal(canUnsealBossSoul(2), false);
    assert.equal(canEndTownRound(2, true), false);
    assert.equal(canUnsealBossSoul(0), true);
    const claimed = stepBossSoulPickup({ x: 1.0, z: 0, collected: false }, 0, 0, soulSpec, 0.05);
    assert.equal(canEndTownRound(0, claimed.collected), true);
    const twoShot = computeTwoShotCameraFrame({ x: 0, z: 0 }, { x: 4.4, z: -1.4 });
    assert.ok(twoShot.zoomFrustum >= 11.4 && twoShot.zoomFrustum <= 16.8);

    // Player slow-mo death fade + DeathReplayRecorder narrative seam
    const pEnd = evaluatePlayerDeathScene(2.7);
    assert.equal(pEnd.done, true);
    assert.equal(pEnd.bodyOpacity, 0);

    const recorder = new DeathReplayRecorder();
    recorder.reset();
    recorder.recordHit({
      t: 14.2,
      damage: 45,
      blocked: 20,
      hpBefore: 45,
      hpAfter: 0,
      sourceLabel: "Aurelius's Omnicrown Cataclysm",
      fatal: true,
      x: 2,
      z: -1,
    });
    const replay = recorder.finalize({
      deathTimeSec: 14.2,
      townName: 'The Eternal Throne',
      townTheme: 'omni',
      waveLabel: 'Boss Wave',
      realmLevel: 10,
      skeletonsRemaining: 4,
      causeReason: 'Slain by Omnicrown Cataclysm',
      fallbackKiller: 'Aurelius',
      finalFrame: {
        t: 14.2,
        playerX: 2,
        playerZ: -1,
        playerHp: 0,
        playerMaxHp: 220,
        shieldHp: 0,
        playerHitFlash: true,
        playerDead: true,
        units: [],
        projectiles: [],
        hazards: [],
      },
    });
    const narrative = buildDeathNarrative(replay);
    assert.ok(narrative.headline.includes('Omnicrown Cataclysm'));
    assert.ok(narrative.hitLines.some((l) => l.includes('FATAL')));
  });

  it('Seam 5: Telemetry NDJSON serialization & SpatialHashGrid boundary/reset hygiene', () => {
    const before = telemetry.getEventCount();
    telemetry.startRun({ mode: 'campaign', difficulty: 'standard' });
    telemetry.setRunTime(12.34);
    telemetry.log('boss_kill', { bossKind: 'king_fire', timeToKillSec: 12.3 });
    assert.ok(telemetry.getEventCount() >= before + 2);

    const lines = telemetry.toJsonl().trim().split('\n');
    const last = JSON.parse(lines[lines.length - 1]) as { event: string; tSec: number; ts: string };
    assert.equal(last.event, 'boss_kill');
    assert.equal(last.tSec, 12.34);
    assert.ok(Date.parse(last.ts) > 0);

    // SpatialHashGrid negative coordinates, exact cell boundaries (cellSize = 2.5) & frame clear hygiene
    const grid = new SpatialHashGrid<{ id: number; x: number; z: number }>(2.5);
    grid.insert({ id: 1, x: -2.5, z: -2.5 });
    grid.insert({ id: 2, x: 0, z: 0 });
    grid.insert({ id: 3, x: 2.5, z: 2.5 });
    grid.insert({ id: 4, x: 18.0, z: -14.0 });

    const hits = grid.queryRadius(0, 0, 3.6);
    const ids = hits.map((h) => h.id).sort((a, b) => a - b);
    assert.deepEqual(ids, [1, 2, 3], 'Exact cell-boundary & negative-coord query must match cleanly without duplicates');

    // Frame reset must leave zero ghost references
    grid.clear();
    assert.equal(grid.queryRadius(0, 0, 50).length, 0, 'Cleared grid must return zero stale entities');
    assert.equal(grid.getOccupiedCells().length, 0);
  });

  it('Seam 6: Soul Economy pickups, corpse raise cost, horde upkeep starvation, dying minion soul fade & skull missile shots', () => {
    const maxS = computeMaxSouls(20);
    const startS = computeStartingSouls(20);
    assert.ok(maxS >= 30 && startS > 0 && startS < maxS);

    // Enemy soul drop scaling strictly graded: basic < elite < miniboss < boss
    assert.ok(
      SOUL_TIER_VALUES.basic < SOUL_TIER_VALUES.elite &&
      SOUL_TIER_VALUES.elite < SOUL_TIER_VALUES.miniboss &&
      SOUL_TIER_VALUES.miniboss < SOUL_TIER_VALUES.boss
    );
    assert.equal(getEnemySoulDropValue('militia', false), SOUL_TIER_VALUES.basic);
    assert.equal(getEnemySoulDropValue('knight', false), SOUL_TIER_VALUES.elite);
    assert.equal(getEnemySoulDropValue('giant', false), SOUL_TIER_VALUES.elite);
    assert.equal(getEnemySoulDropValue('lightning_eagle', false), SOUL_TIER_VALUES.miniboss);
    assert.equal(getEnemySoulDropValue('king_fire', true), SOUL_TIER_VALUES.boss);

    // Free grace horde has zero upkeep; oversized hordes drain Souls and starve when empty
    assert.equal(computeHordeSoulUpkeepPerSec(5, 1), 0);
    const heavyDrain = computeHordeSoulUpkeepPerSec(18, 3);
    assert.ok(heavyDrain > 1.5, 'Large horde must incur meaningful Soul upkeep');
    const drained = stepSoulMeterUpkeep(0.5, maxS, 18, 3, 2.0);
    assert.equal(drained.soulsAfter, 0);
    assert.equal(drained.starving, true, 'Running out of Souls with excess horde must trigger starvation');

    // Corpses require BOTH cap space AND sufficient Souls to raise
    assert.equal(canRaiseCorpseWithSouls(4, 15, 0), false, 'Cannot raise corpses with 0 Souls');
    assert.equal(canRaiseCorpseWithSouls(4, 15, SOUL_ECONOMY.raiseSkeletonCost), true);
    assert.equal(canRaiseCorpseWithSouls(15, 15, 20), false);

    // Spirit Taproot 2-tier root talent: Tier I = 50% less Spirit (0.5x), Tier II = 75% less Spirit (0.25x)
    assert.equal(computeSpiritRootsCostMultiplier(0), 1.0);
    assert.equal(computeSpiritRootsCostMultiplier(1), 0.5);
    assert.equal(computeSpiritRootsCostMultiplier(2), 0.25);
    assert.equal(computeHordeReplenishSpiritCost(0), SOUL_ECONOMY.raiseSkeletonCost);
    assert.equal(computeHordeReplenishSpiritCost(1), SOUL_ECONOMY.raiseSkeletonCost * 0.5);
    assert.equal(computeHordeReplenishSpiritCost(2), SOUL_ECONOMY.raiseSkeletonCost * 0.25);
    assert.ok(Math.abs(computeHordeSoulUpkeepPerSec(18, 3, 1) - heavyDrain * 0.5) < 1e-9);
    assert.ok(Math.abs(computeHordeSoulUpkeepPerSec(18, 3, 2) - heavyDrain * 0.25) < 1e-9);
    assert.equal(canRaiseCorpseWithSouls(4, 15, 0.75, 0), false);
    assert.equal(canRaiseCorpseWithSouls(4, 15, 0.75, 1), true, 'Tier I Spirit Taproot allows raising at 50% Spirit cost');
    assert.equal(canRaiseCorpseWithSouls(4, 15, 0.38, 1), false);
    assert.equal(canRaiseCorpseWithSouls(4, 15, 0.38, 2), true, 'Tier II Spirit Taproot allows raising at 25% Spirit cost (-75%)');

    // Dropped enemy Soul magnetic pull & pickup
    const farSoul = stepEnemySoulDrop({ x: 12, z: 0, age: 1, maxAge: 22 }, 0, 0, 0.1);
    assert.equal(farSoul.pulling, false);
    assert.equal(farSoul.collected, false);
    const nearSoul = stepEnemySoulDrop({ x: 3.0, z: 0, age: 1, maxAge: 22 }, 0, 0, 0.25);
    assert.equal(nearSoul.pulling, true);
    assert.ok(nearSoul.x < 3.0);
    const pickedSoul = stepEnemySoulDrop({ x: 0.8, z: 0, age: 1, maxAge: 22 }, 0, 0, 0.1);
    assert.equal(pickedSoul.collected, true);

    // Dying horde minion collapse + rising fading soul animation curve
    const mStart = evaluateMinionSoulFade(0);
    const mMid = evaluateMinionSoulFade(MINION_DEATH_ANIM_DURATION_SEC * 0.5);
    const mEnd = evaluateMinionSoulFade(MINION_DEATH_ANIM_DURATION_SEC);
    assert.equal(mStart.bodyOpacity, 1);
    assert.ok(mMid.soulY > mStart.soulY && mMid.bodyScaleY < 0.3 && mMid.soulOpacity > 0.2);
    assert.equal(mEnd.done, true);
    assert.equal(mEnd.bodyOpacity, 0);
    assert.equal(mEnd.soulOpacity, 0);

    // Random Magic Missile skull shots trigger cleanly
    assert.equal(shouldMissileBeSkull(0, 1, () => 0.1), true);
    assert.equal(shouldMissileBeSkull(0, 1, () => 0.9), false);
    assert.equal(shouldMissileBeSkull(1, 3, () => 0.6), true);
  });

  it('Seam 7: Friendly Dragon Breath of Fire Cone geometry hits enemies in front cone, includes radii, and excludes rear/out-of-range targets', () => {
    // Facing +Z (facingRad = 0 -> forward = (0, +1))
    const origin = computeDragonBreathConeOrigin(0, 0, 0);
    assert.ok(Math.abs(origin.mouthX) < 1e-9);
    assert.equal(origin.mouthZ, ALLY_DRAGON_BREATH_CONE.mouthOffsetForward);
    assert.equal(origin.tipZ, origin.mouthZ + ALLY_DRAGON_BREATH_CONE.range);

    // Centerline enemy directly in front of jaws -> HIT
    assert.equal(
      isTargetInDragonBreathCone(origin.mouthX, origin.mouthZ, 0, 0, origin.mouthZ + 5.0, 0.5),
      true
    );
    // Enemy inside the wide cone arc (~25 deg off center, within ~32 deg half-angle) -> HIT
    assert.equal(
      isTargetInDragonBreathCone(origin.mouthX, origin.mouthZ, 0, 2.5, origin.mouthZ + 5.5, 0.45),
      true
    );
    // Large boss slightly past cone range whose radius overlaps cone tip -> HIT (Invariant #2)
    assert.equal(
      isTargetInDragonBreathCone(
        origin.mouthX,
        origin.mouthZ,
        0,
        0,
        origin.mouthZ + ALLY_DRAGON_BREATH_CONE.range + 0.9,
        1.2
      ),
      true
    );
    // Enemy strictly beyond range + radius -> MISS
    assert.equal(
      isTargetInDragonBreathCone(
        origin.mouthX,
        origin.mouthZ,
        0,
        0,
        origin.mouthZ + ALLY_DRAGON_BREATH_CONE.range + 2.5,
        0.5
      ),
      false
    );
    // Enemy flanking 90 deg to the side -> MISS
    assert.equal(
      isTargetInDragonBreathCone(origin.mouthX, origin.mouthZ, 0, 6.0, origin.mouthZ, 0.5),
      false
    );
    // Enemy directly behind the dragon -> MISS
    assert.equal(
      isTargetInDragonBreathCone(origin.mouthX, origin.mouthZ, 0, 0, origin.mouthZ - 4.0, 0.5),
      false
    );

    // Wraparound angle near -PI / +PI (facing -Z) works identically
    const southFacing = Math.PI;
    assert.equal(
      isTargetInDragonBreathCone(0, 0, southFacing, 1.5, -6.0, 0.5),
      true,
      'South-facing breath cone must handle PI wraparound cleanly'
    );
    assert.equal(
      isTargetInDragonBreathCone(0, 0, southFacing, 0, 5.0, 0.5),
      false,
      'North enemy behind south-facing dragon must not be hit'
    );

    // Absolute Ice Storm (talent_ice >= 3) stays localized to its +38% animation radius (not map-wide)
    const baseT1 = 4.2;
    const baseT3 = 7.4;
    assert.equal(computeFrostNovaRadius(baseT1, false), baseT1);
    assert.ok(Math.abs(computeFrostNovaRadius(baseT1, true) - baseT1 * ICE_STORM_ULT_TUNING.radiusMult) < 1e-9);
    const ultT3Radius = computeFrostNovaRadius(baseT3, true);
    assert.ok(ultT3Radius > baseT3 && ultT3Radius < 12, 'Ice Storm must stay localized and match its animation size');
  });

  it('Seam 8: 100% Royal Gold triggers 10s warning -> winnable Royal Retinue (1 Knight Boss + 2 Escorts, 500G) & >=50G boss kill bounties', () => {
    // 100% Royal Gold alert state transitions cleanly without instant game-over
    assert.equal(getRoyalGoldAlert(49), 'none');
    assert.equal(getRoyalGoldAlert(50), 'mobilized');
    assert.equal(getRoyalGoldAlert(75), 'bounty');
    assert.equal(getRoyalGoldAlert(100), 'retinue');

    // Tuning matches spec: 10s countdown, 2 escorts, 500G reward, pool relief on spawn
    assert.equal(ROYAL_RETINUE_TUNING.warningCountdownSec, 10);
    assert.equal(ROYAL_RETINUE_TUNING.escortCount, 2);
    assert.equal(ROYAL_RETINUE_TUNING.rewardGold, 500);
    assert.ok(ROYAL_RETINUE_TUNING.poolSpendOnSpawn > 0);

    // Trigger state machine: reaching 100% warns & sets 10s timer -> 3s final warning -> spawns at 0s
    const idle = stepRoyalRetinueTrigger(99.5, 0, false, 0.5);
    assert.equal(idle.shouldWarn, false);
    assert.equal(idle.shouldSpawn, false);

    const start = stepRoyalRetinueTrigger(100, 0, false, 0.1);
    assert.equal(start.shouldWarn, true);
    assert.equal(start.countdownSec, 10);
    assert.equal(start.shouldSpawn, false);

    const mid = stepRoyalRetinueTrigger(100, start.countdownSec, false, 6.5);
    assert.equal(mid.shouldWarn, false);
    assert.equal(mid.shouldWarnFinal, false);
    assert.equal(mid.shouldSpawn, false);

    const warn3 = stepRoyalRetinueTrigger(100, mid.countdownSec, false, 1.0);
    assert.equal(warn3.shouldWarnFinal, true, 'Crossing 3s must emit final warning');
    assert.equal(warn3.shouldSpawn, false);

    const spawn = stepRoyalRetinueTrigger(100, warn3.countdownSec, false, 3.0);
    assert.equal(spawn.shouldSpawn, true, 'Countdown reaching 0 must spawn the Royal Retinue');
    assert.equal(spawn.countdownSec, 0);

    // While Retinue is active, reaching 100% does not double-trigger
    const suppressed = stepRoyalRetinueTrigger(100, 0, true, 0.5);
    assert.equal(suppressed.shouldWarn, false);
    assert.equal(suppressed.shouldSpawn, false);

    // Dedicated Royal Gold cutscene metadata
    const cut = getSpecialEventCutscene('royal_retinue', { bossName: 'Sir Aurelian, Grand Royal Collector' });
    assert.ok(cut.role.includes('Royal Gold') && cut.quote.includes('500G'));

    // Every boss kill grants at least 50G
    const allBossKinds: UnitKind[] = [
      'champion',
      'arcane_archmage',
      'squirrel_king',
      'rival_necromancer',
      'dragon_fire',
      'dragon_ice',
      'dragon_lightning',
      'king',
      'king_fire',
      'king_ice',
      'king_lightning',
      'omniking',
    ];
    for (const bk of allBossKinds) {
      assert.ok(
        computeBossKillGoldReward(bk) >= BOSS_KILL_MIN_GOLD,
        `${bk} boss kill must award at least ${BOSS_KILL_MIN_GOLD}G`
      );
    }
    assert.equal(computeBossKillGoldReward('champion'), 50);
    assert.equal(computeBossKillGoldReward('arcane_archmage'), 50);

    // Menu version badge stays strictly synced with package.json version (starts at 0.1.0)
    const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8')) as { version: string };
    assert.equal(APP_VERSION, pkg.version);
    assert.equal(APP_VERSION_LABEL, `v${pkg.version}`);

    // Royal Gold accrual is slow, monotonic across difficulties, and well below old aggressive rates
    assert.ok(
      ROYAL_GOLD_ACCRUAL.easy.perSec < ROYAL_GOLD_ACCRUAL.standard.perSec &&
      ROYAL_GOLD_ACCRUAL.standard.perSec < ROYAL_GOLD_ACCRUAL.hard.perSec
    );
    assert.ok(ROYAL_GOLD_ACCRUAL.standard.perSec <= 0.1, 'Normal battle Royal Gold accrual must stay slow (<= 0.1%/s)');
    assert.ok(ROYAL_GOLD_ACCRUAL.hard.perSec <= 0.15, 'Hard battle Royal Gold accrual must stay slow (<= 0.15%/s)');
    assert.ok(ROYAL_GOLD_ACCRUAL.standard.perTravel <= 3, 'Normal travel Royal Gold jump must stay gentle (<= 3%)');

    // Seam 9a: Talent Points are rewarded ONLY on King Soul pickup (Elemental Kings + Omniking)
    const kingKinds: UnitKind[] = ['king', 'king_fire', 'king_ice', 'king_lightning', 'omniking'];
    const nonKingBossKinds: UnitKind[] = [
      'champion',
      'arcane_archmage',
      'squirrel_king',
      'rival_necromancer',
      'dragon_fire',
      'dragon_ice',
      'dragon_lightning',
    ];
    for (const k of kingKinds) {
      assert.equal(isKingBossKind(k), true);
      assert.equal(
        shouldRewardTalentPointOnSoulPickup(resolveBossSoulSpec(k)),
        true,
        `${k} soul pickup must reward a Talent Point`
      );
    }
    for (const nk of nonKingBossKinds) {
      assert.equal(isKingBossKind(nk), false);
      assert.equal(
        shouldRewardTalentPointOnSoulPickup(resolveBossSoulSpec(nk)),
        false,
        `${nk} soul pickup must NOT reward a Talent Point`
      );
    }

    // Seam 9b: Dragon encounters are rare (never on Realm 1, <= 4 lairs across 10 Realms, low intrusion roll)
    for (const tiers of [3, 5, 7] as const) {
      assert.equal(shouldRealmHaveDragonLair(1, tiers), false, 'Realm 1 must never spawn a Dragon Lair');
      let totalLairs = 0;
      for (let realm = 1; realm <= 10; realm++) {
        const map = generateKingdomMap('fire', 'King Test', realm, tiers);
        const lairs = map.filter((n) => n.type === 'dragon_lair').length;
        assert.ok(lairs <= 1, `Realm ${realm} (${tiers}-tier) must have at most 1 Dragon Lair`);
        totalLairs += lairs;
      }
      assert.ok(totalLairs >= 2 && totalLairs <= 4, `${tiers}-tier 10-realm run should have 2–4 rare Dragon Lairs, got ${totalLairs}`);
    }
    assert.ok(DRAGON_ENCOUNTER_RARITY.intrusionHashThreshold <= 12);
    // Realm 1 mountain/elemental nodes must never roll dragon_intrusion
    for (let seed = 0; seed < 50; seed++) {
      const r1Pick = pickSpecialEventForNode({
        tier: 1,
        lastTierIdx: 4,
        lane: 1,
        nodeType: 'foundry',
        townTheme: 'mountain',
        realmLevel: 1,
        seed,
      });
      assert.notEqual(r1Pick.event, 'dragon_intrusion');
    }

    // Seam 9c: SemVer auto-increment computation works for patch / minor / major
    assert.equal(computeNextVersion('0.1.0', 'patch'), '0.1.1');
    assert.equal(computeNextVersion('0.1.4', 'minor'), '0.2.0');
    assert.equal(computeNextVersion('0.2.3', 'major'), '1.0.0');

    // Seam 10a: Endless Mode (Skirmish) gets progressively harder across waves (HP, DMG, armor, wave counts, milestone bosses)
    const sk1 = computeSkirmishScaling(1);
    const sk5 = computeSkirmishScaling(5);
    const sk12 = computeSkirmishScaling(12);
    assert.ok(sk1.hpMult < sk5.hpMult && sk5.hpMult < sk12.hpMult);
    assert.ok(sk1.dmgMult < sk5.dmgMult && sk5.dmgMult < sk12.dmgMult);
    assert.ok(sk1.waveIntervalSec > sk12.waveIntervalSec);
    assert.equal(computeSkirmishScaling(3).milestoneBossKind, 'champion');
    assert.equal(computeSkirmishScaling(9).milestoneBossKind, 'king_fire');
    const skUnitW1 = computeUnitScaling({ faction: 'enemy', difficulty: 'standard', realmLevel: 1, nodeTier: null, royalGold: 0, isCampaign: false, skirmishWave: 1 });
    const skUnitW12 = computeUnitScaling({ faction: 'enemy', difficulty: 'standard', realmLevel: 1, nodeTier: null, royalGold: 0, isCampaign: false, skirmishWave: 12 });
    assert.ok(skUnitW12.hpMult > skUnitW1.hpMult * 2.5);
    const wc1 = computeSkirmishWaveCounts(1);
    const wc12 = computeSkirmishWaveCounts(12);
    assert.ok(wc12.militia > wc1.militia && wc12.knights > wc1.knights && wc12.giants > wc1.giants);

    // Seam 10b: Bosses get progressively harder across Tiers, Realms & Difficulties
    const bEarly = computeBossProgressionScaling({ realmLevel: 1, nodeTier: 0, difficulty: 'standard', conqueredCount: 0 });
    const bMid = computeBossProgressionScaling({ realmLevel: 5, nodeTier: 3, difficulty: 'standard', conqueredCount: 16 });
    const bLateHard = computeBossProgressionScaling({ realmLevel: 10, nodeTier: 6, difficulty: 'hard', conqueredCount: 55 });
    assert.ok(bEarly.hpMult < bMid.hpMult && bMid.hpMult < bLateHard.hpMult);
    assert.ok(bEarly.dmgMult < bMid.dmgMult && bMid.dmgMult < bLateHard.dmgMult);
    assert.ok(bEarly.bonusArmor < bLateHard.bonusArmor);
    assert.ok(bEarly.specialCdMult > bMid.specialCdMult && bMid.specialCdMult >= bLateHard.specialCdMult);

    // Seam 10c: Kings summon >=1 Royal Knight, scaling progressively more with Realm/Tier/Difficulty/Omniking
    const kEasyR1 = computeKingRoyalKnightSummon({ realmLevel: 1, nodeTier: 2, difficulty: 'easy' });
    const kNormR5 = computeKingRoyalKnightSummon({ realmLevel: 5, nodeTier: 4, difficulty: 'standard' });
    const kHardOmni = computeKingRoyalKnightSummon({ realmLevel: 10, nodeTier: 6, difficulty: 'hard', isOmniking: true });
    assert.ok(kEasyR1.count >= 1);
    assert.ok(kEasyR1.count < kNormR5.count && kNormR5.count < kHardOmni.count);
    assert.ok(kEasyR1.cooldownSec > kHardOmni.cooldownSec);

    // Seam 10d: Dragons have NO crowns; ONLY tamed dragons wear golden neck chains
    assert.equal(hasTamedDragonNeckChains('ally_dragon_fire'), true);
    assert.equal(hasTamedDragonNeckChains('ally_dragon_ice'), true);
    assert.equal(hasTamedDragonNeckChains('ally_dragon_lightning'), true);
    assert.equal(hasTamedDragonNeckChains('dragon_fire'), false);
    assert.equal(hasTamedDragonNeckChains('dragon_ice'), false);
    assert.equal(hasTamedDragonNeckChains('king_fire'), false);
    assert.ok(TAMED_DRAGON_CHAIN_SPEC.collarRings >= 2 && TAMED_DRAGON_CHAIN_SPEC.danglingStrands >= 3);

    // Seam 11a: Upgraded Chain Lightning ("Volt") burns net Mana faster than recovery when cast continuously
    const volt1 = getSpellTierSpec('chain_lightning', 1);
    const volt2 = getSpellTierSpec('chain_lightning', 2);
    const volt3 = getSpellTierSpec('chain_lightning', 3);
    assert.ok(volt1.baseDamage < volt2.baseDamage && volt2.baseDamage < volt3.baseDamage);
    assert.ok(volt3.baseDamage <= 125, 'Upgraded Volt damage should be slightly reduced from 145');
    const maxVoltRefund = computeChainLightningManaRefund(20);
    assert.equal(maxVoltRefund, CHAIN_LIGHTNING_MANA_SIPHON.maxRefund);
    const baseManaRegenPerSec = 11;
    const talentManaRegenPerSec = 17; // Base 11 + Rank 3 Tempest Conduit (+6/s)
    const volt2NetBurnPerSec = (volt2.manaCost - maxVoltRefund) / volt2.cooldown;
    const volt3NetBurnPerSec = (volt3.manaCost - maxVoltRefund) / volt3.cooldown;
    assert.ok(volt2NetBurnPerSec > baseManaRegenPerSec, 'Volt II continuous casting must drain Mana');
    assert.ok(volt3NetBurnPerSec > talentManaRegenPerSec, 'Volt III continuous casting must drain Mana even with Tempest Conduit');

    // Seam 11b: Lightning town overhead clouds forecast and strike inside the playable arena
    assert.ok(HAZARD_TUNING.lightning.cloudBoltDelay >= 1.5, 'Cloud bolts must be clearly forecasted');
    const sampleClouds = [
      { x: 5, y: 12, z: 4, index: 0 },
      { x: -8, y: 12.5, z: 6, index: 1 },
      { x: 26, y: 14, z: 0, index: 2 }, // outside arenaRadius=21 -> must be filtered out
    ];
    const pickedClouds = pickOverheadCloudStrikeTargets(sampleClouds, 21, 3, () => 0.1);
    assert.equal(pickedClouds.length, 2);
    assert.ok(pickedClouds.every((c) => Math.hypot(c.x, c.z) <= 19));

    // Seam 11c: Souls regenerate Bone Shield when the Soul Meter is full
    const notFull = computeSoulOverflowShieldGain(10, 30, 2, 40, 100);
    assert.equal(notFull.soulsAfter, 12);
    assert.equal(notFull.shieldGained, 0, 'Souls must not regenerate shield before Soul Meter is full');
    const fullZeroShield = computeSoulOverflowShieldGain(30, 30, 2, 0, 100);
    assert.equal(fullZeroShield.soulsAfter, 30);
    assert.equal(fullZeroShield.shieldGained, 2 * SOUL_ECONOMY.soulOverflowShieldPerPoint);
    assert.equal(fullZeroShield.shieldHpAfter, 2 * SOUL_ECONOMY.soulOverflowShieldPerPoint);
    const partialOverflow = computeSoulOverflowShieldGain(29, 30, 3, 95, 100);
    assert.equal(partialOverflow.soulsAfter, 30);
    assert.equal(partialOverflow.overflowSouls, 2);
    assert.equal(partialOverflow.shieldHpAfter, 100, 'Shield regeneration must clamp to maxShieldHp');
    assert.equal(partialOverflow.shieldGained, 5);

    // Seam 11d: No boss hit may deal more damage than the player's full health
    assert.equal(isBossDamageSource({ kind: 'omniking' }), true);
    assert.equal(isBossDamageSource({ label: "Omniking's Omnicrown Cataclysm" }), true);
    assert.equal(isBossDamageSource({ kind: 'militia', label: 'Militia' }), false);
    assert.equal(capBossHitDamageToPlayer(320, 180, true), 179);
    assert.equal(capBossHitDamageToPlayer(95, 180, true), 95);
    assert.equal(capBossHitDamageToPlayer(250, 180, false), 250);

    // Seam 12a: Souls heal an injured player FIRST before filling Soul Meter or summoning new horde
    assert.ok(computeSoulHealPerPoint(2) >= SOUL_ECONOMY.soulPriorityHealBase);
    assert.ok(computeSoulHealPerPoint(5) > computeSoulHealPerPoint(2));

    // When injured, a 2-Soul pickup goes entirely into healing first (0 added to Soul Meter while still injured)
    const healOnly = resolveSoulPickupAllocation({
      playerHp: 100,
      playerMaxHp: 160,
      currentSouls: 5,
      maxSouls: 30,
      pickedSoulValue: 2,
      soulSiphonHeal: 2,
      currentShieldHp: 0,
      maxShieldHp: 100,
    });
    assert.equal(healOnly.hpGained, 20);
    assert.equal(healOnly.hpAfter, 120);
    assert.equal(healOnly.soulsAddedToMeter, 0, 'Souls must heal player first before filling Soul Meter');
    assert.equal(healOnly.soulsAfter, 5);

    // When only slightly injured (5 HP missing), excess Soul value flows into the Soul Meter after topping off HP
    const healThenMeter = resolveSoulPickupAllocation({
      playerHp: 155,
      playerMaxHp: 160,
      currentSouls: 10,
      maxSouls: 30,
      pickedSoulValue: 2,
      soulSiphonHeal: 2,
      currentShieldHp: 0,
      maxShieldHp: 100,
    });
    assert.equal(healThenMeter.hpAfter, 160);
    assert.equal(healThenMeter.hpGained, 5);
    assert.equal(healThenMeter.soulsSpentOnHeal, 0.5);
    assert.equal(healThenMeter.soulsAfter, 11.5);

    // Stored Souls channel into healing the player before corpses can raise new skeletons
    const meterHeal = stepSoulMeterHealFirst({
      playerHp: 120,
      playerMaxHp: 160,
      currentSouls: 10,
      soulSiphonHeal: 2,
      dt: 1.0,
    });
    assert.equal(meterHeal.isHealing, true);
    assert.equal(meterHeal.soulsSpent, SOUL_ECONOMY.soulMeterHealDrainPerSec);
    assert.equal(meterHeal.hpGained, SOUL_ECONOMY.soulMeterHealDrainPerSec * 10);
    assert.equal(canRaiseCorpseWithSouls(4, 14, 10, 0, true), false, 'Corpses must NOT consume Souls to summon while player needs healing');
    assert.equal(canRaiseCorpseWithSouls(4, 14, 10, 0, false), true, 'Corpses resume raising once player is healed');

    // Seam 12b: Strengthened Horde base stats, progressive Realm/Tier/Endless scaling & AoE one-shot resilience
    assert.ok(UNIT_STATS.skeleton.maxHp >= 75 && UNIT_STATS.skeleton.armor >= 2);
    assert.ok(UNIT_STATS.skeleton_brute.maxHp >= 220 && UNIT_STATS.skeleton_brute.armor >= 8);
    assert.ok(UNIT_STATS.golem_clay.maxHp >= 500 && UNIT_STATS.ally_dragon_fire.maxHp >= 900);

    const hR1 = computePlayerHordeScaling({ realmLevel: 1, nodeTier: 0, isCampaign: true });
    const hR5 = computePlayerHordeScaling({ realmLevel: 5, nodeTier: 3, isCampaign: true });
    assert.equal(hR1.hpMult, 1);
    assert.ok(hR5.hpMult > 1.9 && hR5.dmgMult > 1.7 && hR5.bonusArmor >= 2);

    const hSk1 = computePlayerHordeScaling({ realmLevel: 1, nodeTier: null, isCampaign: false, skirmishWave: 1 });
    const hSk10 = computePlayerHordeScaling({ realmLevel: 1, nodeTier: null, isCampaign: false, skirmishWave: 10 });
    assert.ok(hSk10.hpMult > hSk1.hpMult * 1.9 && hSk10.dmgMult > hSk1.dmgMult * 1.7);

    // Friendly horde minions mitigate incoming damage and cannot be one-shot from full HP
    const cappedMinionHit = applyHordeIncomingDamageMitigation(200, 100, true);
    assert.ok(
      cappedMinionHit <= Math.floor(100 * HORDE_RESILIENCE_TUNING.maxSingleHitHpRatio),
      'No single hit may wipe a healthy horde minion in one blow'
    );
    assert.equal(applyHordeIncomingDamageMitigation(200, 100, false), 200);

    // Seam 13: Colossal Squirrel King, much larger squirrel horde & guaranteed Recruit Squirrel King + Horde reward
    assert.ok(
      UNIT_STATS.squirrel_king.scale >= 2.5 && UNIT_STATS.squirrel_king.maxHp >= 2400,
      'Squirrel King boss must be much larger with much higher HP'
    );
    assert.ok(
      UNIT_STATS.ally_squirrel_king.scale >= 2.2 && UNIT_STATS.ally_squirrel_king.maxHp >= 800,
      'Recruited allied Squirrel King Lieutenant must be large and tanky'
    );
    assert.ok(
      SQUIRREL_EVENT_TUNING.bossLivingSquirrelCap >= 40 && SQUIRREL_EVENT_TUNING.ambushMaxWaves >= 6,
      'Squirrel King horde cap & wave count must support a much larger squirrel swarm'
    );
    const sqState = createInitialCampaignState('campaign', 'standard');
    const sqNode: CampaignNode = {
      id: 'forest_sq_event',
      tier: 2,
      lane: 0,
      name: 'Briarwood Canopy',
      type: 'graveyard',
      townTheme: 'forest',
      specialEvent: 'forest_squirrels',
      bossName: 'Acorn-Lord Skitterfang',
      cleared: false,
      nextIds: [],
    };
    const sqRewards = buildNodeRewards(sqNode, sqState);
    const recruitOpt = sqRewards.find((r) => r.id === 'recruit_squirrel_king');
    const hoardOpt = sqRewards.find((r) => r.id === 'squirrel_spoils');
    assert.ok(recruitOpt, 'Squirrel King Hoard rewards must ALWAYS include recruiting the Squirrel King & Horde');
    assert.ok(hoardOpt, 'Squirrel King Hoard plunder option must also remain available');
    assert.equal(resolveRewardArtDescriptor(recruitOpt!).kind, 'squirrel_hoard');

    // Applying the recruit reward adds a persistent Squirrel King Lieutenant with his allied squirrel swarm
    recruitOpt!.apply(sqState);
    assert.equal(sqState.squirrelKings?.length, 1);
    assert.equal(sqState.squirrelKings![0].name, 'Acorn-Lord Skitterfang');
    assert.ok(sqState.squirrelKings![0].swarmSize >= SQUIRREL_EVENT_TUNING.allyInitialSwarmSize);
    assert.ok(sqState.squirrelKings![0].maxHp >= UNIT_STATS.ally_squirrel_king.maxHp);

    // Seam 14: Expanded environmental hazards across ALL biomes, Character Screen stats, and Starting Graveyard + Unrecruitable Friendly Skeleton Ghosts
    const allHazardThemes = [
      'neutral',
      'mountain',
      'forest',
      'fire',
      'ice',
      'temple',
      'lightning',
      'omni',
    ] as const;
    for (const th of allHazardThemes) {
      assert.ok(
        getThemeHazardNames(th).length >= 1,
        `Theme "${th}" must define at least 1 environmental hazard`
      );
    }
    assert.ok(THEME_HAZARD_CATALOG.fire.length >= 2 && THEME_HAZARD_CATALOG.ice.length >= 2);
    assert.ok(THEME_HAZARD_CATALOG.forest.length >= 2 && THEME_HAZARD_CATALOG.temple.length >= 2);
    assert.ok(HAZARD_TUNING.mountain.rockDamage >= 25 && HAZARD_TUNING.forest.briarSlowDuration >= 3);

    // Character Screen stats summary aggregates vitals, offense, horde, all 4 spells & animated graveyard horde kinds
    const charSummary = buildCharacterStatsSummary(sqState, {
      hp: 145,
      maxHp: 160,
      mana: 80,
      maxMana: 100,
      shieldHp: 60,
      shieldMaxHp: 85,
      souls: 15,
      maxSouls: 30,
      skeletonCount: 9,
    });
    assert.ok(charSummary.vitals.length >= 6 && charSummary.offense.length >= 6 && charSummary.horde.length >= 6);
    assert.equal(charSummary.spells.length, 4);
    assert.ok(
      charSummary.hordeShowcaseKinds.includes('ally_squirrel_king') &&
      charSummary.hordeShowcaseKinds.includes('skeleton_ghost'),
      'Character screen graveyard diorama must include recruited lieutenants and skeleton ranks behind the Necromancer'
    );

    // Starting Graveyard layout & unrecruitable friendly Skeleton Ghosts
    const gyLayout = computeStartingGraveyardLayout();
    assert.equal(gyLayout.gravestones.length, STARTING_GRAVEYARD_SPEC.gravestoneCount);
    assert.equal(gyLayout.eyePairs.length, STARTING_GRAVEYARD_SPEC.glowingEyePairCount);
    assert.equal(gyLayout.ghostSpawns.length, STARTING_GRAVEYARD_SPEC.friendlyGhostCount);
    assert.equal(isRecruitableUnitKind('skeleton_ghost'), false, 'Friendly Skeleton Ghosts must NOT be recruitable');
    assert.equal(isSkeletonKind('skeleton_ghost'), false, 'Friendly Skeleton Ghosts must NOT consume skeleton cap or Soul upkeep');
    assert.equal(isRecruitableUnitKind('ally_squirrel_king'), true);
    assert.ok(UNIT_STATS.skeleton_ghost.maxHp >= 90 && UNIT_STATS.skeleton_ghost.attackRange >= 6);

    // Seam 15: Horde Bats, Biome Mini-Bosses & Thematic Creatures, Graded Thematic Soul Drops, and Forced Save-Slot Naming
    assert.equal(isFlyingKind('ally_bat'), true);
    assert.equal(isFlyingKind('lightning_eagle'), true);
    assert.equal(isFlyingKind('fire_elemental'), true);
    assert.ok(UNIT_STATS.ally_bat.maxHp >= 60 && UNIT_STATS.ally_bat.speed >= 5.5);
    assert.ok(UNIT_STATS.fire_elemental.attackRange >= 12 && UNIT_STATS.fire_elemental.attackCooldown >= 2.5);
    assert.ok(UNIT_STATS.bear_king.maxHp >= 1100 && UNIT_STATS.raccoon_king.maxHp >= 800);
    assert.ok(UNIT_STATS.yeti.maxHp >= 1000 && UNIT_STATS.polar_bear.maxHp >= 500);
    assert.ok(UNIT_STATS.lightning_eagle.maxHp >= 800);

    const ltExtras = computeThemedWaveExtras({ theme: 'lightning', tier: 2, waveIndex: 2, realmLevel: 2, difficulty: 'standard' });
    assert.ok(ltExtras.lightningEagles >= 1, 'Lightning environment must spawn Electrical Eagle mini-boss');
    const forExtras = computeThemedWaveExtras({ theme: 'forest', tier: 2, waveIndex: 2, realmLevel: 2, difficulty: 'standard' });
    assert.ok(forExtras.bearKings >= 1 && forExtras.wolves >= 4, 'Forest must spawn Bear King & larger wolf packs');
    const forExtrasW1 = computeThemedWaveExtras({ theme: 'forest', tier: 2, waveIndex: 1, realmLevel: 2, difficulty: 'standard' });
    assert.ok(forExtrasW1.raccoonKings >= 1, 'Forest must spawn Raccoon King mini-boss');
    const arcExtras = computeThemedWaveExtras({ theme: 'temple', tier: 1, waveIndex: 1, realmLevel: 1, difficulty: 'standard' });
    assert.ok(arcExtras.rivalAcolytes >= 1, 'Arcane environment must spawn Necromancers who summon hordes');
    const fireExtras = computeThemedWaveExtras({ theme: 'fire', tier: 1, waveIndex: 1, realmLevel: 1, difficulty: 'standard' });
    assert.ok(fireExtras.fireElementals >= 2, 'Fire environment must spawn hovering Blaze-like Fire Elementals');
    const iceExtras = computeThemedWaveExtras({ theme: 'ice', tier: 1, waveIndex: 2, realmLevel: 1, difficulty: 'standard' });
    assert.ok(iceExtras.polarBears >= 1 && iceExtras.yetis >= 1, 'Ice environment must spawn Polar Bears and Frost Yeti');

    // Graded thematic souls have unique shapes & distinct thematic colors across tiers & characters
    const basicSpec = getEnemySoulDropSpec('militia', false);
    const eliteSpec = getEnemySoulDropSpec('fire_elemental', false);
    const miniSpec = getEnemySoulDropSpec('lightning_eagle', false);
    const bossSpec = getEnemySoulDropSpec('king_ice', true);
    assert.equal(getEnemySoulTier('militia', false), 'basic');
    assert.equal(getEnemySoulTier('fire_elemental', false), 'elite');
    assert.equal(getEnemySoulTier('lightning_eagle', false), 'miniboss');
    assert.equal(getEnemySoulTier('king_ice', true), 'boss');
    assert.equal(new Set([basicSpec.shape, eliteSpec.shape, miniSpec.shape, bossSpec.shape]).size, 4);
    assert.equal(new Set([basicSpec.primaryHex, eliteSpec.primaryHex, miniSpec.primaryHex, bossSpec.primaryHex]).size, 4);
    assert.ok(basicSpec.value < eliteSpec.value && eliteSpec.value < miniSpec.value && miniSpec.value < bossSpec.value);

    // Save-slot naming validation & creation enforcement
    const nameStore = createDefaultSaveStore();
    assert.equal(needsSaveSlotNaming(nameStore.slots[0]), true, 'New save slot must require naming');
    assert.equal(sanitizeSaveSlotName('   <>  '), '', 'Blank/symbol-only slot names must be rejected');
    assert.equal(renameSaveSlot(nameStore, 0, '   '), false, 'Empty name must not mark slot named');
    assert.equal(needsSaveSlotNaming(nameStore.slots[0]), true);
    assert.equal(renameSaveSlot(nameStore, 0, '  Malakor  the   Undying  '), true);
    assert.equal(nameStore.slots[0].label, 'Malakor the Undying');
    assert.equal(needsSaveSlotNaming(nameStore.slots[0]), false);
    // Resetting a slot returns it to unnamed so naming is enforced again on recreation
    resetSaveSlot(nameStore, 0);
    assert.equal(needsSaveSlotNaming(nameStore.slots[0]), true);

    // Seam 16: Dedicated Squirrel King music theme & Every Slain King (incl. Bear King & Raccoon King) joins as Zombified King Lieutenant
    const sqTrack = BOSS_MUSIC_TRACKS.find((t) => t.id === 'squirrel_king');
    assert.ok(sqTrack && sqTrack.title.length > 5, 'Squirrel King must have its own dedicated Boss Music track');
    assert.equal(SQUIRREL_KING_MELODY.length, 24);
    const sqStep0 = getSquirrelKingMelodyStep(0);
    assert.ok(sqStep0.note !== null && sqStep0.note > 400 && sqStep0.isHornStab === true);

    const allSlayableKings = [
      ['king', 'ally_king'],
      ['king_fire', 'ally_king_fire'],
      ['king_ice', 'ally_king_ice'],
      ['king_lightning', 'ally_king_lightning'],
      ['omniking', 'ally_omniking'],
      ['bear_king', 'ally_bear_king'],
      ['raccoon_king', 'ally_raccoon_king'],
      ['squirrel_king', 'ally_squirrel_king'],
    ] as const;
    for (const [bossK, expectedAllyK] of allSlayableKings) {
      assert.equal(
        mapDefeatedKingToAllyKind(bossK),
        expectedAllyK,
        `Defeating "${bossK}" must raise "${expectedAllyK}" as a Zombified King Lieutenant`
      );
      assert.ok(UNIT_STATS[expectedAllyK].maxHp >= 700, `${expectedAllyK} must have lieutenant-grade HP`);
      if (expectedAllyK !== 'ally_squirrel_king') {
        assert.equal(isAllyZombieKingKind(expectedAllyK), true);
      }
    }
    assert.equal(mapDefeatedKingToAllyKind('militia'), null);
    assert.equal(mapDefeatedKingToAllyKind('champion'), null);

    // Seam 17: Enemy Dragon long-range Fly-Pounce, Bear Running Charge, Rival Unique Spells + Soul Meter Upgrade,
    // Forecasted Hazard Warning Icons, Biome Ground Textures & Unique Scene Sets (Magma River & Frozen River)
    assert.ok(ENEMY_DRAGON_FLY_POUNCE.maxRange >= 26, 'Enemy dragons must pounce far longer across the arena');
    assert.ok(ENEMY_DRAGON_FLY_POUNCE.peakAltitude >= 4.5);
    const enemyApex = computeFlyDashArc(0.5, ENEMY_DRAGON_FLY_POUNCE.peakAltitude);
    assert.ok(enemyApex.altitude >= ENEMY_DRAGON_FLY_POUNCE.peakAltitude - 0.05);

    assert.equal(isBearKind('bear'), true);
    assert.equal(isBearKind('bear_king'), true);
    assert.equal(isBearKind('polar_bear'), true);
    assert.equal(isBearKind('ally_bear_king'), true);
    assert.equal(isBearKind('wolf'), false);
    assert.ok(BEAR_CHARGE_TUNING.speedMult >= 2.2 && BEAR_CHARGE_TUNING.maxRange >= 15);

    assert.equal(RIVAL_UNIQUE_SPELLS.length, 4);
    assert.equal(pickRivalUniqueSpell(1).id, 'soul_rend');
    assert.equal(pickRivalUniqueSpell(1).stealsHordeMagic, true);
    const baseCap = computeMaxSouls(18, 0);
    const stealRes = applyRivalHordeMagicSteal({
      currentSouls: 15,
      currentUpgradeBonus: 0,
      livingSkeletonCount: 8,
    });
    assert.ok(stealRes.soulsStolen > 0 && stealRes.newSouls < 15);
    assert.ok(stealRes.upgradeBonusGain > 0);
    assert.equal(computeMaxSouls(18, stealRes.newUpgradeBonus), baseCap + stealRes.upgradeBonusGain);

    for (const hk of ['arcane_lightning', 'ice_crack', 'geyser', 'lightning', 'fireball'] as const) {
      const icon = getHazardWarningIconSpec(hk);
      assert.ok(icon.glyph.includes('!') && icon.label.length > 0, `Hazard ${hk} must forecast with warning icon`);
    }
    assert.ok(THEME_HAZARD_CATALOG.temple.some((h) => h.includes('Purple Arcane Lightning')));
    assert.ok(THEME_HAZARD_CATALOG.ice.some((h) => h.includes('Cracking Ice Floor')));
    assert.ok(THEME_HAZARD_CATALOG.fire.some((h) => h.includes('Lava Geysers')));

    assert.ok(BIOME_GROUND_TEXTURE_SPECS.forest.extraGrassTufts >= 50, 'Forest must have extra grass tufts');
    assert.ok(BIOME_GROUND_TEXTURE_SPECS.mountain.extraRocks >= 40, 'Mountain must have extra rocks');
    assert.ok(BIOME_GROUND_TEXTURE_SPECS.fire.lavaPools >= 12, 'Fire must have molten lava pools');
    assert.ok(CASTLE_RUINS_SET_SPEC.ruinClusterCount >= 8);
    assert.ok(BIOME_SCENE_SETS.forest.setName.includes('Temple Ruins'));
    assert.ok(BIOME_SCENE_SETS.temple.landmarks.some((l) => l.includes('Bookshelves')));

    // Magma River (Fire) & Frozen River (Ice) harm units on the river while keeping (0,0) spawn safe
    assert.equal(evaluateHarmfulTerrainChannel('fire', 0, 0), null, 'Spawn (0,0) must never stand in magma');
    assert.equal(evaluateHarmfulTerrainChannel('ice', 0, 0), null, 'Spawn (0,0) must never stand in frozen river');
    const fireSpec = getHarmfulTerrainChannelSpec('fire')!;
    const iceSpec = getHarmfulTerrainChannelSpec('ice')!;
    const fireHit = evaluateHarmfulTerrainChannel('fire', getTerrainChannelCenterX(fireSpec, 10), 10);
    const iceHit = evaluateHarmfulTerrainChannel('ice', getTerrainChannelCenterX(iceSpec, -10), -10);
    assert.equal(fireHit?.spec.kind, 'magma_river');
    assert.equal(fireHit?.spec.statusEffect, 'burn');
    assert.equal(iceHit?.spec.kind, 'frozen_river');
    assert.equal(iceHit?.spec.statusEffect, 'chill');

    // Seam 18: Character Screen accessible from Campaign Menu, Region Map, Atlas Map, Pause & Battle with full spells/stats
    const charScreenSummary = buildCharacterStatsSummary(createInitialCampaignState('campaign', 'standard'));
    assert.equal(charScreenSummary.spells.length, 4);
    assert.ok(charScreenSummary.spells.every((s) => s.summary.length > 5 && s.unlocked === true && s.damage > 0));
    assert.ok(resolveCharacterReturnLabel('title').includes('Campaign Menu'));
    assert.ok(resolveCharacterReturnLabel('world').includes('Region Map'));
    assert.ok(resolveCharacterReturnLabel('region').includes('Atlas Map'));
    assert.ok(resolveCharacterReturnLabel('pause').includes('Pause'));
    assert.ok(resolveCharacterReturnLabel('battle').includes('Battle'));

    // Seam 19: Boss/King reward-only zombification guardrail (no immediate auto-zombie + reward overlap!)
    assert.equal(shouldAutoZombifyKingOnKill('bear_king', false), true);
    assert.equal(shouldAutoZombifyKingOnKill('raccoon_king', false), true);
    assert.equal(shouldAutoZombifyKingOnKill('bear_king', true), false, 'Dedicated scene bosses must never auto-zombify');
    assert.equal(shouldAutoZombifyKingOnKill('squirrel_king', true), false, 'Squirrel King must ONLY zombify via reward choice');
    assert.equal(shouldAutoZombifyKingOnKill('squirrel_king', false), false, 'Squirrel King must never auto-zombify');
    for (const sov of ['king', 'king_fire', 'king_ice', 'king_lightning', 'omniking'] as const) {
      assert.equal(shouldAutoZombifyKingOnKill(sov, true), false, `${sov} must ONLY join via chosen King reward`);
      assert.equal(shouldAutoZombifyKingOnKill(sov, false), false, `${sov} must never auto-zombify on kill`);
    }
    assert.equal(mapKingElementToAllyZombieKind('fire'), 'ally_king_fire');
    assert.equal(mapKingElementToAllyZombieKind('ice'), 'ally_king_ice');
    assert.equal(mapKingElementToAllyZombieKind('lightning'), 'ally_king_lightning');
    assert.equal(mapKingElementToAllyZombieKind('omni'), 'ally_omniking');

    const kingRewState = createInitialCampaignState('campaign', 'standard');
    kingRewState.activeKingElement = 'fire';
    kingRewState.activeKingName = 'King Ignis';
    const kingRewards1 = buildKingSlayRewards(kingRewState);
    assert.equal(kingRewards1.length, 3);
    const recruitKingOpt = kingRewards1.find((r) => r.id === 'recruit_zombie_king');
    assert.ok(recruitKingOpt, 'King defeat rewards must offer choosing to raise the defeated King as a Zombified King Lieutenant');
    recruitKingOpt!.apply(kingRewState);
    assert.equal(kingRewState.zombieKings?.length, 1);
    assert.equal(kingRewState.zombieKings?.[0].kind, 'ally_king_fire');
    const kingRewards2 = buildKingSlayRewards(kingRewState);
    assert.ok(kingRewards2.some((r) => r.id === 'ascend_zombie_king'), 'Already-bound King element upgrades via ascend_zombie_king reward');

    // Seam 20: Ice King music uses zero brass horns/trumpets & rich crystalline ice-specific melodies
    assert.equal(kingThemeUsesBrassHorns('ice'), false, 'Ice King music must NOT use brass horns or trumpets');
    assert.equal(kingThemeUsesBrassHorns('fire'), true);
    assert.equal(kingThemeUsesBrassHorns('lightning'), true);
    assert.equal(kingThemeUsesBrassHorns('omni'), true);
    const iceTrack = BOSS_MUSIC_TRACKS.find((t) => t.id === 'ice')!;
    assert.ok(!/trumpet|horn|brass/i.test(iceTrack.instruments), 'Ice Boss Music track must describe pure ice instrumentation');
    for (const sec of KING_MUSIC_SECTIONS.ice) {
      assert.ok(!/trumpet|horn|brass/i.test(sec.name), `Ice King section "${sec.name}" must not be named as a trumpet/horn solo`);
      const activeCount = sec.steps.filter((n) => n !== null).length;
      assert.ok(activeCount >= 20, `Ice King section "${sec.name}" must have a richly developed melody (${activeCount} active steps)`);
    }

    // Seam 21: Forest animal-only roster (majority squirrels, zombifiable spiders, basic snakes),
    // Full-scene Graveyard & Broken Gate Circumference, Fire Flame Tornadoes, Multi-Wave Bigger Ice Blizzards & Light Snow
    assert.equal(isForestAnimalOnlyTheme('forest'), true);
    assert.equal(isForestAnimalOnlyTheme('neutral'), false);
    assert.equal(shouldZombifySpiderOnKill('spider'), true);
    assert.equal(shouldZombifySpiderOnKill('snake'), false);
    assert.equal(getEnemySoulTier('snake', false), 'basic', 'Snakes must be basic forest enemies');
    assert.ok(FOREST_ANIMAL_ENEMY_KINDS.includes('spider') && FOREST_ANIMAL_ENEMY_KINDS.includes('snake') && FOREST_ANIMAL_ENEMY_KINDS.includes('squirrel'));
    assert.ok(UNIT_STATS.ally_spider.maxHp >= 100 && UNIT_STATS.snake.maxHp <= 60);
    const fWave = computeThemedWaveExtras({ theme: 'forest', tier: 2, waveIndex: 2, realmLevel: 2, difficulty: 'standard' });
    assert.equal(fWave.imps, 0);
    assert.equal(fWave.rivalAcolytes, 0);
    assert.ok(fWave.spiders >= 2 && fWave.snakes >= 3);
    const otherForest = fWave.wolves + fWave.spiders + fWave.snakes + fWave.bearKings + fWave.raccoonKings;
    assert.ok(fWave.squirrels > otherForest, 'Squirrels must form the strict majority of Forest enemy forces');

    const fullGy = computeFullGraveyardPerimeterLayout(32);
    assert.equal(fullGy.outerGravestones.length, STARTING_GRAVEYARD_SPEC.outerGravestoneCount);
    assert.equal(fullGy.gateSegments.length, STARTING_GRAVEYARD_SPEC.brokenGateSegmentCount);
    assert.ok(fullGy.gateSegments.some((s) => s.style === 'main_arch'));
    assert.ok(fullGy.gateSegments.some((s) => s.style === 'shattered_gap'));
    assert.ok(fullGy.gateSegments.every((s) => Math.hypot(s.x, s.z) >= 31.8 && Math.hypot(s.x, s.z) <= 32.5));

    assert.ok(FLAME_TORNADO_TUNING.speed > 0 && FLAME_TORNADO_TUNING.speed <= 3.0, 'Flame tornadoes must travel slowly around the stage');
    assert.ok(FLAME_TORNADO_TUNING.maxActive >= 2 && FLAME_TORNADO_TUNING.baseDamage >= 12);
    assert.ok(THEME_HAZARD_CATALOG.fire.some((h) => h.includes('Flame Tornado')));

    assert.ok(HAZARD_TUNING.ice.halfWidth >= 6.5 && HAZARD_TUNING.ice.halfLength >= 30, 'Ice blizzards must be bigger');
    assert.ok(HAZARD_TUNING.ice.blizzardWaveCount >= 3, 'Ice blizzards must include multiple waves');
    assert.ok(HAZARD_TUNING.ice.baseDamage >= 28, 'Ice blizzards must deal more damage');
    assert.ok(ICE_LIGHT_SNOW_SPEC.lightFlakeCount >= 100 && ICE_LIGHT_SNOW_SPEC.mistPuffCount >= 16);

    // Seam 22: Forest Lumberjacks, Skill Tree outside trees, Cave Level (Goblins/Bears/Skeletons/Bats/Ogre/Goblin King + Huge Gold),
    // Echoey Cave Music, Cave Hazards (Falling Rocks + Ceiling Spiders), & Environment-Specific Graveyard Landmarks
    assert.ok(fWave.lumberjacks >= 2, 'Forest waves must include basic lumberjacks');
    assert.equal(getEnemySoulTier('lumberjack', false), 'basic');
    const gatesSvg = buildTalentTreeGraveyardGatesSvg(860);
    assert.ok(gatesSvg.includes('tree-outside-forest'), 'Skill tree graveyard backdrop must include trees outside fencing');

    assert.equal(isCaveGoblinTheme('cave'), true);
    const caveWave = computeThemedWaveExtras({ theme: 'cave', tier: 2, waveIndex: 2, realmLevel: 2, difficulty: 'standard' });
    assert.ok(
      caveWave.goblins > caveWave.caveBears + caveWave.caveSkeletons + caveWave.bats + caveWave.ogres,
      'Goblins must be the primary enemy in Cave levels'
    );
    assert.ok(caveWave.caveBears >= 1 && caveWave.caveSkeletons >= 3 && caveWave.bats >= 3 && caveWave.ogres >= 1);
    assert.ok(UNIT_STATS.ogre.maxHp >= 1200 && UNIT_STATS.ogre.scale >= 2.2, 'Cave Ogre mini-boss must be huge and strong');
    assert.ok(UNIT_STATS.goblin_king.maxHp >= 2000 && UNIT_STATS.goblin_king.damage >= 50);
    assert.equal(getEnemySoulTier('ogre', false), 'miniboss');
    assert.equal(getEnemySoulTier('goblin_king', true), 'boss');

    const caveMap = generateKingdomMap('fire', 'King Test', 2, 5);
    const caveNode = caveMap.find((n) => n.townTheme === 'cave');
    assert.ok(caveNode, 'Normal 5-tier campaign maps must include a Cave level');
    const caveRewards = buildNodeRewards(caveNode!, createInitialCampaignState('campaign', 'standard'));
    const goldReward = caveRewards.find((r) => r.id === 'cave_goblin_gold_hoard');
    assert.ok(goldReward, 'Cave level must reward a huge amount of gold');
    const gState = createInitialCampaignState('campaign', 'standard');
    const goldBefore = gState.stolenGold;
    goldReward!.apply(gState);
    assert.ok(gState.stolenGold >= goldBefore + 250, 'Cave gold reward must grant >=250g');

    assert.ok(BOSS_MUSIC_TRACKS.some((t) => t.id === 'cave'), 'Cave level must have dedicated echoey music track');
    assert.ok(CAVE_ECHO_PROFILE.tapDelaysSec.length >= 3, 'Cave music must use multi-tap subterranean echo');
    assert.ok(THEME_HAZARD_CATALOG.cave.some((h) => h.includes('Rocks')) && THEME_HAZARD_CATALOG.cave.some((h) => h.includes('Spiders')));
    assert.equal(getHazardWarningIconSpec('cave_spider_drop').glyph, '🕷!');
    assert.ok(BIOME_SCENE_SETS.cave.landmarks.some((l) => l.includes('Cave Drawings')));

    assert.equal(getGraveyardBiomeLandmark('forest').id, 'stone_tomb_ruins');
    assert.equal(getGraveyardBiomeLandmark('ice').id, 'frozen_coffin');
    assert.equal(getGraveyardBiomeLandmark('fire').id, 'flaming_sarcophagus');
    assert.equal(getGraveyardBiomeLandmark('temple').id, 'wizard_tower');
    assert.equal(getGraveyardBiomeLandmark('cave').id, 'skeleton_remains');
    assert.ok(Object.keys(GRAVEYARD_BIOME_LANDMARKS).length >= 9);

    // Seam 23: Character Screen Bounded Zoom/Drag Camera, +30% Golems, +40% Dragons,
    // 1s Teleport Particle Trail, Bloody/Bony Corpse Explosion VFX, & Lumbering Disoriented Zombies
    const clampedOut = clampShowcaseCameraPosition({
      yaw: 2.8,
      pitch: 5.0,
      distance: 99,
      targetX: 80,
      targetY: -20,
      targetZ: 50,
    });
    assert.ok(
      clampedOut.x >= CHARACTER_SHOWCASE_CAMERA_BOX.minX &&
      clampedOut.x <= CHARACTER_SHOWCASE_CAMERA_BOX.maxX &&
      clampedOut.y >= CHARACTER_SHOWCASE_CAMERA_BOX.minY &&
      clampedOut.y <= CHARACTER_SHOWCASE_CAMERA_BOX.maxY &&
      clampedOut.z >= CHARACTER_SHOWCASE_CAMERA_BOX.minZ &&
      clampedOut.z <= CHARACTER_SHOWCASE_CAMERA_BOX.maxZ,
      'Character Screen camera must stay strictly clamped inside the invisible scene bounding box'
    );
    assert.ok(
      clampedOut.state.distance >= CHARACTER_SHOWCASE_CAMERA_BOX.minDistance &&
      clampedOut.state.distance <= CHARACTER_SHOWCASE_CAMERA_BOX.maxDistance
    );
    const clampedIn = clampShowcaseCameraPosition({
      yaw: 0,
      pitch: -2.0,
      distance: 0.1,
      targetX: -50,
      targetY: 25,
      targetZ: -40,
    });
    assert.ok(
      clampedIn.x >= CHARACTER_SHOWCASE_CAMERA_BOX.minX &&
      clampedIn.x <= CHARACTER_SHOWCASE_CAMERA_BOX.maxX &&
      clampedIn.y >= CHARACTER_SHOWCASE_CAMERA_BOX.minY &&
      clampedIn.y <= CHARACTER_SHOWCASE_CAMERA_BOX.maxY &&
      clampedIn.z >= CHARACTER_SHOWCASE_CAMERA_BOX.minZ &&
      clampedIn.z <= CHARACTER_SHOWCASE_CAMERA_BOX.maxZ
    );

    // Golems are 30% larger & Dragons are 40% larger
    assert.ok(UNIT_STATS.golem_clay.scale >= 2.0 && UNIT_STATS.golem_stone.scale >= 2.05 && UNIT_STATS.golem_blood.scale >= 1.9);
    assert.ok(
      UNIT_STATS.ally_dragon_fire.scale >= 3.0 &&
      UNIT_STATS.ally_dragon_ice.scale >= 3.0 &&
      UNIT_STATS.ally_dragon_lightning.scale >= 2.95
    );
    assert.ok(
      UNIT_STATS.dragon_fire.scale >= 3.7 &&
      UNIT_STATS.dragon_ice.scale >= 3.75 &&
      UNIT_STATS.dragon_lightning.scale >= 3.65
    );

    // 1-second Teleport trail (light, collinearly aligned streak + dashed motes) & bloody/bony Corpse Explosion VFX configs
    assert.equal(TELEPORT_TRAIL_CONFIG.fadeDurationSec, 1.0);
    assert.equal(TELEPORT_TRAIL_CONFIG.showSolidLine, true);
    assert.ok(TELEPORT_TRAIL_CONFIG.lineOpacity > 0 && TELEPORT_TRAIL_CONFIG.lineOpacity <= 0.22);
    assert.ok(TELEPORT_TRAIL_CONFIG.particleCount >= 16);
    for (const [fx, fz, tx, tz] of [
      [0, 0, 8, 8],
      [2, -3, -6, 5],
      [-4, 1, -4, -9],
      [1, 4, 11, 4],
    ]) {
      const tr = computeTeleportStreakTransform(fx, fz, tx, tz);
      const half = tr.length * 0.5;
      // Rotate local (0, 0, +half) around Y by tr.yawY -> (+sin(yaw)*half, +cos(yaw)*half)
      const endX = tr.midX + Math.sin(tr.yawY) * half;
      const endZ = tr.midZ + Math.cos(tr.yawY) * half;
      const startX = tr.midX - Math.sin(tr.yawY) * half;
      const startZ = tr.midZ - Math.cos(tr.yawY) * half;
      assert.ok(Math.hypot(endX - tx, endZ - tz) < 1e-6, 'Teleport streak end must align exactly with arrival point');
      assert.ok(Math.hypot(startX - fx, startZ - fz) < 1e-6, 'Teleport streak start must align exactly with departure point');
    }
    assert.ok(
      CORPSE_EXPLOSION_VFX_CONFIG.bloodDropletCount >= 24 &&
      CORPSE_EXPLOSION_VFX_CONFIG.flyingBoneCount >= 12 &&
      CORPSE_EXPLOSION_VFX_CONFIG.skullChunkCount >= 2
    );

    // Slower, lumbering, slightly disoriented undead gait
    assert.ok(ZOMBIE_LUMBER_TUNING.speedMult < 1 && ZOMBIE_LUMBER_TUNING.strideFreqMult < 1);
    assert.equal(isLumberingUndeadKind('skeleton'), true);
    assert.equal(isLumberingUndeadKind('skeleton_brute'), true);
    assert.equal(isLumberingUndeadKind('ally_king_fire'), true);
    assert.equal(isLumberingUndeadKind('militia'), false);
    const gait = computeZombieLumberGait(2.5, 7, Math.PI * 0.5);
    assert.ok(Math.abs(gait.torsoRollZ) > 0.05 && gait.torsoPitchX > ZOMBIE_LUMBER_TUNING.forwardSlouchRad);
    assert.notEqual(Math.abs(gait.leftLegX), Math.abs(gait.rightLegX), 'Zombie limp gait must have asymmetric leg drag');
    assert.ok(Math.abs(gait.wanderAngleRad) > 0);

    // Seam 24: Endless Skirmish randomizes the level every run (all 9 biomes, no back-to-back repeats)
    assert.equal(SKIRMISH_RANDOM_THEMES.length, 10);
    const seenThemes = new Set<string>();
    let prevTheme: (typeof SKIRMISH_RANDOM_THEMES)[number] | null = null;
    for (let i = 0; i < 27; i++) {
      const r = (i * 0.37) % 0.999;
      const lvl = rollRandomSkirmishLevel(prevTheme, () => r);
      assert.ok(lvl.name.length > 3, 'Random skirmish level must have a descriptive arena name');
      if (prevTheme) {
        assert.notEqual(lvl.theme, prevTheme, 'Consecutive Endless Skirmish runs must not repeat the same theme back-to-back');
      }
      if (lvl.theme === 'omni') assert.equal(lvl.isCastle, true);
      if (lvl.theme === 'cave') assert.equal(lvl.isCastle, false);
      seenThemes.add(lvl.theme);
      prevTheme = lvl.theme;
    }
    assert.ok(seenThemes.size >= 6, 'Endless Skirmish level roller must span diverse biomes');

    // Seam 25: Two-Headed Cyclops Ogre (Cave Special Event + Recruitable), Hill Giant King (Mountain Special Event + Cone Club Swing + Recruitable),
    // Flying Mountain Gryphons, Flying Town Gargoyles, and Carved Graveyard Stone Tablet Special Event Dialogues
    assert.ok(SPECIAL_EVENT_META.two_headed_ogre.eligibleThemes.includes('cave'));
    assert.ok(SPECIAL_EVENT_META.hill_giant_king.eligibleThemes.includes('mountain'));

    let sawOgreEvent = false;
    let sawGiantEvent = false;
    for (let s = 0; s < 25; s++) {
      const caveEv = pickSpecialEventForNode({
        tier: 2,
        lastTierIdx: 4,
        lane: 0,
        nodeType: 'foundry',
        townTheme: 'cave',
        realmLevel: 2,
        seed: s,
      });
      if (caveEv.event === 'two_headed_ogre') sawOgreEvent = true;
      const mtnEv = pickSpecialEventForNode({
        tier: 2,
        lastTierIdx: 4,
        lane: 1,
        nodeType: 'foundry',
        townTheme: 'mountain',
        realmLevel: 2,
        seed: s,
      });
      if (mtnEv.event === 'hill_giant_king') sawGiantEvent = true;
    }
    assert.equal(sawOgreEvent, true, 'Goblin Camp cave nodes must roll the Two-Headed Cyclops Ogre special event');
    assert.equal(sawGiantEvent, true, 'Mountain nodes must roll the Hill Giant King special event');

    // Two-Headed Ogre & Hill Giant King join ONLY via chosen reward (never auto-zombify)
    assert.equal(shouldAutoZombifyKingOnKill('two_headed_ogre', true), false);
    assert.equal(shouldAutoZombifyKingOnKill('hill_giant_king', true), false);
    assert.equal(isAllyZombieKingKind('ally_two_headed_ogre'), true);
    assert.equal(isAllyZombieKingKind('ally_hill_giant_king'), true);

    const ogreNode: CampaignNode = {
      id: 'cave_ogre_ev',
      tier: 2,
      lane: 0,
      name: 'Goblin Camp',
      type: 'foundry',
      townTheme: 'cave',
      specialEvent: 'two_headed_ogre',
      bossName: 'Grog & Magog, Twin-Eye Tyrants',
      cleared: false,
      nextIds: [],
    };
    const ogreState = createInitialCampaignState('campaign', 'standard');
    const ogreRewards = buildNodeRewards(ogreNode, ogreState);
    const recruitOgreOpt = ogreRewards.find((r) => r.id === 'recruit_two_headed_ogre');
    assert.ok(recruitOgreOpt, 'Two-Headed Ogre special event must offer recruiting the boss into the horde');
    recruitOgreOpt!.apply(ogreState);
    assert.equal(ogreState.zombieKings?.[0].kind, 'ally_two_headed_ogre');
    assert.equal(resolveDecisionDialogueKind(ogreNode), 'ogre_decision');

    const giantNode: CampaignNode = {
      id: 'mtn_giant_ev',
      tier: 2,
      lane: 1,
      name: 'Craghold Peak',
      type: 'foundry',
      townTheme: 'mountain',
      specialEvent: 'hill_giant_king',
      bossName: 'King Kragmoor the Mountain-Breaker',
      cleared: false,
      nextIds: [],
    };
    assert.ok(UNIT_STATS.hill_giant_king.scale >= 3.0 && UNIT_STATS.ally_hill_giant_king.scale >= 2.7);
    const giantState = createInitialCampaignState('campaign', 'standard');
    const giantRewards = buildNodeRewards(giantNode, giantState);
    const recruitGiantOpt = giantRewards.find((r) => r.id === 'recruit_hill_giant_king');
    assert.ok(recruitGiantOpt, 'Hill Giant King special event must offer recruiting the boss into the horde');
    recruitGiantOpt!.apply(giantState);
    assert.equal(giantState.zombieKings?.[0].kind, 'ally_hill_giant_king');
    assert.equal(resolveDecisionDialogueKind(giantNode), 'hill_giant_decision');

    // Hill Giant King cone-shaped club swing hits wide frontal cone and misses foes directly behind
    assert.ok(HILL_GIANT_CLUB_CONE.range >= 8.0 && HILL_GIANT_CLUB_CONE.halfAngleRad >= Math.PI * 0.35);
    assert.equal(isTargetInClubCone(0, 0, 0, 0, 6.5, 0.5), true, 'Target straight ahead inside club cone must be hit');
    assert.equal(isTargetInClubCone(0, 0, 0, 5.2, 4.5, 0.5), true, 'Wide diagonal target inside cone arc must be hit');
    assert.equal(isTargetInClubCone(0, 0, 0, 0, -5.0, 0.5), false, 'Target behind the Hill Giant King must not be hit by frontal cone');
    assert.equal(isTargetInClubCone(0, 0, 0, 0, 12.0, 0.5), false, 'Target well beyond club range must not be hit');

    // Flying Mountain Gryphons & Flying Stone Town Gargoyles
    assert.equal(isFlyingKind('gryphon'), true, 'Mountain Gryphons must be flying units');
    assert.equal(isFlyingKind('gargoyle'), true, 'Town Gargoyles must be flying units');
    const mtnExtras = computeThemedWaveExtras({ theme: 'mountain', tier: 2, waveIndex: 1, realmLevel: 2, difficulty: 'standard' });
    assert.ok(mtnExtras.gryphons >= 2, 'Mountain waves must spawn flying Gryphons');
    const townExtras = computeThemedWaveExtras({ theme: 'neutral', tier: 1, waveIndex: 1, realmLevel: 1, difficulty: 'standard' });
    assert.ok(townExtras.gargoyles >= 2, 'Town waves must spawn Stone Gargoyles siding with townspeople');
    assert.equal(fWave.gargoyles, 0, 'Forest animal-only waves must not spawn town gargoyles');
    assert.equal(caveWave.gargoyles, 0, 'Cave goblin waves must not spawn town gargoyles');

    // Special Event Graveyard Stone Tablet Dialogue UI & Etched-in-Stone typography
    assert.equal(SPECIAL_EVENT_TABLET_STYLE.isStoneTablet, true);
    assert.ok(SPECIAL_EVENT_TABLET_STYLE.minQuoteFontPx >= 19 && SPECIAL_EVENT_TABLET_STYLE.minSpeakerFontPx >= 24);
    const ogreCut = getSpecialEventCutscene('two_headed_ogre');
    const giantCut = getSpecialEventCutscene('hill_giant_king');
    assert.ok(ogreCut.quote.length > 20 && giantCut.quote.length > 20);
    const cssText = fs.readFileSync('src/style.css', 'utf8');
    assert.ok(cssText.includes('.cutscene-bar.stone-tablet'), 'style.css must define the carved graveyard stone tablet dialogue box');

    // Seam 26: Player Character Naming, Desktop-Only Compass Minimap & Full-Background Pause King+Horde Diorama
    const charStore = createDefaultSaveStore();
    assert.equal(charStore.slots[0].characterName, DEFAULT_CHARACTER_NAME);
    assert.equal(sanitizeCharacterName('  <>  '), '');
    assert.equal(resolvePlayerCharacterName(''), DEFAULT_CHARACTER_NAME);
    assert.equal(setCharacterName(charStore, 0, '  Vaelor  the   Pale  '), true);
    assert.equal(charStore.slots[0].characterName, 'Vaelor the Pale');
    assert.equal(renameSaveSlot(charStore, 1, 'Crypt Two', 'Lord Ashborn'), true);
    assert.equal(charStore.slots[1].label, 'Crypt Two');
    assert.equal(charStore.slots[1].characterName, 'Lord Ashborn');

    const namedCampaign = createInitialCampaignState(
      'campaign',
      'standard',
      charStore.slots[0].talents,
      0,
      charStore.slots[0].characterName
    );
    assert.equal(namedCampaign.playerName, 'Vaelor the Pale');

    // All dialogues & chronicles use the custom player character name
    for (const kind of ['dragon_fire', 'king_ice', 'omniking', 'champion', 'hill_giant_king'] as const) {
      const bd = getBossDialogue(kind, 'Test Boss', 'Vaelor the Pale');
      assert.ok(bd.quote.includes('Vaelor the Pale'), `Boss intro for ${kind} must address custom player name`);
    }
    for (const ev of ['royal_retinue', 'dragon_intrusion', 'arcane_uprising', 'rival_necromancer', 'two_headed_ogre', 'hill_giant_king', 'forest_squirrels'] as const) {
      const sc = getSpecialEventCutscene(ev, { playerName: 'Vaelor the Pale' });
      assert.ok(sc.quote.includes('Vaelor the Pale'), `Special event ${ev} must address custom player name`);
    }
    for (const dk of ['dragon_decision', 'king_decision', 'omniking_decision', 'rival_decision', 'ogre_decision', 'hill_giant_decision'] as const) {
      const dScript = buildDecisionDialogueScript({
        kind: dk,
        bossName: 'Test Sovereign',
        bossKind: 'king_fire',
        townTheme: 'fire',
        playerName: 'Vaelor the Pale',
      });
      assert.ok(dScript.beats[0].quote.includes('Vaelor the Pale'), `Decision Beat 1 (${dk}) must address player name`);
      assert.equal(dScript.beats[1].speaker, 'Vaelor the Pale', `Decision Beat 2 (${dk}) speaker must be player name`);
    }
    const namedDeath = buildDeathNarrative({
      playerName: 'Vaelor the Pale',
      townName: 'Ashenforge',
      townTheme: 'fire',
      waveLabel: 'Wave 2 / 3',
      realmLevel: 2,
      durationSec: 3.5,
      skeletonsRemaining: 2,
      killerLabel: 'Fire Dragon',
      causeReason: 'Vaelor the Pale was slain by Fire Dragon.',
      frames: [],
      hits: [],
    });
    assert.ok(namedDeath.headline.includes('Vaelor the Pale'));
    assert.ok(namedDeath.summary.includes('Vaelor the Pale'));

    // Desktop-only Compass Minimap (hidden on mobile, exact dot color semantics & player-centered projection)
    assert.equal(shouldShowMinimap(false), true, 'Compass minimap must be enabled on desktop');
    assert.equal(shouldShowMinimap(true), false, 'Compass minimap must NOT appear on mobile');
    assert.equal(classifyMinimapUnitDot({ faction: 'player', kind: 'necromancer', dead: false }), null);
    assert.equal(classifyMinimapUnitDot({ faction: 'player', kind: 'skeleton', dead: false }), 'friendly');
    assert.equal(classifyMinimapUnitDot({ faction: 'player', kind: 'ally_dragon_fire', dead: false }), 'friendly');
    assert.equal(classifyMinimapUnitDot({ faction: 'enemy', kind: 'militia', dead: false }), 'enemy');
    assert.equal(classifyMinimapUnitDot({ faction: 'enemy', kind: 'king_fire', dead: false, isBoss: true }), 'boss');
    assert.equal(classifyMinimapUnitDot({ faction: 'wild', kind: 'dragon_fire', dead: false, isRogueDragon: true }), 'boss');
    assert.equal(classifyMinimapUnitDot({ faction: 'enemy', kind: 'skeleton', dead: false, isRivalMinion: true }), 'enemy_necro');
    assert.equal(classifyMinimapUnitDot({ faction: 'enemy', kind: 'rival_necromancer', dead: false, isBoss: false }), 'enemy_necro');
    assert.ok(MINIMAP_DOT_STYLES.boss.radius > MINIMAP_DOT_STYLES.enemy.radius, 'Boss dots must be strictly bigger than regular enemy dots');
    assert.equal(MINIMAP_DOT_STYLES.friendly.color, '#9ca3af');
    assert.equal(MINIMAP_DOT_STYLES.enemy.color, '#e03131');
    assert.equal(MINIMAP_DOT_STYLES.boss.color, '#ff2424');
    assert.equal(MINIMAP_DOT_STYLES.corpse.color, '#07080a');
    assert.equal(MINIMAP_DOT_STYLES.enemy_necro.color, '#a855f7');

    const centerPx = MINIMAP_CONFIG.sizePx * 0.5;
    const dialR = MINIMAP_CONFIG.sizePx * MINIMAP_CONFIG.dialRadiusRatio;
    const selfProj = projectWorldToMinimap(5, -3, 5, -3, centerPx, dialR);
    assert.equal(selfProj.px, centerPx);
    assert.equal(selfProj.py, centerPx);
    const northProj = projectWorldToMinimap(-10, -10, 0, 0, centerPx, dialR);
    assert.ok(Math.abs(northProj.px - centerPx) < 0.01 && northProj.py < centerPx, 'Isometric North (-x, -z) must map straight up on compass');
    const farProj = projectWorldToMinimap(90, -90, 0, 0, centerPx, dialR);
    assert.equal(farProj.clamped, true, 'Distant targets must clamp neatly to compass rim');

    // Full-Background Pause Menu King + Level Horde Landscape (off the runestone, into the background!)
    const cavePauseSpec = buildPauseDioramaSpec({
      kingElement: 'fire',
      townTheme: 'cave',
      specialEvent: 'two_headed_ogre',
      liveEnemyKinds: ['goblin', 'ogre'],
    });
    assert.equal(cavePauseSpec.kingKind, 'king_fire');
    assert.equal(cavePauseSpec.displayMode, 'background-landscape');
    assert.equal(cavePauseSpec.onRunestone, false);
    assert.ok(cavePauseSpec.hordeKinds.length >= 22, 'Pause menu horde must populate special units + large general population');
    assert.ok(cavePauseSpec.hordeKinds.includes('two_headed_ogre') && cavePauseSpec.hordeKinds.includes('goblin'));
    const iceHorde = buildPauseLevelHordeKinds({ kingElement: 'ice', townTheme: 'ice' });
    assert.ok(iceHorde.includes('yeti') && iceHorde.includes('knight'));
    assert.notEqual(
      getPauseLandscapePalette('fire', 'fire').bg,
      getPauseLandscapePalette('ice', 'ice').bg
    );

    const overlaysText = fs.readFileSync('src/ui/overlays.ts', 'utf8');
    assert.ok(overlaysText.includes('class="pause-bg-canvas" id="pause-king-canvas"'), 'Pause King+Horde diorama must render as full-background canvas off the runestone');
    assert.ok(overlaysText.includes('id="btn-char-rename"'), 'Character screen must allow renaming the player character');
    assert.ok(cssText.includes('.hud-minimap') && cssText.includes('body.touch-ui-active .hud-minimap'), 'style.css must style desktop minimap and hide it on mobile');

    // Seam 27: Pause-Menu-Style Character Screen (Full-Background Graveyard + Central Necromancer + Stats Gravestone + Individual Spell Gravestones)
    assert.equal(CHARACTER_SCREEN_LAYOUT_SPEC.displayMode, 'background-graveyard');
    assert.equal(CHARACTER_SCREEN_LAYOUT_SPEC.necromancerCentered, true);
    assert.equal(CHARACTER_SCREEN_LAYOUT_SPEC.hordeInBackground, true);
    assert.equal(CHARACTER_SCREEN_LAYOUT_SPEC.statsOnGravestone, true);
    assert.equal(CHARACTER_SCREEN_LAYOUT_SPEC.spellsAsIndividualGravestones, true);
    assert.ok(overlaysText.includes('class="character-bg-canvas" id="character-showcase-canvas"'), 'Character screen diorama must render as full-background canvas');
    assert.ok(overlaysText.includes('char-stats-gravestone'), 'Character screen stats must sit on a carved player gravestone');
    assert.ok(overlaysText.includes('char-spell-gravestone'), 'Each spell must render on its own smaller gravestone beside the player gravestone');
    assert.ok(
      cssText.includes('.character-bg-canvas') &&
      cssText.includes('.char-stats-gravestone') &&
      cssText.includes('.char-spell-gravestone'),
      'style.css must style the full-background character graveyard, player stats gravestone, and individual spell gravestones'
    );

    // Seam 28: Enemy Hover Preview Inspector (name, SVG portrait, HP, Mana, Armor, Resistances & Special Traits)
    const hoverSampleUnits = [
      {
        id: 1,
        kind: 'necromancer' as const,
        faction: 'player' as const,
        x: 0,
        z: 0,
        radius: 0.7,
        hp: 160,
        maxHp: 160,
        armor: 2,
        dead: false,
      },
      {
        id: 2,
        kind: 'king_fire' as const,
        faction: 'enemy' as const,
        x: 6,
        z: -4,
        radius: 1.4,
        hp: 1950,
        maxHp: 2900,
        armor: 12,
        dead: false,
        isBoss: true,
        bossName: 'King Ignar the Scorched',
        specialCooldown: 2.0,
        burnTimer: 3.5,
      },
      {
        id: 3,
        kind: 'gryphon' as const,
        faction: 'enemy' as const,
        x: -8,
        z: 6,
        radius: 0.85,
        hp: 180,
        maxHp: 240,
        armor: 4,
        dead: false,
        isFlying: true,
        flyHeight: 2.0,
      },
      {
        id: 4,
        kind: 'skeleton' as const,
        faction: 'enemy' as const,
        x: 12,
        z: 10,
        radius: 0.55,
        hp: 65,
        maxHp: 76,
        armor: 2,
        dead: false,
        isRivalMinion: true,
      },
    ];
    assert.equal(pickHoveredEnemyUnit(hoverSampleUnits, 0, 0), null, 'Hovering over the player must not trigger enemy preview');
    const hoveredKing = pickHoveredEnemyUnit(hoverSampleUnits, 6.2, -3.8);
    assert.equal(hoveredKing?.id, 2);
    const kingPreview = buildEnemyHoverPreview(hoveredKing!);
    assert.equal(kingPreview.name, 'King Ignar the Scorched');
    assert.equal(kingPreview.hp, 1950);
    assert.equal(kingPreview.maxHp, 2900);
    assert.ok(kingPreview.maxMana > 0 && kingPreview.mana > 0, 'Spellcasting boss must expose live Mana pool');
    assert.equal(kingPreview.armor, 12);
    assert.ok(kingPreview.resistances.some((r) => r.includes('Fire')));
    assert.ok(kingPreview.traits.some((t) => t.includes('Royal Knights')));
    assert.ok(kingPreview.traits.some((t) => t.includes('Burned')));

    // Flying enemy isometric elevation hover compensation
    const hoveredGryphon = pickHoveredEnemyUnit(hoverSampleUnits, -8 - 2.0 * 0.84, 6 - 2.0 * 0.84);
    assert.equal(hoveredGryphon?.id, 3, 'Hover picker must accurately hit flying enemies using isometric elevation projection');

    const rivalSkelPreview = buildEnemyHoverPreview(hoverSampleUnits[3]);
    assert.ok(rivalSkelPreview.traits.includes('Enemy Necromancy Horde'));
    assert.equal(resolveEnemyCombatProfile('knight').maxMana, 0);

    for (const k of ['king_fire', 'dragon_ice', 'two_headed_ogre', 'hill_giant_king', 'rival_necromancer', 'fire_elemental', 'gryphon', 'squirrel_king', 'knight'] as const) {
      const svg = buildEnemyPortraitSvg(k, '#ffd166');
      assert.ok(svg.startsWith('<svg') && svg.includes('</svg>'), `Portrait SVG must render cleanly for ${k}`);
    }
    const hudText = fs.readFileSync('src/ui/hud.ts', 'utf8');
    assert.ok(hudText.includes('id="hud-enemy-preview"') && cssText.includes('.hud-enemy-preview'));

    // Seam 29: Unified Gravestone Menus, Pulsing Runestone Title, Gravestone Fence Skill Tree & Outdoor Campfire Map
    const outdoorCampSvg = buildWarRoomBackgroundSvg({ skeletons: 14, golems: 2, dragons: 2, zombieKings: 1 });
    assert.ok(outdoorCampSvg.includes('id="outdoor-camp-scene"'), 'Map background must render outdoor night camp scene');
    assert.ok(outdoorCampSvg.includes('id="outdoor-campfire"'), 'Map background must feature a stone-ringed outdoor campfire');
    assert.ok(outdoorCampSvg.includes('id="outdoor-horde"') && outdoorCampSvg.includes('camp-horde-dragon'), 'Map background must display player undead horde & dragons');
    assert.equal(outdoorCampSvg.toLowerCase().includes('chair'), false, 'Outdoor map screen must have zero chairs');
    assert.equal(outdoorCampSvg.toLowerCase().includes('hearth'), false, 'Outdoor map screen must have zero fireplace hearths');

    assert.equal(getElementalMapGlowColor('fire'), '#ff8c38', 'Fire town font must glow orange');
    assert.equal(getElementalMapGlowColor('ice'), '#6ec9f0', 'Ice town font must glow blue');
    assert.notEqual(getElementalMapGlowColor('fire'), getElementalMapGlowColor('ice'));
    assert.notEqual(getElementalMapGlowColor('lightning'), getElementalMapGlowColor('forest'));

    assert.ok(overlaysText.includes('gravestone-title runestone-title'), 'Game title must use glowing pulsing runestone class');
    assert.ok(cssText.includes('@keyframes runestonePulse'), 'style.css must animate pulsing runestone title glow');
    assert.ok(overlaysText.includes('graveyard-fence-frame') && overlaysText.includes('talent-fence-rail'), 'Skill tree box outline must render a wrought-iron gravestone fence');
    assert.ok(overlaysText.includes('music-modal gravestone-panel') && overlaysText.includes('reward-modal gravestone-panel'), 'All menu boxes must use carved gravestone panels');
    assert.ok(overlaysText.includes('map-gravestone-node') && overlaysText.includes('node-elem-glow'), 'Map town icons must look like gravestones with glowing elemental fonts');
    assert.ok(cssText.includes('.map-gravestone-node') && cssText.includes('.talent-modal.graveyard-fence-frame'));

    // Seam 30: Forest Orcs + Axe-Throwing Trolls, Hollowed Ancient Forest Tree + Living Wilds Difficulty, Fire Hydras & Static Title Outline
    assert.ok(UNIT_STATS.orc.scale >= 2.0 && UNIT_STATS.orc.maxHp >= 1000, 'Forest Orc must be a large mini-boss unit');
    assert.ok(UNIT_STATS.troll.attackRange >= 9.5, 'Forest Troll must be a ranged axe-thrower');
    assert.ok(UNIT_STATS.hydra.scale >= 1.8 && UNIT_STATS.hydra.attackRange >= 10, 'Fire Hydra must be a large ranged fire-spitter');
    assert.ok(fWave.orcs >= 1 && fWave.trolls >= 2, 'Forest waves must spawn large Orcs accompanied by Axe-Throwing Trolls');
    const fireWave = computeThemedWaveExtras({ theme: 'fire', tier: 2, waveIndex: 2, realmLevel: 2, difficulty: 'standard' });
    assert.ok(fireWave.hydras >= 1, 'Fire levels must spawn fire-spitting Hydras');
    assert.equal(getEnemySoulTier('orc', false), 'miniboss');
    assert.equal(getEnemySoulTier('troll', false), 'elite');
    assert.equal(getEnemySoulTier('hydra', false), 'miniboss');
    assert.ok(buildEnemyPortraitSvg('orc', '#69c452').includes('<svg'));
    assert.ok(buildEnemyPortraitSvg('troll', '#4bc4a4').includes('<svg'));
    assert.ok(buildEnemyPortraitSvg('hydra', '#ff6424').includes('<svg'));

    // Hollowed Ancient Forest Tree barriers, choke-point doorways & inside transparency
    const tree = FOREST_ANCIENT_TREE_SPEC;
    assert.ok(Math.hypot(tree.centerX, tree.centerZ) - tree.outerRadius >= 3.0, 'Ancient Tree must stay clear of (0,0) spawn');
    assert.ok(tree.insideOpacity > 0 && tree.insideOpacity <= 0.25, 'Ancient Tree must become mostly transparent when inside');
    assert.equal(isPointInsideAncientTree('forest', tree.centerX, tree.centerZ), true);
    assert.equal(isPointInsideAncientTree('forest', 0, 0), false);
    assert.equal(isPointInsideAncientTree('neutral', tree.centerX, tree.centerZ), false);
    const midR = (tree.innerRadius + tree.outerRadius) * 0.5;
    const solidWallAngle = tree.doorwayAngles[0] + Math.PI * 0.5;
    const wallHit = resolveAncientTreeCollision(
      'forest',
      tree.centerX + Math.cos(solidWallAngle) * midR,
      tree.centerZ + Math.sin(solidWallAngle) * midR,
      0.65,
      false
    );
    assert.equal(wallHit.collided, true, 'Solid Ancient Tree trunk wall must block ground units to form choke points');
    const doorPass = resolveAncientTreeCollision(
      'forest',
      tree.centerX + Math.cos(tree.doorwayAngles[0]) * midR,
      tree.centerZ + Math.sin(tree.doorwayAngles[0]) * midR,
      0.65,
      false
    );
    assert.equal(doorPass.collided, false, 'Hollowed Ancient Tree arched doorways must allow passage into the hollow interior');
    const flyingOver = resolveAncientTreeCollision(
      'forest',
      tree.centerX + Math.cos(solidWallAngle) * midR,
      tree.centerZ + Math.sin(solidWallAngle) * midR,
      0.65,
      true
    );
    assert.equal(flyingOver.collided, false, 'Flying units must soar cleanly over the Ancient Tree trunk');

    // Forest Living Wilds difficulty boost
    const forestScale = getBiomeEnemyScaling('forest');
    const neutralScale = getBiomeEnemyScaling('neutral');
    assert.equal(forestScale.hpMult, FOREST_VITALITY_SCALING.hpMult);
    assert.ok(forestScale.hpMult > neutralScale.hpMult && forestScale.dmgMult > neutralScale.dmgMult);

    // Main menu pulsing runestone title must keep a static non-moving black outline (zero transform: scale inside @keyframes runestonePulse!)
    const pulseStart = cssText.indexOf('@keyframes runestonePulse');
    const pulseEnd = cssText.indexOf('.map-etched-title', pulseStart);
    const pulseBlock = cssText.slice(pulseStart, pulseEnd);
    assert.ok(pulseBlock.includes('-1.5px -1.5px 0 #050809'), 'Runestone title must maintain a crisp static black outline');
    assert.equal(pulseBlock.includes('transform:'), false, 'Runestone title glow animation must not move or resize the black outline');

    // Seam 31: Full Lieutenant Menu Horde + Progressive Camera Zoom-Out as Character Types Accumulate
    const starterState = createInitialCampaignState('campaign', 'standard');
    const midState = createInitialCampaignState('campaign', 'standard');
    midState.golems.push(
      { id: 'g1', variant: 'clay', name: 'Clay Colossus', hp: 385, maxHp: 385 },
      { id: 'g2', variant: 'blood', name: 'Blood Reaver', hp: 460, maxHp: 460 }
    );
    midState.apprentices.push(
      { id: 'a1', element: 'fire', name: 'Pyre Cultist', hp: 280, maxHp: 280 },
      { id: 'a2', element: 'ice', name: 'Frost Cultist', hp: 280, maxHp: 280 }
    );
    const empireState = createInitialCampaignState('campaign', 'standard');
    empireState.dragons.push(
      { id: 'd1', element: 'fire', name: 'Ignis', hp: 900, maxHp: 900, damageBonus: 12 },
      { id: 'd2', element: 'ice', name: 'Glacius', hp: 940, maxHp: 940, damageBonus: 12 }
    );
    empireState.squirrelKings = [{ id: 'sq1', name: 'Acorn-Lord', hp: 1400, maxHp: 1400, damageBonus: 10, swarmSize: 8 }];
    empireState.zombieKings = [
      { id: 'zk1', kind: 'ally_king_fire', name: 'Zombified Ignar', hp: 1500, maxHp: 1500, damageBonus: 15 },
      { id: 'zk2', kind: 'ally_king_ice', name: 'Zombified Boreas', hp: 1500, maxHp: 1500, damageBonus: 15 },
      { id: 'zk3', kind: 'ally_hill_giant_king', name: 'Zombified Kragmoor', hp: 1650, maxHp: 1650, damageBonus: 18 },
      { id: 'zk4', kind: 'ally_two_headed_ogre', name: 'Zombified Grog & Magog', hp: 1550, maxHp: 1550, damageBonus: 16 },
    ];
    empireState.golems.push(
      { id: 'g1', variant: 'clay', name: 'Clay', hp: 385, maxHp: 385 },
      { id: 'g2', variant: 'stone', name: 'Stone', hp: 440, maxHp: 440 },
      { id: 'g3', variant: 'blood', name: 'Blood', hp: 460, maxHp: 460 }
    );
    empireState.apprentices.push(
      { id: 'a1', element: 'fire', name: 'Pyre', hp: 280, maxHp: 280 },
      { id: 'a2', element: 'ice', name: 'Frost', hp: 280, maxHp: 280 },
      { id: 'a3', element: 'lightning', name: 'Storm', hp: 280, maxHp: 280 }
    );

    const starterKinds = buildFullHordeShowcaseKinds(starterState);
    const midKinds = buildFullHordeShowcaseKinds(midState);
    const empireKinds = buildFullHordeShowcaseKinds(empireState);
    const countOf = (arr: UnitKind[], k: UnitKind): number => arr.filter((x) => x === k).length;
    const skelTotal = (arr: UnitKind[]): number =>
      countOf(arr, 'skeleton') +
      countOf(arr, 'skeleton_archer') +
      countOf(arr, 'skeleton_healer') +
      countOf(arr, 'skeleton_brute');
    assert.equal(
      skelTotal(starterKinds),
      starterState.skeletonCap,
      'Character showcase must fill the potential skeleton cap with basic skeletons + specialist skeleton types'
    );
    assert.equal(
      skelTotal(empireKinds),
      empireState.skeletonCap,
      'Empire showcase must fill the potential skeleton cap with basic skeletons + specialist skeleton types'
    );
    assert.equal(countOf(empireKinds, 'skeleton_archer'), 1, 'Must include 1 Skeleton Archer');
    assert.equal(countOf(empireKinds, 'skeleton_healer'), 1, 'Must include 1 Skeleton Healer');
    assert.equal(countOf(empireKinds, 'skeleton_brute'), 1, 'Must include 1 Skeleton Brute');
    assert.equal(countOf(empireKinds, 'ally_bat'), 1, 'Must include 1 Horde Bat');
    assert.equal(countOf(empireKinds, 'ally_spider'), 1, 'Must include 1 Zombified Spider');
    assert.equal(countOf(empireKinds, 'skeleton_ghost'), 2, 'Must include a couple (2) Graveyard Ghosts');
    assert.equal(
      empireKinds.length,
      empireState.skeletonCap + 4 + 13,
      'Empire horde must include full skeletonCap + bat + spider + 2 ghosts + ALL 13 raised bosses/dragons/golems/apprentices'
    );
    assert.ok(empireKinds.includes('ally_dragon_fire') && empireKinds.includes('ally_dragon_ice'));
    assert.ok(empireKinds.includes('ally_squirrel_king') && empireKinds.includes('ally_hill_giant_king') && empireKinds.includes('ally_two_headed_ogre'));

    // Map menu backdrop must share the Character Screen 3D Moonlit Graveyard + Undead Horde canvas
    const overlaysSrc = fs.readFileSync('src/ui/overlays.ts', 'utf8');
    assert.ok(
      overlaysSrc.includes('map-graveyard-canvas') && overlaysSrc.includes('map-graveyard-backdrop'),
      'Region Map and Atlas of Realms must mount the 3D Moonlit Graveyard showcase background matching Character Screen'
    );

    const empireFormation = computeShowcaseHordeFormation(empireKinds);
    assert.equal(empireFormation.length, empireKinds.length, 'Formation must place every single horde unit and Lieutenant');

    const camStart = computeShowcaseCameraFraming(starterKinds);
    const camMid = computeShowcaseCameraFraming(midKinds);
    const camEmpire = computeShowcaseCameraFraming(empireKinds);
    assert.ok(
      camStart.defaultCam.distance < camMid.defaultCam.distance &&
      camMid.defaultCam.distance < camEmpire.defaultCam.distance,
      'Character screen camera must progressively zoom out as more character types & Lieutenants join the horde'
    );
    assert.ok(camEmpire.defaultCam.distance <= CHARACTER_SHOWCASE_CAMERA_BOX.maxDistance);

    const titleStart = computeTitleMenuHordePlan(starterState);
    const titleMid = computeTitleMenuHordePlan(midState);
    const titleEmpire = computeTitleMenuHordePlan(empireState);
    assert.ok(
      titleEmpire.placements.some((p) => p.kind === 'ally_dragon_fire') &&
      titleEmpire.placements.some((p) => p.kind === 'ally_hill_giant_king') &&
      titleEmpire.placements.some((p) => p.kind === 'golem_blood') &&
      titleEmpire.placements.some((p) => p.kind === 'apprentice_lightning'),
      'Main Menu 3D diorama must showcase all recruited Lieutenants'
    );
    assert.ok(
      titleStart.titleFrustum < titleMid.titleFrustum &&
      titleMid.titleFrustum < titleEmpire.titleFrustum,
      'Main Menu camera must progressively zoom out as more character types accumulate'
    );

    // Seam 32: WebGL Context Pool Release (forceContextLoss), Shared Resource Protection & Context-Loss Recovery
    const sharedGeo = markSharedThreeResource(new THREE.BoxGeometry(1, 1, 1));
    const ownedGeo = new THREE.BoxGeometry(2, 2, 2);
    const sharedMat = markSharedThreeResource(new THREE.MeshBasicMaterial({ color: 0xffffff }));
    const ownedMat = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    let sharedGeoDisposed = 0;
    let ownedGeoDisposed = 0;
    let sharedMatDisposed = 0;
    let ownedMatDisposed = 0;
    const origSharedGeoDispose = sharedGeo.dispose.bind(sharedGeo);
    const origOwnedGeoDispose = ownedGeo.dispose.bind(ownedGeo);
    const origSharedMatDispose = sharedMat.dispose.bind(sharedMat);
    const origOwnedMatDispose = ownedMat.dispose.bind(ownedMat);
    sharedGeo.dispose = () => {
      sharedGeoDisposed++;
      origSharedGeoDispose();
    };
    ownedGeo.dispose = () => {
      ownedGeoDisposed++;
      origOwnedGeoDispose();
    };
    sharedMat.dispose = () => {
      sharedMatDisposed++;
      origSharedMatDispose();
    };
    ownedMat.dispose = () => {
      ownedMatDisposed++;
      origOwnedMatDispose();
    };

    const auxScene = new THREE.Scene();
    auxScene.add(new THREE.Mesh(sharedGeo, sharedMat));
    auxScene.add(new THREE.Mesh(ownedGeo, ownedMat));

    let renderListDisposed = 0;
    let rendererDisposed = 0;
    let contextLostForced = 0;
    disposeAuxiliaryRenderer(
      {
        renderLists: { dispose: () => { renderListDisposed++; } },
        dispose: () => { rendererDisposed++; },
        forceContextLoss: () => { contextLostForced++; },
      },
      auxScene
    );
    assert.equal(sharedGeoDisposed, 0, 'Shared geometries must never be disposed during cleanup');
    assert.equal(sharedMatDisposed, 0, 'Shared materials must never be disposed during cleanup');
    assert.equal(ownedGeoDisposed, 1, 'Owned per-scene geometries must be disposed');
    assert.equal(ownedMatDisposed, 1, 'Owned per-scene materials must be disposed');
    assert.equal(auxScene.children.length, 0, 'Auxiliary scene must be cleared on dispose');
    assert.equal(renderListDisposed, 1, 'Auxiliary renderer renderLists must be disposed');
    assert.equal(rendererDisposed, 1, 'Auxiliary renderer must be disposed');
    assert.equal(
      contextLostForced,
      1,
      'Auxiliary overlay renderers MUST call forceContextLoss() so Chromium never evicts the main ArenaScene WebGL context'
    );

    // Context-loss event must preventDefault() so the browser can restore the context, then trigger restore hooks
    const listeners = new Map<string, Array<(ev: Event) => void>>();
    const mockCanvas = {
      addEventListener: (type: string, fn: (ev: Event) => void) => {
        const list = listeners.get(type) ?? [];
        list.push(fn);
        listeners.set(type, list);
      },
      removeEventListener: (type: string, fn: (ev: Event) => void) => {
        const list = listeners.get(type) ?? [];
        listeners.set(type, list.filter((f) => f !== fn));
      },
    };
    let lostCount = 0;
    let restoredCount = 0;
    const detachRecovery = attachWebGLContextRecovery(mockCanvas, {
      onLost: () => { lostCount++; },
      onRestored: () => { restoredCount++; },
    });
    let prevented = false;
    const lostEv = { preventDefault: () => { prevented = true; } } as unknown as Event;
    for (const fn of listeners.get('webglcontextlost') ?? []) fn(lostEv);
    for (const fn of listeners.get('webglcontextrestored') ?? []) fn({} as Event);
    assert.equal(prevented, true, 'webglcontextlost handler must call preventDefault() to allow automatic restore');
    assert.equal(lostCount, 1);
    assert.equal(restoredCount, 1);

    // Scene material/texture restore pass must bump version counters (needsUpdate setter) cleanly
    const restoreScene = new THREE.Scene();
    const restoreMat = new THREE.MeshBasicMaterial({ color: 0x123456 });
    const restoreTex = new THREE.Texture();
    restoreMat.map = restoreTex;
    const matVerBefore = restoreMat.version;
    const texVerBefore = restoreTex.version;
    restoreScene.add(new THREE.Mesh(sharedGeo, restoreMat));
    markSceneResourcesForContextRestore(restoreScene, [restoreTex]);
    assert.ok(restoreMat.version > matVerBefore, 'Materials must increment version (needsUpdate) after WebGL context restore');
    assert.ok(restoreTex.version > texVerBefore, 'Textures must increment version (needsUpdate) after WebGL context restore');
    disposeObject3DResources(restoreScene);
    detachRecovery();
    assert.equal((listeners.get('webglcontextlost') ?? []).length, 0, 'Detaching context recovery must remove listeners');

    // Seam 33: Character Menu Horde Hover Tooltip (Stats, Spells, Resistances, Traits & Boss/Aura Backstories)
    const roster = buildCharacterShowcaseRoster(empireState, { hp: 185, maxHp: 210, mana: 112, maxMana: 150 }, 'Malakor');
    assert.equal(roster.hero.kind, 'necromancer');
    assert.equal(roster.hero.tooltip.name, 'Malakor');
    assert.equal(roster.hero.tooltip.hp, 185);
    assert.equal(roster.hero.tooltip.mana, 112);
    assert.ok(roster.hero.tooltip.spells.length >= 6, 'Necromancer hover tooltip must list active Grimoire spells + utility spells');
    assert.ok(
      roster.hero.tooltip.backstory &&
      roster.hero.tooltip.backstory.includes('Malakor') &&
      roster.hero.tooltip.backstory.includes(roster.hero.tooltip.environmentLabel),
      'Necromancer aura backstory must weave in both custom character name and environment'
    );

    assert.equal(
      roster.horde.length,
      empireKinds.length,
      'Character showcase named roster must stay in strict 1-to-1 sync with buildFullHordeShowcaseKinds'
    );
    for (const p of empireFormation) {
      const entry = roster.horde[p.sourceIndex];
      assert.ok(entry && entry.kind === p.kind, `Formation sourceIndex ${p.sourceIndex} must map to exact kind ${p.kind}`);
      const svg = buildHordePortraitSvg(entry.kind, entry.tooltip.accentColor);
      assert.ok(svg.startsWith('<svg') && svg.includes('</svg>'), `Horde portrait SVG must be valid for ${entry.kind}`);
      assert.ok(entry.tooltip.spells.length >= 1, `Every horde character tooltip must list spells/abilities (${entry.kind})`);
      assert.ok(entry.tooltip.traits.length >= 1, `Every horde character tooltip must list special traits (${entry.kind})`);
      assert.ok(entry.tooltip.resistances.length >= 1, `Every horde character tooltip must list resistances (${entry.kind})`);
      if (entry.tooltip.isUndeadBoss || entry.tooltip.hasAura) {
        assert.ok(
          entry.tooltip.backstory &&
          entry.tooltip.backstory.includes(entry.tooltip.name) &&
          entry.tooltip.backstory.includes(entry.tooltip.environmentLabel),
          `Undead boss / aura bearer ${entry.tooltip.name} (${entry.kind}) must have a backstory referencing both name and environment`
        );
      } else {
        assert.equal(entry.tooltip.backstory, null, `Basic non-aura unit ${entry.kind} should omit boss/aura lore block`);
      }
    }

    const dragonEntry = roster.horde.find((e) => e.tooltip.name === 'Ignis');
    assert.ok(dragonEntry, 'Named Undead Dragon Ignis must retain custom name in showcase roster');
    const ogreEntry = roster.horde.find((e) => e.kind === 'ally_two_headed_ogre');
    assert.ok(ogreEntry && ogreEntry.tooltip.isUndeadBoss && ogreEntry.tooltip.backstory?.includes('Grog & Magog'));
    const htmlSample = renderHordeTooltipHtml(ogreEntry!.tooltip);
    assert.ok(
      htmlSample.includes('Grog &amp; Magog') &&
      htmlSample.includes('Spells &amp; Abilities') &&
      htmlSample.includes('Special Traits') &&
      htmlSample.includes('Undead Boss Chronicle'),
      'Rendered tooltip HTML must display name, spells, traits, and undead boss chronicle'
    );
    const basicProfile = resolveHordeUnitProfile('skeleton');
    assert.equal(
      buildHordeCharacterBackstory({
        kind: 'skeleton',
        name: basicProfile.defaultName,
        environmentLabel: basicProfile.environmentLabel,
        isUndeadBoss: basicProfile.isUndeadBoss,
        hasAura: basicProfile.hasAura,
      }),
      null
    );

    // Seam 34: Menu Keyboard Shortcuts — P = Skill Tree, M = Map, C = Character Screen, Escape = Pause
    assert.equal(MENU_SHORTCUT_KEYS.skillTree, 'KeyP');
    assert.equal(MENU_SHORTCUT_KEYS.map, 'KeyM');
    assert.equal(MENU_SHORTCUT_KEYS.character, 'KeyC');
    assert.equal(MENU_SHORTCUT_KEYS.pause, 'Escape');
    assert.equal(resolveMenuShortcutAction('KeyP'), 'skill_tree');
    assert.equal(resolveMenuShortcutAction('KeyM'), 'map');
    assert.equal(resolveMenuShortcutAction('KeyC'), 'character');
    assert.equal(resolveMenuShortcutAction('Escape'), 'pause');
    assert.equal(resolveMenuShortcutAction('KeyP', { ctrlKey: true }), null, 'Modifier combos must not hijack browser shortcuts');
    assert.equal(resolveMenuShortcutAction('KeyC', { ctrlKey: true }), null);
    assert.equal(resolveMenuShortcutAction('KeyM', { altKey: true }), null);
    assert.equal(resolveMenuShortcutAction('Escape', { ctrlKey: true }), 'pause');
    assert.equal(resolveMenuShortcutAction('KeyW'), null);

    // Seam 35: Character Screen Graveyard Composition — Randomized Natural Dispersion,
    // Skeletons Dispersed Around the Horde & Surrounding Large Characters (Dragons/Bosses),
    // Foreground Tree, Dug-Up Grave, Background Trees Outside Fence & Circumference Graveyard Ruins
    const formSeedA = computeShowcaseHordeFormation(empireKinds, 101);
    const formSeedB = computeShowcaseHordeFormation(empireKinds, 909);
    const movedBetweenSeeds = formSeedA.filter(
      (a, idx) =>
        Math.hypot(a.x - formSeedB[idx].x, a.z - formSeedB[idx].z) > 0.25
    );
    assert.ok(
      movedBetweenSeeds.length >= Math.floor(empireKinds.length * 0.7),
      'Different seeds must genuinely randomize horde character positions naturally'
    );

    const dispersedSkels = formSeedA.filter((p) => p.kind === 'skeleton');
    const dragonUnits = formSeedA.filter(
      (p) => p.kind === 'ally_dragon_fire' || p.kind === 'ally_dragon_ice' || p.kind === 'ally_dragon_lightning'
    );
    const smallUnits = formSeedA.filter(
      (p) =>
        p.kind === 'skeleton' ||
        p.kind === 'skeleton_archer' ||
        p.kind === 'skeleton_healer' ||
        p.kind === 'skeleton_brute' ||
        p.kind === 'ally_bat' ||
        p.kind === 'ally_spider' ||
        p.kind === 'skeleton_ghost'
    );
    assert.ok(dispersedSkels.length >= 10 && dragonUnits.length >= 2);
    // Skeletons must be dispersed around both left/right flanks AND multiple depth bands across the horde
    const leftSkels = dispersedSkels.filter((p) => p.x < -1.0).length;
    const rightSkels = dispersedSkels.filter((p) => p.x > 1.0).length;
    const zSpan = Math.max(...dispersedSkels.map((p) => p.z)) - Math.min(...dispersedSkels.map((p) => p.z));
    assert.ok(
      leftSkels >= 3 && rightSkels >= 3 && zSpan >= 4.0,
      `Skeletons must be dispersed naturally around the entire horde (left=${leftSkels}, right=${rightSkels}, zSpan=${zSpan.toFixed(2)})`
    );
    // Every large Undead Dragon must be surrounded by nearby small characters (skeletons)
    for (const dragon of dragonUnits) {
      const nearbySmalls = smallUnits.filter(
        (s) => Math.hypot(s.x - dragon.x, s.z - dragon.z) <= 3.6
      );
      assert.ok(
        nearbySmalls.length >= 2,
        `Large character ${dragon.kind} must be surrounded by nearby small characters like skeletons (found ${nearbySmalls.length})`
      );
    }
    // Zero units clipping inside the Necromancer's front dais, foreground tree, or dug-up grave
    for (const u of formSeedA) {
      assert.ok(
        Math.hypot(u.x - 0, u.z - 1.1) >= 1.75,
        `Horde unit ${u.kind} must not clip into the Necromancer dais`
      );
      assert.ok(
        Math.hypot(
          u.x - CHARACTER_GRAVEYARD_SCENERY_SPEC.foregroundTree.x,
          u.z - CHARACTER_GRAVEYARD_SCENERY_SPEC.foregroundTree.z
        ) >= 1.9,
        `Horde unit ${u.kind} must not clip into the foreground tree`
      );
      assert.ok(
        Math.hypot(
          u.x - CHARACTER_GRAVEYARD_SCENERY_SPEC.dugUpGrave.x,
          u.z - CHARACTER_GRAVEYARD_SCENERY_SPEC.dugUpGrave.z
        ) >= 1.65,
        `Horde unit ${u.kind} must not clip into the dug-up grave`
      );
    }

    const testFenceZ = Math.min(-7.2, Math.min(...formSeedA.map((p) => p.z)) - 2.6);
    assert.ok(
      CHARACTER_GRAVEYARD_SCENERY_SPEC.foregroundTree.insideFence &&
      CHARACTER_GRAVEYARD_SCENERY_SPEC.foregroundTree.z > 0 &&
      CHARACTER_GRAVEYARD_SCENERY_SPEC.foregroundTree.z > testFenceZ &&
      Math.abs(CHARACTER_GRAVEYARD_SCENERY_SPEC.foregroundTree.x) >= 4.0,
      'Large foreground graveyard tree must sit inside the graveyard fence on the foreground side'
    );
    assert.ok(
      CHARACTER_GRAVEYARD_SCENERY_SPEC.dugUpGrave.hasOpenCoffin &&
      CHARACTER_GRAVEYARD_SCENERY_SPEC.dugUpGrave.hasShovel &&
      CHARACTER_GRAVEYARD_SCENERY_SPEC.dugUpGrave.z > 0,
      'Dug-up grave with open coffin and shovel must appear in the graveyard foreground'
    );

    const outerTrees = computeOutsideFenceTrees(testFenceZ);
    assert.equal(outerTrees.length, CHARACTER_GRAVEYARD_SCENERY_SPEC.outsideFenceTreeCount);
    assert.ok(
      outerTrees.every((t) => t.z < testFenceZ - 1.8),
      'All background woodland trees must sit strictly outside the rear graveyard fence'
    );

    const ruins = computePerimeterGraveyardRuins(testFenceZ);
    assert.equal(ruins.length, CHARACTER_GRAVEYARD_SCENERY_SPEC.perimeterRuinCount);
    const ruinStyles = new Set(ruins.map((r) => r.style));
    assert.ok(
      ruinStyles.has('mausoleum') &&
      ruinStyles.has('broken_arch') &&
      ruinStyles.has('crumbled_wall') &&
      ruinStyles.has('bone_obelisk'),
      'Perimeter graveyard ruins must include mausoleums, broken arches, crumbled walls & bone obelisks around the circumference'
    );

    // Seam 36: Pause Menu Populated Randomized Enemy Horde (Specials Up Front, General Population Surrounding) + Hover Stats
    const townPauseSpec = buildPauseDioramaSpec({
      kingElement: 'fire',
      townTheme: 'neutral',
      liveEnemyKinds: ['knight', 'giant', 'militia'],
    });
    const townBasicCount = townPauseSpec.hordeKinds.filter(isPauseBasicPopulationKind).length;
    const townSpecialCount = townPauseSpec.hordeKinds.length - townBasicCount;
    assert.ok(
      townBasicCount >= 18 && townSpecialCount >= 5,
      `Pause Menu enemy horde must fill out general townspeople population (basics=${townBasicCount}, specials=${townSpecialCount})`
    );
    assert.ok(
      townPauseSpec.hordeKinds.filter((k) => k === 'militia').length >= 8,
      'Neutral town Pause Menu must show plenty of basic militia/townspeople filling out the general population'
    );

    const pauseFormA = computePauseHordeFormation(townPauseSpec.hordeKinds, 303);
    const pauseFormB = computePauseHordeFormation(townPauseSpec.hordeKinds, 808);
    assert.equal(pauseFormA.length, townPauseSpec.hordeKinds.length);
    const pauseMoved = pauseFormA.filter(
      (a, idx) => Math.hypot(a.x - pauseFormB[idx].x, a.z - pauseFormB[idx].z) > 0.25
    );
    assert.ok(
      pauseMoved.length >= Math.floor(townPauseSpec.hordeKinds.length * 0.7),
      'Pause Menu enemy horde must randomize positions organically per seed'
    );
    const pauseSpecials = pauseFormA.filter((p) => p.isSpecial);
    const pauseBasics = pauseFormA.filter((p) => !p.isSpecial);
    const avgSpecialZ = pauseSpecials.reduce((s, p) => s + p.z, 0) / pauseSpecials.length;
    const avgBasicZ = pauseBasics.reduce((s, p) => s + p.z, 0) / pauseBasics.length;
    assert.ok(
      pauseSpecials.every((p) => p.z >= -3.65) && avgSpecialZ > avgBasicZ,
      `Special enemy units must stand up front (avgSpecialZ=${avgSpecialZ.toFixed(2)}, avgBasicZ=${avgBasicZ.toFixed(2)})`
    );
    for (const sp of pauseSpecials) {
      const nearbyBasics = pauseBasics.filter((b) => Math.hypot(b.x - sp.x, b.z - sp.z) <= 3.8);
      assert.ok(
        nearbyBasics.length >= 1,
        `Special Pause Menu unit ${sp.kind} must be surrounded by nearby basic units`
      );
    }
    for (const u of pauseFormA) {
      assert.ok(Math.hypot(u.x - 0, u.z - 1.05) >= 1.95, `Pause unit ${u.kind} must stay clear of Sovereign King dais`);
    }

    const kingHover = buildPauseUnitTooltip({
      id: 'pause_king',
      kind: 'king_fire',
      realmLevel: 4,
      customName: 'King Ignar the Scorched',
    });
    const militiaHover = buildPauseUnitTooltip({ id: 'pause_m1', kind: 'militia', realmLevel: 4 });
    assert.equal(kingHover.name, 'King Ignar the Scorched');
    assert.ok(kingHover.maxHp > UNIT_STATS.king_fire.maxHp, 'Pause hover stats must reflect Realm Level scaling');
    assert.ok(militiaHover.damage > UNIT_STATS.militia.damage);
    const pauseHtml = renderPauseEnemyTooltipHtml(kingHover);
    assert.ok(
      pauseHtml.includes('King Ignar the Scorched') &&
      pauseHtml.includes('Armor') &&
      pauseHtml.includes('DMG') &&
      pauseHtml.includes('<svg'),
      'Pause hover tooltip HTML must render name, SVG portrait, HP/MP, Armor, DMG, resistances & traits'
    );

    // Phase 1 Seam: Rare Treasure Chests (max 1 per King's Domain), Per-Run Body-Etched Rune Tattoos (+1 Free Skill Tree rank),
    // and Soul-Channeled Graveyard Sarcophagi raising Environment-Themed Biome Ghost Spirits
    assert.equal(RUNE_ORDER.length, 10);
    for (const tiers of [3, 5, 7] as const) {
      const kMap = generateKingdomMap('fire', 'King Test', 2, tiers);
      const chestNodes = kMap.filter((n) => n.hasTreasureChest);
      assert.ok(chestNodes.length <= 1, `King's Domain (${tiers}-tier) must have AT MOST 1 Treasure Chest, got ${chestNodes.length}`);
      assert.ok(pickRegionChestNodeId(kMap, 7) !== null);
    }
    assert.equal(shouldSpawnEndlessChest(1, 0), true);
    assert.equal(shouldSpawnEndlessChest(2, 1), false, 'Endless chests must enforce 3-4 floor cooldown');
    assert.equal(shouldSpawnEndlessChest(4, 1), true);

    const runeState = createInitialCampaignState('campaign', 'standard');
    const prevFireRank = runeState.talents.talent_fire;
    const prevSpellPower = runeState.spellPower;
    assert.equal(grantRuneToCampaignState(runeState, 'rune_cinder'), true);
    assert.equal(grantRuneToCampaignState(runeState, 'rune_cinder'), false, 'Duplicate rune must not double-grant');
    assert.equal(runeState.talents.talent_fire, prevFireRank + 1, 'Etched Rune must grant +1 free Skill Tree rank');
    assert.ok(runeState.spellPower > prevSpellPower);
    const effTalents = getEffectiveTalentRanks(createInitialCampaignState('campaign', 'standard').talents, ['rune_cinder', 'rune_aegis']);
    assert.equal(effTalents.talent_fire, 1);
    assert.equal(effTalents.talent_shield, 1);
    assert.ok(pickUnownedRune(['rune_cinder'], 0) !== 'rune_cinder');
    assert.ok(RUNE_DEFS.rune_cinder.glyph.length >= 1);

    // Biome Sarcophagus stand-in-circle 1.2s Soul channel & High-Soul Overcharge
    assert.equal(Object.keys(SPIRIT_SPECS).length, 10);
    assert.equal(getSpiritSpecForTheme('fire').kind, 'spirit_fire');
    assert.equal(getSpiritSpecForTheme('ice').kind, 'spirit_ice');
    assert.equal(getSpiritSpecForTheme('lightning').kind, 'spirit_lightning');
    assert.equal(getSpiritSpecForTheme('cave').kind, 'spirit_cave');
    assert.equal(getSpiritSpecForTheme('mountain').kind, 'spirit_mountain');
    assert.ok(computeSarcophagusSoulCosts(2).baseCost < computeSarcophagusSoulCosts(0).baseCost, 'Spirit Taproot must discount Sarcophagus Soul cost');

    const lowSouls = stepSarcophagusChannel({ inCircle: true, currentProgress: 0, currentSouls: 2, spiritRootsRank: 0, dt: 0.5, alreadyOpened: false });
    assert.equal(lowSouls.insufficientSouls, true);
    assert.equal(lowSouls.triggered, false);

    const stdMid = stepSarcophagusChannel({ inCircle: true, currentProgress: 0, currentSouls: 8, spiritRootsRank: 0, dt: 0.6, alreadyOpened: false });
    assert.equal(stdMid.triggered, false);
    assert.ok(stdMid.progress >= 0.45 && stdMid.progress < 1);

    const stdDone = stepSarcophagusChannel({ inCircle: true, currentProgress: stdMid.progress, currentSouls: 8, spiritRootsRank: 0, dt: 0.7, alreadyOpened: false });
    assert.equal(stdDone.triggered, true);
    assert.equal(stdDone.overcharged, false);
    assert.equal(stdDone.spiritCount, SARCOPHAGUS_TUNING.baseSpiritCount);
    assert.equal(stdDone.soulCostSpent, SARCOPHAGUS_TUNING.baseSoulCost);

    const overDone = stepSarcophagusChannel({ inCircle: true, currentProgress: 0.9, currentSouls: 15, spiritRootsRank: 0, dt: 0.3, alreadyOpened: false });
    assert.equal(overDone.triggered, true);
    assert.equal(overDone.overcharged, true);
    assert.equal(overDone.spiritCount, SARCOPHAGUS_TUNING.overchargeSpiritCount);
    assert.equal(overDone.soulCostSpent, SARCOPHAGUS_TUNING.overchargeSoulCost);

    // Phase 2 Seam: Endless Milestone 1-of-3 Boons & Floor Tracking
    const endState = createInitialCampaignState('skirmish', 'standard');
    assert.equal(endState.endlessFloor, 1);
    const endBoons = buildEndlessMilestoneRewards(endState, 1);
    assert.equal(endBoons.length, 3, 'Endless Milestone Boss must grant 1-of-3 boons before walking into portal');
    endBoons[1].apply(endState);
    assert.ok(endState.skeletonCap >= 25);

    // Phase 3 Seam: Campaign 3rd-Person Perspective Camera, WoW Zoom-Pitch Curve, MMB Tap vs Hold-Drag & Yaw-Relative Movement
    assert.equal(resolveMiddleMouseAction(3), 'bone_shield', 'Quick MMB click (<6px) must trigger Bone Shield');
    assert.equal(resolveMiddleMouseAction(THIRD_PERSON_CAM_CONFIG.orbitDragThresholdPx), 'orbit', 'MMB hold-drag (>=6px) must orbit camera');
    const tpState = createDefaultThirdPersonState();
    const closePose = computeThirdPersonCameraPose(0, 0, { ...tpState, distance: THIRD_PERSON_CAM_CONFIG.minDistance });
    const farPose = computeThirdPersonCameraPose(0, 0, { ...tpState, distance: THIRD_PERSON_CAM_CONFIG.maxDistance });
    assert.ok(closePose.effectivePitch < farPose.effectivePitch, 'WoW zoom-pitch curve must lower pitch when zoomed in');
    const fwdAt0 = projectInputRelativeToYaw(0, -1, 0);
    assert.ok(Math.abs(fwdAt0.x) < 1e-6 && fwdAt0.z < -0.99, 'Pressing W at yaw=0 must move straight along -Z');
    const fwdAtIso = projectInputRelativeToYaw(0, -1, Math.PI * 0.25);
    assert.ok(fwdAtIso.x < -0.6 && fwdAtIso.z < -0.6, 'Pressing W at default PI/4 yaw must align with classic isometric north');

    // Phase 4 Seam: Campaign Procedural Spine-and-Branch Dungeon, Wide Corridors, Zero-Dud Branches, Hybrid Locked Boss Door & Flow Pathing
    const expState = createInitialCampaignState('expedition', 'standard');
    assert.equal(expState.mode, 'expedition');
    const dungeon = generateProceduralDungeon({ seed: 11, hasTreasureChest: true, difficulty: 'standard' });
    assert.equal(dungeon.canReachBossRoom(), true, 'Procedural dungeon must connect Start Graveyard to Boss Room');
    assert.ok(DUNGEON_LAYOUT_TUNING.spineCorridorHalfWidth * 2 >= 12, 'Spine corridors must be >=12m wide for giant Dragons & Hill Giant Kings');
    assert.ok(DUNGEON_LAYOUT_TUNING.branchCorridorHalfWidth * 2 >= 12, 'Branch corridors must be >=12m wide');
    const branches = dungeon.rooms.filter((r) => r.isBranch);
    assert.ok(branches.length >= 2, 'Procedural dungeon must include offshoot branches');
    assert.ok(branches.some((b) => b.kind === 'branch_chest'), 'Chest-enabled dungeon must place the Treasure Chest inside an offshoot branch');
    assert.ok(
      branches.every((b) => b.kind !== 'start_graveyard' && b.kind !== 'boss_room'),
      'Every branch must terminate in a meaningful tactical reward (zero-dud branches)'
    );
    // Locked Boss Door blocks crossing north until unlocked!
    const bossRoom = dungeon.getBossRoom();
    assert.equal(dungeon.isPointWalkable(bossRoom.x, bossRoom.z, 0, false), false, 'Locked Boss Door must block Boss Room entry');
    const clampedDoor = dungeon.clampToWalkable(0, bossRoom.z, 0.5);
    assert.ok(clampedDoor.z >= dungeon.bossDoor.z + 1.0, 'Clamping must stop player in front of Locked Boss Door');
    dungeon.breakBossDoorSeal();
    dungeon.breakBossDoorSeal();
    assert.equal(dungeon.bossDoor.unlocked, false);
    assert.equal(dungeon.breakBossDoorSeal(), true, 'Breaking Seal 3/3 must unlock the Boss Door');
    assert.equal(dungeon.isPointWalkable(bossRoom.x, bossRoom.z, 0, false), true, 'Unlocked Boss Door must allow Boss Room entry');
    // Flow-field guidance returns unit vector across rooms
    const flowVec = dungeon.getFlowDirection(0, 0, bossRoom.x, bossRoom.z);
    assert.ok(Math.abs(Math.hypot(flowVec.dx, flowVec.dz) - 1) < 1e-5 && flowVec.dz < 0);
  });

  it('Seam 26: Dust Bowl Plains savanna biome, Lion King bipedal/quadruped posture & Main Menu gravestone save slots', () => {
    assert.equal(isPlainsSavannaTheme('plains'), true);
    assert.equal(isPlainsSavannaTheme('forest'), false);

    // Plains waves populate herd animals (bison, zebra, elephant, monkey, plains_shaman, lion)
    const wave2 = computeThemedWaveExtras({
      theme: 'plains',
      tier: 2,
      waveIndex: 2,
      realmLevel: 2,
      difficulty: 'standard',
    });
    assert.ok(wave2.bison >= 2 && wave2.zebras >= 3 && wave2.elephants >= 1);
    assert.ok(wave2.monkeys >= 2 && wave2.plainsShamans >= 1 && wave2.lions >= 2);

    // Colossal Dust Bowl Tornado hazard is larger than Flame Tornado and pulls/slows units
    assert.ok(DUST_BOWL_TORNADO_TUNING.hitRadius > FLAME_TORNADO_TUNING.hitRadius);
    assert.ok(DUST_BOWL_TORNADO_TUNING.pullRadius > DUST_BOWL_TORNADO_TUNING.hitRadius);
    assert.ok(DUST_BOWL_TORNADO_TUNING.pullStrength > 0);
    assert.ok(THEME_HAZARD_CATALOG.plains.some((h) => h.toLowerCase().includes('dust bowl')));
    assert.equal(getGraveyardBiomeLandmark('plains').id, 'savanna_bone_mound');

    // Lion King posture switches cleanly: bipedal upright when talking/roaring, quadruped crouched when running!
    const talkingPosture = computeLionKingPosture(true, false);
    assert.equal(talkingPosture.stance, 'bipedal');
    assert.equal(talkingPosture.torsoPitchRad, 0);
    const roaringWhileMoving = computeLionKingPosture(true, true);
    assert.equal(roaringWhileMoving.stance, 'bipedal');
    const runningPosture = computeLionKingPosture(false, true);
    assert.equal(runningPosture.stance, 'quadruped');
    assert.ok(runningPosture.torsoPitchRad >= 0.7);

    // Lion King tuning, speed, dialogue, bounty, soul & profile
    assert.ok(UNIT_STATS.lion_king.speed >= 5.5, 'Lion King must be a very fast boss');
    assert.ok(LION_KING_TUNING.roarBetrayDurationSec >= 5 && LION_KING_TUNING.summonPrideCount >= 2);
    assert.ok(LION_KING_TUNING.pounceRetreatDist >= 6);
    assert.ok(computeBossKillGoldReward('lion_king') >= 50);
    assert.ok(getBossDialogue('lion_king', 'King Mufar', 'Malakor').quote.toLowerCase().includes('four'));
    assert.equal(resolveBossSoulSpec('lion_king', 'plains').explosionKind, 'warlord');
    assert.equal(resolveEnemyCombatProfile('lion_king').roleTag, 'Savanna Sovereign');
    assert.equal(getSpiritSpecForTheme('plains').name, 'Dust Gale Wraith');
    assert.equal(getSpiritSpecForTheme('plains').biomeLabel, 'Savanna Bone Mound');

    // Region maps generate Plains Savanna towns with Lion King bosses & guaranteed Savanna reward
    const mapNormal = generateKingdomMap('fire', 'King Ignar', 1, 5);
    const plainsNode = mapNormal.find((n) => n.townTheme === 'plains');
    assert.ok(plainsNode, 'Standard region map must include a Dust Bowl Plains node');
    const state = createInitialCampaignState('standard');
    const rewards = buildNodeRewards(plainsNode!, state);
    assert.ok(rewards.some((r) => r.id === 'plains_lion_sovereign_boon'));

    // Main Menu save slots render as arched carved gravestones
    const overlaysSrc = fs.readFileSync('src/ui/overlays.ts', 'utf8');
    const styleSrc = fs.readFileSync('src/style.css', 'utf8');
    assert.ok(overlaysSrc.includes('save-slot-gravestone'), 'Save slot buttons must use gravestone class');
    assert.ok(overlaysSrc.includes('gravestone-slot-crest'), 'Save slot gravestones must render crest engraving');
    assert.ok(styleSrc.includes('.save-slot-card.save-slot-gravestone'), 'CSS must style arched gravestone save slots');
  });

  it('Seam 27: 30 thematic biome enemy variants (3/biome), rare Giant Earth Elemental & optional Arcane Abyssal Portal Arch-Demon', () => {
    const allThemes = Object.keys(BIOME_ENEMY_VARIANTS) as Array<keyof typeof BIOME_ENEMY_VARIANTS>;
    assert.equal(allThemes.length, 10, 'All 10 TownThemes must define thematic enemy variants');
    assert.equal(ALL_BIOME_VARIANT_SPECS.length, 30, 'Exactly 30 unique biome enemy variants (3 per biome)');

    const seenKinds = new Set<string>();
    for (const theme of allThemes) {
      const trio = BIOME_ENEMY_VARIANTS[theme];
      assert.equal(trio.length, 3, `Biome ${theme} must have exactly 3 thematic variants`);
      const extras = computeThemedWaveExtras({
        theme,
        tier: 2,
        waveIndex: 2,
        realmLevel: 2,
        difficulty: 'standard',
      });
      assert.equal(extras.biomeVariants.length, 3);
      for (const spec of trio) {
        assert.equal(seenKinds.has(spec.kind), false, `Duplicate variant kind ${spec.kind}`);
        seenKinds.add(spec.kind);
        assert.ok(UNIT_STATS[spec.kind].maxHp > 0, `${spec.kind} must have valid UNIT_STATS`);
        assert.equal(getBiomeVariantSpec(spec.kind)?.theme, theme);
        assert.ok(resolveEnemyCombatProfile(spec.kind).roleTag.length > 0);
        assert.ok(extras.biomeVariants.some((v) => v.kind === spec.kind && v.count >= 1));
      }
    }

    // Forest invariant: squirrels MUST still be the strict majority even with 3 new Forest variants!
    const forestExtras = computeThemedWaveExtras({
      theme: 'forest',
      tier: 2,
      waveIndex: 2,
      realmLevel: 2,
      difficulty: 'standard',
    });
    const forestVariantCount = forestExtras.biomeVariants.reduce((s, v) => s + v.count, 0);
    const otherForest =
      forestExtras.wolves +
      forestExtras.spiders +
      forestExtras.snakes +
      forestExtras.lumberjacks +
      forestExtras.bearKings +
      forestExtras.raccoonKings +
      forestExtras.orcs +
      forestExtras.trolls +
      forestVariantCount;
    assert.ok(forestExtras.squirrels > otherForest, 'Forest squirrels must remain strict majority (>50%)');

    // Rare Giant Earth Elemental: rarity gating, underground-to-surface rise curve, 4 elemental moves & stun/knockback
    assert.equal(
      shouldSpawnRareEarthElemental({
        tier: 0,
        waveIndex: 1,
        isEndless: false,
        alreadyActiveCount: 0,
        alreadySpawnedThisBattle: false,
        roll: 0.01,
      }),
      false,
      'Earth Elemental must not spawn on Wave 1'
    );
    assert.equal(
      shouldSpawnRareEarthElemental({
        tier: 2,
        waveIndex: 2,
        isEndless: false,
        alreadyActiveCount: 0,
        alreadySpawnedThisBattle: false,
        roll: 0.05,
      }),
      true
    );
    assert.equal(
      shouldSpawnRareEarthElemental({
        tier: 2,
        waveIndex: 2,
        isEndless: false,
        alreadyActiveCount: 0,
        alreadySpawnedThisBattle: false,
        roll: 0.5,
      }),
      false,
      'Earth Elemental must stay genuinely rare'
    );
    const riseStart = computeEarthElementalRise(0);
    const riseEnd = computeEarthElementalRise(1);
    assert.ok(riseStart.y <= -3.5 && riseStart.emerging === true);
    assert.equal(riseEnd.y, 0);
    assert.equal(riseEnd.emerging, false);
    assert.equal(EARTH_ELEMENTAL_MOVES.length, 4);
    assert.ok(EARTH_ELEMENTAL_TUNING.earthquakeKnockbackDist >= 4 && EARTH_ELEMENTAL_TUNING.earthquakeStunSec >= 1.2);
    assert.ok(UNIT_STATS.earth_elemental.maxHp >= 1500 && UNIT_STATS.earth_elemental.scale >= 2.5);
    assert.equal(resolveEnemyCombatProfile('earth_elemental').roleTag, 'Rare Colossus');

    // Optional Arcane Abyssal Portal & Arch-Demon Boss: rare temple-only portal, must defeat demon to proceed & powerful 1-of-3 rewards!
    assert.ok(ARCANE_DEMON_PORTAL_TUNING.portalSpawnChance > 0 && ARCANE_DEMON_PORTAL_TUNING.portalSpawnChance <= 0.35);
    assert.equal(shouldSpawnArcaneDemonPortal('temple', 0.1), true);
    assert.equal(shouldSpawnArcaneDemonPortal('temple', 0.6), false, 'Arcane Portal must be rare');
    assert.equal(shouldSpawnArcaneDemonPortal('fire', 0.01), false);
    assert.equal(shouldSpawnArcaneDemonPortal('forest', 0.01), false);
    assert.equal(canProceedPastAbyssalDemon(true), false, 'Player must defeat summoned Arch-Demon before proceeding');
    assert.equal(canProceedPastAbyssalDemon(false), true);
    assert.ok(
      Math.hypot(ARCANE_DEMON_PORTAL_TUNING.portalOffsetX, ARCANE_DEMON_PORTAL_TUNING.portalOffsetZ) >= 10,
      'Optional Arcane Portal must spawn clear of (0,0) so player never triggers it by accident'
    );
    assert.ok(
      ARCANE_DEMON_PORTAL_TUNING.openingImps >= 5 &&
      ARCANE_DEMON_PORTAL_TUNING.openingHellHounds >= 3 &&
      ARCANE_DEMON_PORTAL_TUNING.killGoldReward >= 250
    );
    assert.equal(ABYSSAL_DEMON_MOVES.length, 3);
    assert.ok(UNIT_STATS.abyssal_demon.maxHp >= 2800 && UNIT_STATS.hell_hound.speed >= 4.8);
    assert.equal(resolveBossSoulSpec('abyssal_demon', 'temple').explosionKind, 'fire');
    assert.equal(resolveEnemyCombatProfile('abyssal_demon').roleTag, 'Abyssal Portal Boss');
    assert.ok(getBossDialogue('abyssal_demon', 'Malgrath', 'Malakor').quote.toLowerCase().includes('arcane seal'));

    // Powerful 1-of-3 Abyssal Demon Reward Picker
    const abyssState = createInitialCampaignState('standard');
    const abyssRewards = buildAbyssalDemonRewards(abyssState);
    assert.equal(abyssRewards.length, 3);
    const capBefore = abyssState.skeletonCap;
    const golemsBefore = abyssState.golems.length;
    abyssRewards.find((r) => r.id === 'abyssal_riftlord_legion')!.apply(abyssState);
    assert.equal(abyssState.skeletonCap, capBefore + 10);
    assert.equal(abyssState.golems.length, golemsBefore + 1);
    const hpBefore = abyssState.maxHpBonus;
    abyssRewards.find((r) => r.id === 'abyssal_soul_forge')!.apply(abyssState);
    assert.equal(abyssState.maxHpBonus, hpBefore + 60);
    const spBefore = abyssState.spellPower;
    abyssRewards.find((r) => r.id === 'abyssal_hellfire_crown')!.apply(abyssState);
    assert.ok(abyssState.spellPower >= spBefore + 0.25);
  });
});
