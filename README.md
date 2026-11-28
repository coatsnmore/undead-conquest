# Undead Conquest (`necro-survival`)

*You are the Undeadd and you must Conquer the world...*

A gritty 2.5D isometric dark-fantasy horde auto-battler built with **Vite, TypeScript, and Three.js** — featuring **zero external assets** (100% procedural flat-shaded voxel 3D rigs, Canvas ground textures, particle VFX, and theme-dynamic Web Audio music & SFX).

Command a rising legion of skeletons, cultivate persistent Undead Dragons, Golems, and Cultist Apprentices, raid towns across a branching **10-Realm Atlas**, unlock a persistent **10-Branch Talent Tree**, and dethrone **The Omniking**.

---

## Key Features

* **Three Difficulty Modes & 10-Realm Atlas:**
  * **Easy (3-Town Realms):** Gentler scaling, generous starting horde & sustain (~18–22 min full run).
  * **Normal (5-Town Realms):** Balanced roguelite arc across Fire, Ice, and Storm Sovereigns (~32–38 min full run).
  * **Hard (7-Town Realms):** Brutal gauntlets, faster Royal Gold threat, and denser elites (~48–55 min full run, supported by mid-run auto-save/resume).
* **Wide-Pyramid Horde & Persistent Lieutenants:**
  * Slain enemies leave corpses that automatically raise into a wide-pyramid skeletal army (`Basic Skeleton >> Archer > Healer > Armored Brute`).
  * Recruit persistent **Cultist Mage Apprentices** (Fire/Ice/Lightning), forge **Clay / Stone / Blood Golems**, and harvest slain elemental dragons into colossal **Undead Dragon Lieutenants** (or shatter them for rare hoards).
* **4 Elemental Spells (3-Tier Escalation):** Start with **Magic Missile** (with Homing upgrades), **Firestorm** (Burn vulnerability + molten scorch), **Blizzard Nova** (chill/freeze + lingering blizzard), and **Chain Lightning** (Mana Siphon + Boss Overcharge), plus **Shadow Teleport**, **Bone Shield**, and **Corpse Explosion**.
* **Persistent 10-Branch Talent Tree & 3-Slot Saves:** Earn Talent Points from town/castle bosses and Omniking victories (up to 30 points total, 3 ranks per branch with Tier 3 Ultimates) persisted across 3 `localStorage` save slots with auto-save and manual Save/Load.
* **Dynamic Themed Arenas & Hazards:** Battle across **Neutral Villages**, **Mountain Towns**, **Forests** (with 3-way Wild Dire Bears), **Magic Temples** (arcane spirals), **Fire** (building-igniting fireballs), **Ice** (sweeping blizzards), **Storm** (knockback/shock lightning), and colossal **King's Castles**.
* **Labeled Special Events with Unique 3D Scenery & Cutscenes:**
  * **🥚 Dragon Egg Intrusion:** A rogue elemental Dragon interrupts the siege in a 3-way brawl against both you and the town; victory offers a rare **Dragon Egg** reward.
  * **👁 Arcane Uprising:** A rare Temple Archmage boss casts **"UPRISING!"**, temporarily turning your own skeletons against you.
  * **🐿 Canopy Squirrel Ambush:** Waves of feral woodland squirrels leap down from overhanging Great-Trees.
* **Royal Gold Pool & Dark Market:** Steal gold from towns, bosses, and treasuries to upgrade at the Dark Market—or bribe tax collectors before the Crown mobilizes (`50%`) and dispatches Bounty Hunters (`75%`).
* **Theme- & Intensity-Dynamic Procedural Audio:** Web Audio soundtrack that adapts instrumentation per biome (woodland drums, distorted fire guitar, neutral trumpets, mountain war-horns, ice celesta, temple choir) and ramps tempo across `title → battle → miniboss → boss`.

---

## Controls

Unified **Web Gamepad API** (primary) with seamless **Keyboard + Mouse** support:

| Action | Keyboard + Mouse | Gamepad |
| :--- | :--- | :--- |
| **Move** | `WASD` / Arrow Keys | Left Stick |
| **Aim Reticle** | Mouse Cursor | Right Stick |
| **Cast Active Spell** | `Left Click` | `RT` |
| **Shadow Teleport (Blink)** | `Right Click` | `RB` |
| **Bone Shield** | `Middle Click` / `Shift` | `LT` |
| **Corpse Explosion** | `Space` | `A` / `X` |
| **Switch Spells** | `1–4` / `Q` & `E` / Scroll Wheel | `LB` / `Y` |
| **Recall Horde** | `R` | `B` |
| **Toggle Horde Stance** | `Tab` / `G` / `F` | D-Pad |
| **Pick Reward (Modal)** | `1` / `2` / `3` or Click | D-Pad + `A` |
| **Pause Menu** | `Escape` / `P` | `Start` |
| **Skip Cutscene** | `Space` / Click | `A` |
| **AI / Spatial Hash Debug** | `H` | — |
| **Drop Telemetry Bookmark** | `F8` *(dev mode)* | — |

---

## Running Locally

Requires **Node.js 20+**.

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Available Scripts

* `npm run dev` — Start Vite dev server (with live `.telemetry/events.jsonl` event stream sink).
* `npm run build` — Typecheck and build the playable production game into `dist/`.
* `npm run preview` — Serve the compiled `dist/` game bundle locally for preview.
* `npm run verify` — Fast parallel quality gate (`tsc --noEmit`, unit/invariant tests, and `vite build` into `dist/`, ~1.5s).
* `npm run verify:fast` — Sub-second inner loop (`tsc --noEmit && npm test`).
* `npm run balance:report` — Print live Spell Tier parity, Horde Hierarchy, 10-Realm scaling, and Easy/Normal/Hard run-time scorecards.
* `npm run telemetry:summary` — Print a compact diagnostic digest of `.telemetry/events.jsonl`.
* `npm run verify:full` — Run `verify` + HTTP preview smoke check (`npm run smoke`) + `balance:report`.

---

## Hosting the Playable Game Preview on GitHub Pages (`dist/`)

The compiled playable Three.js game bundle in `dist/` (`dist/index.html` + `dist/assets/*.js` + `dist/assets/*.css`, configured with `base: './'` in `vite.config.ts`) deploys directly to **GitHub Pages** as a live web app (not a Jekyll/Markdown site):

1. Push to `main` or `master` on GitHub.
2. In your repository, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. [.github/workflows/deploy-pages.yml](./.github/workflows/deploy-pages.yml) automatically builds `dist/` (via `npm run verify`), adds `dist/.nojekyll`, and publishes the playable game directly from `dist/` to `https://<your-username>.github.io/<your-repo>/`.

To preview the exact `dist/` bundle locally first:

```bash
npm run build
npm run preview
```

---

## Documentation

* **[DECISIONS.md](./DECISIONS.md)** — Architectural, gameplay, balance, input, visual, and UX source of truth.
* **[AGENTS.md](./AGENTS.md)** — Repository map, invariants, and software-factory workflow guide.
* **[ideas.md](./ideas.md)** — Executable backlog and completed milestone history.

---

## License

**Open-for-Consumption, No-Extension License** — Copyright (c) 2026 Nick Coats. All Rights Reserved.

You are welcome to **play** the hosted game, **clone/build/run the unmodified game locally**, and **read the source code** for personal study. Extending, modifying, creating derivative works, redistributing, mirroring, AI/ML training, or commercial use are strictly prohibited without prior written authorization. See **[LICENSE.md](./LICENSE.md)** for full terms.
