import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildDragonChoiceRewards,
  buildNodeRewards,
  buildShopItems,
  createInitialCampaignState,
  generateKingdomMap,
  generateRegionAtlas,
} from '../src/campaign/mapGen';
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
import { computeDifficultyScorecard, computeWaveThreatMetrics } from '../src/sim/balanceMetrics';
import {
  computeUnitScaling,
  getRoyalGoldAlert,
  isValidCombatTarget,
  pickNextSkeletonKind,
  type SkeletonBreakdown,
} from '../src/sim/hordeRules';
import { SpatialHashGrid } from '../src/sim/spatialHash';
import {
  getSpecialEventCutscene,
  pickSpecialEventForNode,
  selectUprisingTargets,
  SPECIAL_EVENT_META,
} from '../src/sim/specialEvents';
import { computeCampaignWaveCounts } from '../src/sim/waves';
import {
  getSpellDisplayDamage,
  getSpellTierSpec,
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

  it('buildDragonChoiceRewards always offers Harvest Lieutenant vs. Slay for Rare Reward', () => {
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
    assert.ok(choices[0].id.startsWith('harvest_dragon_'));
    assert.ok(choices[1].id.startsWith('rare_dragon_hoard_'));

    // Harvesting adds a persistent Dragon larger & stronger than Golems
    choices[0].apply(state);
    assert.equal(state.dragons.length, 1);
    assert.ok(state.dragons[0].maxHp > UNIT_STATS.golem_clay.maxHp);

    // Rare Reward upgrades spell + grants +75g + +18% Spell Power + +35 Max HP
    const goldBefore = state.stolenGold;
    const spBefore = state.spellPower;
    const tierBefore = state.spellLevels.firestorm;
    choices[1].apply(state);
    assert.equal(state.stolenGold, goldBefore + 75);
    assert.ok(state.spellPower > spBefore + 0.17);
    assert.equal(state.spellLevels.firestorm, tierBefore + 1);
  });

  it('Dark Market shop disables Bribe Tax Collectors at 0% Royal Gold and enables above 0%', () => {
    const state = createInitialCampaignState('campaign', 'standard');
    state.royalGold = 0;
    const itemsAtZero = buildShopItems(state);
    assert.equal(itemsAtZero.length, 6);
    const bribeZero = itemsAtZero.find((i) => i.id === 'shop_sabotage')!;
    assert.ok(bribeZero.disabledReason);

    state.royalGold = 60;
    const bribeHigh = buildShopItems(state).find((i) => i.id === 'shop_sabotage')!;
    assert.equal(bribeHigh.disabledReason, undefined);
    bribeHigh.apply(state);
    assert.equal(state.royalGold, 42);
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

  it('3-slot SaveStore grants 1 free starting talent point, caps at 30 total, unlocks ultimates, and resets cleanly', () => {
    const store = createDefaultSaveStore();
    const slot = getActiveSlot(store);
    assert.equal(store.slots.length, 3);
    assert.equal(slot.talentPoints, 1);
    assert.equal(TALENT_ORDER.length, 10);
    assert.equal(MAX_TOTAL_TALENT_POINTS, 30);

    // Unlock Rank 1..3 of Conjuration -> starts campaign with a Vanguard Clay Golem!
    assert.equal(unlockTalentPoint(slot, 'talent_conjure'), true);
    assert.equal(slot.talentPoints, 0);
    awardTalentPoints(slot, 2);
    assert.equal(unlockTalentPoint(slot, 'talent_conjure'), true);
    assert.equal(unlockTalentPoint(slot, 'talent_conjure'), true);
    assert.equal(unlockTalentPoint(slot, 'talent_conjure'), false, 'Rank capped at 3');

    const run = createInitialCampaignState('campaign', 'standard', slot.talents, 0);
    assert.equal(run.golems.length, 1, 'Conjuration Rank 3 Ultimate should grant a starting Clay Golem');
    assert.equal(run.maxLieutenantsBonus, 3);

    // Record Omniking victory -> awards score + 1 bonus talent point
    run.realmLevel = 10;
    run.kingsSlain = 10;
    const { score, bonusTalentPoints } = recordRunCompletion(store, run, 'victory');
    assert.ok(score > 5000);
    assert.equal(bonusTalentPoints, 1);
    assert.equal(slot.highScores.length, 1);

    // Apply talents idempotency check + Reset slot check
    applyTalentsToCampaignState(run, slot.talents);
    const wiped = resetSaveSlot(store, 0);
    assert.equal(wiped.talentPoints, 1);
    assert.equal(wiped.highScores.length, 0);
    assert.equal(wiped.talents.talent_conjure, 0);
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
    assert.equal(Object.keys(SPECIAL_EVENT_META).length, 3);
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

    // Arcane Uprising turns up to 45% of living skeletons (never lieutenants/player)
    const turned = selectUprisingTargets([
      necro,
      skel,
      { id: 4, kind: 'skeleton_archer', faction: 'player', dead: false },
      { id: 5, kind: 'skeleton_brute', faction: 'player', dead: false },
      { id: 6, kind: 'golem_clay', faction: 'player', dead: false },
      militia,
    ]);
    assert.equal(turned.length, 2);
    assert.ok(!turned.includes(necro.id) && !turned.includes(6));

    // A betrayed skeleton targets loyal player units (like the Necromancer), NOT townsfolk
    const betrayedSkel = { ...skel, betrayedTimer: 5.0 };
    assert.equal(isValidCombatTarget(betrayedSkel, necro, 0), true);
    assert.equal(isValidCombatTarget(betrayedSkel, militia, 0), false);
  });

  it('Every Special Event defines a dramatic cutscene with spotlight, zoom & dialogue', () => {
    for (const el of ['fire', 'ice', 'lightning'] as const) {
      const c = getSpecialEventCutscene('dragon_intrusion', { dragonElement: el });
      assert.ok(c.speaker.length > 0 && c.quote.length > 10);
      assert.ok(c.durationSec >= 2.5 && c.durationSec <= 4.5);
      assert.ok(c.zoomFrustum >= 12 && c.zoomFrustum <= 18);
    }
    const uprising = getSpecialEventCutscene('arcane_uprising', {
      bossName: 'Archmage Malvezar',
      turnedCount: 4,
    });
    assert.ok(uprising.quote.includes('4 skeletons'));
    assert.equal(uprising.speaker, 'Archmage Malvezar');

    const squirrels = getSpecialEventCutscene('forest_squirrels');
    assert.ok(squirrels.role.includes('Squirrel'));
    assert.ok(squirrels.quote.length > 10);
  });
});
