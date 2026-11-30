# Agent Guide (`AGENTS.md`)

This repository is **Undead Conquest** (`necro-survival`), a 2.5D isometric dark-fantasy horde auto-battler built with **Vite + TypeScript + Three.js**.

---

## Required Context (Read Before Making Changes)
1. **[DECISIONS.md](./DECISIONS.md)** — **Source of truth** for architectural, gameplay, balance, input, visual, and UX decisions. Edit in place whenever a major decision changes.
2. **[necromancer_horde_auto_battler_spec.md](./necromancer_horde_auto_battler_spec.md)** — Original game design & technical specification.
3. **[ideas.md](./ideas.md)** — Executable backlog (`## Ideas`, `## Blocked`, `## Done`). For full backlog execution procedures, load the **`executable-backlog`** skill (`.agents/skills/executable-backlog/SKILL.md`).
4. **`.telemetry/events.jsonl`** *(generated during local dev playtests)* — Structured timestamped JSONL event stream (`run_start`, `battle_start`, `wave_spawn`, `special_event_trigger`, 5s `heartbeat`, `F8` `player_marker`, `boss_spawn`, `boss_kill`, `battle_end`, `reward_pick`, `shop_buy`, `talent_unlock`, `run_end`) written by the Vite dev server and summarized via `npm run telemetry:summary`.

---

## Commands (Software Factory Gates & 30-Second Build Budget)
* **30-Second Dev Build Budget (Hard Rule):** Keep the default dev verification loop (`npm run verify`) **strictly under 30 seconds** (currently ~1.4s via parallel runner). Never add slow headless browser runs or heavy E2E suites to `npm run verify`.
* `npm run dev` — Start Vite dev server (default `http://localhost:5173`, with live `/.telemetry/events.jsonl` sink).
* `npm run verify` — **Default fast quality gate (<30s, ~1.4s actual):** runs incremental TypeScript typecheck (`tsc --noEmit`), deterministic unit/invariant tests (`npm test`), and production Vite bundle (`vite build`) **in parallel** via `scripts/verify.mjs`. **Always run this after code edits.**
* `npm run verify:fast` — Sub-second inner loop (`tsc --noEmit && npm test`).
* `npm run verify:full` — **Complex verification (on instruction only):** runs `verify` + `smoke` HTTP preview check + `balance:report` telemetry tables. **Only run this when explicitly instructed by the user**; after major milestones or multi-item batches, proactively ask the user if they are ready for full verification.
* `npm test` — Fast deterministic invariant tests (`tests/invariants.test.ts`, `<150ms`).
* `npm run telemetry:summary` — Print a compact agent-readable digest of `.telemetry/events.jsonl` (battle durations, min HP %, OOM time, rewards, `F8` bookmarks).
* `npm run balance:report` — Print live Spell Tier parity, Horde Hierarchy, 10-Realm scaling, and Easy/Normal/Hard Run-Time Scorecard tables.
* `npm run smoke` — Fast production bundle & HTTP preview check (`scripts/smoke-test.mjs`, no browser overhead).
* `npm run version:patch` / `npm run version:minor` / `npm run version:major -- --confirm-major` — Atomically increment SemVer across both `package.json` and `src/version.ts` (`scripts/bump-version.mjs`). `major` refuses to run without explicit `--confirm-major` developer consent.

---

## Codebase Map
* `src/types.ts` — Shared types, `Difficulty` (`easy`/`standard`/`hard`), `TownTheme` (including `mountain`), `SpecialEventId`, `TalentId`, unit stats (`UNIT_STATS`), 3-tier spell definitions (`SPELL_DEFS`), campaign/region/atlas interfaces.
* `src/core/input.ts` — Unified Web Gamepad API + Keyboard/Mouse input manager, isometric 45° movement projection, multi-slot gamepad scanning, menu polling, `F8` playtest bookmark trigger, and focus/blur reset safety.
* `src/core/progression.ts` — Persistent 10-branch Talent Tree (max 3/branch, 30 pts total, Tier 3 Ultimates), 3-slot `localStorage` Save/Reset system, mid-run auto-save snapshots, and High-Score ledger.
* `src/core/telemetry.ts` — Structured JSONL gameplay event-stream logger posting to Vite's `/__telemetry` -> `.telemetry/events.jsonl` sink with manual `.jsonl` export.
* `src/art/voxelBuilder.ts` — Procedural flat-shaded 3D voxel-box miniature rigs (Necromancer, Skeleton variants, Cultist Apprentices, Golems, Undead Dragons, Defenders, Giants, Bears, Forest Squirrels, Rare Arcane Archmage, Elemental Dragons, Kings, Omniking, corpses, and outer town skyline props).
* `src/scene/arenaScene.ts` — Three.js orthographic isometric camera, smooth zoom & shake, dynamic themed environments (`neutral`, `mountain`, `forest`, `temple`, `fire`, `ice`, `lightning`, `omni`), monumental Castle backdrop (`isCastle`), unique Special Event 3D scenery, spotlight beacon, reticle, and bone shield ring.
* `src/sim/spatialHash.ts` — Uniform 2D Spatial Hash Grid (`cellSize = 2.5`).
* `src/sim/hordeRules.ts` — Pure testable rules: wide-pyramid skeleton hierarchy (`pickNextSkeletonKind`), 3-way Lone-Bear & Rogue Dragon target validity, Arcane Uprising betrayal targeting, difficulty & Royal Gold scaling/alerts, and boss dialogues.
* `src/sim/specialEvents.ts` — Special event metadata (`dragon_intrusion`, `arcane_uprising`, `forest_squirrels`), deterministic node assignment, and Uprising skeleton-selection rules.
* `src/sim/waves.ts` — Pure campaign & skirmish wave composition calculators (Easy/Normal/Hard + Royal Gold reinforcements).
* `src/sim/balanceMetrics.ts` — Pure mathematical difficulty balance function (`computeWaveThreatMetrics`, `computeDifficultyScorecard`) measuring Effective HP, DPS, Threat Index, Wave TTK, and estimated run time.
* `src/sim/vfx.ts` — Procedural 3D particle bursts, shockwave rings, fire pillars, ice spires, lightning arcs, and floating combat text (`VfxSystem`).
* `src/sim/hazards.ts` — Telegraphed AoEs and thematic town environmental hazards (`HazardSystem`).
* `src/sim/audio.ts` — Procedural Web Audio SFX synthesizer (including special event cues) + theme- & intensity-dynamic dark-fantasy music (`title` / `battle` / `miniboss` / `boss`).
* `src/sim/engine.ts` — Core combat simulation loop orchestrating horde AI, spells, Special Events, Talent Tree Ultimates, crits, corpses, lieutenants, cutscenes, telemetry heartbeats, and HUD snapshots.
* `src/campaign/mapGen.ts` — 10-Realm branching Atlas, 3/5/7-tier Region maps (Easy/Normal/Hard), Mountain towns, labeled Special Events, town/dragon-egg/dragon-choice/king rewards, and Dark Market shop inventory.
* `src/ui/hud.ts` — *Diablo II*-inspired gothic HUD (Life Orb with Bone Shield indicator, Mana Orb, Spell hotbar, Boss bar, Royal Gold Pool warnings, Stolen Gold, Lieutenants roster).
* `src/ui/overlays.ts` — Simplified carved-gravestone Title Screen (3-slot save selector, glowing Easy/Normal/Hard buttons, animated elemental typography), Talent Tree, Region Map (with special event badges), Atlas of Realms, Dark Market Shop, simplified gravestone Pause Menu (3D King portrait, Save/Load, Export Telemetry, animated elemental items), Dragon Choice / Rewards (`1/2/3` hotkeys), Victory, and Death Run Chronicles.
* `src/ui/kingPortrait.ts` — Standalone Three.js WebGL closeup bust renderer for the Pause Menu (must always be disposed on overlay close).
* `src/main.ts` — Application entry point wiring scene, input, progression store, telemetry, engine, HUD, overlays, pause toggle, and main animation loop.
* `tests/invariants.test.ts` — Automated gameplay, difficulty-balance, and progression invariant test suite.

---

## Invariants & Guardrails (Do Not Break)
Refer to **[DECISIONS.md](./DECISIONS.md)** for full rationale; key non-negotiables:
1. **Zero External Assets:** Keep visuals, textures, and audio procedural (flat-shaded Three.js geometry, Canvas textures, Web Audio API) unless explicitly requested.
2. **Spatial Hash Order & AoE Hitboxes:** Always rebuild `SpatialHashGrid` at the start of the active combat frame *before* player spells execute, and include `target.radius` in circular AoE hit checks.
3. **Input & Focus Hygiene:** Preserve `input.resetAll()` on blur/visibility/transitions, `tabindex="-1"` + `.blur()` on HUD buttons, multi-slot gamepad scanning, menu gamepad polling, and the `350ms` modal accidental-click guard.
4. **Controls Consistency:** Keep Teleport on `RMB`/`RB`, Bone Shield on `MMB`/`Shift`/`LT`, and Pause on `Escape`/`P`/`Start`, with HUD labels synced between KB+Mouse and Gamepad modes.
5. **Progression & Difficulty Rules:** Keep Easy = 3 towns/realm, Normal = 5 towns/realm, Hard = 7 towns/realm, Realm 1–2 Tier 0 `neutral` followed by magical themes, guaranteed thematic rewards, Dragon Harvest vs. Rare Reward choice, 3-slot `localStorage` saves, and the 10-Realm Atlas ending in `omniking`.
6. **WebGL Resource Cleanup:** Auxiliary renderers (like `KingPortraitRenderer`) must cancel `requestAnimationFrame` and call `.dispose()` on close.
7. **Fast Build Budget (<30s):** Keep `npm run verify` fast (<30s, no browser automation). Run `npm run verify:full` only on user instruction, and ask the user occasionally after major milestones if they want a full verification pass.
8. **Defer Open Loops (`## Blocked`):** Never guess, stall, or push through blocked/ambiguous items, sensitive tool approvals, or risky security/complexity changes—defer them to `## Blocked` in [ideas.md](./ideas.md) for developer review and flag them in your reply.
9. **Semantic Auto-Versioning & MAJOR Consent (`scripts/bump-version.mjs`):** Automatically increment the game version (`package.json` + `src/version.ts`) with every completed backlog idea or significant change:
   * **`PATCH` (`npm run version:patch`):** Minimum bump for every resolved idea, bug fix, balance tweak, or polish change.
   * **`MINOR` (`npm run version:minor`):** New gameplay features, systems, content additions, or agent-factory tooling.
   * **`MAJOR` (`npm run version:major -- --confirm-major`):** Game engine or core mechanic overhauls. **MAJOR upgrades MUST obtain explicit developer consent first** — never run `--confirm-major` unprompted; ask the developer or defer to `## Blocked` in [ideas.md](./ideas.md).

---

## Definition of Done
Before finishing any feature, fix, or balance change:
1. Auto-increment the version (`npm run version:patch` for every resolved idea/fix/tweak, `npm run version:minor` for new features; obtain developer consent before any `MAJOR` overhaul via `npm run version:major -- --confirm-major`).
2. Run `npm run verify` (`tsc --noEmit && npm test && vite build`, `<30s`) and confirm zero errors and all tests passing. (Do **not** auto-run `npm run verify:full` unless asked; after big milestones, ask the user if they're ready for full verification.)
3. Update affected sections of **[DECISIONS.md](./DECISIONS.md)** in place (capture *why*, current truth only).
4. Move completed items from `## Ideas` to the top of `## Done` in **[ideas.md](./ideas.md)** (and record any deferred open loops under `## Blocked`).
5. For multi-item backlog runs, create clean atomic Git checkpoints per verified item when Git writes are permitted (see `.agents/skills/executable-backlog/SKILL.md`).
