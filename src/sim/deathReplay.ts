import { resolvePlayerCharacterName } from '../core/progression';
import type { Faction, TownTheme, UnitKind } from '../types';

export const DEATH_REPLAY_CONFIG = {
  /** Capture the last 4.5 seconds leading up to death (short, punchy kill-cam). */
  maxDurationSec: 4.5,
  /** 15 Hz keyframe sampling -> smooth 60fps interpolation with negligible combat overhead. */
  sampleIntervalSec: 1 / 15,
  /** World radius around the Necromancer captured in each replay frame. */
  captureRadius: 20,
  /** Maximum recent damage events preserved in the written death log. */
  maxHitEvents: 10,
} as const;

export interface DeathReplayUnitSample {
  id: number;
  x: number;
  z: number;
  kind: UnitKind;
  faction: Faction;
  radius: number;
  hpRatio: number;
  isBoss: boolean;
  betrayed: boolean;
}

export interface DeathReplayProjSample {
  x: number;
  z: number;
  color: number;
  hostile: boolean;
}

export interface DeathReplayHazardSample {
  x: number;
  z: number;
  radius: number;
  progress: number;
  color: number;
}

export interface DeathReplayFrame {
  /** Timestamp in seconds relative to battle start (normalized to 0..duration on finalize). */
  t: number;
  playerX: number;
  playerZ: number;
  playerHp: number;
  playerMaxHp: number;
  shieldHp: number;
  playerHitFlash: boolean;
  playerDead: boolean;
  units: DeathReplayUnitSample[];
  projectiles: DeathReplayProjSample[];
  hazards: DeathReplayHazardSample[];
}

export interface DeathHitEvent {
  /** Seconds relative to battle start (normalized on finalize). */
  t: number;
  /** Seconds before death (0.0 for the fatal blow, negative for earlier hits). */
  relSec: number;
  damage: number;
  blocked: number;
  hpBefore: number;
  hpAfter: number;
  sourceLabel: string;
  sourceUnitId?: number;
  sourceKind?: UnitKind;
  fatal: boolean;
  x: number;
  z: number;
}

export interface DeathReplayData {
  playerName?: string;
  townName: string;
  townTheme: TownTheme;
  waveLabel: string;
  realmLevel: number;
  durationSec: number;
  skeletonsRemaining: number;
  killerLabel: string;
  killerUnitId?: number;
  causeReason: string;
  frames: DeathReplayFrame[];
  hits: DeathHitEvent[];
}

export interface DeathNarrative {
  headline: string;
  summary: string;
  hitLines: string[];
  killerLabel: string;
  totalDamageTaken: number;
  totalBlocked: number;
}

const UNIT_KIND_LABELS: Record<UnitKind, string> = {
  necromancer: 'Necromancer',
  skeleton: 'Skeleton Warrior',
  skeleton_archer: 'Skeleton Archer',
  skeleton_healer: 'Bone Mender',
  skeleton_brute: 'Skeleton Brute',
  skeleton_mage: 'Skeleton Mage',
  skeleton_ghost: 'Friendly Skeleton Ghost',
  spirit_neutral: 'Grave Wraith',
  spirit_fire: 'Cinder Wraith',
  spirit_ice: 'Frost Specter',
  spirit_lightning: 'Storm Phantom',
  spirit_forest: 'Briar Banshee',
  spirit_cave: 'Echo Poltergeist',
  spirit_arcane: 'Void Apparition',
  spirit_mountain: 'Crag Revenant',
  ally_bat: 'Vampire Horde Bat',
  ally_spider: 'Zombified Forest Spider',
  apprentice_fire: 'Fire Cultist',
  apprentice_ice: 'Frost Cultist',
  apprentice_lightning: 'Storm Cultist',
  golem_clay: 'Clay Colossus',
  golem_stone: 'Stone Monolith',
  golem_blood: 'Blood Reaver',
  ally_dragon_fire: 'Undead Fire Dragon',
  ally_dragon_ice: 'Undead Frost Dragon',
  ally_dragon_lightning: 'Undead Storm Dragon',
  ally_squirrel_king: 'Zombified Squirrel King',
  ally_king: 'Zombified Realm King',
  ally_king_fire: 'Zombified Fire King',
  ally_king_ice: 'Zombified Ice King',
  ally_king_lightning: 'Zombified Storm King',
  ally_omniking: 'Zombified Omniking',
  ally_bear_king: 'Zombified Bear King',
  ally_raccoon_king: 'Zombified Raccoon King',
  ally_two_headed_ogre: 'Zombified Two-Headed Ogre',
  ally_hill_giant_king: 'Zombified Hill Giant King',
  militia: 'Town Militia',
  archer: 'Town Archer',
  crossbowman: 'Crossbowman',
  knight: 'Armored Knight',
  giant: 'Town Giant',
  bear: 'Dire Forest Bear',
  bear_king: 'Bear King',
  raccoon_king: 'Raccoon King',
  polar_bear: 'Polar Bear',
  yeti: 'Frost Yeti',
  lightning_eagle: 'Storm Eagle',
  fire_elemental: 'Fire Elemental',
  squirrel: 'Frenzied Squirrel',
  squirrel_king: 'Squirrel King',
  bat: 'Vampire Bat',
  flying_demon: 'Flying Demon',
  imp: 'Forest Imp',
  wolf: 'Dire Wolf',
  spider: 'Forest Spider',
  snake: 'Forest Viper',
  lumberjack: 'Forest Lumberjack',
  goblin: 'Cave Goblin',
  ogre: 'Cave Ogre Mini-Boss',
  orc: 'Forest Orc Warlord',
  troll: 'Axe-Throwing Troll',
  hydra: 'Flame-Spitting Hydra',
  two_headed_ogre: 'Two-Headed Cyclops Ogre',
  hill_giant_king: 'Hill Giant King',
  gryphon: 'Mountain Gryphon',
  gargoyle: 'Town Stone Gargoyle',
  goblin_king: 'Goblin King',
  bison: 'Plains Bison',
  zebra: 'Savanna Zebra',
  elephant: 'War Elephant',
  monkey: 'Plains Baboon',
  plains_shaman: 'Plains Shaman',
  lion: 'Pride Lion',
  lion_king: 'The Lion King',
  town_halberdier: 'Town Halberdier',
  plague_alchemist: 'Plague Alchemist',
  hound_master: 'Town War-Hound',
  mountain_ram: 'Ironhorn Ram',
  stone_slinger: 'Crag Stone-Slinger',
  rune_dwarf: 'Alpine Runeguard',
  cave_troll: 'Subterranean Rock Troll',
  spore_shaman: 'Glowcap Spore Shaman',
  tunnel_stalker: 'Cave Tunnel Stalker',
  hyena_raider: 'Savanna Hyena',
  rhino_charger: 'Armored Savanna Rhino',
  vulture_swooper: 'Dust Bowl Vulture',
  briar_ent: 'Briar Treant',
  thorn_sprite: 'Thorn Sprite',
  dire_boar: 'Razorback Dire Boar',
  arcane_sentinel: 'Arcane Stone Sentinel',
  spell_weaver: 'Grimoire Spell-Weaver',
  void_acolyte: 'Void-Touched Acolyte',
  magma_hound: 'Molten Hellhound',
  cinder_archer: 'Ashen Flame-Archer',
  obsidian_knight: 'Obsidian Pyre-Knight',
  frost_wisp: 'Glacial Ice Wisp',
  glacial_golem: 'Icebound Glacial Brute',
  winter_wolf: 'Snowfang Winter Wolf',
  storm_valkyrie: 'Tempest Valkyrie',
  volt_hound: 'Arc-Charged Storm Hound',
  tesla_acolyte: 'Coil Acolyte',
  imperial_paladin: 'Omnicrown Paladin',
  astral_mage: 'Celestial Magister',
  aegis_warden: 'Obsidian Aegis Warden',
  earth_elemental: 'Giant Earth Elemental',
  abyssal_demon: 'Abyssal Arch-Demon',
  hell_hound: 'Abyssal Hellhound',
  chicken: 'Village Chicken',
  cleric: 'Town Cleric',
  mage: 'Battle Mage',
  arcane_archmage: 'Rare Temple Archmage',
  rival_necromancer: 'Rival Necromancer',
  champion: 'Town Champion',
  dragon_fire: 'Fire Dragon',
  dragon_ice: 'Ice Dragon',
  dragon_lightning: 'Storm Dragon',
  king: 'Realm King',
  king_fire: 'Fire King',
  king_ice: 'Frost King',
  king_lightning: 'Storm King',
  omniking: 'The Omniking',
};

export function formatUnitKindLabel(kind: UnitKind): string {
  return UNIT_KIND_LABELS[kind] ?? kind;
}

export function describeAttackerLabel(unit: {
  kind: UnitKind;
  bossName?: string;
  betrayedTimer?: number;
  isRogueDragon?: boolean;
}): string {
  const base = unit.bossName?.trim() || formatUnitKindLabel(unit.kind);
  if ((unit.betrayedTimer ?? 0) > 0) {
    return `Betrayed ${base}`;
  }
  if (unit.isRogueDragon && !base.toLowerCase().includes('rogue')) {
    return `Rogue ${base}`;
  }
  return base;
}

/**
 * Lightweight circular recorder that tracks the last ~4.5 seconds of combat around
 * the Necromancer and recent incoming hits so the Game Over screen can play back
 * a crisp kill-cam and print an exact written chronicle of how the player died.
 */
export class DeathReplayRecorder {
  private frames: DeathReplayFrame[] = [];
  private hits: DeathHitEvent[] = [];
  private sampleAccum = 0;

  public reset(): void {
    this.frames = [];
    this.hits = [];
    this.sampleAccum = 0;
  }

  public shouldSample(dt: number): boolean {
    this.sampleAccum += dt;
    if (this.sampleAccum >= DEATH_REPLAY_CONFIG.sampleIntervalSec) {
      this.sampleAccum %= DEATH_REPLAY_CONFIG.sampleIntervalSec;
      return true;
    }
    return false;
  }

  public pushFrame(frame: DeathReplayFrame): void {
    this.frames.push(frame);
    const cutoff = frame.t - DEATH_REPLAY_CONFIG.maxDurationSec;
    while (this.frames.length > 2 && this.frames[0].t < cutoff) {
      this.frames.shift();
    }
  }

  public recordHit(hit: Omit<DeathHitEvent, 'relSec'>): void {
    this.hits.push({ ...hit, relSec: 0 });
    const cutoff = hit.t - (DEATH_REPLAY_CONFIG.maxDurationSec + 1.5);
    while (this.hits.length > DEATH_REPLAY_CONFIG.maxHitEvents && this.hits[0].t < cutoff) {
      this.hits.shift();
    }
    if (this.hits.length > DEATH_REPLAY_CONFIG.maxHitEvents) {
      this.hits.splice(0, this.hits.length - DEATH_REPLAY_CONFIG.maxHitEvents);
    }
  }

  public finalize(meta: {
    playerName?: string;
    deathTimeSec: number;
    townName: string;
    townTheme: TownTheme;
    waveLabel: string;
    realmLevel: number;
    skeletonsRemaining: number;
    causeReason: string;
    fallbackKiller?: string;
    finalFrame?: DeathReplayFrame;
  }): DeathReplayData {
    if (meta.finalFrame) {
      this.pushFrame(meta.finalFrame);
    }

    const endT =
      this.frames.length > 0
        ? Math.max(meta.deathTimeSec, this.frames[this.frames.length - 1].t)
        : meta.deathTimeSec;
    const startT =
      this.frames.length > 0
        ? this.frames[0].t
        : Math.max(0, endT - DEATH_REPLAY_CONFIG.maxDurationSec);
    const durationSec = Math.max(0.25, +(endT - startT).toFixed(2));

    const normFrames: DeathReplayFrame[] = this.frames.map((f) => ({
      ...f,
      t: Math.max(0, +(f.t - startT).toFixed(3)),
    }));

    const windowCutoff = startT - 1.0;
    const relevantHits = this.hits
      .filter((h) => h.t >= windowCutoff || h.fatal)
      .slice(-6)
      .map((h) => ({
        ...h,
        t: Math.max(0, +(h.t - startT).toFixed(2)),
        relSec: Math.min(0, +(h.t - endT).toFixed(1)),
      }));

    const fatalHit =
      [...relevantHits].reverse().find((h) => h.fatal) ??
      relevantHits[relevantHits.length - 1] ??
      null;

    const killerLabel =
      fatalHit?.sourceLabel ?? meta.fallbackKiller ?? 'Enemy Forces';

    return {
      playerName: meta.playerName,
      townName: meta.townName,
      townTheme: meta.townTheme,
      waveLabel: meta.waveLabel,
      realmLevel: meta.realmLevel,
      durationSec,
      skeletonsRemaining: meta.skeletonsRemaining,
      killerLabel,
      killerUnitId: fatalHit?.sourceUnitId,
      causeReason: meta.causeReason,
      frames: normFrames,
      hits: relevantHits,
    };
  }
}

/**
 * Generates a crisp, readable written chronicle explaining exactly how the Necromancer died,
 * including headline, concise summary paragraph, and timestamped play-by-play hit log.
 */
export function buildDeathNarrative(replay: DeathReplayData): DeathNarrative {
  const hero = resolvePlayerCharacterName(replay.playerName);
  const hits = replay.hits;
  const totalDamageTaken = hits.reduce((sum, h) => sum + h.damage, 0);
  const totalBlocked = hits.reduce((sum, h) => sum + h.blocked, 0);
  const fatalHit = [...hits].reverse().find((h) => h.fatal) ?? hits[hits.length - 1] ?? null;

  const isRoyalCrusade =
    replay.causeReason.toLowerCase().includes('royal gold pool') ||
    replay.killerLabel.toLowerCase().includes('crusade');

  let headline: string;
  if (isRoyalCrusade) {
    headline = `${hero} was overwhelmed by the Royal Crusade (100% Royal Gold Pool) in ${replay.townName}`;
  } else if (fatalHit && fatalHit.damage > 0) {
    headline = `${hero} was slain by ${fatalHit.sourceLabel} for ${fatalHit.damage} damage`;
  } else {
    headline = `${hero} fell to ${replay.killerLabel} in ${replay.townName}`;
  }

  let summary: string;
  if (isRoyalCrusade) {
    summary = `In ${replay.townName} (${replay.waveLabel}), the Crown's Royal Gold Pool reached 100%, funding an unstoppable Crusade that swept away ${hero}'s remaining ${replay.skeletonsRemaining} skeleton${replay.skeletonsRemaining === 1 ? '' : 's'}.`;
  } else if (hits.length === 0) {
    summary = `${hero} fell in ${replay.townName} (${replay.waveLabel}) against ${replay.killerLabel} with ${replay.skeletonsRemaining} skeleton${replay.skeletonsRemaining === 1 ? '' : 's'} remaining.`;
  } else {
    const spanSec = Math.max(0.2, Math.abs(hits[0].relSec));
    const priorSources = Array.from(
      new Set(
        hits
          .slice(0, -1)
          .filter((h) => h.damage > 0)
          .map((h) => h.sourceLabel)
      )
    ).slice(0, 2);
    const shieldClause =
      totalBlocked > 0 ? ` (${totalBlocked} absorbed by Bone Shield)` : '';
    const weakenClause =
      priorSources.length > 0
        ? ` After taking hits from ${priorSources.join(' and ')},`
        : '';
    const finishingDmg = fatalHit ? fatalHit.damage : totalDamageTaken;
    const skelClause =
      replay.skeletonsRemaining > 0
        ? `while ${replay.skeletonsRemaining} skeleton${replay.skeletonsRemaining === 1 ? '' : 's'} still fought on`
        : 'after their skeleton guard collapsed';

    summary = `In ${replay.townName} (${replay.waveLabel}), ${hero} suffered ${totalDamageTaken} damage across ${hits.length} hit${hits.length === 1 ? '' : 's'} over the final ${spanSec.toFixed(1)}s${shieldClause}.${weakenClause} ${replay.killerLabel} delivered the fatal blow (-${finishingDmg} HP) ${skelClause}.`;
  }

  const hitLines: string[] = hits.map((h) => {
    const tLabel = h.fatal || Math.abs(h.relSec) < 0.05 ? '0.0s' : `${h.relSec.toFixed(1)}s`;
    const blockedText = h.blocked > 0 ? ` (${h.blocked} blocked)` : '';
    if (h.fatal) {
      return `${tLabel} · ☠ FATAL: ${h.sourceLabel} dealt ${h.damage} dmg${blockedText} (HP ${Math.max(0, Math.ceil(h.hpBefore))} → 0)`;
    }
    if (h.damage <= 0 && h.blocked > 0) {
      return `${tLabel} · 🦴 Bone Shield blocked ${h.blocked} dmg from ${h.sourceLabel}`;
    }
    return `${tLabel} · ${h.sourceLabel} dealt ${h.damage} dmg${blockedText} (HP ${Math.max(0, Math.ceil(h.hpBefore))} → ${Math.max(0, Math.ceil(h.hpAfter))})`;
  });

  if (hitLines.length === 0) {
    hitLines.push(`0.0s · ☠ ${replay.causeReason}`);
  }

  return {
    headline,
    summary,
    hitLines,
    killerLabel: replay.killerLabel,
    totalDamageTaken,
    totalBlocked,
  };
}
