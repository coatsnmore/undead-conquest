import {
  DRAGON_ELEMENT_META,
  getAvailableNodeIds,
  getAvailableRegionIds,
  KING_ELEMENT_META,
  NODE_META,
  TOWN_THEME_META,
  type ShopItem,
} from '../campaign/mapGen';
import type { MenuGamepadEvent } from '../core/input';
import {
  getActiveSlot,
  getSpentTalentPoints,
  MAX_TALENT_RANK,
  MAX_TOTAL_TALENT_POINTS,
  TALENT_DEFS,
  TALENT_ORDER,
  type SaveSlotData,
  type SaveStore,
} from '../core/progression';
import { KingPortraitRenderer } from './kingPortrait';
import { SPECIAL_EVENT_META } from '../sim/specialEvents';
import {
  ROMAN_TIER,
  SPELL_DEFS,
  SPELL_ORDER,
  type CampaignNode,
  type CampaignState,
  type Difficulty,
  type RegionNode,
  type RewardOption,
  type TalentId,
} from '../types';

export interface OverlayCallbacks {
  onStartCampaign: (difficulty: Difficulty) => void;
  onResumeSavedRun: () => void;
  onStartSkirmish: () => void;
  onSelectSaveSlot: (slotIndex: number) => void;
  onDeleteSaveSlot: (slotIndex: number) => void;
  onOpenTalents: (returnTo: 'title' | 'world' | 'region') => void;
  onUnlockTalent: (talentId: TalentId, returnTo: 'title' | 'world' | 'region') => void;
  onCloseTalents: (returnTo: 'title' | 'world' | 'region') => void;
  onSelectNode: (node: CampaignNode) => void;
  onSelectRegion: (region: RegionNode) => void;
  onPickReward: (option: RewardOption, isKingReward: boolean) => void;
  onOpenShop: (returnTo: 'world' | 'region') => void;
  onBuyShopItem: (item: ShopItem, returnTo: 'world' | 'region') => void;
  onCloseShop: (returnTo: 'world' | 'region') => void;
  onSaveGame: () => void;
  onLoadGame: () => void;
  onExportTelemetry: () => void;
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
  private rewardKeyHandler: ((e: KeyboardEvent) => void) | null = null;

  constructor(
    private readonly root: HTMLElement,
    private readonly callbacks: OverlayCallbacks
  ) {
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement) {
        this.unlockEscapeKey();
      }
      this.syncFullscreenButtons();
    });
  }

  private lockEscapeKey(): void {
    const kb = (navigator as Navigator & { keyboard?: { lock?: (keys: string[]) => Promise<void> } }).keyboard;
    if (kb?.lock) {
      void kb.lock(['Escape']).catch(() => { });
    }
  }

  private unlockEscapeKey(): void {
    const kb = (navigator as Navigator & { keyboard?: { unlock?: () => void } }).keyboard;
    if (kb?.unlock) {
      try {
        kb.unlock();
      } catch {
        // Ignore if not locked
      }
    }
  }

  private isFullscreen(): boolean {
    return Boolean(document.fullscreenElement);
  }

  private async toggleFullscreen(): Promise<void> {
    try {
      if (document.fullscreenElement) {
        this.unlockEscapeKey();
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
        // Lock Escape key while in fullscreen so tapping Esc toggles Pause instead of cancelling fullscreen!
        this.lockEscapeKey();
      }
    } catch {
      // Ignore browser permission/gesture rejections gracefully
    }
    this.syncFullscreenButtons();
  }

  private syncFullscreenButtons(): void {
    const label = `Display: ${this.isFullscreen() ? 'Fullscreen' : 'Windowed'}`;
    this.root.querySelectorAll<HTMLButtonElement>('[data-fullscreen-btn]').forEach((btn) => {
      btn.textContent = label;
    });
  }

  private disposePortrait(): void {
    if (this.portraitRenderer) {
      this.portraitRenderer.dispose();
      this.portraitRenderer = null;
    }
  }

  private clearRewardHotkeys(): void {
    if (this.rewardKeyHandler) {
      window.removeEventListener('keydown', this.rewardKeyHandler);
      this.rewardKeyHandler = null;
    }
  }

  private canInteract(): boolean {
    return performance.now() - this.openedAt >= 350;
  }

  private markOpened(isPause = false): void {
    this.disposePortrait();
    this.clearRewardHotkeys();
    this.isOpen = true;
    this.isPauseOpen = isPause;
    this.openedAt = performance.now();
    this.focusIndex = 0;
    this.root.classList.add('active');
  }

  public hide(): void {
    this.disposePortrait();
    this.clearRewardHotkeys();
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
  /**
   * Clean, minimalist Escape Pause Menu showing ONLY:
   * - Animated etched Pause title
   * - Live animated 3D Current King portrait
   * - Animated elemental-themed menu items (each a distinct element)
   */
  public showPauseMenu(
    state: CampaignState,
    _activeNode: CampaignNode | null,
    musicMuted: boolean,
    audioMuted: boolean,
    hasSavedRun = false
  ): void {
    this.markOpened(true);
    this.padStatusEl = null;

    const kingMeta = KING_ELEMENT_META[state.activeKingElement];
    const kingFontClass =
      state.activeKingElement === 'fire'
        ? 'el-font-fire'
        : state.activeKingElement === 'ice'
          ? 'el-font-ice'
          : state.activeKingElement === 'lightning'
            ? 'el-font-lightning'
            : 'el-font-gold';

    this.root.innerHTML = `
      <div class="overlay-backdrop">
        <div class="gothic-panel pause-modal pause-simple gravestone-panel">
          <div class="gravestone-cracks" aria-hidden="true"></div>
          <h2 class="gravestone-title pause-etched-title">Paused</h2>

          <div class="pause-simple-body">
            <div class="king-portrait-card el-${state.activeKingElement}">
              <div class="king-portrait-frame">
                <canvas class="king-portrait-canvas" id="pause-king-canvas" width="200" height="220"></canvas>
              </div>
              <div class="king-portrait-name elem-font ${kingFontClass}">${state.activeKingName}</div>
              <div class="king-portrait-badge elem-font ${kingFontClass}">
                ${kingMeta.icon} ${kingMeta.label} · Realm ${state.realmLevel}
              </div>
            </div>

            <div class="pause-menu-stack">
              <button class="gothic-btn menu-item-btn elem-font el-font-necro" id="btn-pause-resume">Resume</button>
              ${state.mode === 'campaign'
        ? `<button class="gothic-btn menu-item-btn elem-font el-font-gold" id="btn-pause-save">Save Game</button>
                     <button class="gothic-btn menu-item-btn elem-font el-font-ice" id="btn-pause-load" ${hasSavedRun ? '' : 'disabled'}>Load Game</button>`
        : ''
      }
              <button class="gothic-btn menu-item-btn elem-font el-font-arcane" id="btn-pause-fullscreen" data-fullscreen-btn>Display: ${this.isFullscreen() ? 'Fullscreen' : 'Windowed'}</button>
              <button class="gothic-btn menu-item-btn elem-font el-font-lightning" id="btn-pause-music">Music: ${musicMuted ? 'Off' : 'On'}</button>
              <button class="gothic-btn menu-item-btn elem-font el-font-fire" id="btn-pause-mute">Audio: ${audioMuted ? 'Off' : 'On'}</button>
              <button class="gothic-btn menu-item-btn elem-font el-font-forest" id="btn-pause-telemetry">Export Telemetry</button>
              <button class="gothic-btn menu-item-btn elem-font el-font-blood" id="btn-pause-title">Main Menu</button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Spin up live animated 3D closeup King portrait!
    const portraitCanvas = this.root.querySelector('#pause-king-canvas') as HTMLCanvasElement | null;
    if (portraitCanvas) {
      this.portraitRenderer = new KingPortraitRenderer(portraitCanvas, state.activeKingElement);
    }

    this.root.querySelector('#btn-pause-resume')!.addEventListener('click', () => {
      this.callbacks.onResumePause();
    });
    const saveBtn = this.root.querySelector('#btn-pause-save') as HTMLButtonElement | null;
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        this.callbacks.onSaveGame();
        saveBtn.textContent = '✓ Saved';
        window.setTimeout(() => {
          saveBtn.textContent = 'Save Game';
        }, 1400);
      });
    }
    const loadBtn = this.root.querySelector('#btn-pause-load') as HTMLButtonElement | null;
    if (loadBtn && hasSavedRun) {
      loadBtn.addEventListener('click', () => {
        this.callbacks.onLoadGame();
      });
    }
    this.root.querySelector('#btn-pause-telemetry')!.addEventListener('click', () => {
      this.callbacks.onExportTelemetry();
    });
    this.root.querySelector('#btn-pause-fullscreen')!.addEventListener('click', () => {
      void this.toggleFullscreen();
    });
    const musicBtn = this.root.querySelector('#btn-pause-music') as HTMLButtonElement;
    musicBtn.addEventListener('click', () => {
      const nowMuted = this.callbacks.onToggleMusic();
      musicBtn.textContent = `Music: ${nowMuted ? 'Off' : 'On'}`;
    });
    const muteBtn = this.root.querySelector('#btn-pause-mute') as HTMLButtonElement;
    muteBtn.addEventListener('click', () => {
      const nowMuted = this.callbacks.onToggleMute();
      muteBtn.textContent = `Audio: ${nowMuted ? 'Off' : 'On'}`;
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

  public showTitle(store: SaveStore): void {
    this.markOpened();
    this.padStatusEl = null;
    const activeSlot = getActiveSlot(store);
    const spent = getSpentTalentPoints(activeSlot.talents);
    const hasSavedRun = Boolean(activeSlot.savedRun);
    let confirmDeleteArmed = false;

    const slotFontClasses = ['el-font-necro', 'el-font-ice', 'el-font-fire'];
    const slotCardsHtml = store.slots
      .map((s) => {
        const isSel = s.slotIndex === store.activeSlot;
        const sSpent = getSpentTalentPoints(s.talents);
        const runTag = s.savedRun
          ? `Realm ${s.savedRun.realmLevel}`
          : s.bestRealm > 0
            ? `Best R${s.bestRealm}`
            : 'New';
        return `
          <button class="save-slot-card ${isSel ? 'selected' : ''}" data-slot-idx="${s.slotIndex}">
            <div class="save-slot-head">
              <strong class="elem-font ${slotFontClasses[s.slotIndex]}">Slot ${s.slotIndex + 1}</strong>
              <span class="elem-font el-font-gold">⭐ ${s.talentPoints} (${sSpent}/${MAX_TOTAL_TALENT_POINTS})</span>
            </div>
            <div class="save-slot-meta">${runTag}</div>
          </button>
        `;
      })
      .join('');

    this.root.innerHTML = `
      <div class="overlay-backdrop title-fire">
        ${this.buildTitleEmbersHtml()}
        <div class="gothic-panel title-card title-gravestone gravestone-panel">
          <div class="gravestone-cracks" aria-hidden="true"></div>
          <div class="gravestone-rune-divider" aria-hidden="true">✦ ☠ ✦</div>
          <h1 class="gravestone-title">Undead Conquest</h1>

          <div class="save-slots-row" id="title-save-slots">
            ${slotCardsHtml}
          </div>

          <div class="title-actions difficulty-row">
            <button class="gothic-btn diff-easy menu-item-btn elem-font el-font-forest" id="btn-start-easy">Easy</button>
            <button class="gothic-btn diff-normal menu-item-btn elem-font el-font-ice" id="btn-start-campaign">Normal</button>
            <button class="gothic-btn diff-hard menu-item-btn elem-font el-font-fire" id="btn-start-hard">Hard</button>
          </div>

          <div class="title-menu-stack">
            ${hasSavedRun
        ? `<button class="gothic-btn menu-item-btn elem-font el-font-gold" id="btn-resume-saved">Continue Slot ${activeSlot.slotIndex + 1} · Realm ${activeSlot.savedRun!.realmLevel}</button>`
        : ''
      }
            <button class="gothic-btn menu-item-btn elem-font el-font-lightning" id="btn-open-talents">
              Talent Tree (${activeSlot.talentPoints > 0 ? `${activeSlot.talentPoints} Pt` : `${spent}/${MAX_TOTAL_TALENT_POINTS}`})
            </button>
            <button class="gothic-btn menu-item-btn elem-font el-font-arcane" id="btn-start-skirmish">Endless Skirmish</button>
            <button class="gothic-btn menu-item-btn elem-font el-font-necro" id="btn-title-fullscreen" data-fullscreen-btn>Display: ${this.isFullscreen() ? 'Fullscreen' : 'Windowed'}</button>
            <button class="gothic-btn danger-reset menu-item-btn elem-font el-font-blood" id="btn-delete-save">Delete Progression</button>
          </div>
        </div>
      </div>
    `;

    this.root.querySelectorAll<HTMLButtonElement>('[data-slot-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.canInteract()) return;
        const idx = Number(btn.dataset.slotIdx ?? '0');
        this.callbacks.onSelectSaveSlot(idx);
      });
    });

    this.root.querySelector('#btn-start-easy')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onStartCampaign('easy');
    });
    this.root.querySelector('#btn-start-campaign')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onStartCampaign('standard');
    });
    this.root.querySelector('#btn-start-hard')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onStartCampaign('hard');
    });
    const resumeBtn = this.root.querySelector('#btn-resume-saved');
    if (resumeBtn) {
      resumeBtn.addEventListener('click', () => {
        if (!this.canInteract()) return;
        this.callbacks.onResumeSavedRun();
      });
    }
    this.root.querySelector('#btn-open-talents')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenTalents('title');
    });
    this.root.querySelector('#btn-start-skirmish')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onStartSkirmish();
    });
    this.root.querySelector('#btn-title-fullscreen')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      void this.toggleFullscreen();
    });
    const delBtn = this.root.querySelector('#btn-delete-save') as HTMLButtonElement;
    delBtn.addEventListener('click', () => {
      if (!this.canInteract()) return;
      if (!confirmDeleteArmed) {
        confirmDeleteArmed = true;
        delBtn.textContent = `Confirm Wipe Slot ${activeSlot.slotIndex + 1}?`;
        return;
      }
      this.callbacks.onDeleteSaveSlot(activeSlot.slotIndex);
    });
  }

  public showTalentTree(
    slot: SaveSlotData,
    returnTo: 'title' | 'world' | 'region',
    justUnlockedName?: string,
    isRunStart = false
  ): void {
    this.markOpened();
    this.padStatusEl = null;
    const spent = getSpentTalentPoints(slot.talents);

    this.root.innerHTML = `
      <div class="overlay-backdrop">
        <div class="gothic-panel talent-modal">
          <div class="map-header">
            <div>
              <div class="title-eyebrow" style="color:#ffd166;margin-bottom:4px">${isRunStart
        ? `Begin Conquest · Crypt Slot ${slot.slotIndex + 1}`
        : `Persistent Progression · Crypt Slot ${slot.slotIndex + 1}`
      }</div>
              <h2 class="map-title elem-font el-font-lightning">Necromancer Talent Tree</h2>
            </div>
            <div class="map-stats">
              <div>Unspent Points: <strong style="color:#ffd166;font-size:15px">⭐ ${slot.talentPoints}</strong></div>
              <div>Total Spent: <strong>${spent} / ${MAX_TOTAL_TALENT_POINTS}</strong></div>
              <div>Omniking Kills: <strong style="color:#78e08f">👑 ${slot.omnibossKills}</strong></div>
            </div>
          </div>

          <div style="font-size:12px;color:${justUnlockedName ? '#78e08f' : '#938a7a'};font-family:'Trebuchet MS',sans-serif;">
            ${justUnlockedName
        ? `✓ Unlocked rank in ${justUnlockedName}! Spend more points or continue with remaining points banked.`
        : isRunStart
          ? 'Spend your starting Talent Point now — or bank unspent points for later — then click Begin Conquest!'
          : 'Earn +1 Talent Point for every Town/Castle Boss slain and +1 bonus point on Omniking victory (max 3 ranks/branch, 30 total). Unspent points are saved.'
      }
          </div>

          <div class="talent-grid" id="talent-cards"></div>

          <div style="display:flex;justify-content:flex-end;">
            <button class="gothic-btn primary elem-font el-font-gold" id="btn-talent-back">
              ${isRunStart
        ? 'Begin Conquest →'
        : `Return to ${returnTo === 'title' ? 'Main Menu' : returnTo === 'region' ? 'Atlas of Realms' : 'Region Map'}`
      }
            </button>
          </div>
        </div>
      </div>
    `;

    const grid = this.root.querySelector('#talent-cards')!;
    for (const id of TALENT_ORDER) {
      const def = TALENT_DEFS[id];
      const rank = slot.talents[id] ?? 0;
      const maxed = rank >= MAX_TALENT_RANK;
      const canBuy = !maxed && slot.talentPoints > 0 && spent < MAX_TOTAL_TALENT_POINTS;
      const pips = Array.from({ length: MAX_TALENT_RANK }, (_, i) => (i < rank ? '●' : '○')).join(' ');

      const card = document.createElement('button');
      card.className = `reward-card talent-card ${maxed ? 'maxed' : canBuy ? 'available' : 'cant-afford'}`;
      card.disabled = !canBuy;
      card.style.borderColor = maxed ? def.color : '';
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="reward-card-icon" style="color:${def.color}">${def.icon}</span>
          <span class="talent-pips" style="color:${maxed ? '#ffd166' : def.color}">${pips} (${rank}/${MAX_TALENT_RANK})</span>
        </div>
        <div class="reward-card-title">${def.name}</div>
        <div class="reward-card-desc">${def.perRankSummary}</div>
        <div class="talent-ult ${maxed ? 'unlocked' : ''}">
          <strong>${def.ultimateName}:</strong> ${def.ultimateDesc}
        </div>
      `;
      if (canBuy) {
        card.addEventListener('click', () => {
          if (!this.canInteract()) return;
          this.callbacks.onUnlockTalent(id, returnTo);
        });
      }
      grid.appendChild(card);
    }

    this.root.querySelector('#btn-talent-back')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onCloseTalents(returnTo);
    });
  }

  public showWorldMap(state: CampaignState, unspentTalentPoints = 0): void {
    this.markOpened();
    this.padStatusEl = null;
    const availableIds = getAvailableNodeIds(state);
    const isSevenTier = state.totalTiers === 7;
    const isThreeTier = state.totalTiers === 3;
    const kingMeta = KING_ELEMENT_META[state.activeKingElement];
    const enemyPowerBonus = Math.round(
      (state.realmLevel - 1) * (state.difficulty === 'easy' ? 22 : state.difficulty === 'hard' ? 34 : 28)
    );

    const getPos = (n: CampaignNode): { x: number; y: number } => {
      const startX = isSevenTier ? 8 : isThreeTier ? 18 : 11;
      const spanX = isSevenTier ? 84 : isThreeTier ? 64 : 78;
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
      : isThreeTier
        ? ['Tier I · Entry', 'Tier II · Crossroads', 'Tier III · Capital']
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
              <div>Royal Gold: <strong style="color:${state.royalGold >= 75 ? '#e05246' : state.royalGold >= 50 ? '#ff9f43' : '#d4a644'}">${Math.floor(state.royalGold)}%</strong></div>
              <div>Stolen Gold: <strong style="color:#ffd166">🪙 ${Math.floor(state.stolenGold)}g</strong></div>
              <div>Skeletons: <strong>${state.startingSkeletons} / ${state.skeletonCap}</strong></div>
              <div>Sustain: <strong style="color:#78e08f">+${state.soulSiphonHeal}/kill · +${state.hpRegen.toFixed(1)}/s</strong></div>
              <div>Lieutenants: <strong>🐉${state.dragons.length} · 🗿${state.golems.length} · 🧙${state.apprentices.length}</strong></div>
              <div>Spells: <strong>${spellIcons}</strong></div>
            </div>
          </div>

          <div class="map-tier-labels" style="grid-template-columns: repeat(${state.totalTiers}, 1fr)">
            ${tierNames.map((label) => `<div>${label}</div>`).join('')}
          </div>

          <div class="map-canvas-wrap" id="map-nodes-stage">
            <svg class="map-svg">${linesSvg.join('')}</svg>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div style="font-size:12px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;">
              ${state.royalGold >= 75
        ? '<strong style="color:#e05246">☠ Royal Bounty Active (+30% Enemy Power &amp; Hunter Ambush)!</strong> Visit the Dark Market to sabotage tax ledgers.'
        : state.royalGold >= 50
          ? '<strong style="color:#ff9f43">⚠ Crown Mobilized (+15% Enemy Power &amp; Extra Crossbowmen).</strong> Raid Treasuries or bribe tax collectors.'
          : state.golems.length > 0
            ? `Active Golems: ${state.golems.map((g) => `${g.name} (${g.hp}/${g.maxHp})`).join(' · ')}`
            : 'Spend Stolen Gold at the Dark Market for upgrades, Golems, or to sabotage the Royal Gold Pool.'
      }
            </div>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
              <button class="gothic-btn ${unspentTalentPoints > 0 ? 'gold' : ''}" id="btn-map-talents">⭐ Talents${unspentTalentPoints > 0 ? ` (${unspentTalentPoints})` : ''}</button>
              <button class="gothic-btn gold" id="btn-map-shop">🪙 Dark Market (${Math.floor(state.stolenGold)}g)</button>
              <button class="gothic-btn" id="btn-map-title">Main Menu</button>
            </div>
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
      const evMeta = node.specialEvent ? SPECIAL_EVENT_META[node.specialEvent] : null;
      const btn = document.createElement('button');
      const themeClass =
        node.townTheme === 'fire' || node.townTheme === 'ice' || node.townTheme === 'lightning'
          ? `dragon-${node.townTheme}`
          : node.townTheme === 'omni'
            ? 'omni-node'
            : `theme-${node.townTheme}`;
      const eventClasses = node.specialEvent
        ? `has-special-event event-${node.specialEvent}`
        : '';
      btn.className = `map-node-btn ${isSevenTier ? 'compact' : ''} ${node.type === 'castle' ? 'boss' : ''
        } ${themeClass} ${eventClasses} ${node.cleared ? 'cleared' : isAvailable ? 'available' : 'locked'
        }`;
      btn.style.left = `${pos.x}%`;
      btn.style.top = `${pos.y}%`;
      btn.disabled = !isAvailable;
      if (evMeta) {
        btn.title = `${evMeta.label}: ${evMeta.description} (Reward: ${evMeta.rewardHint})`;
      }
      const eventBadgeHtml = evMeta
        ? `<div class="node-event-badge" style="color:${evMeta.accentColor};border-color:${evMeta.accentColor}">${evMeta.shortBadge}</div>`
        : '';
      btn.innerHTML = `
        ${eventBadgeHtml}
        <div class="node-icon">${dragonMeta
          ? `${dragonMeta.icon}🐉`
          : castleKingMeta
            ? `${castleKingMeta.icon}👑`
            : `${themeMeta.icon}`
        }</div>
        <div class="node-name">${node.name}</div>
        <div class="node-type" style="color:${isAvailable ? themeMeta.color : ''}">${dragonMeta
          ? dragonMeta.label
          : castleKingMeta
            ? castleKingMeta.label
            : `${themeMeta.label} · ${meta.label}`
        }</div>
        <div class="node-reward-tag">${node.cleared
          ? 'Conquered'
          : dragonMeta
            ? dragonMeta.rewardTag
            : castleKingMeta
              ? castleKingMeta.boonSummary
              : evMeta
                ? evMeta.rewardHint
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

    this.root.querySelector('#btn-map-talents')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenTalents('world');
    });
    this.root.querySelector('#btn-map-shop')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenShop('world');
    });
    this.root.querySelector('#btn-map-title')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onReturnTitle();
    });
  }

  /**
   * Inter-Region Map ("Atlas of Realms") shown after each King slay!
   * Displays the 20-level branching path between Elemental Kings up to Level 20: The Omniking.
   */
  public showRegionMap(state: CampaignState, unspentTalentPoints = 0): void {
    this.markOpened();
    this.padStatusEl = null;

    const availableIds = getAvailableRegionIds(state);
    const colSpacing = 158;
    const padX = 90;
    const totalWidth = Math.max(940, padX * 2 + (state.maxRealmLevels - 1) * colSpacing);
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
        `<div class="atlas-level-tag ${cls}" style="left:${x}px">${lvl === state.maxRealmLevels ? `LVL ${state.maxRealmLevels} · OMNIKING` : `REALM ${lvl}`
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
                ${state.activeKingName} fell! Select the next Elemental King's Region. Every Realm grows deadlier until <strong>Level ${state.maxRealmLevels}: The Omniking</strong>.
              </div>
            </div>
            <div class="map-stats">
              <div>Kings Slain: <strong style="color:#ffd166">${state.kingsSlain}</strong></div>
              <div>Stolen Gold: <strong style="color:#ffd166">🪙 ${Math.floor(state.stolenGold)}g</strong></div>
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

          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div style="font-size:12px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;">
              Next Realm Scaling: <strong style="color:#ff865c">+${Math.round((nextLevel - 1) * 28)}% Enemy HP · +${Math.round((nextLevel - 1) * 18)}% Enemy Damage</strong> · Golems fully repaired &amp; Royal Gold reset.
            </div>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
              <button class="gothic-btn ${unspentTalentPoints > 0 ? 'gold' : ''}" id="btn-atlas-talents">⭐ Talents${unspentTalentPoints > 0 ? ` (${unspentTalentPoints})` : ''}</button>
              <button class="gothic-btn gold" id="btn-atlas-shop">🪙 Dark Market (${Math.floor(state.stolenGold)}g)</button>
              <button class="gothic-btn" id="btn-atlas-title">Main Menu</button>
            </div>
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
      btn.className = `map-node-btn compact ${elClass} ${r.cleared ? 'cleared' : isAvailable ? 'available' : 'locked'
        }`;
      btn.style.left = `${pos.x}px`;
      btn.style.top = `${pos.yPct}%`;
      btn.disabled = !isAvailable;
      btn.innerHTML = `
        <div class="node-icon">${meta.icon}</div>
        <div class="node-name">${r.name}</div>
        <div class="node-type" style="color:${isAvailable || isCurrent ? meta.color : ''}">${meta.label}</div>
        <div class="node-reward-tag">${r.cleared ? 'Conquered' : r.element === 'omni' ? 'Final Boss' : `+${(r.level - 1) * 28}% HP`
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

    this.root.querySelector('#btn-atlas-talents')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenTalents('region');
    });
    this.root.querySelector('#btn-atlas-shop')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenShop('region');
    });
    this.root.querySelector('#btn-atlas-title')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onReturnTitle();
    });
  }

  public showShop(
    state: CampaignState,
    items: ShopItem[],
    returnTo: 'world' | 'region',
    justBoughtTitle?: string
  ): void {
    this.markOpened();
    this.padStatusEl = null;

    this.root.innerHTML = `
      <div class="overlay-backdrop">
        <div class="gothic-panel shop-modal">
          <div class="map-header">
            <div>
              <div class="title-eyebrow" style="color:#ffd166;margin-bottom:4px">Smuggler's Vault · Spend Stolen Gold</div>
              <h2 class="map-title">Dark Market</h2>
            </div>
            <div class="map-stats">
              <div>Stolen Gold: <strong style="color:#ffd166;font-size:15px">🪙 ${Math.floor(state.stolenGold)}g</strong></div>
              <div>Royal Gold Pool: <strong style="color:${state.royalGold >= 75 ? '#e05246' : state.royalGold >= 50 ? '#ff9f43' : '#d4a644'}">${Math.floor(state.royalGold)}%</strong></div>
              <div>Skeletons: <strong>${state.startingSkeletons} / ${state.skeletonCap}</strong></div>
            </div>
          </div>

          <div style="font-size:12px;color:${justBoughtTitle ? '#78e08f' : '#938a7a'};font-family:'Trebuchet MS',sans-serif;">
            ${justBoughtTitle
        ? `✓ Purchased: ${justBoughtTitle}! Spend more stolen coin or return to your campaign map.`
        : 'Spend gold looted from towns, Bears, Dragons, Bounty Hunters, and Royal Treasuries. Keep the Royal Gold Pool under 50% to avoid Crown retaliations.'
      }
          </div>

          <div class="shop-grid" id="shop-cards"></div>

          <div style="display:flex;justify-content:flex-end;">
            <button class="gothic-btn primary" id="btn-shop-back">Return to ${returnTo === 'region' ? 'Atlas of Realms' : 'Region Map'}</button>
          </div>
        </div>
      </div>
    `;

    const grid = this.root.querySelector('#shop-cards')!;
    items.forEach((item) => {
      const canAfford = state.stolenGold >= item.cost && !item.disabledReason;
      const card = document.createElement('button');
      card.className = `reward-card shop-card ${canAfford ? '' : 'cant-afford'}`;
      card.disabled = !canAfford;
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="reward-card-icon">${item.icon}</span>
          <span class="shop-price ${canAfford ? '' : 'unaffordable'}">🪙 ${item.cost}g</span>
        </div>
        <div class="reward-card-title">${item.title}</div>
        <div class="reward-card-desc">${item.description}</div>
        <div class="reward-card-tag">${item.disabledReason ? item.disabledReason : item.tag}</div>
      `;
      if (canAfford) {
        card.addEventListener('click', () => {
          if (!this.canInteract()) return;
          this.callbacks.onBuyShopItem(item, returnTo);
        });
      }
      grid.appendChild(card);
    });

    this.root.querySelector('#btn-shop-back')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onCloseShop(returnTo);
    });
  }

  public showRewards(
    node: CampaignNode,
    options: RewardOption[],
    isKingReward = false,
    isDragonChoice = false
  ): void {
    this.markOpened();
    this.padStatusEl = null;
    const evMeta =
      !isKingReward && !isDragonChoice && node.specialEvent
        ? SPECIAL_EVENT_META[node.specialEvent]
        : null;
    const eyebrow = isKingReward
      ? 'Sovereign Dethroned · +1 ⭐ Talent Point'
      : isDragonChoice
        ? '🐉 Dragon Slain — Choose Its Fate · +1 ⭐ Talent Point'
        : evMeta
          ? `${evMeta.shortBadge} Conquered · +1 ⭐ Talent Point`
          : 'Town Conquered · +1 ⭐ Talent Point';
    const headline = isKingReward
      ? `${node.bossName} Has Fallen!`
      : isDragonChoice
        ? `${node.bossName} Lies Defeated`
        : `${node.name} Has Fallen`;
    const sub = isKingReward
      ? 'Claim your Sovereign Crown Boon before charting your path to the next Region on the Atlas of Realms.'
      : isDragonChoice
        ? 'Harvest the fallen dragon into a colossal persistent Undead Dragon Lieutenant, or shatter its heart for a Rare Elemental Hoard.'
        : evMeta
          ? `${evMeta.label} overcome! ${node.bossName} fell — claim your special event spoil below.`
          : `${node.bossName} was defeated. Claim your spoil of conquest before advancing across the region.`;

    const eventBannerHtml = evMeta
      ? `<div class="reward-event-banner" style="color:${evMeta.accentColor};border-color:${evMeta.accentColor}">${evMeta.shortBadge} · ${evMeta.label}</div>`
      : '';
    const hotkeyHint =
      options.length >= 3
        ? 'Click a card or press 1 / 2 / 3 to claim.'
        : options.length === 2
          ? 'Click a card or press 1 / 2 to claim.'
          : '';

    this.root.innerHTML = `
      <div class="overlay-backdrop">
        <div class="gothic-panel reward-modal">
          <div class="title-eyebrow" style="${isDragonChoice ? 'color:#ffd166' : evMeta ? `color:${evMeta.accentColor}` : ''}">${eyebrow}</div>
          ${eventBannerHtml}
          <h2 class="map-title" style="margin-bottom:6px">${headline}</h2>
          <p style="margin:0;font-size:13px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;">
            ${sub}
          </p>
          <div class="reward-grid ${isDragonChoice ? 'dragon-choice' : ''}" id="reward-cards"></div>
          ${hotkeyHint ? `<div class="reward-hotkey-hint">${hotkeyHint}</div>` : ''}
        </div>
      </div>
    `;

    const grid = this.root.querySelector('#reward-cards')!;
    options.forEach((opt, idx) => {
      const card = document.createElement('button');
      card.className = `reward-card ${isDragonChoice ? (idx === 0 ? 'dragon-harvest-card' : 'dragon-rare-card') : ''
        }`;
      card.innerHTML = `
        <span class="reward-hotkey-pip" aria-hidden="true">${idx + 1}</span>
        <div class="reward-card-icon">${opt.icon}</div>
        <div class="reward-card-title">${opt.title}</div>
        <div class="reward-card-desc">${opt.description}</div>
        <div class="reward-card-tag">${opt.tag}</div>
      `;
      card.addEventListener('click', () => {
        if (!this.canInteract()) return;
        this.clearRewardHotkeys();
        this.callbacks.onPickReward(opt, isKingReward);
      });
      grid.appendChild(card);
    });

    this.rewardKeyHandler = (e: KeyboardEvent) => {
      if (!this.isOpen || this.isPauseOpen || !this.canInteract()) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      let pickIdx = -1;
      if (e.key === '1' || e.code === 'Digit1') pickIdx = 0;
      else if (e.key === '2' || e.code === 'Digit2') pickIdx = 1;
      else if (e.key === '3' || e.code === 'Digit3') pickIdx = 2;
      if (pickIdx >= 0 && pickIdx < options.length) {
        e.preventDefault();
        this.clearRewardHotkeys();
        this.callbacks.onPickReward(options[pickIdx], isKingReward);
      }
    };
    window.addEventListener('keydown', this.rewardKeyHandler);
  }

  public showVictory(state: CampaignState, runScore = 0, bonusTalentPoints = 0): void {
    this.markOpened();
    this.padStatusEl = null;
    const spellSummary = SPELL_ORDER.map(
      (s) => `${SPELL_DEFS[s].icon} ${ROMAN_TIER[state.spellLevels[s] ?? 1]}`
    ).join(' · ');

    this.root.innerHTML = `
      <div class="overlay-backdrop title-fire">
        ${this.buildTitleEmbersHtml()}
        <div class="gothic-panel defeat-card">
          <div class="title-eyebrow" style="color:#ffd166">Absolute Dominion · Level ${state.maxRealmLevels} Cleared · Score ${formatNumber(runScore)}${bonusTalentPoints > 0 ? ` · +${bonusTalentPoints} ⭐ Talent Point!` : ''}</div>
          <h1 class="title-main" style="font-size:40px">The Omniking Has Fallen</h1>
          <p class="title-sub" style="margin-bottom:16px">
            Aurelius, The Omniking, lies shattered beneath your legion. All ${state.maxRealmLevels} realms bow to eternal undeath!
          </p>
          <div class="run-stats-grid">
            <div class="run-stat-box"><div class="run-stat-label">Final Score</div><div class="run-stat-value" style="color:#ffd166">${formatNumber(runScore)}</div></div>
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
            <div>Lieutenants: <strong>🐉${state.dragons.length} · 🗿${state.golems.length} · 🧙${state.apprentices.length}</strong></div>
          </div>
          <div class="title-actions">
            <button class="gothic-btn gold" id="btn-win-talents">⭐ Spend Talent Points</button>
            <button class="gothic-btn primary" id="btn-win-again">New Conquest</button>
            <button class="gothic-btn" id="btn-win-telemetry">Export Telemetry</button>
            <button class="gothic-btn" id="btn-win-title">Title Screen</button>
          </div>
        </div>
      </div>
    `;
    this.root.querySelector('#btn-win-talents')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenTalents('title');
    });
    this.root.querySelector('#btn-win-again')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onStartCampaign(state.difficulty);
    });
    this.root.querySelector('#btn-win-telemetry')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onExportTelemetry();
    });
    this.root.querySelector('#btn-win-title')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onReturnTitle();
    });
  }

  public showDefeat(reason: string, state: CampaignState, runScore = 0): void {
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
    const diffLabel =
      state.difficulty === 'easy'
        ? '3-Town Easy'
        : state.difficulty === 'hard'
          ? '7-Town Hard'
          : '5-Town Normal';

    this.root.innerHTML = `
      <div class="overlay-backdrop">
        <div class="gothic-panel defeat-card">
          <div class="title-eyebrow" style="color:#c93338">Conquest Ended · Run Score ${formatNumber(runScore)}</div>
          <h1 class="title-main" style="font-size:36px">Banished to Dust</h1>
          <p class="title-sub" style="margin:8px auto 12px">${reason}</p>

          ${state.mode === 'campaign'
        ? `
                <div class="realm-progress-wrap">
                  <div class="realm-progress-head">
                    <span>Road to The Omniking · Realm Level ${state.realmLevel} / ${state.maxRealmLevels} (${diffLabel})</span>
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
            <div class="run-stat-box"><div class="run-stat-label">Run Score</div><div class="run-stat-value" style="color:#ffd166">${formatNumber(runScore)}</div></div>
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
            <div>Lieutenants: <strong>🐉${state.dragons.length} · 🗿${state.golems.length} · 🧙${state.apprentices.length}</strong></div>
            <div style="width:100%;font-size:11px;border-top:1px solid rgba(255,255,255,0.06);padding-top:6px;">
              Conquest Trail: <strong>${recentTrail}</strong>
            </div>
          </div>

          <div class="title-actions">
            <button class="gothic-btn diff-easy" id="btn-retry-easy">Easy (3-Town)</button>
            <button class="gothic-btn diff-normal" id="btn-retry-campaign">Normal (5-Town)</button>
            <button class="gothic-btn diff-hard" id="btn-retry-hard">Hard (7-Town)</button>
            <button class="gothic-btn gold" id="btn-lose-talents">⭐ Talents</button>
            <button class="gothic-btn" id="btn-lose-telemetry">Export Telemetry</button>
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
    this.root.querySelector('#btn-retry-hard')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onStartCampaign('hard');
    });
    this.root.querySelector('#btn-lose-talents')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenTalents('title');
    });
    this.root.querySelector('#btn-lose-telemetry')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onExportTelemetry();
    });
    this.root.querySelector('#btn-lose-title')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onReturnTitle();
    });
  }
}
