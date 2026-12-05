import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildDragonChoiceRewards,
  buildKingSlayRewards,
  buildNodeRewards,
  buildShopItems,
  createInitialCampaignState,
  generateKingdomMap,
  generateRegionAtlas,
  getShopRerollCount,
  getShopStoreId,
  recordShopPurchase,
  rerollShop,
  SHOP_ITEMS_PER_VISIT,
  SHOP_REROLL_COST,
} from '../src/campaign/mapGen';
import {
  buildLocationTerrainSvg,
  buildParchmentCartographySvg,
  buildWarRoomBackgroundSvg,
  computeAtlasMapLayout,
  computeMapIllustrationBounds,
  computeRegionMapLayout,
  findOverlappingMapRects,
  getMapParchmentPalette,
} from '../src/campaign/mapLayout';
import {
  ALL_UNIQUE_TOWN_ART_IDS,
  buildUniqueTownSceneSvg,
  getTownArtMetadata,
  resolveUniqueTownArtId,
} from '../src/campaign/townArt';
import {
  CAMERA_ZOOM_CONFIG,
  clampCameraZoomFrustum,
  computePinchZoomFrustum,
  computeResponsiveFrustum,
  computeVirtualStickVector,
  computeWheelZoomFrustum,
  detectMobileDevice,
  isFullscreenActive,
  isMobileDeviceSignals,
  resolveDirectSpellTrigger,
  resolveSpellNumberKeyIndex,
  routeWheelInput,
  TOUCH_CONTROL_TUNING,
} from '../src/core/mobileControls';
import {
  applyTalentsToCampaignState,
  awardTalentPoints,
  createDefaultSaveStore,
  getActiveSlot,
  MAX_TOTAL_TALENT_POINTS,
  recordRunCompletion,
  resetSaveSlot,
  TALENT_ORDER,
  unlockTalentPoint,
} from '../src/core/progression';
import {
  buildTalentTreeGraveyardGatesSvg,
  buildTalentTreeLayout,
  buildTalentTreeShovelSvg,
  buildTalentTreeUndergroundArtSvg,
  ELEMENTAL_BRANCH_TALENTS,
  findNextTalentTreeNode,
  HORDE_ROOT_TALENTS,
  pickZoneAnchorNode,
  TALENT_TREE_CANVAS,
} from '../src/core/talentTreeLayout';
import {
  getAmbientNpcPlanForTheme,
  pickOuterStructureKind,
  WORLD_STRUCTURE_KINDS,
} from '../src/scene/ambientWorldSpec';
import {
  getShopBoothArchetype,
  getShopBoothSlotsForCount,
  getShopMarketCrowdPlan,
  resolveShopTownContext,
  SHOP_BOOTH_SLOTS,
  SHOP_DONKEY_CART_SLOT,
  SHOP_PLAZA_CENTER,
} from '../src/scene/shopSceneLayout';
import { computeDifficultyScorecard, computeWaveThreatMetrics } from '../src/sim/balanceMetrics';
import {
  BOSS_MUSIC_TRACKS,
  clampVolume,
  DEFAULT_AUDIO_SETTINGS,
  getHeroicTownStep,
  getKingMelodyStep,
  HEROIC_TOWN_MELODIES,
  HORDE_SFX_PROFILE,
  isKingMusicTheme,
  KING_MUSIC_SECTIONS,
  sound,
} from '../src/sim/audio';
import {
  buildDeathNarrative,
  DEATH_REPLAY_CONFIG,
  DeathReplayRecorder,
  describeAttackerLabel,
} from '../src/sim/deathReplay';
import {
  BOSS_MOVE_KITS,
  computeOmnikingRivalScaling,
  OMNIKING_ELEMENT_VISUALS,
  OMNIKING_STAGES,
  pickOmnikingRivalStage,
  resolveOmnikingStage,
} from '../src/sim/bossPhases';
import {
  canEndTownRound,
  canUnsealBossSoul,
  resolveBossSoulSpec,
  stepBossSoulPickup,
} from '../src/sim/bossSouls';
import {
  buildDecisionDialogueScript,
  computeTwoShotCameraFrame,
  DECISION_DIALOGUE_DURATION_SEC,
  getActiveDecisionBeat,
  resolveDecisionDialogueKind,
} from '../src/sim/decisionDialogue';
import {
  BOSS_DEATH_SCENE_CONFIG,
  evaluateBossDeathScene,
  evaluatePlayerDeathScene,
  PLAYER_DEATH_SCENE_CONFIG,
} from '../src/sim/deathScenes';
import { HAZARD_TUNING } from '../src/sim/hazards';
import {
  ALLY_DRAGON_FLY_DASH,
  applyDamageToBoneShield,
  BONE_SHIELD_BASE_HP,
  BONE_SHIELD_ULT_BONUS_HP,
  BONE_SHIELD_ULT_REGEN_PER_SEC,
  BOSS_ATTACK_TUNING,
  BOSS_CROWN_SPECS,
  computeBoneShieldMaxHp,
  computeClearBossSpawnPos,
  computeDragonArrivalPhase,
  computeFlyDashArc,
  computeGroundEmergeArrival,
  computeOffscreenSpawnRadius,
  computeTownTeleportPhase,
  computeUnitScaling,
  DRAGON_ARRIVAL_PHASES,
  DRAGON_ARRIVAL_TOTAL_SEC,
  getBossDialogue,
  getRoyalGoldAlert,
  isAllyDragonKind,
  isDragonBossKind,
  isValidCombatTarget,
  pickDragonIntroHordeVictimId,
  pickNextSkeletonKind,
  ROGUE_DRAGON_TUNING,
  stepBoneShieldTick,
  TOWN_TELEPORT_ARRIVE_SEC,
  TOWN_TELEPORT_DEPART_SEC,
  type SkeletonBreakdown,
} from '../src/sim/hordeRules';
import {
  buildRewardItemArtSvg,
  resolveRewardArtDescriptor,
} from '../src/ui/rewardArt';
import { SpatialHashGrid } from '../src/sim/spatialHash';
import {
  ARCANE_UPRISING_TUNING,
  computeSquirrelEventWaveCount,
  getSpecialEventCutscene,
  isUprisingEligibleLieutenant,
  pickRivalNecroSpell,
  pickSpecialEventForNode,
  RIVAL_NECRO_TUNING,
  selectUprisingTargets,
  SPECIAL_EVENT_META,
  SQUIRREL_KING_BOSS_NAMES,
} from '../src/sim/specialEvents';
import { computeCampaignWaveCounts, computeThemedWaveExtras } from '../src/sim/waves';
import {
  getSpellDisplayDamage,
  getSpellTierSpec,
  isFlyingKind,
  SPELL_ORDER,
  UNIT_STATS,
  type CampaignNode,
  type TownTheme,
} from '../src/types';

describe('SpatialHashGrid Invariants', () => {
  it('queryRadius matches brute-force Euclidean scan across 200 scattered units', () => {
    const grid = new SpatialHashGrid<{ id: number; x: number; z: number }>(2.5);
    const items: Array<{ id: number; x: number; z: number }> = [];
    // Deterministic LCG positions inside arena radius 32
    let seed = 42;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 0xffffffff;
    };
    for (let i = 0; i < 200; i++) {
      const item = { id: i + 1, x: (rand() - 0.5) * 60, z: (rand() - 0.5) * 60 };
      items.push(item);
      grid.insert(item);
    }

    const probes = [
      { x: 0, z: 0, r: 4.5 },
      { x: -12.3, z: 8.7, r: 7.2 },
      { x: 18.1, z: -15.4, r: 10.0 },
    ];
    for (const p of probes) {
      const hashIds = new Set(grid.queryRadius(p.x, p.z, p.r, []).map((u) => u.id));
      const bruteIds = new Set(
        items.filter((u) => Math.hypot(u.x - p.x, u.z - p.z) <= p.r).map((u) => u.id)
      );
      assert.deepEqual(hashIds, bruteIds);
    }

    grid.clear();
    assert.equal(grid.queryRadius(0, 0, 50, []).length, 0);
  });
});

describe('Campaign & Progression Invariants', () => {
  it('generateRegionAtlas(10) builds a connected 10-realm DAG culminating in omniking', () => {
    const atlas = generateRegionAtlas(10);
    const byLevel = new Map<number, typeof atlas>();
    for (const r of atlas) {
      const list = byLevel.get(r.level) ?? [];
      list.push(r);
      byLevel.set(r.level, list);
    }
    assert.equal(byLevel.size, 10);
    assert.equal(byLevel.get(1)?.length, 1);
    const finalNodes = byLevel.get(10)!;
    assert.equal(finalNodes.length, 1);
    assert.equal(finalNodes[0].element, 'omni');

    const byId = new Map(atlas.map((r) => [r.id, r]));
    // Reachability BFS from Realm 1 to Level 10 Omniking
    const visited = new Set<string>([byLevel.get(1)![0].id]);
    const queue = [byLevel.get(1)![0]];
    while (queue.length > 0) {
      const cur = queue.shift()!;
      if (cur.level < 10) assert.ok(cur.nextIds.length > 0, `Realm ${cur.id} must have outgoing edges`);
      for (const nid of cur.nextIds) {
        const nxt = byId.get(nid);
        assert.ok(nxt, `Missing target region ${nid}`);
        if (!visited.has(nid)) {
          visited.add(nid);
          queue.push(nxt);
        }
      }
    }
    assert.ok(visited.has(finalNodes[0].id), 'Omniking realm must be reachable from Realm 1');
  });

  it('generateKingdomMap enforces 5 tiers, neutral start on Realms 1-2, and magical start on Realm 3+', () => {
    for (const realmLvl of [1, 2, 3, 10]) {
      const nodes = generateKingdomMap(realmLvl === 10 ? 'omni' : 'fire', 'King Test', realmLvl);
      const tiers = new Set(nodes.map((n) => n.tier));
      assert.equal(tiers.size, 5, `Realm ${realmLvl} must have 5 tiers`);

      const tier0 = nodes.filter((n) => n.tier === 0);
      assert.equal(tier0.length, 1);
      if (realmLvl <= 2) {
        assert.equal(tier0[0].townTheme, 'neutral');
      } else {
        assert.notEqual(tier0[0].townTheme, 'neutral');
      }

      const subsequent = nodes.filter((n) => n.tier > 0);
      for (const n of subsequent) {
        assert.notEqual(n.townTheme, 'neutral', 'Tiers 1..4 must be magical');
      }

      const castles = nodes.filter((n) => n.tier === 4);
      assert.equal(castles.length, 1);
      assert.equal(castles[0].type, 'castle');
    }
  });

  it('buildNodeRewards guarantees a thematic reward per town theme', () => {
    const state = createInitialCampaignState('campaign', 'standard');
    const themes: TownTheme[] = ['neutral', 'forest', 'temple', 'fire', 'ice', 'lightning'];
    for (const theme of themes) {
      const node: CampaignNode = {
        id: `test_${theme}`,
        tier: 1,
        lane: 1,
        name: `Test ${theme}`,
        type: theme === 'temple' ? 'shrine' : 'graveyard',
        townTheme: theme,
        nextIds: [],
        cleared: false,
        bossName: 'Warden Test',
      };
      const rewards = buildNodeRewards(node, state);
      assert.equal(rewards.length, 3);
      if (theme === 'fire') assert.ok(rewards[0].id.includes('firestorm'));
      if (theme === 'ice') assert.ok(rewards[0].id.includes('frost_nova'));
      if (theme === 'lightning') assert.ok(rewards[0].id.includes('chain_lightning'));
      if (theme === 'forest') assert.ok(rewards[0].id.includes('magic_missile'));
      if (theme === 'temple') assert.equal(rewards[0].id, 'mana_wellspring');
      if (theme === 'neutral') assert.equal(rewards[0].id, 'grave_cap');
    }
  });

  it('buildDragonChoiceRewards always offers Tame Lieutenant vs. Consume for Rare Reward', () => {
    const state = createInitialCampaignState('campaign', 'standard');
    const lair: CampaignNode = {
      id: 't2_n0',
      tier: 2,
      lane: 0,
      name: 'Cinder Crater',
      type: 'dragon_lair',
      townTheme: 'fire',
      dragonElement: 'fire',
      nextIds: [],
      cleared: false,
      bossName: 'Ignis, the Cinder Wyrm',
    };

    const choices = buildDragonChoiceRewards(lair, state);
    assert.equal(choices.length, 2);
    assert.ok(choices[0].id.startsWith('tame_dragon_'));
    assert.ok(choices[0].title.includes('Tame'));
    assert.ok(choices[1].id.startsWith('consume_dragon_'));
    assert.ok(choices[1].title.includes('Consume'));

    // Taming adds a persistent Dragon larger & stronger than Golems
    choices[0].apply(state);
    assert.equal(state.dragons.length, 1);
    assert.ok(state.dragons[0].maxHp > UNIT_STATS.golem_clay.maxHp);

    // Consuming upgrades spell + grants +75g + +18% Spell Power + +35 Max HP
    const goldBefore = state.stolenGold;
    const spBefore = state.spellPower;
    const tierBefore = state.spellLevels.firestorm;
    choices[1].apply(state);
    assert.equal(state.stolenGold, goldBefore + 75);
    assert.ok(state.spellPower > spBefore + 0.17);
    assert.equal(state.spellLevels.firestorm, tierBefore + 1);
  });

  it('Dark Market shop stocks strictly 5 merchants per town, each selling 1 item per town & guarantees Sabotage at >=50% Royal Gold', () => {
    const state = createInitialCampaignState('campaign', 'standard');
    state.royalGold = 0;
    const itemsAtZero = buildShopItems(state);
    assert.equal(itemsAtZero.length, SHOP_ITEMS_PER_VISIT);
    assert.equal(itemsAtZero.length, 5);

    // Buying 1 item from a merchant marks that booth Sold Out at this town; advancing towns stocks 5 fresh merchants
    const firstItem = itemsAtZero[0];
    recordShopPurchase(state, firstItem.id);
    const afterBuy = buildShopItems(state);
    assert.equal(afterBuy.length, 5);
    assert.ok(afterBuy.find((i) => i.id === firstItem.id)?.disabledReason?.includes('Sold Out'));

    state.currentNodeId = state.nodes[0].id;
    const nextTownItems = buildShopItems(state);
    assert.equal(nextTownItems.length, 5);
    assert.ok(nextTownItems.every((i) => !i.disabledReason?.includes('Sold Out')));

    state.royalGold = 60;
    const bribeHigh = buildShopItems(state).find((i) => i.id === 'shop_sabotage')!;
    assert.ok(bribeHigh, 'Bribe Tax Collectors must appear among the 5 merchants when Royal Gold >= 50%');
    assert.equal(bribeHigh.disabledReason, undefined);
    bribeHigh.apply(state);
    recordShopPurchase(state, bribeHigh.id);
    assert.equal(state.royalGold, 42);
    // Even after Royal Gold drops below 50%, the Smuggler store remains Sold Out instead of swapping in a 6th store!
    const afterBribe = buildShopItems(state);
    assert.equal(afterBribe.length, 5);
    assert.ok(afterBribe.find((i) => i.id === 'shop_sabotage')?.disabledReason?.includes('Sold Out'));

    // Dynamic-ID stores (Grimoires switching spells & Foundry switching Golem->Fortify) still strictly sell 1 item per town!
    assert.equal(getShopStoreId('shop_spell_firestorm'), getShopStoreId('shop_spell_frost_nova'));
    assert.equal(getShopStoreId('shop_forge_golem'), getShopStoreId('shop_fortify_lieutenants'));
    const freshTown = state.nodes[1] ?? state.nodes[0];
    state.currentNodeId = `${freshTown.id}_store_cap_test`;
    state.royalGold = 10;
    const storeTestItems = buildShopItems(state);
    assert.equal(storeTestItems.length, 5);
    for (const it of storeTestItems) {
      it.apply(state);
      recordShopPurchase(state, it.id);
    }
    const afterBuyingAll5 = buildShopItems(state);
    assert.equal(afterBuyingAll5.length, 5);
    assert.ok(
      afterBuyingAll5.every((it) => it.disabledReason?.includes('Sold Out')),
      'Buying 1 item from each of the 5 merchants must mark ALL 5 Sold Out for this town (even when spell/golem IDs change!)'
    );
  });
});

describe('Horde Hierarchy, Lone-Bear Rule & Royal Gold Punishments', () => {
  it('pickNextSkeletonKind strictly preserves a wide pyramid (basic >> archer > healer > brute) from 1..40 skeletons', () => {
    const counts: SkeletonBreakdown = { basic: 0, archer: 0, healer: 0, brute: 0 };
    for (let n = 1; n <= 40; n++) {
      const next = pickNextSkeletonKind(counts);
      if (next === 'skeleton') counts.basic++;
      else if (next === 'skeleton_archer') counts.archer++;
      else if (next === 'skeleton_healer') counts.healer++;
      else counts.brute++;

      assert.ok(counts.basic >= counts.archer, `n=${n}: basic(${counts.basic}) < archer(${counts.archer})`);
      assert.ok(counts.archer >= counts.healer, `n=${n}: archer(${counts.archer}) < healer(${counts.healer})`);
      assert.ok(counts.healer >= counts.brute, `n=${n}: healer(${counts.healer}) < brute(${counts.brute})`);
    }
    assert.ok(counts.basic >= 24, `Wide pyramid requires >=60% basic skeletons at n=40 (got ${counts.basic})`);
    assert.ok(counts.basic > counts.archer * 2, 'Basic skeletons should form a wide base (>2x archers)');
    assert.ok(counts.brute >= 2, 'At 40 skeletons, Brutes should still appear at the pyramid tip');
  });

  it('unit stats obey left-to-right power hierarchy (skeleton < archer < healer < brute < apprentice < golem < dragon)', () => {
    assert.ok(UNIT_STATS.skeleton.maxHp < UNIT_STATS.skeleton_archer.maxHp);
    assert.ok(UNIT_STATS.skeleton_archer.maxHp < UNIT_STATS.skeleton_healer.maxHp);
    assert.ok(UNIT_STATS.skeleton_healer.maxHp < UNIT_STATS.skeleton_brute.maxHp);
    assert.ok(UNIT_STATS.skeleton_brute.maxHp < UNIT_STATS.apprentice_fire.maxHp);
    assert.ok(UNIT_STATS.apprentice_fire.maxHp < UNIT_STATS.golem_blood.maxHp);
    assert.ok(UNIT_STATS.golem_clay.maxHp < UNIT_STATS.ally_dragon_fire.maxHp);
    assert.ok(UNIT_STATS.golem_stone.scale < UNIT_STATS.ally_dragon_fire.scale);
  });

  it('Lone-Bear Rule: lone wild Bear targets both player & town NPCs; multiple Bears focus player', () => {
    const bear = { id: 1, kind: 'bear' as const, faction: 'wild' as const };
    const skel = { id: 2, dead: false, faction: 'player' as const };
    const militia = { id: 3, dead: false, faction: 'enemy' as const };

    assert.equal(isValidCombatTarget(bear, skel, 1), true);
    assert.equal(isValidCombatTarget(bear, militia, 1), true);
    assert.equal(isValidCombatTarget(bear, skel, 2), true);
    assert.equal(isValidCombatTarget(bear, militia, 2), false);

    // Both player & town NPCs fight back against wild Bears
    assert.equal(isValidCombatTarget({ id: 2, kind: 'skeleton', faction: 'player' }, { id: 1, dead: false, faction: 'wild' }, 1), true);
    assert.equal(isValidCombatTarget({ id: 3, kind: 'militia', faction: 'enemy' }, { id: 1, dead: false, faction: 'wild' }, 1), true);
  });

  it('Royal Gold Pool escalates punishments cleanly at 50% and 75%', () => {
    assert.equal(getRoyalGoldAlert(49), 'none');
    assert.equal(getRoyalGoldAlert(50), 'mobilized');
    assert.equal(getRoyalGoldAlert(75), 'bounty');

    const calm = computeUnitScaling({ faction: 'enemy', difficulty: 'standard', realmLevel: 1, nodeTier: 1, royalGold: 20, isCampaign: true });
    const mob = computeUnitScaling({ faction: 'enemy', difficulty: 'standard', realmLevel: 1, nodeTier: 1, royalGold: 55, isCampaign: true });
    const bounty = computeUnitScaling({ faction: 'enemy', difficulty: 'standard', realmLevel: 1, nodeTier: 1, royalGold: 80, isCampaign: true });
    assert.ok(mob.hpMult > calm.hpMult * 1.14);
    assert.ok(bounty.hpMult > calm.hpMult * 1.29);

    const wCalm = computeCampaignWaveCounts(1, 2, 1, 20);
    const wMob = computeCampaignWaveCounts(1, 2, 1, 55);
    const wBounty = computeCampaignWaveCounts(1, 2, 1, 80);
    assert.equal(wMob.crossbowmen, wCalm.crossbowmen + 2);
    assert.equal(wBounty.giants, wCalm.giants + 1);
    assert.equal(wBounty.mages, wCalm.mages + 1);
  });
});

describe('Spell Balance & Parity Invariants', () => {
  it('all 4 spells strictly escalate Tier I < Tier II < Tier III and keep Magic Missile in check', () => {
    for (const id of SPELL_ORDER) {
      const d1 = getSpellDisplayDamage(id, 1, 1);
      const d2 = getSpellDisplayDamage(id, 2, 1);
      const d3 = getSpellDisplayDamage(id, 3, 1);
      assert.ok(d1 < d2 && d2 < d3, `${id} damage must strictly increase across tiers`);
    }

    // Tier III Firestorm, Blizzard Nova, and Chain Lightning must match or beat Magic Missile's max volley DPS
    const mm3 = getSpellTierSpec('magic_missile', 3);
    const mmMaxSingleDps = (mm3.baseDamage * (mm3.bolts ?? 1)) / mm3.cooldown;
    const fire3 = getSpellTierSpec('firestorm', 3);
    const fireSingleDps = fire3.baseDamage / fire3.cooldown;
    const volt3 = getSpellTierSpec('chain_lightning', 3);
    const voltBossDps = (volt3.baseDamage * 1.55) / volt3.cooldown;

    assert.ok(fireSingleDps > mmMaxSingleDps, 'Firestorm III single-target burst DPS should exceed Magic Missile III');
    assert.ok(voltBossDps > mmMaxSingleDps, 'Chain Lightning III Overcharge DPS should exceed Magic Missile III');
  });
});

describe('Difficulty Modes (3/5/7 Tiers), Balance Function & Persistent Talent Progression', () => {
  it('Easy (3-tier), Normal (5-tier), and Hard (7-tier) generate valid maps and monotonic Threat Index', () => {
    const easyNodes = generateKingdomMap('fire', 'King Easy', 1, 3);
    const normNodes = generateKingdomMap('fire', 'King Norm', 1, 5);
    const hardNodes = generateKingdomMap('fire', 'King Hard', 1, 7);
    assert.equal(new Set(easyNodes.map((n) => n.tier)).size, 3);
    assert.equal(new Set(normNodes.map((n) => n.tier)).size, 5);
    assert.equal(new Set(hardNodes.map((n) => n.tier)).size, 7);

    const easyCard = computeDifficultyScorecard('easy');
    const normCard = computeDifficultyScorecard('standard');
    const hardCard = computeDifficultyScorecard('hard');

    assert.ok(easyCard.realm1Threat < normCard.realm1Threat && normCard.realm1Threat < hardCard.realm1Threat);
    assert.ok(easyCard.realm10Threat < normCard.realm10Threat && normCard.realm10Threat < hardCard.realm10Threat);
    assert.ok(easyCard.estimatedRunMinutes >= 12 && easyCard.estimatedRunMinutes <= 28);
    assert.ok(normCard.estimatedRunMinutes >= 25 && normCard.estimatedRunMinutes <= 46);
    assert.ok(hardCard.estimatedRunMinutes >= 42 && hardCard.estimatedRunMinutes <= 72);

    const t1 = computeWaveThreatMetrics({ difficulty: 'standard', realmLevel: 1, nodeTier: 1, waveIndex: 2, royalGold: 20 });
    const t10 = computeWaveThreatMetrics({ difficulty: 'standard', realmLevel: 10, nodeTier: 1, waveIndex: 2, royalGold: 20 });
    assert.ok(t10.threatIndex > t1.threatIndex * 2.5, 'Realm 10 threat must dramatically exceed Realm 1');
  });

  it('3-slot SaveStore grants 1 free starting talent point, caps at 32 total (10x3 + 2-tier Spirit Taproot), unlocks ultimates, and resets cleanly', () => {
    const store = createDefaultSaveStore();
    const slot = getActiveSlot(store);
    assert.equal(store.slots.length, 3);
    assert.equal(slot.talentPoints, 1);
    assert.equal(TALENT_ORDER.length, 11);
    assert.equal(MAX_TOTAL_TALENT_POINTS, 32);

    // Unlock Rank 1..3 of Conjuration -> starts campaign with a Vanguard Clay Golem!
    assert.equal(unlockTalentPoint(slot, 'talent_conjure'), true);
    assert.equal(slot.talentPoints, 0);
    awardTalentPoints(slot, 5);
    assert.equal(unlockTalentPoint(slot, 'talent_conjure'), true);
    assert.equal(unlockTalentPoint(slot, 'talent_conjure'), true);
    assert.equal(unlockTalentPoint(slot, 'talent_conjure'), false, 'Standard branch rank capped at 3');

    // Spirit Taproot root system has exactly 2 tiers (Rank I: -50%, Rank II: -75%)
    assert.equal(unlockTalentPoint(slot, 'talent_spirit_roots'), true);
    assert.equal(unlockTalentPoint(slot, 'talent_spirit_roots'), true);
    assert.equal(unlockTalentPoint(slot, 'talent_spirit_roots'), false, 'Spirit Taproot rank must be capped at 2 tiers');
    assert.equal(slot.talents.talent_spirit_roots, 2);

    const run = createInitialCampaignState('campaign', 'standard', slot.talents, 0);
    assert.equal(run.golems.length, 1, 'Conjuration Rank 3 Ultimate should grant a starting Clay Golem');
    assert.equal(run.maxLieutenantsBonus, 3);

    // Record Omniking victory -> awards high score (Talent Points are strictly awarded on King Soul pickup, not duplicated here)
    run.realmLevel = 10;
    run.kingsSlain = 10;
    const { score, bonusTalentPoints } = recordRunCompletion(store, run, 'victory');
    assert.ok(score > 5000);
    assert.equal(bonusTalentPoints, 0);
    assert.equal(slot.highScores.length, 1);

    // Apply talents idempotency check + Reset slot check
    applyTalentsToCampaignState(run, slot.talents);
    const wiped = resetSaveSlot(store, 0);
    assert.equal(wiped.talentPoints, 1);
    assert.equal(wiped.highScores.length, 0);
    assert.equal(wiped.talents.talent_conjure, 0);
    assert.equal(wiped.talents.talent_spirit_roots, 0);
  });

  it('Full scrollable Talent Tree shapes 5 Roots=Horde, Trunk=Ultimates, Branches=Elemental/Curse with 32 non-overlapping nodes', () => {
    const { nodes, edges } = buildTalentTreeLayout();
    assert.equal(nodes.length, 32, 'Full tree must draw 10x3 standard nodes + 2-tier Spirit Taproot = 32 nodes');
    assert.equal(edges.length, 32, 'Every node must have a connecting limb/root/vein edge');

    const rootNodes = nodes.filter((n) => n.zone === 'roots');
    const trunkNodes = nodes.filter((n) => n.zone === 'trunk');
    const branchNodes = nodes.filter((n) => n.zone === 'branches');

    assert.equal(trunkNodes.length, 10, 'Trunk must hold all 10 Rank III Ultimate talents');
    assert.ok(trunkNodes.every((n) => n.isUltimate && n.rank === 3));
    assert.equal(HORDE_ROOT_TALENTS.length, 5, 'Underground Roots must include 5 root systems including Spirit Taproot');
    assert.equal(rootNodes.length, HORDE_ROOT_TALENTS.length * 2);
    assert.ok(rootNodes.every((n) => HORDE_ROOT_TALENTS.includes(n.talentId) && n.y > TALENT_TREE_CANVAS.soilY));
    assert.equal(
      nodes.filter((n) => n.talentId === 'talent_spirit_roots').length,
      2,
      'Spirit Taproot must have exactly 2 root tiers and no Rank III trunk node'
    );
    assert.equal(branchNodes.length, ELEMENTAL_BRANCH_TALENTS.length * 2);
    assert.ok(branchNodes.every((n) => ELEMENTAL_BRANCH_TALENTS.includes(n.talentId) && n.y < 520));

    // Verify trunk sits vertically between branches and roots
    const maxBranchY = Math.max(...branchNodes.map((n) => n.y));
    const minTrunkY = Math.min(...trunkNodes.map((n) => n.y));
    const maxTrunkY = Math.max(...trunkNodes.map((n) => n.y));
    const minRootY = Math.min(...rootNodes.map((n) => n.y));
    assert.ok(maxBranchY < minTrunkY, 'Branches must sit above the Trunk');
    assert.ok(maxTrunkY < minRootY, 'Trunk must sit above the underground Roots');

    // Verify no two nodes overlap on the tree canvas
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = Math.abs(a.x - b.x);
        const dy = Math.abs(a.y - b.y);
        assert.ok(
          dx >= 120 || dy >= 75,
          `Tree nodes ${a.key} (${a.x},${a.y}) and ${b.key} (${b.x},${b.y}) overlap`
        );
      }
    }

    // Verify 2D spatial gamepad navigation moves cleanly in all 4 directions & zone anchors
    const fireR1 = nodes.find((n) => n.key === 'talent_fire_r1')!;
    const upFromFire = findNextTalentTreeNode(nodes, fireR1.key, 0, -1);
    assert.equal(upFromFire?.key, 'talent_fire_r2', 'Pressing Up from Fire R1 must climb to Fire R2');

    const rightFromFire = findNextTalentTreeNode(nodes, fireR1.key, 1, 0);
    assert.equal(rightFromFire?.key, 'talent_ice_r1', 'Pressing Right from Fire R1 must move to Ice R1');

    const downFromFire = findNextTalentTreeNode(nodes, fireR1.key, 0, 1);
    assert.equal(downFromFire?.zone, 'trunk', 'Pressing Down from Fire R1 must enter the Ultimate Trunk');

    const trunkAnchor = pickZoneAnchorNode(nodes, 'trunk');
    assert.equal(trunkAnchor.zone, 'trunk');
    const rootAnchor = pickZoneAnchorNode(nodes, 'roots');
    assert.equal(rootAnchor.zone, 'roots');
    const downFromTrunkBottom = findNextTalentTreeNode(nodes, 'talent_conjure_r3', 0, 1);
    assert.equal(downFromTrunkBottom?.zone, 'roots', 'Pressing Down from bottom Trunk Ult must enter Horde Roots');
  });
});

describe('Mountain Town & Special Events Invariants', () => {
  it('Mountain towns appear in generated maps and grant base-town style Ossuary/Fortification rewards', () => {
    const normNodes = generateKingdomMap('fire', 'King Mountain', 1, 5);
    const hardNodes = generateKingdomMap('ice', 'King Frost', 2, 7);
    assert.ok(
      normNodes.some((n) => n.townTheme === 'mountain'),
      'Normal 5-tier map should include a Mountain town'
    );
    assert.ok(
      hardNodes.some((n) => n.townTheme === 'mountain'),
      'Hard 7-tier map should include Mountain towns'
    );

    const state = createInitialCampaignState('campaign', 'standard');
    const mountainNode: CampaignNode = {
      id: 'test_mountain',
      tier: 1,
      lane: 1,
      name: 'Ironpeak Hold',
      type: 'foundry',
      townTheme: 'mountain',
      nextIds: [],
      cleared: false,
      bossName: 'Captain Ironhelm',
    };
    const rewards = buildNodeRewards(mountainNode, state);
    assert.equal(rewards.length, 3);
    const capBefore = state.skeletonCap;
    rewards[0].apply(state);
    assert.ok(state.skeletonCap > capBefore, 'Mountain town primary reward should expand skeleton horde');
  });

  it('Region maps guarantee labeled Special Events with matching themes, rewards & Dragon Egg option', () => {
    assert.equal(Object.keys(SPECIAL_EVENT_META).length, 6);
    for (const tiers of [3, 5, 7] as const) {
      const nodes = generateKingdomMap('fire', 'King Test', 1, tiers);
      const eventNodes = nodes.filter((n) => Boolean(n.specialEvent));
      assert.ok(eventNodes.length >= 1, `${tiers}-tier region must offer at least one labeled Special Event`);
      for (const n of eventNodes) {
        assert.notEqual(n.type, 'castle');
        assert.notEqual(n.type, 'dragon_lair');
        const meta = SPECIAL_EVENT_META[n.specialEvent!];
        assert.ok(meta.eligibleThemes.includes(n.townTheme), `${n.specialEvent} must match theme ${n.townTheme}`);
      }
    }

    // Dragon Egg Intrusion event rewards include hatching an Undead Dragon Egg
    const state = createInitialCampaignState('campaign', 'standard');
    const dragonEvNode: CampaignNode = {
      id: 'ev_dragon',
      tier: 1,
      lane: 1,
      name: 'Cragwatch Village',
      type: 'foundry',
      townTheme: 'mountain',
      specialEvent: 'dragon_intrusion',
      specialEventDragonElement: 'ice',
      nextIds: [],
      cleared: false,
      bossName: 'Forgemaster Garrick',
    };
    const evRewards = buildNodeRewards(dragonEvNode, state);
    assert.equal(evRewards.length, 3);
    assert.ok(evRewards[0].id.startsWith('dragon_egg_'), 'Dragon Intrusion event must offer a Dragon Egg reward');
    evRewards[0].apply(state);
    assert.equal(state.dragons.length, 1);
    assert.equal(state.dragons[0].element, 'ice');

    // Pure selector sanity for special events
    const neverCastle = pickSpecialEventForNode({
      tier: 4,
      lastTierIdx: 4,
      lane: 1,
      nodeType: 'castle',
      townTheme: 'fire',
      realmLevel: 2,
      seed: 1,
    });
    assert.equal(neverCastle.event, undefined);
  });

  it('3-way Rogue Dragon & Arcane Uprising betrayal obey strict combat target rules', () => {
    const rogue = { id: 10, kind: 'dragon_fire' as const, faction: 'wild' as const, isRogueDragon: true };
    const skel = { id: 2, kind: 'skeleton' as const, faction: 'player' as const, dead: false, betrayedTimer: 0 };
    const necro = { id: 1, kind: 'necromancer' as const, faction: 'player' as const, dead: false, betrayedTimer: 0 };
    const militia = { id: 3, kind: 'militia' as const, faction: 'enemy' as const, dead: false, betrayedTimer: 0 };

    // Rogue Dragon attacks BOTH player & townsfolk, and BOTH fight back against it!
    assert.equal(isValidCombatTarget(rogue, skel, 0), true);
    assert.equal(isValidCombatTarget(rogue, militia, 0), true);
    assert.equal(isValidCombatTarget(skel, { ...rogue, dead: false }, 0), true);
    assert.equal(isValidCombatTarget(militia, { ...rogue, dead: false }, 0), true);

    // Arcane Uprising lasts significantly longer (>= 10s) and turns skeletons AND non-dragon lieutenants, NEVER dragons or player
    assert.ok(ARCANE_UPRISING_TUNING.durationSec >= 10, 'Uprising curse must last at least 10s');
    const turned = selectUprisingTargets([
      necro,
      skel,
      { id: 4, kind: 'skeleton_archer', faction: 'player', dead: false },
      { id: 5, kind: 'skeleton_brute', faction: 'player', dead: false },
      { id: 6, kind: 'golem_clay', faction: 'player', dead: false },
      { id: 7, kind: 'apprentice_fire', faction: 'player', dead: false },
      { id: 8, kind: 'ally_dragon_fire', faction: 'player', dead: false },
      { id: 9, kind: 'ally_dragon_ice', faction: 'player', dead: false },
      { id: 10, kind: 'ally_dragon_lightning', faction: 'player', dead: false },
      militia,
    ]);
    // 3 skeletons -> ceil(3 * 0.45) = 2 skeletons; 2 non-dragon lieutenants -> ceil(2 * 0.5) = 1 lieutenant
    assert.equal(turned.length, 3);
    assert.ok(!turned.includes(necro.id), 'Necromancer must never be turned');
    assert.ok(turned.includes(6), 'Non-dragon lieutenant (Bone Golem / Cultist) must be susceptible to Uprising');
    assert.ok(
      !turned.includes(8) && !turned.includes(9) && !turned.includes(10),
      'Friendly Undead Dragons must be immune to Arcane Uprising'
    );

    // If ONLY friendly dragons & Necromancer exist, Uprising turns zero targets
    const dragonOnlyTurned = selectUprisingTargets([
      necro,
      { id: 21, kind: 'ally_dragon_fire', faction: 'player', dead: false },
      { id: 22, kind: 'ally_dragon_ice', faction: 'player', dead: false },
      { id: 23, kind: 'ally_dragon_lightning', faction: 'player', dead: false },
    ]);
    assert.deepEqual(dragonOnlyTurned, []);

    // All 6 non-dragon lieutenant kinds are eligible, while all 3 dragon kinds are excluded
    for (const lt of [
      'golem_clay',
      'golem_stone',
      'golem_blood',
      'apprentice_fire',
      'apprentice_ice',
      'apprentice_lightning',
    ]) {
      assert.equal(isUprisingEligibleLieutenant(lt), true, `${lt} should be susceptible to Uprising`);
    }
    for (const dr of ['ally_dragon_fire', 'ally_dragon_ice', 'ally_dragon_lightning', 'necromancer']) {
      assert.equal(isUprisingEligibleLieutenant(dr), false, `${dr} must NOT be susceptible to Uprising`);
    }

    // A betrayed skeleton or lieutenant targets loyal player units (like the Necromancer), NOT townsfolk
    const betrayedSkel = { ...skel, betrayedTimer: ARCANE_UPRISING_TUNING.durationSec };
    const betrayedGolem = {
      id: 6,
      kind: 'golem_stone' as const,
      faction: 'player' as const,
      dead: false,
      betrayedTimer: ARCANE_UPRISING_TUNING.durationSec,
    };
    assert.equal(isValidCombatTarget(betrayedSkel, necro, 0), true);
    assert.equal(isValidCombatTarget(betrayedSkel, militia, 0), false);
    assert.equal(isValidCombatTarget(betrayedGolem, necro, 0), true);
    assert.equal(isValidCombatTarget(betrayedGolem, militia, 0), false);
    assert.equal(isValidCombatTarget(betrayedGolem, betrayedSkel, 0), false);
  });

  it('Every Special Event defines a dramatic cutscene with longer readable dialogue duration', () => {
    for (const el of ['fire', 'ice', 'lightning'] as const) {
      const c = getSpecialEventCutscene('dragon_intrusion', { dragonElement: el });
      assert.ok(c.speaker.length > 0 && c.quote.length > 10);
      assert.ok(c.durationSec >= 5.0 && c.durationSec <= 7.0);
      assert.ok(c.zoomFrustum >= 12 && c.zoomFrustum <= 18);
    }
    const uprising = getSpecialEventCutscene('arcane_uprising', {
      bossName: 'Archmage Malvezar',
      turnedCount: 4,
      turnedLieutenants: 2,
    });
    assert.ok(uprising.quote.includes('4 skeletons'));
    assert.ok(uprising.quote.includes('2 lieutenants'));
    assert.equal(uprising.speaker, 'Archmage Malvezar');
    assert.ok(uprising.durationSec >= 5.0);

    const squirrels = getSpecialEventCutscene('forest_squirrels');
    assert.ok(squirrels.role.includes('Squirrel'));
    assert.ok(squirrels.quote.length > 10);
    assert.ok(squirrels.durationSec >= 5.0);

    const rival = getSpecialEventCutscene('rival_necromancer', {
      bossName: 'Vexor the Bone Usurper',
    });
    assert.equal(rival.speaker, 'Vexor the Bone Usurper');
    assert.ok(rival.role.includes('Rival Necromancer'));
    assert.ok(rival.durationSec >= 5.0 && rival.durationSec <= 7.0);
  });

  it('Off-screen spawns, themed creatures, flying enemies, stronger/rarer hazards & Rival Necromancer Tier <=2 spells hold invariants', () => {
    // 1. Off-screen spawns lie strictly outside arena radius (32), with flyers even further out
    const groundR = computeOffscreenSpawnRadius(32, 0, false);
    const flyerR = computeOffscreenSpawnRadius(32, 0, true);
    assert.ok(groundR > 32, 'Ground enemies must spawn outside the arena circle');
    assert.ok(flyerR > groundR, 'Flying enemies must spawn even further off-screen');

    // 2. Flying kinds & themed wave extras
    assert.equal(isFlyingKind('bat'), true);
    assert.equal(isFlyingKind('flying_demon'), true);
    assert.equal(isFlyingKind('wolf'), false);
    assert.ok(UNIT_STATS.skeleton_mage.attackRange >= 10);
    assert.ok(UNIT_STATS.rival_necromancer.maxHp >= 900);

    const templeExtras = computeThemedWaveExtras({ theme: 'temple', tier: 1, waveIndex: 1, realmLevel: 1, difficulty: 'standard' });
    assert.ok(templeExtras.bats >= 2, 'Arcane temples should spawn flying bats');
    assert.equal(templeExtras.flyingDemons, 0);

    const mountainExtras = computeThemedWaveExtras({ theme: 'mountain', tier: 1, waveIndex: 1, realmLevel: 1, difficulty: 'standard' });
    assert.ok(mountainExtras.flyingDemons >= 1, 'Mountain towns should spawn flying demons');
    assert.equal(mountainExtras.bats, 0);

    const forestExtras = computeThemedWaveExtras({ theme: 'forest', tier: 1, waveIndex: 1, realmLevel: 1, difficulty: 'standard' });
    assert.equal(forestExtras.imps, 0, 'Forest towns must only have animal enemies (no imps)');
    assert.ok(
      forestExtras.squirrels > forestExtras.wolves + forestExtras.spiders + forestExtras.snakes + forestExtras.bearKings + forestExtras.raccoonKings,
      'Majority of Forest enemy force must be squirrels'
    );
    assert.ok(forestExtras.spiders >= 2 && forestExtras.snakes >= 3 && forestExtras.wolves >= 2, 'Forest towns should spawn spiders, basic snakes & wolves');

    const townExtras = computeThemedWaveExtras({ theme: 'neutral', tier: 0, waveIndex: 1, realmLevel: 1, difficulty: 'standard' });
    assert.ok(townExtras.chickens >= 3, 'Neutral towns should spawn village chickens');

    const lateExtras = computeThemedWaveExtras({ theme: 'mountain', tier: 2, waveIndex: 2, realmLevel: 2, difficulty: 'standard' });
    assert.equal(lateExtras.rivalAcolytes, 1, 'Late waves should spawn elite Rival Necromancer acolyte enemies');

    // 3. Rival Necromancer strictly casts Tier 2 or below spells across all cycles
    const seenSpells = new Set<string>();
    for (let i = 0; i < 16; i++) {
      const bossPick = pickRivalNecroSpell(i, 2);
      const acolytePick = pickRivalNecroSpell(i, 1);
      assert.ok(bossPick.tier <= 2 && bossPick.tier >= 1, `Rival boss spell tier must be <= 2 (got ${bossPick.tier})`);
      assert.equal(acolytePick.tier, 1, 'Rival acolyte must only cast Tier 1 spells');
      seenSpells.add(bossPick.spellId);
    }
    assert.equal(seenSpells.size, 4, 'Rival Necromancer should cast all 4 core spells at Tier <= 2');

    // Rival Necromancer special event reward grants Grimoire + Horde + Gold
    const state = createInitialCampaignState('campaign', 'standard');
    const rivalNode: CampaignNode = {
      id: 'ev_rival',
      tier: 2,
      lane: 1,
      name: 'Hexspire Temple',
      type: 'shrine',
      townTheme: 'temple',
      specialEvent: 'rival_necromancer',
      nextIds: [],
      cleared: false,
      bossName: 'Vexor the Bone Usurper',
    };
    const rivalRewards = buildNodeRewards(rivalNode, state);
    assert.equal(rivalRewards.length, 3);
    assert.ok(rivalRewards[0].id.startsWith('rival_grimoire_'));
    const goldBefore = state.stolenGold;
    const capBefore = state.skeletonCap;
    rivalRewards[0].apply(state);
    assert.equal(state.stolenGold, goldBefore + 60);
    assert.equal(state.skeletonCap, capBefore + 6);

    // 4. Environmental hazards are stronger, larger, and rarer
    assert.ok(HAZARD_TUNING.initialDelaySec >= 12);
    assert.ok(HAZARD_TUNING.fire.cooldownMin >= 14 && HAZARD_TUNING.fire.radius >= 4.0 && HAZARD_TUNING.fire.baseDamage >= 35);
    assert.ok(HAZARD_TUNING.lightning.cooldownMin >= 16 && HAZARD_TUNING.lightning.radius >= 4.0 && HAZARD_TUNING.lightning.baseDamage >= 35);
    assert.ok(HAZARD_TUNING.ice.cooldownMin >= 20 && HAZARD_TUNING.ice.halfWidth >= 4.5 && HAZARD_TUNING.ice.baseDamage >= 16);
    assert.ok(HAZARD_TUNING.temple.cooldownMin >= 18 && HAZARD_TUNING.temple.hitRadius >= 3.5 && HAZARD_TUNING.temple.baseDamage >= 24);

    // 5. Harder Canopy Squirrel Ambush & Squirrel King Boss invariants
    assert.ok(UNIT_STATS.squirrel_king.maxHp >= 900 && UNIT_STATS.squirrel_king.scale >= 1.8);
    assert.ok(SQUIRREL_KING_BOSS_NAMES.length >= 4);
    const sqEasy = computeSquirrelEventWaveCount(1, 'easy', false);
    const sqNorm = computeSquirrelEventWaveCount(1, 'standard', false);
    const sqHard = computeSquirrelEventWaveCount(1, 'hard', false);
    assert.ok(sqEasy >= 8 && sqNorm >= 9 && sqHard > sqNorm, 'Squirrel ambush waves must be larger and scale with difficulty');
    assert.ok(computeSquirrelEventWaveCount(1, 'standard', true) >= 5, 'Squirrel King must summon >=5 squirrels per cast');
    const sqDlg = getBossDialogue('squirrel_king', SQUIRREL_KING_BOSS_NAMES[0]);
    assert.ok(sqDlg.role.includes('Squirrel King') && sqDlg.quote.includes(SQUIRREL_KING_BOSS_NAMES[0]));

    // 6. Town-to-Town Horde Teleportation phase timeline invariants
    const departStart = computeTownTeleportPhase(0.2, true);
    assert.equal(departStart.phase, 'depart');
    assert.ok(departStart.progress > 0 && departStart.progress < 1);
    assert.equal(departStart.totalDuration, TOWN_TELEPORT_DEPART_SEC + TOWN_TELEPORT_ARRIVE_SEC);

    const arriveMid = computeTownTeleportPhase(TOWN_TELEPORT_DEPART_SEC + 0.5, true);
    assert.equal(arriveMid.phase, 'arrive');
    assert.ok(arriveMid.progress > 0 && arriveMid.progress < 1);

    const arriveOnly = computeTownTeleportPhase(0.4, false);
    assert.equal(arriveOnly.phase, 'arrive');
    assert.equal(arriveOnly.totalDuration, TOWN_TELEPORT_ARRIVE_SEC);

    const finished = computeTownTeleportPhase(departStart.totalDuration + 0.1, true);
    assert.equal(finished.phase, 'done');
    assert.equal(finished.progress, 1);

    // 7. Boss Music Vault catalog covers all 11 distinct procedural boss themes (including Squirrel King & Cave)
    assert.equal(BOSS_MUSIC_TRACKS.length, 12);
    const trackIds = new Set(BOSS_MUSIC_TRACKS.map((t) => t.id));
    for (const expected of ['squirrel_king', 'cave', 'fire', 'ice', 'lightning', 'omni', 'temple', 'forest', 'mountain', 'neutral', 'default'] as const) {
      assert.ok(trackIds.has(expected), `Boss Music Vault must include theme "${expected}"`);
    }
    assert.ok(BOSS_MUSIC_TRACKS.every((t) => t.defaultMood === 'boss' && t.title.length > 0 && t.instruments.length > 0));

    // 8. Horde & Mage spell SFX are dulled (low-pass filtered), attenuated & throttled below player SFX
    assert.ok(HORDE_SFX_PROFILE.mageGainScale < HORDE_SFX_PROFILE.hordeGainScale);
    assert.ok(HORDE_SFX_PROFILE.hordeGainScale <= 0.35);
    assert.ok(HORDE_SFX_PROFILE.mageLowpassHz <= 650 && HORDE_SFX_PROFILE.lowpassHz <= 800);
    assert.ok(HORDE_SFX_PROFILE.mageThrottleMs >= 150);

    // 9. Audio Settings volume sliders clamp cleanly, update live state, and reset to defaults
    assert.equal(clampVolume(-0.4), 0);
    assert.equal(clampVolume(1.5), 1);
    assert.equal(clampVolume(0.426), 0.43);

    sound.setMusicVolume(0.4);
    sound.setSfxVolume(0.6);
    sound.setHordeSfxVolume(0.25);
    const snap = sound.getAudioSettings();
    assert.equal(snap.musicVolume, 0.4);
    assert.equal(snap.sfxVolume, 0.6);
    assert.equal(snap.hordeSfxVolume, 0.25);

    const reset = sound.resetAudioSettings();
    assert.equal(reset.musicVolume, DEFAULT_AUDIO_SETTINGS.musicVolume);
    assert.equal(reset.sfxVolume, DEFAULT_AUDIO_SETTINGS.sfxVolume);
    assert.equal(reset.hordeSfxVolume, DEFAULT_AUDIO_SETTINGS.hordeSfxVolume);

    // 10. Dragon Fly-In, Landing & NPC Roasting Cutscene phase timeline invariants
    assert.equal(isDragonBossKind('dragon_fire'), true);
    assert.equal(isDragonBossKind('dragon_ice'), true);
    assert.equal(isDragonBossKind('dragon_lightning'), true);
    assert.equal(isDragonBossKind('champion'), false);

    const flyStart = computeDragonArrivalPhase(0.05);
    assert.equal(flyStart.phase, 'fly_in');
    assert.ok(flyStart.dragonY > 10, 'Dragon must start flying high above the arena');
    assert.equal(flyStart.roasting, false);
    assert.equal(flyStart.totalDuration, DRAGON_ARRIVAL_TOTAL_SEC);

    const flyLate = computeDragonArrivalPhase(DRAGON_ARRIVAL_PHASES.flyInSec * 0.85);
    assert.equal(flyLate.phase, 'fly_in');
    assert.ok(flyLate.dragonY < flyStart.dragonY && flyLate.dragonY > 0, 'Dragon must descend toward landing');

    const landPhase = computeDragonArrivalPhase(DRAGON_ARRIVAL_PHASES.flyInSec + 0.3);
    assert.equal(landPhase.phase, 'land');
    assert.equal(landPhase.dragonY, 0);
    assert.equal(landPhase.roasting, false);

    const roastPhase = computeDragonArrivalPhase(
      DRAGON_ARRIVAL_PHASES.flyInSec + DRAGON_ARRIVAL_PHASES.landSec + 0.5
    );
    assert.equal(roastPhase.phase, 'roast');
    assert.equal(roastPhase.dragonY, 0);
    assert.equal(roastPhase.roasting, true);

    const roarPhase = computeDragonArrivalPhase(
      DRAGON_ARRIVAL_PHASES.flyInSec +
        DRAGON_ARRIVAL_PHASES.landSec +
        DRAGON_ARRIVAL_PHASES.roastSec +
        0.4
    );
    assert.equal(roarPhase.phase, 'roar');
    assert.equal(roarPhase.roasting, false);

    const arrivalDone = computeDragonArrivalPhase(DRAGON_ARRIVAL_TOTAL_SEC + 0.1);
    assert.equal(arrivalDone.phase, 'done');
    assert.equal(arrivalDone.dragonY, 0);
    assert.equal(arrivalDone.progress, 1);

    // 11. Full-Scene 3D Town-Themed Dark Market Shop layout & theme resolution invariants
    assert.equal(SHOP_BOOTH_SLOTS.length, 6, 'Shop scene must arrange 6 crescent booths');
    for (let i = 1; i < SHOP_BOOTH_SLOTS.length; i++) {
      assert.ok(
        SHOP_BOOTH_SLOTS[i].screenOrderX > SHOP_BOOTH_SLOTS[i - 1].screenOrderX,
        'Shop booths must be strictly ordered left-to-right in isometric screen space'
      );
      const dist = Math.hypot(
        SHOP_BOOTH_SLOTS[i].x - SHOP_BOOTH_SLOTS[i - 1].x,
        SHOP_BOOTH_SLOTS[i].z - SHOP_BOOTH_SLOTS[i - 1].z
      );
      assert.ok(dist >= 3.5, `Adjacent shop booths ${i - 1} and ${i} must not overlap (dist=${dist.toFixed(2)})`);
    }

    const shopState = createInitialCampaignState('campaign', 'standard');
    const shopItems = buildShopItems(shopState);
    assert.equal(shopItems.length, 5, 'Each Dark Market must feature 5 merchants');
    const fiveSlots = getShopBoothSlotsForCount(shopItems.length);
    assert.equal(fiveSlots.length, 5);
    assert.equal(fiveSlots[2].screenOrderX, 0, '5-merchant shop must center its middle booth symmetrically');
    for (let i = 1; i < fiveSlots.length; i++) {
      assert.ok(fiveSlots[i].screenOrderX > fiveSlots[i - 1].screenOrderX);
      const d = Math.hypot(fiveSlots[i].x - fiveSlots[i - 1].x, fiveSlots[i].z - fiveSlots[i - 1].z);
      assert.ok(d >= 4.0, `Adjacent 5-merchant booths ${i - 1} and ${i} must have generous spacing`);
    }
    const boothKinds = new Set(shopItems.map((it) => getShopBoothArchetype(it.id).propKind));
    assert.equal(boothKinds.size, 5, 'All 5 Dark Market merchants must map to distinct booth archetypes');

    // Resolves every town theme accurately from the player's current town node
    const allTownThemes = ['neutral', 'mountain', 'forest', 'temple', 'fire', 'ice', 'lightning', 'omni'] as const;
    for (const theme of allTownThemes) {
      const testNode: CampaignNode = {
        id: `test_shop_${theme}`,
        tier: 1,
        lane: 0,
        name: `Town of ${theme}`,
        type: theme === 'omni' ? 'castle' : 'town',
        townTheme: theme,
        bossName: 'Warden',
        modifier: 'None',
        cleared: true,
        nextIds: [],
      };
      const themedState: CampaignState = {
        ...shopState,
        currentNodeId: testNode.id,
        nodes: [testNode],
      };
      const ctx = resolveShopTownContext(themedState);
      assert.equal(ctx.theme, theme, `Shop scene must match current town theme "${theme}"`);
      assert.equal(ctx.townName, testNode.name);
      assert.equal(ctx.isCastle, theme === 'omni');
      assert.ok(ctx.marketTitle.length > 0 && ctx.themeBadge.length > 0);
      const crowd = getShopMarketCrowdPlan(theme);
      assert.ok(crowd.some((c) => c.kind === 'patron' && c.count >= 4), `Shop (${theme}) must have milling patrons`);
      assert.ok(crowd.some((c) => c.kind === 'dog' && c.count >= 2), `Shop (${theme}) must have market dogs`);
      assert.ok(crowd.some((c) => c.kind === 'horse' && c.count >= 1), `Shop (${theme}) must have market horses`);
      assert.ok(crowd.some((c) => c.kind === 'cart' && c.count >= 1), `Shop (${theme}) must have rolling trade carts`);
      assert.ok(crowd.every((c) => c.laneRadius >= 10.0), 'Shop crowd must travel cleanly outside the booth crescent');
    }

    // 12. Expanded town skyline structures & neutral background NPCs (dogs, squirrels, villagers, chickens, cats, crows)
    const seenStructures = new Set<string>();
    for (let i = 0; i < 32; i++) {
      seenStructures.add(pickOuterStructureKind(i));
    }
    for (const kind of WORLD_STRUCTURE_KINDS) {
      assert.ok(
        seenStructures.has(kind),
        `Outer town skyline must include structure kind "${kind}"`
      );
    }

    const npcThemes = ['default', 'neutral', 'mountain', 'forest', 'temple', 'fire', 'ice', 'lightning', 'omni'] as const;
    for (const theme of npcThemes) {
      const plan = getAmbientNpcPlanForTheme(theme);
      assert.ok(plan.length >= 4, `Theme "${theme}" must populate diverse neutral background NPCs`);
      assert.ok(
        plan.some((p) => p.kind === 'dog' && p.count >= 1),
        `Theme "${theme}" must include neutral background dog(s)`
      );
      assert.ok(
        plan.some((p) => p.kind === 'squirrel' && p.count >= 3),
        `Theme "${theme}" must include neutral background squirrels`
      );
      for (const entry of plan) {
        assert.ok(entry.radiusOffsetMin > 0 && entry.radiusOffsetMax >= entry.radiusOffsetMin);
        assert.ok(entry.moveSpeed > 0);
      }
    }

    // 13. Physical Tabletop Region Map & Atlas of Realms: larger canvas, zero overlap & themed terrain
    for (const diff of ['easy', 'standard', 'hard'] as const) {
      const s = createInitialCampaignState('campaign', diff);
      const layout = computeRegionMapLayout(s.nodes, s.totalTiers);
      const rects = Array.from(layout.positions.values());
      assert.equal(rects.length, s.nodes.length);
      assert.ok(layout.height >= 520, `Region map (${diff}) must be enlarged (>=520px tall)`);
      const overlaps = findOverlappingMapRects(rects, 16);
      assert.deepEqual(overlaps, [], `Region map (${diff}) must have zero overlapping nodes`);
      // Top lane must leave clear breathing room below tier header tags (~40px)
      for (const r of rects) {
        assert.ok(r.y - r.h / 2 >= 52, `Node ${r.id} must clear top tier labels`);
      }
    }

    const atlasState = createInitialCampaignState('campaign', 'standard');
    const atlasLayout = computeAtlasMapLayout(atlasState.regionAtlas, atlasState.maxRealmLevels);
    const atlasRects = Array.from(atlasLayout.positions.values());
    assert.equal(atlasRects.length, atlasState.regionAtlas.length);
    assert.ok(atlasLayout.height >= 520);
    assert.deepEqual(
      findOverlappingMapRects(atlasRects, 16),
      [],
      '10-Realm Atlas must have zero overlapping region nodes'
    );

    for (const theme of ['neutral', 'mountain', 'forest', 'temple', 'fire', 'ice', 'lightning', 'omni'] as const) {
      const pal = getMapParchmentPalette(theme);
      assert.ok(pal.parchmentLight && pal.inkColor && pal.roadActive);
      const terrain = buildLocationTerrainSvg(200, 200, theme, theme === 'omni', theme === 'fire');
      assert.ok(terrain.includes('map-terrain-patch'), `Theme "${theme}" must render parchment terrain`);
    }

    const fullParchment = buildParchmentCartographySvg({
      width: 1340,
      height: 650,
      regionTheme: 'neutral',
      terrainFragments: [],
      roadFragments: [],
    });
    assert.ok(fullParchment.includes('map-continent-landmass'), 'Parchment map must draw a wide continent landmass');
    assert.ok(fullParchment.includes('map-handdrawn-dragon'), 'Parchment map must include a hand-drawn dragon illustration');
    assert.ok(fullParchment.includes('map-compass-rose'), 'Compass rose must be drawn directly on the parchment map');
    assert.ok(fullParchment.includes('map-sailing-ship'), 'Sailing ship must be drawn directly on the parchment map');

    // Verify "Hic Sunt Dracones" dragon & compass rose stay strictly INSIDE the parchment inner border
    const illusBounds = computeMapIllustrationBounds(1340, 650);
    assert.ok(
      illusBounds.dragonBox.minX >= 20 &&
        illusBounds.dragonBox.maxX <= 1340 - 20 &&
        illusBounds.dragonBox.minY >= 20 &&
        illusBounds.dragonBox.maxY <= 650 - 20,
      'Hand-drawn dragon and "Hic Sunt Dracones" must fit strictly within the parchment map'
    );
    assert.ok(
      illusBounds.compassBox.minX >= 20 &&
        illusBounds.compassBox.maxX <= 1340 - 20 &&
        illusBounds.compassBox.minY >= 20 &&
        illusBounds.compassBox.maxY <= 650 - 20,
      'Compass rose must fit strictly within the parchment map'
    );

    const warRoomSvg = buildWarRoomBackgroundSvg({ skeletons: 12, golems: 1, dragons: 1, zombieKings: 1 });
    assert.ok(warRoomSvg.includes('outdoor-camp-ground'), 'Map background must be an outdoor moonlit camp clearing');
    assert.ok(warRoomSvg.includes('outdoor-campfire'), 'Map fire must come from an outdoor campfire, not a hearth');
    assert.ok(warRoomSvg.includes('outdoor-horde'), 'Map screen must display the player undead horde in the background');
    assert.equal(warRoomSvg.toLowerCase().includes('chair'), false, 'Outdoor map camp must have no chairs');
    assert.equal(warRoomSvg.toLowerCase().includes('hearth'), false, 'Outdoor map camp must use a campfire, not a hearth');

    // 14. Talent Tree graveyard backdrop includes buried skeleton, buried treasure chest, graveyard gates & abandoned shovel
    const undergroundSvg = buildTalentTreeUndergroundArtSvg(TALENT_TREE_CANVAS.soilY);
    assert.ok(undergroundSvg.includes('tree-buried-skeleton'), 'Talent tree soil must include buried skeleton art');
    assert.ok(undergroundSvg.includes('tree-buried-chest'), 'Talent tree soil must include buried treasure chest art');
    const gatesSvg = buildTalentTreeGraveyardGatesSvg(TALENT_TREE_CANVAS.soilY, TALENT_TREE_CANVAS.width);
    assert.ok(gatesSvg.includes('tree-graveyard-gates'), 'Talent tree backdrop must include graveyard gates behind the tree');
    const shovelSvg = buildTalentTreeShovelSvg(TALENT_TREE_CANVAS.soilY);
    assert.ok(shovelSvg.includes('tree-abandoned-shovel'), 'Talent tree ground must include an empty shovel');

    // 15. Friendly Undead Dragon Sky-Swoop Fly-Dash special ability invariants
    assert.equal(isAllyDragonKind('ally_dragon_fire'), true);
    assert.equal(isAllyDragonKind('ally_dragon_ice'), true);
    assert.equal(isAllyDragonKind('ally_dragon_lightning'), true);
    assert.equal(isAllyDragonKind('dragon_fire'), false);
    assert.ok(ALLY_DRAGON_FLY_DASH.maxRange > ALLY_DRAGON_FLY_DASH.minRange);
    assert.ok(ALLY_DRAGON_FLY_DASH.damageMult > 1.2);

    const dashLaunch = computeFlyDashArc(0);
    const dashApex = computeFlyDashArc(0.5);
    const dashLand = computeFlyDashArc(1);
    assert.ok(Math.abs(dashLaunch.altitude) < 0.01 && dashLaunch.pitchRad < 0, 'Fly-dash launches from ground pitching upward');
    assert.ok(dashApex.altitude >= ALLY_DRAGON_FLY_DASH.peakAltitude - 0.05, 'Fly-dash reaches aerial peak mid-swoop');
    assert.ok(Math.abs(dashLand.altitude) < 0.01 && dashLand.pitchRad > 0, 'Fly-dash slams back down pitching nose-down');

    // 16. Apex Rogue Dragon difficulty & colossal Large AoE ability invariants
    assert.ok(ROGUE_DRAGON_TUNING.hpMult >= 1.35, 'Rogue Dragons must be substantially tougher than standard lair dragons');
    assert.ok(ROGUE_DRAGON_TUNING.damageMult >= 1.2, 'Rogue Dragons must hit harder');
    assert.ok(ROGUE_DRAGON_TUNING.megaAoeRadius >= 9.5, 'Rogue Dragons must have a massive Large AoE ability');
    assert.ok(ROGUE_DRAGON_TUNING.megaAoeDamageMult >= 1.4);

    // 17. Unobstructed, distant Boss spawn placement invariants (strictly inside arena, clear of structures & far from player)
    const testPlayerPositions: Array<[number, number]> = [
      [0, 0],
      [-12, -12],
      [14, 14],
      [-18, 8],
      [10, -15],
    ];
    for (const [px, pz] of testPlayerPositions) {
      const sp = computeClearBossSpawnPos(32, px, pz, 0);
      const rFromCenter = Math.hypot(sp.x, sp.z);
      const distFromPlayer = Math.hypot(sp.x - px, sp.z - pz);
      assert.ok(rFromCenter <= 25.5, `Boss spawn must stay inside open clearing away from perimeter structures (r=${rFromCenter.toFixed(1)})`);
      assert.ok(distFromPlayer >= 18.0, `Boss must spawn far away from player (dist=${distFromPlayer.toFixed(1)})`);
      assert.ok(sp.x + sp.z < 12, 'Boss spawn must stay clear of (+x,+z) foreground structures blocking the isometric camera');
    }

    // 18. Donkey Supply Cart 100G shop reroll mechanics & 3D plaza placement invariants
    assert.equal(SHOP_REROLL_COST, 100, 'Donkey Cart reroll must cost exactly 100G each time');
    for (const slot of fiveSlots) {
      const distToCart = Math.hypot(
        slot.x - SHOP_DONKEY_CART_SLOT.x,
        slot.z - SHOP_DONKEY_CART_SLOT.z
      );
      assert.ok(
        distToCart >= 4.0,
        `Donkey Cart must sit well clear of merchant booth ${slot.index} (dist=${distToCart.toFixed(2)})`
      );
    }
    const cartToPlaza = Math.hypot(
      SHOP_DONKEY_CART_SLOT.x - SHOP_PLAZA_CENTER.x,
      SHOP_DONKEY_CART_SLOT.z - SHOP_PLAZA_CENTER.z
    );
    assert.ok(cartToPlaza >= 4.0, 'Donkey Cart must leave the central plaza open for the Necromancer');

    const rerollState = createInitialCampaignState('campaign', 'standard');
    rerollState.stolenGold = 99;
    const initialOffer = buildShopItems(rerollState);
    assert.equal(rerollShop(rerollState), false, 'Reroll must fail when player has < 100G');
    assert.equal(rerollState.stolenGold, 99, 'Failed reroll must not deduct gold');
    assert.equal(getShopRerollCount(rerollState), 0);

    // Buy all 5 merchants so every single booth is Sold Out
    for (const it of initialOffer) {
      recordShopPurchase(rerollState, it.id);
    }
    const allSoldOut = buildShopItems(rerollState);
    assert.equal(
      allSoldOut.filter((it) => it.disabledReason?.startsWith('Sold Out')).length,
      5,
      'All 5 booths must be Sold Out after purchasing 1 item from each'
    );

    // Pay 100G at the Donkey Cart -> restocks all 5 booths and advances reroll seed!
    rerollState.stolenGold = 250;
    assert.equal(rerollShop(rerollState), true, 'Reroll must succeed with >= 100G');
    assert.equal(rerollState.stolenGold, 150, 'Reroll must deduct exactly 100G');
    assert.equal(getShopRerollCount(rerollState), 1);

    const rerolledOffer = buildShopItems(rerollState);
    assert.equal(rerolledOffer.length, SHOP_ITEMS_PER_VISIT);
    assert.equal(
      rerolledOffer.filter((it) => it.disabledReason?.startsWith('Sold Out')).length,
      0,
      'Donkey Cart reroll must restock all 5 booths cleanly'
    );
    // Closing and reopening without another reroll stays deterministic!
    assert.deepEqual(
      buildShopItems(rerollState).map((it) => it.id),
      rerolledOffer.map((it) => it.id),
      'Rerolled shop stock must remain deterministic on reopen until rerolled again'
    );

    // Second reroll costs another 100G each time
    recordShopPurchase(rerollState, rerolledOffer[0].id);
    assert.equal(rerollShop(rerollState), true);
    assert.equal(rerollState.stolenGold, 50);
    assert.equal(getShopRerollCount(rerollState), 2);
    assert.equal(
      buildShopItems(rerollState).filter((it) => it.disabledReason?.startsWith('Sold Out')).length,
      0
    );
    // Third reroll with 50G left must fail
    assert.equal(rerollShop(rerollState), false);
    assert.equal(rerollState.stolenGold, 50);

    // 19. Mobile Twin-Stick Virtual Joystick, Responsive Camera Frustum & Fullscreen safety invariants
    // Deadzone returns zero vector
    const deadStick = computeVirtualStickVector(100, 100, 104, 103, 54, 0.14);
    assert.equal(deadStick.active, false);
    assert.equal(deadStick.dx, 0);
    assert.equal(deadStick.dy, 0);
    assert.equal(deadStick.mag, 0);

    // Far drag clamps strictly to maxRadius and unit magnitude
    const fullRight = computeVirtualStickVector(100, 100, 300, 100, 54, 0.14);
    assert.equal(fullRight.active, true);
    assert.ok(Math.abs(fullRight.dx - 1) < 0.001 && Math.abs(fullRight.dy) < 0.001);
    assert.ok(Math.abs(fullRight.mag - 1) < 0.001);
    assert.ok(Math.abs(fullRight.knobX - 54) < 0.001 && Math.abs(fullRight.knobY) < 0.001);

    // Diagonal drag stays strictly inside circle of radius maxRadius
    const diag = computeVirtualStickVector(0, 0, 120, -120, 54, 0.14);
    assert.equal(diag.active, true);
    assert.ok(Math.hypot(diag.dx, diag.dy) <= 1.0001);
    assert.ok(Math.hypot(diag.knobX, diag.knobY) <= 54.01);
    assert.ok(diag.dx > 0.65 && diag.dy < -0.65);

    // Mid-range drag produces smooth proportional magnitude past aim cast threshold
    const midStick = computeVirtualStickVector(0, 0, 30, 0, 54, 0.14);
    assert.equal(midStick.active, true);
    assert.ok(midStick.mag > TOUCH_CONTROL_TUNING.aimCastThreshold && midStick.mag < 1);

    // Responsive camera frustum: desktop 16:9 stays untouched, portrait phone widens smoothly
    assert.equal(computeResponsiveFrustum(1920, 1080, 25.5), 25.5);
    assert.equal(computeResponsiveFrustum(1280, 720, 25.5), 25.5);
    const portraitFrustum = computeResponsiveFrustum(390, 844, 25.5);
    assert.ok(
      portraitFrustum > 25.5 && portraitFrustum <= 25.5 * 1.48 + 0.01,
      `Portrait mobile frustum should widen for visibility (got ${portraitFrustum})`
    );
    const tabletSquareFrustum = computeResponsiveFrustum(768, 768, 25.5);
    assert.ok(tabletSquareFrustum > 25.5 && tabletSquareFrustum < portraitFrustum);

    // Mobile-only device detection: desktop PCs & Windows touchscreen laptops MUST NOT show touch controls
    assert.equal(
      isMobileDeviceSignals({
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126.0.0.0',
        maxTouchPoints: 0,
        coarsePointer: false,
        hoverNone: false,
      }),
      false,
      'Standard Windows desktop must not be detected as mobile'
    );
    assert.equal(
      isMobileDeviceSignals({
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126.0.0.0',
        maxTouchPoints: 10,
        coarsePointer: false,
        hoverNone: false,
      }),
      false,
      'Windows touchscreen laptop with mouse must not display mobile touch controls'
    );
    assert.equal(
      isMobileDeviceSignals({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15',
        maxTouchPoints: 0,
        coarsePointer: false,
        hoverNone: false,
      }),
      false,
      'macOS desktop must not be detected as mobile'
    );
    assert.equal(
      isMobileDeviceSignals({
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) Mobile/15E148',
        maxTouchPoints: 5,
        coarsePointer: true,
        hoverNone: true,
      }),
      true,
      'iPhone must be detected as mobile'
    );
    assert.equal(
      isMobileDeviceSignals({
        userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/126.0 Mobile Safari/537.36',
        maxTouchPoints: 5,
        coarsePointer: true,
        hoverNone: true,
      }),
      true,
      'Android phone must be detected as mobile'
    );
    assert.equal(
      isMobileDeviceSignals({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15',
        maxTouchPoints: 5,
        coarsePointer: true,
        hoverNone: true,
      }),
      true,
      'iPadOS (Macintosh UA + multi-touch) must be detected as mobile'
    );

    // Node/headless-safe browser feature checks never throw
    assert.equal(detectMobileDevice(), false);
    assert.equal(isFullscreenActive(), false);

    // 20. Death Replay Recorder bounded window, attacker attribution & written narrative invariants
    assert.equal(
      describeAttackerLabel({ kind: 'golem_stone', betrayedTimer: 8.5 }),
      'Betrayed Stone Monolith'
    );
    assert.equal(
      describeAttackerLabel({ kind: 'king_fire', bossName: 'King Ignar the Scorched' }),
      'King Ignar the Scorched'
    );
    assert.equal(
      describeAttackerLabel({ kind: 'dragon_ice', isRogueDragon: true }),
      'Rogue Ice Dragon'
    );

    const recorder = new DeathReplayRecorder();
    // Push 10 seconds of frames -> recorder must keep only the final ~4.5s window
    for (let t = 0; t <= 10.0; t += 0.25) {
      recorder.pushFrame({
        t,
        playerX: t,
        playerZ: 0,
        playerHp: Math.max(10, 160 - t * 14),
        playerMaxHp: 160,
        shieldHp: t < 8 ? 20 : 0,
        playerHitFlash: false,
        playerDead: false,
        units: [],
        projectiles: [],
        hazards: [],
      });
    }
    recorder.recordHit({
      t: 8.2,
      damage: 0,
      blocked: 18,
      hpBefore: 56,
      hpAfter: 56,
      sourceLabel: 'Crossbowman Bolt',
      sourceUnitId: 40,
      fatal: false,
      x: 8.2,
      z: 0,
    });
    recorder.recordHit({
      t: 9.1,
      damage: 24,
      blocked: 0,
      hpBefore: 56,
      hpAfter: 32,
      sourceLabel: 'Infernal Meteor',
      fatal: false,
      x: 9.1,
      z: 0,
    });
    recorder.recordHit({
      t: 10.0,
      damage: 42,
      blocked: 0,
      hpBefore: 32,
      hpAfter: 0,
      sourceLabel: 'King Ignar the Scorched',
      sourceUnitId: 99,
      sourceKind: 'king_fire',
      fatal: true,
      x: 10.0,
      z: 0,
    });

    const replay = recorder.finalize({
      deathTimeSec: 10.0,
      townName: 'Emberhearth',
      townTheme: 'fire',
      waveLabel: 'Boss Wave',
      realmLevel: 3,
      skeletonsRemaining: 4,
      causeReason: 'Your Necromancer was slain by King Ignar the Scorched.',
      fallbackKiller: 'King Ignar the Scorched',
      finalFrame: {
        t: 10.0,
        playerX: 10.0,
        playerZ: 0,
        playerHp: 0,
        playerMaxHp: 160,
        shieldHp: 0,
        playerHitFlash: true,
        playerDead: true,
        units: [],
        projectiles: [],
        hazards: [],
      },
    });

    assert.ok(
      replay.durationSec <= DEATH_REPLAY_CONFIG.maxDurationSec + 0.3,
      `Death replay must stay short (got ${replay.durationSec}s)`
    );
    assert.equal(replay.killerLabel, 'King Ignar the Scorched');
    assert.equal(replay.killerUnitId, 99);
    assert.equal(replay.frames[replay.frames.length - 1].playerDead, true);

    const narrative = buildDeathNarrative(replay);
    assert.ok(narrative.headline.includes('King Ignar the Scorched'));
    assert.ok(narrative.headline.includes('42'));
    assert.ok(narrative.summary.includes('Emberhearth'));
    assert.ok(narrative.summary.includes('18 absorbed by Bone Shield'));
    assert.equal(narrative.totalDamageTaken, 66);
    assert.equal(narrative.totalBlocked, 18);
    assert.ok(narrative.hitLines.some((l) => l.includes('FATAL') && l.includes('King Ignar')));
    assert.ok(narrative.hitLines.some((l) => l.includes('Bone Shield blocked 18')));

    // Royal Gold 100% defeat also generates a clear written death narrative
    const crusadeRec = new DeathReplayRecorder();
    const crusadeReplay = crusadeRec.finalize({
      deathTimeSec: 42.0,
      townName: 'Oakhaven Village',
      townTheme: 'neutral',
      waveLabel: 'Wave 2 / 3',
      realmLevel: 1,
      skeletonsRemaining: 6,
      causeReason: 'The Royal Gold Pool reached 100%. The Crown funded an unstoppable Crusade.',
      fallbackKiller: 'Royal Crusade (100% Royal Gold)',
    });
    const crusadeNarrative = buildDeathNarrative(crusadeReplay);
    assert.ok(crusadeNarrative.headline.includes('Royal Crusade'));
    assert.ok(crusadeNarrative.summary.includes('100%'));

    // 21. Player Camera Zoom (Browser Scroll Wheel & Mobile Two-Finger Pinch) invariants
    assert.equal(clampCameraZoomFrustum(5), CAMERA_ZOOM_CONFIG.minFrustum);
    assert.equal(clampCameraZoomFrustum(99), CAMERA_ZOOM_CONFIG.maxFrustum);
    assert.equal(clampCameraZoomFrustum(Number.NaN), CAMERA_ZOOM_CONFIG.defaultFrustum);

    // Scroll UP (negative deltaY) zooms IN (smaller frustum); scroll DOWN (positive deltaY) zooms OUT
    assert.deepEqual(routeWheelInput(-120, true), { kind: 'zoom', deltaY: -120 });
    assert.deepEqual(routeWheelInput(120, true), { kind: 'zoom', deltaY: 120 });
    assert.deepEqual(routeWheelInput(120, false), { kind: 'cycle_spell', delta: 1 });
    assert.deepEqual(routeWheelInput(-120, false), { kind: 'cycle_spell', delta: -1 });
    assert.deepEqual(routeWheelInput(2, false), { kind: 'none' });

    const zoomedIn = computeWheelZoomFrustum(CAMERA_ZOOM_CONFIG.defaultFrustum, -120);
    const zoomedOut = computeWheelZoomFrustum(CAMERA_ZOOM_CONFIG.defaultFrustum, 120);
    assert.ok(zoomedIn < CAMERA_ZOOM_CONFIG.defaultFrustum && zoomedIn >= CAMERA_ZOOM_CONFIG.minFrustum);
    assert.ok(zoomedOut > CAMERA_ZOOM_CONFIG.defaultFrustum && zoomedOut <= CAMERA_ZOOM_CONFIG.maxFrustum);

    // Mobile two-finger pinch: spreading apart zooms IN; pinching together zooms OUT (both clamped)
    const pinchIn = computePinchZoomFrustum(25.5, 100, 160);
    const pinchOut = computePinchZoomFrustum(25.5, 160, 100);
    assert.ok(pinchIn < 25.5 && pinchIn >= CAMERA_ZOOM_CONFIG.minFrustum, 'Spreading fingers must zoom in');
    assert.ok(pinchOut > 25.5 && pinchOut <= CAMERA_ZOOM_CONFIG.maxFrustum, 'Pinching fingers must zoom out');
    assert.equal(computePinchZoomFrustum(25.5, 100, 500), CAMERA_ZOOM_CONFIG.minFrustum);
    assert.equal(computePinchZoomFrustum(25.5, 500, 100), CAMERA_ZOOM_CONFIG.maxFrustum);

    // 22. Dragon Intro Cutscene targets one of the PLAYER'S horde skeletons (never enemies, Necromancer, or Lieutenants)
    const hordePick = pickDragonIntroHordeVictimId(
      [
        { id: 1, kind: 'necromancer', faction: 'player', dead: false, x: 0, z: 0 },
        { id: 2, kind: 'militia', faction: 'enemy', dead: false, x: 1, z: 0 },
        { id: 3, kind: 'golem_clay', faction: 'player', dead: false, x: 2, z: 0 },
        { id: 4, kind: 'ally_dragon_fire', faction: 'player', dead: false, x: 2, z: 1 },
        { id: 5, kind: 'skeleton_archer', faction: 'player', dead: false, x: 4, z: 0 },
        { id: 6, kind: 'skeleton', faction: 'player', dead: false, x: 6, z: 0 },
      ],
      28
    );
    assert.equal(hordePick, 6, 'Dragon intro must prioritize a player horde skeleton over enemies/lieutenants');
    const noSkelsPick = pickDragonIntroHordeVictimId(
      [
        { id: 1, kind: 'necromancer', faction: 'player', dead: false, x: 0, z: 0 },
        { id: 2, kind: 'militia', faction: 'enemy', dead: false, x: 1, z: 0 },
        { id: 3, kind: 'golem_clay', faction: 'player', dead: false, x: 2, z: 0 },
      ],
      28
    );
    assert.equal(noSkelsPick, null, 'Must never pick Necromancer, town enemy, or persistent Lieutenant');

    // 23. Harder Bosses, Dragons & Kings + Larger Sovereign Attacks + Varied Boss Crowns (Giant Omniking Crown!)
    assert.ok(UNIT_STATS.champion.maxHp >= 1000 && UNIT_STATS.champion.damage >= 42);
    assert.ok(UNIT_STATS.dragon_fire.maxHp >= 1600 && UNIT_STATS.dragon_fire.damage >= 50);
    assert.ok(UNIT_STATS.king_fire.maxHp >= 2800 && UNIT_STATS.king_fire.damage >= 60);
    assert.ok(UNIT_STATS.king_ice.maxHp >= 3000 && UNIT_STATS.king_lightning.maxHp >= 2700);
    assert.ok(UNIT_STATS.omniking.maxHp >= 6000 && UNIT_STATS.omniking.damage >= 75);
    assert.ok(
      UNIT_STATS.champion.maxHp < UNIT_STATS.dragon_fire.maxHp &&
        UNIT_STATS.dragon_fire.maxHp < UNIT_STATS.king_fire.maxHp &&
        UNIT_STATS.king_fire.maxHp < UNIT_STATS.omniking.maxHp
    );

    assert.ok(BOSS_ATTACK_TUNING.dragon.fireWingBuffetRadius >= 8.5);
    assert.ok(BOSS_ATTACK_TUNING.king.fireCataclysmRadius >= 11.0);
    assert.ok(BOSS_ATTACK_TUNING.king.iceWinterRadius >= 11.0);
    assert.ok(BOSS_ATTACK_TUNING.king.lightningMaelstromRadius >= 11.0);
    assert.ok(BOSS_ATTACK_TUNING.omniking.cataclysmRadius >= 13.0);

    const crownedBosses = [
      'champion',
      'squirrel_king',
      'rival_necromancer',
      'arcane_archmage',
      'king',
      'king_fire',
      'king_ice',
      'king_lightning',
      'omniking',
    ] as const;
    const crownSizes = new Set<number>();
    for (const k of crownedBosses) {
      const spec = BOSS_CROWN_SPECS[k];
      assert.ok(spec, `Boss "${k}" must have a crown spec`);
      crownSizes.add(spec.crownScale);
    }
    assert.ok(crownSizes.size >= 5, 'Humanoid/sovereign bosses must wear crowns of varied sizes');
    // Dragons must NEVER wear crowns (tamed Dragons wear golden chains around their necks instead!)
    for (const dk of [
      'dragon_fire',
      'dragon_ice',
      'dragon_lightning',
      'ally_dragon_fire',
      'ally_dragon_ice',
      'ally_dragon_lightning',
    ] as const) {
      assert.equal(BOSS_CROWN_SPECS[dk], undefined, `Dragon "${dk}" must NOT have a crown`);
    }
    const omniCrown = BOSS_CROWN_SPECS.omniking!;
    const kingCrown = BOSS_CROWN_SPECS.king_fire!;
    const archCrown = BOSS_CROWN_SPECS.arcane_archmage!;
    const champCrown = BOSS_CROWN_SPECS.champion!;
    assert.equal(omniCrown.tier, 'giant_omnicrown');
    assert.ok(
      champCrown.crownScale < archCrown.crownScale &&
        archCrown.crownScale < kingCrown.crownScale &&
        kingCrown.crownScale < omniCrown.crownScale &&
        omniCrown.crownScale >= 2.2,
      'Crowns must scale up across Champions < Archmages < Kings < GIANT Omniking Crown'
    );
    assert.ok(omniCrown.spireCount >= 7 && omniCrown.maxSpireHeight >= 0.85);

    // 24. King Boss Music multi-melody & brass trumpet solo composition invariants
    const kingThemes = ['fire', 'ice', 'lightning', 'omni'] as const;
    assert.equal(isKingMusicTheme('fire'), true);
    assert.equal(isKingMusicTheme('omni'), true);
    assert.equal(isKingMusicTheme('forest'), false);
    for (const kt of kingThemes) {
      const sections = KING_MUSIC_SECTIONS[kt];
      assert.ok(sections.length >= 4, `King theme "${kt}" must have at least 4 distinct melodic sections`);
      const soloSections = sections.filter((sec) => sec.isTrumpetSolo);
      assert.ok(soloSections.length >= 2, `King theme "${kt}" must include dedicated trumpet solo sections`);
      for (const sec of sections) {
        assert.equal(sec.steps.length, 24, `Section "${sec.name}" must align to a 24-step 4-bar phrase`);
        const activeNotes = sec.steps.filter((n) => n !== null);
        assert.ok(activeNotes.length >= 10, `Section "${sec.name}" must contain a full melody`);
        for (const n of activeNotes) {
          assert.ok(n!.freq >= 200 && n!.freq <= 1000, `Musical frequency in "${sec.name}" must be in valid range`);
          if (sec.isTrumpetSolo) {
            assert.equal(n!.solo, true, `Solo section "${sec.name}" notes must trigger the solo trumpet synth`);
          }
        }
      }
      // Step wrap-around across the 96-step cycle stays deterministic
      const s0 = getKingMelodyStep(kt, 0);
      const sSolo = getKingMelodyStep(kt, 48);
      const sWrap = getKingMelodyStep(kt, 96);
      assert.equal(s0.sectionIndex, 0);
      assert.equal(sSolo.section.isTrumpetSolo, true);
      assert.equal(sWrap.sectionIndex, 0);
    }

    // 25. Procedural thematic SVG item artwork for ALL rewards & Dark Market items
    assert.equal(
      resolveRewardArtDescriptor({ id: 'archmage_grimoire', title: 'Archmage Grimoire (+22% Power)', tag: 'Arcane Spoil' }).kind,
      'grimoire',
      'Grimoires must render as a gothic book'
    );
    assert.equal(
      resolveRewardArtDescriptor({ id: 'shop_spell_firestorm', title: 'Dark Grimoire: Cataclysm', tag: 'Grimoire' }).kind,
      'grimoire',
      'Shop spell grimoires must render as a gothic book'
    );
    assert.equal(
      resolveRewardArtDescriptor({ id: 'shop_sabotage', title: 'Bribe Tax Collectors', tag: 'Sabotage' }).kind,
      'dagger',
      'Sabotage/dagger items must render as a curved dagger'
    );
    assert.equal(
      resolveRewardArtDescriptor({ id: 'shadow_dagger', title: 'Shadow Dagger', tag: 'Weapon' }).kind,
      'dagger',
      'Dagger items must render as a curved dagger'
    );
    assert.equal(
      resolveRewardArtDescriptor({ id: 'mana_wellspring', title: 'Arcane Wellspring (+6 Mana/s)', tag: 'Faster Mana Regen' }).kind,
      'arcane_crystal',
      'Arcane/Mana rewards must render as a glowing arcane crystal'
    );
    assert.equal(
      resolveRewardArtDescriptor({ id: 'recruit_apprentice_fire', title: 'Recruit Pyre Apprentice', tag: 'Cultist' }).kind,
      'apprentice',
      'Apprentice rewards must render a robed cultist mage'
    );
    assert.equal(
      resolveRewardArtDescriptor({ id: 'tame_dragon_ice', title: 'Tame Frostfang (Dragon Lieutenant)', tag: 'Dragon' }).kind,
      'dragon',
      'Tame dragon rewards must render a winged dragon'
    );
    assert.equal(
      resolveRewardArtDescriptor({ id: 'dragon_egg_lightning', title: 'Hatch Storm Dragon Egg', tag: 'Egg' }).kind,
      'dragon_egg',
      'Dragon egg rewards must render a dragon egg'
    );
    assert.equal(
      resolveRewardArtDescriptor({ id: 'shield_upgrade', title: 'Fortified Bone Aegis (+65 Shield HP)', tag: 'Shield Upgrade' }).kind,
      'bone_shield',
      'Bone Shield upgrades must render a bone shield'
    );
    assert.equal(
      resolveRewardArtDescriptor({ id: 'golem_stone', title: 'Stone Golem', tag: 'Golem' }).kind,
      'golem',
      'Golem rewards must render a stone/clay/blood golem'
    );
    assert.equal(
      resolveRewardArtDescriptor({ id: 'king_immortality', title: 'Crown of Undying Life', tag: 'Sovereign Vitality' }).kind,
      'crown',
      'Crown rewards must render a spiked sovereign crown'
    );

    // Exhaustively validate valid inline SVG generation across every town theme, special event, dragon choice, king reward & shop item
    const artState = createInitialCampaignState('campaign', 'standard');
    const sampleNodes: CampaignNode[] = [
      { id: 't_neutral', tier: 0, lane: 0, name: 'Ashen Hamlet', type: 'town', townTheme: 'neutral', bossName: 'Warden', modifier: 'None', cleared: false, nextIds: [] },
      { id: 't_mountain', tier: 1, lane: 0, name: 'Craghold', type: 'town', townTheme: 'mountain', bossName: 'Jarldom', modifier: 'None', cleared: false, nextIds: [] },
      { id: 't_forest', tier: 1, lane: 1, name: 'Briarwood', type: 'town', townTheme: 'forest', bossName: 'Ranger', modifier: 'None', cleared: false, nextIds: [], specialEvent: 'forest_squirrels' },
      { id: 't_temple', tier: 2, lane: 0, name: 'Spire Sanctum', type: 'treasury', townTheme: 'temple', bossName: 'Archmage', modifier: 'None', cleared: false, nextIds: [], specialEvent: 'arcane_uprising' },
      { id: 't_fire', tier: 2, lane: 1, name: 'Cinderforge', type: 'foundry', townTheme: 'fire', bossName: 'Forgemaster', modifier: 'None', cleared: false, nextIds: [], specialEvent: 'rival_necromancer' },
      { id: 't_ice', tier: 3, lane: 0, name: 'Frostspire', type: 'town', townTheme: 'ice', bossName: 'Cryomancer', modifier: 'None', cleared: false, nextIds: [], specialEvent: 'dragon_intrusion', specialEventDragonElement: 'ice' },
      { id: 't_lair', tier: 3, lane: 1, name: 'Storm Eyrie', type: 'dragon_lair', townTheme: 'lightning', bossName: 'Voltrix', modifier: 'None', cleared: false, nextIds: [] },
    ];
    const allGeneratedItems = [
      ...sampleNodes.flatMap((n) => buildNodeRewards(n, artState)),
      ...buildDragonChoiceRewards(sampleNodes[6], artState),
      ...buildKingSlayRewards(artState),
      ...buildShopItems(artState),
    ];
    const renderedKinds = new Set<string>();
    for (const item of allGeneratedItems) {
      const desc = resolveRewardArtDescriptor(item);
      renderedKinds.add(desc.kind);
      const svg = buildRewardItemArtSvg(item);
      assert.ok(svg.includes('<svg') && svg.includes('</svg>'), `Reward "${item.id}" must render valid inline SVG art`);
      assert.ok(svg.includes(`data-art-kind="${desc.kind}"`), `Reward "${item.id}" SVG must expose data-art-kind`);
    }
    assert.ok(
      renderedKinds.size >= 10,
      `Generated rewards & shop items should showcase diverse thematic artwork (got ${renderedKinds.size} kinds)`
    );

    // 26. Bone Shield persists indefinitely until broken by damage (no timer expiry)
    const baseShieldMax = computeBoneShieldMaxHp(0, 0, 0);
    assert.equal(baseShieldMax, BONE_SHIELD_BASE_HP);
    // Even after 600 seconds with zero hits, Bone Shield never decays or expires!
    let shieldHp = baseShieldMax;
    for (let sec = 0; sec < 600; sec++) {
      shieldHp = stepBoneShieldTick(shieldHp, baseShieldMax, 1.0, 0);
    }
    assert.equal(shieldHp, baseShieldMax, 'Bone Shield must never expire on a timer when undamaged');

    // Partial hits reduce shield HP without breaking it and block 100% of damage
    const hit1 = applyDamageToBoneShield(shieldHp, 30);
    assert.equal(hit1.absorbed, 30);
    assert.equal(hit1.remainingDamage, 0);
    assert.equal(hit1.broke, false);
    assert.equal(hit1.shieldHpAfter, baseShieldMax - 30);
    // Wait another 120 seconds — partially damaged shield still persists!
    assert.equal(stepBoneShieldTick(hit1.shieldHpAfter, baseShieldMax, 120, 0), baseShieldMax - 30);

    // Lethal overflow damage breaks Bone Shield and passes only excess damage to HP
    const hit2 = applyDamageToBoneShield(hit1.shieldHpAfter, baseShieldMax);
    assert.equal(hit2.absorbed, baseShieldMax - 30);
    assert.equal(hit2.remainingDamage, 30);
    assert.equal(hit2.shieldHpAfter, 0);
    assert.equal(hit2.broke, true);

    // Immortal Aegis Rank 3 grants +50 bonus Shield HP and regenerates while intact (but never self-revives when broken)
    const ultShieldMax = computeBoneShieldMaxHp(0, 0, 3);
    assert.equal(ultShieldMax, BONE_SHIELD_BASE_HP + BONE_SHIELD_ULT_BONUS_HP);
    assert.equal(stepBoneShieldTick(40, ultShieldMax, 2.0, 3), 40 + BONE_SHIELD_ULT_REGEN_PER_SEC * 2.0);
    assert.equal(stepBoneShieldTick(0, ultShieldMax, 10.0, 3), 0, 'Broken shield must stay broken until recast');

    // Verify no shield reward/shop item references legacy duration timers
    const shieldItems = allGeneratedItems.filter((it) => it.id.includes('shield') || it.id === 'king_immortality');
    assert.ok(shieldItems.length >= 2, 'Expected shield rewards & shop upgrades to be audited');
    for (const si of shieldItems) {
      assert.ok(
        !/duration|\+\d+(\.\d+)?s\s*shield/i.test(`${si.title} ${si.description}`),
        `Shield upgrade "${si.id}" must grant Shield HP instead of duration timers`
      );
    }

    // 27. Boss Soul Pickups: thematic explosions, Rival Necromancer auto-absorption & never despawning
    const fireKingSoul = resolveBossSoulSpec('king_fire', 'fire', 'King Ignar');
    const iceKingSoul = resolveBossSoulSpec('king_ice', 'ice', 'King Boreas');
    const stormKingSoul = resolveBossSoulSpec('king_lightning', 'lightning', 'King Voltus');
    const omniSoul = resolveBossSoulSpec('omniking', 'omni', 'Aurelius');
    const rivalNecroSoul = resolveBossSoulSpec('rival_necromancer', 'fire', 'Malakor');
    assert.equal(fireKingSoul.explosionKind, 'fire');
    assert.equal(iceKingSoul.explosionKind, 'ice');
    assert.equal(stormKingSoul.explosionKind, 'lightning');
    assert.equal(omniSoul.explosionKind, 'omni');
    assert.equal(rivalNecroSoul.explosionKind, 'necro_absorb');
    assert.equal(rivalNecroSoul.autoAbsorbStream, true, 'Rival Necromancer soul must automatically stream into the player');
    assert.ok(
      rivalNecroSoul.magnetRadius > fireKingSoul.magnetRadius,
      'Rival Necromancer soul must have wider magnetic auto-absorption pull'
    );
    assert.equal(fireKingSoul.neverDespawns, true);

    // Waiting 600s far from the soul must NEVER despawn or auto-collect it
    let waitingSoul = { x: 10, z: 0, collected: false };
    for (let s = 0; s < 600; s++) {
      const st = stepBossSoulPickup(waitingSoul, 0, 0, fireKingSoul, 1.0);
      assert.equal(st.collected, false, 'Boss soul must never auto-collect or despawn while player is away');
      waitingSoul = { x: st.x, z: st.z, collected: st.collected };
    }
    // Walking close to the Rival Necromancer soul triggers streaming auto-absorption and collects it
    let necroSoulPos = { x: 4.5, z: 0, collected: false };
    let sawAutoStream = false;
    for (let i = 0; i < 40 && !necroSoulPos.collected; i++) {
      const st = stepBossSoulPickup(necroSoulPos, 0, 0, rivalNecroSoul, 0.05);
      if (st.streamingAutoAbsorb && st.pulling) sawAutoStream = true;
      necroSoulPos = { x: st.x, z: st.z, collected: st.collected };
    }
    assert.equal(sawAutoStream, true, 'Approaching Rival Necromancer soul must trigger visual auto-absorption stream');
    assert.equal(necroSoulPos.collected, true, 'Player must collect the Boss Soul once close enough');

    // 28. Brief Boss Zoom-In Death Scene & 2-3s Slow-Mo Player Death Scene (fading into particles)
    assert.ok(
      BOSS_DEATH_SCENE_CONFIG.durationSec >= 0.8 && BOSS_DEATH_SCENE_CONFIG.durationSec <= 1.4,
      'Boss death zoom-in scene must be brief and quick (~1s)'
    );
    const bossStart = evaluateBossDeathScene(0);
    const bossMid = evaluateBossDeathScene(BOSS_DEATH_SCENE_CONFIG.durationSec * 0.75);
    const bossEnd = evaluateBossDeathScene(BOSS_DEATH_SCENE_CONFIG.durationSec);
    assert.equal(bossStart.shouldBurst, false);
    assert.equal(bossMid.shouldBurst, true);
    assert.equal(bossEnd.done, true);

    assert.ok(
      PLAYER_DEATH_SCENE_CONFIG.durationSec >= 2.0 && PLAYER_DEATH_SCENE_CONFIG.durationSec <= 3.0,
      'Player death scene must last 2-3 seconds'
    );
    assert.ok(PLAYER_DEATH_SCENE_CONFIG.timeScale <= 0.35, 'Player death scene must run in slow motion');
    const pStart = evaluatePlayerDeathScene(0);
    const pMid = evaluatePlayerDeathScene(PLAYER_DEATH_SCENE_CONFIG.durationSec * 0.65);
    const pEnd = evaluatePlayerDeathScene(PLAYER_DEATH_SCENE_CONFIG.durationSec);
    assert.equal(pStart.bodyOpacity, 1);
    assert.equal(pStart.fadeActive, false);
    assert.equal(pMid.fadeActive, true);
    assert.ok(pMid.bodyOpacity < 0.85 && pMid.bodyOpacity > 0.05, 'Player must smoothly fade away mid-scene');
    assert.equal(pEnd.done, true);
    assert.equal(pEnd.bodyOpacity, 0, 'Player must be fully faded into particles by the end of the death scene');

    // 29. Unique parchment-map-style town illustrations for every unique town (with buildings, people & dogs)
    assert.ok(ALL_UNIQUE_TOWN_ART_IDS.length >= 35, 'Must define unique parchment scenes for all unique towns & lairs');
    const uniqueTownSamples: Array<Pick<CampaignNode, 'name' | 'type' | 'townTheme' | 'dragonElement'>> = [
      { name: 'Millbrook Hamlet', type: 'graveyard', townTheme: 'neutral' },
      { name: 'Oakhaven Village', type: 'graveyard', townTheme: 'neutral' },
      { name: 'Stonebridge Crossing', type: 'treasury', townTheme: 'neutral' },
      { name: 'Wheatfield Parish', type: 'graveyard', townTheme: 'neutral' },
      { name: 'Ironpeak Hold', type: 'foundry', townTheme: 'mountain' },
      { name: 'Cragwatch Village', type: 'graveyard', townTheme: 'mountain' },
      { name: 'Highstone Ridge', type: 'treasury', townTheme: 'mountain' },
      { name: 'Granite Hollow', type: 'foundry', townTheme: 'mountain' },
      { name: 'Blackwood Clearing', type: 'graveyard', townTheme: 'forest' },
      { name: 'Thornhollow Grove', type: 'shrine', townTheme: 'forest' },
      { name: 'Elderpine Woods', type: 'graveyard', townTheme: 'forest' },
      { name: 'Briarwatch Timber', type: 'foundry', townTheme: 'forest' },
      { name: 'Hexspire Temple', type: 'shrine', townTheme: 'temple' },
      { name: 'Sanctum of Glyphs', type: 'shrine', townTheme: 'temple' },
      { name: 'Obsidian Altar', type: 'shrine', townTheme: 'temple' },
      { name: 'Moonwell Temple', type: 'shrine', townTheme: 'temple' },
      { name: 'Ashenforge Town', type: 'foundry', townTheme: 'fire' },
      { name: 'Emberhearth', type: 'graveyard', townTheme: 'fire' },
      { name: 'Scorchwall Keep', type: 'foundry', townTheme: 'fire' },
      { name: 'Cinder Market', type: 'treasury', townTheme: 'fire' },
      { name: 'Frostgate Town', type: 'graveyard', townTheme: 'ice' },
      { name: 'Rimebrook', type: 'graveyard', townTheme: 'ice' },
      { name: 'Glacier Garrison', type: 'foundry', townTheme: 'ice' },
      { name: 'Snowdrift Bastion', type: 'treasury', townTheme: 'ice' },
      { name: 'Stormwatch Hold', type: 'foundry', townTheme: 'lightning' },
      { name: 'Thunder Crag', type: 'graveyard', townTheme: 'lightning' },
      { name: 'Spirebolt Mint', type: 'treasury', townTheme: 'lightning' },
      { name: 'Tempest Bastion', type: 'foundry', townTheme: 'lightning' },
      { name: 'Cinder Crater', type: 'dragon_lair', townTheme: 'fire', dragonElement: 'fire' },
      { name: 'Glacier Hollow', type: 'dragon_lair', townTheme: 'ice', dragonElement: 'ice' },
      { name: 'Stormspire Summit', type: 'dragon_lair', townTheme: 'lightning', dragonElement: 'lightning' },
      { name: 'The Eternal Throne', type: 'castle', townTheme: 'omni' },
      { name: 'Ashen Barony Keep', type: 'castle', townTheme: 'fire' },
    ];
    const resolvedArtIds = new Set<string>();
    for (const sample of uniqueTownSamples) {
      const artId = resolveUniqueTownArtId(sample);
      resolvedArtIds.add(artId);
      const meta = getTownArtMetadata(artId);
      assert.ok(meta.buildings.length >= 1, `Town "${sample.name}" art must specify buildings/landmarks`);
      assert.ok(meta.entities.length >= 2, `Town "${sample.name}" art must include living inhabitants`);
      const svg = buildUniqueTownSceneSvg(sample, { variant: 'card' });
      assert.ok(svg.includes('<svg') && svg.includes(`data-town-art="${artId}"`));
      assert.ok(svg.includes('town-entity-person'), `Town "${sample.name}" scene must depict people`);
      assert.ok(svg.includes('town-entity-dog'), `Town "${sample.name}" scene must depict dogs`);
    }
    assert.equal(
      resolvedArtIds.size,
      uniqueTownSamples.length,
      'Every distinct town name must resolve to its own unique parchment scene'
    );

    // 30. Expanded Boss Move Kits, 4-Stage Omniking Elemental Chaos & Random-Stage Scaling Rival Necromancer
    const expectedMinMoves: Array<[UnitKind, number]> = [
      ['champion', 4],
      ['king', 4],
      ['king_fire', 5],
      ['king_ice', 5],
      ['king_lightning', 5],
      ['dragon_fire', 5],
      ['dragon_ice', 5],
      ['dragon_lightning', 5],
      ['arcane_archmage', 4],
      ['squirrel_king', 4],
      ['rival_necromancer', 4],
      ['omniking', 6],
    ];
    for (const [kind, minMoves] of expectedMinMoves) {
      const kit = BOSS_MOVE_KITS[kind];
      assert.ok(kit, `Boss "${kind}" must have an expanded move kit`);
      assert.ok(kit.moveCount >= minMoves, `Boss "${kind}" must have at least ${minMoves} moves`);
      assert.equal(kit.moveNames.length, kit.moveCount);
    }

    // Omniking 4 escalating stages culminating in Fire + Ice + Lightning + Arcane everywhere!
    assert.equal(OMNIKING_STAGES.length, 4);
    const st1 = resolveOmnikingStage(0.95);
    const st2 = resolveOmnikingStage(0.68);
    const st3 = resolveOmnikingStage(0.42);
    const st4 = resolveOmnikingStage(0.15);
    assert.equal(st1.stage, 1);
    assert.equal(st2.stage, 2);
    assert.equal(st3.stage, 3);
    assert.equal(st4.stage, 4);
    assert.ok(
      st4.ambientStormIntervalSec < st3.ambientStormIntervalSec &&
        st3.ambientStormIntervalSec < st2.ambientStormIntervalSec &&
        st2.ambientStormIntervalSec < st1.ambientStormIntervalSec,
      'Omniking ambient elemental storms must accelerate with every stage'
    );
    assert.ok(
      st4.ambientStormBurstCount >= 5 && st4.specialCooldownMult < st1.specialCooldownMult,
      'Final Omniking stage must unleash intense elemental chaos everywhere'
    );
    for (const el of ['fire', 'ice', 'lightning', 'arcane'] as const) {
      assert.ok(
        st4.activeElements.includes(el),
        `Final Omniking stage must include "${el}" elemental damage everywhere`
      );
      assert.ok(OMNIKING_ELEMENT_VISUALS[el].label.length > 0);
    }

    // Random-stage Rival Necromancer ambush in the Omniking fight scales strictly stronger with each stage
    const sampledStages = new Set<number>([
      pickOmnikingRivalStage(() => 0.05),
      pickOmnikingRivalStage(() => 0.3),
      pickOmnikingRivalStage(() => 0.6),
      pickOmnikingRivalStage(() => 0.9),
    ]);
    assert.deepEqual([...sampledStages].sort(), [1, 2, 3, 4], 'Omniking Rival event must be able to trigger in any stage 1..4');
    const r1 = computeOmnikingRivalScaling(1);
    const r2 = computeOmnikingRivalScaling(2);
    const r3 = computeOmnikingRivalScaling(3);
    const r4 = computeOmnikingRivalScaling(4);
    assert.ok(r1.hpMult < r2.hpMult && r2.hpMult < r3.hpMult && r3.hpMult < r4.hpMult, 'Omniking Rival HP must grow every stage');
    assert.ok(r1.damageMult < r2.damageMult && r2.damageMult < r3.damageMult && r3.damageMult < r4.damageMult, 'Omniking Rival damage must grow every stage');
    assert.ok(r1.minionCount < r2.minionCount && r2.minionCount < r3.minionCount && r3.minionCount < r4.minionCount, 'Omniking Rival horde count must grow every stage');
    assert.ok(r4.maxSpellTier === 3 && r4.scaleMult > r1.scaleMult);

    // 31. 2.0-second Erupting-Ground Horde Arrival Animation invariants
    assert.equal(TOWN_TELEPORT_ARRIVE_SEC, 2.0, 'Town arrival ground-emergence animation must last exactly 2.0s');
    const emergeStart = computeGroundEmergeArrival(0);
    const emergeMid = computeGroundEmergeArrival(0.45);
    const emergeEnd = computeGroundEmergeArrival(1.0);
    assert.ok(emergeStart.emergeY <= -1.5, 'Horde must begin buried underground before erupting');
    assert.ok(emergeStart.crawlPitch > 0.4 && emergeStart.eruptionIntensity > 0.9);
    assert.ok(emergeMid.emergeY > emergeStart.emergeY && emergeMid.emergeY < 0);
    assert.equal(emergeEnd.emergeY, 0, 'Horde must finish standing cleanly at ground level');
    assert.ok(Math.abs(emergeEnd.crawlPitch) < 0.01);

    // 32. Town round-end gate: all currently spawned enemies must be dead before Boss Soul unseals & round ends
    assert.equal(canUnsealBossSoul(5), false);
    assert.equal(canUnsealBossSoul(1), false);
    assert.equal(canUnsealBossSoul(0), true);
    assert.equal(canEndTownRound(3, true), false, 'Round must NOT end while spawned enemies remain alive');
    assert.equal(canEndTownRound(0, false), false, 'Round must NOT end until Boss Soul is picked up');
    assert.equal(canEndTownRound(0, true), true, 'Round ends once all spawned enemies are dead AND Boss Soul is claimed');

    // 33. Boss-Player Decision Dialogue scenes (5-10s two-shot framing) & Heroic Town-Themed Music
    assert.ok(
      DECISION_DIALOGUE_DURATION_SEC >= 5.0 && DECISION_DIALOGUE_DURATION_SEC <= 10.0,
      'Decision dialogue cutscene must last 5-10 seconds'
    );
    assert.equal(resolveDecisionDialogueKind({ type: 'dragon_lair' }), 'dragon_decision');
    assert.equal(resolveDecisionDialogueKind({ type: 'castle', kingElement: 'fire' }), 'king_decision');
    assert.equal(resolveDecisionDialogueKind({ type: 'castle', kingElement: 'omni' }), 'omniking_decision');
    assert.equal(resolveDecisionDialogueKind({ type: 'shrine', specialEvent: 'arcane_uprising' }), 'archmage_decision');
    assert.equal(resolveDecisionDialogueKind({ type: 'graveyard', specialEvent: 'rival_necromancer' }), 'rival_decision');

    const dragonScript = buildDecisionDialogueScript({
      kind: 'dragon_decision',
      bossName: 'Ignis, the Cinder Wyrm',
      bossKind: 'dragon_fire',
      townTheme: 'fire',
      dragonElement: 'fire',
    });
    const beat1 = getActiveDecisionBeat(dragonScript, 1.0);
    const beat2 = getActiveDecisionBeat(dragonScript, dragonScript.beatSplitSec + 0.5);
    assert.equal(beat1.speakerSide, 'boss', 'Boss must speak first in decision dialogue');
    assert.equal(beat2.speakerSide, 'player', 'Player Necromancer must reply in beat 2');
    assert.ok(beat1.quote.length > 20 && beat2.quote.length > 20);

    // Two-shot camera frames midpoint between player & boss with zoomed-in frustum
    const twoShot = computeTwoShotCameraFrame({ x: 0, z: 0 }, { x: 4.4, z: -1.4 });
    assert.ok(Math.abs(twoShot.camX - 2.2) < 0.05 && Math.abs(twoShot.camZ - -0.7) < 0.05);
    assert.ok(twoShot.zoomFrustum >= 11.4 && twoShot.zoomFrustum <= 16.8);

    // Heroic town-themed music covers every town theme with non-empty melodies
    const heroicThemes = ['fire', 'ice', 'lightning', 'forest', 'mountain', 'temple', 'neutral', 'omni', 'default'] as const;
    for (const ht of heroicThemes) {
      const spec = HEROIC_TOWN_MELODIES[ht];
      assert.ok(spec && spec.melody.length === 16, `Heroic theme "${ht}" must define a 16-step melody`);
      const step0 = getHeroicTownStep(ht, 0);
      assert.ok(step0.note !== null && step0.note > 200, `Heroic theme "${ht}" must start on a triumphant downbeat note`);
    }

    // 34. Empowered Rival Necromancers: stronger stats, larger undead hordes & consistent Tier II spells
    assert.ok(
      UNIT_STATS.rival_necromancer.maxHp >= 1900 && UNIT_STATS.rival_necromancer.damage >= 55,
      'Rival Necromancer must have substantially stronger HP & damage'
    );
    assert.ok(
      RIVAL_NECRO_TUNING.bossInitialHorde >= 14 && RIVAL_NECRO_TUNING.bossMaxMinions >= 16,
      'Rival Necromancer bosses must command large undead hordes'
    );
    assert.ok(
      RIVAL_NECRO_TUNING.acolyteInitialHorde >= 8 && RIVAL_NECRO_TUNING.acolyteMaxMinions >= 10,
      'Rival Necromancer wave acolytes must also command larger undead hordes'
    );
    assert.equal(RIVAL_NECRO_TUNING.defaultSpellTier, 2);
    for (let i = 0; i < 8; i++) {
      assert.equal(
        pickRivalNecroSpell(i, 2).tier,
        2,
        'Empowered Rival Necromancers with maxTier=2 must consistently cast Tier II spells'
      );
    }

    // 35. Keyboard 1-4 / Numpad 1-4 direct spell quick-cast triggers
    assert.equal(resolveSpellNumberKeyIndex('Digit1'), 0);
    assert.equal(resolveSpellNumberKeyIndex('Digit2'), 1);
    assert.equal(resolveSpellNumberKeyIndex('Digit3'), 2);
    assert.equal(resolveSpellNumberKeyIndex('Digit4'), 3);
    assert.equal(resolveSpellNumberKeyIndex('Numpad1'), 0);
    assert.equal(resolveSpellNumberKeyIndex('Numpad4'), 3);
    assert.equal(resolveSpellNumberKeyIndex('Digit0'), null);
    assert.equal(resolveSpellNumberKeyIndex('Digit5'), null);
    assert.equal(resolveSpellNumberKeyIndex('KeyQ'), null);

    // Quick tap (even if released before poll) selects and immediately casts that spell
    assert.deepEqual(resolveDirectSpellTrigger(2, []), {
      directSpellIndex: 2,
      directSpellCast: true,
    });
    // Holding a number key continuously casts that spell
    assert.deepEqual(resolveDirectSpellTrigger(null, [0]), {
      directSpellIndex: 0,
      directSpellCast: true,
    });
    // Overlapping held keys prioritize the most recently pressed spell key
    assert.deepEqual(resolveDirectSpellTrigger(null, [0, 3]), {
      directSpellIndex: 3,
      directSpellCast: true,
    });
    // Fresh tap overrides an older held key on that frame
    assert.deepEqual(resolveDirectSpellTrigger(1, [0]), {
      directSpellIndex: 1,
      directSpellCast: true,
    });
    // Idle when neither tapped nor held
    assert.deepEqual(resolveDirectSpellTrigger(null, []), {
      directSpellIndex: null,
      directSpellCast: false,
    });
  });
});
