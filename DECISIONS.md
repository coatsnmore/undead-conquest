# Architectural & Game Design Decisions (`DECISIONS.md`)

This document records the technical, gameplay, visual, balance, and UX decisions made while building **Undead Conquest** (`necro-survival`). Future changes should stay consistent with these decisions unless intentionally revisiting them.

---

## 1. Tech Stack & Asset Philosophy
* **Core Stack:** Vite 6 + TypeScript (`strict: true`) + Three.js.
* **Zero External Assets:** All 3D models, ground textures, particles, UI styling, and audio/music are generated procedurally in code (Canvas textures, flat-shaded Three.js primitives, CSS serif typography, Web Audio API). Do not introduce raster sprite sheets or external audio/font files unless explicitly requested.
* **Inline Favicon:** Served as an inline SVG data URI in `index.html` to eliminate `/favicon.ico` 404 console noise.
* **Licensing:** Open-for-Consumption, No-Extension license ([LICENSE.md](./LICENSE.md), `package.json`: `"SEE LICENSE IN LICENSE.md"`); anyone may play the hosted build or clone/build/run the unmodified game locally for personal play and study, while extensions, modifications, derivative works, redistribution, AI training, and commercial use are prohibited without written authorization.
* **Licensing:** Open-for-Consumption, No-Extension license ([LICENSE.md](./LICENSE.md), `package.json`: `"SEE LICENSE IN LICENSE.md"`); anyone may play the hosted build or clone/build/run the unmodified game locally for personal play and study, while extensions, modifications, derivative works, redistribution, AI training, and commercial use are prohibited without written authorization.
* **GitHub Pages (`dist/`) Hosting:** `vite.config.ts` uses `base: './'` for relative asset paths so the compiled playable game in `dist/` deploys cleanly under any GitHub Pages subpath (`https://<user>.github.io/<repo>/`) via `.github/workflows/deploy-pages.yml` (`actions/upload-pages-artifact` on `dist/` + `dist/.nojekyll`, disabling Jekyll); dev-only `/__telemetry` POSTs are gated behind `import.meta.env.DEV` so production Pages builds produce zero 404 console noise while keeping manual `.jsonl` export functional.

---

## 2. Visual Direction, Camera & Arena Environment
* **Aesthetic:** Gritty dark-fantasy inspired by *Diablo II* — muted stone/earth/bone palettes, stark rim lighting, flat-shaded modular voxel-box miniatures (`src/art/voxelBuilder.ts`).
* **Camera:** Orthographic Three.js isometric camera (`frustumSize = 25.5` default) smoothly damped to follow the player, with dynamic zoom transitions (`13.5`–`14.0`) for cutscenes and subtle screen shake on heavy impacts (`src/scene/arenaScene.ts`).
* **Expanded Arena & Skyline:**
  * Playable circular arena radius is **`32`** (`185×185` ground plane, `46` directional shadow frustum).
  * Two concentric rings of dark-fantasy structures surround the arena outside the playable boundary (gothic half-timbered houses with lit windows, watchtowers, mausoleums, ruined archways, iron fences, gravestones, trees, and flickering braziers).
  * **King's Castle Backdrop (`isCastle = true`):** Castle battles spawn colossal `14–18` unit tall castle keeps, cathedral spires, gatehouse turrets, high crenelated curtain walls, glowing lancet windows, and royal banners behind the arena.
* **Dynamic Town & Elemental Themes (`ArenaTheme` / `TownTheme`):**
  * `neutral`: Non-magical rustic village (worn cobbles, wooden market stalls, hay bales, split-rail fences). Always used for the **first town (Tier 0) of Realm Levels 1 & 2**; all subsequent towns in a region are magical.
  * `mountain`: Alpine granite town ringed by snow-capped voxel mountain peaks, stone mine archways, frost-dusted pines, glowing ore veins, cool slate lighting, and drifting alpine snow. Rewards parallel base towns (Granite Ossuary, Fortified Aegis, Mana/Apprentices).
  * `forest`: Woodland moss/earth floor, 46 dense voxel conifer & oak trees, mossy boulders, drifting green fireflies.
  * `temple`: Carved amethyst-obsidian tiles, glowing floor **hexagram / Star-of-Hex** symbols, 10 stone altars topped with open glowing spellbooks, stacked tomes, and alternating floating spinning arcane crystals / levitating open grimoires, ringed by 14 towering gothic bookshelves packed with leather-bound books & scroll pedestals, plus rising purple motes.
  * `fire`: Scorched volcanic stone with ember seams, smoky amber lighting, **36 flickering voxel flame pillars + lava band** encircling the arena, rising embers.
  * `ice`: Glossy crystalline frozen **ice arena** (`roughness: 0.36`, reflective ice patches), 26 jagged translucent glacier shards around the rim, falling 3D snow.
  * `lightning`: Storm-slick slate floor, indigo fog, **14 hovering layered dark voxel storm clouds** orbiting the upper sky perimeter, periodic cloud flashes & jagged sky-to-edge lightning strikes.
  * `omni`: Celestial obsidian-and-gold throne combining fire pillars, ice shards, and hovering storm clouds for the Level 10 Omniking battle.
* **Fiery Title & Victory Backdrop:** Title Screen runs a live 3D isometric diorama ringed with 12 flickering voxel fire pillars + warm firelight + rising 3D embers, layered beneath animated CSS flame waves and sparks.

---

## 3. Controls & Input Engineering (`src/core/input.ts`)
* **Primary + Fallback:** Unified Web Gamepad API (Primary) with seamless Keyboard + Mouse fallback. All directional movement vectors are rotated 45° to align naturally with the isometric camera axes.
* **Action Bindings:**
  * **Move:** `WASD` / Arrow Keys / Left Analog Stick.
  * **Aim Reticle:** Mouse ground-plane raycast (`22m` max reach) / Right Analog Stick (`15m` max reach).
  * **Cast Active Spell:** `LMB` / Right Trigger (`RT`).
  * **Shadow Teleport (Blink):** `RMB` / Right Bumper (`RB`) — blinks up to `11.5m` toward reticle (`14` Mana, `2.4s` cooldown, `0.35s` blink i-frames).
  * **Bone Shield:** Middle Mouse Button (`MMB`, with `preventDefault` to suppress browser auto-scroll) / `Shift` (keyboard fallback) / Left Trigger (`LT`).
  * **Corpse Explosion:** `Space` / `A` / `X`.
  * **Recall Horde:** `R` / `B`.
  * **Toggle Horde Stance:** `Tab` / `G` / `F` / `D-Pad`.
  * **Cycle / Select Spells:** `1–4` / `Q` & `E` / Mouse Wheel / `LB` (next) & `Y` (prev).
  * **Pause Menu:** `Escape` or `P` / Gamepad `Start`. Entering Fullscreen calls `navigator.keyboard?.lock(['Escape'])` (where supported on Chromium) so tapping `Escape` toggles the Pause Menu instead of cancelling fullscreen, with `P` as a browser-agnostic fallback.
  * **Reward Quick-Pick Hotkeys:** `1` / `2` / `3` pick rewards directly on conquered town/boss modals (respecting the `350ms` modal guard).
  * **Playtest Telemetry Bookmark:** `F8` drops a timestamped `player_marker` snapshot into `.telemetry/events.jsonl`.
  * **Spatial Hash / AI Debug Overlay:** `H`.
* **Input & Focus Hardening (Regression Guardrails):**
  * `input.resetAll()` clears all held keys, mouse buttons, and one-shot queues on `window.blur`, `visibilitychange`, `contextmenu`, `Alt`/`Meta` combos, and every menu/battle transition to prevent stuck movement.
  * All HUD buttons carry `tabindex="-1"` and call `.blur()` on click so `Space`/`Enter` never accidentally trigger HUD pills (such as Pause/Title).
  * Gamepad scanner iterates **all** `navigator.getGamepads()` indices and locks onto whichever pad sends active input (avoids Windows virtual HID devices squatting at slot `0`).
  * Gamepad polling also runs while overlays are open (`pollMenuGamepad()`) so controllers connect immediately on Title/Map/Reward/Pause screens and support D-Pad/Stick + `A` navigation.
  * Mouse movement ignores `<8px` jitter so minor desk vibrations don't steal aiming from a gamepad.
  * Newly opened modals enforce a **`350ms` accidental-click guard** so mid-combat clicks cannot dismiss freshly opened Reward/Map/Defeat screens.

---

## 4. Combat Simulation, Spatial Hash & Horde AI (`src/sim/spatialHash.ts`, `src/sim/engine.ts`)
* **Spatial Hash Grid:** Uniform 2D grid (`cellSize = 2.5`) rebuilt **first** at the start of every active combat frame **before** player spell/AoE queries run.
* **Boid Flocking & Frontline Distribution:**
  * Short-range separation repulsion via Spatial Hash neighbors prevents unit stacking.
  * Necromancer leash adapts to `Aggressive Swarm`, `Defensive Guard`, and temporary `Recall Horde` bursts.
  * Target scoring uses the spec formula:
    `Score = BasePriority / (Distance^2 * (1 + AssignedAttackers))`
    so skeletons naturally fan out along the enemy frontline while diving high-priority backline Clerics (`4.6`) and Mages (`4.2`).
* **Hitbox Reliability:** All circular AoE spells (Firestorm, Blizzard Nova, Lingering Blizzards, Corpse Explosion) query with extra radius margin and check `dist <= radius + target.radius` so large bosses and edge enemies are consistently hit.
* **Corpse Loop & Boss Reinforcements:**
  * Slain enemies drop corpse markers (`28s` lifespan) that automatically raise into friendly Skeletons after `1.5s` (up to `skeletonCap`).
  * While an active Boss is alive and `livingEnemies <= 7`, small defender reinforcement squads periodically spawn (`~11.5s` cadence) so players never run dry of corpses during boss fights.
* **Brisk Yet Readable Combat Pacing:**
  * Unit movement speeds remain readable (`Necromancer: 5.2` + Talent speed bonus, `Skeleton: 4.3`, defenders `2.3–3.2`) so combat feels weighty like *Diablo II* without frantic bullet-hell clutter.
  * Towns run `2–5` waves scaled by difficulty (`Easy: 2–3`, `Normal: 3–4`, `Hard: 4–5`) with `14.5s / 16.5s / 18.5s` wave intervals and a snappy `1.4s` breather when `<= 2` foes remain, eliminating dead air between waves.
* **Enemy Roster, Late-Tier Composition & Thematic Town Hazards:**
  * Frontline & elites: Militia, Armored Knights, and towering **Elite Giants (`giant`)** (spiked war-club melee cleave + periodic Ground Slam AoE) introduced in Tier 2+ / Realm 2+.
  * Ranged backline: **Archers (`archer`)** firing arrows, **Crossbowmen (`crossbowman`)** firing fast piercing iron bolts, healing **Clerics (`cleric`)**, and **Mages (`mage`)** casting telegraphed AoEs—with Mage counts scaling significantly higher in late tiers (Tiers 2–4, Castle escorts, and higher Realm Levels).
  * **Thematic Environmental Hazards:**
    * `ice`: **Sweeping Ice Blizzard** wall periodically sweeps across the arena, chilling and slowing **anything** it hits (player Necromancer `0.55×` speed, minions, enemies, and wild units) while dealing frost damage.
    * `fire`: **Raining Fireballs** descend from the sky onto telegraphed impact zones, igniting **anything** they hit (players, minions, enemies — with active burning DoT + rising flames) and leaving blazing ground patches + igniting outer town skyline buildings with flickering 3D fire.
    * `temple`: **Twisting Arcane Spirals** rotate outward from mid-arena, zapping units inside.
    * `lightning`: **Storm Field Lightning** charges on a slower cadence (`7.5–10s`, `1.95s+` readable telegraph) and strikes with sky-to-ground bolts that deal radial **knockback** and **shock-stun** anything they hit (players `0.65s`, enemies/minions `0.85s`, bosses `0.45s`) with crackling electric visuals.
    * `forest`: **Wild Dire Forest Bear (`bear`, `faction: 'wild'`)** enters as a mini-boss with heavy claw cleave and a telegraphed Feral Maul slam. **Lone-Bear Rule:** when a Bear is alive and no other Bears are alive, it targets **both** the player's forces (`player`) AND the town defenders (`enemy`); both sides fight back against wild Bears, and slaying a Bear awards `+25g` Stolen Gold + Soul Siphon + corpse.
  * **Labeled Special Events (`src/sim/specialEvents.ts`, `src/campaign/mapGen.ts`, `src/scene/arenaScene.ts`):**
    * Eligible mid-region map nodes roll themed Special Events (at least 1 guaranteed per region) and display prominent color-coded badges (`🥚 Dragon Event`, `👁 Uprising Event`, `🐿 Squirrel Event`) directly on the Region Map so players can deliberately opt in or route around them.
    * **Dragon Egg Intrusion (`dragon_intrusion`):** Adds a scorched volcanic Dragon Nest crag cradling a pulsing 3D **Dragon Egg** + ember vents. Mid-battle, a colossal Rogue Elemental Dragon (`faction: 'wild'`, `isRogueDragon: true`) swoops in for a **3-way brawl** (attacking both player & townsfolk while both fight back against it). Victory offers a signature **Hatch Dragon Egg** reward (raises/ascends an Undead Dragon Lieutenant) or Golden Egg Hoard.
    * **Arcane Uprising (`arcane_uprising`):** Adds a towering cursed **Obelisk of Betrayal**, 4 floating crimson-violet soul monoliths, and a floor corruption ring at Magic Temples. Spawns a rare **`arcane_archmage`** boss who casts **"UPRISING!"**, temporarily corrupting up to `45%` of living skeletons (`betrayedTimer = 5.5s`, pulsing crimson tint) to attack the Necromancer until the curse fades or the Archmage is slain.
    * **Canopy Squirrel Ambush (`forest_squirrels`):** Adds 10 overhanging **Canopy Great-Trees** with peering glowing amber eyes and golden acorn clusters. Waves of nimble woodland **`squirrel`** ambushers periodically leap down from the trees (`dropHeight` gravity arc + leaf burst + chitter SFX) to swarm the arena.
  * **Boss & King Move Kits:** Every boss rotates multiple telegraphed moves (Champions: 2 moves; Elemental Dragons: 3 moves each; Elemental Kings: 3 moves each; Omniking: 4 moves). Every King (`king_fire`, `king_ice`, `king_lightning`, `omniking`) **always** has a signature **Large Area-of-Effect (`8.2m–9.5m`)** attack with clear telegraphing and heavy shockwave impact.
* **Battle-End Safety:** Once `battleEnded` is triggered, `update()` returns immediately and `damageUnit()` early-returns so in-flight enemy attacks cannot kill the player on the victory frame and overwrite the reward modal.

---

## 5. Spells, Sustain & Upgrades (`src/types.ts`, `src/campaign/mapGen.ts`)
* **All 4 Basic Spells Unlocked at Start (3-Tier Progression):**
  * Players begin every run with **Magic Missile**, **Firestorm**, **Blizzard Nova**, and **Chain Lightning** at **Tier I**, upgrading individual spells up to **Tier III** via town & Dragon rewards.
  * HUD displays each spell's **Tier (`I`/`II`/`III`)** and live **Base Power (`DMG`)** (including `spellPower` scaling) directly on the hotbar plus an active-spell detail readout.
* **Spell Tier Tuning & Visual Escalation (4-Spell Utility Parity):**
  * **Magic Missile** (mobile kiter/poke — prevented from dominating upgraded runs via capped `1/2/3` bolts, modest per-bolt power, spread-locked homing across distinct targets when multiple foes exist, and higher mana/CD):
    * Tier I: `14` dmg, `10` mana, `0.52s` CD, `1` bolt (`18.5` speed).
    * Tier II: `16` dmg, `15` mana, `0.58s` CD, `2` spread bolts (`20` speed).
    * Tier III: `18` dmg, `20` mana, `0.62s` CD, `3` piercing fan bolts (`21.5` speed).
    * Homing I/II (`homingLevel`): curves bolts toward distinct nearby enemies within `10.5m` / `14.5m` (`5.6` / `9.2 rad/s` turn rate) and shows a live `HOMING` tag on the HUD.
  * **Firestorm** (premier burst + **Burn vulnerability** + lingering scorched-earth): `3.8m` (`62` dmg, `1.65s` CD) → `5.2m` (`115` dmg + `3.2s` burning ground, `1.5s` CD) → `6.8m` (`190` dmg + `4.5s` molten scorch ground, 4 orbiting flame spires, `1.35s` CD). Applies a `4.5s` **Burn** debuff (`+20%` bonus damage taken from all sources, refreshed by scorch ticks).
  * **Blizzard Nova** (battlefield control + **40% enemy attack-speed chill** + lingering blizzard at all tiers): `4.2m` (`42` dmg + `3.0s` blizzard, `4.5s` chill, `1.9s` CD) → `5.8m` (`80` dmg + `4.5s` blizzard, `0.8s` freeze, `7s` chill, `1.75s` CD) → `7.4m` (`130` dmg + `6.0s` blizzard, `2.0s` freeze, `9.5s` chill, ice spires, `1.6s` CD). Chilled foes suffer `-50%` move speed AND `-40%` attack speed.
  * **Chain Lightning** (fast-tempo arc DPS + **Mana Siphon** + lone-boss Overcharge): `52` dmg (`6` jumps, `6.4m`, `1.25s` CD) → `90` dmg (`10` jumps, `8.8m`, forked double arcs, `1.1s` CD) → `145` dmg (`15` split jumps, `11.6m`, `0.95s` CD). Restores `+3` Mana per enemy hit (up to `+12`) and discharges a **`+55%` Boss Overcharge** bonus strike when hitting `<= 2` targets.
  * **Corpse Explosion:** Long range (`10.5m` search around reticle, up to `5` corpses), large blast (`6.4m` radius, `64` base dmg).
* **Sustain, Shield & Mana Progression:**
  * **Soul Siphon (Innate Passive):** Every enemy kill heals the Necromancer (`+2 HP` Standard / `+3 HP` Easy, `3x` on Bosses) and restores `+2 Mana`.
  * **Undying Regeneration (City Upgrade):** Stackable `+2.5 HP/s` regen for Necromancer (scaled to Golems & Skeletons), `+1 HP` Soul Siphon, `+25 Max HP`.
  * **Fortified Bone Aegis (Shield Upgrade):** Stackable `+2.0s` Bone Shield duration and `+45` absorption HP, displayed via a live glowing barrier ring + fill overlay + `🦴 HP · Xs` badge directly on the Life Orb.
  * **Arcane Wellspring (Mana Upgrade):** Stackable `+6 Mana/s` regeneration and `+25 Max Mana`.
  * **Persistent Lieutenants (Undead Dragons, Golems & Cultist Mage Apprentices):**
    * **Undead Dragon Lieutenants (`ally_dragon_fire`, `ally_dragon_ice`, `ally_dragon_lightning`):** Larger (`scale: 2.12–2.18`) and far stronger (`660–750 HP`, `42–50` melee cleave + periodic elemental Dragon Breath) than Golems. Up to `2` persistent Undead Dragons can be active (subsequent harvests ascend existing Dragons with `+220 Max HP, +14 Damage & full heal`).
    * **Golems:** Clay (taunt), Stone (AoE stun slam), and Blood (vampiric melee DPS).
    * **Cultist Mage Apprentices (`apprentice_fire`, `apprentice_ice`, `apprentice_lightning`):** Hooded robed cultists recruited from conquered towns (capped at `4` so they remain rarer & stronger than Armored Brutes). Cast basic ranged versions of the player's **Firestorm** (Burn AoE), **Blizzard Nova** (chilling zone), or **Chain Lightning** (4-bounce arcs) — Fire, Ice, and Lightning only.
    * All persistent lieutenants carry over between battles, repair `40–60%` after victories (`100%` on entering a new Region), and display live HP bars in the HUD's **Lieutenants** roster.
  * **Horde Skeleton Variation & Wide-Pyramid Power/Distribution Hierarchy:**
    * Raised and starting skeletons automatically maintain a **wide-pyramid** left-to-right power and distribution hierarchy:
      `basic skeleton` (`66%` base, 46 HP melee) >> `skeleton_archer` (`18%`, 54 HP ranged kiter) > `skeleton_healer` (`10%`, 68 HP bone mender healing injured allies) > `skeleton_brute` (`6%`, 145 HP armored greataxe cleaver) < `apprentice_*` (recruited Cultist lieutenants, rarest & strongest at the pyramid apex).
    * Live skeleton composition (`S·A·H·B`) is shown inline in the HUD horde strip.

---

## 6. Campaign Pacing, Thematic Rewards & 10-Realm Atlas (`src/campaign/mapGen.ts`)
* **Royal Gold Pool Economy, Punishments & Dark Market Shop (`stolenGold`):**
  * **Earning Stolen Gold:** Players loot `stolenGold` from conquering towns (`+25g` standard, `+40g` dragon lair, `+50g` treasury, `+75g` castle), slaying bosses/elites (`+15g` Giant, `+25g` Wild Bear, `+35g` Bounty Hunter, `+30g` Champion, `+55g` Dragon, `+90g` King, plus minor enemy drops), and taking the Treasury `Raid Royal Coffers` reward (`+100g` & `-24%` Royal Gold Pool).
  * **Dark Market Shop:** Accessible from both the Region Map and the Atlas of Realms, allowing players to spend `stolenGold` on Skeleton Cap, Spell Tier upgrades (or Spell Power elixir), forging/fortifying Golems, Blood Phylactery sustain, Bone Aegis Shield upgrades, or **Bribe Tax Collectors** (`-18%` Royal Gold Pool).
  * **Royal Gold Pool Escalating Punishments:** Beyond the fatal `100%` Crusade defeat, letting the Royal Gold Pool climb triggers tiered retaliations shown live on the HUD:
    * **`50%–74%` (Crown Mobilized):** Enemies spawn with **`+15%` HP & `+15%` Damage**, plus `+2` extra Crossbowmen per wave.
    * **`75%–99%` (Royal Bounty):** Enemies spawn with **`+30%` HP & `+25%` Damage**, `+2` Crossbowmen / `+1` Mage / `+1` Giant per wave, AND a mid-battle **Royal Bounty Hunter** mini-boss ambush (slaying it steals `+35g` and cuts `-6%` Royal Gold Pool).
* **Three Difficulty Modes (3 / 5 / 7 Towns per King Region):**
  * **Easy (`easy`):** **3-town regions** (2 towns + Castle = 3 battles per King, targeting ~18–22 min full run), `0.76×` enemy HP / `0.74×` enemy damage, gentle Royal Gold (`0.10%/s`, `+3%` travel), generous starting horde (`12/22` skeletons) & sustain (`+4` Siphon, `+2.2` HP/s regen), `0.75×` score multiplier.
  * **Normal (`standard`):** **5-town regions** (5 battles per King, targeting ~35–38 min full run — the roguelite flow-state sweet spot), `1.0×` baseline scaling.
  * **Hard (`hard`):** **7-town regions** (6 towns + Castle = 7 battles per King, targeting ~50–55 min full run), `1.32×` enemy HP / `1.28×` enemy damage, faster Royal Gold (`0.32%/s`, `+9%` travel), denser elites/mages, tighter start (`5/12` skeletons, `+1` Siphon), `1.5×` score multiplier.
* **Persistent Talent Tree & 3-Slot LocalStorage Saves (`src/core/progression.ts`):**
  * **3 Save Slots** stored in `localStorage` (`necro_survival_saves_v1`) with slot selector & red **Delete Progression** wipe button on the Title Screen, auto-save after every conquered round/reward/shop/talent unlock, manual **Save Game / Load Game** in the Pause Menu, and a per-slot High-Score ledger.
  * **10-Branch Talent Tree (Max 3 ranks/branch = 30 points total):** Every new slot begins with **1 free Talent Point**; players earn **+1 Talent Point per Town/Castle Boss slain** and **+1 bonus point on Omniking victory** (unspent points can be banked anytime).
  * **Branches & Rank 3 Ultimates:** Magic Missile (Map-Seeker Rocket), Homing (Omnidirectional Seekers + bonus bolt), Fire (Fire Blizzard), Ice (Map-Wide Ice Storm + stronger Ice Lieutenants), Chain Lightning (Screen-Wide Chain), Bone Shield (Infinite Regenerating Aegis), Shadow Dash (0-Mana Instant Phase Dash), Regeneration (2× Regen + Emergency Shield below 30% HP), Grand Conjuration (Starting Clay Golem + bonus Battle Golems), and Horde Command (Skeletal Healers revive fallen Lieutenants including Dragons mid-battle).
* **Guaranteed Thematic Town Rewards:** Every conquered town guarantees at least one reward matching its theme (`fire` → Firestorm, `ice` → Blizzard Nova, `lightning` → Chain Lightning, `forest` → Magic Missile, `temple` → Faster Mana Regen + Spell Upgrade, `neutral` → Village Ossuary + Shield & Mana).
* **Themed Elemental Dragon Bosses & Dragon Kill Choice:** Massive (`scale: 2.55–2.62`, wide articulated wingspan) `dragon_fire`, `dragon_ice`, and `dragon_lightning` bosses appear in Dragon Lairs with 3-move elemental kits and heavy cleave. **Every Dragon kill** presents a two-path choice:
  1. **Harvest as Undead Dragon Lieutenant:** Raise the slain Dragon into a colossal persistent allied Dragon (or ascend existing Dragons if already at 2).
  2. **Slay for Rare Reward:** Shatter its heart for an Elemental Spell Tier upgrade (or `+25%` Mastery) PLUS `+18%` global Spell Power, `+75g` Stolen Gold, and `+35` Max HP.
* **10-Realm Ascending Inter-Region Atlas ("Atlas of Realms"):**
  * Shortened from 20 realms to **10 Realms** (9 branching Elemental King Regions + **Level 10: The Omniking**) targeting a ~30-minute full run instead of ~1 hour.
  * Slaying a Region's Elemental King (`king_fire`, `king_ice`, or `king_lightning`) awards a **Sovereign Crown Boon** and opens the branching **Atlas of Realms** where the player chooses their path between Elemental Kings (each node shows the King's element).
  * Every Realm Level scales noticeably harder (**`+28%` enemy HP**, **`+18%` enemy damage**, denser waves), while resetting Royal Gold and repairing Golems.
  * **Level 10 Final Boss:** All paths converge on **Aurelius, The Omniking** (`omniking`), a towering obsidian-gold sovereign with orbiting Fire, Ice, and Lightning crystals who rotates 4 moves including a colossal `9.5m` tri-elemental Cataclysm AoE.

---

## 7. Cutscenes, Audio, Pause Screen & Run Chronicles
* **Boss Intro & Special Event Cutscenes:** Pausing combat time on boss spawn and on every Special Event climax (`dragon_intrusion` Rogue Dragon swoop-in, `arcane_uprising` first `"UPRISING!"` skeleton-betrayal cast, and `forest_squirrels` canopy ambush reveal), zooming the camera onto the event actor with a themed spotlight beacon, live 3D VFX/animation, and character-relevant gothic dialogue (`getSpecialEventCutscene` in `src/sim/specialEvents.ts`, skippable after `0.5s`).
* **King-Slay Flame Ascension Cutscene:** After slaying any King or the Omniking, the camera zooms in as the Necromancer levitates in spiraling flames and golden shockwaves with an ascending Web Audio chord before the reward screen.
* **Procedural Audio & Theme-Dynamic Background Music (`src/sim/audio.ts`):** Web Audio SFX (including Bear roars and Gold coin chimes) plus a minimal, theme- and intensity-reactive D-minor dark-fantasy soundtrack unlocked on first user gesture, with independent `Music` and `All Audio` mute toggles:
  * **Intensity Stepping (`MusicMood`):** Dynamically steps beat tempo and percussion density across `title` (`500ms`) → `battle` (`355ms`) → `miniboss` (`285ms`, when a Bear, Giant, or Bounty Hunter is alive) → `boss` (`235ms`, when the main Boss is active).
  * **Town-Themed Instrumentation (`setMusicTheme`):** `forest` plays tribal woodland tom drums; `fire` adds `WaveShaperNode` distorted electric guitar power chords; `neutral` features brass trumpet fanfare; `mountain` plays resonant alpine war-horn fifth drones & echoing stone percussion; `ice` plays a crystalline celesta/bell winter idle melody with echo; `temple` layers detuned ethereal choir pads & shimmer bells; `lightning` drives storm synth arpeggios; `omni` combines guitar, trumpet, and ethereal pads.
  * **Special Event SFX:** Procedural `playDragonIntrusion()`, `playUprising()`, and `playSquirrelChitter()` cues distinguish special encounter triggers.
* **Simplified Gravestone Menus & Animated Elemental Typography (`src/ui/overlays.ts`, `src/style.css`):**
  * **Title Screen:** Minimalist carved gothic gravestone backdrop over the live 3D fire diorama with `UNDEAD CONQUEST` etched in glowing chiselled stone, compact 3-slot Crypt selector, magically pulsing **Easy (Green)** / **Normal (Blue)** / **Hard (Red)** difficulty buttons, and high-contrast animated elemental-themed menu items (using visible elemental colors + animated multi-layer `text-shadow` glow rather than `background-clip: text` so button gradients never hide text; each menu item styled with a distinct element: Fire, Ice, Lightning, Necro, Forest, Arcane, Gold, Blood).
  * **Pause Menu (`Esc` / `P` / `Start`):** Simplified to show **only** the etched `PAUSED` title, the live animated 3D closeup bust portrait of the current Region's King (`src/ui/kingPortrait.ts`, disposed immediately on close), and animated elemental menu items (Resume, Save Game, Load Game, Display, Music, Audio, Export Telemetry, Main Menu).
  * **Start-of-Game Talent Tree:** Starting a new Conquest opens the **Talent Tree** first (`Begin Conquest →`) so players can spend their free starting Talent Point (or any banked points) right away, with `+1 ⭐ Talent Point` awarded on every town/castle boss kill.
* **Death Screen Run Chronicles:** Displays a `Realm X / 10` progress bar toward the Omniking, 8 run statistics (Realm Level, Kings Slain, Dragons Slain, Towns Conquered, Defenders Slain, Skeletons Raised, Damage Dealt, Time Survived), final build snapshot, and conquered regions trail.

---

## 8. Software Factory, Verification Gates & Agent Customizations
* **30-Second Dev Build Budget & Ultra-Fast Parallel Verification:**
  * **Fast Gate (`npm run verify`, `<30s` budget — ~1.5s actual):** `scripts/verify.mjs` runs incremental TypeScript typecheck (`tsc --noEmit` with `.tmp-tsc/tsconfig.tsbuildinfo`), deterministic unit/invariant tests (`npm test` via `esbuild` + `node --test`, `<150ms`), and Vite production build (with `three` split into a dedicated vendor chunk) **concurrently in parallel**. `npm run verify:fast` offers a `<1s` `tsc + test` inner loop. Always run `npm run verify` after edits.
  * **Complex Verification (`npm run verify:full`, on instruction only):** Runs `verify` + fast HTTP preview smoke check (`scripts/smoke-test.mjs`, browser probe removed to prevent slow/hanging builds) + balance telemetry (`npm run balance:report`). Only run when the user asks; agents periodically offer to run it after major milestones.
* **Testable Difficulty Balance Function (`src/sim/balanceMetrics.ts`):** Computes Threat Index $T(r,t,d,g)$ from Effective HP (with armor mitigation) and raw wave DPS, plus Wave TTK and Estimated Full-Run Duration across Easy/Normal/Hard — enforced in `tests/invariants.test.ts` and printed in `npm run balance:report`.
* **Agent-Readable Event-Stream Telemetry (`src/core/telemetry.ts`, `vite.config.ts`, `scripts/telemetry-summary.mjs`):** Logs timestamped JSONL gameplay events (`run_start`, `battle_start`, `wave_spawn`, `special_event_trigger`, `heartbeat` every 5s with HP/shield/mana/OOM stats, `player_marker` on `F8`, `boss_spawn`, `boss_kill`, `battle_end`, `reward_pick`, `shop_buy`, `talent_unlock`, `run_end`) to `.telemetry/events.jsonl` via Vite dev middleware (plus one-click `.jsonl` export in Pause/Victory/Defeat and compact digest via `npm run telemetry:summary`).
* **Modular Simulation & Parallel Agent Seams (`src/sim/`):** Core pure rules (`hordeRules.ts`, `waves.ts`, `balanceMetrics.ts`, `specialEvents.ts`) and isolated 3D subsystems (`vfx.ts`, `hazards.ts`) are separated from `engine.ts` for fast offline testing and disjoint parallel feature execution (Types Freeze -> parallel Art/Campaign/Tooling seams -> Coordinator glue).
* **Agent Skill & Lifecycle Hooks (`.agents/`):**
  * `.agents/skills/executable-backlog/SKILL.md`: Progressive-disclosure runbook for triaging `ideas.md` (`## Ideas` → `## Blocked` → `## Done`), updating `DECISIONS.md`, enforcing the `<30s` verify gate, and atomic Git checkpoints.
  * `.agents/hooks.json`: `SessionStart` hook reporting pending `ideas.md` counts and `PreToolUse` safety hook forcing explicit confirmation on destructive shell/git commands.
