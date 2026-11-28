import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const targetPath = resolve(process.cwd(), process.argv[2] ?? '.telemetry/events.jsonl');

function printEmptyGuide() {
  console.log(`No telemetry events found at: ${targetPath}`);
  console.log('');
  console.log('How to generate live playtest telemetry:');
  console.log('  1. Run `npm run dev` to start the Vite dev server.');
  console.log('  2. Play a run — gameplay events stream automatically to `.telemetry/events.jsonl`.');
  console.log('  3. Press `F8` during combat to drop a `player_marker` bookmark at notable moments.');
  console.log('  4. Re-run `npm run telemetry:summary` (or pass a custom `.jsonl` path) to inspect.');
}

function fmtTime(sec) {
  if (typeof sec !== 'number' || Number.isNaN(sec) || sec < 0) return '0:00';
  const total = Math.round(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

function num(val) {
  return typeof val === 'number' && Number.isFinite(val) ? val : null;
}

if (!existsSync(targetPath)) {
  printEmptyGuide();
  process.exit(0);
}

const raw = readFileSync(targetPath, 'utf8');
const lines = raw.split(/\r?\n/).filter((l) => l.trim().length > 0);
if (lines.length === 0) {
  printEmptyGuide();
  process.exit(0);
}

const events = [];
let skippedLines = 0;

for (const line of lines) {
  try {
    const parsed = JSON.parse(line);
    if (parsed && typeof parsed === 'object' && typeof parsed.event === 'string') {
      events.push(parsed);
    } else {
      skippedLines++;
    }
  } catch {
    skippedLines++;
  }
}

if (events.length === 0) {
  printEmptyGuide();
  process.exit(0);
}

// Group events by runId while preserving first-seen run order
const runOrder = [];
const runMap = new Map();
for (const ev of events) {
  const rid = typeof ev.runId === 'string' && ev.runId ? ev.runId : 'unknown_run';
  if (!runMap.has(rid)) {
    runMap.set(rid, []);
    runOrder.push(rid);
  }
  runMap.get(rid).push(ev);
}

function analyzeRun(runId, runEvents) {
  const startEv = runEvents.find((e) => e.event === 'run_start');
  const endEv = [...runEvents].reverse().find((e) => e.event === 'run_end');

  let mode = startEv?.data?.mode ?? 'campaign';
  let difficulty = startEv?.data?.difficulty ?? 'unknown';
  let maxRealm = num(startEv?.data?.realmLevel) ?? 1;
  let maxTSec = 0;

  const battles = [];
  let activeBattle = null;

  const spellCountsFromEvents = new Map();
  const spellCountsFromSnapshots = new Map();
  let hasSpellEvents = false;

  const rewards = [];
  const purchases = [];
  const talents = [];
  const markers = [];

  function ensureBattle(ev) {
    if (!activeBattle) {
      activeBattle = {
        index: battles.length + 1,
        nodeId: ev.data?.nodeId ?? 'unknown',
        nodeName: ev.data?.nodeName ?? ev.data?.nodeId ?? 'Unknown Battle',
        nodeType: ev.data?.nodeType ?? 'town',
        theme: ev.data?.theme ?? 'unknown',
        realmLevel: num(ev.data?.realmLevel) ?? maxRealm,
        specialEvent: ev.data?.specialEvent ?? null,
        startTSec: num(ev.tSec) ?? 0,
        endTSec: null,
        durationSec: null,
        outcome: 'in_progress',
        minHpPct: null,
        endHpPct: null,
        oomSec: null,
        oomTicksSec: 0,
        wavesCleared: 0,
        totalWaves: null,
        bossName: null,
        bossKillSec: null,
        kills: null,
        latestSpellSnapshot: null,
      };
      battles.push(activeBattle);
    }
    return activeBattle;
  }

  function recordMinHp(battle, val) {
    const n = num(val);
    if (n === null) return;
    if (battle.minHpPct === null || n < battle.minHpPct) {
      battle.minHpPct = Math.round(n);
    }
  }

  function addSpellCounts(targetMap, obj) {
    if (!obj || typeof obj !== 'object') return;
    for (const [k, v] of Object.entries(obj)) {
      const n = num(v);
      if (n !== null && n > 0) {
        targetMap.set(k, (targetMap.get(k) ?? 0) + n);
      }
    }
  }

  for (const ev of runEvents) {
    const d = ev.data && typeof ev.data === 'object' ? ev.data : {};
    const tSec = num(ev.tSec);
    if (tSec !== null && tSec > maxTSec) maxTSec = tSec;

    const rLvl = num(d.realmLevel);
    if (rLvl !== null && rLvl > maxRealm) maxRealm = rLvl;
    if (typeof d.difficulty === 'string' && difficulty === 'unknown') difficulty = d.difficulty;
    if (typeof d.mode === 'string' && !startEv) mode = d.mode;

    switch (ev.event) {
      case 'battle_start': {
        activeBattle = {
          index: battles.length + 1,
          nodeId: d.nodeId ?? 'unknown',
          nodeName: d.nodeName ?? d.nodeId ?? 'Unknown Battle',
          nodeType: d.nodeType ?? 'town',
          theme: d.theme ?? 'unknown',
          realmLevel: rLvl ?? maxRealm,
          specialEvent: d.specialEvent ?? null,
          startTSec: tSec ?? 0,
          endTSec: null,
          durationSec: null,
          outcome: 'in_progress',
          minHpPct: 100,
          endHpPct: null,
          oomSec: null,
          oomTicksSec: 0,
          wavesCleared: 0,
          totalWaves: null,
          bossName: null,
          bossKillSec: null,
          kills: null,
          latestSpellSnapshot: null,
        };
        battles.push(activeBattle);
        break;
      }

      case 'special_event': {
        const b = ensureBattle(ev);
        b.specialEvent = d.specialEvent ?? d.id ?? d.type ?? d.name ?? b.specialEvent;
        break;
      }

      case 'wave_spawn': {
        const b = ensureBattle(ev);
        const wi = num(d.waveIndex);
        const tw = num(d.totalWaves);
        if (wi !== null && wi > b.wavesCleared) b.wavesCleared = wi;
        if (tw !== null) b.totalWaves = tw;
        break;
      }

      case 'battle_heartbeat':
      case 'heartbeat': {
        const b = ensureBattle(ev);
        recordMinHp(b, d.minHpPct ?? d.hpPct ?? d.playerHpPct);
        const oomVal = num(d.oomSec ?? d.oomSeconds);
        if (oomVal !== null) {
          b.oomSec = Math.max(b.oomSec ?? 0, oomVal);
        } else if (d.isOom === true) {
          b.oomTicksSec += num(d.intervalSec) ?? 2;
        }
        if (d.spellCasts && typeof d.spellCasts === 'object') {
          b.latestSpellSnapshot = d.spellCasts;
        }
        break;
      }

      case 'spell_cast': {
        const sid = d.spellId ?? d.spell ?? d.id;
        if (typeof sid === 'string') {
          hasSpellEvents = true;
          spellCountsFromEvents.set(sid, (spellCountsFromEvents.get(sid) ?? 0) + 1);
        }
        break;
      }

      case 'boss_spawn': {
        const b = ensureBattle(ev);
        if (typeof d.bossName === 'string') b.bossName = d.bossName;
        else if (typeof d.bossKind === 'string' && !b.bossName) b.bossName = d.bossKind;
        break;
      }

      case 'boss_kill': {
        const b = ensureBattle(ev);
        if (typeof d.bossName === 'string') b.bossName = d.bossName;
        const ttk = num(d.timeToKillSec);
        if (ttk !== null) b.bossKillSec = ttk;
        break;
      }

      case 'battle_end': {
        const b = ensureBattle(ev);
        b.endTSec = tSec ?? b.startTSec;
        b.durationSec = num(d.durationSec) ?? +(Math.max(0, b.endTSec - b.startTSec)).toFixed(1);
        b.outcome = typeof d.outcome === 'string' ? d.outcome : 'victory';
        if (typeof d.specialEvent === 'string' && !b.specialEvent) b.specialEvent = d.specialEvent;
        recordMinHp(b, d.minHpPct);
        recordMinHp(b, d.playerHpPct ?? d.hpPct);
        const endHp = num(d.playerHpPct ?? d.hpPct);
        if (endHp !== null) b.endHpPct = Math.round(endHp);
        const oomVal = num(d.oomSec ?? d.oomSeconds);
        if (oomVal !== null) b.oomSec = oomVal;
        const k = num(d.kills);
        if (k !== null) b.kills = k;
        if (b.outcome === 'victory' && b.totalWaves !== null && b.wavesCleared < b.totalWaves) {
          b.wavesCleared = b.totalWaves;
        }
        if (d.spellCasts && typeof d.spellCasts === 'object') {
          b.latestSpellSnapshot = d.spellCasts;
        }
        activeBattle = null;
        break;
      }

      case 'reward_pick': {
        rewards.push({
          title: d.title ?? d.id ?? 'Reward',
          isKingReward: Boolean(d.isKingReward),
          tSec: tSec ?? 0,
        });
        break;
      }

      case 'shop_buy': {
        purchases.push({
          id: d.title ?? d.id ?? 'Item',
          cost: num(d.cost) ?? 0,
          tSec: tSec ?? 0,
        });
        break;
      }

      case 'talent_unlock': {
        talents.push({
          talentId: d.talentId ?? 'unknown',
          newRank: num(d.newRank),
          tSec: tSec ?? 0,
        });
        break;
      }

      case 'player_marker': {
        markers.push({
          ts: ev.ts ?? '',
          tSec: tSec ?? 0,
          data: d,
        });
        break;
      }

      case 'run_end': {
        if (activeBattle && activeBattle.outcome === 'in_progress') {
          activeBattle.outcome = d.outcome === 'defeat' ? 'defeat' : activeBattle.outcome;
          activeBattle.endTSec = tSec ?? activeBattle.startTSec;
          activeBattle.durationSec = +(Math.max(0, activeBattle.endTSec - activeBattle.startTSec)).toFixed(1);
          if (d.outcome === 'defeat') recordMinHp(activeBattle, 0);
        }
        break;
      }

      default:
        break;
    }
  }

  // Aggregate spell casts across battles if not tracked individually by spell_cast events
  if (!hasSpellEvents) {
    for (const b of battles) {
      if (b.latestSpellSnapshot) {
        addSpellCounts(spellCountsFromSnapshots, b.latestSpellSnapshot);
      }
    }
    if (spellCountsFromSnapshots.size === 0 && endEv?.data?.spellCasts) {
      addSpellCounts(spellCountsFromSnapshots, endEv.data.spellCasts);
    }
  }
  const spellCounts = hasSpellEvents ? spellCountsFromEvents : spellCountsFromSnapshots;

  // Duration calculation
  let durationSec = num(endEv?.data?.runTimeSeconds) ?? maxTSec;
  if (durationSec === 0 && runEvents.length >= 2) {
    const firstMs = Date.parse(runEvents[0].ts);
    const lastMs = Date.parse(runEvents[runEvents.length - 1].ts);
    if (Number.isFinite(firstMs) && Number.isFinite(lastMs) && lastMs > firstMs) {
      durationSec = (lastMs - firstMs) / 1000;
    }
  }

  const outcome = typeof endEv?.data?.outcome === 'string' ? endEv.data.outcome : 'in_progress';
  const defeatReason = typeof endEv?.data?.reason === 'string' ? endEv.data.reason : null;
  const score = num(endEv?.data?.score);
  const kingsSlain = num(endEv?.data?.kingsSlain);
  const totalKills = num(endEv?.data?.totalKills);

  return {
    runId,
    mode,
    difficulty,
    durationSec,
    outcome,
    defeatReason,
    score,
    maxRealm,
    kingsSlain,
    totalKills,
    eventCount: runEvents.length,
    battles,
    spellCounts,
    rewards,
    purchases,
    talents,
    markers,
  };
}

const summaries = runOrder.map((rid) => analyzeRun(rid, runMap.get(rid)));

console.log(`=== Undead Conquest Telemetry Digest ===`);
console.log(`Source: ${targetPath} (${events.length} events across ${summaries.length} run(s)${skippedLines ? `, ${skippedLines} malformed line(s) skipped` : ''})`);

if (summaries.length > 1) {
  console.log('\nRecent Runs:');
  console.log('  Run ID                 | Mode/Diff       | Time  | Outcome     | Realm | Battles | Events');
  console.log('  -----------------------+-----------------+-------+-------------+-------+---------+-------');
  for (const s of summaries.slice(-10)) {
    const modeDiff = `${s.mode}/${s.difficulty}`.slice(0, 15).padEnd(15);
    const idCol = s.runId.slice(0, 22).padEnd(22);
    const timeCol = fmtTime(s.durationSec).padStart(5);
    const outCol = s.outcome.slice(0, 11).padEnd(11);
    const realmCol = String(s.maxRealm).padStart(5);
    const bCol = String(s.battles.length).padStart(7);
    const evCol = String(s.eventCount).padStart(6);
    console.log(`  ${idCol} | ${modeDiff} | ${timeCol} | ${outCol} | ${realmCol} | ${bCol} | ${evCol}`);
  }
}

const latest = summaries[summaries.length - 1];
console.log(`\nLatest Run: ${latest.runId}`);
const headerParts = [
  `Mode: ${latest.mode}`,
  `Difficulty: ${latest.difficulty}`,
  `Duration: ${fmtTime(latest.durationSec)}`,
  `Outcome: ${latest.outcome}${latest.defeatReason ? ` (${latest.defeatReason})` : ''}`,
  `Max Realm: ${latest.maxRealm}`,
  `Battles: ${latest.battles.length}`,
];
if (latest.kingsSlain !== null) headerParts.push(`Kings Slain: ${latest.kingsSlain}`);
if (latest.totalKills !== null) headerParts.push(`Kills: ${latest.totalKills}`);
if (latest.score !== null) headerParts.push(`Score: ${latest.score}`);
console.log(`  ${headerParts.join(' | ')}`);

// Per-battle breakdown
console.log('\nPer-Battle Breakdown:');
if (latest.battles.length === 0) {
  console.log('  (no battles recorded yet)');
} else {
  for (const b of latest.battles) {
    const dur = b.durationSec !== null ? `${b.durationSec.toFixed(1)}s` : `${Math.max(0, latest.durationSec - b.startTSec).toFixed(1)}s*`;
    const eventTag = b.specialEvent ? ` [${b.specialEvent}]` : '';
    const hpStr = b.minHpPct !== null ? `minHP=${b.minHpPct}%` : 'minHP=n/a';
    const oomVal = b.oomSec !== null ? b.oomSec : (b.oomTicksSec > 0 ? b.oomTicksSec : null);
    const oomStr = oomVal !== null ? ` OOM=${oomVal.toFixed(1)}s` : '';
    const waveStr = b.totalWaves !== null ? `waves=${b.wavesCleared}/${b.totalWaves}` : `waves=${b.wavesCleared}`;
    const bossStr = b.bossKillSec !== null
      ? `bossTTK=${b.bossKillSec.toFixed(1)}s${b.bossName ? ` (${b.bossName})` : ''}`
      : (b.bossName ? `boss=${b.bossName} (alive)` : 'boss=n/a');
    console.log(
      `  #${b.index} R${b.realmLevel} ${b.nodeName} (${b.theme})${eventTag} -> ${b.outcome} | ${dur} | ${hpStr}${oomStr} | ${waveStr} | ${bossStr}`
    );
  }
}

// Spell usage
if (latest.spellCounts.size > 0) {
  const totalCasts = [...latest.spellCounts.values()].reduce((a, b) => a + b, 0);
  const sorted = [...latest.spellCounts.entries()].sort((a, b) => b[1] - a[1]);
  console.log(`\nSpell Usage (${totalCasts} total casts):`);
  for (const [spell, count] of sorted) {
    const pct = totalCasts > 0 ? ((count / totalCasts) * 100).toFixed(1) : '0.0';
    console.log(`  - ${spell}: ${count} (${pct}%)`);
  }
}

// Rewards, shop, talents
if (latest.rewards.length > 0) {
  console.log(`\nRewards Picked (${latest.rewards.length}):`);
  for (const r of latest.rewards) {
    console.log(`  - [${fmtTime(r.tSec)}] ${r.title}${r.isKingReward ? ' (King Reward)' : ''}`);
  }
}

if (latest.purchases.length > 0) {
  const totalSpent = latest.purchases.reduce((sum, p) => sum + p.cost, 0);
  console.log(`\nShop Purchases (${latest.purchases.length}, ${totalSpent}g spent):`);
  for (const p of latest.purchases) {
    console.log(`  - [${fmtTime(p.tSec)}] ${p.id} (${p.cost}g)`);
  }
}

if (latest.talents.length > 0) {
  console.log(`\nTalents Unlocked (${latest.talents.length}):`);
  for (const t of latest.talents) {
    const rankStr = t.newRank !== null ? ` -> Rank ${t.newRank}` : '';
    console.log(`  - [${fmtTime(t.tSec)}] ${t.talentId}${rankStr}`);
  }
}

// Player F8 bookmarks
if (latest.markers.length > 0) {
  console.log(`\nPlayer Bookmarks [F8] (${latest.markers.length}):`);
  for (const m of latest.markers) {
    const ctxPairs = Object.entries(m.data)
      .filter(([, v]) => v !== undefined && v !== null && v !== '')
      .map(([k, v]) => `${k}=${typeof v === 'object' ? JSON.stringify(v) : String(v)}`);
    console.log(`  - ${m.ts} (t=${fmtTime(m.tSec)} / ${m.tSec}s) ${ctxPairs.length ? ctxPairs.join(' ') : '(no context)'}`);
  }
}
