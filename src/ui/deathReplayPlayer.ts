import type { DeathReplayData, DeathReplayFrame } from '../sim/deathReplay';
import type { TownTheme } from '../types';

const SQRT2_INV = Math.SQRT1_2;

const THEME_FLOOR_COLORS: Record<TownTheme, { bg: string; grid: string; rim: string }> = {
  neutral: { bg: '#181512', grid: 'rgba(196, 174, 134, 0.1)', rim: '#8a6d3b' },
  mountain: { bg: '#141a21', grid: 'rgba(158, 200, 240, 0.11)', rim: '#6a8fab' },
  cave: { bg: '#141210', grid: 'rgba(184, 148, 92, 0.11)', rim: '#8c6d3f' },
  plains: { bg: '#211910', grid: 'rgba(232, 184, 96, 0.12)', rim: '#c48d3f' },
  forest: { bg: '#101a13', grid: 'rgba(120, 224, 143, 0.1)', rim: '#4fa866' },
  temple: { bg: '#181122', grid: 'rgba(199, 125, 255, 0.12)', rim: '#a55eea' },
  fire: { bg: '#1f120f', grid: 'rgba(255, 107, 36, 0.13)', rim: '#e0632c' },
  ice: { bg: '#101d26', grid: 'rgba(124, 232, 255, 0.12)', rim: '#6bc5e8' },
  lightning: { bg: '#131424', grid: 'rgba(138, 240, 255, 0.12)', rim: '#9b7cff' },
  omni: { bg: '#1b111a', grid: 'rgba(255, 224, 122, 0.13)', rim: '#ffd166' },
};

function hexToCss(hex: number, alpha = 1): string {
  const r = (hex >> 16) & 255;
  const g = (hex >> 8) & 255;
  const b = hex & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Self-contained 2D Canvas Kill-Cam Replay Player for the Game Over screen.
 * Smoothly interpolates captured 15Hz combat snapshots at 60fps in isometric projection,
 * highlights the fatal attacker, hazards, projectiles & floating damage numbers,
 * and cleanly cancels requestAnimationFrame on dispose().
 */
export class DeathReplayPlayer {
  private readonly ctx: CanvasRenderingContext2D;
  private rafId: number | null = null;
  private lastTs = 0;
  private playheadSec = 0;
  private holdTimer = 0;
  private playing = true;
  private speed = 0.85;
  private disposed = false;

  private readonly holdAtDeathSec = 1.25;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly replay: DeathReplayData,
    private readonly onTick?: (state: {
      playheadSec: number;
      durationSec: number;
      playing: boolean;
      speed: number;
    }) => void
  ) {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not acquire 2D context for DeathReplayPlayer');
    }
    this.ctx = ctx;
    this.startLoop();
  }

  public togglePlay(): boolean {
    this.playing = !this.playing;
    if (this.playing && this.playheadSec >= this.replay.durationSec) {
      this.playheadSec = 0;
      this.holdTimer = 0;
    }
    this.notify();
    return this.playing;
  }

  public restart(): void {
    this.playheadSec = 0;
    this.holdTimer = 0;
    this.playing = true;
    this.notify();
  }

  public toggleSlowMo(): number {
    this.speed = this.speed < 0.7 ? 1.0 : 0.5;
    this.notify();
    return this.speed;
  }

  public seekRatio(ratio: number): void {
    const clamped = Math.max(0, Math.min(1, ratio));
    this.playheadSec = clamped * this.replay.durationSec;
    this.holdTimer = 0;
    this.renderFrame();
    this.notify();
  }

  public dispose(): void {
    this.disposed = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private notify(): void {
    this.onTick?.({
      playheadSec: this.playheadSec,
      durationSec: this.replay.durationSec,
      playing: this.playing,
      speed: this.speed,
    });
  }

  private startLoop(): void {
    const step = (ts: number): void => {
      if (this.disposed) return;
      if (this.lastTs === 0) this.lastTs = ts;
      const dt = Math.min(0.05, Math.max(0, (ts - this.lastTs) / 1000));
      this.lastTs = ts;

      if (this.playing) {
        if (this.playheadSec < this.replay.durationSec) {
          this.playheadSec = Math.min(this.replay.durationSec, this.playheadSec + dt * this.speed);
        } else {
          this.holdTimer += dt;
          if (this.holdTimer >= this.holdAtDeathSec) {
            this.playheadSec = 0;
            this.holdTimer = 0;
          }
        }
        this.notify();
      }

      this.renderFrame();
      this.rafId = requestAnimationFrame(step);
    };
    this.rafId = requestAnimationFrame(step);
  }

  private samplePair(t: number): { a: DeathReplayFrame; b: DeathReplayFrame; alpha: number } | null {
    const frames = this.replay.frames;
    if (frames.length === 0) return null;
    if (frames.length === 1 || t <= frames[0].t) {
      return { a: frames[0], b: frames[0], alpha: 0 };
    }
    const last = frames[frames.length - 1];
    if (t >= last.t) {
      return { a: last, b: last, alpha: 1 };
    }
    for (let i = 0; i < frames.length - 1; i++) {
      const f0 = frames[i];
      const f1 = frames[i + 1];
      if (t >= f0.t && t <= f1.t) {
        const span = Math.max(0.0001, f1.t - f0.t);
        return { a: f0, b: f1, alpha: (t - f0.t) / span };
      }
    }
    return { a: last, b: last, alpha: 1 };
  }

  private renderFrame(): void {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const palette = THEME_FLOOR_COLORS[this.replay.townTheme] ?? THEME_FLOOR_COLORS.neutral;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, w, h);

    const pair = this.samplePair(this.playheadSec);
    if (!pair) {
      ctx.fillStyle = '#c8bda6';
      ctx.font = 'bold 14px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('No replay frames recorded.', w / 2, h / 2);
      return;
    }

    const { a, b, alpha } = pair;
    const camX = a.playerX + (b.playerX - a.playerX) * alpha;
    const camZ = a.playerZ + (b.playerZ - a.playerZ) * alpha;
    const scale = Math.min(w, h) / 21.5;
    const isoYScale = 0.62;
    const cx = w * 0.5;
    const cy = h * 0.54;

    const toScreen = (wx: number, wz: number): { sx: number; sy: number } => {
      const dx = wx - camX;
      const dz = wz - camZ;
      return {
        sx: cx + (dx - dz) * SQRT2_INV * scale,
        sy: cy + (dx + dz) * SQRT2_INV * scale * isoYScale,
      };
    };

    // 1. Isometric floor tile grid anchored in world coordinates so player motion is unmistakable!
    ctx.strokeStyle = palette.grid;
    ctx.lineWidth = 1;
    const tileStep = 3;
    const minWX = Math.floor((camX - 24) / tileStep) * tileStep;
    const maxWX = Math.ceil((camX + 24) / tileStep) * tileStep;
    const minWZ = Math.floor((camZ - 24) / tileStep) * tileStep;
    const maxWZ = Math.ceil((camZ + 24) / tileStep) * tileStep;

    ctx.beginPath();
    for (let gx = minWX; gx <= maxWX; gx += tileStep) {
      const p0 = toScreen(gx, minWZ);
      const p1 = toScreen(gx, maxWZ);
      ctx.moveTo(p0.sx, p0.sy);
      ctx.lineTo(p1.sx, p1.sy);
    }
    for (let gz = minWZ; gz <= maxWZ; gz += tileStep) {
      const p0 = toScreen(minWX, gz);
      const p1 = toScreen(maxWX, gz);
      ctx.moveTo(p0.sx, p0.sy);
      ctx.lineTo(p1.sx, p1.sy);
    }
    ctx.stroke();

    // 2. Telegraphed enemy AoE hazards
    for (const hz of b.hazards) {
      const p = toScreen(hz.x, hz.z);
      const rx = hz.radius * scale;
      const ry = rx * isoYScale;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(p.sx, p.sy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = hexToCss(hz.color, 0.18 + hz.progress * 0.22);
      ctx.fill();
      ctx.strokeStyle = hexToCss(hz.color, 0.85);
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Inner expanding warning fill
      ctx.beginPath();
      ctx.ellipse(p.sx, p.sy, rx * hz.progress, ry * hz.progress, 0, 0, Math.PI * 2);
      ctx.fillStyle = hexToCss(hz.color, 0.28);
      ctx.fill();
      ctx.restore();
    }

    // 3. Interpolated nearby units sorted back-to-front by screen Y
    const unitBMap = new Map(b.units.map((u) => [u.id, u]));
    const drawUnits = a.units
      .map((ua) => {
        const ub = unitBMap.get(ua.id) ?? ua;
        const wx = ua.x + (ub.x - ua.x) * alpha;
        const wz = ua.z + (ub.z - ua.z) * alpha;
        const scr = toScreen(wx, wz);
        return { ...ub, sx: scr.sx, sy: scr.sy };
      })
      .sort((u1, u2) => u1.sy - u2.sy);

    for (const u of drawUnits) {
      const rPx = Math.max(4.5, Math.min(18, u.radius * scale * 0.85));
      const isKiller = this.replay.killerUnitId !== undefined && u.id === this.replay.killerUnitId;

      // Ground shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
      ctx.beginPath();
      ctx.ellipse(u.sx, u.sy + 2, rPx * 1.05, rPx * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Killer pulsing crimson target beacon
      if (isKiller) {
        const pulse = 1 + Math.sin(this.playheadSec * 14) * 0.18;
        ctx.strokeStyle = '#ff3864';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(u.sx, u.sy, rPx * 1.9 * pulse, rPx * 1.15 * pulse, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Unit miniature body
      let fill = '#d94b4b';
      let stroke = '#2a0e12';
      if (u.betrayed) {
        fill = '#ff2e68';
        stroke = '#ffd1e1';
      } else if (u.faction === 'player') {
        fill = u.kind.startsWith('ally_dragon')
          ? '#6bc5e8'
          : u.kind.startsWith('golem_')
            ? '#c9975b'
            : u.kind.startsWith('apprentice_')
              ? '#b78cff'
              : '#dfd6c3';
        stroke = '#3b6e49';
      } else if (u.faction === 'wild') {
        fill = '#ff9436';
        stroke = '#4d1e0a';
      } else if (u.isBoss) {
        fill = '#ff5436';
        stroke = '#ffe07a';
      }

      ctx.fillStyle = fill;
      ctx.strokeStyle = stroke;
      ctx.lineWidth = u.isBoss || isKiller ? 2.2 : 1.3;
      ctx.beginPath();
      ctx.arc(u.sx, u.sy - rPx * 0.55, rPx, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (isKiller) {
        ctx.fillStyle = '#ff6b8b';
        ctx.font = 'bold 10px "Trebuchet MS", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('☠ KILLER', u.sx, u.sy - rPx * 1.85);
      } else if (u.isBoss) {
        ctx.fillStyle = '#ffe07a';
        ctx.font = 'bold 9px "Trebuchet MS", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('👑 BOSS', u.sx, u.sy - rPx * 1.8);
      }
    }

    // 4. Necromancer (center hero)
    const pScr = toScreen(camX, camZ);
    const isDeadNow =
      b.playerDead && this.playheadSec >= this.replay.durationSec - 0.08;
    const pHp = a.playerHp + (b.playerHp - a.playerHp) * alpha;
    const pHpRatio = Math.max(0, Math.min(1, pHp / Math.max(1, b.playerMaxHp)));

    // Necromancer Bone Shield ring if active
    if (!isDeadNow && b.shieldHp > 0) {
      ctx.strokeStyle = 'rgba(123, 232, 196, 0.85)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(pScr.sx, pScr.sy, 17, 11, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (isDeadNow) {
      // Dramatic death shockwave ring & skull marker
      const deathPulse = Math.min(1, this.holdTimer / 0.55);
      ctx.strokeStyle = `rgba(255, 56, 100, ${(1 - deathPulse * 0.75).toFixed(2)})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(
        pScr.sx,
        pScr.sy,
        14 + deathPulse * 38,
        (14 + deathPulse * 38) * isoYScale,
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();

      ctx.fillStyle = '#ff4d6d';
      ctx.font = 'bold 20px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('☠', pScr.sx, pScr.sy + 4);
    } else {
      // Shadow + emerald Necromancer marker
      ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
      ctx.beginPath();
      ctx.ellipse(pScr.sx, pScr.sy + 3, 11, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = b.playerHitFlash ? '#ffffff' : '#62e688';
      ctx.strokeStyle = b.playerHitFlash ? '#ff4d4d' : '#163822';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(pScr.sx, pScr.sy - 6, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Overhead live HP bar
      const barW = 40;
      const barH = 5;
      const bx = pScr.sx - barW / 2;
      const by = pScr.sy - 24;
      ctx.fillStyle = 'rgba(10, 8, 12, 0.88)';
      ctx.fillRect(bx - 1, by - 1, barW + 2, barH + 2);
      ctx.fillStyle = pHpRatio < 0.3 ? '#ff3864' : '#4fa866';
      ctx.fillRect(bx, by, barW * pHpRatio, barH);
    }

    // 5. Projectiles
    for (const pr of b.projectiles) {
      const p = toScreen(pr.x, pr.z);
      ctx.fillStyle = hexToCss(pr.color, 0.95);
      ctx.beginPath();
      ctx.arc(p.sx, p.sy - 6, pr.hostile ? 4.2 : 3.2, 0, Math.PI * 2);
      ctx.fill();
      if (pr.hostile) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // 6. Floating damage popups synced to each recorded hit timestamp!
    for (const hit of this.replay.hits) {
      const age = this.playheadSec - hit.t;
      if (age >= -0.02 && age <= 0.95) {
        const rise = Math.max(0, age) * 34;
        const fade = Math.max(0, 1 - Math.max(0, age) / 0.95);
        const hpPos = toScreen(hit.x, hit.z);
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.font = hit.fatal ? 'bold 14px "Trebuchet MS", sans-serif' : 'bold 12px "Trebuchet MS", sans-serif';
        ctx.textAlign = 'center';
        const label =
          hit.damage <= 0 && hit.blocked > 0
            ? `BLOCKED (${hit.blocked})`
            : hit.fatal
              ? `☠ -${hit.damage} FATAL`
              : `-${hit.damage}`;
        ctx.fillStyle = '#000';
        ctx.fillText(label, hpPos.sx + 1, hpPos.sy - 25 - rise + 1);
        ctx.fillStyle =
          hit.damage <= 0 ? '#7be8c4' : hit.fatal ? '#ff4d6d' : '#ff8c66';
        ctx.fillText(label, hpPos.sx, hpPos.sy - 25 - rise);
        ctx.restore();
      }
    }

    // 7. Subtle dark vignette & Kill-Cam HUD overlay inside canvas
    const grad = ctx.createRadialGradient(cx, cy, Math.min(w, h) * 0.25, cx, cy, Math.max(w, h) * 0.65);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.52)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Top-left REC / KILL-CAM pill
    ctx.fillStyle = 'rgba(14, 10, 16, 0.8)';
    ctx.fillRect(8, 8, 128, 22);
    ctx.strokeStyle = 'rgba(255, 56, 100, 0.65)';
    ctx.lineWidth = 1;
    ctx.strokeRect(8, 8, 128, 22);
    ctx.fillStyle = '#ff3864';
    ctx.beginPath();
    ctx.arc(19, 19, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2e6d0';
    ctx.font = 'bold 10px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(isDeadNow ? 'FATAL BLOW' : 'DEATH REPLAY', 29, 22.5);

    // Top-right relative countdown (-4.2s -> 0.0s)
    const relTime = Math.min(0, this.playheadSec - this.replay.durationSec);
    ctx.fillStyle = 'rgba(14, 10, 16, 0.8)';
    ctx.fillRect(w - 78, 8, 70, 22);
    ctx.fillStyle = isDeadNow ? '#ff5c7c' : '#ffd166';
    ctx.font = 'bold 11px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(isDeadNow ? '☠ 0.0s' : `${relTime.toFixed(1)}s`, w - 14, 23);

    // Bottom legend
    ctx.fillStyle = 'rgba(223, 214, 195, 0.72)';
    ctx.font = '10px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`● You   ● Horde   ● Foes   ☠ ${this.replay.killerLabel}`, 10, h - 10);
  }
}
