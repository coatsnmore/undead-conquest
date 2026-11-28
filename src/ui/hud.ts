import {
  getSpellDisplayDamage,
  getSpellTierSpec,
  ROMAN_TIER,
  SPELL_DEFS,
  SPELL_ORDER,
  type HordeStance,
  type SpellId,
} from '../types';

export interface CutsceneBannerState {
  mode: 'none' | 'boss_intro' | 'ascension' | 'special_event' | 'town_teleport';
  speaker: string;
  role: string;
  quote: string;
  accentColor: string;
}

export interface HudSnapshot {
  visible: boolean;
  mode: 'campaign' | 'skirmish';
  nodeTitle: string;
  nodeSubtitle: string;
  royalGold: number;
  royalGoldAlert: 'none' | 'mobilized' | 'bounty';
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
  cutscene: CutsceneBannerState;
}

export interface HudCallbacks {
  onSelectSpell: (spell: SpellId) => void;
  onToggleDebug: () => void;
  onToggleMute: () => void;
  onToggleMusic: () => void;
  onPause: () => void;
  onScanGamepad: () => void;
  onSkipCutscene: () => void;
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
  private skelValEl!: HTMLElement;
  private corpseValEl!: HTMLElement;
  private enemyValEl!: HTMLElement;
  private goldValEl!: HTMLElement;
  private sustainValEl!: HTMLElement;
  private stanceEl!: HTMLElement;
  private gamepadPillEl!: HTMLElement;
  private debugPillEl!: HTMLElement;
  private musicPillEl!: HTMLElement;
  private mutePillEl!: HTMLElement;
  private golemRosterEl!: HTMLElement;
  private controlsHintEl!: HTMLElement;
  private spellDetailEl!: HTMLElement;
  private cutsceneEl!: HTMLElement;
  private cutsceneSpeakerEl!: HTMLElement;
  private cutsceneRoleEl!: HTMLElement;
  private cutsceneQuoteEl!: HTMLElement;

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
            <button class="hud-pill" id="hud-debug-pill" tabindex="-1" title="Toggle Spatial Hash & AI Target Overlay (H)">AI Grid [H]</button>
            <button class="hud-pill" id="hud-music-pill" tabindex="-1" title="Toggle Background Music">Music: On</button>
            <button class="hud-pill" id="hud-mute-pill" tabindex="-1" title="Toggle All Audio">Audio: On</button>
            <button class="hud-pill" id="hud-pause-pill" tabindex="-1" title="Pause & View Progress Map (Esc or P)">Pause [Esc/P]</button>
          </div>
        </div>
      </div>

      <div class="gothic-panel boss-bar-wrap" id="hud-boss-wrap">
        <div class="boss-name" id="hud-boss-name">Champion</div>
        <div class="boss-hp-track">
          <div class="boss-hp-fill" id="hud-boss-fill" style="width: 100%"></div>
        </div>
      </div>

      <div class="gothic-panel banner-toast" id="hud-banner-toast"></div>

      <div class="gothic-panel cutscene-bar" id="hud-cutscene-bar">
        <div class="cutscene-head">
          <div class="cutscene-speaker" id="hud-cutscene-speaker">Boss</div>
          <div class="cutscene-role" id="hud-cutscene-role">Champion</div>
        </div>
        <div class="cutscene-quote" id="hud-cutscene-quote">"..."</div>
        <div class="cutscene-skip">Press Space / Click / A to continue</div>
      </div>

      <div class="gothic-panel controls-hint" id="hud-controls-hint">
        <b>WASD</b> Move • <b>LMB</b> Cast • <b>RMB</b> Teleport<br/>
        <b>MMB / Shift</b> Bone Shield • <b>Space</b> Explode<br/>
        <b>1-4 / Q-E</b> Spells • <b>R</b> Recall • <b>Esc</b> Pause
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
            <div class="horde-stat" title="Soul Siphon heals on every enemy kill; Undying Regeneration heals HP per second">
              <span class="stat-dot" style="background: #78e08f"></span>
              <strong id="hud-sustain-val">Siphon +3</strong>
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
    this.skelValEl = root.querySelector('#hud-skel-val')!;
    this.corpseValEl = root.querySelector('#hud-corpse-val')!;
    this.enemyValEl = root.querySelector('#hud-enemy-val')!;
    this.goldValEl = root.querySelector('#hud-gold-val')!;
    this.sustainValEl = root.querySelector('#hud-sustain-val')!;
    this.stanceEl = root.querySelector('#hud-stance')!;
    this.gamepadPillEl = root.querySelector('#hud-gamepad-pill')!;
    this.debugPillEl = root.querySelector('#hud-debug-pill')!;
    this.musicPillEl = root.querySelector('#hud-music-pill')!;
    this.mutePillEl = root.querySelector('#hud-mute-pill')!;
    this.golemRosterEl = root.querySelector('#hud-golem-roster')!;
    this.controlsHintEl = root.querySelector('#hud-controls-hint')!;
    this.spellDetailEl = root.querySelector('#hud-spell-detail')!;
    this.cutsceneEl = root.querySelector('#hud-cutscene-bar')!;
    this.cutsceneSpeakerEl = root.querySelector('#hud-cutscene-speaker')!;
    this.cutsceneRoleEl = root.querySelector('#hud-cutscene-role')!;
    this.cutsceneQuoteEl = root.querySelector('#hud-cutscene-quote')!;
    this.toastEl = root.querySelector('#hud-banner-toast')!;

    this.cutsceneEl.addEventListener('click', () => this.callbacks.onSkipCutscene());

    this.gamepadPillEl.addEventListener('click', (e) => {
      (e.currentTarget as HTMLElement).blur();
      this.callbacks.onScanGamepad();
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
    bar.appendChild(tpSlot);
    this.teleportKeyEl = tpSlot.querySelector('#hud-tp-key')!;
    this.teleportCdEl = tpSlot.querySelector('.spell-cd-overlay')!;

    const shieldSlot = document.createElement('div');
    shieldSlot.className = 'spell-slot utility';
    shieldSlot.title = 'Bone Shield (MMB / Shift / LT) — Absorbs incoming hits for 4s';
    shieldSlot.innerHTML = `
      <span class="spell-key" id="hud-shield-key">MMB</span>
      <span class="spell-cost">20</span>
      <span class="spell-icon">🦴</span>
      <span class="spell-name">Shield</span>
      <div class="spell-cd-overlay" style="display: none"></div>
    `;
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
    bar.appendChild(explodeSlot);
    this.explosionKeyEl = explodeSlot.querySelector('#hud-explode-key')!;
    this.explosionCdEl = explodeSlot.querySelector('.spell-cd-overlay')!;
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
      this.purseFillEl.classList.toggle('danger', pct >= 75);
      this.purseFillEl.classList.toggle('warn', pct >= 50 && pct < 75);
      if (s.royalGoldAlert === 'bounty') {
        this.purseStatusEl.textContent = '☠ ROYAL BOUNTY: +30% Enemy Power & Hunter Ambush!';
        this.purseStatusEl.className = 'purse-status danger';
      } else if (s.royalGoldAlert === 'mobilized') {
        this.purseStatusEl.textContent = '⚠ Crown Mobilized: +15% Enemy Power & Extra Crossbowmen';
        this.purseStatusEl.className = 'purse-status warn';
      } else {
        this.purseStatusEl.textContent = 'Crown Calm · 50% Mobilizes · 75% Bounty Hunters';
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

    this.hpValEl.textContent = `${Math.ceil(s.hp)}`;
    this.hpFillEl.style.height = `${Math.max(0, (s.hp / Math.max(1, s.maxHp)) * 100)}%`;

    const hasShield = s.shieldActiveTimer > 0 && s.shieldHp > 0;
    this.hpOrbEl.classList.toggle('shielded', hasShield);
    this.hpShieldBadgeEl.classList.toggle('visible', hasShield);
    if (hasShield) {
      const shPct = Math.max(0, Math.min(100, (s.shieldHp / Math.max(1, s.shieldMaxHp)) * 100));
      this.hpShieldOverlayEl.style.height = `${shPct.toFixed(0)}%`;
      this.hpShieldBadgeEl.textContent = `🦴 ${Math.ceil(s.shieldHp)} · ${s.shieldActiveTimer.toFixed(1)}s`;
    } else {
      this.hpShieldOverlayEl.style.height = '0%';
    }

    this.manaValEl.textContent = `${Math.floor(s.mana)}`;
    this.manaFillEl.style.height = `${Math.max(0, (s.mana / Math.max(1, s.maxMana)) * 100)}%`;

    const sb = s.skeletonBreakdown;
    this.skelValEl.textContent = `${s.skeletonCount}/${s.skeletonCap} (${sb.basic}S·${sb.archer}A·${sb.healer}H·${sb.brute}B)`;
    this.corpseValEl.textContent = `${s.corpseCount}`;
    this.enemyValEl.textContent = `${s.enemyCount}`;
    this.goldValEl.textContent = `${Math.floor(s.stolenGold)}g`;
    this.sustainValEl.textContent =
      s.hpRegen > 0
        ? `Siphon +${s.soulSiphonHeal} · Regen +${s.hpRegen.toFixed(1)}/s`
        : `Siphon +${s.soulSiphonHeal}/kill`;

    this.stanceEl.textContent = s.stance === 'aggressive' ? 'Aggressive Swarm' : 'Defensive Guard';
    this.stanceEl.className = `stance-badge ${s.stance}`;

    // Spells (display individual Base Power & Tier I/II/III)
    for (const spellId of SPELL_ORDER) {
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
      slot.el.title = `${spec.tierName} · Base Power: ${dmg} · ${spec.summary}`;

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
    } else {
      this.teleportCdEl.style.display = 'none';
    }

    this.shieldSlotEl.classList.toggle('selected', s.shieldActiveTimer > 0);
    if (s.shieldCooldown > 0.05) {
      this.shieldCdEl.style.display = 'flex';
      this.shieldCdEl.textContent = s.shieldCooldown.toFixed(1);
    } else {
      this.shieldCdEl.style.display = 'none';
    }

    if (s.explosionCooldown > 0.05) {
      this.explosionCdEl.style.display = 'flex';
      this.explosionCdEl.textContent = s.explosionCooldown.toFixed(1);
    } else {
      this.explosionCdEl.style.display = 'none';
    }

    // Cutscene Dialogue Box (Boss Intro & King Ascension)
    const inCutscene = s.cutscene.mode !== 'none';
    this.cutsceneEl.classList.toggle('visible', inCutscene);
    if (inCutscene) {
      this.cutsceneEl.style.borderColor = s.cutscene.accentColor;
      this.cutsceneSpeakerEl.textContent = s.cutscene.speaker;
      this.cutsceneSpeakerEl.style.color = s.cutscene.accentColor;
      this.cutsceneRoleEl.textContent = s.cutscene.role;
      this.cutsceneQuoteEl.textContent = s.cutscene.quote;
    }

    // Hide bottom deck cleanly during cutscene dialogue so the screen looks cinematic
    const bottomDeck = this.root.querySelector('.hud-bottom') as HTMLElement | null;
    if (bottomDeck) bottomDeck.style.opacity = inCutscene ? '0.08' : '1';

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
      this.controlsHintEl.innerHTML = `
        <b>WASD</b> Move • <b>LMB</b> Cast • <b>RMB</b> Teleport<br/>
        <b>MMB / Shift</b> Bone Shield • <b>Space</b> Explode<br/>
        <b>1-4 / Q-E</b> Spells • <b>R</b> Recall • <b>Esc</b> Pause
      `;
    }
  }
}
