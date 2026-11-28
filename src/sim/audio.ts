/**
 * Procedural dark-fantasy Web Audio SFX + atmospheric Diablo II-inspired background music.
 */
export type MusicMood = 'title' | 'battle' | 'boss';

class SoundEngine {
  private ctx: AudioContext | null = null;
  public muted = false;
  public musicMuted = false;

  // Background music scheduler state
  private musicGain: GainNode | null = null;
  private musicTimer: number | null = null;
  private musicMood: MusicMood = 'title';
  private musicStep = 0;
  private musicStarted = false;

  // D-minor / Phrygian dark gothic chord roots & arpeggio notes (Hz)
  private readonly chords: Array<{ bass: number; notes: number[] }> = [
    { bass: 73.42, notes: [146.83, 174.61, 220.0, 293.66, 220.0, 174.61] }, // Dm
    { bass: 58.27, notes: [116.54, 146.83, 174.61, 233.08, 174.61, 146.83] }, // Bb
    { bass: 65.41, notes: [130.81, 155.56, 196.0, 261.63, 196.0, 155.56] }, // Cm / dark shift
    { bass: 55.0, notes: [110.0, 138.59, 164.81, 220.0, 164.81, 138.59] }, // A major dominant
  ];

  private ensureContext(): AudioContext | null {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public unlockAndStartMusic(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (!this.musicGain) {
      this.musicGain = ctx.createGain();
      this.musicGain.gain.value = this.muted || this.musicMuted ? 0 : 0.24;
      this.musicGain.connect(ctx.destination);
    }
    if (!this.musicStarted) {
      this.musicStarted = true;
      this.scheduleMusicLoop();
    }
  }

  public setMusicMood(mood: MusicMood): void {
    this.musicMood = mood;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    this.updateMusicGain();
    return this.muted;
  }

  public toggleMusic(): boolean {
    this.musicMuted = !this.musicMuted;
    this.updateMusicGain();
    return this.musicMuted;
  }

  private updateMusicGain(): void {
    if (this.musicGain && this.ctx) {
      const target = this.muted || this.musicMuted ? 0 : 0.24;
      this.musicGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
    }
  }

  private scheduleMusicLoop(): void {
    if (this.musicTimer !== null) return;
    const tick = (): void => {
      if (this.ctx && this.musicGain && !this.muted && !this.musicMuted && this.ctx.state === 'running') {
        this.playMusicBeat(this.ctx, this.musicGain);
      }
      const intervalMs =
        this.musicMood === 'boss' ? 310 : this.musicMood === 'battle' ? 400 : 520;
      this.musicTimer = window.setTimeout(tick, intervalMs);
    };
    tick();
  }

  private playMusicBeat(ctx: AudioContext, dest: GainNode): void {
    const now = ctx.currentTime;
    const step = this.musicStep++;
    const chordIdx = Math.floor(step / 6) % this.chords.length;
    const chord = this.chords[chordIdx];
    const sub = step % 6;

    // 1. Deep bowed cello / gothic organ drone on chord downbeat
    if (sub === 0) {
      const dur = this.musicMood === 'boss' ? 1.9 : 2.6;
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc2.type = 'triangle';
      osc.frequency.setValueAtTime(chord.bass, now);
      osc2.frequency.setValueAtTime(chord.bass * 1.5, now); // Dark fifth drone

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(this.musicMood === 'boss' ? 420 : 280, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain).connect(dest);
      osc.start(now);
      osc2.start(now);
      osc.stop(now + dur + 0.05);
      osc2.stop(now + dur + 0.05);
    }

    // 2. Haunting dark-fantasy plucked lute/harp arpeggio
    const arpNote = chord.notes[sub % chord.notes.length];
    const octaveShift = this.musicMood === 'boss' && sub === 3 ? 2 : 1;
    const pluck = ctx.createOscillator();
    const pFilter = ctx.createBiquadFilter();
    const pGain = ctx.createGain();
    pluck.type = 'triangle';
    pluck.frequency.setValueAtTime(arpNote * octaveShift, now);
    pFilter.type = 'lowpass';
    pFilter.frequency.setValueAtTime(1150, now);
    pFilter.frequency.exponentialRampToValueAtTime(320, now + 0.5);

    pGain.gain.setValueAtTime(0.001, now);
    pGain.gain.linearRampToValueAtTime(this.musicMood === 'title' ? 0.14 : 0.16, now + 0.015);
    pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

    pluck.connect(pFilter).connect(pGain).connect(dest);
    pluck.start(now);
    pluck.stop(now + 0.58);

    // 3. Subtle war-drum heartbeat pulse in battle & boss fights
    if (this.musicMood !== 'title' && (sub === 0 || sub === 3 || (this.musicMood === 'boss' && sub === 5))) {
      const drum = ctx.createOscillator();
      const dGain = ctx.createGain();
      drum.type = 'sine';
      drum.frequency.setValueAtTime(sub === 0 ? 92 : 76, now);
      drum.frequency.exponentialRampToValueAtTime(34, now + 0.16);
      const vol = this.musicMood === 'boss' ? 0.32 : 0.2;
      dGain.gain.setValueAtTime(vol, now);
      dGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      drum.connect(dGain).connect(dest);
      drum.start(now);
      drum.stop(now + 0.2);
    }
  }

  public playMissile(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(175, now + 0.13);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  public playTeleport(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.12);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.22);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playAscension(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.noiseBurst(ctx, 1.1, 650, 0.12);
    const now = ctx.currentTime;
    [146.83, 220, 293.66, 369.99, 440, 587.33].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1100;
      osc.frequency.setValueAtTime(f, now + i * 0.14);
      gain.gain.setValueAtTime(0.001, now + i * 0.14);
      gain.gain.linearRampToValueAtTime(0.065, now + i * 0.14 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 1.15);
      osc.connect(filter).connect(gain).connect(ctx.destination);
      osc.start(now + i * 0.14);
      osc.stop(now + i * 0.14 + 1.2);
    });
  }

  public playFirestorm(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.noiseBurst(ctx, 0.36, 380, 0.16);
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.35);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.38);
  }

  public playFrostNova(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [880, 1180, 1480].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.03);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.65, now + 0.3 + i * 0.03);
      gain.gain.setValueAtTime(0.05, now + i * 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32 + i * 0.03);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + i * 0.03);
      osc.stop(now + 0.34 + i * 0.03);
    });
  }

  public playLightning(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.noiseBurst(ctx, 0.18, 2200, 0.11);
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.16);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  public playBoneShield(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [220, 330, 440].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.04);
      gain.gain.setValueAtTime(0.07, now + idx * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25 + idx * 0.04);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + idx * 0.04);
      osc.stop(now + 0.27 + idx * 0.04);
    });
  }

  public playRaiseSkeleton(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.18);
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  public playCorpseExplosion(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.noiseBurst(ctx, 0.28, 500, 0.17);
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.25);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  public playHit(heavy = false): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = heavy ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(heavy ? 120 : 210, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.07);
    gain.gain.setValueAtTime(heavy ? 0.07 : 0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  public playBossHorn(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [110, 165].forEach((f) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.linearRampToValueAtTime(f * 0.92, now + 0.85);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.08, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.92);
    });
  }

  public playVictory(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [220, 277.18, 329.63, 440].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + i * 0.11);
      gain.gain.setValueAtTime(0.08, now + i * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.11 + 0.45);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + i * 0.11);
      osc.stop(now + i * 0.11 + 0.48);
    });
  }

  private noiseBurst(ctx: AudioContext, duration: number, cutoffHz: number, volume: number): void {
    const sampleCount = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cutoffHz;

    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start(now);
  }
}

export const sound = new SoundEngine();
