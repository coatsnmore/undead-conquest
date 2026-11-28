import {
  DRAGON_ELEMENT_META,
  getAvailableNodeIds,
  getAvailableRegionIds,
  KING_ELEMENT_META,
  NODE_META,
  TOWN_THEME_META,
} from '../campaign/mapGen';
import type { MenuGamepadEvent } from '../core/input';
import { KingPortraitRenderer } from './kingPortrait';
import {
  ROMAN_TIER,
  SPELL_DEFS,
  SPELL_ORDER,
  type CampaignNode,
  type CampaignState,
  type RegionNode,
  type RewardOption,
} from '../types';

export interface OverlayCallbacks {
  onStartCampaign: (difficulty: 'easy' | 'standard') => void;
  onStartSkirmish: () => void;
  onSelectNode: (node: CampaignNode) => void;
  onSelectRegion: (region: RegionNode) => void;
  onPickReward: (option: RewardOption, isKingReward: boolean) => void;
  onResumePause: () => void;
  onToggleMusic: () => boolean;
  onToggleMute: () => boolean;
  onReturnTitle: () => void;
}

function formatRunTime(sec: number): string {
  const total = Math.max(0, Math.floor(sec));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function formatNumber(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 10000) return `${(n / 1000).toFixed(1)}k`;
  return `${Math.round(n).toLocaleString()}`;
}

export class OverlayManager {
  public isOpen = false;
  public isPauseOpen = false;
  private openedAt = 0;
  private focusIndex = 0;
  private padStatusEl: HTMLElement | null = null;
  private portraitRenderer: KingPortraitRenderer | null = null;

  constructor(
    private readonly root: HTMLElement,
    private readonly callbacks: OverlayCallbacks
  ) {}

  private disposePortrait(): void {
    if (this.portraitRenderer) {
      this.portraitRenderer.dispose();
      this.portraitRenderer = null;
    }
  }

  private canInteract(): boolean {
    return performance.now() - this.openedAt >= 350;
  }

  private markOpened(isPause = false): void {
    this.disposePortrait();
    this.isOpen = true;
    this.isPauseOpen = isPause;
    this.openedAt = performance.now();
    this.focusIndex = 0;
    this.root.classList.add('active');
  }

  public hide(): void {
    this.disposePortrait();
    this.isOpen = false;
    this.isPauseOpen = false;
    this.padStatusEl = null;
    this.root.innerHTML = '';
    this.root.classList.remove('active');
  }

  private getFocusableButtons(): HTMLButtonElement[] {
    return Array.from(this.root.querySelectorAll('button')).filter((b) => !b.disabled);
  }

  private applyGamepadHighlight(showHighlight: boolean): void {
    const btns = this.getFocusableButtons();
    btns.forEach((b, i) => {
      b.classList.toggle('gamepad-focus', showHighlight && i === this.focusIndex);
    });
  }

  public handleMenuGamepad(ev: MenuGamepadEvent): void {
    if (!this.isOpen) return;

    if (this.padStatusEl) {
      if (ev.connected) {
        this.padStatusEl.textContent = `🎮 Controller Connected: ${ev.gamepadName} (D-Pad/Stick to select, A to confirm)`;
        this.padStatusEl.className = 'title-pad-status connected';
      } else {
        this.padStatusEl.textContent =
          'No gamepad active — connect a controller and press any button (A / Trigger) to wake it';
        this.padStatusEl.className = 'title-pad-status';
      }
    }

    if (!ev.connected) return;

    const btns = this.getFocusableButtons();
    if (btns.length === 0) return;

    if (this.focusIndex >= btns.length) this.focusIndex = 0;

    if (ev.pauseToggle && this.isPauseOpen && this.canInteract()) {
      this.callbacks.onResumePause();
      return;
    }

    if (ev.navDelta !== 0) {
      this.focusIndex = (this.focusIndex + ev.navDelta + btns.length) % btns.length;
      this.applyGamepadHighlight(true);
    } else if (ev.confirm && this.canInteract()) {
      this.applyGamepadHighlight(true);
      btns[this.focusIndex]?.click();
    } else {
      this.applyGamepadHighlight(true);
    }
  }

  /**
   * Escape Pause Menu showing the live Run Progress Map (current Region towns + 20-Realm progress).
   */
  public showPauseMenu(
    state: CampaignState,
    activeNode: CampaignNode | null,
    musicMuted: boolean,
    audioMuted: boolean
  ): void {
    this.markOpened(true);
    this.padStatusEl = null;

    const isSevenTier = state.totalTiers === 7;
    const progressPct = Math.min(100, Math.round((state.realmLevel / state.maxRealmLevels) * 100));
    const spellSummary = SPELL_ORDER.map(
      (s) => `${SPELL_DEFS[s].icon}${ROMAN_TIER[state.spellLevels[s] ?? 1]}`
    ).join(' · ');
    const kingMeta = KING_ELEMENT_META[state.activeKingElement];

    let mapSectionHtml = '';
    if (state.mode === 'campaign' && state.nodes.length > 0) {
      const getPos = (n: CampaignNode): { x: number; y: number } => {
        const startX = isSevenTier ? 8 : 11;
        const spanX = isSevenTier ? 84 : 78;
        const denom = Math.max(1, state.totalTiers - 1);
        const x = startX + (n.tier / denom) * spanX;
        const laneYs = [21, 50, 79];
        return { x, y: laneYs[n.lane] ?? 50 };
      };
      const nodeMap = new Map(state.nodes.map((n) => [n.id, n]));
      const linesSvg: string[] = [];
      for (const node of state.nodes) {
        const p1 = getPos(node);
        for (const nextId of node.nextIds) {
          const next = nodeMap.get(nextId);
          if (!next) continue;
          const p2 = getPos(next);
          const stroke = node.cleared ? '#4fa866' : '#4a413b';
          linesSvg.push(
            `<line x1="${p1.x}%" y1="${p1.y}%" x2="${p2.x}%" y2="${p2.y}%" stroke="${stroke}" stroke-width="2" stroke-dasharray="5,5" />`
          );
        }
      }

      mapSectionHtml = `
        <div class="realm-progress-wrap" style="margin:0">
          <div class="realm-progress-head">
            <span>Realm ${state.realmLevel} / ${state.maxRealmLevels} · ${state.activeRegionName}</span>
            <span>${progressPct}% to Omniking</span>
          </div>
          <div class="realm-progress-track">
            <div class="realm-progress-fill" style="width:${progressPct}%"></div>
          </div>
        </div>
        <div class="map-canvas-wrap" id="pause-map-stage" style="height:282px">
          <svg class="map-svg">${linesSvg.join('')}</svg>
        </div>
      `;
    } else {
      mapSectionHtml = `
        <div class="run-build-strip" style="margin:6px 0">
          <div>Mode: <strong>Endless Skirmish (Milestone 1)</strong></div>
          <div>Defenders Slain: <strong>${formatNumber(state.totalKills)}</strong></div>
          <div>Skeletons Raised: <strong>${formatNumber(state.corpsesRaised)}</strong></div>
          <div>Time: <strong>${formatRunTime(state.runTimeSeconds)}</strong></div>
        </div>
      `;
    }

    const kingFlavor: Record<string, string> = {
      fire: 'Commands sweeping infernal flame rings & scorched legions.',
      ice: 'Unleashes freezing permafrost blizzards across the citadel.',
      lightning: 'Calls down rapid multi-strike storm bolts from the clouds.',
      omni: 'Masters Fire, Ice & Storm atop the Eternal Throne (Level 20).',
    };
    const enemyHpBonus = Math.round((state.realmLevel - 1) * 24);

    this.root.innerHTML = `
      <div class="overlay-backdrop">
        <div class="gothic-panel pause-modal">
          <div class="map-header">
            <div>
              <h2 class="map-title">Game Paused · Run Progress</h2>
              <div style="font-size:12px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;margin-top:3px;">
                Press <strong>Escape</strong> to resume battle.
              </div>
            </div>
            <div class="map-stats">
              <div>Kings Slain: <strong style="color:#ffd166">${state.kingsSlain}</strong></div>
              <div>Dragons: <strong>${state.dragonsSlain}</strong></div>
              <div>Kills: <strong>${formatNumber(state.totalKills)}</strong></div>
              <div>Spells: <strong>${spellSummary}</strong></div>
              <div>Time: <strong>${formatRunTime(state.runTimeSeconds)}</strong></div>
            </div>
          </div>

          <div class="pause-body">
            <div class="king-portrait-card el-${state.activeKingElement}">
              <div class="king-portrait-eyebrow">Region Sovereign</div>
              <div class="king-portrait-frame">
                <canvas class="king-portrait-canvas" id="pause-king-canvas" width="200" height="220"></canvas>
              </div>
              <div class="king-portrait-name">${state.activeKingName}</div>
              <div class="king-portrait-badge" style="color:${kingMeta.color}">
                ${kingMeta.icon} ${kingMeta.label} · Realm ${state.realmLevel}
              </div>
              <div class="king-portrait-meta">
                ${kingFlavor[state.activeKingElement] ?? ''}${
                  enemyHpBonus > 0 ? `<br/><strong style="color:#ff9466">+${enemyHpBonus}% Realm Scaling</strong>` : ''
                }
              </div>
            </div>

            <div class="pause-map-col">
              ${mapSectionHtml}
            </div>
          </div>

          <div class="pause-actions">
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button class="gothic-btn primary" id="btn-pause-resume">Resume Battle [Esc]</button>
              <button class="gothic-btn" id="btn-pause-music">Music: ${musicMuted ? 'Off' : 'On'}</button>
              <button class="gothic-btn" id="btn-pause-mute">All Audio: ${audioMuted ? 'Off' : 'On'}</button>
            </div>
            <button class="gothic-btn" id="btn-pause-title">Abandon Run (Title)</button>
          </div>
        </div>
      </div>
    `;

    // Spin up live animated 3D closeup King portrait!
    const portraitCanvas = this.root.querySelector('#pause-king-canvas') as HTMLCanvasElement | null;
    if (portraitCanvas) {
      this.portraitRenderer = new KingPortraitRenderer(portraitCanvas, state.activeKingElement);
    }

    // Populate embedded read-only progress map nodes
    const stage = this.root.querySelector('#pause-map-stage');
    if (stage && state.mode === 'campaign') {
      const getPos = (n: CampaignNode): { x: number; y: number } => {
        const startX = isSevenTier ? 8 : 11;
        const spanX = isSevenTier ? 84 : 78;
        const denom = Math.max(1, state.totalTiers - 1);
        const x = startX + (n.tier / denom) * spanX;
        const laneYs = [21, 50, 79];
        return { x, y: laneYs[n.lane] ?? 50 };
      };
      for (const node of state.nodes) {
        const pos = getPos(node);
        const meta = NODE_META[node.type];
        const dragonMeta =
          node.type === 'dragon_lair' && node.dragonElement
            ? DRAGON_ELEMENT_META[node.dragonElement]
            : null;
        const castleMeta =
          node.type === 'castle' && node.kingElement ? KING_ELEMENT_META[node.kingElement] : null;
        const isCurrent = activeNode?.id === node.id;
        const card = document.createElement('div');
        card.className = `map-node-btn compact ${
          isCurrent ? 'current-battle' : node.cleared ? 'cleared' : 'locked'
        }`;
        card.style.left = `${pos.x}%`;
        card.style.top = `${pos.y}%`;
        card.style.cursor = 'default';
        card.innerHTML = `
          <div class="node-icon">${
            dragonMeta ? `${dragonMeta.icon}🐉` : castleMeta ? `${castleMeta.icon}👑` : meta.icon
          }</div>
          <div class="node-name">${node.name}</div>
          <div class="node-reward-tag">${
            isCurrent ? '⚔ IN BATTLE' : node.cleared ? '✓ Cleared' : dragonMeta ? dragonMeta.label : meta.label
          }</div>
        `;
        stage.appendChild(card);
      }
    }

    this.root.querySelector('#btn-pause-resume')!.addEventListener('click', () => {
      this.callbacks.onResumePause();
    });
    const musicBtn = this.root.querySelector('#btn-pause-music') as HTMLButtonElement;
    musicBtn.addEventListener('click', () => {
      const nowMuted = this.callbacks.onToggleMusic();
      musicBtn.textContent = `Music: ${nowMuted ? 'Off' : 'On'}`;
    });
    const muteBtn = this.root.querySelector('#btn-pause-mute') as HTMLButtonElement;
    muteBtn.addEventListener('click', () => {
      const nowMuted = this.callbacks.onToggleMute();
      muteBtn.textContent = `All Audio: ${nowMuted ? 'Off' : 'On'}`;
    });
    this.root.querySelector('#btn-pause-title')!.addEventListener('click', () => {
      this.callbacks.onReturnTitle();
    });
  }

  private buildTitleEmbersHtml(): string {
    const sparks: string[] = [];
    for (let i = 0; i < 28; i++) {
      const left = ((i * 37) % 98) + 1;
      const size = 3 + (i % 4) * 2;
      const dur = 3.2 + (i % 6) * 0.85;
      const delay = -((i * 0.63) % dur);
      const drift = ((i % 2 === 0 ? 1 : -1) * (16 + (i % 5) * 14));
      sparks.push(
        `<span class="fire-ember" style="left:${left}%;width:${size}px;height:${size}px;animation-duration:${dur.toFixed(2)}s;animation-delay:${delay.toFixed(2)}s;--drift:${drift}px;"></span>`
      );
    }
    return `
      <div class="fire-backdrop-layer">
        <div class="fire-wave"></div>
        <div class="fire-wave wave-2"></div>
        ${sparks.join('')}
      </div>
    `;
  }

  public showTitle(): void {
    this.markOpened();
    this.root.innerHTML = `
      <div class="overlay-backdrop title-fire">
        ${this.buildTitleEmbersHtml()}
        <div class="gothic-panel title-card">
          <div class="title-eyebrow">Dark-Fantasy Horde Auto-Battler · 20 Ascending Realms</div>
          <h1 class="title-main">Undead Conquest</h1>
          <p class="title-sub">
            Raise a swarming skeleton legion, hunt elemental Dragons to upgrade your spells to Tier III,
            topple Fire, Ice, and Storm Kings across 20 increasingly brutal Realms, and dethrone
            <strong>The Omniking</strong>.
          </p>
          <div class="title-actions">
            <button class="gothic-btn necro" id="btn-start-easy">Easy Conquest (5-Town Realms)</button>
            <button class="gothic-btn primary" id="btn-start-campaign">Standard Conquest (5-Town Realms)</button>
            <button class="gothic-btn" id="btn-start-skirmish">Endless Skirmish</button>
          </div>
          <div class="title-pad-status" id="title-pad-status">
            No gamepad active — connect a controller and press any button (A / Trigger) to wake it
          </div>
          <div class="title-features">
            <div>
              <strong>20 Realms &amp; The Omniking</strong>
              Slay Elemental Kings to unlock the Inter-Region Atlas, climbing 20 harder tiers to the Omniking.
            </div>
            <div>
              <strong>3-Tier Elemental Spells</strong>
              Start with all 4 spells; conquer Dragon Lairs &amp; Shrines to evolve Fire, Ice, Volt &amp; Volley.
            </div>
            <div>
              <strong>Soul Siphon &amp; Golems</strong>
              Heal on every kill, stack city Regeneration, and forge persistent Clay, Stone &amp; Blood Golems.
            </div>
          </div>
        </div>
      </div>
    `;

    this.padStatusEl = this.root.querySelector('#title-pad-status');

    this.root.querySelector('#btn-start-easy')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onStartCampaign('easy');
    });
    this.root.querySelector('#btn-start-campaign')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onStartCampaign('standard');
    });
    this.root.querySelector('#btn-start-skirmish')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onStartSkirmish();
    });
  }

  public showWorldMap(state: CampaignState): void {
    this.markOpened();
    this.padStatusEl = null;
    const availableIds = getAvailableNodeIds(state);
    const isSevenTier = state.totalTiers === 7;
    const kingMeta = KING_ELEMENT_META[state.activeKingElement];
    const enemyPowerBonus = Math.round((state.realmLevel - 1) * 24);

    const getPos = (n: CampaignNode): { x: number; y: number } => {
      const startX = isSevenTier ? 8 : 11;
      const spanX = isSevenTier ? 84 : 78;
      const denom = Math.max(1, state.totalTiers - 1);
      const x = startX + (n.tier / denom) * spanX;
      const laneYs = [21, 50, 79];
      return { x, y: laneYs[n.lane] ?? 50 };
    };

    const tierNames = isSevenTier
      ? [
          'I · Outskirts',
          'II · Hamlets',
          'III · Borders',
          'IV · Provinces',
          'V · Heartland',
          'VI · Bastion',
          'VII · Capital',
        ]
      : [
          'Tier I · Outskirts',
          'Tier II · Borderlands',
          'Tier III · Provinces',
          'Tier IV · Heartland',
          'Tier V · Capital',
        ];

    const nodeMap = new Map(state.nodes.map((n) => [n.id, n]));
    const linesSvg: string[] = [];

    for (const node of state.nodes) {
      const p1 = getPos(node);
      for (const nextId of node.nextIds) {
        const next = nodeMap.get(nextId);
        if (!next) continue;
        const p2 = getPos(next);
        const activeEdge =
          (node.cleared && availableIds.has(next.id)) ||
          (node.id === state.currentNodeId && availableIds.has(next.id));
        const stroke = activeEdge ? '#d4a644' : node.cleared ? '#4fa866' : '#4a413b';
        const dash = activeEdge ? '' : 'stroke-dasharray="5,5"';
        linesSvg.push(
          `<line x1="${p1.x}%" y1="${p1.y}%" x2="${p2.x}%" y2="${p2.y}%" stroke="${stroke}" stroke-width="${activeEdge ? 3 : 2}" ${dash} />`
        );
      }
    }

    const spellIcons = SPELL_ORDER.map(
      (s) => `${SPELL_DEFS[s].icon}${ROMAN_TIER[state.spellLevels[s] ?? 1]}`
    ).join(' ');

    this.root.innerHTML = `
      <div class="overlay-backdrop">
        <div class="gothic-panel map-modal">
          <div class="map-header">
            <div>
              <h2 class="map-title">Realm ${state.realmLevel} / ${state.maxRealmLevels} · ${state.activeRegionName}</h2>
              <div style="font-size:12px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;margin-top:3px;">
                Ruler: <strong style="color:${kingMeta.color}">${kingMeta.icon} ${state.activeKingName} (${kingMeta.label})</strong>
                ${enemyPowerBonus > 0 ? ` · Enemy Scaling: <strong style="color:#e6765c">+${enemyPowerBonus}% HP</strong>` : ''}
              </div>
            </div>
            <div class="map-stats">
              <div>Royal Gold: <strong style="color:${state.royalGold >= 70 ? '#e05246' : '#d4a644'}">${Math.floor(state.royalGold)}%</strong></div>
              <div>Skeletons: <strong>${state.startingSkeletons} / ${state.skeletonCap}</strong></div>
              <div>Sustain: <strong style="color:#78e08f">+${state.soulSiphonHeal}/kill · +${state.hpRegen.toFixed(1)}/s</strong></div>
              <div>Golems: <strong>${state.golems.length}</strong></div>
              <div>Spells: <strong>${spellIcons}</strong></div>
            </div>
          </div>

          <div class="map-tier-labels" style="grid-template-columns: repeat(${state.totalTiers}, 1fr)">
            ${tierNames.map((label) => `<div>${label}</div>`).join('')}
          </div>

          <div class="map-canvas-wrap" id="map-nodes-stage">
            <svg class="map-svg">${linesSvg.join('')}</svg>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div style="font-size:12px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;">
              ${state.golems.length > 0 ? `Active Golems: ${state.golems.map((g) => `${g.name} (${g.hp}/${g.maxHp})`).join(' · ')}` : 'Conquer a Foundry Garrison to forge a persistent Golem, or slay Dragons to upgrade elemental spells.'}
            </div>
            <button class="gothic-btn" id="btn-map-title">Abandon Run</button>
          </div>
        </div>
      </div>
    `;

    const stage = this.root.querySelector('#map-nodes-stage')!;
    for (const node of state.nodes) {
      const pos = getPos(node);
      const meta = NODE_META[node.type];
      const themeMeta = TOWN_THEME_META[node.townTheme];
      const dragonMeta =
        node.type === 'dragon_lair' && node.dragonElement
          ? DRAGON_ELEMENT_META[node.dragonElement]
          : null;
      const castleKingMeta =
        node.type === 'castle' && node.kingElement ? KING_ELEMENT_META[node.kingElement] : null;
      const isAvailable = availableIds.has(node.id);
      const btn = document.createElement('button');
      const themeClass =
        node.townTheme === 'fire' || node.townTheme === 'ice' || node.townTheme === 'lightning'
          ? `dragon-${node.townTheme}`
          : node.townTheme === 'omni'
            ? 'omni-node'
            : `theme-${node.townTheme}`;
      btn.className = `map-node-btn ${isSevenTier ? 'compact' : ''} ${
        node.type === 'castle' ? 'boss' : ''
      } ${themeClass} ${
        node.cleared ? 'cleared' : isAvailable ? 'available' : 'locked'
      }`;
      btn.style.left = `${pos.x}%`;
      btn.style.top = `${pos.y}%`;
      btn.disabled = !isAvailable;
      btn.innerHTML = `
        <div class="node-icon">${
          dragonMeta
            ? `${dragonMeta.icon}🐉`
            : castleKingMeta
              ? `${castleKingMeta.icon}👑`
              : `${themeMeta.icon}`
        }</div>
        <div class="node-name">${node.name}</div>
        <div class="node-type" style="color:${isAvailable ? themeMeta.color : ''}">${
          dragonMeta
            ? dragonMeta.label
            : castleKingMeta
              ? castleKingMeta.label
              : `${themeMeta.label} · ${meta.label}`
        }</div>
        <div class="node-reward-tag">${
          node.cleared
            ? 'Conquered'
            : dragonMeta
              ? dragonMeta.rewardTag
              : castleKingMeta
                ? castleKingMeta.boonSummary
                : themeMeta.rewardHint
        }</div>
      `;
      if (isAvailable) {
        btn.addEventListener('click', () => {
          if (!this.canInteract()) return;
          this.callbacks.onSelectNode(node);
        });
      }
      stage.appendChild(btn);
    }

    this.root.querySelector('#btn-map-title')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onReturnTitle();
    });
  }

  /**
   * Inter-Region Map ("Atlas of Realms") shown after each King slay!
   * Displays the 20-level branching path between Elemental Kings up to Level 20: The Omniking.
   */
  public showRegionMap(state: CampaignState): void {
    this.markOpened();
    this.padStatusEl = null;

    const availableIds = getAvailableRegionIds(state);
    const colSpacing = 152;
    const padX = 88;
    const totalWidth = padX * 2 + (state.maxRealmLevels - 1) * colSpacing;
    const laneYs = [22, 54, 83];

    const getPosPx = (r: RegionNode): { x: number; yPct: number } => ({
      x: padX + (r.level - 1) * colSpacing,
      yPct: laneYs[r.lane] ?? 54,
    });

    const regionMap = new Map(state.regionAtlas.map((r) => [r.id, r]));
    const linesSvg: string[] = [];

    for (const r of state.regionAtlas) {
      const p1 = getPosPx(r);
      for (const nid of r.nextIds) {
        const nxt = regionMap.get(nid);
        if (!nxt) continue;
        const p2 = getPosPx(nxt);
        const activeEdge = r.id === state.currentRegionId && availableIds.has(nxt.id);
        const stroke = activeEdge ? '#ffd166' : r.cleared && nxt.cleared ? '#4fa866' : '#4a413b';
        const dash = activeEdge ? '' : 'stroke-dasharray="6,5"';
        linesSvg.push(
          `<line x1="${p1.x}" y1="${p1.yPct}%" x2="${p2.x}" y2="${p2.yPct}%" stroke="${stroke}" stroke-width="${activeEdge ? 3.5 : 2}" ${dash} />`
        );
      }
    }

    const levelTags: string[] = [];
    const nextLevel = Math.min(state.maxRealmLevels, state.realmLevel + 1);
    for (let lvl = 1; lvl <= state.maxRealmLevels; lvl++) {
      const x = padX + (lvl - 1) * colSpacing;
      const cls =
        lvl === state.maxRealmLevels ? 'omni' : lvl === nextLevel ? 'current' : '';
      levelTags.push(
        `<div class="atlas-level-tag ${cls}" style="left:${x}px">${
          lvl === state.maxRealmLevels ? 'LVL 20 · OMNIKING' : `REALM ${lvl}`
        }</div>`
      );
    }

    const spellIcons = SPELL_ORDER.map(
      (s) => `${SPELL_DEFS[s].icon}${ROMAN_TIER[state.spellLevels[s] ?? 1]}`
    ).join(' ');

    this.root.innerHTML = `
      <div class="overlay-backdrop">
        <div class="gothic-panel map-modal">
          <div class="map-header">
            <div>
              <h2 class="map-title">Atlas of Realms · Choose Your Path (Level ${nextLevel} / ${state.maxRealmLevels})</h2>
              <div style="font-size:12px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;margin-top:3px;">
                ${state.activeKingName} fell! Select the next Elemental King's Region. Every Realm grows deadlier until <strong>Level 20: The Omniking</strong>.
              </div>
            </div>
            <div class="map-stats">
              <div>Kings Slain: <strong style="color:#ffd166">${state.kingsSlain}</strong></div>
              <div>Skeletons: <strong>${state.startingSkeletons} / ${state.skeletonCap}</strong></div>
              <div>Spell Power: <strong style="color:#78e08f">${Math.round(state.spellPower * 100)}%</strong></div>
              <div>Spells: <strong>${spellIcons}</strong></div>
            </div>
          </div>

          <div class="atlas-scroll-wrap" id="atlas-scroll">
            <div class="atlas-inner" id="atlas-stage" style="width:${totalWidth}px">
              <svg class="map-svg" width="${totalWidth}" height="365">${linesSvg.join('')}</svg>
              ${levelTags.join('')}
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div style="font-size:12px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;">
              Next Realm Scaling: <strong style="color:#ff865c">+${Math.round((nextLevel - 1) * 24)}% Enemy HP · +${Math.round((nextLevel - 1) * 16)}% Enemy Damage</strong> · Golems fully repaired &amp; Royal Gold reset.
            </div>
            <button class="gothic-btn" id="btn-atlas-title">Abandon Run</button>
          </div>
        </div>
      </div>
    `;

    const stage = this.root.querySelector('#atlas-stage')!;
    for (const r of state.regionAtlas) {
      const pos = getPosPx(r);
      const meta = KING_ELEMENT_META[r.element];
      const isAvailable = availableIds.has(r.id);
      const isCurrent = r.id === state.currentRegionId;
      const btn = document.createElement('button');
      const elClass = r.element === 'omni' ? 'omni-node' : `dragon-${r.element}`;
      btn.className = `map-node-btn compact ${elClass} ${
        r.cleared ? 'cleared' : isAvailable ? 'available' : 'locked'
      }`;
      btn.style.left = `${pos.x}px`;
      btn.style.top = `${pos.yPct}%`;
      btn.disabled = !isAvailable;
      btn.innerHTML = `
        <div class="node-icon">${meta.icon}</div>
        <div class="node-name">${r.name}</div>
        <div class="node-type" style="color:${isAvailable || isCurrent ? meta.color : ''}">${meta.label}</div>
        <div class="node-reward-tag">${
          r.cleared ? 'Conquered' : r.element === 'omni' ? 'Final Boss' : `+${(r.level - 1) * 24}% HP`
        }</div>
      `;
      if (isAvailable) {
        btn.addEventListener('click', () => {
          if (!this.canInteract()) return;
          this.callbacks.onSelectRegion(r);
        });
      }
      stage.appendChild(btn);
    }

    // Auto-scroll atlas smoothly to center on the next available Realm Level
    const scrollEl = this.root.querySelector('#atlas-scroll') as HTMLElement | null;
    if (scrollEl) {
      const targetX = padX + (nextLevel - 1) * colSpacing - scrollEl.clientWidth * 0.42;
      scrollEl.scrollLeft = Math.max(0, targetX);
    }

    this.root.querySelector('#btn-atlas-title')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onReturnTitle();
    });
  }

  public showRewards(node: CampaignNode, options: RewardOption[], isKingReward = false): void {
    this.markOpened();
    this.padStatusEl = null;
    this.root.innerHTML = `
      <div class="overlay-backdrop">
        <div class="gothic-panel reward-modal">
          <div class="title-eyebrow">${isKingReward ? 'Sovereign Dethroned' : 'Town Conquered'}</div>
          <h2 class="map-title" style="margin-bottom:6px">${
            isKingReward ? `${node.bossName} Has Fallen!` : `${node.name} Has Fallen`
          }</h2>
          <p style="margin:0;font-size:13px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;">
            ${
              isKingReward
                ? 'Claim your Sovereign Crown Boon before charting your path to the next Region on the Atlas of Realms.'
                : `${node.bossName} was defeated. Claim your spoil of conquest before advancing across the region.`
            }
          </p>
          <div class="reward-grid" id="reward-cards"></div>
        </div>
      </div>
    `;

    const grid = this.root.querySelector('#reward-cards')!;
    options.forEach((opt) => {
      const card = document.createElement('button');
      card.className = 'reward-card';
      card.innerHTML = `
        <div class="reward-card-icon">${opt.icon}</div>
        <div class="reward-card-title">${opt.title}</div>
        <div class="reward-card-desc">${opt.description}</div>
        <div class="reward-card-tag">${opt.tag}</div>
      `;
      card.addEventListener('click', () => {
        if (!this.canInteract()) return;
        this.callbacks.onPickReward(opt, isKingReward);
      });
      grid.appendChild(card);
    });
  }

  public showVictory(state: CampaignState): void {
    this.markOpened();
    this.padStatusEl = null;
    const spellSummary = SPELL_ORDER.map(
      (s) => `${SPELL_DEFS[s].icon} ${ROMAN_TIER[state.spellLevels[s] ?? 1]}`
    ).join(' · ');

    this.root.innerHTML = `
      <div class="overlay-backdrop title-fire">
        ${this.buildTitleEmbersHtml()}
        <div class="gothic-panel defeat-card">
          <div class="title-eyebrow" style="color:#ffd166">Absolute Dominion · Level 20 Cleared</div>
          <h1 class="title-main" style="font-size:40px">The Omniking Has Fallen</h1>
          <p class="title-sub" style="margin-bottom:16px">
            Aurelius, The Omniking, lies shattered beneath your legion. All twenty realms bow to eternal undeath!
          </p>
          <div class="run-stats-grid">
            <div class="run-stat-box"><div class="run-stat-label">Realms Conquered</div><div class="run-stat-value">${state.realmLevel} / ${state.maxRealmLevels}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Kings Slain</div><div class="run-stat-value">${state.kingsSlain}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Dragons Slain</div><div class="run-stat-value">${state.dragonsSlain}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Time</div><div class="run-stat-value">${formatRunTime(state.runTimeSeconds)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Towns Conquered</div><div class="run-stat-value">${state.conqueredCount}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Defenders Slain</div><div class="run-stat-value">${formatNumber(state.totalKills)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Skeletons Raised</div><div class="run-stat-value">${formatNumber(state.corpsesRaised)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Damage Dealt</div><div class="run-stat-value">${formatNumber(state.totalDamageDealt)}</div></div>
          </div>
          <div class="run-build-strip">
            <div>Spells: <strong>${spellSummary}</strong></div>
            <div>Spell Power: <strong>${Math.round(state.spellPower * 100)}%</strong></div>
            <div>Skeleton Cap: <strong>${state.skeletonCap}</strong></div>
            <div>Golems: <strong>${state.golems.length}</strong></div>
          </div>
          <div class="title-actions">
            <button class="gothic-btn primary" id="btn-win-again">New Conquest</button>
            <button class="gothic-btn" id="btn-win-title">Title Screen</button>
          </div>
        </div>
      </div>
    `;
    this.root.querySelector('#btn-win-again')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onStartCampaign(state.difficulty);
    });
    this.root.querySelector('#btn-win-title')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onReturnTitle();
    });
  }

  public showDefeat(reason: string, state: CampaignState): void {
    this.markOpened();
    this.padStatusEl = null;

    const progressPct = Math.min(100, Math.round((state.realmLevel / state.maxRealmLevels) * 100));
    const spellSummary = SPELL_ORDER.map(
      (s) => `${SPELL_DEFS[s].icon} ${ROMAN_TIER[state.spellLevels[s] ?? 1]}`
    ).join(' · ');
    const recentTrail =
      state.conqueredRegions.length > 0
        ? state.conqueredRegions.slice(-5).join(' → ')
        : `${state.activeRegionName} (Realm ${state.realmLevel})`;

    this.root.innerHTML = `
      <div class="overlay-backdrop">
        <div class="gothic-panel defeat-card">
          <div class="title-eyebrow" style="color:#c93338">Conquest Ended · Run Chronicles</div>
          <h1 class="title-main" style="font-size:36px">Banished to Dust</h1>
          <p class="title-sub" style="margin:8px auto 12px">${reason}</p>

          ${
            state.mode === 'campaign'
              ? `
                <div class="realm-progress-wrap">
                  <div class="realm-progress-head">
                    <span>Road to The Omniking · Realm Level ${state.realmLevel} / ${state.maxRealmLevels} (${state.difficulty === 'easy' ? '7-Tier Easy' : '5-Tier Standard'})</span>
                    <span>${progressPct}%</span>
                  </div>
                  <div class="realm-progress-track">
                    <div class="realm-progress-fill" style="width:${progressPct}%"></div>
                  </div>
                </div>
              `
              : ''
          }

          <div class="run-stats-grid">
            <div class="run-stat-box"><div class="run-stat-label">Realm Level</div><div class="run-stat-value">${state.mode === 'campaign' ? `${state.realmLevel} / ${state.maxRealmLevels}` : 'Skirmish'}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Kings Slain</div><div class="run-stat-value">${state.kingsSlain}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Dragons Slain</div><div class="run-stat-value">${state.dragonsSlain}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Towns Conquered</div><div class="run-stat-value">${state.conqueredCount}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Defenders Slain</div><div class="run-stat-value">${formatNumber(state.totalKills)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Skeletons Raised</div><div class="run-stat-value">${formatNumber(state.corpsesRaised)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Damage Dealt</div><div class="run-stat-value">${formatNumber(state.totalDamageDealt)}</div></div>
            <div class="run-stat-box"><div class="run-stat-label">Time Survived</div><div class="run-stat-value">${formatRunTime(state.runTimeSeconds)}</div></div>
          </div>

          <div class="run-build-strip">
            <div>Spells: <strong>${spellSummary}</strong></div>
            <div>Spell Power: <strong>${Math.round(state.spellPower * 100)}%</strong></div>
            <div>Skeleton Cap: <strong>${state.skeletonCap}</strong></div>
            <div>Sustain: <strong>+${state.soulSiphonHeal}/kill · +${state.hpRegen.toFixed(1)}/s</strong></div>
            <div>Golems: <strong>${state.golems.length}</strong></div>
            <div style="width:100%;font-size:11px;border-top:1px solid rgba(255,255,255,0.06);padding-top:6px;">
              Conquest Trail: <strong>${recentTrail}</strong>
            </div>
          </div>

          <div class="title-actions">
            <button class="gothic-btn necro" id="btn-retry-easy">Easy Conquest</button>
            <button class="gothic-btn primary" id="btn-retry-campaign">Standard Conquest</button>
            <button class="gothic-btn" id="btn-lose-title">Title Screen</button>
          </div>
        </div>
      </div>
    `;
    this.root.querySelector('#btn-retry-easy')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onStartCampaign('easy');
    });
    this.root.querySelector('#btn-retry-campaign')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onStartCampaign('standard');
    });
    this.root.querySelector('#btn-lose-title')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onReturnTitle();
    });
  }
}
