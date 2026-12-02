import assert from 'node:assert/strict';
import fs from 'node:fs';
import { describe, it } from 'node:test';
import {
  buildDragonChoiceRewards,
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
  buildUniqueTownSceneSvg,
  getTownArtMetadata,
  resolveUniqueTownArtId,
} from '../src/campaign/townArt';
import {
  applyTalentsToCampaignState,
  createDefaultSaveStore,
  getActiveSlot,
  loadSaveStore,
  saveCampaignSnapshot,
  saveStore,
  unlockTalentPoint,
} from '../src/core/progression';
import { telemetry } from '../src/core/telemetry';
import {
  getShopBoothArchetype,
  getShopMarketCrowdPlan,
  resolveShopTownContext,
} from '../src/scene/shopSceneLayout';
import {
  getHeroicTownStep,
  getKingMelodyStep,
  HEROIC_TOWN_MELODIES,
  isKingMusicTheme,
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
  BOSS_CROWN_SPECS,
  BOSS_KILL_MIN_GOLD,
  capBossHitDamageToPlayer,
  CHAIN_LIGHTNING_MANA_SIPHON,
  computeBoneShieldMaxHp,
  computeBossKillGoldReward,
  computeBossProgressionScaling,
  computeChainLightningManaRefund,
  computeDragonBreathConeOrigin,
  computeFrostNovaRadius,
  computeGroundEmergeArrival,
  computeKingRoyalKnightSummon,
  computeSkirmishScaling,
  computeTownTeleportPhase,
  computeUnitScaling,
  getRoyalGoldAlert,
  hasTamedDragonNeckChains,
  ICE_STORM_ULT_TUNING,
  isBossDamageSource,
  isDragonBossKind,
  isTargetInDragonBreathCone,
  pickOverheadCloudStrikeTargets,
  ROYAL_GOLD_ACCRUAL,
  TAMED_DRAGON_CHAIN_SPEC,
  TOWN_TELEPORT_ARRIVE_SEC,
} from '../src/sim/hordeRules';
import { HAZARD_TUNING } from '../src/sim/hazards';
import { computeSkirmishWaveCounts } from '../src/sim/waves';
import {
  DRAGON_ENCOUNTER_RARITY,
  getSpecialEventCutscene,
  pickSpecialEventForNode,
  ROYAL_RETINUE_TUNING,
  shouldRealmHaveDragonLair,
  stepRoyalRetinueTrigger,
} from '../src/sim/specialEvents';
import {
  canRaiseCorpseWithSouls,
  computeHordeReplenishSpiritCost,
  computeHordeSoulUpkeepPerSec,
  computeMaxSouls,
  computeSoulOverflowShieldGain,
  computeSpiritRootsCostMultiplier,
  computeStartingSouls,
  evaluateMinionSoulFade,
  getEnemySoulDropValue,
  MINION_DEATH_ANIM_DURATION_SEC,
  shouldMissileBeSkull,
  SOUL_ECONOMY,
  stepEnemySoulDrop,
  stepSoulMeterUpkeep,
} from '../src/sim/soulEconomy';
import { SpatialHashGrid } from '../src/sim/spatialHash';
import {
  getSpellTierSpec,
  SPELL_ORDER,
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

    // Enemy soul drop scaling (standard < elite < boss)
    assert.equal(getEnemySoulDropValue('militia', false), 1);
    assert.equal(getEnemySoulDropValue('knight', false), 2);
    assert.equal(getEnemySoulDropValue('giant', false), 3);
    assert.equal(getEnemySoulDropValue('king_fire', true), 6);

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
  });
});
