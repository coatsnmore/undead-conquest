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
export type MusicMood = 'title' | 'battle' | 'miniboss' | 'boss' | 'heroic';
export type MusicThemeId = TownTheme | 'default' | 'squirrel_king';

/**
 * Audio mix profile for non-player horde/minion/mage spells:
 * Low-pass filtered (dulled) + heavily attenuated + throttled so mage/horde volleys
 * stay atmospheric without drowning out the player's own spells or background music.
 */
export const HORDE_SFX_PROFILE = {
  hordeGainScale: 0.28,
  mageGainScale: 0.16,
  lowpassHz: 720,
  mageLowpassHz: 580,
  minThrottleMs: 130,
  mageThrottleMs: 175,
} as const;

export interface BossMusicTrackDef {
  id: MusicThemeId;
  title: string;
  bossLabel: string;
  icon: string;
  elementClass: string;
  color: string;
  instruments: string;
  defaultMood: MusicMood;
}

export const BOSS_MUSIC_TRACKS: readonly BossMusicTrackDef[] = [
  {
    id: 'fire',
    title: 'Infernal Throne',
    bossLabel: 'Fire King & Cinder Wyrm',
    icon: '🔥',
    elementClass: 'el-font-fire',
    color: '#ff7b29',
    instruments: 'Distorted guitar power chords, war drums & blazing brass trumpet solos',
    defaultMood: 'boss',
  },
  {
    id: 'ice',
    title: 'Absolute Winter',
    bossLabel: 'Ice King & Frost Wyrm',
    icon: '❄',
    elementClass: 'el-font-ice',
    color: '#6ec9f0',
    instruments: 'Crystalline celesta, glass-harp frost melodies, cascading icicle chimes & glacial wind pads',
    defaultMood: 'boss',
  },
  {
    id: 'lightning',
    title: 'Tempest Sovereign',
    bossLabel: 'Storm King & Storm Wyrm',
    icon: '⚡',
    elementClass: 'el-font-lightning',
    color: '#c094ff',
    instruments: 'High-voltage storm arpeggios, thunder pulses & soaring trumpet solos',
    defaultMood: 'boss',
  },
  {
    id: 'omni',
    title: 'Crown of Ten Realms',
    bossLabel: 'Aurelius, The Omniking (Final Boss)',
    icon: '👑',
    elementClass: 'el-font-gold',
    color: '#ffe07a',
    instruments: 'Power chords, ethereal choir, multi-melody fanfares & grand trumpet solos',
    defaultMood: 'boss',
  },
  {
    id: 'temple',
    title: 'Sanctum of Betrayal',
    bossLabel: 'Rare Temple Archmage · Uprising',
    icon: '⛩',
    elementClass: 'el-font-arcane',
    color: '#df78ff',
    instruments: 'Shimmering ethereal choir pads & mystic bells',
    defaultMood: 'boss',
  },
  {
    id: 'forest',
    title: 'Frenzy of the Canopy',
    bossLabel: 'Bear King, Raccoon King & Dire Bear',
    icon: '🌲',
    elementClass: 'el-font-forest',
    color: '#78e08f',
    instruments: 'Tribal woodland tom drums & dark pluck rhythm',
    defaultMood: 'boss',
  },
  {
    id: 'squirrel_king',
    title: 'March of the Acorn Monarch',
    bossLabel: 'Squirrel King · Canopy Sovereign',
    icon: '🐿',
    elementClass: 'el-font-gold',
    color: '#ffd166',
    instruments: 'Frantic woodland piccolo-fiddle trills, bounding acorn marimba, war-bear drums & golden brass stabs',
    defaultMood: 'boss',
  },
  {
    id: 'mountain',
    title: 'Highland War-Horn',
    bossLabel: 'Mountain Warden & Flying Demons',
    icon: '⛰',
    elementClass: 'el-font-ice',
    color: '#a8c2d6',
    instruments: 'Alpine brass fifth drones & echoing stone toms',
    defaultMood: 'boss',
  },
  {
    id: 'cave',
    title: 'Echoes of the Goblin Depths',
    bossLabel: 'Goblin King & Cave Ogre',
    icon: '🕳',
    elementClass: 'el-font-gold',
    color: '#d9a441',
    instruments: 'Echoing cavern marimba, subterranean stalactite drips & hollow cave drums',
    defaultMood: 'boss',
  },
  {
    id: 'plains',
    title: 'Roar of the Dust Bowl',
    bossLabel: 'Lion King & Savanna Pride',
    icon: '🦁',
    elementClass: 'el-font-gold',
    color: '#f2c86b',
    instruments: 'Thundering savanna war-toms, wind-swept horn calls & tribal marimba pulses',
    defaultMood: 'boss',
  },
  {
    id: 'neutral',
    title: 'Citadel Call to Arms',
    bossLabel: 'Town Champion & Royal Bounty Hunter',
    icon: '🎺',
    elementClass: 'el-font-gold',
    color: '#d4be98',
    instruments: 'Medieval brass trumpet fanfare & war percussion',
    defaultMood: 'boss',
  },
  {
    id: 'default',
    title: 'Crypt of the Necromancer',
    bossLabel: 'Main Theme & Rival Necromancer',
    icon: '💀',
    elementClass: 'el-font-necro',
    color: '#62e688',
    instruments: 'Gothic D-minor bass drone & eerie synth arpeggio',
    defaultMood: 'boss',
  },
];

export interface AudioSettingsSnapshot {
  musicVolume: number; // 0..1
  sfxVolume: number; // 0..1
  hordeSfxVolume: number; // 0..1
  musicMuted: boolean;
  muted: boolean;
}

export const DEFAULT_AUDIO_SETTINGS: Readonly<AudioSettingsSnapshot> = {
  musicVolume: 0.75,
  sfxVolume: 0.85,
  hordeSfxVolume: 0.65,
  musicMuted: false,
  muted: false,
};

export function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return 0.75;
  return Math.max(0, Math.min(1, Math.round(value * 100) / 100));
}

export type KingThemeId = 'fire' | 'ice' | 'lightning' | 'omni';

export interface KingMelodyNote {
  freq: number;
  durSteps: number;
  solo: boolean;
  accent?: boolean;
  bend?: boolean;
}

export interface KingMusicSection {
  name: string;
  isTrumpetSolo: boolean;
  /** 24-step (4 bars x 6 beats) phrase aligned to Dm -> Bb -> Cm -> A harmonic minor */
  steps: ReadonlyArray<KingMelodyNote | null>;
}

// D minor / D harmonic minor concert frequencies (Hz) for King melodies & brass trumpet solos
const N = {
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  Cs4: 277.18,
  D4: 293.66,
  Eb4: 311.13,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  Cs5: 554.37,
  D5: 587.33,
  Eb5: 622.25,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
} as const;

const nt = (
  freq: number,
  durSteps = 1.5,
  solo = false,
  accent = false,
  bend = false
): KingMelodyNote => ({ freq, durSteps, solo, accent, bend });

/**
 * Multi-section symphonic boss melodies & expressive brass trumpet solos for every King
 * (Fire King, Ice King, Storm King, and Level 10 Omniking).
 * Each King cycles across 4 distinct 24-step sections (96 steps total):
 *   0: Royal Fanfare Melody A
 *   1: Elemental Counter-Melody B
 *   2: Expressive Brass Trumpet Solo I
 *   3: High-Register Sovereign Trumpet Solo II (Climax)
 */
export const KING_MUSIC_SECTIONS: Readonly<Record<KingThemeId, readonly KingMusicSection[]>> = {
  fire: [
    {
      name: 'Infernal March',
      isTrumpetSolo: false,
      steps: [
        nt(N.D4, 2, false, true), null, nt(N.F4, 1), nt(N.A4, 2, false, true), null, nt(N.G4, 1),
        nt(N.F4, 2), null, nt(N.D4, 1), nt(N.Bb3, 2), null, nt(N.D4, 1),
        nt(N.C4, 2), null, nt(N.Eb4, 1), nt(N.G4, 2, false, true), null, nt(N.F4, 1),
        nt(N.E4, 2, false, true), null, nt(N.Cs4, 1), nt(N.A4, 3, false, true), null, null,
      ],
    },
    {
      name: 'Cinder Counter-Melody',
      isTrumpetSolo: false,
      steps: [
        nt(N.A4, 1.5, false, true), nt(N.F4, 1), nt(N.D4, 1.5), nt(N.A4, 1.5), nt(N.Bb4, 1), nt(N.A4, 1),
        nt(N.F4, 2), null, nt(N.D4, 1.5), nt(N.F4, 1.5), nt(N.G4, 1), nt(N.F4, 1),
        nt(N.G4, 2, false, true), null, nt(N.Eb4, 1.5), nt(N.C5, 2, false, true), null, nt(N.G4, 1),
        nt(N.A4, 1.5, false, true), nt(N.G4, 1), nt(N.E4, 1.5), nt(N.Cs5, 2.5, false, true), null, null,
      ],
    },
    {
      name: 'Flame Sovereign Trumpet Solo I',
      isTrumpetSolo: true,
      steps: [
        nt(N.D5, 2.2, true, true, true), null, nt(N.F5, 1.1, true), nt(N.E5, 1.2, true), nt(N.D5, 1.1, true), nt(N.A4, 1.2, true),
        nt(N.Bb4, 2.2, true, true, true), null, nt(N.D5, 1.2, true), nt(N.F5, 2.0, true, true), null, nt(N.D5, 1.0, true),
        nt(N.Eb5, 1.6, true, true), nt(N.D5, 1.0, true), nt(N.C5, 1.2, true), nt(N.G5, 2.2, true, true, true), null, nt(N.F5, 1.0, true),
        nt(N.E5, 1.6, true, true), nt(N.Cs5, 1.2, true), nt(N.A4, 1.2, true), nt(N.E5, 2.8, true, true, true), null, null,
      ],
    },
    {
      name: 'Cataclysm Trumpet Solo II',
      isTrumpetSolo: true,
      steps: [
        nt(N.A4, 1.0, true), nt(N.D5, 1.2, true, true), nt(N.F5, 1.6, true, true, true), nt(N.A5, 2.4, true, true, true), null, nt(N.G5, 1.0, true),
        nt(N.F5, 1.5, true, true), nt(N.D5, 1.2, true), nt(N.Bb4, 1.4, true), nt(N.F5, 2.2, true, true, true), null, nt(N.D5, 1.0, true),
        nt(N.G5, 1.8, true, true, true), null, nt(N.F5, 1.1, true), nt(N.Eb5, 1.2, true), nt(N.D5, 1.1, true), nt(N.C5, 1.2, true),
        nt(N.Cs5, 1.8, true, true, true), null, nt(N.E5, 1.2, true, true), nt(N.A5, 3.0, true, true, true), null, null,
      ],
    },
  ],
  ice: [
    {
      name: 'Glacier Coronation',
      isTrumpetSolo: false,
      steps: [
        nt(N.A4, 1.8, false, true), nt(N.C5, 1.0), nt(N.D5, 1.5, false, true), nt(N.F5, 1.4), nt(N.E5, 1.1), nt(N.D5, 1.2),
        nt(N.F5, 2.0, false, true), nt(N.E5, 1.0), nt(N.D5, 1.2), nt(N.Bb4, 1.5, false, true), nt(N.A4, 1.1), nt(N.F4, 1.2),
        nt(N.G4, 1.4, false, true), nt(N.Bb4, 1.1), nt(N.C5, 1.5, false, true), nt(N.Eb5, 1.8, false, true), nt(N.D5, 1.0), nt(N.C5, 1.2),
        nt(N.Cs5, 1.8, false, true), nt(N.E5, 1.2), nt(N.A4, 1.2), nt(N.E5, 2.2, false, true), nt(N.D5, 1.0), null,
      ],
    },
    {
      name: 'Permafrost Elegy',
      isTrumpetSolo: false,
      steps: [
        nt(N.F5, 1.5, false, true), nt(N.E5, 1.0), nt(N.D5, 1.6), nt(N.C5, 1.0), nt(N.A4, 1.4, false, true), nt(N.D5, 1.2),
        nt(N.F5, 1.6, false, true), nt(N.G5, 1.1), nt(N.F5, 1.2), nt(N.D5, 1.6, false, true), nt(N.Bb4, 1.2), nt(N.F4, 1.2),
        nt(N.Eb5, 1.5, false, true), nt(N.D5, 1.0), nt(N.C5, 1.4), nt(N.G4, 1.3), nt(N.C5, 1.4, false, true), nt(N.Eb5, 1.2),
        nt(N.E5, 1.8, false, true), nt(N.D5, 1.0), nt(N.Cs5, 1.4), nt(N.A4, 2.2, false, true), nt(N.E5, 1.1), null,
      ],
    },
    {
      name: 'Crystalline Frost Solo I',
      isTrumpetSolo: true,
      steps: [
        nt(N.A4, 1.4, true, true), nt(N.D5, 1.1, true), nt(N.F5, 1.6, true, true), nt(N.A5, 2.0, true, true, true), nt(N.G5, 1.0, true), nt(N.F5, 1.1, true),
        nt(N.E5, 1.5, true, true), nt(N.D5, 1.2, true), nt(N.Bb4, 1.3, true), nt(N.D5, 1.4, true, true), nt(N.F5, 1.5, true, true), nt(N.E5, 1.0, true),
        nt(N.G5, 1.8, true, true, true), nt(N.F5, 1.1, true), nt(N.Eb5, 1.4, true, true), nt(N.C5, 1.3, true), nt(N.D5, 1.2, true), nt(N.Eb5, 1.3, true),
        nt(N.E5, 2.0, true, true, true), nt(N.G5, 1.1, true), nt(N.Cs5, 1.4, true, true), nt(N.A4, 2.2, true, true), null, null,
      ],
    },
    {
      name: 'Absolute Zero Crystal Cascade II',
      isTrumpetSolo: true,
      steps: [
        nt(N.D5, 1.2, true, true), nt(N.F5, 1.2, true, true), nt(N.A5, 2.0, true, true, true), nt(N.G5, 1.0, true), nt(N.F5, 1.2, true), nt(N.E5, 1.2, true),
        nt(N.D5, 1.4, true, true), nt(N.F5, 1.2, true), nt(N.G5, 2.0, true, true, true), nt(N.F5, 1.1, true), nt(N.E5, 1.1, true), nt(N.D5, 1.2, true),
        nt(N.Eb5, 1.8, true, true, true), nt(N.F5, 1.1, true), nt(N.G5, 1.5, true, true), nt(N.F5, 1.2, true), nt(N.Eb5, 1.2, true), nt(N.C5, 1.3, true),
        nt(N.E5, 1.5, true, true), nt(N.Cs5, 1.3, true, true), nt(N.E5, 1.3, true, true), nt(N.A5, 2.8, true, true, true), nt(N.F5, 1.1, true), null,
      ],
    },
  ],
  lightning: [
    {
      name: 'Tempest Fanfare',
      isTrumpetSolo: false,
      steps: [
        nt(N.D5, 1.0, false, true), nt(N.A4, 1.0), nt(N.F4, 1.0), nt(N.D5, 1.2, false, true), nt(N.E5, 1.0), nt(N.F5, 1.2),
        nt(N.D5, 1.2, false, true), nt(N.Bb4, 1.0), nt(N.F4, 1.0), nt(N.Bb4, 1.2), nt(N.D5, 1.2, false, true), nt(N.F5, 1.0),
        nt(N.G5, 1.4, false, true), nt(N.Eb5, 1.0), nt(N.C5, 1.0), nt(N.Eb5, 1.2), nt(N.F5, 1.0), nt(N.G5, 1.2, false, true),
        nt(N.E5, 1.2, false, true), nt(N.Cs5, 1.0), nt(N.A4, 1.0), nt(N.Cs5, 1.2), nt(N.E5, 2.0, false, true), null,
      ],
    },
    {
      name: 'Skyrend Riff',
      isTrumpetSolo: false,
      steps: [
        nt(N.A4, 1.2, false, true), nt(N.D5, 1.2), nt(N.A4, 1.0), nt(N.F5, 1.5, false, true), nt(N.E5, 1.0), nt(N.D5, 1.0),
        nt(N.Bb4, 1.2), nt(N.F5, 1.5, false, true), nt(N.D5, 1.0), nt(N.Bb4, 1.2), nt(N.C5, 1.0), nt(N.D5, 1.2),
        nt(N.C5, 1.2, false, true), nt(N.G5, 1.5, false, true), nt(N.Eb5, 1.0), nt(N.C5, 1.2), nt(N.D5, 1.0), nt(N.Eb5, 1.2),
        nt(N.A4, 1.2), nt(N.Cs5, 1.2, false, true), nt(N.E5, 1.2, false, true), nt(N.A5, 2.2, false, true), null, null,
      ],
    },
    {
      name: 'Storm King Trumpet Solo I',
      isTrumpetSolo: true,
      steps: [
        nt(N.D5, 1.2, true, true, true), nt(N.E5, 1.0, true), nt(N.F5, 1.2, true, true), nt(N.A5, 1.8, true, true, true), null, nt(N.F5, 1.0, true),
        nt(N.G5, 1.4, true, true), nt(N.F5, 1.0, true), nt(N.D5, 1.2, true), nt(N.F5, 1.8, true, true, true), null, nt(N.D5, 1.0, true),
        nt(N.Eb5, 1.2, true, true), nt(N.F5, 1.0, true), nt(N.G5, 1.8, true, true, true), null, nt(N.Eb5, 1.0, true), nt(N.C5, 1.2, true),
        nt(N.Cs5, 1.2, true, true), nt(N.E5, 1.2, true, true), nt(N.G5, 1.2, true, true), nt(N.A5, 2.6, true, true, true), null, null,
      ],
    },
    {
      name: 'Maelstrom Trumpet Solo II',
      isTrumpetSolo: true,
      steps: [
        nt(N.A5, 1.5, true, true, true), nt(N.G5, 1.0, true), nt(N.F5, 1.0, true), nt(N.E5, 1.2, true), nt(N.D5, 1.2, true), nt(N.F5, 1.2, true, true),
        nt(N.G5, 1.8, true, true, true), null, nt(N.F5, 1.0, true), nt(N.D5, 1.2, true), nt(N.Bb4, 1.2, true), nt(N.D5, 1.2, true),
        nt(N.C5, 1.2, true), nt(N.Eb5, 1.2, true, true), nt(N.G5, 1.6, true, true, true), nt(N.F5, 1.0, true), nt(N.Eb5, 1.0, true), nt(N.D5, 1.2, true),
        nt(N.Cs5, 1.5, true, true, true), nt(N.E5, 1.2, true, true), nt(N.A5, 2.8, true, true, true), null, null, null,
      ],
    },
  ],
  omni: [
    {
      name: 'Imperial Anthem of Ten Realms',
      isTrumpetSolo: false,
      steps: [
        nt(N.D5, 2.0, false, true), null, nt(N.A4, 1.0), nt(N.D5, 1.2, false, true), nt(N.E5, 1.0), nt(N.F5, 1.4, false, true),
        nt(N.G5, 2.0, false, true), null, nt(N.F5, 1.2), nt(N.D5, 1.8, false, true), null, nt(N.Bb4, 1.0),
        nt(N.C5, 1.8, false, true), null, nt(N.Eb5, 1.2), nt(N.G5, 2.0, false, true), null, nt(N.F5, 1.0),
        nt(N.E5, 1.8, false, true), null, nt(N.Cs5, 1.2, false, true), nt(N.A5, 2.8, false, true), null, null,
      ],
    },
    {
      name: 'Sovereign Counter-Fanfare',
      isTrumpetSolo: false,
      steps: [
        nt(N.A4, 1.2, false, true), nt(N.D5, 1.4, false, true), nt(N.F5, 1.4, false, true), nt(N.E5, 1.2), nt(N.D5, 1.2), nt(N.A4, 1.0),
        nt(N.Bb4, 1.4, false, true), nt(N.D5, 1.2), nt(N.F5, 1.8, false, true), null, nt(N.D5, 1.2), nt(N.Bb4, 1.0),
        nt(N.C5, 1.4), nt(N.G5, 1.8, false, true), null, nt(N.F5, 1.2), nt(N.Eb5, 1.2), nt(N.C5, 1.0),
        nt(N.Cs5, 1.5, false, true), nt(N.E5, 1.5, false, true), nt(N.G5, 1.5, false, true), nt(N.A5, 2.4, false, true), null, null,
      ],
    },
    {
      name: 'Omniking Grand Trumpet Solo I',
      isTrumpetSolo: true,
      steps: [
        nt(N.D5, 1.8, true, true, true), null, nt(N.F5, 1.2, true, true), nt(N.A5, 2.2, true, true, true), null, nt(N.G5, 1.1, true),
        nt(N.F5, 1.6, true, true), nt(N.D5, 1.2, true), nt(N.Bb4, 1.2, true), nt(N.D5, 1.4, true, true), nt(N.F5, 1.8, true, true, true), null,
        nt(N.G5, 1.6, true, true, true), nt(N.F5, 1.1, true), nt(N.Eb5, 1.2, true), nt(N.C5, 1.2, true), nt(N.Eb5, 1.2, true, true), nt(N.G5, 1.4, true, true),
        nt(N.A5, 2.0, true, true, true), null, nt(N.G5, 1.1, true), nt(N.E5, 1.2, true, true), nt(N.Cs5, 2.0, true, true, true), null,
      ],
    },
    {
      name: 'Omnicrown Finale Trumpet Solo II',
      isTrumpetSolo: true,
      steps: [
        nt(N.F5, 1.4, true, true, true), nt(N.A5, 2.0, true, true, true), null, nt(N.G5, 1.1, true), nt(N.F5, 1.1, true), nt(N.E5, 1.1, true),
        nt(N.D5, 1.4, true, true), nt(N.F5, 1.4, true, true), nt(N.Bb4, 1.2, true), nt(N.F5, 1.8, true, true, true), null, nt(N.G5, 1.2, true, true),
        nt(N.Eb5, 1.5, true, true, true), nt(N.G5, 1.6, true, true, true), null, nt(N.F5, 1.1, true), nt(N.Eb5, 1.1, true), nt(N.C5, 1.1, true),
        nt(N.Cs5, 1.4, true, true), nt(N.E5, 1.4, true, true, true), nt(N.A5, 3.2, true, true, true), null, null, null,
      ],
    },
  ],
};

export function isKingMusicTheme(theme: MusicThemeId): theme is KingThemeId {
  return theme === 'fire' || theme === 'ice' || theme === 'lightning' || theme === 'omni';
}

/**
 * Ice King music uses pure crystalline glass-harp, celesta & frost-chime instrumentation
 * with ZERO brass horns/trumpets; Fire, Lightning & Omniking retain brass trumpet solos.
 */
export function kingThemeUsesBrassHorns(theme: KingThemeId): boolean {
  return theme !== 'ice';
}

/**
 * Dedicated 24-step frantic royal woodland jig-march composition exclusively for the Squirrel King!
 * Combines rapid staccato flute/piccolo trills, bounding acorn marimba pulses, galloping war-bear
 * drumbeats, and brazen golden-acorn horn fanfare stabs.
 */
export const SQUIRREL_KING_MELODY: ReadonlyArray<number | null> = [
  N.D5, N.F5, N.A5, N.G5, N.F5, N.E5,
  N.D5, N.A4, N.D5, N.F5, N.E5, N.D5,
  N.Bb4, N.D5, N.F5, N.G5, N.F5, N.D5,
  N.E5, N.Cs5, N.A4, N.E5, N.G5, N.A5,
];

export function getSquirrelKingMelodyStep(step: number): {
  note: number | null;
  marimbaBass: number;
  isHornStab: boolean;
  sub: number;
} {
  const len = SQUIRREL_KING_MELODY.length;
  const idx = ((Math.floor(step) % len) + len) % len;
  const bar = Math.floor(idx / 6);
  const sub = idx % 6;
  const bassRoots = [146.83, 146.83, 116.54, 110.0]; // Dm -> Dm -> Bb -> A7
  return {
    note: SQUIRREL_KING_MELODY[idx],
    marimbaBass: bassRoots[bar] * (sub % 2 === 0 ? 1 : 1.5),
    isHornStab: sub === 0 || sub === 3,
    sub,
  };
}

export const CAVE_ECHO_PROFILE = {
  tapDelaysSec: [0.19, 0.39, 0.6],
  tapGains: [0.44, 0.22, 0.1],
} as const;

export interface HeroicTownThemeSpec {
  theme: TownTheme | 'default';
  title: string;
  leadInstrument: 'trumpet' | 'celesta' | 'horn' | 'choir' | 'synth' | 'guitar';
  bassRoots: readonly [number, number, number, number];
  /** 16-step uplifting heroic fanfare melody (Hz, or null for breath/rest) */
  melody: readonly (number | null)[];
}

/**
 * Heroic town-themed triumph music played during Boss-Player Decision Dialogue scenes
 * (e.g. Recruit vs. Harvest Dragon, King Crown Boon, Special Event Parley).
 */
export const HEROIC_TOWN_MELODIES: Readonly<Record<TownTheme | 'default', HeroicTownThemeSpec>> = {
  fire: {
    theme: 'fire',
    title: 'Pyre of Triumph',
    leadInstrument: 'guitar',
    bassRoots: [73.42, 87.31, 98.0, 110.0],
    melody: [293.66, 369.99, 440.0, 587.33, null, 523.25, 440.0, 392.0, 440.0, 523.25, 587.33, 659.25, 587.33, 440.0, 523.25, 587.33],
  },
  ice: {
    theme: 'ice',
    title: 'Aurora Crown Anthem',
    leadInstrument: 'celesta',
    bassRoots: [65.41, 73.42, 87.31, 98.0],
    melody: [523.25, 659.25, 783.99, 1046.5, null, 880.0, 783.99, 659.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 783.99, 1046.5],
  },
  lightning: {
    theme: 'lightning',
    title: 'Skybreaker Fanfare',
    leadInstrument: 'synth',
    bassRoots: [82.41, 98.0, 110.0, 123.47],
    melody: [329.63, 415.3, 493.88, 659.25, 587.33, 493.88, 440.0, 493.88, 554.37, 659.25, 739.99, 830.61, 659.25, 554.37, 659.25, 830.61],
  },
  forest: {
    theme: 'forest',
    title: 'Verdant Banner March',
    leadInstrument: 'horn',
    bassRoots: [73.42, 82.41, 98.0, 110.0],
    melody: [293.66, 329.63, 392.0, 440.0, null, 493.88, 440.0, 392.0, 329.63, 392.0, 440.0, 587.33, 523.25, 440.0, 493.88, 587.33],
  },
  mountain: {
    theme: 'mountain',
    title: 'Highpeak Valor',
    leadInstrument: 'horn',
    bassRoots: [65.41, 82.41, 98.0, 73.42],
    melody: [261.63, 329.63, 392.0, 523.25, null, 493.88, 392.0, 329.63, 349.23, 440.0, 523.25, 587.33, 523.25, 392.0, 440.0, 523.25],
  },
  cave: {
    theme: 'cave',
    title: 'Plunder of the Deep',
    leadInstrument: 'choir',
    bassRoots: [65.41, 73.42, 87.31, 73.42],
    melody: [293.66, 349.23, 440.0, 523.25, null, 440.0, 392.0, 349.23, 329.63, 392.0, 440.0, 587.33, 523.25, 440.0, 493.88, 587.33],
  },
  plains: {
    theme: 'plains',
    title: 'Savanna Horizon March',
    leadInstrument: 'horn',
    bassRoots: [73.42, 87.31, 98.0, 73.42],
    melody: [293.66, 349.23, 440.0, 587.33, null, 523.25, 440.0, 392.0, 349.23, 440.0, 523.25, 659.25, 587.33, 440.0, 523.25, 587.33],
  },
  temple: {
    theme: 'temple',
    title: 'Sanctum Ascension',
    leadInstrument: 'choir',
    bassRoots: [73.42, 87.31, 98.0, 82.41],
    melody: [440.0, 523.25, 587.33, 659.25, null, 587.33, 523.25, 440.0, 493.88, 587.33, 659.25, 783.99, 659.25, 587.33, 659.25, 880.0],
  },
  neutral: {
    theme: 'neutral',
    title: 'Conqueror of the Shire',
    leadInstrument: 'trumpet',
    bassRoots: [73.42, 98.0, 110.0, 73.42],
    melody: [293.66, 369.99, 440.0, 587.33, 554.37, 440.0, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 587.33, 440.0, 554.37, 587.33],
  },
  omni: {
    theme: 'omni',
    title: 'Eternal Sovereign Coronation',
    leadInstrument: 'trumpet',
    bassRoots: [73.42, 87.31, 110.0, 130.81],
    melody: [440.0, 554.37, 659.25, 880.0, null, 783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 880.0, 739.99, 659.25, 783.99, 880.0],
  },
  default: {
    theme: 'default',
    title: 'Banner of Undeath',
    leadInstrument: 'trumpet',
    bassRoots: [73.42, 98.0, 110.0, 73.42],
    melody: [293.66, 369.99, 440.0, 587.33, null, 493.88, 440.0, 369.99, 392.0, 440.0, 493.88, 587.33, 554.37, 440.0, 493.88, 587.33],
  },
};

export function getHeroicTownStep(
  theme: MusicThemeId,
  step: number
): { spec: HeroicTownThemeSpec; note: number | null; bassRoot: number; stepInBar: number } {
  const mapped: TownTheme | 'default' = theme === 'squirrel_king' ? 'forest' : theme;
  const spec = HEROIC_TOWN_MELODIES[mapped] ?? HEROIC_TOWN_MELODIES.default;
  const idx = ((Math.floor(step) % spec.melody.length) + spec.melody.length) % spec.melody.length;
  const barIdx = Math.floor(idx / 4) % spec.bassRoots.length;
  return {
    spec,
    note: spec.melody[idx],
    bassRoot: spec.bassRoots[barIdx],
    stepInBar: idx % 4,
  };
}

/**
 * Pure deterministic lookup for the active King boss melody/trumpet-solo note at a given sequencer step.
 */
export function getKingMelodyStep(
  theme: KingThemeId,
  step: number
): { sectionIndex: number; section: KingMusicSection; note: KingMelodyNote | null } {
  const sections = KING_MUSIC_SECTIONS[theme];
  const safeStep = ((Math.floor(step) % (sections.length * 24)) + sections.length * 24) % (sections.length * 24);
  const sectionIndex = Math.floor(safeStep / 24) % sections.length;
  const stepInSection = safeStep % 24;
  const section = sections[sectionIndex];
  return {
    sectionIndex,
    section,
    note: section.steps[stepInSection] ?? null,
  };
}

const AUDIO_STORAGE_KEY = 'necro_survival_audio_v1';

class SoundEngine {
  private ctx: AudioContext | null = null;
  public muted = DEFAULT_AUDIO_SETTINGS.muted;
  public musicMuted = DEFAULT_AUDIO_SETTINGS.musicMuted;
  public musicVolume = DEFAULT_AUDIO_SETTINGS.musicVolume;
  public sfxVolume = DEFAULT_AUDIO_SETTINGS.sfxVolume;
  public hordeSfxVolume = DEFAULT_AUDIO_SETTINGS.hordeSfxVolume;

  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private distortionCurve: Float32Array<ArrayBuffer> | null = null;
  private musicTimer: number | null = null;
  private musicMood: MusicMood = 'title';
  private musicTheme: MusicThemeId = 'default';
  private musicStep = 0;
  private musicStarted = false;
  private readonly lastSfxAt = new Map<string, number>();

  constructor() {
    this.loadAudioSettings();
  }

  private loadAudioSettings(): void {
    try {
      if (typeof globalThis === 'undefined' || !('localStorage' in globalThis) || !globalThis.localStorage) {
        return;
      }
      const raw = globalThis.localStorage.getItem(AUDIO_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<AudioSettingsSnapshot>;
      if (typeof parsed.musicVolume === 'number') this.musicVolume = clampVolume(parsed.musicVolume);
      if (typeof parsed.sfxVolume === 'number') this.sfxVolume = clampVolume(parsed.sfxVolume);
      if (typeof parsed.hordeSfxVolume === 'number') this.hordeSfxVolume = clampVolume(parsed.hordeSfxVolume);
      if (typeof parsed.musicMuted === 'boolean') this.musicMuted = parsed.musicMuted;
      if (typeof parsed.muted === 'boolean') this.muted = parsed.muted;
    } catch {
      // Ignore storage errors gracefully
    }
  }

  private saveAudioSettings(): void {
    try {
      if (typeof globalThis === 'undefined' || !('localStorage' in globalThis) || !globalThis.localStorage) {
        return;
      }
      globalThis.localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(this.getAudioSettings()));
    } catch {
      // Ignore quota errors gracefully
    }
  }

  public getAudioSettings(): AudioSettingsSnapshot {
    return {
      musicVolume: this.musicVolume,
      sfxVolume: this.sfxVolume,
      hordeSfxVolume: this.hordeSfxVolume,
      musicMuted: this.musicMuted,
      muted: this.muted,
    };
  }

  private getSfxOutput(ctx: AudioContext): GainNode {
    if (!this.sfxGain) {
      this.sfxGain = ctx.createGain();
      this.sfxGain.gain.value = this.muted ? 0 : this.sfxVolume;
      this.sfxGain.connect(ctx.destination);
    }
    return this.sfxGain;
  }

  private canPlayThrottled(key: string, minIntervalMs: number): boolean {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const prev = this.lastSfxAt.get(key) ?? -Infinity;
    if (now - prev < minIntervalMs) return false;
    this.lastSfxAt.set(key, now);
    return true;
  }

  /**
   * Creates a warm, low-pass dulled + attenuated output bus for horde/mage SFX so
   * high-frequency crackle is rolled off and multiple casters never overpower the mix.
   */
  private createDulledBus(ctx: AudioContext, gainScale: number, cutoffHz: number): AudioNode {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cutoffHz;
    filter.Q.value = 0.7;

    const gain = ctx.createGain();
    gain.gain.value = gainScale * this.hordeSfxVolume;

    filter.connect(gain).connect(this.getSfxOutput(ctx));
    return filter;
  }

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
    this.getSfxOutput(ctx);
    if (!this.musicGain) {
      this.musicGain = ctx.createGain();
      this.musicGain.gain.value = this.muted || this.musicMuted ? 0 : 0.34 * this.musicVolume;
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

  public setMusicTheme(theme: MusicThemeId): void {
    this.musicTheme = theme;
  }

  public getMusicMood(): MusicMood {
    return this.musicMood;
  }

  public getMusicTheme(): MusicThemeId {
    return this.musicTheme;
  }

  public previewTrack(theme: MusicThemeId, mood: MusicMood = 'boss'): void {
    if (this.muted) this.muted = false;
    if (this.musicMuted) this.musicMuted = false;
    this.musicTheme = theme;
    this.musicMood = mood;
    this.unlockAndStartMusic();
    this.updateMusicGain();
  }

  public setMusicVolume(volume: number): number {
    this.musicVolume = clampVolume(volume);
    if (this.musicVolume > 0 && this.musicMuted) this.musicMuted = false;
    this.updateMusicGain();
    this.saveAudioSettings();
    return this.musicVolume;
  }

  public setSfxVolume(volume: number): number {
    this.sfxVolume = clampVolume(volume);
    if (this.sfxVolume > 0 && this.muted) this.muted = false;
    this.updateSfxGain();
    this.updateMusicGain();
    this.saveAudioSettings();
    return this.sfxVolume;
  }

  public setHordeSfxVolume(volume: number): number {
    this.hordeSfxVolume = clampVolume(volume);
    this.saveAudioSettings();
    return this.hordeSfxVolume;
  }

  public resetAudioSettings(): AudioSettingsSnapshot {
    this.musicVolume = DEFAULT_AUDIO_SETTINGS.musicVolume;
    this.sfxVolume = DEFAULT_AUDIO_SETTINGS.sfxVolume;
    this.hordeSfxVolume = DEFAULT_AUDIO_SETTINGS.hordeSfxVolume;
    this.musicMuted = DEFAULT_AUDIO_SETTINGS.musicMuted;
    this.muted = DEFAULT_AUDIO_SETTINGS.muted;
    this.updateMusicGain();
    this.updateSfxGain();
    this.saveAudioSettings();
    return this.getAudioSettings();
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    this.updateMusicGain();
    this.updateSfxGain();
    this.saveAudioSettings();
    return this.muted;
  }

  public toggleMusic(): boolean {
    this.musicMuted = !this.musicMuted;
    this.updateMusicGain();
    this.saveAudioSettings();
    return this.musicMuted;
  }

  private updateMusicGain(): void {
    if (this.musicGain && this.ctx) {
      const target = this.muted || this.musicMuted ? 0 : 0.34 * this.musicVolume;
      this.musicGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.05);
    }
  }

  private updateSfxGain(): void {
    if (this.sfxGain && this.ctx) {
      const target = this.muted ? 0 : this.sfxVolume;
      this.sfxGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.04);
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
            : this.musicMood === 'heroic'
              ? 335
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

    // 0. Heroic Town-Themed Parley / Decision Anthem (soaring major-key fanfare tailored to each town!)
    if (mood === 'heroic') {
      const h = getHeroicTownStep(theme, step);
      // Warm heroic brass/string pedal on bar downbeat
      if (h.stepInBar === 0) {
        this.playMountainHorn(ctx, dest, h.bassRoot * 2, 1.32, 0.12);
        this.playEtherealPad(ctx, dest, h.bassRoot * 4, 1.25, 0.055);
      }
      // Noble ceremonial snare/timpani cadence
      if (h.stepInBar === 0 || h.stepInBar === 2) {
        const drum = ctx.createOscillator();
        const dGain = ctx.createGain();
        drum.type = 'sine';
        drum.frequency.setValueAtTime(h.stepInBar === 0 ? 115 : 88, now);
        drum.frequency.exponentialRampToValueAtTime(42, now + 0.16);
        dGain.gain.setValueAtTime(0.16, now);
        dGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        drum.connect(dGain).connect(dest);
        drum.start(now);
        drum.stop(now + 0.2);
      }
      if (h.note !== null) {
        const dur = h.stepInBar === 3 ? 0.62 : 0.34;
        if (h.spec.leadInstrument === 'celesta') {
          // Pure crystalline winter celesta + glass-harp frost harmony (no brass horns in Ice music!)
          this.playIceBell(ctx, dest, h.note, 0.14);
          this.playIceCrystalLead(ctx, dest, h.note, dur * 1.15, 0.095, false);
          if (h.stepInBar === 0 || h.stepInBar === 2) {
            this.playGlacierWindPad(ctx, dest, h.bassRoot * 2, 0.9, 0.055);
          }
        } else if (h.spec.leadInstrument === 'guitar') {
          this.playTrumpetNote(ctx, dest, h.note, dur, 0.115);
          if (h.stepInBar === 0 || h.stepInBar === 2) {
            this.playDistortedGuitarChord(ctx, dest, h.bassRoot * 2, 0.3, 0.085);
          }
        } else if (h.spec.leadInstrument === 'choir') {
          this.playIceBell(ctx, dest, h.note, 0.1);
          this.playEtherealPad(ctx, dest, h.note, 0.65, 0.08);
        } else if (h.spec.leadInstrument === 'horn') {
          this.playMountainHorn(ctx, dest, h.note * 0.5, dur * 1.1, 0.12);
          this.playTrumpetNote(ctx, dest, h.note, dur * 0.9, 0.09);
        } else if (h.spec.leadInstrument === 'synth') {
          this.playPluckArp(ctx, dest, h.note, 0.14, 'sawtooth');
          this.playTrumpetNote(ctx, dest, h.note * 0.5, dur, 0.1);
        } else {
          // Royal heroic solo trumpet fanfare!
          this.playSoloTrumpetNote(ctx, dest, h.note, dur, 0.135, h.stepInBar === 3);
        }
      }
      return;
    }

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

    const kingStepInfo =
      mood === 'boss' && isKingMusicTheme(theme) ? getKingMelodyStep(theme, step) : null;
    const backingDuck = kingStepInfo?.section.isTrumpetSolo ? 0.78 : 1.0;

    if (theme === 'squirrel_king') {
      // SQUIRREL KING DEDICATED THEME: "March of the Acorn Monarch" — frantic woodland flute trills,
      // bounding acorn marimba, galloping war-bear war drums & golden-acorn brass stabs!
      const sq = getSquirrelKingMelodyStep(step);
      // Galloping war-bear drumbeat on beats 0, 2, 3, 5
      if (sq.sub === 0 || sq.sub === 2 || sq.sub === 3 || sq.sub === 5) {
        const bearDrum = ctx.createOscillator();
        const bdGain = ctx.createGain();
        bearDrum.type = 'triangle';
        const baseF = sq.sub === 0 ? 118 : sq.sub === 3 ? 136 : 162;
        bearDrum.frequency.setValueAtTime(baseF * 1.4, now);
        bearDrum.frequency.exponentialRampToValueAtTime(baseF * 0.52, now + 0.14);
        bdGain.gain.setValueAtTime(0.24, now);
        bdGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        bearDrum.connect(bdGain).connect(dest);
        bearDrum.start(now);
        bearDrum.stop(now + 0.18);
      }
      // Bouncing acorn wood-marimba bass pulse
      const marimba = ctx.createOscillator();
      const mGain = ctx.createGain();
      marimba.type = 'sine';
      marimba.frequency.setValueAtTime(sq.marimbaBass * 2, now);
      mGain.gain.setValueAtTime(0.14, now);
      mGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      marimba.connect(mGain).connect(dest);
      marimba.start(now);
      marimba.stop(now + 0.13);
      // Frantic woodland piccolo/fiddle trill lead!
      if (sq.note) {
        const flute = ctx.createOscillator();
        const fGain = ctx.createGain();
        flute.type = 'triangle';
        flute.frequency.setValueAtTime(sq.note, now);
        flute.frequency.setValueAtTime(sq.note * 1.03, now + 0.055);
        flute.frequency.setValueAtTime(sq.note, now + 0.095);
        fGain.gain.setValueAtTime(0.135, now);
        fGain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
        flute.connect(fGain).connect(dest);
        flute.start(now);
        flute.stop(now + 0.18);
      }
      // Royal golden-acorn brass horn stabs on main beats
      if (sq.isHornStab && sq.note) {
        this.playTrumpetNote(ctx, dest, sq.note * 0.5, 0.24, 0.1);
      }
    } else if (theme === 'forest') {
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
    } else if (theme === 'cave') {
      // CAVE: Echoey subterranean goblin cavern groove — multi-tap cave slapback echoes,
      // hollow resonating cavern drums, wooden bone-marimba melody & echoing water-drip stalactite chimes!
      const caveNotes = [220, 261.63, 293.66, 261.63, 311.13, 293.66];
      const f = caveNotes[(step + sub) % caveNotes.length] * (mood === 'boss' && sub % 2 === 1 ? 1.5 : 1);
      if (sub === 0 || sub === 2 || sub === 4 || mood === 'boss') {
        this.playCaveEchoPluck(ctx, dest, f, mood === 'boss' ? 0.115 : 0.095);
      }
      if (sub === 0 || sub === 3) {
        this.playRockyTom(ctx, dest, sub === 0 ? 74 : 96, mood === 'boss' ? 0.22 : 0.16, 0.24);
      }
      if (sub === 1 || sub === 4) {
        // Echoing cave water-drop / stalactite harmonic ping
        this.playCaveDripChime(ctx, dest, chord.lead[sub % chord.lead.length] * 1.5, 0.068);
      }
    } else if (theme === 'plains') {
      // PLAINS / SAVANNA: Thundering tribal savanna war-toms, resonant pride horn & sun-baked pentatonic pulse
      const savannaPitch = [110, 146.83, 130.81, 164.81, 110, 196.0][sub % 6];
      if (sub === 0 || sub === 2 || sub === 3 || sub === 5) {
        this.playRockyTom(ctx, dest, savannaPitch * (mood === 'boss' ? 1.12 : 1.0), mood === 'boss' ? 0.24 : 0.17, 0.18);
      }
      if (sub === 0 || (mood === 'boss' && sub === 3)) {
        this.playMountainHorn(ctx, dest, chord.bass * 2, 0.65, mood === 'boss' ? 0.12 : 0.085);
      }
      if (sub === 1 || sub === 4) {
        this.playPluckArp(ctx, dest, chord.lead[sub % chord.lead.length], 0.082);
      }
    } else if (theme === 'fire') {
      // FIRE: Distorted electric guitar power-chord chugs + Fire King melodies & trumpet solos!
      const strum =
        sub === 0 || sub === 2 || sub === 3 || (mood !== 'battle' && (sub === 4 || sub === 5));
      if (strum) {
        this.playDistortedGuitarChord(
          ctx,
          dest,
          chord.bass * 2,
          mood === 'boss' ? 0.22 : 0.28,
          (mood === 'boss' ? 0.12 : 0.095) * backingDuck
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
      // ICE: Deeply developed pure crystalline winter arrangement (zero brass horns!) —
      // glass-harp arpeggios, echoing celesta harmonics, glacial wind pads & dripping icicle chimes!
      const note = chord.lead[sub % chord.lead.length] * 2;
      this.playIceBell(ctx, dest, note, 0.115 * backingDuck);
      if (sub === 0 || sub === 3) {
        this.playGlacierWindPad(ctx, dest, chord.notes[sub % chord.notes.length] * 2, 1.35, 0.072 * backingDuck);
      }
      if (sub % 2 === 0) {
        // Shimmering fifth-interval crystal echo offset in time
        this.playIceBell(ctx, dest, note * 1.5, 0.058 * backingDuck, 0.13);
      }
      if (mood === 'boss' && (sub === 1 || sub === 4)) {
        // Delicate cascading icicle shimmer overtones during Ice King battle
        this.playFrostChimeArp(ctx, dest, chord.notes[sub % chord.notes.length] * 2, 0.048 * backingDuck);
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
      // STORM: Energetic electric synth arpeggio + Storm King melodies & trumpet solos!
      const note = chord.notes[sub] * (mood === 'boss' && sub % 2 === 1 ? 2 : 1);
      this.playPluckArp(ctx, dest, note, 0.14 * backingDuck, 'sawtooth');
      if (sub === 1 || sub === 4) {
        this.playPercTick(ctx, dest, 4200, 0.04, 0.06 * backingDuck);
      }
    } else if (theme === 'omni') {
      // OMNI LEVEL 10 FINALE: Distorted power chords + ethereal shimmer + multi-melody trumpet solos!
      if (sub === 0 || sub === 3) {
        this.playDistortedGuitarChord(ctx, dest, chord.bass * 2, 0.25, 0.1 * backingDuck);
        this.playEtherealPad(ctx, dest, chord.notes[sub] * 2, 1.1, 0.072);
      }
      if (mood !== 'boss' && (sub === 0 || sub === 2 || sub === 4)) {
        this.playTrumpetNote(ctx, dest, chord.lead[sub], 0.28, 0.1);
      }
    }

    // 4. Sovereign King Multi-Phrase Melodies:
    //    - Ice King: Pure crystalline glass-harp, frost celesta & icicle cascades (NO brass horns!)
    //    - Fire / Lightning / Omniking: Soaring concert brass trumpet solos & royal fanfare!
    if (kingStepInfo?.note) {
      const kn = kingStepInfo.note;
      const stepSec = 0.235;
      const durSec = Math.max(0.2, kn.durSteps * stepSec * 0.96);
      if (theme === 'ice') {
        this.playIceCrystalLead(
          ctx,
          dest,
          kn.freq,
          durSec,
          kn.solo ? (kn.accent ? 0.155 : 0.128) : kn.accent ? 0.125 : 0.1,
          Boolean(kn.solo)
        );
        if (kn.accent) {
          this.playIceBell(ctx, dest, kn.freq * 2, kn.solo ? 0.088 : 0.068);
        }
        if (kn.bend) {
          this.playFrostChimeArp(ctx, dest, kn.freq, 0.055);
        }
      } else if (kn.solo) {
        this.playSoloTrumpetNote(
          ctx,
          dest,
          kn.freq,
          durSec,
          kn.accent ? 0.145 : 0.12,
          Boolean(kn.bend)
        );
      } else {
        // Non-solo King melody sections blend regal brass + elemental lead highlight
        this.playTrumpetNote(ctx, dest, kn.freq, durSec, kn.accent ? 0.115 : 0.092);
        if (theme === 'lightning' && kn.accent) {
          this.playPluckArp(ctx, dest, kn.freq, 0.065, 'triangle');
        }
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

  /**
   * Expressive concert-brass solo trumpet synthesizer for King boss music:
   * dual detuned brass oscillators, brass lip-flare lowpass sweep, warm horn formant peak,
   * delayed musical vibrato, optional grace-note pitch scoop, and concert-hall slapback echo.
   */
  private playSoloTrumpetNote(
    ctx: AudioContext,
    dest: GainNode,
    freq: number,
    duration: number,
    vol: number,
    bend = false
  ): void {
    const triggerVoice = (delaySec: number, gainScale: number, isEcho: boolean): void => {
      const t0 = ctx.currentTime + delaySec;
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc2.type = 'triangle';

      if (bend && !isEcho) {
        osc1.frequency.setValueAtTime(freq * 0.945, t0);
        osc1.frequency.exponentialRampToValueAtTime(freq, t0 + 0.055);
        osc2.frequency.setValueAtTime(freq * 0.945 * 1.004, t0);
        osc2.frequency.exponentialRampToValueAtTime(freq * 1.004, t0 + 0.055);
      } else {
        osc1.frequency.setValueAtTime(freq, t0);
        osc2.frequency.setValueAtTime(freq * 1.004, t0);
      }

      // Delayed expressive brass vibrato
      const vib = ctx.createOscillator();
      const vibGain = ctx.createGain();
      vib.frequency.setValueAtTime(5.6, t0);
      vibGain.gain.setValueAtTime(0.01, t0);
      vibGain.gain.linearRampToValueAtTime(isEcho ? 1.8 : 4.2, t0 + Math.min(0.14, duration * 0.45));
      vib.connect(vibGain).connect(osc1.frequency);

      // Dynamic brass lip-swell filter + horn formant resonance
      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      const maxCut = isEcho ? Math.min(1800, freq * 2.6) : Math.min(3600, freq * 4.5);
      lowpass.frequency.setValueAtTime(Math.max(420, freq * 1.45), t0);
      lowpass.frequency.linearRampToValueAtTime(maxCut, t0 + 0.065);
      lowpass.frequency.exponentialRampToValueAtTime(Math.max(520, maxCut * 0.58), t0 + duration);
      lowpass.Q.value = isEcho ? 0.9 : 1.5;

      const formant = ctx.createBiquadFilter();
      formant.type = 'peaking';
      formant.frequency.value = 1180;
      formant.Q.value = 1.4;
      formant.gain.value = isEcho ? 1.5 : 4.2;

      const gain = ctx.createGain();
      const peak = vol * gainScale;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(peak, t0 + 0.048);
      gain.gain.setValueAtTime(peak * 0.9, t0 + duration * 0.68);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration + 0.04);

      osc1.connect(lowpass);
      osc2.connect(lowpass);
      lowpass.connect(formant).connect(gain).connect(dest);

      osc1.start(t0);
      osc2.start(t0);
      vib.start(t0);
      osc1.stop(t0 + duration + 0.06);
      osc2.stop(t0 + duration + 0.06);
      vib.stop(t0 + duration + 0.06);
    };

    triggerVoice(0, 1.0, false);
    triggerVoice(0.185, 0.24, true); // Warm castle-hall echo tail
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

  /**
   * Pure crystalline glass-harp / frost-celesta lead synthesizer for Ice King music (zero brass/horns!):
   * Combines a shimmering sine core, bell-like triangle 2nd & 3rd crystal partials, subtle icy vibrato,
   * and a cascading ice-cavern echo tail.
   */
  private playIceCrystalLead(
    ctx: AudioContext,
    dest: GainNode,
    freq: number,
    duration: number,
    vol: number,
    isSolo: boolean
  ): void {
    const triggerCrystal = (delaySec: number, gainScale: number): void => {
      const t0 = ctx.currentTime + delaySec;
      const dur = Math.max(0.24, duration * (isSolo ? 1.18 : 1.0));

      const core = ctx.createOscillator();
      const shimmer = ctx.createOscillator();
      const bellOver = ctx.createOscillator();
      core.type = 'sine';
      shimmer.type = 'triangle';
      bellOver.type = 'sine';

      core.frequency.setValueAtTime(freq, t0);
      shimmer.frequency.setValueAtTime(freq * 2.003, t0); // Crisp glass-harp octave shimmer
      bellOver.frequency.setValueAtTime(freq * 3.0, t0);  // Sparkling icicle 12th harmonic

      // Gentle frost vibrato on sustained solo crystal notes
      if (isSolo && delaySec === 0) {
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(5.2, t0);
        lfoGain.gain.setValueAtTime(0.01, t0);
        lfoGain.gain.linearRampToValueAtTime(freq * 0.006, t0 + Math.min(0.18, dur * 0.35));
        lfo.connect(lfoGain);
        lfoGain.connect(core.frequency);
        lfoGain.connect(shimmer.frequency);
        lfo.start(t0);
        lfo.stop(t0 + dur + 0.06);
      }

      const shimGain = ctx.createGain();
      shimGain.gain.value = isSolo ? 0.34 : 0.24;
      const overGain = ctx.createGain();
      overGain.gain.setValueAtTime(isSolo ? 0.2 : 0.14, t0);
      overGain.gain.exponentialRampToValueAtTime(0.001, t0 + Math.min(0.28, dur * 0.55));

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(260, t0);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0008, t0);
      env.gain.linearRampToValueAtTime(vol * gainScale, t0 + 0.014);
      env.gain.exponentialRampToValueAtTime(vol * gainScale * 0.55, t0 + Math.min(0.16, dur * 0.4));
      env.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);

      core.connect(hp);
      shimmer.connect(shimGain).connect(hp);
      bellOver.connect(overGain).connect(hp);
      hp.connect(env).connect(dest);

      core.start(t0);
      shimmer.start(t0);
      bellOver.start(t0);
      core.stop(t0 + dur + 0.05);
      shimmer.stop(t0 + dur + 0.05);
      bellOver.stop(t0 + dur + 0.05);
    };

    triggerCrystal(0, 1.0);
    triggerCrystal(0.16, 0.32); // Ice-cavern reflection
    if (isSolo) {
      triggerCrystal(0.32, 0.14); // Distant glacial tail
    }
  }

  /**
   * Rapid sparkling 3-note icicle chime arpeggio ornament unique to Ice King music.
   */
  private playFrostChimeArp(
    ctx: AudioContext,
    dest: GainNode,
    rootFreq: number,
    vol: number
  ): void {
    const ratios = [1.5, 2.0, 3.0];
    for (let i = 0; i < ratios.length; i++) {
      this.playIceBell(ctx, dest, Math.min(3600, rootFreq * ratios[i]), vol * (1 - i * 0.22), i * 0.055);
    }
  }

  /**
   * Chilling glacial glass-choir & winter wind pad anchoring the Ice King soundscape.
   */
  private playGlacierWindPad(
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
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 1.502, now); // Shimmering crystalline fifth drone

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1150, now);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0008, now);
    gain.gain.linearRampToValueAtTime(vol, now + duration * 0.3);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain).connect(dest);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.04);
    osc2.stop(now + duration + 0.04);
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

  /**
   * Subterranean multi-tap echoing cavern pluck for the Cave level soundtrack.
   */
  private playCaveEchoPluck(
    ctx: AudioContext,
    dest: GainNode,
    freq: number,
    vol: number
  ): void {
    const triggerTap = (delaySec: number, gainScale: number, cutoffHz: number): void => {
      const t0 = ctx.currentTime + delaySec;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(cutoffHz, t0);
      filter.Q.value = 1.8;
      gain.gain.setValueAtTime(0.0008, t0);
      gain.gain.linearRampToValueAtTime(vol * gainScale, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.36);
      osc.connect(filter).connect(gain).connect(dest);
      osc.start(t0);
      osc.stop(t0 + 0.38);
    };

    triggerTap(0, 1.0, freq * 2.2);
    for (let i = 0; i < CAVE_ECHO_PROFILE.tapDelaysSec.length; i++) {
      triggerTap(
        CAVE_ECHO_PROFILE.tapDelaysSec[i],
        CAVE_ECHO_PROFILE.tapGains[i],
        Math.max(420, freq * (1.8 - i * 0.3))
      );
    }
  }

  /**
   * Echoing stalactite water-drip chime unique to the Cave level soundtrack.
   */
  private playCaveDripChime(
    ctx: AudioContext,
    dest: GainNode,
    freq: number,
    vol: number
  ): void {
    const delays = [0, 0.21, 0.44];
    const scales = [1.0, 0.42, 0.18];
    for (let i = 0; i < delays.length; i++) {
      const t0 = ctx.currentTime + delays[i];
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 0.94, t0);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.12, t0 + 0.07);
      gain.gain.setValueAtTime(0.0008, t0);
      gain.gain.linearRampToValueAtTime(vol * scales[i], t0 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.34);
      osc.connect(gain).connect(dest);
      osc.start(t0);
      osc.stop(t0 + 0.36);
    }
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
    osc.connect(gain).connect(this.getSfxOutput(ctx));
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
      osc.connect(gain).connect(this.getSfxOutput(ctx));
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.24);
    });
  }

  /**
   * Procedural SFX for paying the Donkey Supply Cart to reroll & restock all 5 Dark Market shops:
   * bright coin jingle + warm wooden wheel rattle + subtle playful two-note donkey bray.
   */
  public playDonkeyReroll(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const out = this.getSfxOutput(ctx);

    // 1. Crisp 3-coin caravan payment chime
    [880, 1174.66, 1567.98].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.055);
      gain.gain.setValueAtTime(0.065, now + idx * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.24);
      osc.connect(gain).connect(out);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 0.26);
    });

    // 2. Gentle two-tone stylized "hee-haw" nasal reed sweep
    const brayOsc = ctx.createOscillator();
    const brayFilter = ctx.createBiquadFilter();
    const brayGain = ctx.createGain();
    brayOsc.type = 'sawtooth';
    brayFilter.type = 'bandpass';
    brayFilter.frequency.setValueAtTime(680, now + 0.1);
    brayFilter.Q.setValueAtTime(3.2, now + 0.1);
    brayOsc.frequency.setValueAtTime(310, now + 0.1);
    brayOsc.frequency.exponentialRampToValueAtTime(490, now + 0.22);
    brayOsc.frequency.setValueAtTime(240, now + 0.26);
    brayOsc.frequency.exponentialRampToValueAtTime(165, now + 0.44);
    brayGain.gain.setValueAtTime(0.0001, now + 0.1);
    brayGain.gain.linearRampToValueAtTime(0.042, now + 0.14);
    brayGain.gain.linearRampToValueAtTime(0.036, now + 0.28);
    brayGain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
    brayOsc.connect(brayFilter).connect(brayGain).connect(out);
    brayOsc.start(now + 0.1);
    brayOsc.stop(now + 0.48);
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
    osc.connect(gain).connect(this.getSfxOutput(ctx));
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
    osc.connect(gain).connect(this.getSfxOutput(ctx));
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playTownTeleport(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Deep swirling necrotic portal vortex + ascending harmonic shimmer
    this.noiseBurst(ctx, 0.85, 720, 0.11);
    [146.83, 220.0, 293.66, 440.0, 587.33].forEach((freq, idx) => {
      const t0 = now + idx * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq * 0.75, t0);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.45, t0 + 0.55);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.065, t0 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.62);
      osc.connect(gain).connect(this.getSfxOutput(ctx));
      osc.start(t0);
      osc.stop(t0 + 0.66);
    });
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
      osc.connect(filter).connect(gain).connect(this.getSfxOutput(ctx));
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
    osc.connect(gain).connect(this.getSfxOutput(ctx));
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
      osc.connect(gain).connect(this.getSfxOutput(ctx));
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
    osc.connect(gain).connect(this.getSfxOutput(ctx));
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
      osc.connect(gain).connect(this.getSfxOutput(ctx));
      osc.start(now + idx * 0.04);
      osc.stop(now + 0.27 + idx * 0.04);
    });
  }

  public playRaiseSkeleton(): void {
    if (!this.canPlayThrottled('raise_skeleton', 140)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.18);
    gain.gain.setValueAtTime(0.042, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(gain).connect(this.getSfxOutput(ctx));
    osc.start(now);
    osc.stop(now + 0.21);
  }

  /**
   * Soft, low-pass dulled & throttled spell SFX for horde units (Cultist Mage Apprentices,
   * Skeleton Mages, Undead Dragons, and Rival casters) so they blend smoothly under player audio.
   */
  public playHordeSpell(kind: 'fire' | 'ice' | 'lightning' | 'missile', isMage = true): void {
    const throttleMs = isMage ? HORDE_SFX_PROFILE.mageThrottleMs : HORDE_SFX_PROFILE.minThrottleMs;
    if (!this.canPlayThrottled(`horde_${kind}`, throttleMs)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const gainScale = isMage ? HORDE_SFX_PROFILE.mageGainScale : HORDE_SFX_PROFILE.hordeGainScale;
    const cutoffHz = isMage ? HORDE_SFX_PROFILE.mageLowpassHz : HORDE_SFX_PROFILE.lowpassHz;
    const bus = this.createDulledBus(ctx, gainScale, cutoffHz);
    const now = ctx.currentTime;

    if (kind === 'fire') {
      this.noiseBurstTo(ctx, bus, 0.24, 340, 0.13);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(125, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.22);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain).connect(bus);
      osc.start(now);
      osc.stop(now + 0.26);
    } else if (kind === 'ice') {
      [520, 740].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.025);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.68, now + 0.22 + i * 0.025);
        gain.gain.setValueAtTime(0.055, now + i * 0.025);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24 + i * 0.025);
        osc.connect(gain).connect(bus);
        osc.start(now + i * 0.025);
        osc.stop(now + 0.26 + i * 0.025);
      });
    } else if (kind === 'lightning') {
      this.noiseBurstTo(ctx, bus, 0.12, 950, 0.09);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(580, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.13);
      gain.gain.setValueAtTime(0.075, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain).connect(bus);
      osc.start(now);
      osc.stop(now + 0.15);
    } else {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.11);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain).connect(bus);
      osc.start(now);
      osc.stop(now + 0.13);
    }
  }

  /**
   * Warm, low-pass dulled sustained breath cone whoosh for Friendly Undead Dragons
   * so the cone attack feels unmistakably draconic without overpowering player spells or music.
   */
  public playHordeDragonBreath(element: 'fire' | 'ice' | 'lightning' = 'fire'): void {
    if (!this.canPlayThrottled(`horde_dragon_breath_${element}`, 320)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const bus = this.createDulledBus(
      ctx,
      HORDE_SFX_PROFILE.hordeGainScale * 1.15,
      HORDE_SFX_PROFILE.lowpassHz + 120
    );
    const now = ctx.currentTime;
    const dur = 0.85;

    // Sustained filtered breath roar noise
    const cutoff = element === 'ice' ? 880 : element === 'lightning' ? 1100 : 480;
    this.noiseBurstTo(ctx, bus, dur, cutoff, 0.22);

    // Deep draconic chest rumble beneath the breath cone
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = element === 'ice' ? 'triangle' : 'sawtooth';
    const baseFreq = element === 'ice' ? 190 : element === 'lightning' ? 145 : 98;
    osc.frequency.setValueAtTime(baseFreq * 1.15, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.58, now + dur);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.09);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain).connect(bus);
    osc.start(now);
    osc.stop(now + dur + 0.04);
  }

  public playHordeTeleport(): void {
    if (!this.canPlayThrottled('horde_teleport', 200)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const bus = this.createDulledBus(ctx, HORDE_SFX_PROFILE.mageGainScale, HORDE_SFX_PROFILE.mageLowpassHz);
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.11);
    osc.frequency.exponentialRampToValueAtTime(170, now + 0.2);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain).connect(bus);
    osc.start(now);
    osc.stop(now + 0.23);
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
    osc.connect(gain).connect(this.getSfxOutput(ctx));
    osc.start(now);
    osc.stop(now + 0.28);
  }

  public playHit(heavy = false, dulled = false): void {
    if (dulled && !this.canPlayThrottled(heavy ? 'horde_hit_heavy' : 'horde_hit', 110)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const dest = dulled
      ? this.createDulledBus(ctx, HORDE_SFX_PROFILE.hordeGainScale, HORDE_SFX_PROFILE.lowpassHz)
      : this.getSfxOutput(ctx);
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = heavy ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(heavy ? 120 : 210, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.07);
    gain.gain.setValueAtTime(heavy ? 0.07 : 0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain).connect(dest);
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
    sub.connect(subGain).connect(this.getSfxOutput(ctx));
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
    noise.connect(roarFilter).connect(roarGain).connect(this.getSfxOutput(ctx));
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
      horn.connect(filter).connect(gain).connect(this.getSfxOutput(ctx));
      horn.start(now + 0.08);
      horn.stop(now + 1.02);
    });
  }

  public playDragonLanding(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Heavy seismic ground slam thud
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(118, now);
    sub.frequency.exponentialRampToValueAtTime(28, now + 0.48);
    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.28, now + 0.025);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
    sub.connect(subGain).connect(this.getSfxOutput(ctx));
    sub.start(now);
    sub.stop(now + 0.55);

    // 2. Wing-downwash shockwave burst
    const dur = 0.45;
    const sampleCount = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / sampleCount, 1.4);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(110, now + dur);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.22, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    noise.connect(filter).connect(nGain).connect(this.getSfxOutput(ctx));
    noise.start(now);
  }

  public playDragonRoast(element: 'fire' | 'ice' | 'lightning' = 'fire'): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Sustained 1.45s roaring dragon breath jet
    const dur = 1.45;
    const sampleCount = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      const t = i / sampleCount;
      const env = t < 0.1 ? t / 0.1 : t > 0.78 ? (1 - t) / 0.22 : 1;
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = element === 'ice' ? 2.4 : element === 'lightning' ? 2.0 : 1.1;
    const startHz = element === 'ice' ? 1400 : element === 'lightning' ? 980 : 420;
    const peakHz = element === 'ice' ? 2400 : element === 'lightning' ? 1950 : 1150;
    const endHz = element === 'ice' ? 900 : element === 'lightning' ? 620 : 280;
    filter.frequency.setValueAtTime(startHz, now);
    filter.frequency.exponentialRampToValueAtTime(peakHz, now + 0.32);
    filter.frequency.exponentialRampToValueAtTime(endHz, now + dur);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(0.22, now + 0.12);
    nGain.gain.setValueAtTime(0.19, now + 1.0);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    noise.connect(filter).connect(nGain).connect(this.getSfxOutput(ctx));
    noise.start(now);

    // Guttural dragon throat resonance beneath the breath jet
    const growl = ctx.createOscillator();
    const gFilter = ctx.createBiquadFilter();
    const gGain = ctx.createGain();
    growl.type = 'sawtooth';
    growl.frequency.setValueAtTime(element === 'lightning' ? 140 : 88, now);
    growl.frequency.linearRampToValueAtTime(element === 'lightning' ? 96 : 62, now + dur);
    gFilter.type = 'lowpass';
    gFilter.frequency.value = 380;
    gGain.gain.setValueAtTime(0.001, now);
    gGain.gain.linearRampToValueAtTime(0.11, now + 0.15);
    gGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    growl.connect(gFilter).connect(gGain).connect(this.getSfxOutput(ctx));
    growl.start(now);
    growl.stop(now + dur + 0.04);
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
      osc.connect(filter).connect(gain).connect(this.getSfxOutput(ctx));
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
      src.connect(hp).connect(g).connect(this.getSfxOutput(ctx));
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
      osc.connect(gain).connect(this.getSfxOutput(ctx));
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
      osc.connect(gain).connect(this.getSfxOutput(ctx));
      osc.start(now);
      osc.stop(now + 0.92);
    });
  }

  public playRivalNecroArrival(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Sinister descending necrotic organ chord + eerie chime
    [146.83, 174.61, 207.65, 293.66].forEach((f, idx) => {
      const t0 = now + idx * 0.08;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, t0);
      osc.frequency.exponentialRampToValueAtTime(f * 0.86, t0 + 0.9);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1100, t0);
      filter.frequency.exponentialRampToValueAtTime(240, t0 + 0.9);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.075, t0 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.95);
      osc.connect(filter).connect(gain).connect(this.getSfxOutput(ctx));
      osc.start(t0);
      osc.stop(t0 + 1.0);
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
      osc.connect(gain).connect(this.getSfxOutput(ctx));
      osc.start(now + i * 0.11);
      osc.stop(now + i * 0.11 + 0.48);
    });
  }

  public playBossDeathZoom(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Deep dramatic bass impact + metallic shatter sweep
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.72);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.78);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(160, now + 0.75);
    osc.connect(filter).connect(gain).connect(this.getSfxOutput(ctx));
    osc.start(now);
    osc.stop(now + 0.8);
    this.noiseBurst(ctx, 0.32, 720, 0.11);
  }

  public playBossSoulPickup(
    theme: 'fire' | 'ice' | 'lightning' | 'omni' | 'necromancer' | 'arcane' | 'squirrel' | 'champion'
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Thematic explosion accent
    if (theme === 'fire') {
      this.noiseBurst(ctx, 0.45, 860, 0.14);
    } else if (theme === 'ice') {
      this.noiseBurst(ctx, 0.34, 2400, 0.11);
    } else if (theme === 'lightning') {
      this.noiseBurst(ctx, 0.28, 3200, 0.13);
    } else if (theme === 'omni') {
      this.noiseBurst(ctx, 0.55, 1600, 0.15);
    }

    // Harmonic soul-claim chord (Rival Necromancer gets eerie rising arcane shimmer)
    const freqs =
      theme === 'necromancer'
        ? [293.66, 349.23, 440, 587.33, 698.46, 880]
        : theme === 'ice'
          ? [392, 523.25, 659.25, 783.99]
          : theme === 'lightning'
            ? [329.63, 493.88, 659.25, 987.77]
            : theme === 'omni'
              ? [220, 329.63, 440, 554.37, 659.25, 880]
              : [261.63, 329.63, 392, 523.25];

    freqs.forEach((f, idx) => {
      const t0 = now + idx * (theme === 'necromancer' ? 0.065 : 0.08);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = theme === 'necromancer' || theme === 'arcane' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, t0);
      if (theme === 'necromancer') {
        osc.frequency.exponentialRampToValueAtTime(f * 1.18, t0 + 0.55);
      }
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.09, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.65);
      osc.connect(gain).connect(this.getSfxOutput(ctx));
      osc.start(t0);
      osc.stop(t0 + 0.68);
    });
  }

  public playPlayerDeathSlowMo(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Slow-motion falling dark minor chord + ghostly wind exhale
    const chord = [220, 174.61, 130.81, 87.31];
    chord.forEach((f, idx) => {
      const t0 = now + idx * 0.14;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === chord.length - 1 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, t0);
      osc.frequency.exponentialRampToValueAtTime(f * 0.72, t0 + 1.9);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(620, t0);
      filter.frequency.exponentialRampToValueAtTime(140, t0 + 1.9);
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.linearRampToValueAtTime(0.08, t0 + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 2.05);
      osc.connect(filter).connect(gain).connect(this.getSfxOutput(ctx));
      osc.start(t0);
      osc.stop(t0 + 2.1);
    });
    this.noiseBurst(ctx, 1.35, 420, 0.09);
  }

  private noiseBurst(ctx: AudioContext, duration: number, cutoffHz: number, volume: number): void {
    this.noiseBurstTo(ctx, this.getSfxOutput(ctx), duration, cutoffHz, volume);
  }

  private noiseBurstTo(
    ctx: AudioContext,
    dest: AudioNode,
    duration: number,
    cutoffHz: number,
    volume: number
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
    filter.type = 'lowpass';
    filter.frequency.value = cutoffHz;

    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    source.connect(filter).connect(gain).connect(dest);
    source.start(now);
  }
}

export const sound = new SoundEngine();
