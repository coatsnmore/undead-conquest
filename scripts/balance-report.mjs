import { mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const root = process.cwd();
const outDir = resolve(root, '.tmp-balance');
mkdirSync(outDir, { recursive: true });

async function bundleTs(srcRel, outName) {
  const outFile = resolve(outDir, outName);
  await build({
    entryPoints: [resolve(root, srcRel)],
    bundle: true,
    platform: 'node',
    format: 'esm',
    external: ['three'],
    outfile: outFile,
  });
  return import(pathToFileURL(outFile).href);
}

try {
  const { SPELL_DEFS, SPELL_ORDER, UNIT_STATS } = await bundleTs('src/types.ts', 'types.mjs');
  const { computeCampaignWaveCounts } = await bundleTs('src/sim/waves.ts', 'waves.mjs');
  const { computeUnitScaling } = await bundleTs('src/sim/hordeRules.ts', 'rules.mjs');
  const { computeDifficultyScorecard } = await bundleTs('src/sim/balanceMetrics.ts', 'metrics.mjs');

  console.log('\n=== UNDEAD CONQUEST · BALANCE TELEMETRY REPORT ===\n');

  console.log('1) SPELL TIER PARITY (Base SpellPower = 1.0)');
  const spellRows = [];
  for (const id of SPELL_ORDER) {
    const def = SPELL_DEFS[id];
    def.tiers.forEach((t, idx) => {
      const bolts = t.bolts ?? 1;
      const singleHit =
        id === 'chain_lightning'
          ? Math.round(t.baseDamage * 1.55)
          : t.baseDamage * bolts;
      const singleDps = +(singleHit / t.cooldown).toFixed(1);
      const aoeTargets =
        id === 'magic_missile' ? bolts : id === 'chain_lightning' ? Math.min(5, t.maxBounces ?? 5) : 5;
      const aoeDps = +((t.baseDamage * aoeTargets) / t.cooldown).toFixed(1);
      const dmgPerMana = +(singleHit / t.manaCost).toFixed(2);
      spellRows.push({
        Spell: `${def.shortName} T${idx + 1}`,
        Dmg: bolts > 1 ? `${t.baseDamage}x${bolts}` : `${t.baseDamage}`,
        Mana: t.manaCost,
        CD: `${t.cooldown}s`,
        '1-Target DPS': singleDps,
        '5-Target DPS': aoeDps,
        'Dmg/Mana': dmgPerMana,
      });
    });
  }
  console.table(spellRows);

  console.log('2) HORDE & LIEUTENANT POWER HIERARCHY (Left -> Right)');
  const hordeOrder = [
    ['Basic Skeleton', 'skeleton', '66% base (wide pyramid)'],
    ['Skeletal Archer', 'skeleton_archer', '18% cap'],
    ['Skeletal Healer', 'skeleton_healer', '10% cap'],
    ['Armored Brute', 'skeleton_brute', '6% cap'],
    ['Pyre Cultist', 'apprentice_fire', 'Town (max 4)'],
    ['Frost Cultist', 'apprentice_ice', 'Town (max 4)'],
    ['Storm Cultist', 'apprentice_lightning', 'Town (max 4)'],
    ['Clay Golem', 'golem_clay', 'Foundry/Shop'],
    ['Blood Golem', 'golem_blood', 'Foundry'],
    ['Undead Fire Dragon', 'ally_dragon_fire', 'Dragon Harvest (max 2)'],
  ];
  console.table(
    hordeOrder.map(([label, key, source]) => {
      const s = UNIT_STATS[key];
      return {
        Unit: label,
        HP: s.maxHp,
        Armor: s.armor,
        DMG: s.damage,
        DPS: +(s.damage / s.attackCooldown).toFixed(1),
        Range: s.attackRange,
        Scale: s.scale,
        Distribution: source,
      };
    })
  );

  console.log('3) 10-REALM SCALING CURVE (Standard Tier 2 Town, Wave 3)');
  const realmRows = [];
  for (let r = 1; r <= 10; r++) {
    const calm = computeUnitScaling({
      faction: 'enemy',
      difficulty: 'standard',
      realmLevel: r,
      nodeTier: 2,
      royalGold: 20,
      isCampaign: true,
    });
    const bounty = computeUnitScaling({
      faction: 'enemy',
      difficulty: 'standard',
      realmLevel: r,
      nodeTier: 2,
      royalGold: 80,
      isCampaign: true,
    });
    const w = computeCampaignWaveCounts(2, 3, r, 20);
    const totalUnits = w.militia + w.knights + w.clerics + w.mages + w.archers + w.crossbowmen + w.giants;
    realmRows.push({
      Realm: r === 10 ? '10 (Omniking)' : `${r}`,
      'Enemy HP x': +calm.hpMult.toFixed(2),
      'Enemy DMG x': +calm.dmgMult.toFixed(2),
      'Bounty(75%+) HP x': +bounty.hpMult.toFixed(2),
      'Wave3 Total': totalUnits,
      'Mages/Giants': `${w.mages}M / ${w.giants}G`,
    });
  }
  console.table(realmRows);

  console.log('4) DIFFICULTY & RUN-TIME BALANCE SCORECARD (Easy 3-Town / Normal 5-Town / Hard 7-Town)');
  console.table(
    (['easy', 'standard', 'hard']).map((d) => {
      const sc = computeDifficultyScorecard(d);
      return {
        Difficulty: d.toUpperCase(),
        'Towns/Realm': sc.townsPerRealm,
        'Total Battles': sc.totalBattles,
        'R1 Threat': sc.realm1Threat,
        'R5 Threat': sc.realm5Threat,
        'R10 Threat': sc.realm10Threat,
        'Est. Wave TTK': `${sc.avgWaveTtkSec}s`,
        'Est. Full Run': `~${sc.estimatedRunMinutes} min`,
      };
    })
  );
} finally {
  rmSync(outDir, { recursive: true, force: true });
}
