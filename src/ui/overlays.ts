import {
  DRAGON_ELEMENT_META,
  getAvailableNodeIds,
  getAvailableRegionIds,
  getShopRerollCount,
  KING_ELEMENT_META,
  NODE_META,
  SHOP_REROLL_COST,
  TOWN_THEME_META,
  type ShopItem,
} from '../campaign/mapGen';
import {
  buildLocationTerrainSvg,
  buildParchmentCartographySvg,
  computeAtlasMapLayout,
  computeRegionMapLayout,
  getElementalMapGlowColor,
  getMapParchmentPalette,
} from '../campaign/mapLayout';
import { buildUniqueTownSceneSvg } from '../campaign/townArt';
import type { MenuGamepadEvent } from '../core/input';
import {
  isFullscreenActive,
  subscribeFullscreenChange,
  toggleAppFullscreen,
} from '../core/mobileControls';
import { buildRewardItemArtSvg } from './rewardArt';
import {
  CHARACTER_NAME_MAX_LEN,
  getActiveSlot,
  getDifficultyMeta,
  getSpentTalentPoints,
  getTalentMaxRank,
  MAX_TALENT_RANK,
  MAX_TOTAL_TALENT_POINTS,
  resolvePlayerCharacterName,
  SAVE_SLOT_NAME_MAX_LEN,
  sanitizeCharacterName,
  sanitizeSaveSlotName,
  TALENT_DEFS,
  type SaveSlotData,
  type SaveStore,
} from '../core/progression';
import {
  buildTalentTreeGraveyardGatesSvg,
  buildTalentTreeLayout,
  buildTalentTreeShovelSvg,
  buildTalentTreeUndergroundArtSvg,
  findNextTalentTreeNode,
  pickZoneAnchorNode,
  TALENT_TREE_CANVAS,
  TALENT_TREE_ZONE_ORDER,
  type TalentTreeNodeSpec,
} from '../core/talentTreeLayout';
import { KingPortraitRenderer } from './kingPortrait';
import {
  renderPauseEnemyTooltipHtml,
  type PauseEnemyTooltipData,
} from './pauseSceneSpec';
import { CharacterShowcaseRenderer } from './characterShowcase';
import {
  buildCharacterShowcaseRoster,
  renderHordeTooltipHtml,
  type HordeHoverTooltipData,
} from './hordePreview';
import {
  buildCharacterStatsSummary,
  buildFullHordeShowcaseKinds,
  resolveCharacterReturnLabel,
  type CharacterReturnTarget,
  type CharacterRuntimeSnapshot,
} from './characterStats';
import {
  getShopBoothArchetype,
  type ShopTownThemeConfig,
} from '../scene/shopSceneLayout';
import {
  BOSS_MUSIC_TRACKS,
  type AudioSettingsSnapshot,
  type MusicMood,
  type MusicThemeId,
} from '../sim/audio';
import { buildDeathNarrative, type DeathReplayData } from '../sim/deathReplay';
import { RUNE_DEFS } from '../sim/runes';
import { SPECIAL_EVENT_META } from '../sim/specialEvents';
import { DeathReplayPlayer } from './deathReplayPlayer';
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
  type TownTheme,
  type UnitKind,
} from '../types';
import { APP_VERSION_LABEL } from '../version';

export type TalentReturnTarget = 'title' | 'world' | 'region' | 'battle' | 'pause';

export interface OverlayCallbacks {
  onStartCampaign: (difficulty: Difficulty) => void;
  onStartExpedition?: (difficulty: Difficulty) => void;
  onResumeSavedRun: () => void;
  onStartSkirmish: () => void;
  onSelectSaveSlot: (slotIndex: number) => void;
  onRenameSaveSlot: (slotIndex: number, name: string) => void;
  onRequestRenameSlot: (slotIndex: number) => void;
  onDeleteSaveSlot: (slotIndex: number) => void;
  onOpenTalents: (returnTo: TalentReturnTarget) => void;
  onUnlockTalent: (talentId: TalentId, returnTo: TalentReturnTarget) => void;
  onCloseTalents: (returnTo: TalentReturnTarget) => void;
  onCloseBattleMap?: (returnTo: 'battle' | 'pause') => void;
  onOpenMusic: () => void;
  onPreviewMusic: (theme: MusicThemeId, mood: MusicMood) => void;
  onPreviewBossCue: (cue: 'horn' | 'dragon' | 'uprising' | 'rival' | 'ascension' | 'squirrel') => void;
  onCloseMusic: () => void;
  onOpenAudioSettings: (returnTo: 'title' | 'pause' | 'music') => void;
  onSetMusicVolume: (volume: number) => void;
  onSetSfxVolume: (volume: number) => void;
  onSetHordeSfxVolume: (volume: number) => void;
  onResetAudioSettings: () => AudioSettingsSnapshot;
  onTestAudioSfx: (kind: 'player' | 'horde') => void;
  onCloseAudioSettings: (returnTo: 'title' | 'pause' | 'music') => void;
  onSelectNode: (node: CampaignNode) => void;
  onSelectRegion: (region: RegionNode) => void;
  onPickReward: (option: RewardOption, isKingReward: boolean) => void;
  onOpenShop: (returnTo: 'world' | 'region') => void;
  onSelectShopBooth: (index: number) => void;
  onClickShopCanvas: (clientX: number, clientY: number) => number | null;
  onBuyShopItem: (item: ShopItem, boothIndex: number, returnTo: 'world' | 'region') => void;
  onRerollShop: (selectedIndex: number, returnTo: 'world' | 'region') => void;
  onCloseShop: (returnTo: 'world' | 'region') => void;
  onSaveGame: () => void;
  onLoadGame: () => void;
  onOpenCharacter: (returnTo: CharacterReturnTarget) => void;
  onRenameCharacter: (cleanName: string, returnTo: CharacterReturnTarget) => void;
  onCloseCharacter: (returnTo: CharacterReturnTarget) => void;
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

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export class OverlayManager {
  public isOpen = false;
  public isPauseOpen = false;
  public isCharacterOpen = false;
  public characterReturnTo: CharacterReturnTarget = 'battle';
  public isTalentTreeOpen = false;
  public talentReturnTo: TalentReturnTarget = 'title';
  public battleMapReturnTo: 'battle' | 'pause' | null = null;
  public activeSceneScreen: 'none' | 'title' | 'world' | 'region' = 'none';
  private openedAt = 0;
  private focusIndex = 0;
  private padStatusEl: HTMLElement | null = null;
  private portraitRenderer: KingPortraitRenderer | null = null;
  private characterShowcase: CharacterShowcaseRenderer | null = null;
  private deathReplayPlayer: DeathReplayPlayer | null = null;
  private rewardKeyHandler: ((e: KeyboardEvent) => void) | null = null;
  private lastTalentScrollTop: number | null = null;
  private lastTalentFocusedKey: string | null = null;
  private talentTreeNav: {
    nodes: TalentTreeNodeSpec[];
    btnMap: Map<string, HTMLButtonElement>;
    viewport: HTMLElement;
    padHintEl: HTMLElement;
    backBtn: HTMLButtonElement;
    focusedKey: string;
    selectNode: (key: string, scrollIntoView: boolean) => void;
    activateFocused: () => void;
    cancel: () => void;
  } | null = null;
  private shopNav: {
    count: number;
    selectedIndex: number;
    selectBooth: (idx: number) => void;
    buySelected: () => void;
    cancel: () => void;
    tags: HTMLButtonElement[];
  } | null = null;
  private audioSettingsNav: {
    items: Array<HTMLInputElement | HTMLButtonElement>;
    index: number;
    cancel: () => void;
    highlight: () => void;
  } | null = null;

  constructor(
    private readonly root: HTMLElement,
    private readonly callbacks: OverlayCallbacks
  ) {
    subscribeFullscreenChange(() => {
      this.syncFullscreenButtons();
    });
  }

  private isFullscreen(): boolean {
    return isFullscreenActive();
  }

  private async toggleFullscreen(): Promise<void> {
    await toggleAppFullscreen();
    this.syncFullscreenButtons();
  }

  public syncFullscreenButtons(): void {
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
    if (this.characterShowcase) {
      this.characterShowcase.dispose();
      this.characterShowcase = null;
    }
    if (this.deathReplayPlayer) {
      this.deathReplayPlayer.dispose();
      this.deathReplayPlayer = null;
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
    this.talentTreeNav = null;
    this.audioSettingsNav = null;
    this.shopNav = null;
    this.isOpen = true;
    this.isPauseOpen = isPause;
    this.isCharacterOpen = false;
    this.isTalentTreeOpen = false;
    this.battleMapReturnTo = null;
    this.activeSceneScreen = 'none';
    this.openedAt = performance.now();
    this.focusIndex = 0;
    this.root.classList.add('active');
  }

  public hide(): void {
    this.disposePortrait();
    this.clearRewardHotkeys();
    this.talentTreeNav = null;
    this.audioSettingsNav = null;
    this.shopNav = null;
    this.isOpen = false;
    this.isPauseOpen = false;
    this.isCharacterOpen = false;
    this.isTalentTreeOpen = false;
    this.battleMapReturnTo = null;
    this.activeSceneScreen = 'none';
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

    // Dedicated 2D Spatial Gamepad Navigation for the World Tree of Necromancy!
    if (this.talentTreeNav) {
      const nav = this.talentTreeNav;
      nav.padHintEl.textContent = `🎮 ${ev.gamepadName}: D-Pad / L-Stick Move · R-Stick Scroll · LB/RB Jump Zone · A Unlock · B Return`;
      nav.padHintEl.classList.add('connected');

      // Right Stick smoothly pans & scrolls the full tree viewport
      if (ev.rightStickX !== 0 || ev.rightStickY !== 0) {
        nav.viewport.scrollLeft += ev.rightStickX * 14;
        nav.viewport.scrollTop += ev.rightStickY * 14;
      }

      // LB / RB jumps cleanly between Crown Branches <-> Ultimate Trunk <-> Horde Roots!
      if (ev.bumperDelta !== 0) {
        const curNode = nav.nodes.find((n) => n.key === nav.focusedKey) ?? nav.nodes[0];
        const curIdx = TALENT_TREE_ZONE_ORDER.indexOf(curNode.zone);
        const nextZone =
          TALENT_TREE_ZONE_ORDER[
          (curIdx + ev.bumperDelta + TALENT_TREE_ZONE_ORDER.length) % TALENT_TREE_ZONE_ORDER.length
          ];
        const anchor = pickZoneAnchorNode(nav.nodes, nextZone);
        nav.selectNode(anchor.key, true);
        return;
      }

      // 2D spatial movement across the 30 tree nodes
      if (ev.navX !== 0 || ev.navY !== 0) {
        const next = findNextTalentTreeNode(nav.nodes, nav.focusedKey, ev.navX, ev.navY);
        if (next) {
          nav.selectNode(next.key, true);
        }
        return;
      }

      if (ev.confirm && this.canInteract()) {
        nav.activateFocused();
        return;
      }

      if ((ev.cancel || ev.pauseToggle) && this.canInteract()) {
        nav.cancel();
        return;
      }

      // Ensure the currently focused node stays visibly highlighted
      nav.selectNode(nav.focusedKey, false);
      return;
    }

    // Dedicated Gamepad Navigation for Audio Settings sliders (Up/Down select, Left/Right adjust ±5%, B return)
    if (this.audioSettingsNav) {
      const aNav = this.audioSettingsNav;
      if (ev.navY !== 0) {
        aNav.index = (aNav.index + ev.navY + aNav.items.length) % aNav.items.length;
        aNav.highlight();
        return;
      }
      const active = aNav.items[aNav.index];
      if (ev.navX !== 0 && active instanceof HTMLInputElement && active.type === 'range') {
        const nextVal = Math.max(0, Math.min(100, Number(active.value) + ev.navX * 5));
        active.value = String(nextVal);
        active.dispatchEvent(new Event('input', { bubbles: true }));
        aNav.highlight();
        return;
      }
      if (ev.confirm && this.canInteract() && active instanceof HTMLButtonElement) {
        active.click();
        return;
      }
      if ((ev.cancel || ev.pauseToggle) && this.canInteract()) {
        aNav.cancel();
        return;
      }
      aNav.highlight();
      return;
    }

    // Dedicated Gamepad Navigation for the 3D Town-Themed Dark Market Booths!
    if (this.shopNav) {
      const sNav = this.shopNav;
      const moveDelta = ev.navX !== 0 ? ev.navX : ev.bumperDelta;
      if (moveDelta !== 0 && sNav.count > 0) {
        const nextIdx = (sNav.selectedIndex + moveDelta + sNav.count) % sNav.count;
        sNav.selectBooth(nextIdx);
        return;
      }
      if (ev.confirm && this.canInteract()) {
        sNav.buySelected();
        return;
      }
      if ((ev.cancel || ev.pauseToggle) && this.canInteract()) {
        sNav.cancel();
        return;
      }
      return;
    }

    const btns = this.getFocusableButtons();
    if (btns.length === 0) return;

    if (this.focusIndex >= btns.length) this.focusIndex = 0;

    if (ev.pauseToggle && this.isPauseOpen && this.canInteract()) {
      this.callbacks.onResumePause();
      return;
    }
    if ((ev.cancel || ev.pauseToggle) && this.isCharacterOpen && this.canInteract()) {
      this.callbacks.onCloseCharacter(this.characterReturnTo);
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
   * Pause Menu with Full-Background King & Level Horde Landscape:
   * - Full-viewport animated 3D landscape background showing the Sovereign King & their level horde
   * - Floating Royal Crest banner over the open landscape
   * - Clean single-column carved runestone holding ONLY the etched PAUSED title & elemental menu buttons
   */
  public showPauseMenu(
    state: CampaignState,
    activeNode: CampaignNode | null,
    musicMuted: boolean,
    audioMuted: boolean,
    hasSavedRun = false,
    liveEnemyKinds?: readonly UnitKind[],
    activeTownTheme?: TownTheme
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
    const levelLabel = activeNode
      ? `${escapeHtml(activeNode.name)} · ${TOWN_THEME_META[activeNode.townTheme]?.label ?? 'Frontier'}`
      : state.mode === 'skirmish'
        ? 'Endless Skirmish'
        : escapeHtml(state.activeRegionName);

    this.root.innerHTML = `
      <div class="overlay-backdrop pause-backdrop">
        <canvas class="pause-bg-canvas" id="pause-king-canvas" aria-label="Sovereign King and Level Horde Diorama"></canvas>
        <div class="pause-bg-vignette" aria-hidden="true"></div>

        <div class="gothic-panel pause-enemy-tooltip" id="pause-enemy-tooltip" aria-live="polite"></div>

        <div class="pause-king-banner el-${state.activeKingElement}">
          <div class="pause-king-eyebrow">${kingMeta.icon} ${kingMeta.label} · Realm ${state.realmLevel}</div>
          <div class="pause-king-title elem-font ${kingFontClass}">${escapeHtml(state.activeKingName)}</div>
          <div class="pause-king-sub">Commanding the Forces of ${levelLabel} · Hover Forces to Inspect Stats</div>
        </div>

        <div class="gothic-panel pause-modal pause-simple gravestone-panel">
          <div class="gravestone-cracks" aria-hidden="true"></div>
          <h2 class="gravestone-title pause-etched-title">Paused</h2>

          <div class="pause-menu-stack">
            <button class="gothic-btn menu-item-btn elem-font el-font-necro" id="btn-pause-resume">Resume</button>
            <button class="gothic-btn menu-item-btn elem-font el-font-forest" id="btn-pause-character">Character</button>
            ${state.mode === 'campaign'
        ? `<button class="gothic-btn menu-item-btn elem-font el-font-gold" id="btn-pause-save">Save Game</button>
                   <button class="gothic-btn menu-item-btn elem-font el-font-ice" id="btn-pause-load" ${hasSavedRun ? '' : 'disabled'}>Load Game</button>`
        : ''
      }
            <button class="gothic-btn menu-item-btn elem-font el-font-arcane" id="btn-pause-fullscreen" data-fullscreen-btn>Display: ${this.isFullscreen() ? 'Fullscreen' : 'Windowed'}</button>
            <button class="gothic-btn menu-item-btn elem-font el-font-lightning" id="btn-pause-audio-settings">Audio Settings</button>
            <button class="gothic-btn menu-item-btn elem-font el-font-fire" id="btn-pause-music">Music: ${musicMuted ? 'Off' : 'On'}</button>
            <button class="gothic-btn menu-item-btn elem-font el-font-gold" id="btn-pause-mute">Audio: ${audioMuted ? 'Off' : 'On'}</button>
            <button class="gothic-btn menu-item-btn elem-font el-font-forest" id="btn-pause-telemetry">Export Telemetry</button>
            <button class="gothic-btn menu-item-btn elem-font el-font-blood" id="btn-pause-title">Main Menu</button>
          </div>
          <div class="menu-version-badge" data-app-version="${APP_VERSION_LABEL}">${APP_VERSION_LABEL}</div>
        </div>
      </div>
    `;

    // Spin up full-background animated 3D King & populated level horde landscape with hover stat tooltips!
    const portraitCanvas = this.root.querySelector('#pause-king-canvas') as HTMLCanvasElement | null;
    const pauseTooltipEl = this.root.querySelector('#pause-enemy-tooltip') as HTMLElement | null;
    if (portraitCanvas) {
      let lastHoveredId: string | null = null;
      this.portraitRenderer = new KingPortraitRenderer(portraitCanvas, state.activeKingElement, {
        townTheme: activeTownTheme ?? activeNode?.townTheme,
        specialEvent: activeNode?.specialEvent,
        liveEnemyKinds,
        realmLevel: state.realmLevel,
        kingName: state.activeKingName,
        onHoverChange: (tooltip: PauseEnemyTooltipData | null) => {
          if (!pauseTooltipEl) return;
          if (!tooltip) {
            lastHoveredId = null;
            pauseTooltipEl.classList.remove('visible');
            return;
          }
          if (tooltip.id !== lastHoveredId) {
            lastHoveredId = tooltip.id;
            pauseTooltipEl.style.borderLeftColor = tooltip.accentColor;
            pauseTooltipEl.innerHTML = renderPauseEnemyTooltipHtml(tooltip);
          }
          pauseTooltipEl.classList.add('visible');
        },
      });
    }

    this.root.querySelector('#btn-pause-resume')!.addEventListener('click', () => {
      this.callbacks.onResumePause();
    });
    this.root.querySelector('#btn-pause-character')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenCharacter('pause');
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
    this.root.querySelector('#btn-pause-audio-settings')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenAudioSettings('pause');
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

  /**
   * Character Screen (`C` hotkey & Pause Menu):
   * Displays a live animated 3D Graveyard idle diorama framing the Necromancer in front of his
   * animated undead horde, paired with every live combat, spell, horde, and progression stat!
   */
  public showCharacterScreen(
    state: CampaignState,
    returnTo: CharacterReturnTarget,
    runtime?: CharacterRuntimeSnapshot,
    slotName?: string,
    characterName?: string
  ): void {
    this.markOpened(false);
    this.isCharacterOpen = true;
    this.characterReturnTo = returnTo;
    this.activeSceneScreen = 'none';
    this.padStatusEl = null;

    const summary = buildCharacterStatsSummary(state, runtime);
    const diffMeta = getDifficultyMeta(state.difficulty);
    const resolvedHero = resolvePlayerCharacterName(characterName ?? state.playerName);
    const titleLabel = escapeHtml(resolvedHero);
    const cryptLabel = slotName ? ` · Crypt: ${escapeHtml(slotName)}` : '';

    const renderRows = (rows: Array<{ label: string; value: string; accent?: string }>): string =>
      rows
        .map(
          (r) => `
          <div class="char-stat-row">
            <span class="char-stat-label">${r.label}</span>
            <strong class="char-stat-val" style="color:${r.accent ?? '#e8dfce'}">${r.value}</strong>
          </div>
        `
        )
        .join('');

    const spellAccentClass: Record<string, string> = {
      magic_missile: 'spell-stone-necro',
      firestorm: 'spell-stone-fire',
      frost_nova: 'spell-stone-ice',
      chain_lightning: 'spell-stone-lightning',
    };

    const spellsHtml = summary.spells
      .map(
        (sp) => `
        <div class="gothic-panel gravestone-panel char-spell-gravestone ${spellAccentClass[sp.id] ?? 'spell-stone-necro'}">
          <div class="gravestone-cracks" aria-hidden="true"></div>
          <div class="char-spell-stone-tier">Tier ${sp.tierRoman}</div>
          <div class="char-spell-stone-head">
            <span class="char-spell-stone-icon">${sp.icon}</span>
            <strong class="char-spell-stone-name">${sp.name}</strong>
          </div>
          <div class="char-spell-meta">
            <span>⚔ ${sp.damage}</span>
            <span>💧 ${sp.manaCost}</span>
            <span>⏱ ${sp.cooldownSec}s</span>
          </div>
          <div class="char-spell-summary">${escapeHtml(sp.summary)}</div>
        </div>
      `
      )
      .join('');

    const closeLabel = resolveCharacterReturnLabel(returnTo);

    this.root.innerHTML = `
      <div class="overlay-backdrop character-backdrop">
        <canvas class="character-bg-canvas" id="character-showcase-canvas" aria-label="Moonlit Graveyard Necromancer and Undead Horde Diorama"></canvas>
        <div class="character-bg-vignette" aria-hidden="true"></div>

        <div class="character-top-bar">
          <div class="character-hero-banner">
            <div class="character-identity-block">
              <div class="title-eyebrow" style="margin-bottom:2px;color:#78e08f">
                Playable Class: Necromancer${cryptLabel} · ${diffMeta.label} · Realm ${state.realmLevel}/${state.maxRealmLevels}
              </div>
              <div class="character-name-row" id="char-name-display-row">
                <h2 class="character-title">${titleLabel}</h2>
                <button type="button" class="gothic-btn char-rename-btn" id="btn-char-rename" title="Rename Player Character">✏ Rename</button>
              </div>
              <form class="char-rename-form" id="form-char-rename" style="display:none" autocomplete="off">
                <input
                  type="text"
                  id="input-char-name"
                  class="naming-input char-rename-input"
                  maxlength="${CHARACTER_NAME_MAX_LEN}"
                  value="${titleLabel}"
                  placeholder="Enter character name..."
                  required
                />
                <button type="submit" class="gothic-btn primary char-rename-save-btn" id="btn-char-rename-save">Save</button>
                <button type="button" class="gothic-btn char-rename-cancel-btn" id="btn-char-rename-cancel">Cancel</button>
              </form>
              <div class="character-banner-meta">
                <span>Kills: <strong>${formatNumber(state.totalKills)}</strong> · Raised: <strong>${formatNumber(state.corpsesRaised)}</strong></span>
                <span class="character-cam-hint">⚰ Hover Horde to Inspect · Drag to Orbit · Scroll to Zoom · Shift/RMB Pan · Dbl-Click Reset</span>
              </div>
            </div>
          </div>

          <button class="gothic-btn primary character-close-btn" id="btn-char-close">${closeLabel}</button>
        </div>

        <div class="gothic-panel char-horde-tooltip" id="char-horde-tooltip" aria-live="polite"></div>

        <div class="character-gravestone-cluster">
          <div class="char-spell-gravestones" aria-label="Grimoire Spell Gravestones">
            ${spellsHtml}
          </div>

          <div class="gothic-panel gravestone-panel char-stats-gravestone">
            <div class="gravestone-cracks" aria-hidden="true"></div>
            <div class="gravestone-rune-divider" aria-hidden="true">✦ ☠ ✦</div>
            <h3 class="gravestone-title char-gravestone-title">${titleLabel}</h3>
            <div class="char-gravestone-sub">Necromancer Stats</div>

            <div class="char-gravestone-scroll">
              <div class="char-stat-group">
                <div class="char-section-title" style="color:#ff8f8f">Vitals &amp; Defense</div>
                ${renderRows(summary.vitals)}
              </div>

              <div class="char-stat-group">
                <div class="char-section-title" style="color:#8af0ff">Arcane &amp; Offense</div>
                ${renderRows(summary.offense)}
              </div>

              <div class="char-stat-group">
                <div class="char-section-title" style="color:#78e08f">Undead Horde &amp; Spoils</div>
                ${renderRows(summary.horde)}
              </div>

              <div class="char-stat-group">
                <div class="char-section-title" style="color:#ffd166">Etched Body Runes (${(state.runes ?? []).length})</div>
                ${(state.runes ?? []).length > 0
        ? `<div class="char-rune-list">${(state.runes ?? [])
          .map((rId) => {
            const def = RUNE_DEFS[rId];
            if (!def) return '';
            return `
                          <div class="char-rune-pill" style="border-color:${def.cssColor}" title="${escapeHtml(def.summary)}">
                            <span class="char-rune-glyph" style="color:${def.cssColor}">${def.glyph}</span>
                            <div class="char-rune-info">
                              <strong style="color:${def.cssColor}">${escapeHtml(def.name)}</strong>
                              <span>Free Rank: ${escapeHtml(def.talentLabel)}</span>
                            </div>
                          </div>
                        `;
          })
          .join('')}</div>`
        : `<div class="char-rune-empty">Discover rare Treasure Chests (max 1 per King's Domain) to etch glowing Runes onto your body for free Skill Tree ranks.</div>`
      }
              </div>
            </div>

            <div class="menu-version-badge" data-app-version="${APP_VERSION_LABEL}">${APP_VERSION_LABEL}</div>
          </div>
        </div>
      </div>
    `;

    const canvasEl = this.root.querySelector('#character-showcase-canvas') as HTMLCanvasElement | null;
    const tooltipEl = this.root.querySelector('#char-horde-tooltip') as HTMLElement | null;
    if (canvasEl) {
      const roster = buildCharacterShowcaseRoster(state, runtime, characterName);
      let lastTooltipId: string | null = null;
      this.characterShowcase = new CharacterShowcaseRenderer(canvasEl, summary.hordeShowcaseKinds, {
        heroEntry: roster.hero,
        hordeEntries: roster.horde,
        runes: state.runes,
        onHoverChange: (tooltip: HordeHoverTooltipData | null) => {
          if (!tooltipEl) return;
          if (!tooltip) {
            lastTooltipId = null;
            tooltipEl.classList.remove('visible');
            return;
          }
          if (tooltip.id !== lastTooltipId) {
            lastTooltipId = tooltip.id;
            tooltipEl.style.borderLeftColor = tooltip.accentColor;
            tooltipEl.innerHTML = renderHordeTooltipHtml(tooltip);
          }
          tooltipEl.classList.add('visible');
        },
      });
    }

    this.root.querySelector('#btn-char-close')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onCloseCharacter(returnTo);
    });

    const displayRow = this.root.querySelector('#char-name-display-row') as HTMLElement | null;
    const renameBtn = this.root.querySelector('#btn-char-rename') as HTMLButtonElement | null;
    const renameForm = this.root.querySelector('#form-char-rename') as HTMLFormElement | null;
    const renameInput = this.root.querySelector('#input-char-name') as HTMLInputElement | null;
    const renameSaveBtn = this.root.querySelector('#btn-char-rename-save') as HTMLButtonElement | null;
    const renameCancelBtn = this.root.querySelector('#btn-char-rename-cancel') as HTMLButtonElement | null;

    if (displayRow && renameBtn && renameForm && renameInput && renameSaveBtn && renameCancelBtn) {
      const openRename = (): void => {
        displayRow.style.display = 'none';
        renameForm.style.display = 'flex';
        renameInput.value = resolvedHero;
        renameSaveBtn.disabled = sanitizeCharacterName(renameInput.value).length === 0;
        window.setTimeout(() => {
          renameInput.focus();
          renameInput.select();
        }, 20);
      };
      const cancelRename = (): void => {
        renameForm.style.display = 'none';
        displayRow.style.display = 'flex';
      };
      renameBtn.addEventListener('click', () => {
        if (!this.canInteract()) return;
        openRename();
      });
      renameInput.addEventListener('input', () => {
        renameSaveBtn.disabled = sanitizeCharacterName(renameInput.value).length === 0;
      });
      renameInput.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape') {
          ev.stopPropagation();
          cancelRename();
        }
      });
      renameCancelBtn.addEventListener('click', cancelRename);
      renameForm.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const clean = sanitizeCharacterName(renameInput.value);
        if (!clean) {
          renameInput.focus();
          return;
        }
        this.callbacks.onRenameCharacter(clean, returnTo);
      });
    }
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
    this.activeSceneScreen = 'title';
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
        const slotDisplay = s.named ? escapeHtml(s.label) : `Slot ${s.slotIndex + 1} · Unnamed`;
        return `
          <div class="save-slot-wrap ${isSel ? 'selected' : ''}">
            <button class="save-slot-card save-slot-gravestone ${isSel ? 'selected' : ''}" data-slot-idx="${s.slotIndex}">
              <div class="gravestone-slot-crest" aria-hidden="true">✦ ⚰ ✦</div>
              <div class="save-slot-head">
                <strong class="elem-font ${slotFontClasses[s.slotIndex]}">${slotDisplay}</strong>
                <span class="elem-font el-font-gold">⭐ ${s.talentPoints} (${sSpent}/${MAX_TOTAL_TALENT_POINTS})</span>
              </div>
              <div class="save-slot-meta">${runTag}</div>
              <div class="gravestone-slot-plinth" aria-hidden="true"></div>
            </button>
            <button type="button" class="save-slot-rename-btn" data-rename-slot="${s.slotIndex}" title="Rename Save Slot ${s.slotIndex + 1}">✏</button>
          </div>
        `;
      })
      .join('');

    this.root.innerHTML = `
      <div class="overlay-backdrop title-fire">
        ${this.buildTitleEmbersHtml()}
        <div class="gothic-panel title-card title-gravestone gravestone-panel">
          <div class="gravestone-cracks" aria-hidden="true"></div>
          <div class="gravestone-rune-divider" aria-hidden="true">ᛟ ✦ ☠ ✦ ᛟ</div>
          <h1 class="gravestone-title runestone-title">Undead Conquest</h1>
          <p class="gravestone-tagline"><em>You are the Undead and you must Conquer the world...</em></p>

          <div class="save-slots-row" id="title-save-slots">
            ${slotCardsHtml}
          </div>

          <div class="title-mode-label" style="font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#d6c59f;margin:4px 0 4px">⚔ Conquest · Classic Arena Siege</div>
          <div class="title-actions difficulty-row">
            <button class="gothic-btn diff-easy menu-item-btn elem-font el-font-forest" id="btn-start-easy">Easy</button>
            <button class="gothic-btn diff-normal menu-item-btn elem-font el-font-ice" id="btn-start-campaign">Normal</button>
            <button class="gothic-btn diff-hard menu-item-btn elem-font el-font-fire" id="btn-start-hard">Hard</button>
          </div>

          <div class="title-menu-stack">
            ${hasSavedRun
        ? `<button class="gothic-btn menu-item-btn elem-font el-font-gold" id="btn-resume-saved">★ Continue ${escapeHtml(activeSlot.label)} · Realm ${activeSlot.savedRun!.realmLevel}</button>`
        : ''
      }
            <button class="gothic-btn menu-item-btn elem-font el-font-lightning" id="btn-open-talents">
              Skill Tree [P] (${activeSlot.talentPoints > 0 ? `${activeSlot.talentPoints} Pt` : `${spent}/${MAX_TOTAL_TALENT_POINTS}`})
            </button>
            <button class="gothic-btn menu-item-btn elem-font el-font-necro" id="btn-open-character">Character [C] · ${escapeHtml(resolvePlayerCharacterName(activeSlot.characterName))}</button>
            <button class="gothic-btn menu-item-btn elem-font el-font-arcane" id="btn-start-skirmish">🌀 Endless · Portal Survival</button>
            <button class="gothic-btn menu-item-btn elem-font el-font-forest" id="btn-open-music">Music</button>
            <button class="gothic-btn menu-item-btn elem-font el-font-ice" id="btn-open-audio-settings">Audio Settings</button>
            <button class="gothic-btn menu-item-btn elem-font el-font-necro" id="btn-title-fullscreen" data-fullscreen-btn>Display: ${this.isFullscreen() ? 'Fullscreen' : 'Windowed'}</button>
            <button class="gothic-btn menu-item-btn elem-font el-font-gold" id="btn-start-expedition" title="Experimental 3rd-Person Procedural Dungeon Mode · MMB Hold-Drag Orbit · Locked Boss Doors · Rare Rune Chests & Biome Spirits">Campaign (Experimental)</button>
            <button class="gothic-btn danger-reset menu-item-btn elem-font el-font-blood" id="btn-delete-save">Delete Progression</button>
          </div>
          <div class="menu-version-badge" data-app-version="${APP_VERSION_LABEL}">${APP_VERSION_LABEL}</div>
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
    this.root.querySelectorAll<HTMLButtonElement>('[data-rename-slot]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!this.canInteract()) return;
        const idx = Number(btn.dataset.renameSlot ?? '0');
        this.callbacks.onRequestRenameSlot(idx);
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
    this.root.querySelector('#btn-start-expedition')?.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onStartExpedition?.('standard');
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
    this.root.querySelector('#btn-open-character')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenCharacter('title');
    });
    this.root.querySelector('#btn-start-skirmish')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onStartSkirmish();
    });
    this.root.querySelector('#btn-open-music')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenMusic();
    });
    this.root.querySelector('#btn-open-audio-settings')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenAudioSettings('title');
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
        delBtn.textContent = `Confirm Wipe: ${activeSlot.label}?`;
        return;
      }
      this.callbacks.onDeleteSaveSlot(activeSlot.slotIndex);
    });
  }

  /**
   * Forced Save-Slot Naming Dialogue:
   * Enforces naming a newly created save slot (or renaming an existing slot) with non-empty validation!
   */
  public showSaveSlotNamingModal(
    slot: SaveSlotData,
    opts: {
      isCreation: boolean;
      onConfirm: (cleanSlotName: string, cleanCharacterName?: string) => void;
      onCancel: () => void;
    }
  ): void {
    this.markOpened(false);
    this.padStatusEl = null;
    const prefillSlot = slot.named ? slot.label : '';
    const prefillChar = slot.named ? resolvePlayerCharacterName(slot.characterName) : '';
    const heading = opts.isCreation
      ? `Name Your Necromancer · Slot ${slot.slotIndex + 1}`
      : `Rename Crypt & Character · Slot ${slot.slotIndex + 1}`;
    const subtitle = opts.isCreation
      ? 'Carve your player character’s name and crypt slot before beginning your conquest.'
      : 'Update your player character name (spoken by bosses and kings) and crypt save slot.';

    this.root.innerHTML = `
      <div class="overlay-backdrop title-fire">
        ${this.buildTitleEmbersHtml()}
        <div class="gothic-panel naming-modal gravestone-panel">
          <div class="gravestone-cracks" aria-hidden="true"></div>
          <div class="title-eyebrow" style="color:#ffd166">⚰ Crypt Registry · Slot ${slot.slotIndex + 1}</div>
          <h2 class="gravestone-title" style="font-size:26px;margin-bottom:6px">${heading}</h2>
          <p class="naming-sub">${subtitle}</p>
          <form id="form-slot-naming" class="naming-form" autocomplete="off">
            <label class="naming-field-label" for="input-character-name">Player Character Name</label>
            <input
              type="text"
              id="input-character-name"
              class="naming-input"
              maxlength="${CHARACTER_NAME_MAX_LEN}"
              placeholder="e.g. Malakor the Undying"
              value="${escapeHtml(prefillChar)}"
              required
            />
            <label class="naming-field-label" for="input-slot-name">Crypt Save Slot Name</label>
            <input
              type="text"
              id="input-slot-name"
              class="naming-input"
              maxlength="${SAVE_SLOT_NAME_MAX_LEN}"
              placeholder="e.g. Malakor's Crypt"
              value="${escapeHtml(prefillSlot)}"
              required
            />
            <div class="naming-error" id="naming-error" aria-live="polite"></div>
            <div class="naming-actions">
              <button type="submit" class="gothic-btn primary" id="btn-confirm-slot-name" ${sanitizeSaveSlotName(prefillSlot) && sanitizeCharacterName(prefillChar) ? '' : 'disabled'}>
                ${opts.isCreation ? 'Carve Name & Continue' : 'Save Names'}
              </button>
              <button type="button" class="gothic-btn" id="btn-cancel-slot-name">Back</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const form = this.root.querySelector('#form-slot-naming') as HTMLFormElement;
    const charInputEl = this.root.querySelector('#input-character-name') as HTMLInputElement;
    const inputEl = this.root.querySelector('#input-slot-name') as HTMLInputElement;
    const confirmBtn = this.root.querySelector('#btn-confirm-slot-name') as HTMLButtonElement;
    const errEl = this.root.querySelector('#naming-error') as HTMLElement;
    let slotManuallyEdited = !opts.isCreation && Boolean(prefillSlot);

    const syncValidity = (): { cleanSlot: string; cleanChar: string } => {
      const cleanChar = sanitizeCharacterName(charInputEl.value);
      const cleanSlot = sanitizeSaveSlotName(inputEl.value);
      confirmBtn.disabled = cleanSlot.length === 0 || cleanChar.length === 0;
      if (cleanSlot.length > 0 && cleanChar.length > 0) errEl.textContent = '';
      return { cleanSlot, cleanChar };
    };

    charInputEl.addEventListener('input', () => {
      if (!slotManuallyEdited) {
        inputEl.value = charInputEl.value;
      }
      syncValidity();
    });
    inputEl.addEventListener('input', () => {
      slotManuallyEdited = true;
      syncValidity();
    });
    window.setTimeout(() => {
      charInputEl.focus();
      charInputEl.select();
    }, 30);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const { cleanSlot, cleanChar } = syncValidity();
      if (!cleanChar) {
        errEl.textContent = 'Please enter a name for your player character.';
        charInputEl.focus();
        return;
      }
      if (!cleanSlot) {
        errEl.textContent = 'Please enter a name for this save slot.';
        inputEl.focus();
        return;
      }
      opts.onConfirm(cleanSlot, cleanChar);
    });

    this.root.querySelector('#btn-cancel-slot-name')!.addEventListener('click', () => {
      opts.onCancel();
    });
  }

  public showTalentTree(
    slot: SaveSlotData,
    returnTo: TalentReturnTarget,
    justUnlockedName?: string,
    isRunStart = false
  ): void {
    this.markOpened();
    this.isTalentTreeOpen = true;
    this.talentReturnTo = returnTo;
    this.padStatusEl = null;
    const spent = getSpentTalentPoints(slot.talents);
    const { nodes, edges } = buildTalentTreeLayout();
    const { width: W, height: H, soilY } = TALENT_TREE_CANVAS;

    // Build curved organic SVG veins connecting Roots, Branches & Heartwood Trunk Ultimates
    const edgePathsSvg = edges
      .map((e) => {
        const curRank = slot.talents[e.talentId] ?? 0;
        const unlocked = curRank >= e.requiredRank;
        const nextReady =
          !unlocked &&
          curRank === e.requiredRank - 1 &&
          slot.talentPoints > 0 &&
          spent < MAX_TOTAL_TALENT_POINTS;
        const col = TALENT_DEFS[e.talentId].color;
        const midX = (e.fromX + e.toX) / 2;
        const midY =
          e.zone === 'trunk'
            ? (e.fromY + e.toY) / 2
            : e.zone === 'branches'
              ? Math.min(e.fromY, e.toY) + Math.abs(e.fromY - e.toY) * 0.35
              : Math.max(e.fromY, e.toY) - Math.abs(e.fromY - e.toY) * 0.35;
        const stroke = unlocked ? col : nextReady ? '#d4a644' : '#4a3d35';
        const strokeWidth = unlocked ? 4.5 : nextReady ? 3.2 : 2.2;
        const opacity = unlocked ? 0.92 : nextReady ? 0.72 : 0.42;
        const dash = e.zone === 'trunk' && !unlocked ? 'stroke-dasharray="7,6"' : '';
        return `<path d="M ${e.fromX} ${e.fromY} Q ${midX} ${midY} ${e.toX} ${e.toY}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" opacity="${opacity}" ${dash} />`;
      })
      .join('');

    this.root.innerHTML = `
      <div class="overlay-backdrop title-fire">
        ${this.buildTitleEmbersHtml()}
        <div class="gothic-panel talent-modal talent-tree-modal graveyard-fence-frame">
          <div class="talent-fence-rail fence-top" aria-hidden="true"></div>
          <div class="talent-fence-rail fence-bottom" aria-hidden="true"></div>
          <div class="talent-fence-rail fence-left" aria-hidden="true"></div>
          <div class="talent-fence-rail fence-right" aria-hidden="true"></div>
          <span class="talent-fence-post post-tl" aria-hidden="true"></span>
          <span class="talent-fence-post post-tr" aria-hidden="true"></span>
          <span class="talent-fence-post post-bl" aria-hidden="true"></span>
          <span class="talent-fence-post post-br" aria-hidden="true"></span>
          <div class="map-header">
            <div>
              <div class="title-eyebrow" style="color:#ffd166;margin-bottom:4px">${isRunStart
        ? `Begin Conquest · Crypt Slot ${slot.slotIndex + 1}`
        : `Persistent Progression · Crypt Slot ${slot.slotIndex + 1}`
      }</div>
              <h2 class="gravestone-title map-etched-title elem-font el-font-lightning">World Tree of Necromancy</h2>
            </div>
            <div class="map-stats">
              <div>Unspent Points: <strong style="color:#ffd166;font-size:15px">⭐ ${slot.talentPoints}</strong></div>
              <div>Total Spent: <strong>${spent} / ${MAX_TOTAL_TALENT_POINTS}</strong></div>
              <div>Omniking Kills: <strong style="color:#78e08f">👑 ${slot.omnibossKills}</strong></div>
            </div>
          </div>

          <div class="talent-tree-toolbar">
            <div style="font-size:12px;color:${justUnlockedName ? '#78e08f' : '#b8ad99'};font-family:'Trebuchet MS',sans-serif;">
              ${justUnlockedName
        ? `✓ Unlocked rank in ${justUnlockedName}! Scroll or click another glowing node to continue.`
        : isRunStart
          ? 'Scroll the full Tree — spend your starting point on Branches (Elemental/Curse), Roots (Horde), and ascend into the Trunk (Ultimates)!'
          : 'Scroll or drag to explore the full Tree: Branches = Elemental/Curse · Trunk = Rank III Ultimates · Roots = Horde & Undeath.'
      }
            </div>
            <div class="talent-jump-pills">
              <button class="talent-jump-btn" data-jump-y="0">🌿 Branches</button>
              <button class="talent-jump-btn" data-jump-y="510">🪵 Ultimate Trunk</button>
              <button class="talent-jump-btn" data-jump-y="1020">🌱 Horde Roots</button>
            </div>
          </div>

          <div class="talent-tree-viewport" id="talent-tree-viewport">
            <div class="talent-tree-canvas" id="talent-tree-canvas" style="width:${W}px;height:${H}px;">
              <svg class="talent-tree-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">
                <defs>
                  <radialGradient id="canopyGlow" cx="50%" cy="22%" r="48%">
                    <stop offset="0%" stop-color="#2b1e3f" stop-opacity="0.65" />
                    <stop offset="55%" stop-color="#172420" stop-opacity="0.45" />
                    <stop offset="100%" stop-color="#0b090e" stop-opacity="0" />
                  </radialGradient>
                  <linearGradient id="trunkBark" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#1d1412" />
                    <stop offset="28%" stop-color="#36261f" />
                    <stop offset="50%" stop-color="#473227" />
                    <stop offset="72%" stop-color="#33231d" />
                    <stop offset="100%" stop-color="#1a1210" />
                  </linearGradient>
                  <linearGradient id="soilGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#1a1310" stop-opacity="0.92" />
                    <stop offset="100%" stop-color="#0b080a" stop-opacity="0.98" />
                  </linearGradient>
                </defs>

                <!-- Starlit dark-fantasy canopy backdrop -->
                <ellipse cx="520" cy="275" rx="485" ry="245" fill="url(#canopyGlow)" />
                <ellipse cx="280" cy="235" rx="220" ry="145" fill="#18261d" opacity="0.34" />
                <ellipse cx="760" cy="235" rx="220" ry="145" fill="#1d1833" opacity="0.34" />
                <ellipse cx="520" cy="145" rx="260" ry="125" fill="#2a1a20" opacity="0.32" />

                <!-- Distant Graveyard Fence & Gates all the way in the far background fog -->
                ${buildTalentTreeGraveyardGatesSvg(soilY, W)}

                <!-- Underground crypt soil layer for Horde Roots -->
                <rect x="0" y="${soilY}" width="${W}" height="${H - soilY}" fill="url(#soilGrad)" />
                <path d="M 0 ${soilY} Q 260 ${soilY - 18} 520 ${soilY - 6} T ${W} ${soilY}" fill="none" stroke="#5c4b39" stroke-width="3" opacity="0.7" />
                <path d="M 0 ${soilY + 6} Q 260 ${soilY - 10} 520 ${soilY + 2} T ${W} ${soilY + 6}" fill="none" stroke="#2c4a34" stroke-width="2" opacity="0.45" />
                ${buildTalentTreeUndergroundArtSvg(soilY)}

                <!-- Major Tree Silhouette: Massive Gnarled Trunk -->
                <path d="M 385 510 C 370 660, 365 860, 340 1070 L 700 1070 C 675 860, 670 660, 655 510 C 625 465, 590 445, 520 445 C 450 445, 415 465, 385 510 Z"
                  fill="url(#trunkBark)" stroke="#5c4536" stroke-width="3" />
                <!-- Heartwood golden ultimate core spine inside the trunk -->
                <path d="M 520 520 L 520 1045" stroke="#d4a644" stroke-width="5" opacity="0.28" stroke-dasharray="10,8" />
                <path d="M 412 560 C 402 720, 405 880, 392 1030" fill="none" stroke="#221814" stroke-width="4" opacity="0.55" />
                <path d="M 628 560 C 638 720, 635 880, 648 1030" fill="none" stroke="#221814" stroke-width="4" opacity="0.55" />

                <!-- Spreading Organic Canopy Boughs (Elemental & Curse Branches) -->
                <path d="M 445 505 C 340 475, 260 440, 200 410 C 155 345, 132 280, 110 225" fill="none" stroke="#3b2b23" stroke-width="26" stroke-linecap="round" />
                <path d="M 470 480 C 395 415, 355 360, 320 325 C 285 250, 265 190, 245 130" fill="none" stroke="#3f2e25" stroke-width="24" stroke-linecap="round" />
                <path d="M 498 465 C 476 380, 460 305, 445 240 C 432 180, 424 132, 415 88" fill="none" stroke="#453228" stroke-width="22" stroke-linecap="round" />
                <path d="M 542 465 C 564 380, 580 305, 595 240 C 608 180, 616 132, 625 88" fill="none" stroke="#453228" stroke-width="22" stroke-linecap="round" />
                <path d="M 570 480 C 645 415, 685 360, 720 325 C 755 250, 775 190, 795 130" fill="none" stroke="#3f2e25" stroke-width="24" stroke-linecap="round" />
                <path d="M 595 505 C 700 475, 780 440, 840 410 C 885 345, 908 280, 930 225" fill="none" stroke="#3b2b23" stroke-width="26" stroke-linecap="round" />

                <!-- Twisting Underground Horde Roots -->
                <path d="M 440 1065 C 380 1110, 335 1150, 295 1185 C 235 1255, 185 1310, 150 1355" fill="none" stroke="#382820" stroke-width="28" stroke-linecap="round" />
                <path d="M 485 1070 C 465 1130, 450 1175, 435 1210 C 415 1285, 395 1340, 375 1385" fill="none" stroke="#3f2d23" stroke-width="24" stroke-linecap="round" />
                <path d="M 555 1070 C 575 1130, 590 1175, 605 1210 C 625 1285, 645 1340, 665 1385" fill="none" stroke="#3f2d23" stroke-width="24" stroke-linecap="round" />
                <path d="M 600 1065 C 660 1110, 705 1150, 745 1185 C 805 1255, 855 1310, 890 1355" fill="none" stroke="#382820" stroke-width="28" stroke-linecap="round" />
                <!-- Secondary delicate rootlets -->
                <path d="M 295 1185 Q 200 1210 110 1245" fill="none" stroke="#2c201a" stroke-width="10" stroke-linecap="round" />
                <path d="M 745 1185 Q 840 1210 930 1245" fill="none" stroke="#2c201a" stroke-width="10" stroke-linecap="round" />
                ${buildTalentTreeShovelSvg(soilY)}

                <!-- Glowing Vein Connections -->
                ${edgePathsSvg}
              </svg>

              <!-- Zone Watermark Banners -->
              <div class="tree-zone-tag zone-branches" style="top:14px;left:50%">🌿 ELEMENTAL &amp; CURSE BRANCHES · RANKS I–II</div>
              <div class="tree-zone-tag zone-trunk" style="top:526px;left:50%">🪵 HEARTWOOD TRUNK · RANK III ULTIMATES</div>
              <div class="tree-zone-tag zone-roots" style="top:1084px;left:50%">🌱 HORDE &amp; UNDEAD ROOTS · RANKS I–II</div>
            </div>
          </div>

          <div class="talent-inspector" id="talent-inspector">
            <div class="talent-inspector-main">
              <strong style="color:#ffd166">Hover or click any tree node</strong> — Unlock Rank I → Rank II on the Roots &amp; Branches to awaken its Rank III Ultimate carved in the Trunk!
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div id="talent-pad-hint" class="talent-pad-hint">
              Earn +1 ⭐ upon claiming a King's Soul · Gamepad: D-Pad/Stick Move · R-Stick Scroll · LB/RB Zone · A Unlock · B Return
            </div>
            <button class="gothic-btn primary elem-font el-font-gold" id="btn-talent-back">
              ${isRunStart
        ? 'Begin Conquest →'
        : returnTo === 'battle'
          ? 'Return to Battle [P / Esc]'
          : returnTo === 'pause'
            ? 'Return to Pause [P / Esc]'
            : `Return to ${returnTo === 'title' ? 'Main Menu' : returnTo === 'region' ? 'Atlas of Realms' : 'Region Map'} [P / Esc]`
      }
            </button>
          </div>
        </div>
      </div>
    `;

    const viewport = this.root.querySelector<HTMLElement>('#talent-tree-viewport')!;
    const canvas = this.root.querySelector<HTMLElement>('#talent-tree-canvas')!;
    const inspector = this.root.querySelector<HTMLElement>('#talent-inspector')!;
    const padHintEl = this.root.querySelector<HTMLElement>('#talent-pad-hint')!;
    const backBtn = this.root.querySelector<HTMLButtonElement>('#btn-talent-back')!;

    const nodeMeta = new Map<string, { node: TalentTreeNodeSpec; canBuy: boolean }>();
    const btnMap = new Map<string, HTMLButtonElement>();

    const renderInspector = (node: TalentTreeNodeSpec, pulseLocked = false): void => {
      const def = TALENT_DEFS[node.talentId];
      const curRank = slot.talents[node.talentId] ?? 0;
      const unlocked = curRank >= node.rank;
      const canBuy =
        !unlocked &&
        curRank === node.rank - 1 &&
        slot.talentPoints > 0 &&
        spent < MAX_TOTAL_TALENT_POINTS;
      const zoneLabel =
        node.zone === 'roots'
          ? '🌱 Horde Root'
          : node.zone === 'trunk'
            ? '🪵 Trunk Ultimate'
            : '🌿 Elemental/Curse Branch';
      const maxRank = getTalentMaxRank(node.talentId);
      const statusText = unlocked
        ? `<span style="color:#78e08f">✓ UNLOCKED (${curRank}/${maxRank})</span>`
        : canBuy
          ? `<span style="color:#ffd166">★ PRESS A / CLICK TO UNLOCK (1 ⭐)</span>`
          : curRank < node.rank - 1
            ? `<span style="color:#ff8a66">🔒 Requires ${def.branch} Rank ${node.rank === 2 ? 'I' : 'II'} first</span>`
            : `<span style="color:#938a7a">No unspent Talent Points</span>`;
      const tierSpecific = def.rankDescriptions?.[node.rank - 1];
      const detail = node.isUltimate
        ? `<strong>${def.ultimateName}:</strong> ${def.ultimateDesc}`
        : tierSpecific
          ? tierSpecific
          : maxRank >= 3 && def.ultimateName
            ? `${def.perRankSummary} · <em>Unlocks ${def.ultimateName} at Rank III on the Trunk.</em>`
            : def.perRankSummary;
      inspector.innerHTML = `
        <div class="talent-inspector-head">
          <span style="color:${def.color};font-size:16px">${def.icon} <strong>${def.name}</strong> (${node.subLabel})</span>
          <span class="talent-inspector-zone">${zoneLabel}</span>
          <span>${statusText}</span>
        </div>
        <div class="talent-inspector-desc">${detail}</div>
      `;
      if (pulseLocked) {
        inspector.classList.remove('inspector-pulse');
        void inspector.offsetWidth;
        inspector.classList.add('inspector-pulse');
      }
    };

    const selectTreeNode = (key: string, scrollIntoView: boolean): void => {
      const entry = nodeMeta.get(key);
      if (!entry) return;
      if (this.talentTreeNav) {
        this.talentTreeNav.focusedKey = key;
      }
      this.lastTalentFocusedKey = key;
      btnMap.forEach((b, k) => {
        b.classList.toggle('gamepad-focus', k === key);
      });
      renderInspector(entry.node);
      if (scrollIntoView) {
        const targetTop = Math.max(0, entry.node.y - viewport.clientHeight * 0.48);
        const targetLeft = Math.max(0, entry.node.x - viewport.clientWidth * 0.5);
        viewport.scrollTo({ top: targetTop, left: targetLeft, behavior: 'smooth' });
      }
    };

    for (const node of nodes) {
      const def = TALENT_DEFS[node.talentId];
      const curRank = slot.talents[node.talentId] ?? 0;
      const unlocked = curRank >= node.rank;
      const isNextRank = curRank === node.rank - 1;
      const canBuy =
        !unlocked &&
        isNextRank &&
        slot.talentPoints > 0 &&
        spent < MAX_TOTAL_TALENT_POINTS;

      nodeMeta.set(node.key, { node, canBuy });

      const btn = document.createElement('button');
      btn.className = `tree-node-btn ${node.isUltimate ? 'is-ultimate' : ''} zone-${node.zone} ${unlocked ? 'unlocked' : canBuy ? 'available' : 'locked'
        }`;
      btn.style.left = `${node.x}px`;
      btn.style.top = `${node.y}px`;
      btn.style.setProperty('--node-accent', def.color);
      btn.setAttribute('aria-disabled', String(!canBuy));
      const tierHint = def.rankDescriptions?.[node.rank - 1];
      btn.title = `${def.name} (${node.subLabel}): ${node.isUltimate ? def.ultimateDesc : (tierHint ?? def.perRankSummary)}`;
      btn.innerHTML = `
        <div class="tree-node-top">
          <span class="tree-node-icon" style="color:${def.color}">${def.icon}</span>
          <span class="tree-node-rank">${unlocked ? '✓ ' : ''}${node.subLabel}</span>
        </div>
        <div class="tree-node-label">${node.label}</div>
      `;

      btn.addEventListener('mouseenter', () => selectTreeNode(node.key, false));
      btn.addEventListener('focus', () => selectTreeNode(node.key, false));
      btn.addEventListener('click', () => {
        if (!this.canInteract()) return;
        selectTreeNode(node.key, false);
        if (canBuy) {
          this.lastTalentScrollTop = viewport.scrollTop;
          // Advance focus cleanly to the next rank of this branch if available after unlock!
          const nextRankKey = `${node.talentId}_r${Math.min(3, node.rank + 1)}`;
          this.lastTalentFocusedKey = nodeMeta.has(nextRankKey) ? nextRankKey : node.key;
          this.callbacks.onUnlockTalent(node.talentId, returnTo);
        } else {
          renderInspector(node, true);
        }
      });
      btnMap.set(node.key, btn);
      canvas.appendChild(btn);
    }

    const defaultFocusKey =
      (this.lastTalentFocusedKey && nodeMeta.has(this.lastTalentFocusedKey)
        ? this.lastTalentFocusedKey
        : null) ??
      Array.from(nodeMeta.values()).find((e) => e.canBuy)?.node.key ??
      'talent_fire_r1';

    this.talentTreeNav = {
      nodes,
      btnMap,
      viewport,
      padHintEl,
      backBtn,
      focusedKey: defaultFocusKey,
      selectNode: selectTreeNode,
      activateFocused: () => {
        const curKey = this.talentTreeNav?.focusedKey ?? defaultFocusKey;
        const entry = nodeMeta.get(curKey);
        if (!entry) return;
        if (entry.canBuy) {
          this.lastTalentScrollTop = viewport.scrollTop;
          const nextRankKey = `${entry.node.talentId}_r${Math.min(3, entry.node.rank + 1)}`;
          this.lastTalentFocusedKey = nodeMeta.has(nextRankKey) ? nextRankKey : entry.node.key;
          this.callbacks.onUnlockTalent(entry.node.talentId, returnTo);
        } else {
          renderInspector(entry.node, true);
        }
      },
      cancel: () => {
        this.lastTalentScrollTop = null;
        this.lastTalentFocusedKey = null;
        this.callbacks.onCloseTalents(returnTo);
      },
    };

    // Quick-jump scroll buttons (Branches / Ultimate Trunk / Horde Roots)
    this.root.querySelectorAll<HTMLButtonElement>('[data-jump-y]').forEach((jBtn) => {
      jBtn.addEventListener('click', () => {
        const y = Number(jBtn.dataset.jumpY ?? '0');
        const zone = y >= 900 ? 'roots' : y >= 450 ? 'trunk' : 'branches';
        const anchor = pickZoneAnchorNode(nodes, zone);
        selectTreeNode(anchor.key, true);
      });
    });

    // Click-and-drag panning on the scrollable tree canvas (pointer capture avoids global listener leaks)
    let dragging = false;
    let dragStartY = 0;
    let dragStartX = 0;
    let startScrollTop = 0;
    let startScrollLeft = 0;
    viewport.addEventListener('pointerdown', (ev) => {
      if ((ev.target as HTMLElement).closest('button')) return;
      dragging = true;
      dragStartY = ev.clientY;
      dragStartX = ev.clientX;
      startScrollTop = viewport.scrollTop;
      startScrollLeft = viewport.scrollLeft;
      viewport.classList.add('dragging');
      viewport.setPointerCapture(ev.pointerId);
    });
    viewport.addEventListener('pointermove', (ev) => {
      if (!dragging) return;
      viewport.scrollTop = startScrollTop - (ev.clientY - dragStartY);
      viewport.scrollLeft = startScrollLeft - (ev.clientX - dragStartX);
    });
    const endDrag = (): void => {
      if (!dragging) return;
      dragging = false;
      viewport.classList.remove('dragging');
    };
    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);

    // Preserve scroll position on unlock, or focus/center the default starting node cleanly
    requestAnimationFrame(() => {
      if (this.lastTalentScrollTop !== null) {
        viewport.scrollTop = this.lastTalentScrollTop;
        selectTreeNode(defaultFocusKey, false);
      } else {
        selectTreeNode(defaultFocusKey, true);
      }
      if (viewport.scrollWidth > viewport.clientWidth) {
        viewport.scrollLeft = Math.round((viewport.scrollWidth - viewport.clientWidth) / 2);
      }
    });

    backBtn.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.lastTalentScrollTop = null;
      this.lastTalentFocusedKey = null;
      this.callbacks.onCloseTalents(returnTo);
    });
  }

  public showMusicRoom(
    activeTheme: MusicThemeId,
    activeMood: MusicMood,
    musicMuted: boolean,
    allMuted: boolean
  ): void {
    this.markOpened();
    this.padStatusEl = null;

    const currentTrack =
      BOSS_MUSIC_TRACKS.find((t) => t.id === activeTheme) ?? BOSS_MUSIC_TRACKS[BOSS_MUSIC_TRACKS.length - 1];
    const isPlaying = !musicMuted && !allMuted;
    const moods: Array<{ id: MusicMood; label: string; bpm: string }> = [
      { id: 'boss', label: 'Boss Climax', bpm: '235ms' },
      { id: 'miniboss', label: 'Mini-Boss', bpm: '285ms' },
      { id: 'battle', label: 'Siege Battle', bpm: '355ms' },
      { id: 'title', label: 'Crypt Idle', bpm: '500ms' },
    ];

    this.root.innerHTML = `
      <div class="overlay-backdrop title-fire">
        ${this.buildTitleEmbersHtml()}
        <div class="gothic-panel music-modal gravestone-panel">
          <div class="gravestone-cracks" aria-hidden="true"></div>
          <div class="map-header">
            <div>
              <div class="title-eyebrow" style="color:#ffd166;margin-bottom:4px">Procedural Web Audio Boss Soundtrack</div>
              <h2 class="gravestone-title map-etched-title elem-font el-font-arcane">Boss Music Vault</h2>
            </div>
            <div class="map-stats">
              <div>Now Playing: <strong style="color:${currentTrack.color}">${currentTrack.icon} ${currentTrack.title}</strong></div>
              <div>Intensity: <strong style="color:#ffd166;text-transform:uppercase">${activeMood}</strong></div>
              <div>Status: <strong style="color:${isPlaying ? '#78e08f' : '#e05246'}">${isPlaying ? '▶ Playing' : '⏸ Muted'}</strong></div>
            </div>
          </div>

          <div class="music-controls-bar">
            <div class="music-mood-pills">
              <span style="font-size:11px;color:#938a7a;text-transform:uppercase;letter-spacing:0.08em;margin-right:4px;">Tempo:</span>
              ${moods
        .map(
          (m) =>
            `<button class="talent-jump-btn music-mood-btn ${activeMood === m.id ? 'active' : ''}" data-music-mood="${m.id}">${m.label}</button>`
        )
        .join('')}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="talent-jump-btn" id="btn-music-room-settings">🎚 Volume Sliders</button>
              <button class="talent-jump-btn" id="btn-music-room-toggle">${musicMuted ? '🔇 Music: Off' : '🔊 Music: On'}</button>
              <button class="talent-jump-btn" id="btn-music-room-mute">${allMuted ? '🔇 All Audio: Off' : '🔊 All Audio: On'}</button>
            </div>
          </div>

          <div class="music-track-grid" id="music-track-grid"></div>

          <div class="music-cue-strip">
            <span class="music-cue-label">Boss SFX Cues:</span>
            <button class="talent-jump-btn" data-boss-cue="horn">📯 Boss Horn</button>
            <button class="talent-jump-btn" data-boss-cue="dragon">🐉 Dragon Roar</button>
            <button class="talent-jump-btn" data-boss-cue="uprising">👁 Uprising</button>
            <button class="talent-jump-btn" data-boss-cue="rival">💀 Rival Necro</button>
            <button class="talent-jump-btn" data-boss-cue="squirrel">🐿 Squirrel Swarm</button>
            <button class="talent-jump-btn" data-boss-cue="ascension">🔥 Ascension</button>
          </div>

          <div style="display:flex;justify-content:flex-end;">
            <button class="gothic-btn primary elem-font el-font-gold" id="btn-music-back">Return to Main Menu</button>
          </div>
        </div>
      </div>
    `;

    const grid = this.root.querySelector('#music-track-grid')!;
    for (const track of BOSS_MUSIC_TRACKS) {
      const selected = track.id === activeTheme;
      const card = document.createElement('button');
      card.className = `reward-card gravestone-card music-track-card ${selected ? 'playing' : ''}`;
      card.style.setProperty('--track-accent', track.color);
      card.innerHTML = `
        <div class="music-track-top">
          <span class="reward-card-icon" style="color:${track.color}">${track.icon}</span>
          <span class="music-eq ${selected && isPlaying ? 'active' : ''}" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </span>
        </div>
        <div class="reward-card-title elem-font ${track.elementClass}">${track.title}</div>
        <div class="music-track-boss">${track.bossLabel}</div>
        <div class="reward-card-desc">${track.instruments}</div>
        <div class="reward-card-tag" style="color:${selected ? '#ffd166' : track.color}">
          ${selected && isPlaying ? '▶ NOW PLAYING' : '♪ CLICK TO LISTEN'}
        </div>
      `;
      card.addEventListener('click', () => {
        if (!this.canInteract()) return;
        this.callbacks.onPreviewMusic(track.id, activeMood);
      });
      grid.appendChild(card);
    }

    this.root.querySelectorAll<HTMLButtonElement>('[data-music-mood]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.canInteract()) return;
        const mood = (btn.dataset.musicMood ?? 'boss') as MusicMood;
        this.callbacks.onPreviewMusic(activeTheme, mood);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-boss-cue]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.canInteract()) return;
        const cue = btn.dataset.bossCue as 'horn' | 'dragon' | 'uprising' | 'rival' | 'ascension' | 'squirrel';
        this.callbacks.onPreviewBossCue(cue);
      });
    });

    this.root.querySelector('#btn-music-room-settings')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenAudioSettings('music');
    });
    this.root.querySelector('#btn-music-room-toggle')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      const nextMuted = this.callbacks.onToggleMusic();
      this.showMusicRoom(activeTheme, activeMood, nextMuted, allMuted);
    });
    this.root.querySelector('#btn-music-room-mute')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      const nextAll = this.callbacks.onToggleMute();
      this.showMusicRoom(activeTheme, activeMood, musicMuted, nextAll);
    });
    this.root.querySelector('#btn-music-back')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onCloseMusic();
    });
  }

  public showAudioSettings(
    settings: AudioSettingsSnapshot,
    returnTo: 'title' | 'pause' | 'music'
  ): void {
    this.markOpened(returnTo === 'pause');
    this.padStatusEl = null;

    const musicPct = Math.round(settings.musicVolume * 100);
    const sfxPct = Math.round(settings.sfxVolume * 100);
    const hordePct = Math.round(settings.hordeSfxVolume * 100);

    const returnLabel =
      returnTo === 'pause'
        ? 'Return to Pause Menu'
        : returnTo === 'music'
          ? 'Return to Boss Music Vault'
          : 'Return to Main Menu';

    this.root.innerHTML = `
      <div class="overlay-backdrop title-fire">
        ${this.buildTitleEmbersHtml()}
        <div class="gothic-panel audio-settings-modal gravestone-panel">
          <div class="gravestone-cracks" aria-hidden="true"></div>
          <div class="map-header">
            <div>
              <div class="title-eyebrow" style="color:#ffd166;margin-bottom:4px">Saved Automatically in Browser Storage</div>
              <h2 class="gravestone-title map-etched-title elem-font el-font-ice">Audio Settings</h2>
            </div>
            <div class="map-stats">
              <div>Music: <strong id="audio-stat-music" style="color:#70e4ff">${settings.musicMuted || settings.muted ? 'Muted' : `${musicPct}%`}</strong></div>
              <div>Effects: <strong id="audio-stat-sfx" style="color:#ff8a47">${settings.muted ? 'Muted' : `${sfxPct}%`}</strong></div>
              <div>Horde/Mages: <strong id="audio-stat-horde" style="color:#78e08f">${settings.muted ? 'Muted' : `${hordePct}%`}</strong></div>
            </div>
          </div>

          <div class="audio-sliders-stack">
            <div class="audio-slider-row">
              <div class="audio-slider-head">
                <label class="elem-font el-font-ice" for="slider-music-vol">🎵 Music Volume</label>
                <span class="audio-slider-val" id="val-music-vol">${musicPct}%</span>
              </div>
              <input type="range" class="gothic-slider slider-ice" id="slider-music-vol" min="0" max="100" step="1" value="${musicPct}" style="--pct:${musicPct}%" />
              <div class="audio-slider-hint">Controls all procedural background soundtracks &amp; Boss Music Vault intensity.</div>
            </div>

            <div class="audio-slider-row">
              <div class="audio-slider-head">
                <label class="elem-font el-font-fire" for="slider-sfx-vol">🔊 Sound Effects Volume</label>
                <span class="audio-slider-val" id="val-sfx-vol">${sfxPct}%</span>
              </div>
              <input type="range" class="gothic-slider slider-fire" id="slider-sfx-vol" min="0" max="100" step="1" value="${sfxPct}" style="--pct:${sfxPct}%" />
              <div class="audio-slider-hint">Controls player spells, impacts, boss horns, teleports, and UI audio cues.</div>
            </div>

            <div class="audio-slider-row">
              <div class="audio-slider-head">
                <label class="elem-font el-font-necro" for="slider-horde-vol">🧙 Horde &amp; Mage Spells Volume</label>
                <span class="audio-slider-val" id="val-horde-vol">${hordePct}%</span>
              </div>
              <input type="range" class="gothic-slider slider-necro" id="slider-horde-vol" min="0" max="100" step="1" value="${hordePct}" style="--pct:${hordePct}%" />
              <div class="audio-slider-hint">Fine-tunes dulled Cultist Apprentice, Skeleton Mage, Dragon &amp; Rival spell volume.</div>
            </div>
          </div>

          <div class="audio-actions-bar">
            <button class="talent-jump-btn" id="btn-audio-test-sfx">🔥 Test Spell SFX</button>
            <button class="talent-jump-btn" id="btn-audio-test-horde">🧙 Test Horde Mage</button>
            <button class="talent-jump-btn" id="btn-audio-toggle-music">${settings.musicMuted ? '🔇 Music: Muted' : '🔊 Music: Active'}</button>
            <button class="talent-jump-btn" id="btn-audio-toggle-all">${settings.muted ? '🔇 All Audio: Muted' : '🔊 All Audio: Active'}</button>
            <button class="talent-jump-btn" id="btn-audio-reset">↺ Reset Defaults</button>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div style="font-size:11px;color:#938a7a;font-family:'Trebuchet MS',sans-serif;">
              Gamepad: D-Pad Up/Down select · Left/Right adjust slider · A press button · B return
            </div>
            <button class="gothic-btn primary elem-font el-font-gold" id="btn-audio-back">${returnLabel}</button>
          </div>
          <div class="menu-version-badge" data-app-version="${APP_VERSION_LABEL}">${APP_VERSION_LABEL}</div>
        </div>
      </div>
    `;

    const musicSlider = this.root.querySelector<HTMLInputElement>('#slider-music-vol')!;
    const sfxSlider = this.root.querySelector<HTMLInputElement>('#slider-sfx-vol')!;
    const hordeSlider = this.root.querySelector<HTMLInputElement>('#slider-horde-vol')!;
    const musicValEl = this.root.querySelector<HTMLElement>('#val-music-vol')!;
    const sfxValEl = this.root.querySelector<HTMLElement>('#val-sfx-vol')!;
    const hordeValEl = this.root.querySelector<HTMLElement>('#val-horde-vol')!;
    const statMusicEl = this.root.querySelector<HTMLElement>('#audio-stat-music')!;
    const statSfxEl = this.root.querySelector<HTMLElement>('#audio-stat-sfx')!;
    const statHordeEl = this.root.querySelector<HTMLElement>('#audio-stat-horde')!;
    const testSfxBtn = this.root.querySelector<HTMLButtonElement>('#btn-audio-test-sfx')!;
    const testHordeBtn = this.root.querySelector<HTMLButtonElement>('#btn-audio-test-horde')!;
    const toggleMusicBtn = this.root.querySelector<HTMLButtonElement>('#btn-audio-toggle-music')!;
    const toggleAllBtn = this.root.querySelector<HTMLButtonElement>('#btn-audio-toggle-all')!;
    const resetBtn = this.root.querySelector<HTMLButtonElement>('#btn-audio-reset')!;
    const backBtn = this.root.querySelector<HTMLButtonElement>('#btn-audio-back')!;

    let isMusicMuted = settings.musicMuted;
    let isAllMuted = settings.muted;

    const refreshReadouts = (): void => {
      const m = Number(musicSlider.value);
      const s = Number(sfxSlider.value);
      const h = Number(hordeSlider.value);
      musicSlider.style.setProperty('--pct', `${m}%`);
      sfxSlider.style.setProperty('--pct', `${s}%`);
      hordeSlider.style.setProperty('--pct', `${h}%`);
      musicValEl.textContent = `${m}%`;
      sfxValEl.textContent = `${s}%`;
      hordeValEl.textContent = `${h}%`;
      statMusicEl.textContent = isMusicMuted || isAllMuted ? 'Muted' : `${m}%`;
      statSfxEl.textContent = isAllMuted ? 'Muted' : `${s}%`;
      statHordeEl.textContent = isAllMuted ? 'Muted' : `${h}%`;
      toggleMusicBtn.textContent = isMusicMuted ? '🔇 Music: Muted' : '🔊 Music: Active';
      toggleAllBtn.textContent = isAllMuted ? '🔇 All Audio: Muted' : '🔊 All Audio: Active';
    };

    musicSlider.addEventListener('input', () => {
      const v = Number(musicSlider.value) / 100;
      if (v > 0) isMusicMuted = false;
      this.callbacks.onSetMusicVolume(v);
      refreshReadouts();
    });

    sfxSlider.addEventListener('input', () => {
      const v = Number(sfxSlider.value) / 100;
      if (v > 0) isAllMuted = false;
      this.callbacks.onSetSfxVolume(v);
      refreshReadouts();
    });

    hordeSlider.addEventListener('input', () => {
      const v = Number(hordeSlider.value) / 100;
      this.callbacks.onSetHordeSfxVolume(v);
      refreshReadouts();
    });

    testSfxBtn.addEventListener('click', () => {
      this.callbacks.onTestAudioSfx('player');
    });
    testHordeBtn.addEventListener('click', () => {
      this.callbacks.onTestAudioSfx('horde');
    });
    toggleMusicBtn.addEventListener('click', () => {
      isMusicMuted = this.callbacks.onToggleMusic();
      refreshReadouts();
    });
    toggleAllBtn.addEventListener('click', () => {
      isAllMuted = this.callbacks.onToggleMute();
      refreshReadouts();
    });
    resetBtn.addEventListener('click', () => {
      const fresh = this.callbacks.onResetAudioSettings();
      musicSlider.value = String(Math.round(fresh.musicVolume * 100));
      sfxSlider.value = String(Math.round(fresh.sfxVolume * 100));
      hordeSlider.value = String(Math.round(fresh.hordeSfxVolume * 100));
      isMusicMuted = fresh.musicMuted;
      isAllMuted = fresh.muted;
      refreshReadouts();
      this.callbacks.onTestAudioSfx('player');
    });
    backBtn.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onCloseAudioSettings(returnTo);
    });

    const navItems: Array<HTMLInputElement | HTMLButtonElement> = [
      musicSlider,
      sfxSlider,
      hordeSlider,
      testSfxBtn,
      testHordeBtn,
      toggleMusicBtn,
      toggleAllBtn,
      resetBtn,
      backBtn,
    ];
    this.audioSettingsNav = {
      items: navItems,
      index: 0,
      cancel: () => this.callbacks.onCloseAudioSettings(returnTo),
      highlight: () => {
        navItems.forEach((el, idx) => {
          el.classList.toggle('gamepad-focus', idx === (this.audioSettingsNav?.index ?? 0));
        });
      },
    };
  }

  private fitParchmentToTable(
    scrollEl: HTMLElement | null,
    sizerEl: HTMLElement | null,
    sheetEl: HTMLElement | null,
    width: number,
    height: number,
    focusX: number,
    fitWidthAlso: boolean
  ): void {
    if (!scrollEl || !sizerEl || !sheetEl) return;
    const stage = scrollEl.closest('.warroom-table-stage') as HTMLElement | null;
    const isCompactViewport = window.innerWidth < 920;
    const horizPad = isCompactViewport ? 18 : 132;
    const availW = Math.max(260, stage ? stage.clientWidth - horizPad : scrollEl.clientWidth - 6);
    const availH = Math.max(240, scrollEl.clientHeight - 4);
    const scaleY = availH / height;
    const scaleX = availW / width;
    const rawScale = fitWidthAlso ? Math.min(scaleX, scaleY) : Math.min(1.06, scaleY);
    const minScale = isCompactViewport ? 0.36 : 0.55;
    const scale = Math.max(minScale, Math.min(1.16, rawScale));
    const scaledW = Math.round(width * scale);
    const scaledH = Math.round(height * scale);
    sizerEl.style.width = `${scaledW}px`;
    sizerEl.style.height = `${scaledH}px`;
    sheetEl.style.transform = `scale(${scale})`;
    sheetEl.style.transformOrigin = 'top left';
    if (scaledW > scrollEl.clientWidth) {
      scrollEl.scrollLeft = Math.max(0, focusX * scale - scrollEl.clientWidth * 0.45);
    } else {
      scrollEl.scrollLeft = 0;
    }
  }

  public showWorldMap(
    state: CampaignState,
    unspentTalentPoints = 0,
    viewOnlyReturnTo?: 'battle' | 'pause'
  ): void {
    this.markOpened();
    this.activeSceneScreen = 'world';
    this.battleMapReturnTo = viewOnlyReturnTo ?? null;
    this.padStatusEl = null;
    const availableIds = getAvailableNodeIds(state);
    const isSevenTier = state.totalTiers === 7;
    const isThreeTier = state.totalTiers === 3;
    const kingMeta = KING_ELEMENT_META[state.activeKingElement];
    const enemyPowerBonus = Math.round(
      (state.realmLevel - 1) * (state.difficulty === 'easy' ? 22 : state.difficulty === 'hard' ? 34 : 28)
    );

    const layout = computeRegionMapLayout(state.nodes, state.totalTiers);
    const currentNode = state.currentNodeId
      ? state.nodes.find((n) => n.id === state.currentNodeId) ?? null
      : null;
    const parchmentTheme =
      currentNode?.townTheme ??
      (state.realmLevel <= 1 ? 'neutral' : state.activeKingElement);
    const pal = getMapParchmentPalette(parchmentTheme);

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
    const roadFragments: string[] = [];
    const terrainFragments: string[] = [];

    for (const node of state.nodes) {
      const p1 = layout.positions.get(node.id);
      if (!p1) continue;
      terrainFragments.push(
        buildLocationTerrainSvg(
          p1.x,
          p1.y,
          node.townTheme,
          node.type === 'castle',
          node.type === 'dragon_lair' || node.specialEvent === 'dragon_intrusion'
        )
      );

      for (const nextId of node.nextIds) {
        const next = nodeMap.get(nextId);
        const p2 = next ? layout.positions.get(next.id) : undefined;
        if (!next || !p2) continue;
        const activeEdge =
          (node.cleared && availableIds.has(next.id)) ||
          (node.id === state.currentNodeId && availableIds.has(next.id));
        const clearedEdge = node.cleared && next.cleared;
        const stroke = activeEdge ? pal.roadActive : clearedEdge ? pal.roadCleared : pal.roadIdle;
        const dash = activeEdge ? '' : 'stroke-dasharray="7,6"';
        const midX = (p1.x + p2.x) * 0.5;
        const curveBend = (p2.y - p1.y) * 0.12;
        const pathD = `M ${p1.x} ${p1.y} C ${midX} ${p1.y + curveBend}, ${midX} ${p2.y - curveBend}, ${p2.x} ${p2.y}`;
        if (activeEdge) {
          roadFragments.push(
            `<path d="${pathD}" fill="none" stroke="${stroke}" stroke-width="7" opacity="0.28" stroke-linecap="round" />`
          );
        }
        roadFragments.push(
          `<path d="${pathD}" fill="none" stroke="${stroke}" stroke-width="${activeEdge ? 3.5 : 2.2}" ${dash} stroke-linecap="round" opacity="${activeEdge ? 0.96 : 0.72}" />`
        );
      }
    }

    const parchmentSvg = buildParchmentCartographySvg({
      width: layout.width,
      height: layout.height,
      regionTheme: parchmentTheme,
      terrainFragments,
      roadFragments,
    });

    const tierTagsHtml = tierNames
      .map((label, idx) => {
        const x = layout.tierXs[idx] ?? layout.padX + idx * layout.colSpacing;
        return `<div class="parchment-tier-tag" style="left:${x}px;color:${pal.inkColor}">${label}</div>`;
      })
      .join('');

    const spellIcons = SPELL_ORDER.map(
      (s) => `${SPELL_DEFS[s].icon}${ROMAN_TIER[state.spellLevels[s] ?? 1]}`
    ).join(' ');

    this.root.innerHTML = `
      <div class="overlay-backdrop warroom-backdrop map-graveyard-backdrop">
        <canvas class="character-bg-canvas map-bg-canvas" id="map-graveyard-canvas" aria-label="Moonlit Graveyard Undead Horde Backdrop"></canvas>
        <div class="character-bg-vignette map-bg-vignette" aria-hidden="true"></div>
        <div class="warroom-layout">
          <div class="gothic-panel gravestone-panel warroom-stone-bar warroom-topbar">
            <div class="gravestone-cracks" aria-hidden="true"></div>
            <div>
              <h2 class="map-title warroom-map-title">Realm ${state.realmLevel} / ${state.maxRealmLevels} · ${state.activeRegionName}</h2>
              <div class="warroom-subtitle">
                Ruler: <strong style="color:${kingMeta.color}">${kingMeta.icon} ${state.activeKingName} (${kingMeta.label})</strong>
                ${currentNode ? ` · Location: <strong style="color:#f5e1b5">${currentNode.name}</strong>` : ''}
                ${enemyPowerBonus > 0 ? ` · Enemy Scaling: <strong style="color:#e6765c">+${enemyPowerBonus}% HP</strong>` : ''}
              </div>
            </div>
            <div class="map-stats">
              <div>Royal Gold: <strong style="color:${state.royalGold >= 75 ? '#e05246' : state.royalGold >= 50 ? '#ff9f43' : '#d4a644'}">${Math.floor(state.royalGold)}%</strong></div>
              <div>Stolen Gold: <strong style="color:#ffd166">🪙 ${Math.floor(state.stolenGold)}g</strong></div>
              <div>Skeletons: <strong>${state.startingSkeletons} / ${state.skeletonCap}</strong></div>
              <div>Sustain: <strong style="color:#78e08f">+${state.soulSiphonHeal}/kill · +${state.hpRegen.toFixed(1)}/s</strong></div>
              <div>Lieutenants: <strong>🐉${state.dragons.length} · 🗿${state.golems.length} · 🧙${state.apprentices.length}${(state.squirrelKings?.length ?? 0) > 0 ? ` · 👑🐿${state.squirrelKings!.length}` : ''}${(state.zombieKings?.length ?? 0) > 0 ? ` · 🧟👑${state.zombieKings!.length}` : ''}</strong></div>
              <div>Spells: <strong>${spellIcons}</strong></div>
            </div>
          </div>

          <div class="warroom-table-stage">
            <div class="warroom-table-frame map-theme-${parchmentTheme}" id="warroom-table">
              <div class="map-table-surface warroom-table-surface">
                <div class="map-table-pin pin-tl"></div>
                <div class="map-table-pin pin-tr"></div>
                <div class="map-table-pin pin-bl"></div>
                <div class="map-table-pin pin-br"></div>
                <div class="table-candle-prop" aria-hidden="true">
                  <span class="table-candle-flame"></span>
                  <span class="table-candle-wax"></span>
                </div>
                <div class="map-parchment-scroll warroom-parchment-scroll" id="map-parchment-scroll">
                  <div class="map-parchment-sizer" id="map-parchment-sizer" style="width:${layout.width}px;height:${layout.height}px">
                    <div class="map-parchment-sheet" id="map-nodes-stage" style="width:${layout.width}px;height:${layout.height}px">
                      ${parchmentSvg}
                      ${tierTagsHtml}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="gothic-panel gravestone-panel warroom-stone-bar warroom-footer">
            <div class="gravestone-cracks" aria-hidden="true"></div>
            <div class="warroom-footer-note">
              ${state.royalGold >= 75
        ? '<strong style="color:#e05246">☠ Royal Bounty Active (+30% Enemy Power &amp; Hunter Ambush · 100% Summons Royal Retinue for 500G)!</strong> Visit the Dark Market to sabotage tax ledgers.'
        : state.royalGold >= 50
          ? '<strong style="color:#ff9f43">⚠ Crown Mobilized (+15% Enemy Power &amp; Extra Crossbowmen).</strong> Raid Treasuries or bribe tax collectors.'
          : state.golems.length > 0
            ? `Active Golems: ${state.golems.map((g) => `${g.name} (${g.hp}/${g.maxHp})`).join(' · ')}`
            : 'Chart your conquest across the war table — all illustrations & paths lie before you.'
      }
            </div>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
              ${viewOnlyReturnTo
        ? `<button class="gothic-btn primary" id="btn-map-return-battle">${viewOnlyReturnTo === 'battle' ? 'Return to Battle [M / Esc]' : 'Return to Pause [M / Esc]'}</button>`
        : ''
      }
              <button class="gothic-btn" id="btn-map-character">☠ Character [C]</button>
              <button class="gothic-btn ${unspentTalentPoints > 0 ? 'gold' : ''}" id="btn-map-talents">⭐ Skill Tree [P]${unspentTalentPoints > 0 ? ` (${unspentTalentPoints})` : ''}</button>
              ${viewOnlyReturnTo
        ? ''
        : `<button class="gothic-btn gold" id="btn-map-shop">🪙 Dark Market (${Math.floor(state.stolenGold)}g)</button>
                   <button class="gothic-btn" id="btn-map-title">Main Menu</button>`
      }
            </div>
          </div>
        </div>
      </div>
    `;

    const stage = this.root.querySelector('#map-nodes-stage')!;
    let focusX = layout.padX;
    for (const node of state.nodes) {
      const pos = layout.positions.get(node.id);
      if (!pos) continue;
      const meta = NODE_META[node.type];
      const themeMeta = TOWN_THEME_META[node.townTheme];
      const dragonMeta =
        node.type === 'dragon_lair' && node.dragonElement
          ? DRAGON_ELEMENT_META[node.dragonElement]
          : null;
      const castleKingMeta =
        node.type === 'castle' && node.kingElement ? KING_ELEMENT_META[node.kingElement] : null;
      const isAvailable = availableIds.has(node.id);
      if (isAvailable) focusX = pos.x;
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
      const glowColor = getElementalMapGlowColor(node.townTheme);
      btn.className = `map-node-btn parchment-node map-gravestone-node glow-el-${node.townTheme} ${node.type === 'castle' ? 'boss' : ''
        } ${themeClass} ${eventClasses} ${node.cleared ? 'cleared' : isAvailable ? 'available' : 'locked'
        }`;
      btn.style.left = `${pos.x}px`;
      btn.style.top = `${pos.y}px`;
      btn.style.width = `${pos.w}px`;
      btn.style.setProperty('--el-glow', glowColor);
      btn.disabled = Boolean(viewOnlyReturnTo) || !isAvailable;
      if (evMeta) {
        btn.title = `${evMeta.label}: ${evMeta.description} (Reward: ${evMeta.rewardHint})`;
      }
      const eventBadgeHtml = evMeta
        ? `<div class="node-event-badge" style="color:${evMeta.accentColor};border-color:${evMeta.accentColor}">${evMeta.shortBadge}</div>`
        : '';
      const townArtSvg = buildUniqueTownSceneSvg(node, { variant: 'card' });
      const nodeCornerGlyph = dragonMeta
        ? `${dragonMeta.icon}🐉`
        : castleKingMeta
          ? `${castleKingMeta.icon}👑`
          : `${themeMeta.icon}`;
      btn.innerHTML = `
        <div class="node-stone-cracks" aria-hidden="true"></div>
        ${eventBadgeHtml}
        <div class="node-town-vignette">
          ${townArtSvg}
          <span class="node-corner-glyph" aria-hidden="true">${nodeCornerGlyph}</span>
        </div>
        <div class="node-name node-elem-glow">${node.name}</div>
        <div class="node-type node-elem-glow">${dragonMeta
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
      if (isAvailable && !viewOnlyReturnTo) {
        btn.addEventListener('click', () => {
          if (!this.canInteract()) return;
          this.callbacks.onSelectNode(node);
        });
      }
      stage.appendChild(btn);
    }

    const mapBgCanvas = this.root.querySelector('#map-graveyard-canvas') as HTMLCanvasElement | null;
    if (mapBgCanvas) {
      this.characterShowcase = new CharacterShowcaseRenderer(mapBgCanvas, buildFullHordeShowcaseKinds(state), {
        interactive: false,
      });
    }

    const scrollEl = this.root.querySelector<HTMLElement>('#map-parchment-scroll');
    const sizerEl = this.root.querySelector<HTMLElement>('#map-parchment-sizer');
    const sheetEl = this.root.querySelector<HTMLElement>('#map-nodes-stage');
    this.fitParchmentToTable(scrollEl, sizerEl, sheetEl, layout.width, layout.height, focusX, !isSevenTier);
    requestAnimationFrame(() =>
      this.fitParchmentToTable(scrollEl, sizerEl, sheetEl, layout.width, layout.height, focusX, !isSevenTier)
    );

    this.root.querySelector('#btn-map-return-battle')?.addEventListener('click', () => {
      if (!this.canInteract() || !viewOnlyReturnTo) return;
      this.callbacks.onCloseBattleMap?.(viewOnlyReturnTo);
    });
    this.root.querySelector('#btn-map-character')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenCharacter(viewOnlyReturnTo ?? 'world');
    });
    this.root.querySelector('#btn-map-talents')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenTalents(viewOnlyReturnTo ?? 'world');
    });
    this.root.querySelector('#btn-map-shop')?.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenShop('world');
    });
    this.root.querySelector('#btn-map-title')?.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onReturnTitle();
    });
  }

  /**
   * Inter-Region Map ("Atlas of Realms") shown after each King slay!
   * Displays the 10-level branching parchment war map on the tabletop up to Level 10: The Omniking.
   */
  public showRegionMap(state: CampaignState, unspentTalentPoints = 0): void {
    this.markOpened();
    this.activeSceneScreen = 'region';
    this.padStatusEl = null;

    const availableIds = getAvailableRegionIds(state);
    const layout = computeAtlasMapLayout(state.regionAtlas, state.maxRealmLevels);
    const pal = getMapParchmentPalette(state.activeKingElement);

    const regionMap = new Map(state.regionAtlas.map((r) => [r.id, r]));
    const roadFragments: string[] = [];
    const terrainFragments: string[] = [];

    for (const r of state.regionAtlas) {
      const p1 = layout.positions.get(r.id);
      if (!p1) continue;
      terrainFragments.push(buildLocationTerrainSvg(p1.x, p1.y, r.element, r.element === 'omni'));

      for (const nid of r.nextIds) {
        const nxt = regionMap.get(nid);
        const p2 = nxt ? layout.positions.get(nxt.id) : undefined;
        if (!nxt || !p2) continue;
        const activeEdge = r.id === state.currentRegionId && availableIds.has(nxt.id);
        const clearedEdge = r.cleared && nxt.cleared;
        const stroke = activeEdge ? pal.roadActive : clearedEdge ? pal.roadCleared : pal.roadIdle;
        const dash = activeEdge ? '' : 'stroke-dasharray="7,6"';
        const midX = (p1.x + p2.x) * 0.5;
        const bend = (p2.y - p1.y) * 0.14;
        const pathD = `M ${p1.x} ${p1.y} C ${midX} ${p1.y + bend}, ${midX} ${p2.y - bend}, ${p2.x} ${p2.y}`;
        if (activeEdge) {
          roadFragments.push(
            `<path d="${pathD}" fill="none" stroke="${stroke}" stroke-width="7" opacity="0.3" stroke-linecap="round" />`
          );
        }
        roadFragments.push(
          `<path d="${pathD}" fill="none" stroke="${stroke}" stroke-width="${activeEdge ? 3.5 : 2.2}" ${dash} stroke-linecap="round" opacity="${activeEdge ? 0.96 : 0.72}" />`
        );
      }
    }

    const parchmentSvg = buildParchmentCartographySvg({
      width: layout.width,
      height: layout.height,
      regionTheme: state.activeKingElement,
      terrainFragments,
      roadFragments,
    });

    const levelTags: string[] = [];
    const nextLevel = Math.min(state.maxRealmLevels, state.realmLevel + 1);
    for (let lvl = 1; lvl <= state.maxRealmLevels; lvl++) {
      const x = layout.levelXs[lvl - 1] ?? layout.padX + (lvl - 1) * layout.colSpacing;
      const cls =
        lvl === state.maxRealmLevels ? 'omni' : lvl === nextLevel ? 'current' : '';
      levelTags.push(
        `<div class="parchment-tier-tag ${cls}" style="left:${x}px;color:${cls ? '' : pal.inkColor}">${lvl === state.maxRealmLevels ? `LVL ${state.maxRealmLevels} · OMNIKING` : `REALM ${lvl}`
        }</div>`
      );
    }

    const spellIcons = SPELL_ORDER.map(
      (s) => `${SPELL_DEFS[s].icon}${ROMAN_TIER[state.spellLevels[s] ?? 1]}`
    ).join(' ');

    this.root.innerHTML = `
      <div class="overlay-backdrop warroom-backdrop map-graveyard-backdrop">
        <canvas class="character-bg-canvas map-bg-canvas" id="map-graveyard-canvas" aria-label="Moonlit Graveyard Undead Horde Backdrop"></canvas>
        <div class="character-bg-vignette map-bg-vignette" aria-hidden="true"></div>
        <div class="warroom-layout">
          <div class="gothic-panel gravestone-panel warroom-stone-bar warroom-topbar">
            <div class="gravestone-cracks" aria-hidden="true"></div>
            <div>
              <h2 class="map-title warroom-map-title">Atlas of Realms · Choose Your Path (Level ${nextLevel} / ${state.maxRealmLevels})</h2>
              <div class="warroom-subtitle">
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

          <div class="warroom-table-stage">
            <div class="warroom-table-frame map-theme-${state.activeKingElement}" id="warroom-table">
              <div class="map-table-surface warroom-table-surface">
                <div class="map-table-pin pin-tl"></div>
                <div class="map-table-pin pin-tr"></div>
                <div class="map-table-pin pin-bl"></div>
                <div class="map-table-pin pin-br"></div>
                <div class="table-candle-prop" aria-hidden="true">
                  <span class="table-candle-flame"></span>
                  <span class="table-candle-wax"></span>
                </div>
                <div class="map-parchment-scroll warroom-parchment-scroll" id="atlas-scroll">
                  <div class="map-parchment-sizer" id="atlas-sizer" style="width:${layout.width}px;height:${layout.height}px">
                    <div class="map-parchment-sheet" id="atlas-stage" style="width:${layout.width}px;height:${layout.height}px">
                      ${parchmentSvg}
                      ${levelTags.join('')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="gothic-panel gravestone-panel warroom-stone-bar warroom-footer">
            <div class="gravestone-cracks" aria-hidden="true"></div>
            <div class="warroom-footer-note">
              Next Realm Scaling: <strong style="color:#ff865c">+${Math.round((nextLevel - 1) * 28)}% Enemy HP · +${Math.round((nextLevel - 1) * 18)}% Enemy Damage</strong> · Lieutenants fully repaired &amp; Royal Gold reset.
            </div>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
              <button class="gothic-btn" id="btn-atlas-character">☠ Character [C]</button>
              <button class="gothic-btn ${unspentTalentPoints > 0 ? 'gold' : ''}" id="btn-atlas-talents">⭐ Skill Tree [P]${unspentTalentPoints > 0 ? ` (${unspentTalentPoints})` : ''}</button>
              <button class="gothic-btn gold" id="btn-atlas-shop">🪙 Dark Market (${Math.floor(state.stolenGold)}g)</button>
              <button class="gothic-btn" id="btn-atlas-title">Main Menu</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const stage = this.root.querySelector('#atlas-stage')!;
    for (const r of state.regionAtlas) {
      const pos = layout.positions.get(r.id);
      if (!pos) continue;
      const meta = KING_ELEMENT_META[r.element];
      const isAvailable = availableIds.has(r.id);
      const isCurrent = r.id === state.currentRegionId;
      const btn = document.createElement('button');
      const elClass = r.element === 'omni' ? 'omni-node' : `dragon-${r.element}`;
      const glowColor = getElementalMapGlowColor(r.element);
      btn.className = `map-node-btn parchment-node map-gravestone-node glow-el-${r.element} ${elClass} ${r.cleared ? 'cleared' : isAvailable ? 'available' : 'locked'
        }`;
      btn.style.left = `${pos.x}px`;
      btn.style.top = `${pos.y}px`;
      btn.style.width = `${pos.w}px`;
      btn.style.setProperty('--el-glow', glowColor);
      btn.disabled = !isAvailable;
      btn.innerHTML = `
        <div class="node-stone-cracks" aria-hidden="true"></div>
        <div class="node-icon">${meta.icon}</div>
        <div class="node-name node-elem-glow">${r.name}</div>
        <div class="node-type node-elem-glow">${meta.label}</div>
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

    // Fit Atlas cleanly to table height & auto-scroll horizontally to the next available Realm Level
    const atlasBgCanvas = this.root.querySelector('#map-graveyard-canvas') as HTMLCanvasElement | null;
    if (atlasBgCanvas) {
      this.characterShowcase = new CharacterShowcaseRenderer(atlasBgCanvas, buildFullHordeShowcaseKinds(state), {
        interactive: false,
      });
    }

    const scrollEl = this.root.querySelector<HTMLElement>('#atlas-scroll');
    const sizerEl = this.root.querySelector<HTMLElement>('#atlas-sizer');
    const sheetEl = this.root.querySelector<HTMLElement>('#atlas-stage');
    const focusAtlasX = layout.padX + (nextLevel - 1) * layout.colSpacing;
    this.fitParchmentToTable(scrollEl, sizerEl, sheetEl, layout.width, layout.height, focusAtlasX, false);
    requestAnimationFrame(() =>
      this.fitParchmentToTable(scrollEl, sizerEl, sheetEl, layout.width, layout.height, focusAtlasX, false)
    );

    this.root.querySelector('#btn-atlas-character')!.addEventListener('click', () => {
      if (!this.canInteract()) return;
      this.callbacks.onOpenCharacter('region');
    });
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

  public syncShopBoothAnchors(anchors: Array<{ index: number; sx: number; sy: number }>): void {
    if (!this.shopNav) return;
    for (const a of anchors) {
      const tag = this.shopNav.tags[a.index];
      if (!tag) continue;
      tag.style.left = `${Math.round(a.sx)}px`;
      tag.style.top = `${Math.round(a.sy)}px`;
    }
  }

  public showShop(
    state: CampaignState,
    items: ShopItem[],
    returnTo: 'world' | 'region',
    townCtx: ShopTownThemeConfig,
    initialSelectedIndex = 0,
    justBoughtTitle?: string,
    customToast?: string
  ): void {
    this.markOpened();
    this.padStatusEl = null;

    const donkeyCartIdx = items.length;
    const totalStations = items.length + 1;
    const canAffordReroll = state.stolenGold >= SHOP_REROLL_COST;
    const rerollCount = getShopRerollCount(state);

    let selectedIndex =
      totalStations > 0 ? ((initialSelectedIndex % totalStations) + totalStations) % totalStations : 0;

    const toastMessage =
      customToast ?? (justBoughtTitle ? `✓ Purchased: ${justBoughtTitle}!` : undefined);

    this.root.innerHTML = `
      <div class="shop-scene-overlay" id="shop-scene-viewport">
        <div class="gothic-panel gravestone-panel shop-stone-panel shop-scene-topbar" style="border-color:${townCtx.accentCss}">
          <div class="gravestone-cracks" aria-hidden="true"></div>
          <div class="shop-scene-title-wrap">
            <div class="shop-theme-pill" style="border-color:${townCtx.accentCss};color:${townCtx.accentCss}">
              ${townCtx.themeBadge} · ${townCtx.townName}
            </div>
            <h2 class="shop-scene-title">${townCtx.marketTitle}</h2>
            <div class="shop-scene-subtitle">${townCtx.subtitle}</div>
          </div>

          <div class="shop-scene-stats">
            <div>Stock: <strong style="color:#78e08f">${items.filter((it) => !it.disabledReason?.startsWith('Sold Out')).length} / ${items.length}</strong></div>
            <div>Stolen Gold: <strong style="color:#ffd166;font-size:15px">🪙 ${Math.floor(state.stolenGold)}g</strong></div>
            <div>Royal Pool: <strong style="color:${state.royalGold >= 75 ? '#e05246' : state.royalGold >= 50 ? '#ff9f43' : '#d4a644'}">${Math.floor(state.royalGold)}%</strong></div>
            <div>Skeletons: <strong>${state.startingSkeletons} / ${state.skeletonCap}</strong></div>
            <button
              class="gothic-btn shop-reroll-top-btn ${canAffordReroll ? '' : 'cant-afford'}"
              id="btn-shop-reroll-top"
              ${canAffordReroll ? '' : 'disabled'}
              title="Pay the Donkey Cart ${SHOP_REROLL_COST}g to restock & reroll all ${items.length} shops (Hotkey: R)"
            >
              🫏 Reroll · 🪙 ${SHOP_REROLL_COST}g
            </button>
            <button class="gothic-btn primary" id="btn-shop-back">
              Return to ${returnTo === 'region' ? 'Atlas' : 'Region Map'}
            </button>
          </div>
        </div>

        <div class="shop-booth-anchors" id="shop-booth-anchors"></div>

        <div class="shop-scene-dock-wrap">
          ${toastMessage ? `<div class="shop-purchase-toast">${toastMessage}</div>` : ''}
          <div class="gothic-panel gravestone-panel shop-stone-panel shop-scene-dock" id="shop-inspector-dock" style="border-color:${townCtx.accentCss}">
            <div class="gravestone-cracks" aria-hidden="true"></div>
            <button class="gothic-btn shop-nav-arrow" id="btn-shop-prev" title="Previous Booth">◀</button>
            <div class="shop-dock-main" id="shop-dock-main"></div>
            <div class="shop-dock-actions">
              <button class="gothic-btn primary shop-buy-btn" id="btn-shop-buy">Purchase</button>
              <div class="shop-controls-hint">Click Booth or Donkey Cart · ←/→ or D-Pad · Enter/A Buy · R Reroll (100g) · Esc/B Leave</div>
            </div>
            <button class="gothic-btn shop-nav-arrow" id="btn-shop-next" title="Next Booth">▶</button>
          </div>
        </div>
      </div>
    `;

    const viewport = this.root.querySelector<HTMLElement>('#shop-scene-viewport')!;
    const anchorsLayer = this.root.querySelector<HTMLElement>('#shop-booth-anchors')!;
    const dockMain = this.root.querySelector<HTMLElement>('#shop-dock-main')!;
    const buyBtn = this.root.querySelector<HTMLButtonElement>('#btn-shop-buy')!;
    const prevBtn = this.root.querySelector<HTMLButtonElement>('#btn-shop-prev')!;
    const nextBtn = this.root.querySelector<HTMLButtonElement>('#btn-shop-next')!;
    const rerollTopBtn = this.root.querySelector<HTMLButtonElement>('#btn-shop-reroll-top')!;
    const backBtn = this.root.querySelector<HTMLButtonElement>('#btn-shop-back')!;

    const tags: HTMLButtonElement[] = [];

    const renderSelectedBooth = (): void => {
      tags.forEach((tag, idx) => {
        tag.classList.toggle('selected', idx === selectedIndex);
      });

      if (selectedIndex === donkeyCartIdx) {
        const rerollSuffix = rerollCount > 0 ? ` · Rerolled ×${rerollCount}` : '';
        dockMain.innerHTML = `
          <div class="shop-dock-icon" style="border-color:#ffd166">🫏</div>
          <div class="shop-dock-copy">
            <div class="shop-dock-meta">
              <span class="shop-dock-booth-badge" style="color:#ffd166">Donkey Supply Cart</span>
              <span class="reward-card-tag" style="margin-top:0;padding-top:0">Restock All ${items.length} Shops${rerollSuffix}</span>
            </div>
            <div class="shop-dock-title">Caravan Reroll — Fresh Market Stock</div>
            <div class="shop-dock-desc">Pay the wandering peddler ${SHOP_REROLL_COST}g to haul in a brand-new caravan of goods, clearing every Sold Out booth and rerolling all ${items.length} Dark Market shops!</div>
          </div>
        `;
        buyBtn.disabled = !canAffordReroll;
        buyBtn.classList.toggle('cant-afford', !canAffordReroll);
        buyBtn.innerHTML = canAffordReroll
          ? `🫏 Reroll Shops · 🪙 ${SHOP_REROLL_COST}g`
          : `Need 🪙 ${SHOP_REROLL_COST}g`;
        return;
      }

      const item = items[selectedIndex];
      if (!item) return;
      const arch = getShopBoothArchetype(item.id);
      const canAfford = state.stolenGold >= item.cost && !item.disabledReason;

      dockMain.innerHTML = `
        <div class="shop-dock-icon has-art" style="border-color:${arch.accentCss}">${buildRewardItemArtSvg(item)}</div>
        <div class="shop-dock-copy">
          <div class="shop-dock-meta">
            <span class="shop-dock-booth-badge" style="color:${arch.accentCss}">${arch.boothLabel} Booth</span>
            <span class="reward-card-tag" style="margin-top:0;padding-top:0">${item.disabledReason ? item.disabledReason : item.tag}</span>
          </div>
          <div class="shop-dock-title">${item.title}</div>
          <div class="shop-dock-desc">${item.description}</div>
        </div>
      `;

      buyBtn.disabled = !canAfford;
      buyBtn.classList.toggle('cant-afford', !canAfford);
      buyBtn.innerHTML = item.disabledReason
        ? `Unavailable`
        : canAfford
          ? `Purchase · 🪙 ${item.cost}g`
          : `Need 🪙 ${item.cost}g`;
    };

    const selectBooth = (idx: number): void => {
      if (totalStations === 0) return;
      selectedIndex = ((idx % totalStations) + totalStations) % totalStations;
      if (this.shopNav) this.shopNav.selectedIndex = selectedIndex;
      this.callbacks.onSelectShopBooth(selectedIndex);
      renderSelectedBooth();
    };

    const triggerReroll = (): void => {
      if (!canAffordReroll) return;
      this.callbacks.onRerollShop(selectedIndex, returnTo);
    };

    const buySelected = (): void => {
      if (selectedIndex === donkeyCartIdx) {
        triggerReroll();
        return;
      }
      const item = items[selectedIndex];
      if (!item) return;
      const canAfford = state.stolenGold >= item.cost && !item.disabledReason;
      if (!canAfford) return;
      this.callbacks.onBuyShopItem(item, selectedIndex, returnTo);
    };

    const leaveShop = (): void => {
      this.callbacks.onCloseShop(returnTo);
    };

    items.forEach((item, idx) => {
      const arch = getShopBoothArchetype(item.id);
      const isSoldOut = Boolean(item.disabledReason?.startsWith('Sold Out'));
      const canAfford = state.stolenGold >= item.cost && !item.disabledReason;
      const tag = document.createElement('button');
      tag.type = 'button';
      tag.className = `shop-booth-tag ${canAfford ? '' : 'unaffordable'}`;
      tag.style.setProperty('--booth-accent', arch.accentCss);
      tag.innerHTML = `
        <span class="shop-booth-tag-icon">${item.icon}</span>
        <span class="shop-booth-tag-name">${arch.boothLabel}</span>
        <span class="shop-booth-tag-price ${canAfford ? '' : 'unaffordable'}">${isSoldOut ? '✓ SOLD' : `🪙 ${item.cost}g`}</span>
      `;
      tag.addEventListener('mouseenter', () => {
        if (selectedIndex !== idx) {
          selectBooth(idx);
        }
      });
      tag.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!this.canInteract()) return;
        if (selectedIndex === idx && canAfford) {
          buySelected();
        } else {
          selectBooth(idx);
        }
      });
      anchorsLayer.appendChild(tag);
      tags.push(tag);
    });

    // Floating world-projected signpost above the 3D Donkey Supply Cart!
    const donkeyTag = document.createElement('button');
    donkeyTag.type = 'button';
    donkeyTag.className = `shop-booth-tag shop-donkey-tag ${canAffordReroll ? '' : 'unaffordable'}`;
    donkeyTag.style.setProperty('--booth-accent', '#ffd166');
    donkeyTag.innerHTML = `
      <span class="shop-booth-tag-icon">🫏</span>
      <span class="shop-booth-tag-name">Donkey Cart · Reroll</span>
      <span class="shop-booth-tag-price ${canAffordReroll ? '' : 'unaffordable'}">🪙 ${SHOP_REROLL_COST}g</span>
    `;
    donkeyTag.addEventListener('mouseenter', () => {
      if (selectedIndex !== donkeyCartIdx) {
        selectBooth(donkeyCartIdx);
      }
    });
    donkeyTag.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!this.canInteract()) return;
      if (selectedIndex === donkeyCartIdx && canAffordReroll) {
        triggerReroll();
      } else {
        selectBooth(donkeyCartIdx);
      }
    });
    anchorsLayer.appendChild(donkeyTag);
    tags.push(donkeyTag);

    // Clicking directly on a 3D booth or the Donkey Cart in the scene focuses it!
    viewport.addEventListener('click', (e) => {
      if (e.target !== viewport && e.target !== anchorsLayer) return;
      if (!this.canInteract()) return;
      const picked = this.callbacks.onClickShopCanvas(e.clientX, e.clientY);
      if (picked !== null) {
        selectedIndex = picked;
        if (this.shopNav) this.shopNav.selectedIndex = selectedIndex;
        renderSelectedBooth();
      }
    });

    prevBtn.addEventListener('click', () => {
      if (!this.canInteract()) return;
      selectBooth(selectedIndex - 1);
    });
    nextBtn.addEventListener('click', () => {
      if (!this.canInteract()) return;
      selectBooth(selectedIndex + 1);
    });
    buyBtn.addEventListener('click', () => {
      if (!this.canInteract()) return;
      buySelected();
    });
    rerollTopBtn.addEventListener('click', () => {
      if (!this.canInteract()) return;
      triggerReroll();
    });
    backBtn.addEventListener('click', () => {
      if (!this.canInteract()) return;
      leaveShop();
    });

    // Keyboard shortcuts for browsing, buying & rerolling at the Donkey Cart
    const keyHandler = (e: KeyboardEvent): void => {
      if (!this.shopNav || !this.canInteract()) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        selectBooth(selectedIndex - 1);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        selectBooth(selectedIndex + 1);
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        triggerReroll();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        buySelected();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        leaveShop();
      }
    };
    window.addEventListener('keydown', keyHandler);
    this.rewardKeyHandler = keyHandler;

    this.shopNav = {
      count: totalStations,
      selectedIndex,
      selectBooth,
      buySelected,
      cancel: leaveShop,
      tags,
    };

    renderSelectedBooth();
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
      ? 'Sovereign Dethroned · +1 ⭐ Talent Point (King Soul Claimed)'
      : isDragonChoice
        ? '🐉 Dragon Slain — Choose Its Fate'
        : evMeta
          ? `${evMeta.shortBadge} Conquered`
          : 'Town Conquered';
    const headline = isKingReward
      ? `${node.bossName} Has Fallen!`
      : isDragonChoice
        ? `${node.bossName} Lies Defeated`
        : `${node.name} Has Fallen`;
    const sub = isKingReward
      ? 'Claim your Sovereign Crown Boon before charting your path to the next Region on the Atlas of Realms.'
      : isDragonChoice
        ? 'Tame the fallen dragon into a colossal persistent Undead Dragon Lieutenant, or consume its essence for a Rare Elemental Hoard.'
        : evMeta
          ? `${evMeta.label} overcome! ${node.bossName} fell — claim your special event spoil below.`
          : `${node.bossName} was defeated. Claim your spoil of conquest before advancing across the region.`;

    const eventBannerHtml = evMeta
      ? `<div class="reward-event-banner" style="color:${evMeta.accentColor};border-color:${evMeta.accentColor}">${evMeta.shortBadge} · ${evMeta.label}</div>`
      : '';
    const townBannerArtHtml = `<div class="reward-town-banner">${buildUniqueTownSceneSvg(node, { variant: 'banner' })}</div>`;
    const hotkeyHint =
      options.length >= 3
        ? 'Click a card or press 1 / 2 / 3 to claim.'
        : options.length === 2
          ? 'Click a card or press 1 / 2 to claim.'
          : '';

    this.root.innerHTML = `
      <div class="overlay-backdrop title-fire">
        ${this.buildTitleEmbersHtml()}
        <div class="gothic-panel reward-modal gravestone-panel">
          <div class="gravestone-cracks" aria-hidden="true"></div>
          <div class="title-eyebrow" style="${isDragonChoice ? 'color:#ffd166' : evMeta ? `color:${evMeta.accentColor}` : ''}">${eyebrow}</div>
          ${eventBannerHtml}
          ${townBannerArtHtml}
          <h2 class="gravestone-title map-etched-title" style="margin-bottom:6px">${headline}</h2>
          <p style="margin:0;font-size:13px;color:#b8b0a2;font-family:'Trebuchet MS',sans-serif;position:relative;z-index:1;">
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
      card.className = `reward-card gravestone-card ${isDragonChoice ? (idx === 0 ? 'dragon-harvest-card' : 'dragon-rare-card') : ''
        }`;
      card.innerHTML = `
        <span class="reward-hotkey-pip" aria-hidden="true">${idx + 1}</span>
        <div class="reward-card-art">${buildRewardItemArtSvg(opt)}</div>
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
    const heroName = escapeHtml(resolvePlayerCharacterName(state.playerName));
    const spellSummary = SPELL_ORDER.map(
      (s) => `${SPELL_DEFS[s].icon} ${ROMAN_TIER[state.spellLevels[s] ?? 1]}`
    ).join(' · ');

    this.root.innerHTML = `
      <div class="overlay-backdrop title-fire">
        ${this.buildTitleEmbersHtml()}
        <div class="gothic-panel defeat-card gravestone-panel">
          <div class="gravestone-cracks" aria-hidden="true"></div>
          <div class="title-eyebrow" style="color:#ffd166">${heroName} · Absolute Dominion · Level ${state.maxRealmLevels} Cleared · Score ${formatNumber(runScore)}${bonusTalentPoints > 0 ? ` · +${bonusTalentPoints} ⭐ Talent Point!` : ''}</div>
          <h1 class="gravestone-title runestone-title" style="font-size:38px">The Omniking Has Fallen</h1>
          <p class="title-sub" style="margin-bottom:16px">
            Aurelius, The Omniking, lies shattered beneath ${heroName}'s legion. All ${state.maxRealmLevels} realms bow to eternal undeath!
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
            <div>Lieutenants: <strong>🐉${state.dragons.length} · 🗿${state.golems.length} · 🧙${state.apprentices.length}${(state.squirrelKings?.length ?? 0) > 0 ? ` · 👑🐿${state.squirrelKings!.length}` : ''}${(state.zombieKings?.length ?? 0) > 0 ? ` · 🧟👑${state.zombieKings!.length}` : ''}</strong></div>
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

  public showDefeat(
    reason: string,
    state: CampaignState,
    runScore = 0,
    deathReplay?: DeathReplayData
  ): void {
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

    const heroName = escapeHtml(resolvePlayerCharacterName(state.playerName));
    const narrative = deathReplay ? buildDeathNarrative(deathReplay) : null;
    const hasReplayFrames = Boolean(deathReplay && deathReplay.frames.length > 0);

    this.root.innerHTML = `
      <div class="overlay-backdrop defeat-live-backdrop">
        <div class="gothic-panel defeat-card defeat-card-wide defeat-card-live gravestone-panel">
          <div class="gravestone-cracks" aria-hidden="true"></div>
          <div class="title-eyebrow" style="color:#c93338">${heroName} · Conquest Ended · Run Score ${formatNumber(runScore)}</div>
          <h1 class="gravestone-title" style="font-size:34px">Banished to Dust</h1>
          <p class="title-sub" style="margin:6px auto 12px">${narrative ? narrative.headline : reason}</p>

          ${deathReplay && narrative
        ? `
              <div class="death-replay-grid">
                ${hasReplayFrames
          ? `
                    <div class="death-replay-stage">
                      <canvas id="death-replay-canvas" width="420" height="236" class="death-replay-canvas"></canvas>
                      <div class="death-replay-controls">
                        <button type="button" class="gothic-btn death-replay-btn" id="btn-replay-toggle">⏸ Pause</button>
                        <button type="button" class="gothic-btn death-replay-btn" id="btn-replay-restart">↺ Replay</button>
                        <button type="button" class="gothic-btn death-replay-btn" id="btn-replay-speed">0.85×</button>
                        <input type="range" id="death-replay-scrub" class="death-replay-scrub" min="0" max="100" value="0" aria-label="Death Replay Timeline" />
                      </div>
                    </div>
                  `
          : ''
        }
                <div class="death-narrative-panel">
                  <div class="death-narrative-head">
                    <span>☠ Cause of Death</span>
                    <span class="death-narrative-loc">${deathReplay.townName} · ${deathReplay.waveLabel}</span>
                  </div>
                  <p class="death-narrative-summary">${narrative.summary}</p>
                  <ul class="death-hit-log">
                    ${narrative.hitLines
          .map(
            (line) =>
              `<li class="${line.includes('FATAL') ? 'fatal' : ''}">${line}</li>`
          )
          .join('')}
                  </ul>
                </div>
              </div>
            `
        : ''
      }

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
            <div>Lieutenants: <strong>🐉${state.dragons.length} · 🗿${state.golems.length} · 🧙${state.apprentices.length}${(state.squirrelKings?.length ?? 0) > 0 ? ` · 👑🐿${state.squirrelKings!.length}` : ''}${(state.zombieKings?.length ?? 0) > 0 ? ` · 🧟👑${state.zombieKings!.length}` : ''}</strong></div>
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
          <div class="menu-version-badge" data-app-version="${APP_VERSION_LABEL}">${APP_VERSION_LABEL}</div>
        </div>
      </div>
    `;

    if (deathReplay && hasReplayFrames) {
      const replayCanvas = this.root.querySelector<HTMLCanvasElement>('#death-replay-canvas');
      const toggleBtn = this.root.querySelector<HTMLButtonElement>('#btn-replay-toggle');
      const restartBtn = this.root.querySelector<HTMLButtonElement>('#btn-replay-restart');
      const speedBtn = this.root.querySelector<HTMLButtonElement>('#btn-replay-speed');
      const scrub = this.root.querySelector<HTMLInputElement>('#death-replay-scrub');

      if (replayCanvas) {
        this.deathReplayPlayer = new DeathReplayPlayer(replayCanvas, deathReplay, (st) => {
          if (scrub && st.durationSec > 0) {
            scrub.value = String(Math.round((st.playheadSec / st.durationSec) * 100));
          }
          if (toggleBtn) {
            toggleBtn.textContent = st.playing ? '⏸ Pause' : '▶ Play';
          }
          if (speedBtn) {
            speedBtn.textContent = st.speed < 0.7 ? '0.5× Slow' : st.speed >= 0.95 ? '1.0×' : '0.85×';
          }
        });

        toggleBtn?.addEventListener('click', () => {
          this.deathReplayPlayer?.togglePlay();
        });
        restartBtn?.addEventListener('click', () => {
          this.deathReplayPlayer?.restart();
        });
        speedBtn?.addEventListener('click', () => {
          this.deathReplayPlayer?.toggleSlowMo();
        });
        scrub?.addEventListener('input', () => {
          this.deathReplayPlayer?.seekRatio(Number(scrub.value) / 100);
        });
      }
    }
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
