---
name: executable-backlog
description: >-
  Use this skill when the user asks to execute, address, triage, or review items from ideas.md,
  manage DECISIONS.md as the project source of truth, defer blocked/risky open loops to ## Blocked,
  or perform atomic verified backlog commits.
---

# Executable Backlog & Open-Loop Factory Runbook

Follow this procedure whenever working through an executable backlog (`ideas.md`) alongside a living decision log (`DECISIONS.md`).

## Funnel Structure (`ideas.md`)
`ideas.md` uses a lightweight three-section funnel (plain bullet lists only — no issue IDs or heavy tables):
1. **`## Ideas`** — Prioritized items queued by the user. Only implement items when asked to address them or execute the backlog.
2. **`## Blocked`** — Deferred open loops awaiting developer review.
3. **`## Done`** — Completed log (oldest at bottom, newest moved verbatim to the top).

## Step-by-Step Execution Procedure
1. **Read Context First:** Read `DECISIONS.md` and `ideas.md` before designing changes. Follow conflict precedence:
   `Current user request > Codebase > DECISIONS.md > original spec`.
2. **Triage for Open Loops Before Implementing:**
   If an item hits an open loop, **do not guess, stall, or push through** — defer it immediately to `## Blocked` in `ideas.md` using:
   `- <original item or open loop> — Blocked: <brief reason & decision needed>`
   Defer whenever you hit:
   * **Blocked / Ambiguous Items:** Requirements that conflict with `DECISIONS.md`, lack key design answers, or require external assets/services.
   * **Sensitive Tool Approvals:** Steps needing elevated/unsandboxed permissions, destructive operations, credential/network access, or external side effects.
   * **Risky Items (Security or Complexity):** Unsafe HTML/injection/auth exposure or high-blast-radius architecture changes needing a design checkpoint.
3. **Implement Top-to-Bottom:** Execute requested unblocked items in order, keeping edits inside focused modules and respecting all invariants in `AGENTS.md`.
4. **Auto-Increment Game Version (`scripts/bump-version.mjs`):**
   Before running verification on any resolved backlog idea or large change, bump the semantic version across `package.json` and `src/version.ts`:
   * **Every resolved idea / fix / balance tweak:** at least a **`PATCH`** increment (`npm run version:patch`).
   * **New features / gameplay systems / tooling:** **`MINOR`** increment (`npm run version:minor`).
   * **Game engine or core mechanic overhauls:** **`MAJOR`** increment (`npm run version:major -- --confirm-major`) — **MUST obtain explicit developer consent first**; if unapproved, defer to `## Blocked` in `ideas.md`.
5. **Run the Fast Verification Gate (<30s Budget):**
   Run `npm run verify` (`tsc --noEmit && npm test && vite build`) and confirm zero errors and all invariant tests passing.
   * Keep the default verification loop **strictly under 30 seconds** (never attach slow browser suites to `npm run verify`).
   * Complex verification (`npm run verify:full` = `verify` + `smoke` + `balance:report`) is **only run on user instruction** — after major milestones or multi-item batches, ask the user if they are ready for full verification.
6. **Update `DECISIONS.md` In Place:**
   Edit existing sections in place (current truth only; capture *why*, never raw code dumps). Skip for pure refactors or minor CSS tweaks.
7. **Move Completed Items to `## Done`:**
   Move each completed bullet verbatim from `## Ideas` to the top of `## Done` in `ideas.md`.
8. **Atomic Git Checkpoints:**
   When executing a multi-item backlog batch in a Git repo, create one clean commit per verified item (or cohesive batch if items are tightly coupled) *after* `npm run verify` passes, so any single feature can be cleanly reverted or bisected.
9. **Report Open Loops Clearly:**
   In your final summary, list what shipped, confirm `npm run verify` passed, note the version bump, and highlight any items deferred to `## Blocked` for developer review.

## Templates
For initializing this workflow in a new repository, see [templates.md](./references/templates.md).
