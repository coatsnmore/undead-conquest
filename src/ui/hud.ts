import {
  getSpellDisplayDamage,
  getSpellTierSpec,
  ROMAN_TIER,
  SPELL_DEFS,
  SPELL_ORDER,
  type HordeStance,
  type SpellId,
} from '../types';

export interface HudSnapshot {
  visible: boolean;
  mode: 'campaign' | 'skirmish';
  nodeTitle: string;
  nodeSubtitle: string;
  royalGold: number;
  hp: number;
  maxHp: number;
  mana: number;
  maxMana: number;
  skeletonCount: number;
  skeletonCap: number;
  corpseCount: number;
  enemyCount: number;
  stance: HordeStance;
  unlockedSpells: SpellId[];
  spellLevels: Record<SpellId, number>;
  spellPower: number;
  activeSpell: SpellId;
  spellCooldowns: Record<SpellId, number>;
  shieldCooldown: number;
  shieldActiveTimer: number;
  explosionCooldown: number;
  bossName: string | null;
  bossHp: number;
  bossMaxHp: number;
  golems: Array<{ name: string; hp: number; maxHp: number; variant: string }>;
  gamepadConnected: boolean;
  debugEnabled: boolean;
  muted: boolean;
  hpRegen: number;
  soulSiphonHeal: number;
}

export interface HudCallbacks {
  onSelectSpell: (spell: SpellId) => void;
  onToggleDebug: () => void;
  onToggleMute: () => void;
  onOpenMenu: () => void;
  onScanGamepad: () => void;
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
  private bossWrapEl!: HTMLElement;
  private bossNameEl!: HTMLElement;
  private bossFillEl!: HTMLElement;
  private hpFillEl!: HTMLElement;
  private hpValEl!: HTMLElement;
  private manaFillEl!: HTMLElement;
  private manaValEl!: HTMLElement;
  private skelValEl!: HTMLElement;
  private corpseValEl!: HTMLElement;
  private enemyValEl!: HTMLElement;
  private sustainValEl!: HTMLElement;
  private stanceEl!: HTMLElement;
  private gamepadPillEl!: HTMLElement;
  private debugPillEl!: HTMLElement;
  private mutePillEl!: HTMLElement;
  private golemRosterEl!: HTMLElement;
  private controlsHintEl!: HTMLElement;
  private spellDetailEl!: HTMLElement;

  private spellSlots = new Map<
    SpellId,
    { el: HTMLElement; cdEl: HTMLElement; powerEl: HTMLElement; tierEl: HTMLElement; costEl: HTMLElement }
  >();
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
        </div>

        <div class="hud-top-right">
          <div class="hud-badges">
            <button class="hud-pill" id="hud-gamepad-pill" tabindex="-1" title="Click to scan for Gamepad">KB + Mouse</button>
            <button class="hud-pill" id="hud-debug-pill" tabindex="-1" title="Toggle Spatial Hash & AI Target Overlay (H)">AI Grid [H]</button>
            <button class="hud-pill" id="hud-mute-pill" tabindex="-1" title="Toggle Sound">Audio: On</button>
            <button class="hud-pill" id="hud-menu-pill" tabindex="-1" title="Return to Title">Title</button>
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

      <div class="gothic-panel controls-hint" id="hud-controls-hint">
        <b>WASD</b> Move • <b>Mouse</b> Aim • <b>LMB</b> Cast<br/>
        <b>RMB / Shift</b> Bone Shield • <b>Space</b> Corpse Explode<br/>
        <b>Q/E / 1-4</b> Spells • <b>R</b> Recall • <b>Tab</b> Stance
      </div>

      <div class="hud-bottom">
        <div class="orb-container">
          <div class="orb-liquid hp" id="hud-hp-fill" style="height: 100%"></div>
          <div class="orb-gloss"></div>
          <div class="orb-label">
            <span class="orb-val" id="hud-hp-val">160</span>
            <span class="orb-tag">Life</span>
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
    this.bossWrapEl = root.querySelector('#hud-boss-wrap')!;
    this.bossNameEl = root.querySelector('#hud-boss-name')!;
    this.bossFillEl = root.querySelector('#hud-boss-fill')!;
    this.hpFillEl = root.querySelector('#hud-hp-fill')!;
    this.hpValEl = root.querySelector('#hud-hp-val')!;
    this.manaFillEl = root.querySelector('#hud-mana-fill')!;
    this.manaValEl = root.querySelector('#hud-mana-val')!;
    this.skelValEl = root.querySelector('#hud-skel-val')!;
    this.corpseValEl = root.querySelector('#hud-corpse-val')!;
    this.enemyValEl = root.querySelector('#hud-enemy-val')!;
    this.sustainValEl = root.querySelector('#hud-sustain-val')!;
    this.stanceEl = root.querySelector('#hud-stance')!;
    this.gamepadPillEl = root.querySelector('#hud-gamepad-pill')!;
    this.debugPillEl = root.querySelector('#hud-debug-pill')!;
    this.mutePillEl = root.querySelector('#hud-mute-pill')!;
    this.golemRosterEl = root.querySelector('#hud-golem-roster')!;
    this.controlsHintEl = root.querySelector('#hud-controls-hint')!;
    this.spellDetailEl = root.querySelector('#hud-spell-detail')!;
    this.toastEl = root.querySelector('#hud-banner-toast')!;

    this.gamepadPillEl.addEventListener('click', (e) => {
      (e.currentTarget as HTMLElement).blur();
      this.callbacks.onScanGamepad();
    });
    this.debugPillEl.addEventListener('click', (e) => {
      (e.currentTarget as HTMLElement).blur();
      this.callbacks.onToggleDebug();
    });
    this.mutePillEl.addEventListener('click', (e) => {
      (e.currentTarget as HTMLElement).blur();
      this.callbacks.onToggleMute();
    });
    root.querySelector('#hud-menu-pill')!.addEventListener('click', (e) => {
      (e.currentTarget as HTMLElement).blur();
      this.callbacks.onOpenMenu();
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

    // Utility slots: Bone Shield & Corpse Explosion
    const shieldSlot = document.createElement('div');
    shieldSlot.className = 'spell-slot utility';
    shieldSlot.title = 'Bone Shield (LT / RMB / Shift) — Absorbs incoming hits for 4s';
    shieldSlot.innerHTML = `
      <span class="spell-key" id="hud-shield-key">RMB</span>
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

    this.manaValEl.textContent = `${Math.floor(s.mana)}`;
    this.manaFillEl.style.height = `${Math.max(0, (s.mana / Math.max(1, s.maxMana)) * 100)}%`;

    this.skelValEl.textContent = `${s.skeletonCount} / ${s.skeletonCap}`;
    this.corpseValEl.textContent = `${s.corpseCount}`;
    this.enemyValEl.textContent = `${s.enemyCount}`;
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
    this.spellDetailEl.innerHTML = `<strong>${activeSpec.tierName}</strong> · Base Power: <strong>${activeDmg}</strong> · ${activeSpec.summary}`;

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

    // Golems
    if (s.golems.length > 0) {
      this.golemRosterEl.style.display = 'block';
      this.golemRosterEl.innerHTML =
        `<div class="golem-roster-title">Golem Lieutenants</div>` +
        s.golems
          .map((g) => {
            const pct = Math.max(0, (g.hp / Math.max(1, g.maxHp)) * 100);
            const color =
              g.variant === 'clay' ? '#b37a42' : g.variant === 'stone' ? '#67b7cc' : '#c93338';
            return `
              <div class="golem-item">
                <div class="golem-item-head">
                  <span>${g.name}</span>
                  <span>${Math.ceil(g.hp)}/${g.maxHp}</span>
                </div>
                <div class="golem-hp-bar">
                  <div class="golem-hp-fill" style="width:${pct.toFixed(0)}%;background:${color}"></div>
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
    this.mutePillEl.textContent = s.muted ? 'Audio: Off' : 'Audio: On';

    if (s.gamepadConnected) {
      this.shieldKeyEl.textContent = 'LT';
      this.explosionKeyEl.textContent = 'A';
      this.controlsHintEl.innerHTML = `
        <b>L-Stick</b> Move • <b>R-Stick</b> Aim • <b>RT</b> Cast<br/>
        <b>LT</b> Bone Shield • <b>LB/RB</b> Spells • <b>A</b> Explode<br/>
        <b>B</b> Recall • <b>D-Pad</b> Stance • <b>[H]</b> AI Grid
      `;
    } else {
      this.shieldKeyEl.textContent = 'RMB';
      this.explosionKeyEl.textContent = 'SPC';
      this.controlsHintEl.innerHTML = `
        <b>WASD</b> Move • <b>Mouse</b> Aim • <b>LMB</b> Cast<br/>
        <b>RMB / Shift</b> Bone Shield • <b>Space</b> Corpse Explode<br/>
        <b>Q/E / 1-4</b> Spells • <b>R</b> Recall • <b>Tab</b> Stance
      `;
    }
  }
}
