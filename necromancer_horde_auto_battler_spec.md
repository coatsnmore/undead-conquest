# Game Design & Technical Specification: Undead Conquest (Working Title)

## 1. High-Level Concept & Core Loop
* **Genre:** Isometric / 2.5D Horde Auto-Battler with Strategic Node Progression (Hybrid of *Vampire Survivors* / *Brotato* arena survival and *FTL* map progression).
* **Aesthetic:** Gritty dark-fantasy inspired by *Diablo II*. Muted color palettes, high-contrast lighting, and modular geometric vector art designed to mimic crisp pixel-art silhouettes.
* **Core Loop:**
  1. **World Map (FTL-Style):** Choose the next town/node to invade based on strategic rewards vs. the rising **Royal Gold Pool** (the global threat timer).
  2. **Arena Invasion:** Enter a discrete town zone. Survive timed waves of defending townsfolk and heroes while commanding an undead horde and casting active spells.
  3. **Conquest & Harvest:** Defeat the town's Boss/Champion to claim the node, siphon its gold, raise new minions, and unlock upgrades before the Crown amasses enough wealth to launch a fatal crusade.

---

## 2. Technical Architecture & Art Pipeline
* **Tech Stack:**
  * **Build Tool:** Vite (Vanilla JS/TS or lightweight framework wrapper).
  * **Rendering Engine:** Three.js (Orthographic camera locked at an isometric angle, following the player).
  * **Input:** Web Gamepad API (Primary) with Keyboard/Mouse fallback.
* **Modular Vector-Pixel Art Style:**
  * Avoid raster sprite sheets for initial builds to maintain crisp scaling and rapid iteration.
  * Construct characters, enemies, and environments using **modular 3D/2.5D geometric primitives** (e.g., clusters of cubes/planes) arranged to resemble chunky, stylized pixel art.
  * Use flat shading, stark rim lighting, and muted dark-fantasy hex palettes (e.g., desaturated stone greys, dried blood reds, bone off-whites, muted forest greens).

---

## 3. Controls (Gamepad Primary)
* **Left Analog Stick:** Move Necromancer (360-degree movement on the XZ plane).
* **Right Analog Stick:** Aim directional spell reticle / ground-target AoE indicator.
* **Right Trigger (RT):** Cast primary/active spell.
* **Left Trigger (LT):** Activate Bone Shield / Defensive barrier (consumes Mana/Cooldown).
* **Left / Right Bumpers (LB / RB):** Cycle through unlocked active spells.
* **Face Buttons (A/B/X/Y):** Contextual actions (e.g., Corpse Explosion, Recall Horde, Interact).
* **D-Pad:** Toggle Horde Stance (Aggressive Swarm vs. Defensive Guard around Necromancer).

---

## 4. Combat, Horde AI & Spatial Targeting
To support hundreds of active units at 60 FPS without dogpiling or erratic behavior, implement the following systems:

### A. Spatial Hash Grid
* Divide the arena into a uniform 2D grid (`cellSize` $\approx$ 2–3x average unit radius).
* Update entity grid positions once per frame. Units only query adjacent cells for neighbors and targets rather than scanning all entities ($O(1)$ average lookup).

### B. Boid Flocking & Frontline Distribution
Minions operate via weighted steering forces:
1. **Separation:** Strong short-range repulsion to prevent units from stacking on the exact same coordinates.
2. **Cohesion / Leash:** Gentle pull toward the Necromancer's general vicinity or active combat zone so stragglers don't wander off.
3. **Target Acquisition (Threat-Weighting):**
   * Units evaluate nearby enemies using a scoring formula: 
     $$\text{Score} = \frac{\text{BasePriority}}{\text{Distance}^2 \times (1 + \text{AssignedAttackers})}$$
   * **Result:** Swarmers naturally spread out along the enemy frontline instead of piling onto one target, while high-priority backline enemies (Mages/Clerics) magnetically pull nearby flanking minions.

---

## 5. Entities & Progression Mechanics

### A. The Necromancer & Spellbook
* Starts solo with no minions and a basic **Magic Missile** (fast, single-target projectile).
* Unlocks elemental AoE spells via town rewards:
  * **Fire (e.g., Firestorm / Corpse Explosion):** High burst AoE damage.
  * **Cold (e.g., Blizzard / Frost Nova):** Area slow and crowd control.
  * **Lightning (e.g., Chain Lightning):** Bounces between clustered defenders.

### B. Undead Hierarchy
1. **Skeletons (Expendable Swarm):**
   * Raised from slain townsfolk.
   * Tied to **Graveyard Nodes** in conquered towns. Conquering a town increases your maximum skeleton cap and passively replenishes lost skeletons between battles.
2. **Golems (Persistent Lieutenants):**
   * Constructed by harvesting defeated **Town Champions/Heroes**.
   * Do not decay; persist across nodes until destroyed.
   * **Variants:** *Clay* (high HP/taunt), *Stone* (AoE slam/stun), *Blood* (life-leech/high melee DPS).

### C. Enemy Defender Archetypes
* **Townsfolk / Militia:** Low HP, melee swarmers; primary fuel for raising skeletons.
* **Knights:** High armor, slow movement; form a defensive wall in front of casters.
* **Clerics:** Backline support; heal nearby defenders (High Threat Weight).
* **Mages:** Backline artillery; telegraphed AoE spells (High Threat Weight).
* **Champions / Mayors (Node Bosses):** Spawn at the climax of a town invasion; drop Hero Essence for Golem creation.

---

## 6. Strategic Map & Economy (The Royal Purse)
* **The Royal Gold Pool (Global Timer):**
  * Represents the King's war chest. Every node conquered or time elapsed increases the pool.
  * If the pool hits 100%, the King funds an unstoppable Crusade, ending the run.
* **Map Nodes & Trade-offs:**
  * Players choose branching paths across the Kingdom toward the Capital.
  * **Node Types:**
    * *Graveyard Village:* Increases max Skeleton cap and regeneration.
    * *Arcane Shrine / Cathedral:* Unlocks new spells or boosts Mana regeneration.
    * *Foundry / Garrison:* Features a guaranteed Champion to harvest for a specialized Golem.
    * *Treasury / Trade Post:* Allows you to raid and steal gold, actively reducing the Royal Gold Pool to buy more time.

### Kingdom Campaign Structure (Scalable 5 to 10+ Tiers)
* **Prototype / Playtest Scope (5 Tiers):** Condensed progression from a small farming town to the King's Castle for rapid mechanical testing.
* **Full Run Scope (10+ Tiers):** Extended campaign across a sprawling Kingdom:
  * **Tiers 1–2 (Outskirts):** Farming villages and logging camps; establish basic skeleton horde.
  * **Tiers 3–5 (Provinces):** Fortified settlements and trade towns; introduce Knights, Clerics, and initial Champions.
  * **Tiers 6–8 (Heartland):** Industrial cities, cathedrals, and garrisoned fortresses; heavy armor defenders, high-tier Golem components, and roaming Paladin hunter parties.
  * **Tiers 9–10+ (The Inner Sanctum & Capital):** Royal guard bastions culminating in the siege of **The King’s Castle** to collapse the kingdom's economy.

---

## 7. Replayability & Meta-Progression

### A. Kingdoms as Distinct Run Flavors
Each full 10+ tier campaign represents conquering a distinct **Kingdom** with unique visual themes, enemy rosters, and systemic modifiers:
* **Kingdom Flavors:**
  * *The Sunlit Empire:* Heavy Paladin/Cleric presence, high armor, high Royal Gold generation.
  * *The Frostmarch Reach:* Native Cold resistance, blizzard weather hazards, slower melee units.
  * *The Arcane Dominion:* Abundant Mages and Warlocks, high mana-drain mechanics, frequent Arcane Shrines.
* **Kingdom Essence:** Conquering a Kingdom rewards permanent **Kingdom Essence** tailored to that realm's theme, unlocking new starting traits, spell variants, or specialized Golem chassis for future runs.

### B. King's Souls & Meta-Shop ("The Dark Citadel")
* Defeating a Kingdom's monarch (or reaching milestone tiers) awards **King's Souls**—a permanent meta-currency spent in the Dark Citadel between runs.
* **Meta-Shop Unlocks:**
  * **Necromancer Aspects (Loadouts):** Unlock distinct starting archetypes (e.g., *The Bonewright* with +15 Skeleton cap, *The Blood Cultist* casting spells with HP, or *The Plaguebearer* whose corpses detonate on death).
  * **Starting Relic / Phylactery Pool:** Expand the pool of passive artifacts that can drop during runs.
  * **Crypt Upgrades:** Permanent baseline boosts (e.g., starting skeleton cap, faster corpse-raise speed, or reduced Royal Gold accumulation).

### C. Procedural Maps & Emergent Golem Synergies
* **Procedural Node Modifiers:** Every run generates a fresh branching map with randomized regional traits (e.g., *"Cursed Fog: Ranged accuracy -30%"* or *"Rich Harvest: Double corpses, double Royal Gold gain"*).
* **Emergent Golem Synergies:** Because Golems are forged from the specific Champions encountered on a run's procedural seed, players must adapt their army dynamically. Infusing a *Stone Golem* chassis with a defeated *Frost Mage* Champion creates a **Glacial Monolith** with a passive slowing aura, while infusing a *Blood Golem* with a *Paladin* creates a **Vampiric Crusader** that cleaves and heals nearby skeletons.

---

## 8. Milestone 1: AI Developer Implementation Prompt
*Copy and paste the section below into your AI coding environment to build the playable prototype:*

> **Prompt for AI Agent:**
> Initialize a Vite + Three.js project (TypeScript preferred) for a 2.5D isometric horde auto-battler with a dark-fantasy *Diablo II* color palette. 
> 
> **Build Milestone 1 with the following requirements:**
> 1. **Camera & Scene:** Set up an Orthographic camera at a fixed isometric angle smoothly following the player. Create a dark, muted ground plane with simple grid/tile visual references.
> 2. **Modular Vector Art:** Build a procedural mesh generator that constructs the Necromancer, Skeletons, Militia, Knights, and Mages out of small, flat-shaded cubes/boxes to create a stylized 3D pixel-art look.
> 3. **Gamepad & Keyboard Controls:** Implement the Web Gamepad API (with WASD + Mouse fallback). Left Stick moves the player; Right Stick aims a ground reticle; Right Trigger fires a basic Magic Missile toward the reticle; Left Trigger activates a temporary visual shield.
> 4. **Spatial Hash & Horde AI:** Implement a 2D Spatial Hash Grid. Spawn 20 friendly Skeletons and 30 enemy defenders (mix of Militia and Mages). Program boid separation so units don't overlap, and implement weighted target selection (`Score = BasePriority / (Distance^2 * (1 + AssignedAttackers))`) so skeletons automatically distribute across the frontline and prioritize Mages.
> 5. **Basic Combat Loop:** Dead enemy Militia leave behind a corpse marker that automatically raises into a new friendly Skeleton after 1.5 seconds. Include a minimal HUD showing active Skeleton count and Mana.