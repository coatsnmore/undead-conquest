import {
  computeVirtualStickVector,
  detectMobileDevice,
  isFullscreenActive,
  TOUCH_CONTROL_TUNING,
} from '../core/mobileControls';
import {
  buildEnemyPortraitSvg,
  type EnemyHoverPreviewData,
} from './enemyPreview';
import {
  MINIMAP_CONFIG,
  renderMinimapCanvas,
  shouldShowMinimap,
  type MinimapSnapshot,
} from './minimap';
import { RUNE_DEFS } from '../sim/runes';
import {
  getSpellDisplayDamage,
  getSpellTierSpec,
  ROMAN_TIER,
  SPELL_DEFS,
  SPELL_ORDER,
  type GameMode,
  type HordeStance,
  type RuneId,
  type SpellId,
} from '../types';

export interface CutsceneBannerState {
  mode: 'none' | 'boss_intro' | 'ascension' | 'special_event' | 'town_teleport' | 'decision_dialogue';
  speaker: string;
  role: string;
  quote: string;
  accentColor: string;
  isSpecialEvent?: boolean;
}

export interface HudSnapshot {
  visible: boolean;
  mode: GameMode;
  nodeTitle: string;
  nodeSubtitle: string;
  royalGold: number;
  royalGoldAlert: 'none' | 'mobilized' | 'bounty' | 'retinue';
  royalRetinueCountdown: number;
  royalRetinueActive: boolean;
  stolenGold: number;
  hp: number;
  maxHp: number;
  mana: number;
  maxMana: number;
  skeletonCount: number;
  skeletonCap: number;
  skeletonBreakdown: { basic: number; archer: number; healer: number; brute: number };
  corpseCount: number;
  enemyCount: number;
  stance: HordeStance;
  unlockedSpells: SpellId[];
  spellLevels: Record<SpellId, number>;
  homingLevel: number;
  spellPower: number;
  activeSpell: SpellId;
  spellCooldowns: Record<SpellId, number>;
  teleportCooldown: number;
  shieldCooldown: number;
  shieldActiveTimer: number;
  shieldHp: number;
  shieldMaxHp: number;
  explosionCooldown: number;
  bossName: string | null;
  bossHp: number;
  bossMaxHp: number;
  lieutenants: Array<{
    name: string;
    hp: number;
    maxHp: number;
    color: string;
    badge: string;
    betrayedSec?: number;
  }>;
  gamepadConnected: boolean;
  debugEnabled: boolean;
  muted: boolean;
  musicMuted: boolean;
  hpRegen: number;
  soulSiphonHeal: number;
  souls: number;
  maxSouls: number;
  soulUpkeepPerSec: number;
  soulsStarving: boolean;
  soulsHealingPlayer: boolean;
  droppedSoulCount: number;
  cutscene: CutsceneBannerState;
  minimap?: MinimapSnapshot;
  hoveredEnemy?: EnemyHoverPreviewData | null;
  runes?: RuneId[];
  interactPrompt?: string | null;
}

export interface HudCallbacks {
  onSelectSpell: (spell: SpellId) => void;
  onToggleDebug: () => void;
  onToggleMute: () => void;
  onToggleMusic: () => void;
  onToggleFullscreen: () => void;
  onPause: () => void;
  onScanGamepad: () => void;
  onSkipCutscene: () => void;
  onTouchMove: (sx: number, sy: number) => void;
  onTouchAim: (sx: number, sy: number, active: boolean, casting: boolean) => void;
  onTriggerTeleport: () => void;
  onTriggerBoneShield: () => void;
  onTriggerCorpseExplosion: () => void;
  onTriggerRecallHorde: () => void;
  onTriggerToggleStance: () => void;
}

export class HudView {
  private readonly root: HTMLElement;
  private readonly toastEl: HTMLElement;
  private toastTimeout: number | null = null;

  // Cached DOM references for smooth 60fps updates without rebuilding DOM
  private nodeTitleEl!: HTMLElement;
  private nodeSubEl!: HTMLElement;
  private purseWrapEl!: HTMLElement;
  private purseValEl!: HTMLElement;
  private purseFillEl!: HTMLElement;
  private purseStatusEl!: HTMLElement;
  private bossWrapEl!: HTMLElement;
  private bossNameEl!: HTMLElement;
  private bossFillEl!: HTMLElement;
  private hpOrbEl!: HTMLElement;
  private hpFillEl!: HTMLElement;
  private hpShieldOverlayEl!: HTMLElement;
  private hpShieldBadgeEl!: HTMLElement;
  private hpValEl!: HTMLElement;
  private manaFillEl!: HTMLElement;
  private manaValEl!: HTMLElement;
  private soulWrapEl!: HTMLElement;
  private soulValEl!: HTMLElement;
  private soulFillEl!: HTMLElement;
  private soulStatusEl!: HTMLElement;
  private skelValEl!: HTMLElement;
  private corpseValEl!: HTMLElement;
  private enemyValEl!: HTMLElement;
  private goldValEl!: HTMLElement;
  private sustainValEl!: HTMLElement;
  private stanceEl!: HTMLElement;
  private gamepadPillEl!: HTMLElement;
  private touchPillEl!: HTMLElement;
  private fullscreenPillEl!: HTMLElement;
  private debugPillEl!: HTMLElement;
  private musicPillEl!: HTMLElement;
  private mutePillEl!: HTMLElement;
  private golemRosterEl!: HTMLElement;
  private runeStripEl!: HTMLElement;
  private interactPromptEl!: HTMLElement;
  private lastRunesKey = '';
  private controlsHintEl!: HTMLElement;
  private spellDetailEl!: HTMLElement;
  private cutsceneEl!: HTMLElement;
  private cutsceneSpeakerEl!: HTMLElement;
  private cutsceneRoleEl!: HTMLElement;
  private cutsceneQuoteEl!: HTMLElement;
  private minimapWrapEl: HTMLElement | null = null;
  private minimapCtx: CanvasRenderingContext2D | null = null;
  private enemyPreviewEl!: HTMLElement;
  private enemyPreviewPortraitEl!: HTMLElement;
  private enemyPreviewNameEl!: HTMLElement;
  private enemyPreviewRoleEl!: HTMLElement;
  private enemyPreviewHpFillEl!: HTMLElement;
  private enemyPreviewHpValEl!: HTMLElement;
  private enemyPreviewManaFillEl!: HTMLElement;
  private enemyPreviewManaValEl!: HTMLElement;
  private enemyPreviewArmorEl!: HTMLElement;
  private enemyPreviewResEl!: HTMLElement;
  private enemyPreviewTraitsEl!: HTMLElement;
  private lastEnemyPortraitKey = '';
  private lastEnemyTraitsKey = '';

  // Mobile twin-stick touch controls DOM & pointer tracking
  private touchControlsEl!: HTMLElement;
  private touchMoveZoneEl!: HTMLElement;
  private touchMoveRingEl!: HTMLElement;
  private touchMoveKnobEl!: HTMLElement;
  private touchAimZoneEl!: HTMLElement;
  private touchAimRingEl!: HTMLElement;
  private touchAimKnobEl!: HTMLElement;
  private touchAimIconEl!: HTMLElement;
  private touchTpBtnEl!: HTMLButtonElement;
  private touchTpCdEl!: HTMLElement;
  private touchShieldBtnEl!: HTMLButtonElement;
  private touchShieldCdEl!: HTMLElement;
  private touchExplodeBtnEl!: HTMLButtonElement;
  private touchExplodeCdEl!: HTMLElement;
  private touchStanceBtnEl!: HTMLButtonElement;

  private readonly isMobileDevice = detectMobileDevice();
  private touchModeEnabled = this.isMobileDevice;
  private movePointerId: number | null = null;
  private moveOriginX = 0;
  private moveOriginY = 0;
  private aimPointerId: number | null = null;
  private aimOriginX = 0;
  private aimOriginY = 0;

  private spellSlots = new Map<
    SpellId,
    { el: HTMLElement; cdEl: HTMLElement; powerEl: HTMLElement; tierEl: HTMLElement; costEl: HTMLElement }
  >();
  private teleportCdEl!: HTMLElement;
  private teleportKeyEl!: HTMLElement;
  private shieldCdEl!: HTMLElement;
  private shieldSlotEl!: HTMLElement;
  private shieldKeyEl!: HTMLElement;
  private explosionCdEl!: HTMLElement;
  private explosionKeyEl!: HTMLElement;

  constructor(root: HTMLElement, private readonly callbacks: HudCallbacks) {
    this.root = root;
    this.root.innerHTML = `
      <div class="hud-top">
        <div class="gothic-panel hud-node-info">
          <div class="hud-node-title" id="hud-node-title">Ashhollow Parish</div>
          <div class="hud-node-sub" id="hud-node-sub">Wave 1 / 3 • Raise your horde</div>
        </div>

        <div class="gothic-panel hud-royal-purse" id="hud-purse-wrap">
          <div class="purse-header">
            <span>Royal Gold Pool</span>
            <span id="hud-purse-val">8%</span>
          </div>
          <div class="purse-bar-bg">
            <div class="purse-bar-fill" id="hud-purse-fill" style="width: 8%"></div>
          </div>
          <div class="purse-status" id="hud-purse-status">Crown Calm · 50% Mobilizes · 75% Bounty Hunters</div>
        </div>

        <div class="hud-top-right">
          <div class="hud-badges">
            <button class="hud-pill" id="hud-gamepad-pill" tabindex="-1" title="Click to scan for Gamepad">KB + Mouse</button>
            <button class="hud-pill" id="hud-touch-pill" tabindex="-1" title="Toggle On-Screen Touch Twin-Stick Controls">Touch: ${this.touchModeEnabled ? 'On' : 'Off'}</button>
            <button class="hud-pill" id="hud-fullscreen-pill" tabindex="-1" title="Toggle Fullscreen Display">⛶ Fullscreen</button>
            <button class="hud-pill" id="hud-debug-pill" tabindex="-1" title="Toggle Spatial Hash & AI Target Overlay (H)">AI Grid [H]</button>
            <button class="hud-pill" id="hud-music-pill" tabindex="-1" title="Toggle Background Music">Music: On</button>
            <button class="hud-pill" id="hud-mute-pill" tabindex="-1" title="Toggle All Audio">Audio: On</button>
            <button class="hud-pill" id="hud-pause-pill" tabindex="-1" title="Pause Menu (Esc)">Pause [Esc]</button>
          </div>
          ${shouldShowMinimap(this.isMobileDevice)
      ? `<div class="hud-minimap" id="hud-minimap" aria-label="Compass Minimap" title="Compass Minimap · Grey: Friendly Horde · Red: Enemies · Big Red: Bosses · Black: Corpses · Purple: Enemy Necromancy Horde">
                <canvas class="hud-minimap-canvas" id="hud-minimap-canvas" width="${MINIMAP_CONFIG.sizePx}" height="${MINIMAP_CONFIG.sizePx}"></canvas>
              </div>`
      : ''
    }
        </div>
      </div>

      <div class="gothic-panel hud-enemy-preview" id="hud-enemy-preview" aria-live="polite">
        <div class="enemy-preview-head">
          <div class="enemy-preview-portrait" id="hud-ep-portrait"></div>
          <div class="enemy-preview-ident">
            <div class="enemy-preview-role" id="hud-ep-role">Hostile</div>
            <div class="enemy-preview-name" id="hud-ep-name">Enemy</div>
          </div>
        </div>
        <div class="enemy-preview-bars">
          <div class="enemy-preview-bar-row">
            <span class="enemy-preview-bar-lbl">HP</span>
            <div class="enemy-preview-track"><div class="enemy-preview-fill hp" id="hud-ep-hp-fill" style="width:100%"></div></div>
            <span class="enemy-preview-bar-val" id="hud-ep-hp-val">100 / 100</span>
          </div>
          <div class="enemy-preview-bar-row">
            <span class="enemy-preview-bar-lbl">MP</span>
            <div class="enemy-preview-track"><div class="enemy-preview-fill mp" id="hud-ep-mp-fill" style="width:0%"></div></div>
            <span class="enemy-preview-bar-val" id="hud-ep-mp-val">—</span>
          </div>
        </div>
        <div class="enemy-preview-defenses">
          <span class="enemy-preview-def-item">🛡 Armor: <strong id="hud-ep-armor">0</strong></span>
          <span class="enemy-preview-def-item">✦ Res: <strong id="hud-ep-res">None</strong></span>
        </div>
        <div class="enemy-preview-traits" id="hud-ep-traits"></div>
      </div>

      <div class="gothic-panel boss-bar-wrap" id="hud-boss-wrap">
        <div class="boss-name" id="hud-boss-name">Champion</div>
        <div class="boss-hp-track">
          <div class="boss-hp-fill" id="hud-boss-fill" style="width: 100%"></div>
        </div>
      </div>

      <div class="gothic-panel banner-toast" id="hud-banner-toast"></div>
      <div class="gothic-panel hud-interact-prompt" id="hud-interact-prompt" style="display:none"></div>

      <div class="gothic-panel cutscene-bar" id="hud-cutscene-bar">
        <div class="cutscene-head">
          <div class="cutscene-speaker" id="hud-cutscene-speaker">Boss</div>
          <div class="cutscene-role" id="hud-cutscene-role">Champion</div>
        </div>
        <div class="cutscene-quote" id="hud-cutscene-quote">"..."</div>
        <div class="cutscene-skip">Press Space / Click / A to continue</div>
      </div>

      <div class="gothic-panel controls-hint" id="hud-controls-hint">
        <b>WASD</b> Move • <b>1-4 / LMB</b> Cast Spells • <b>RMB</b> Teleport<br/>
        <b>MMB / Shift</b> Bone Shield • <b>Space</b> Explode<br/>
        <b>Q-E / Wheel</b> Cycle • <b>Ctrl+Wheel</b> Zoom • <b>R</b> Recall • <b>P</b> Skills • <b>M</b> Map • <b>C</b> Character • <b>Esc</b> Pause
      </div>

      <div class="hud-bottom">
        <div class="orb-wrap">
          <div class="orb-shield-badge" id="hud-hp-shield-badge">🦴 85 · 4.0s</div>
          <div class="orb-container" id="hud-hp-orb">
            <div class="orb-liquid hp" id="hud-hp-fill" style="height: 100%"></div>
            <div class="orb-shield-overlay" id="hud-hp-shield-overlay" style="height: 0%"></div>
            <div class="orb-gloss"></div>
            <div class="orb-label">
              <span class="orb-val" id="hud-hp-val">160</span>
              <span class="orb-tag">Life</span>
            </div>
          </div>
        </div>

        <div class="hud-center-deck">
          <div class="gothic-panel soul-meter-wrap" id="hud-soul-wrap" title="Soul Meter — Collected & stored Souls heal YOU first when injured, then summon & sustain your horde (overflow regenerates Bone Shield)!">
            <div class="soul-meter-head">
              <span class="soul-meter-title">👻 Soul Meter</span>
              <span class="soul-meter-val" id="hud-soul-val">12 / 30</span>
              <span class="soul-meter-status" id="hud-soul-status">Upkeep: Free</span>
            </div>
            <div class="soul-meter-track">
              <div class="soul-meter-fill" id="hud-soul-fill" style="width: 45%"></div>
            </div>
          </div>

          <div class="gothic-panel horde-strip">
            <div class="horde-stat">
              <span class="stat-dot" style="background: #dfd6c3"></span>
              Skeletons: <strong id="hud-skel-val">0 / 14</strong>
            </div>
            <div class="horde-stat">
              <span class="stat-dot" style="background: #62e688"></span>
              Corpses: <strong id="hud-corpse-val">0</strong>
            </div>
            <div class="horde-stat">
              <span class="stat-dot" style="background: #c93338"></span>
              Foes: <strong id="hud-enemy-val">0</strong>
            </div>
            <div class="horde-stat" title="Stolen Gold — spend at the Dark Market Shop between battles">
              <span class="stat-dot" style="background: #f2c14e"></span>
              Gold: <strong id="hud-gold-val" style="color:#ffd166">0g</strong>
            </div>
            <div class="horde-stat" title="Pick up dropped Souls to trigger Soul Siphon healing & Mana; Undying Regeneration heals HP per second">
              <span class="stat-dot" style="background: #78e08f"></span>
              <strong id="hud-sustain-val">Siphon +2/soul</strong>
            </div>
            <div class="stance-badge aggressive" id="hud-stance">Swarm</div>
          </div>

          <div class="gothic-panel spell-active-detail" id="hud-spell-detail">
            <strong>Magic Missile I</strong> · Base Power: 22
          </div>

          <div class="gothic-panel spell-bar" id="hud-spell-bar"></div>
        </div>

        <div class="orb-container">
          <div class="orb-liquid mana" id="hud-mana-fill" style="height: 100%"></div>
          <div class="orb-gloss"></div>
          <div class="orb-label">
            <span class="orb-val" id="hud-mana-val">100</span>
            <span class="orb-tag">Mana</span>
          </div>
        </div>
      </div>

      <div class="gothic-panel golem-roster" id="hud-golem-roster" style="display: none"></div>
      <div class="gothic-panel hud-rune-strip" id="hud-rune-strip" style="display: none" aria-label="Etched Body Runes"></div>

      <div class="touch-controls-layer" id="hud-touch-controls">
        <div class="touch-stick-zone left" id="touch-move-zone">
          <div class="touch-stick-ring" id="touch-move-ring">
            <div class="touch-stick-knob" id="touch-move-knob">MOVE</div>
          </div>
        </div>

        <div class="touch-right-cluster">
          <div class="touch-action-pad" id="touch-action-pad">
            <button type="button" class="touch-action-btn" id="touch-btn-recall" tabindex="-1" aria-label="Recall Horde">
              <span class="touch-action-icon">📯</span>
              <span class="touch-action-label">Recall</span>
            </button>
            <button type="button" class="touch-action-btn" id="touch-btn-stance" tabindex="-1" aria-label="Toggle Stance">
              <span class="touch-action-icon">⚔</span>
              <span class="touch-action-label">Swarm</span>
            </button>
            <button type="button" class="touch-action-btn" id="touch-btn-explode" tabindex="-1" aria-label="Corpse Explosion">
              <span class="touch-action-icon">💥</span>
              <span class="touch-action-label">Explode</span>
              <span class="touch-action-cd" id="touch-cd-explode" style="display:none"></span>
            </button>
            <button type="button" class="touch-action-btn" id="touch-btn-shield" tabindex="-1" aria-label="Bone Shield">
              <span class="touch-action-icon">🦴</span>
              <span class="touch-action-label">Shield</span>
              <span class="touch-action-cd" id="touch-cd-shield" style="display:none"></span>
            </button>
            <button type="button" class="touch-action-btn accent" id="touch-btn-tp" tabindex="-1" aria-label="Shadow Blink">
              <span class="touch-action-icon">🌀</span>
              <span class="touch-action-label">Blink</span>
              <span class="touch-action-cd" id="touch-cd-tp" style="display:none"></span>
            </button>
          </div>

          <div class="touch-stick-zone right" id="touch-aim-zone">
            <div class="touch-stick-ring aim" id="touch-aim-ring">
              <div class="touch-stick-knob aim" id="touch-aim-knob">
                <span id="touch-aim-icon">✨</span>
                <span class="touch-aim-sub">CAST</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.nodeTitleEl = root.querySelector('#hud-node-title')!;
    this.nodeSubEl = root.querySelector('#hud-node-sub')!;
    this.purseWrapEl = root.querySelector('#hud-purse-wrap')!;
    this.purseValEl = root.querySelector('#hud-purse-val')!;
    this.purseFillEl = root.querySelector('#hud-purse-fill')!;
    this.purseStatusEl = root.querySelector('#hud-purse-status')!;
    this.bossWrapEl = root.querySelector('#hud-boss-wrap')!;
    this.bossNameEl = root.querySelector('#hud-boss-name')!;
    this.bossFillEl = root.querySelector('#hud-boss-fill')!;
    this.hpOrbEl = root.querySelector('#hud-hp-orb')!;
    this.hpFillEl = root.querySelector('#hud-hp-fill')!;
    this.hpShieldOverlayEl = root.querySelector('#hud-hp-shield-overlay')!;
    this.hpShieldBadgeEl = root.querySelector('#hud-hp-shield-badge')!;
    this.hpValEl = root.querySelector('#hud-hp-val')!;
    this.manaFillEl = root.querySelector('#hud-mana-fill')!;
    this.manaValEl = root.querySelector('#hud-mana-val')!;
    this.soulWrapEl = root.querySelector('#hud-soul-wrap')!;
    this.soulValEl = root.querySelector('#hud-soul-val')!;
    this.soulFillEl = root.querySelector('#hud-soul-fill')!;
    this.soulStatusEl = root.querySelector('#hud-soul-status')!;
    this.skelValEl = root.querySelector('#hud-skel-val')!;
    this.corpseValEl = root.querySelector('#hud-corpse-val')!;
    this.enemyValEl = root.querySelector('#hud-enemy-val')!;
    this.goldValEl = root.querySelector('#hud-gold-val')!;
    this.sustainValEl = root.querySelector('#hud-sustain-val')!;
    this.stanceEl = root.querySelector('#hud-stance')!;
    this.gamepadPillEl = root.querySelector('#hud-gamepad-pill')!;
    this.touchPillEl = root.querySelector('#hud-touch-pill')!;
    this.fullscreenPillEl = root.querySelector('#hud-fullscreen-pill')!;
    this.debugPillEl = root.querySelector('#hud-debug-pill')!;
    this.musicPillEl = root.querySelector('#hud-music-pill')!;
    this.mutePillEl = root.querySelector('#hud-mute-pill')!;
    this.golemRosterEl = root.querySelector('#hud-golem-roster')!;
    this.runeStripEl = root.querySelector('#hud-rune-strip')!;
    this.interactPromptEl = root.querySelector('#hud-interact-prompt')!;
    this.controlsHintEl = root.querySelector('#hud-controls-hint')!;
    this.spellDetailEl = root.querySelector('#hud-spell-detail')!;
    this.cutsceneEl = root.querySelector('#hud-cutscene-bar')!;
    this.cutsceneSpeakerEl = root.querySelector('#hud-cutscene-speaker')!;
    this.cutsceneRoleEl = root.querySelector('#hud-cutscene-role')!;
    this.cutsceneQuoteEl = root.querySelector('#hud-cutscene-quote')!;
    this.toastEl = root.querySelector('#hud-banner-toast')!;

    this.enemyPreviewEl = root.querySelector('#hud-enemy-preview')!;
    this.enemyPreviewPortraitEl = root.querySelector('#hud-ep-portrait')!;
    this.enemyPreviewNameEl = root.querySelector('#hud-ep-name')!;
    this.enemyPreviewRoleEl = root.querySelector('#hud-ep-role')!;
    this.enemyPreviewHpFillEl = root.querySelector('#hud-ep-hp-fill')!;
    this.enemyPreviewHpValEl = root.querySelector('#hud-ep-hp-val')!;
    this.enemyPreviewManaFillEl = root.querySelector('#hud-ep-mp-fill')!;
    this.enemyPreviewManaValEl = root.querySelector('#hud-ep-mp-val')!;
    this.enemyPreviewArmorEl = root.querySelector('#hud-ep-armor')!;
    this.enemyPreviewResEl = root.querySelector('#hud-ep-res')!;
    this.enemyPreviewTraitsEl = root.querySelector('#hud-ep-traits')!;

    this.minimapWrapEl = root.querySelector('#hud-minimap');
    const minimapCanvas = root.querySelector('#hud-minimap-canvas') as HTMLCanvasElement | null;
    if (minimapCanvas && shouldShowMinimap(this.isMobileDevice)) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const sz = MINIMAP_CONFIG.sizePx;
      minimapCanvas.width = Math.round(sz * dpr);
      minimapCanvas.height = Math.round(sz * dpr);
      const ctx = minimapCanvas.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
        this.minimapCtx = ctx;
      }
    }

    this.touchControlsEl = root.querySelector('#hud-touch-controls')!;
    this.touchMoveZoneEl = root.querySelector('#touch-move-zone')!;
    this.touchMoveRingEl = root.querySelector('#touch-move-ring')!;
    this.touchMoveKnobEl = root.querySelector('#touch-move-knob')!;
    this.touchAimZoneEl = root.querySelector('#touch-aim-zone')!;
    this.touchAimRingEl = root.querySelector('#touch-aim-ring')!;
    this.touchAimKnobEl = root.querySelector('#touch-aim-knob')!;
    this.touchAimIconEl = root.querySelector('#touch-aim-icon')!;
    this.touchTpBtnEl = root.querySelector('#touch-btn-tp')!;
    this.touchTpCdEl = root.querySelector('#touch-cd-tp')!;
    this.touchShieldBtnEl = root.querySelector('#touch-btn-shield')!;
    this.touchShieldCdEl = root.querySelector('#touch-cd-shield')!;
    this.touchExplodeBtnEl = root.querySelector('#touch-btn-explode')!;
    this.touchExplodeCdEl = root.querySelector('#touch-cd-explode')!;
    this.touchStanceBtnEl = root.querySelector('#touch-btn-stance')!;

    this.cutsceneEl.addEventListener('click', () => this.callbacks.onSkipCutscene());
    this.stanceEl.addEventListener('click', () => this.callbacks.onTriggerToggleStance());

    this.gamepadPillEl.addEventListener('click', (e) => {
      (e.currentTarget as HTMLElement).blur();
      this.callbacks.onScanGamepad();
    });
    this.touchPillEl.style.display = this.isMobileDevice ? '' : 'none';
    this.touchPillEl.addEventListener('click', (e) => {
      (e.currentTarget as HTMLElement).blur();
      if (!this.isMobileDevice) return;
      this.setTouchMode(!this.touchModeEnabled);
    });
    this.fullscreenPillEl.addEventListener('click', (e) => {
      (e.currentTarget as HTMLElement).blur();
      this.callbacks.onToggleFullscreen();
    });
    this.debugPillEl.addEventListener('click', (e) => {
      (e.currentTarget as HTMLElement).blur();
      this.callbacks.onToggleDebug();
    });
    this.musicPillEl.addEventListener('click', (e) => {
      (e.currentTarget as HTMLElement).blur();
      this.callbacks.onToggleMusic();
    });
    this.mutePillEl.addEventListener('click', (e) => {
      (e.currentTarget as HTMLElement).blur();
      this.callbacks.onToggleMute();
    });
    root.querySelector('#hud-pause-pill')!.addEventListener('click', (e) => {
      (e.currentTarget as HTMLElement).blur();
      this.callbacks.onPause();
    });

    this.bindTouchControls();
    this.setTouchMode(this.touchModeEnabled);
    this.syncFullscreenLabel(isFullscreenActive());

    const bar = root.querySelector('#hud-spell-bar')!;
    SPELL_ORDER.forEach((spellId, idx) => {
      const def = SPELL_DEFS[spellId];
      const baseSpec = def.tiers[0];
      const slot = document.createElement('div');
      slot.className = 'spell-slot tier-1';
      slot.title = `${def.name} — ${def.description}`;
      slot.innerHTML = `
        <span class="spell-key">${idx + 1}</span>
        <span class="spell-cost">${baseSpec.manaCost}</span>
        <span class="spell-icon">${def.icon}</span>
        <span class="spell-name">${def.shortName}</span>
        <span class="spell-power">${baseSpec.baseDamage}</span>
        <span class="spell-tier-pip">I</span>
        <div class="spell-cd-overlay" style="display: none"></div>
      `;
      slot.addEventListener('click', () => this.callbacks.onSelectSpell(spellId));
      bar.appendChild(slot);
      this.spellSlots.set(spellId, {
        el: slot,
        cdEl: slot.querySelector('.spell-cd-overlay')!,
        powerEl: slot.querySelector('.spell-power')!,
        tierEl: slot.querySelector('.spell-tier-pip')!,
        costEl: slot.querySelector('.spell-cost')!,
      });
    });

    // Utility slots: Teleport, Bone Shield & Corpse Explosion
    const tpSlot = document.createElement('div');
    tpSlot.className = 'spell-slot utility';
    tpSlot.title = 'Shadow Teleport (RMB / RB) — Blink toward your reticle';
    tpSlot.innerHTML = `
      <span class="spell-key" id="hud-tp-key">RMB</span>
      <span class="spell-cost">14</span>
      <span class="spell-icon">🌀</span>
      <span class="spell-name">Blink</span>
      <div class="spell-cd-overlay" style="display: none"></div>
    `;
    tpSlot.addEventListener('click', () => this.callbacks.onTriggerTeleport());
    bar.appendChild(tpSlot);
    this.teleportKeyEl = tpSlot.querySelector('#hud-tp-key')!;
    this.teleportCdEl = tpSlot.querySelector('.spell-cd-overlay')!;

    const shieldSlot = document.createElement('div');
    shieldSlot.className = 'spell-slot utility';
    shieldSlot.title = 'Bone Shield (MMB / Shift / LT) — Absorbs incoming hits until broken';
    shieldSlot.innerHTML = `
      <span class="spell-key" id="hud-shield-key">MMB</span>
      <span class="spell-cost">20</span>
      <span class="spell-icon">🦴</span>
      <span class="spell-name">Shield</span>
      <div class="spell-cd-overlay" style="display: none"></div>
    `;
    shieldSlot.addEventListener('click', () => this.callbacks.onTriggerBoneShield());
    bar.appendChild(shieldSlot);
    this.shieldSlotEl = shieldSlot;
    this.shieldKeyEl = shieldSlot.querySelector('#hud-shield-key')!;
    this.shieldCdEl = shieldSlot.querySelector('.spell-cd-overlay')!;

    const explodeSlot = document.createElement('div');
    explodeSlot.className = 'spell-slot utility';
    explodeSlot.title = 'Corpse Explosion (A / Space) — Detonate corpses near reticle for burst AoE';
    explodeSlot.innerHTML = `
      <span class="spell-key" id="hud-explode-key">SPC</span>
      <span class="spell-cost">12</span>
      <span class="spell-icon">💥</span>
      <span class="spell-name">Explode</span>
      <div class="spell-cd-overlay" style="display: none"></div>
    `;
    explodeSlot.addEventListener('click', () => this.callbacks.onTriggerCorpseExplosion());
    bar.appendChild(explodeSlot);
    this.explosionKeyEl = explodeSlot.querySelector('#hud-explode-key')!;
    this.explosionCdEl = explodeSlot.querySelector('.spell-cd-overlay')!;
  }

  private bindTouchControls(): void {
    if (!this.isMobileDevice) return;

    const stopMoveStick = (): void => {
      this.movePointerId = null;
      this.touchMoveRingEl.classList.remove('active');
      this.touchMoveRingEl.style.transform = '';
      this.touchMoveKnobEl.style.transform = 'translate(0px, 0px)';
      this.callbacks.onTouchMove(0, 0);
    };

    const stopAimStick = (): void => {
      this.aimPointerId = null;
      this.touchAimRingEl.classList.remove('active', 'casting');
      this.touchAimKnobEl.style.transform = 'translate(0px, 0px)';
      this.callbacks.onTouchAim(0, 0, false, false);
    };

    // Left thumb: floating virtual movement stick
    this.touchMoveZoneEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (this.movePointerId !== null) return;
      this.movePointerId = e.pointerId;
      try {
        this.touchMoveZoneEl.setPointerCapture(e.pointerId);
      } catch {
        // Ignore synthetic/unsupported pointer capture
      }
      const zoneRect = this.touchMoveZoneEl.getBoundingClientRect();
      const pad = 48;
      this.moveOriginX = Math.max(zoneRect.left + pad, Math.min(zoneRect.right - pad, e.clientX));
      this.moveOriginY = Math.max(zoneRect.top + pad, Math.min(zoneRect.bottom - pad, e.clientY));
      const offsetX = this.moveOriginX - (zoneRect.left + zoneRect.width * 0.5);
      const offsetY = this.moveOriginY - (zoneRect.top + zoneRect.height * 0.5);
      this.touchMoveRingEl.classList.add('active');
      this.touchMoveRingEl.style.transform = `translate(${offsetX.toFixed(0)}px, ${offsetY.toFixed(0)}px)`;
      this.touchMoveKnobEl.style.transform = 'translate(0px, 0px)';
    });

    this.touchMoveZoneEl.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.movePointerId) return;
      e.preventDefault();
      const v = computeVirtualStickVector(
        this.moveOriginX,
        this.moveOriginY,
        e.clientX,
        e.clientY,
        TOUCH_CONTROL_TUNING.moveStickRadiusPx,
        TOUCH_CONTROL_TUNING.deadzoneRatio
      );
      this.touchMoveKnobEl.style.transform = `translate(${v.knobX.toFixed(1)}px, ${v.knobY.toFixed(1)}px)`;
      this.callbacks.onTouchMove(v.dx, v.dy);
    });

    const onMoveEnd = (e: PointerEvent): void => {
      if (e.pointerId !== this.movePointerId) return;
      stopMoveStick();
    };
    this.touchMoveZoneEl.addEventListener('pointerup', onMoveEnd);
    this.touchMoveZoneEl.addEventListener('pointercancel', onMoveEnd);
    this.touchMoveZoneEl.addEventListener('lostpointercapture', stopMoveStick);

    // Right thumb: virtual aim & auto-cast stick
    this.touchAimZoneEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (this.aimPointerId !== null) return;
      this.aimPointerId = e.pointerId;
      try {
        this.touchAimZoneEl.setPointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
      const ringRect = this.touchAimRingEl.getBoundingClientRect();
      this.aimOriginX = ringRect.left + ringRect.width * 0.5;
      this.aimOriginY = ringRect.top + ringRect.height * 0.5;
      this.touchAimRingEl.classList.add('active');
      const v = computeVirtualStickVector(
        this.aimOriginX,
        this.aimOriginY,
        e.clientX,
        e.clientY,
        TOUCH_CONTROL_TUNING.aimStickRadiusPx,
        TOUCH_CONTROL_TUNING.deadzoneRatio
      );
      this.touchAimKnobEl.style.transform = `translate(${v.knobX.toFixed(1)}px, ${v.knobY.toFixed(1)}px)`;
      const casting = v.mag >= TOUCH_CONTROL_TUNING.aimCastThreshold;
      this.touchAimRingEl.classList.toggle('casting', casting);
      this.callbacks.onTouchAim(v.dx, v.dy, true, true);
    });

    this.touchAimZoneEl.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.aimPointerId) return;
      e.preventDefault();
      const v = computeVirtualStickVector(
        this.aimOriginX,
        this.aimOriginY,
        e.clientX,
        e.clientY,
        TOUCH_CONTROL_TUNING.aimStickRadiusPx,
        TOUCH_CONTROL_TUNING.deadzoneRatio
      );
      this.touchAimKnobEl.style.transform = `translate(${v.knobX.toFixed(1)}px, ${v.knobY.toFixed(1)}px)`;
      const casting = v.mag >= TOUCH_CONTROL_TUNING.aimCastThreshold;
      this.touchAimRingEl.classList.toggle('casting', casting);
      this.callbacks.onTouchAim(v.dx, v.dy, true, casting || v.active);
    });

    const onAimEnd = (e: PointerEvent): void => {
      if (e.pointerId !== this.aimPointerId) return;
      stopAimStick();
    };
    this.touchAimZoneEl.addEventListener('pointerup', onAimEnd);
    this.touchAimZoneEl.addEventListener('pointercancel', onAimEnd);
    this.touchAimZoneEl.addEventListener('lostpointercapture', stopAimStick);

    // Tactile ability pad buttons (fire immediately on pointerdown for zero mobile latency!)
    const bindActionBtn = (el: HTMLElement, fn: () => void): void => {
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        el.classList.add('pressed');
        fn();
      });
      const release = (): void => el.classList.remove('pressed');
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
      el.addEventListener('pointerleave', release);
    };

    bindActionBtn(this.touchTpBtnEl, () => this.callbacks.onTriggerTeleport());
    bindActionBtn(this.touchShieldBtnEl, () => this.callbacks.onTriggerBoneShield());
    bindActionBtn(this.touchExplodeBtnEl, () => this.callbacks.onTriggerCorpseExplosion());
    bindActionBtn(this.root.querySelector('#touch-btn-recall')!, () =>
      this.callbacks.onTriggerRecallHorde()
    );
    bindActionBtn(this.touchStanceBtnEl, () => this.callbacks.onTriggerToggleStance());
  }

  public setTouchMode(enabled: boolean): void {
    const active = this.isMobileDevice && enabled;
    this.touchModeEnabled = active;
    document.body.classList.toggle('touch-ui-active', active);
    this.touchControlsEl.classList.toggle('visible', active);
    this.touchPillEl.classList.toggle('active', active);
    this.touchPillEl.textContent = active ? 'Touch: On' : 'Touch: Off';
    if (!active) {
      this.resetTouchControls();
    }
  }

  public resetTouchControls(): void {
    this.movePointerId = null;
    this.aimPointerId = null;
    this.touchMoveRingEl.classList.remove('active');
    this.touchMoveRingEl.style.transform = '';
    this.touchMoveKnobEl.style.transform = 'translate(0px, 0px)';
    this.touchAimRingEl.classList.remove('active', 'casting');
    this.touchAimKnobEl.style.transform = 'translate(0px, 0px)';
    this.callbacks.onTouchMove(0, 0);
    this.callbacks.onTouchAim(0, 0, false, false);
  }

  public syncFullscreenLabel(active: boolean): void {
    this.fullscreenPillEl.textContent = active ? '⮌ Exit FS' : '⛶ Fullscreen';
    this.fullscreenPillEl.classList.toggle('active', active);
  }

  public showBanner(text: string, durationMs = 2600): void {
    this.toastEl.textContent = text;
    this.toastEl.classList.add('show');
    if (this.toastTimeout) window.clearTimeout(this.toastTimeout);
    this.toastTimeout = window.setTimeout(() => {
      this.toastEl.classList.remove('show');
    }, durationMs);
  }

  public update(s: HudSnapshot): void {
    this.root.style.display = s.visible ? 'block' : 'none';
    if (!s.visible) return;

    this.nodeTitleEl.textContent = s.nodeTitle;
    this.nodeSubEl.textContent = s.nodeSubtitle;

    if (s.mode === 'campaign') {
      this.purseWrapEl.style.display = 'block';
      const pct = Math.min(100, Math.max(0, s.royalGold));
      this.purseValEl.textContent = `${Math.floor(pct)}%`;
      this.purseFillEl.style.width = `${pct.toFixed(1)}%`;
      this.purseFillEl.classList.toggle('danger', pct >= 75 || s.royalRetinueCountdown > 0 || s.royalRetinueActive);
      this.purseFillEl.classList.toggle('warn', pct >= 50 && pct < 75 && s.royalRetinueCountdown <= 0 && !s.royalRetinueActive);
      if (s.royalRetinueCountdown > 0) {
        this.purseStatusEl.textContent = `👑 ROYAL RETINUE INCOMING IN ${Math.ceil(s.royalRetinueCountdown)}s! (+500G Bounty)`;
        this.purseStatusEl.className = 'purse-status danger';
      } else if (s.royalRetinueActive) {
        this.purseStatusEl.textContent = '⚔ ROYAL RETINUE ENGAGED — SLAY ALL 3 FOR +500G!';
        this.purseStatusEl.className = 'purse-status danger';
      } else if (s.royalGoldAlert === 'retinue' || s.royalGoldAlert === 'bounty') {
        this.purseStatusEl.textContent = '☠ ROYAL BOUNTY: +30% Enemy Power · 100% Summons Retinue!';
        this.purseStatusEl.className = 'purse-status danger';
      } else if (s.royalGoldAlert === 'mobilized') {
        this.purseStatusEl.textContent = '⚠ Crown Mobilized: +15% Enemy Power & Extra Crossbowmen';
        this.purseStatusEl.className = 'purse-status warn';
      } else {
        this.purseStatusEl.textContent = 'Crown Calm · 50% Mobilizes · 75% Hunters · 100% Retinue';
        this.purseStatusEl.className = 'purse-status';
      }
    } else {
      this.purseWrapEl.style.display = 'none';
    }

    if (s.bossName) {
      this.bossWrapEl.classList.add('visible');
      this.bossNameEl.textContent = s.bossName;
      const pct = Math.max(0, (s.bossHp / Math.max(1, s.bossMaxHp)) * 100);
      this.bossFillEl.style.width = `${pct.toFixed(1)}%`;
    } else {
      this.bossWrapEl.classList.remove('visible');
    }

    // Enemy Hover Preview Card (name, portrait, HP, Mana, Armor, Resistances & Special Traits)
    const hovered = s.cutscene.mode === 'none' ? s.hoveredEnemy ?? null : null;
    if (hovered) {
      this.enemyPreviewEl.classList.add('visible');
      this.enemyPreviewEl.style.borderLeftColor = hovered.accentColor;
      this.enemyPreviewNameEl.textContent = hovered.name;
      this.enemyPreviewRoleEl.textContent = hovered.roleTag;
      this.enemyPreviewRoleEl.style.color = hovered.accentColor;

      const pKey = `${hovered.kind}|${hovered.accentColor}`;
      if (pKey !== this.lastEnemyPortraitKey) {
        this.lastEnemyPortraitKey = pKey;
        this.enemyPreviewPortraitEl.innerHTML = buildEnemyPortraitSvg(hovered.kind, hovered.accentColor);
      }

      const hpPct = Math.max(0, Math.min(100, (hovered.hp / Math.max(1, hovered.maxHp)) * 100));
      this.enemyPreviewHpFillEl.style.width = `${hpPct.toFixed(1)}%`;
      this.enemyPreviewHpValEl.textContent = `${hovered.hp} / ${hovered.maxHp}`;

      if (hovered.maxMana > 0) {
        const mpPct = Math.max(0, Math.min(100, (hovered.mana / hovered.maxMana) * 100));
        this.enemyPreviewManaFillEl.style.width = `${mpPct.toFixed(1)}%`;
        this.enemyPreviewManaValEl.textContent = `${hovered.mana} / ${hovered.maxMana}`;
      } else {
        this.enemyPreviewManaFillEl.style.width = '0%';
        this.enemyPreviewManaValEl.textContent = '0 / 0';
      }

      this.enemyPreviewArmorEl.textContent = `${hovered.armor}`;
      this.enemyPreviewResEl.textContent = hovered.resistances.join(' · ');

      const traitsKey = hovered.traits.join('|');
      if (traitsKey !== this.lastEnemyTraitsKey) {
        this.lastEnemyTraitsKey = traitsKey;
        this.enemyPreviewTraitsEl.innerHTML = hovered.traits
          .map((t) => `<span class="enemy-preview-trait">${t}</span>`)
          .join('');
      }
    } else {
      this.enemyPreviewEl.classList.remove('visible');
    }

    this.hpValEl.textContent = `${Math.ceil(s.hp)}`;
    this.hpFillEl.style.height = `${Math.max(0, (s.hp / Math.max(1, s.maxHp)) * 100)}%`;

    const hasShield = s.shieldHp > 0;
    this.hpOrbEl.classList.toggle('shielded', hasShield);
    this.hpShieldBadgeEl.classList.toggle('visible', hasShield);
    if (hasShield) {
      const shPct = Math.max(0, Math.min(100, (s.shieldHp / Math.max(1, s.shieldMaxHp)) * 100));
      this.hpShieldOverlayEl.style.height = `${shPct.toFixed(0)}%`;
      this.hpShieldBadgeEl.textContent = `🦴 ${Math.ceil(s.shieldHp)} / ${Math.ceil(s.shieldMaxHp)}`;
    } else {
      this.hpShieldOverlayEl.style.height = '0%';
    }

    this.manaValEl.textContent = `${Math.floor(s.mana)}`;
    this.manaFillEl.style.height = `${Math.max(0, (s.mana / Math.max(1, s.maxMana)) * 100)}%`;

    const soulPct = Math.max(0, Math.min(100, (s.souls / Math.max(1, s.maxSouls)) * 100));
    this.soulFillEl.style.width = `${soulPct.toFixed(1)}%`;
    this.soulValEl.textContent = `${Math.floor(s.souls)} / ${s.maxSouls}`;
    this.soulWrapEl.classList.toggle('starving', s.soulsStarving);
    this.soulWrapEl.classList.toggle('low', !s.soulsStarving && s.souls < 3);
    const dropHint = s.droppedSoulCount > 0 ? ` · ${s.droppedSoulCount} on ground` : '';
    if (s.soulsHealingPlayer) {
      this.soulStatusEl.textContent = `💚 Healing You First${dropHint}`;
    } else if (s.soulsStarving) {
      this.soulStatusEl.textContent = `⚠ STARVING (-${s.soulUpkeepPerSec.toFixed(1)}/s)${dropHint}`;
    } else if (s.soulUpkeepPerSec > 0) {
      this.soulStatusEl.textContent = `Drain -${s.soulUpkeepPerSec.toFixed(1)}/s${dropHint}`;
    } else {
      this.soulStatusEl.textContent = `Upkeep: Free${dropHint}`;
    }

    const sb = s.skeletonBreakdown;
    this.skelValEl.textContent = `${s.skeletonCount}/${s.skeletonCap} (${sb.basic}S·${sb.archer}A·${sb.healer}H·${sb.brute}B)`;
    this.corpseValEl.textContent = `${s.corpseCount}`;
    this.enemyValEl.textContent = `${s.enemyCount}`;
    this.goldValEl.textContent = `${Math.floor(s.stolenGold)}g`;
    this.sustainValEl.textContent =
      s.hpRegen > 0
        ? `Siphon +${s.soulSiphonHeal}/soul · Regen +${s.hpRegen.toFixed(1)}/s`
        : `Siphon +${s.soulSiphonHeal}/soul`;

    this.stanceEl.textContent = s.stance === 'aggressive' ? 'Aggressive Swarm' : 'Defensive Guard';
    this.stanceEl.className = `stance-badge ${s.stance}`;

    // Spells (display individual Base Power & Tier I/II/III)
    for (let idx = 0; idx < SPELL_ORDER.length; idx++) {
      const spellId = SPELL_ORDER[idx];
      const slot = this.spellSlots.get(spellId)!;
      const unlocked = s.unlockedSpells.includes(spellId);
      const tier = s.spellLevels[spellId] ?? 1;
      const spec = getSpellTierSpec(spellId, tier);
      const dmg = getSpellDisplayDamage(spellId, tier, s.spellPower);

      slot.el.classList.toggle('locked', !unlocked);
      slot.el.classList.toggle('selected', unlocked && s.activeSpell === spellId);
      slot.el.classList.toggle('tier-1', tier === 1);
      slot.el.classList.toggle('tier-2', tier === 2);
      slot.el.classList.toggle('tier-3', tier >= 3);
      slot.powerEl.textContent = `${dmg} DMG`;
      slot.tierEl.textContent = ROMAN_TIER[tier] ?? 'I';
      slot.costEl.textContent = `${spec.manaCost}`;
      slot.el.title = `[${idx + 1}] ${spec.tierName} · Base Power: ${dmg} · ${spec.summary} (Press ${idx + 1} to cast)`;

      const cd = s.spellCooldowns[spellId] ?? 0;
      if (unlocked && cd > 0.05) {
        slot.cdEl.style.display = 'flex';
        slot.cdEl.textContent = cd.toFixed(1);
      } else {
        slot.cdEl.style.display = 'none';
      }
    }

    const activeTier = s.spellLevels[s.activeSpell] ?? 1;
    const activeSpec = getSpellTierSpec(s.activeSpell, activeTier);
    const activeDmg = getSpellDisplayDamage(s.activeSpell, activeTier, s.spellPower);
    const homingTag =
      s.activeSpell === 'magic_missile' && s.homingLevel > 0
        ? ` · <strong style="color:#78e08f">HOMING${s.homingLevel >= 2 ? ' II' : ''}</strong>`
        : '';
    this.spellDetailEl.innerHTML = `<strong>${activeSpec.tierName}</strong>${homingTag} · Base Power: <strong>${activeDmg}</strong> · ${activeSpec.summary}`;

    if (s.teleportCooldown > 0.05) {
      this.teleportCdEl.style.display = 'flex';
      this.teleportCdEl.textContent = s.teleportCooldown.toFixed(1);
      this.touchTpCdEl.style.display = 'flex';
      this.touchTpCdEl.textContent = s.teleportCooldown.toFixed(1);
    } else {
      this.teleportCdEl.style.display = 'none';
      this.touchTpCdEl.style.display = 'none';
    }

    this.shieldSlotEl.classList.toggle('selected', s.shieldHp > 0);
    this.touchShieldBtnEl.classList.toggle('active', s.shieldHp > 0);
    if (s.shieldCooldown > 0.05) {
      this.shieldCdEl.style.display = 'flex';
      this.shieldCdEl.textContent = s.shieldCooldown.toFixed(1);
      this.touchShieldCdEl.style.display = 'flex';
      this.touchShieldCdEl.textContent = s.shieldCooldown.toFixed(1);
    } else {
      this.shieldCdEl.style.display = 'none';
      this.touchShieldCdEl.style.display = 'none';
    }

    if (s.explosionCooldown > 0.05) {
      this.explosionCdEl.style.display = 'flex';
      this.explosionCdEl.textContent = s.explosionCooldown.toFixed(1);
      this.touchExplodeCdEl.style.display = 'flex';
      this.touchExplodeCdEl.textContent = s.explosionCooldown.toFixed(1);
    } else {
      this.explosionCdEl.style.display = 'none';
      this.touchExplodeCdEl.style.display = 'none';
    }

    // Sync active spell icon on the right touch aim knob & stance button label
    this.touchAimIconEl.textContent = SPELL_DEFS[s.activeSpell].icon;
    const stanceIcon = this.touchStanceBtnEl.querySelector('.touch-action-icon');
    const stanceLbl = this.touchStanceBtnEl.querySelector('.touch-action-label');
    if (stanceIcon) stanceIcon.textContent = s.stance === 'aggressive' ? '⚔' : '🛡';
    if (stanceLbl) stanceLbl.textContent = s.stance === 'aggressive' ? 'Swarm' : 'Guard';

    // Cutscene Dialogue Box (Boss Intro, King Ascension & Graveyard Stone Tablet for Special Events!)
    const inCutscene = s.cutscene.mode !== 'none';
    const isStoneTablet = Boolean(s.cutscene.isSpecialEvent || s.cutscene.mode === 'special_event');
    this.cutsceneEl.classList.toggle('visible', inCutscene);
    this.cutsceneEl.classList.toggle('stone-tablet', isStoneTablet);
    if (inCutscene) {
      this.cutsceneEl.style.borderColor = isStoneTablet ? '' : s.cutscene.accentColor;
      this.cutsceneSpeakerEl.textContent = s.cutscene.speaker;
      this.cutsceneSpeakerEl.style.color = isStoneTablet ? '' : s.cutscene.accentColor;
      this.cutsceneRoleEl.textContent = s.cutscene.role;
      this.cutsceneQuoteEl.textContent = s.cutscene.quote;
    }

    // Hide bottom deck, minimap & touch sticks cleanly during cutscene dialogue so the screen looks cinematic
    const bottomDeck = this.root.querySelector('.hud-bottom') as HTMLElement | null;
    if (bottomDeck) bottomDeck.style.opacity = inCutscene ? '0.08' : '1';
    if (this.minimapWrapEl) {
      this.minimapWrapEl.style.opacity = inCutscene ? '0.08' : '1';
      if (this.minimapCtx && s.minimap) {
        renderMinimapCanvas(this.minimapCtx, s.minimap, MINIMAP_CONFIG.sizePx);
      }
    }
    this.touchControlsEl.style.opacity = inCutscene ? '0' : '1';
    this.touchControlsEl.style.pointerEvents = inCutscene ? 'none' : '';

    // Persistent Lieutenants (Undead Dragons, Golems & Cultist Mage Apprentices)
    if (s.lieutenants.length > 0) {
      this.golemRosterEl.style.display = 'block';
      this.golemRosterEl.innerHTML =
        `<div class="golem-roster-title">Lieutenants</div>` +
        s.lieutenants
          .map((g) => {
            const pct = Math.max(0, (g.hp / Math.max(1, g.maxHp)) * 100);
            const isBetrayed = (g.betrayedSec ?? 0) > 0;
            const barColor = isBetrayed ? '#ff2e68' : g.color;
            const statusTag = isBetrayed
              ? ` <span class="golem-betrayed-tag">👁 ${g.betrayedSec}s</span>`
              : '';
            return `
              <div class="golem-item${isBetrayed ? ' betrayed' : ''}">
                <div class="golem-item-head">
                  <span>${g.badge} ${g.name}${statusTag}</span>
                  <span>${Math.ceil(g.hp)}/${g.maxHp}</span>
                </div>
                <div class="golem-hp-bar">
                  <div class="golem-hp-fill" style="width:${pct.toFixed(0)}%;background:${barColor}"></div>
                </div>
              </div>
            `;
          })
          .join('');
    } else {
      this.golemRosterEl.style.display = 'none';
    }

    // Etched Body Runes HUD Strip
    const activeRunes = s.runes ?? [];
    const runesKey = activeRunes.join(',');
    if (runesKey !== this.lastRunesKey) {
      this.lastRunesKey = runesKey;
      if (activeRunes.length > 0) {
        this.runeStripEl.style.display = 'flex';
        this.runeStripEl.innerHTML =
          `<span class="hud-rune-label">RUNES</span>` +
          activeRunes
            .map((rId) => {
              const def = RUNE_DEFS[rId];
              if (!def) return '';
              return `<span class="hud-rune-badge" style="color:${def.cssColor};border-color:${def.cssColor}" title="${def.name} · Free Rank: ${def.talentLabel} — ${def.summary}">${def.glyph}</span>`;
            })
            .join('');
      } else {
        this.runeStripEl.style.display = 'none';
        this.runeStripEl.innerHTML = '';
      }
    }

    // Contextual Interact / Channel Prompt (Sarcophagus Channel, Endless Portal, Locked Boss Door)
    if (s.interactPrompt && !inCutscene) {
      this.interactPromptEl.style.display = 'block';
      this.interactPromptEl.textContent = s.interactPrompt;
    } else {
      this.interactPromptEl.style.display = 'none';
    }

    this.gamepadPillEl.textContent = s.gamepadConnected ? 'Gamepad Ready' : 'KB + Mouse';
    this.gamepadPillEl.classList.toggle('gamepad-on', s.gamepadConnected);
    this.debugPillEl.classList.toggle('active', s.debugEnabled);
    this.musicPillEl.textContent = s.musicMuted ? 'Music: Off' : 'Music: On';
    this.mutePillEl.textContent = s.muted ? 'Audio: Off' : 'Audio: On';

    if (s.gamepadConnected) {
      this.teleportKeyEl.textContent = 'RB';
      this.shieldKeyEl.textContent = 'LT';
      this.explosionKeyEl.textContent = 'A';
      this.controlsHintEl.innerHTML = `
        <b>L-Stick</b> Move • <b>R-Stick</b> Aim • <b>RT</b> Cast<br/>
        <b>RB</b> Teleport • <b>LT</b> Shield • <b>LB/Y</b> Spells<br/>
        <b>A</b> Explode • <b>B</b> Recall • <b>Start</b> Pause
      `;
    } else {
      this.teleportKeyEl.textContent = 'RMB';
      this.shieldKeyEl.textContent = 'MMB';
      this.explosionKeyEl.textContent = 'SPC';
      this.controlsHintEl.innerHTML =
        s.mode === 'expedition'
          ? `
        <b>WASD</b> Move (Cam-Relative) • <b>1-4 / LMB</b> Cast • <b>RMB</b> Teleport<br/>
        <b>MMB Drag</b> Orbit • <b>MMB Tap / Shift</b> Shield • <b>0 / Dbl-MMB</b> Reset Cam<br/>
        <b>R</b> Vanguard Recall • <b>Space</b> Explode • <b>Ctrl+Wheel</b> Zoom • <b>P/M/C/Esc</b> Menus
      `
          : `
        <b>WASD</b> Move • <b>1-4 / LMB</b> Cast Spells • <b>RMB</b> Teleport<br/>
        <b>MMB / Shift</b> Bone Shield • <b>Space</b> Explode<br/>
        <b>Q-E / Wheel</b> Cycle • <b>Ctrl+Wheel</b> Zoom • <b>R</b> Recall • <b>P</b> Skills • <b>M</b> Map • <b>C</b> Character • <b>Esc</b> Pause
      `;
    }
  }
}
