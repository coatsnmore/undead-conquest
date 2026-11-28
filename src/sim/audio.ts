import type { TownTheme } from '../types';

/**
 * Procedural dark-fantasy Web Audio SFX + theme-aware & intensity-stepping background music:
 * - Intensity tiers: title -> battle -> miniboss -> boss (progressively faster tempo & richer beat)
 * - Town-themed instruments:
 *   * Forest: Tribal / woodland tom drums & woodblock percussion
 *   * Mountain: Resonant alpine brass/war-horn fifth drones & echoing rocky tom accents
 *   * Fire: Overdriven WaveShaper distorted guitar power chords
 *   * Neutral Village: Medieval brass trumpet fanfare calls
 *   * Ice: Shimmering crystalline celesta / bell idle winter melody
 *   * Magic Temple: Ethereal shimmering choir pads & harmonic overtones
 *   * Lightning / Omni: Storm pulse synth + layered multi-instrument climax
 */
export type MusicMood = 'title' | 'battle' | 'miniboss' | 'boss';

class SoundEngine {
  private ctx: AudioContext | null = null;
  public muted = false;
  public musicMuted = false;

  private musicGain: GainNode | null = null;
  private distortionCurve: Float32Array<ArrayBuffer> | null = null;
  private musicTimer: number | null = null;
  private musicMood: MusicMood = 'title';
  private musicTheme: TownTheme | 'default' = 'default';
  private musicStep = 0;
  private musicStarted = false;

  // D-minor / Phrygian dark gothic chord roots & melodies (Hz)
  private readonly chords: Array<{ bass: number; notes: number[]; lead: number[] }> = [
    {
      bass: 73.42, // D2
      notes: [146.83, 174.61, 220.0, 293.66, 220.0, 174.61],
      lead: [293.66, 349.23, 440.0, 329.63, 293.66, 220.0],
    },
    {
      bass: 58.27, // Bb1
      notes: [116.54, 146.83, 174.61, 233.08, 174.61, 146.83],
      lead: [233.08, 293.66, 349.23, 293.66, 233.08, 174.61],
    },
    {
      bass: 65.41, // C2
      notes: [130.81, 155.56, 196.0, 261.63, 196.0, 155.56],
      lead: [261.63, 311.13, 392.0, 349.23, 311.13, 261.63],
    },
    {
      bass: 55.0, // A1
      notes: [110.0, 138.59, 164.81, 220.0, 164.81, 138.59],
      lead: [220.0, 277.18, 329.63, 440.0, 329.63, 277.18],
    },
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

  private getDistortionCurve(): Float32Array<ArrayBuffer> {
    if (this.distortionCurve) return this.distortionCurve;
    const samples = 256;
    const curve = new Float32Array(new ArrayBuffer(samples * 4));
    const k = 38;
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + k) * x * 20 * (Math.PI / 180)) / (Math.PI + k * Math.abs(x));
    }
    this.distortionCurve = curve;
    return curve;
  }

  public unlockAndStartMusic(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (!this.musicGain) {
      this.musicGain = ctx.createGain();
      this.musicGain.gain.value = this.muted || this.musicMuted ? 0 : 0.25;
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

  public setMusicTheme(theme: TownTheme | 'default'): void {
    this.musicTheme = theme;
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
      const target = this.muted || this.musicMuted ? 0 : 0.25;
      this.musicGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
    }
  }

  private scheduleMusicLoop(): void {
    if (this.musicTimer !== null) return;
    const tick = (): void => {
      if (
        this.ctx &&
        this.musicGain &&
        !this.muted &&
        !this.musicMuted &&
        this.ctx.state === 'running'
      ) {
        this.playMusicBeat(this.ctx, this.musicGain);
      }
      // Step up the beat noticeably across Title -> Battle -> Mini-Boss -> Boss!
      const intervalMs =
        this.musicMood === 'boss'
          ? 235
          : this.musicMood === 'miniboss'
            ? 285
            : this.musicMood === 'battle'
              ? 355
              : 500;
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
    const mood = this.musicMood;
    const theme = this.musicTheme;

    // 1. Foundation bass drone on downbeat (present in all themes, punchier in mini-boss & boss)
    if (sub === 0 || (mood === 'boss' && sub === 3)) {
      const dur = mood === 'boss' ? 0.95 : mood === 'miniboss' ? 1.5 : 2.2;
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc2.type = 'triangle';
      osc.frequency.setValueAtTime(chord.bass, now);
      osc2.frequency.setValueAtTime(chord.bass * 1.5, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(mood === 'boss' ? 460 : mood === 'miniboss' ? 350 : 260, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(mood === 'title' ? 0.16 : 0.2, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain).connect(dest);
      osc.start(now);
      osc2.start(now);
      osc.stop(now + dur + 0.04);
      osc2.stop(now + dur + 0.04);
    }

    // 2. Stepped percussion bed (battle -> miniboss -> boss step up the beat!)
    if (mood !== 'title') {
      const hitKick =
        sub === 0 ||
        sub === 3 ||
        (mood === 'miniboss' && sub === 4) ||
        (mood === 'boss' && (sub === 2 || sub === 5));
      if (hitKick) {
        const drum = ctx.createOscillator();
        const dGain = ctx.createGain();
        drum.type = 'sine';
        drum.frequency.setValueAtTime(sub === 0 ? 102 : 82, now);
        drum.frequency.exponentialRampToValueAtTime(34, now + 0.14);
        const vol = mood === 'boss' ? 0.34 : mood === 'miniboss' ? 0.26 : 0.18;
        dGain.gain.setValueAtTime(vol, now);
        dGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        drum.connect(dGain).connect(dest);
        drum.start(now);
        drum.stop(now + 0.18);
      }

      // Crisp snare/hi-hat pulse on mini-boss & boss fights to step up intensity!
      if ((mood === 'miniboss' && sub === 3) || (mood === 'boss' && (sub === 1 || sub === 3 || sub === 5))) {
        this.playPercTick(ctx, dest, mood === 'boss' && sub === 3 ? 1900 : 3400, 0.055, 0.075);
      }
    }

    // 3. Town-Themed Signature Instrumentation!
    if (mood === 'title' || theme === 'default') {
      this.playPluckArp(ctx, dest, chord.notes[sub % chord.notes.length], 0.13);
      return;
    }

    if (theme === 'forest') {
      // FOREST: Tribal woodland tom drums & hollow wood-percussion groove!
      const tomFreqs = [138, 172, 122, 198, 155, 118];
      if (sub !== 1 || mood !== 'battle') {
        const tom = ctx.createOscillator();
        const tGain = ctx.createGain();
        tom.type = 'triangle';
        const f = tomFreqs[sub % tomFreqs.length];
        tom.frequency.setValueAtTime(f * 1.25, now);
        tom.frequency.exponentialRampToValueAtTime(f * 0.72, now + 0.14);
        tGain.gain.setValueAtTime(mood === 'boss' ? 0.24 : 0.18, now);
        tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
        tom.connect(tGain).connect(dest);
        tom.start(now);
        tom.stop(now + 0.19);
      }
      if (sub === 2 || sub === 5) {
        this.playPluckArp(ctx, dest, chord.notes[sub], 0.1);
      }
    } else if (theme === 'mountain') {
      // MOUNTAIN: Resonant alpine brass/war-horn fifth drones + deep echoing rocky tom accents!
      if (sub === 0 || (mood !== 'battle' && sub === 3)) {
        this.playMountainHorn(
          ctx,
          dest,
          chord.bass * 2,
          mood === 'boss' ? 0.72 : 1.05,
          mood === 'boss' ? 0.13 : 0.105
        );
      }
      if (sub === 0 || sub === 2 || sub === 4 || (mood !== 'battle' && sub === 5)) {
        const rockFreqs = [96, 118, 84, 108, 92, 78];
        this.playRockyTom(
          ctx,
          dest,
          rockFreqs[sub % rockFreqs.length],
          mood === 'boss' ? 0.24 : 0.18,
          0.16
        );
      }
      if (sub === 3) {
        this.playPluckArp(ctx, dest, chord.lead[sub % chord.lead.length] * 0.5, 0.085);
      }
    } else if (theme === 'fire') {
      // FIRE: Distorted electric guitar power-chord chugs!
      const strum =
        sub === 0 || sub === 2 || sub === 3 || (mood !== 'battle' && (sub === 4 || sub === 5));
      if (strum) {
        this.playDistortedGuitarChord(
          ctx,
          dest,
          chord.bass * 2,
          mood === 'boss' ? 0.22 : 0.28,
          mood === 'boss' ? 0.12 : 0.095
        );
      }
    } else if (theme === 'neutral') {
      // NEUTRAL VILLAGE: Medieval brass trumpet fanfare calls!
      if (sub === 0 || sub === 2 || sub === 4 || (mood === 'boss' && sub === 5)) {
        const note = chord.lead[sub % chord.lead.length];
        this.playTrumpetNote(ctx, dest, note, sub === 0 ? 0.42 : 0.26, 0.11);
      }
      this.playPluckArp(ctx, dest, chord.notes[sub], 0.08);
    } else if (theme === 'ice') {
      // ICE: Delicate, haunting crystalline idle winter melody (high celesta/bell chimes + echo)
      const note = chord.lead[sub % chord.lead.length] * 2;
      this.playIceBell(ctx, dest, note, 0.11);
      if (sub % 2 === 0) {
        // Soft shimmering echo a beat offset
        this.playIceBell(ctx, dest, note * 1.5, 0.05, 0.14);
      }
    } else if (theme === 'temple') {
      // ARCANE TEMPLE: Ethereal shimmering choir pads & mystic overtones
      if (sub === 0 || sub === 3) {
        this.playEtherealPad(ctx, dest, chord.notes[sub % chord.notes.length] * 2, 1.45, 0.09);
      }
      if (sub === 2 || sub === 5) {
        this.playIceBell(ctx, dest, chord.lead[sub] * 1.5, 0.075);
      }
    } else if (theme === 'lightning') {
      // STORM: Energetic electric synth arpeggio + crisp storm pulses
      const note = chord.notes[sub] * (mood === 'boss' && sub % 2 === 1 ? 2 : 1);
      this.playPluckArp(ctx, dest, note, 0.14, 'sawtooth');
      if (sub === 1 || sub === 4) {
        this.playPercTick(ctx, dest, 4200, 0.04, 0.06);
      }
    } else if (theme === 'omni') {
      // OMNI LEVEL 10 FINALE: Distorted power chords + trumpet lead + ethereal shimmer!
      if (sub === 0 || sub === 3) {
        this.playDistortedGuitarChord(ctx, dest, chord.bass * 2, 0.25, 0.1);
        this.playEtherealPad(ctx, dest, chord.notes[sub] * 2, 1.1, 0.07);
      }
      if (sub === 0 || sub === 2 || sub === 4) {
        this.playTrumpetNote(ctx, dest, chord.lead[sub], 0.28, 0.1);
      }
    }
  }

  private playPluckArp(
    ctx: AudioContext,
    dest: GainNode,
    freq: number,
    vol: number,
    wave: OscillatorType = 'triangle'
  ): void {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1150, now);
    filter.frequency.exponentialRampToValueAtTime(300, now + 0.45);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    osc.connect(filter).connect(gain).connect(dest);
    osc.start(now);
    osc.stop(now + 0.52);
  }

  private playDistortedGuitarChord(
    ctx: AudioContext,
    dest: GainNode,
    rootFreq: number,
    duration: number,
    vol: number
  ): void {
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(rootFreq, now);
    osc2.frequency.setValueAtTime(rootFreq * 1.498, now); // Power-chord fifth!

    const shaper = ctx.createWaveShaper();
    shaper.curve = this.getDistortionCurve();
    shaper.oversample = '2x';

    const cabFilter = ctx.createBiquadFilter();
    cabFilter.type = 'lowpass';
    cabFilter.frequency.setValueAtTime(1450, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc1.connect(shaper);
    osc2.connect(shaper);
    shaper.connect(cabFilter).connect(gain).connect(dest);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.03);
    osc2.stop(now + duration + 0.03);
  }

  private playTrumpetNote(
    ctx: AudioContext,
    dest: GainNode,
    freq: number,
    duration: number,
    vol: number
  ): void {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const vib = ctx.createOscillator();
    const vibGain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, now);
    vib.frequency.setValueAtTime(5.5, now);
    vibGain.gain.setValueAtTime(3.2, now);
    vib.connect(vibGain).connect(osc.frequency);

    const brassFilter = ctx.createBiquadFilter();
    brassFilter.type = 'bandpass';
    brassFilter.frequency.setValueAtTime(freq * 2.4, now);
    brassFilter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.045);
    gain.gain.setValueAtTime(vol * 0.88, now + duration * 0.65);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(brassFilter).connect(gain).connect(dest);
    osc.start(now);
    vib.start(now);
    osc.stop(now + duration + 0.03);
    vib.stop(now + duration + 0.03);
  }

  private playIceBell(
    ctx: AudioContext,
    dest: GainNode,
    freq: number,
    vol: number,
    delaySec = 0
  ): void {
    const t0 = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    overtone.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t0);
    overtone.frequency.setValueAtTime(freq * 2.0, t0);

    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.72);

    const overGain = ctx.createGain();
    overGain.gain.value = 0.25;
    overtone.connect(overGain).connect(gain);
    osc.connect(gain).connect(dest);
    osc.start(t0);
    overtone.start(t0);
    osc.stop(t0 + 0.75);
    overtone.stop(t0 + 0.75);
  }

  private playEtherealPad(
    ctx: AudioContext,
    dest: GainNode,
    freq: number,
    duration: number,
    vol: number
  ): void {
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 1.006, now); // Shimmering chorus detune!

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.linearRampToValueAtTime(1600, now + duration * 0.5);
    filter.frequency.linearRampToValueAtTime(750, now + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + duration * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain).connect(dest);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.04);
    osc2.stop(now + duration + 0.04);
  }

  private playMountainHorn(
    ctx: AudioContext,
    dest: GainNode,
    rootFreq: number,
    duration: number,
    vol: number
  ): void {
    const scheduleVoice = (delaySec: number, gainScale: number): void => {
      const t0 = ctx.currentTime + delaySec;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(rootFreq, t0);
      osc2.frequency.setValueAtTime(rootFreq * 1.498, t0); // Open alpine fifth drone

      const brassFilter = ctx.createBiquadFilter();
      brassFilter.type = 'lowpass';
      brassFilter.frequency.setValueAtTime(rootFreq * 3.8, t0);
      brassFilter.frequency.linearRampToValueAtTime(rootFreq * 5.2, t0 + duration * 0.35);
      brassFilter.frequency.exponentialRampToValueAtTime(rootFreq * 2.2, t0 + duration);
      brassFilter.Q.value = 1.8;

      const gain = ctx.createGain();
      const peak = vol * gainScale;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(peak, t0 + 0.09);
      gain.gain.setValueAtTime(peak * 0.85, t0 + duration * 0.55);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);

      osc1.connect(brassFilter);
      osc2.connect(brassFilter);
      brassFilter.connect(gain).connect(dest);
      osc1.start(t0);
      osc2.start(t0);
      osc1.stop(t0 + duration + 0.04);
      osc2.stop(t0 + duration + 0.04);
    };

    scheduleVoice(0, 1);
    scheduleVoice(0.18, 0.34); // Canyon echo tail
  }

  private playRockyTom(
    ctx: AudioContext,
    dest: GainNode,
    freq: number,
    vol: number,
    echoDelaySec: number
  ): void {
    const strike = (delaySec: number, gainScale: number): void => {
      const t0 = ctx.currentTime + delaySec;
      const tom = ctx.createOscillator();
      const tGain = ctx.createGain();
      tom.type = 'triangle';
      tom.frequency.setValueAtTime(freq * 1.38, t0);
      tom.frequency.exponentialRampToValueAtTime(freq * 0.56, t0 + 0.19);
      tGain.gain.setValueAtTime(vol * gainScale, t0);
      tGain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22);
      tom.connect(tGain).connect(dest);
      tom.start(t0);
      tom.stop(t0 + 0.24);
    };

    strike(0, 1);
    strike(echoDelaySec, 0.36);
  }

  private playPercTick(
    ctx: AudioContext,
    dest: GainNode,
    hpFreq: number,
    duration: number,
    vol: number
  ): void {
    const sampleCount = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / sampleCount);
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = hpFreq;
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    source.connect(filter).connect(gain).connect(dest);
    source.start(now);
  }

  public playBearRoar(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.noiseBurst(ctx, 0.55, 420, 0.15);
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.linearRampToValueAtTime(78, now + 0.52);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.57);
  }

  public playCoin(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [987.77, 1318.51].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.06);
      gain.gain.setValueAtTime(0.07, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.22);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.24);
    });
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

  public playDragonIntrusion(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Deep menacing sub-bass drop
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(86, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + 0.92);
    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.22, now + 0.08);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.96);
    sub.connect(subGain).connect(ctx.destination);
    sub.start(now);
    sub.stop(now + 1.0);

    // 2. Roaring filtered noise sweep
    const roarDur = 0.88;
    const sampleCount = Math.floor(ctx.sampleRate * roarDur);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      const env = Math.sin((i / sampleCount) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const roarFilter = ctx.createBiquadFilter();
    roarFilter.type = 'bandpass';
    roarFilter.Q.value = 1.4;
    roarFilter.frequency.setValueAtTime(240, now);
    roarFilter.frequency.exponentialRampToValueAtTime(880, now + 0.28);
    roarFilter.frequency.exponentialRampToValueAtTime(210, now + roarDur);
    const roarGain = ctx.createGain();
    roarGain.gain.setValueAtTime(0.001, now);
    roarGain.gain.linearRampToValueAtTime(0.2, now + 0.14);
    roarGain.gain.exponentialRampToValueAtTime(0.001, now + roarDur);
    noise.connect(roarFilter).connect(roarGain).connect(ctx.destination);
    noise.start(now);

    // 3. Brassy war-horn burst (fifth interval)
    [92.5, 138.59].forEach((f) => {
      const horn = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      horn.type = 'sawtooth';
      horn.frequency.setValueAtTime(f, now + 0.08);
      horn.frequency.linearRampToValueAtTime(f * 0.94, now + 0.95);
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(f * 3.1, now + 0.08);
      filter.Q.value = 1.7;
      gain.gain.setValueAtTime(0.001, now + 0.08);
      gain.gain.linearRampToValueAtTime(0.095, now + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.98);
      horn.connect(filter).connect(gain).connect(ctx.destination);
      horn.start(now + 0.08);
      horn.stop(now + 1.02);
    });
  }

  public playUprising(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Eerie descending dissonant tritone dark-magic chord (A4 / Eb4 / A3 / Eb3)
    const tones = [440, 311.13, 220, 155.56];
    tones.forEach((f, idx) => {
      const t0 = now + idx * 0.055;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, t0);
      osc.frequency.exponentialRampToValueAtTime(f * 0.78, t0 + 0.72);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1450, t0);
      filter.frequency.exponentialRampToValueAtTime(280, t0 + 0.72);
      filter.Q.value = 3.2;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.07, t0 + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.76);
      osc.connect(filter).connect(gain).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.8);
    });

    // 2. Crackling dark-arcane static pulses
    [0.02, 0.14, 0.27, 0.43].forEach((offset, i) => {
      const dur = 0.065;
      const sampleCount = Math.floor(ctx.sampleRate * dur);
      const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let s = 0; s < sampleCount; s++) {
        data[s] = (Math.random() * 2 - 1) * (1 - s / sampleCount);
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1800 + i * 450;
      const g = ctx.createGain();
      const t0 = now + offset;
      g.gain.setValueAtTime(0.085, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      src.connect(hp).connect(g).connect(ctx.destination);
      src.start(t0);
    });
  }

  public playSquirrelChitter(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Quick playful-yet-fierce high-pitched staccato woodland chitter burst
    const chirps = [
      { delay: 0.0, fStart: 1520, fPeak: 2380, fEnd: 1380 },
      { delay: 0.055, fStart: 1740, fPeak: 2620, fEnd: 1490 },
      { delay: 0.105, fStart: 1460, fPeak: 2240, fEnd: 1290 },
      { delay: 0.165, fStart: 1880, fPeak: 2780, fEnd: 1620 },
      { delay: 0.215, fStart: 1650, fPeak: 2450, fEnd: 1350 },
      { delay: 0.27, fStart: 1960, fPeak: 2860, fEnd: 1540 },
    ];
    for (const c of chirps) {
      const t0 = now + c.delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(c.fStart, t0);
      osc.frequency.exponentialRampToValueAtTime(c.fPeak, t0 + 0.018);
      osc.frequency.exponentialRampToValueAtTime(c.fEnd, t0 + 0.044);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.075, t0 + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.048);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.052);
    }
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
