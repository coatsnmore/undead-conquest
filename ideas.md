# Executable Backlog

## Ideas
<!-- Queue new ideas here as "- ..." bullets -->


## Blocked
Section Note: Queue any deferred open loops here for developer review — including blocked/ambiguous backlog items, sensitive tool approvals, or risky items (security or high complexity). Format: `- <item> — Blocked: <reason & decision needed>`.
- Create initial atomic Git checkpoints for the completed gameplay & software-factory batches — Blocked: writing `.git/index.lock` requires unsandboxed permission or manual commit sign-off.

## Complex Problems to think about

- **[Done] Parallelize new ideas for faster agent execution:**
  - *Root cause:* Mega-files (`src/sim/engine.ts`, `src/ui/overlays.ts`, `src/campaign/mapGen.ts`) create merge-conflict gravity when multiple agents run concurrently.
  - *Shipped pattern:* Run an upfront **Types Freeze** in `src/types.ts` + extract pure seam modules (`src/sim/specialEvents.ts`, `src/sim/hordeRules.ts`, `src/sim/balanceMetrics.ts`), fan out parallel workers across strictly disjoint file ownership (Art/Scene vs. Campaign/UI vs. Tooling/Audio), and wire thin coordinator glue at the end.
  - *Open next step:* Further decompose `src/sim/engine.ts` (`spells.ts`, `combat.ts`, `cutscenes.ts`) and use lighter worker models when running 3+ concurrent agents to avoid rate limits.
- **[Done] Keep build & verification times ultra-short (<30s budget, ~1.4s actual):**
  - *Shipped:* `scripts/verify.mjs` runs incremental `tsc --noEmit` (`.tmp-tsc/tsconfig.tsbuildinfo`), `npm test` (`esbuild` + `node --test`), and `vite build` (`three` split into a dedicated vendor chunk) **in parallel** (`~1.4s`), plus `<1s` `npm run verify:fast` and on-demand `npm run verify:full`.
- **[Done] Record structured gameplay signals to close the agent feedback loop:**
  - *Shipped:* `npm run dev` streams timestamped NDJSON events via `POST /__telemetry` straight to `.telemetry/events.jsonl` (with download export in production), combining discrete lifecycle events, **5-second combat heartbeats** (HP %, shield, mana/OOM seconds, horde/enemy counts), an **`F8` player bookmark hotkey** (`player_marker`), and a compact agent digest via `npm run telemetry:summary`.
- **[Partial — Next Step] Testable difficulty balance (objective function + headless sim):**
  - *Shipped static layer:* `src/sim/balanceMetrics.ts` computes composite Threat Index $T(r,t,d,g)$ from armor-adjusted Effective HP and raw wave DPS, Wave TTK, and estimated full-run duration, guarded by `tests/invariants.test.ts` and `npm run balance:report`.
  - *Open next step:* Decouple `GameEngine` state stepping from Three.js rendering behind a thin `SceneBridge` so headless Monte Carlo bots (`npm run balance:sim`) can validate target guardrail bands (`minHpRatio`, `oomPct`, spell damage share `<55%`, horde churn, and Easy/Normal/Hard clear rates) using the exact same JSONL telemetry analyzer.
- **[Done] Ideal run length & pacing ("faster and more fun" without losing tactical weight):**
  - *Research sweet spot:* Pure horde survivors peak at **20–30 min** (*Vampire Survivors*, *Brotato*); room-based roguelikes with safe shop/map breaks sustain **30–45 min** (*Hades*).
  - *Shipped alignment:* Difficulty tied directly to session arc — **Easy (3 towns/realm, ~18–22 min)**, **Normal (5 towns/realm, ~32–38 min)**, **Hard (7 towns/realm, ~48–55 min with mid-run auto-save/resume)** — paired with brisk wave breathers (`1.4s`), `1/2/3` reward hotkeys, Special Events, Dragon Eggs, and Talent Ultimates.

## Done

- change it to 5 merchants in the dark market, but each sells 1 item.
- stores in the shop should only sell 1 item each per town
- put a limit on shop items. only 3 items per shop.
- spawn bosses further away so we can definitely see them without structures in front of them.
- make the rogue dragons harder and have a large AEO ability
- friendly dragons should be able to fly dash as a special ability
- fix "hic sunt dracones" on map, its off the map, expand the whole map so all of the illustrations fit within in it. put the compass on the map. put all the background images on the map. the map ona  table. the table on a floor. a chair nearby. and a roaring fire in the background. the map should take most the of the screen space.
- make the markets more dynamic; add other NPCs, dogs, horses, carts, etc. milling about in the background
- put the graveyard fence and gate to all the way in the background and distant in the fog
- add more detail to the map itself. maybe a little hand drawn dragon and a wider continent. put some trees and mountains, etc. near the relative towns
- add graveyard gates behind the tree in the talent tree menu. also put an empty shovel sitting on the ground
- put a skeleton that looks buried in the ground in the skill tree menu, also put a buried treasure chest in the background
- fix the map, some places overlap. make it larger and have a background of a physical map on the table, the environment should be relevant to the location's theme.
- add structures and more neutral background NPCs, including a dog, squirrels
- make the shop a full scene with booths for the different options. make it thematic to the town that the player is in at the time. use the existing assets for each town as much as possible.
- dragons should fly in and have a cutscene of them landing and roasting one of the npcs
- add an audio settings page to control volume of effects and music
- dull the sound of the horde spells, especially the mages, theyre too loud
- dull the sound of the horde spells, especially the mages, theyre too loud
- work a better gamepad navigation for the talent tree
- add a "music" section to listen to all the different boss tracks
- change dragon choices from harvest to tame and slay to consume
- add a teleportation animation to each town that shows you and the horde teleporting to the next town
- the squirrel event should be harder, more squirrels, a squirrel king that can summon new squirrels as long as they are alive
- show full talent tree that can be scrolled through. draw the full tree for the player. shape it like a tree, make the roots the horde talents, the branches as the elemental/curse talents, the trunk as the ultimate talents.
- add rival necro as enemy and special boss event, they should have a horde of their own and can cast tier 2 or below spells.
- add imps in the forest, chicken in town, wolves in the forest
- add flying enemies, such as bats and flying demons, that spawn off screen and fly towards the player, bats in arcane temples, flying demons in the mountains
- make environmental hazards stronger and larger but more rare
- allow skeleton warriors to charge at the player from a distance and move
- allow skeleton mages to throw fireballs from a distance and move
- allow skeleton archers to shoot from a distance and move
- allow enemy mages to teleport
- make enemies spawn off screen and run into the circle
- make cutscenes last a little longer, not enough time to read the dialogue
- Add cut scenes to all special events
- parallelize new ideas for faster agent execution (Types Freeze + disjoint seam architecture + parallel workers)
- shorten build and verification times (<30s budget via parallel scripts/verify.mjs, incremental tsc & Three.js vendor chunking — ~1.4s total)
- ensure menu font works and is visible
- add a new mountain town, similar rewards to base towns
- add special events which sometimes triggers special encounters at specific locations
- add special event that sometimes have dragon eggs as rewards; sometimes a powerful dragon will interrupt the round and fight everyone, the towns' people fight both the player and the dragon and vice versa 
- add special event at an arcane temple if that temple has a rare mage boss, that casts "Uprising" and temporarily turns your horde against the player
- add special event in the forest where squirrels attack from the trees
- for all special events, add unique scenery and effect relevant to the theme and event type
- All special events should be labeled on the map node for the player to choose
- menu (title and pause menu) should be simpler with only the menu items and the title and current king only in the pause menu. make the font an animated and custom elemental themed font (default for all menu items and each should be differnt element), the title etched in a gravestone that acts as a backdrop for the menu. All fonts in menu should be animated.  Make the Easy/Medium/Hard buttons that glow magically, easy should be green, normal blue, and hard red.
- fire environmental hazards should light anything it hits on fire, buildings, enemies, and players.
- ice environmental hazards should slow down anything it hits.
- lightning environmental hazards should shock anything it hits, stunning it for a moment.
- make lightning environmental effect slower and cause knockback on impact.
- make more of the horde basic skeletons, the power distribution should look like a wide pyramid
- testable difficulty balance (is there a well-defied function and metrics?)
- make the game faster and more fun
- make the game last the right amount of time (40 minutes?) -- is there any research to suggest ideal time?
- record important signals from the game to aid agent execution (should log important info and be able to save it to a file that the agent knows about and should be logged as an event stream with time stamps and all relevant info. I want the data to be something that can be a valuable feedback to a coding agent
- make easy 3 town realms, but easier overall
- add hard mode that is 7 long and much harder
- add a new talent tree that is persistent across runs; add local storage to the browser to save the player's talents and scores
- give 1 talent point for each successful run (omniboss kill)
- 10 talents be similar to and including: +1 max luitenants, +10% movement, +10% crit, +2 max manas, +10% attack, +10% cooldown, +10% health, +10% armor, for example. make a tree that makes sense, is balanced, and interesting
- give a free talent point at the start. max 3 points per tier. so max 30 points total., tree should have branches for each spell, only including: shield, magic missle, dash, homing, chain lightning, regeneration, fire, ice, conjuration including starting golem luitenants, raise ratio of specific units, make luitenant more powerful, upgrade healers to revive fallen luitenants (which could include the dragon as the ultimate end node for that branch). ultimate skills for the branches should include: fire blizzard, larger horde, infinite regenerating shield, map-wide ice storm, lieutenant revive, screen-wide chain lightning, map-seeker rocket, free instant dash, spawning golem lieutenants, stronger ice lieutenants
- award talent points for every town boss killed and start the player with 1 talent point and present the talent tree at the very beginning of the game as well as allowing players to store up unspent talent point.
- 3-save-slot system in main menu with delete progression reset button + Save Game / Load Game in pause menu + automatic saves
- add a new dragon persistent luitenant that is larger and more powerful than than golems. every dragon upon kill presents the player with a choice: can be harvested as a powerful new luitenant, or kill them for a rare reward
- add new mage apprentice luitenants that need recruited from towns, that look like cultists with robes. they attack from a distance with different elemental magic, which are basic versions of the PC's spells, but only the fire, ice, and lightning spells.
- add some variation to the horde skeleton units, such as archers, armored brute skeletons, healers
- make the horde variation subject to a power and distribution hierachy from left to right of (basic skeleton < archer < healer < brute < mage apprentice)
- figure out royal gold; give a reward and shop for stealing gold, add some punishment for it getting too high
- add small environmental hazards that are thematic to that town. ice blizzard that sweeps the map, fire hazards that rain down fire balls, twisting spirals in the arcane temples, lightning striking the field in storm arenas, bear attacks in the forest (bear should be a mini-boss in addition to the townfolk. if a bear spawns and there are no other bears alive, then they should target the town NPCs as well)
- magic missile once upgraded is too overpowered. balance other spells to be more similar in utility
- the sound design is nice and minimal. add a little more audio dynamicism to the mini boss, boss, and fights to distiniguish themselves. step up the beat a little bit so to speak. drums in the forest. distorted guitar in the fire towns, trumpet in neutral towns, idle melody in the ice towns, ethereal effect for the arcane towns
- slow down play. too easy or rounds too fast right now, definitely too long overall so will need to shorten the larger path.
- fix escape key since it cancels fullscreen when coming out of the menu
- add giants as an elite enemy
- add a homing upgrade for magic missile
- add more ranged enemy units
- add more mage enemy units in later tiers
- bosses and kings should have extra moves
- kings should always have a large area of effect damage
- dragons should be bigger
- add books to the temple background
- add fullscreen option in menu, simple toggle for windows/fullscreen
- on the pause screen, show the current king and a closeup portrait with animation
- include at least one thematic reward in each town e.g. an ice town should reward an ice upgrade
- add shield upgrades that extend the time it lasts. add a shield indicator on  your health bar
- add a towntheme is more like a magic temple with altars and hex symbols, would reward mana regen, new spells
- add a forest theme, would upgrade magic missile
- add a town theme that is neutral like a nonmagical town. this should the first town of the first two tiers, all subsequent in that tier should be magical e.g. fire, ice, temple, forest
- the king's castles should have larger buildingds in the background.
- add rewards for faster mana regeneration
- change from 10 towns per king tier down to 5, its become too slow with the large map.
- make environment relevant to the element. if cold make it an ice arena. fire should have a fire ring around the arena. lightning should have storm clouds
- boss intro cutscene that zooms in on the boss who has a small dialogue that is relevant to their character. this should pause time and highlight the npc boss.
- background music
- escape key as a pause button with menu, which show the progress map thus far in the run
- add an ascension animation that makes the necromanger like rise up in flame after beating a king
- add a teleport bound to right click and right bumper and shield to middle mouse button
- magic missile is too strong; should cost more mana and slightly slower
