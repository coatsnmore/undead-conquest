import { computeBoneShieldMaxHp } from '../sim/hordeRules';
import {
  computeHordeReplenishSpiritCost,
  computeMaxSouls,
  computeSoulHealPerPoint,
} from '../sim/soulEconomy';
import {
  getSpellDisplayDamage,
  getSpellTierSpec,
  ROMAN_TIER,
  SPELL_DEFS,
  SPELL_ORDER,
  UNIT_STATS,
  type CampaignState,
  type SpellId,
  type UnitKind,
} from '../types';

export interface CharacterRuntimeSnapshot {
  hp?: number;
  maxHp?: number;
  mana?: number;
  maxMana?: number;
  shieldHp?: number;
  shieldMaxHp?: number;
  souls?: number;
  maxSouls?: number;
  skeletonCount?: number;
  skeletonBreakdown?: { basic: number; archer: number; healer: number; brute: number };
}

export interface CharacterStatRow {
  label: string;
  value: string;
  accent?: string;
}

export type CharacterReturnTarget = 'title' | 'battle' | 'pause' | 'region' | 'world';

export function resolveCharacterReturnLabel(returnTo: CharacterReturnTarget): string {
  switch (returnTo) {
    case 'title':
      return 'Back to Campaign Menu [C / Esc]';
    case 'world':
      return 'Back to Region Map [C / Esc]';
    case 'region':
      return 'Back to Atlas Map [C / Esc]';
    case 'pause':
      return 'Back to Pause [C / Esc]';
    default:
      return 'Return to Battle [C / Esc]';
  }
}

/**
 * Large invisible 3D bounding box around the Character Screen graveyard diorama.
 * Comfortably encompasses the entire horde (including 40% larger Dragons & 30% larger Golems)
 * while strictly preventing the player's zoom/drag camera from ever escaping the scene!
 */
export const CHARACTER_SHOWCASE_CAMERA_BOX = {
  minX: -7.5,
  maxX: 7.5,
  minY: 0.9,
  maxY: 7.4,
  minZ: -6.8,
  maxZ: 11.8,
  minDistance: 2.8,
  maxDistance: 12.2,
  minPitch: 0.08,
  maxPitch: 1.05,
  targetMinX: -4.2,
  targetMaxX: 4.2,
  targetMinY: 0.45,
  targetMaxY: 3.6,
  targetMinZ: -4.8,
  targetMaxZ: 2.4,
} as const;

export interface ShowcaseCameraState {
  yaw: number;
  pitch: number;
  distance: number;
  targetX: number;
  targetY: number;
  targetZ: number;
}

export function clampShowcaseCameraPosition(state: ShowcaseCameraState): {
  state: ShowcaseCameraState;
  x: number;
  y: number;
  z: number;
} {
  const b = CHARACTER_SHOWCASE_CAMERA_BOX;
  const distance = Math.max(b.minDistance, Math.min(b.maxDistance, state.distance));
  const pitch = Math.max(b.minPitch, Math.min(b.maxPitch, state.pitch));
  const targetX = Math.max(b.targetMinX, Math.min(b.targetMaxX, state.targetX));
  const targetY = Math.max(b.targetMinY, Math.min(b.targetMaxY, state.targetY));
  const targetZ = Math.max(b.targetMinZ, Math.min(b.targetMaxZ, state.targetZ));
  const horiz = Math.cos(pitch) * distance;
  const rawX = targetX + Math.sin(state.yaw) * horiz;
  const rawY = targetY + Math.sin(pitch) * distance;
  const rawZ = targetZ + Math.cos(state.yaw) * horiz;
  return {
    state: { yaw: state.yaw, pitch, distance, targetX, targetY, targetZ },
    x: Math.max(b.minX, Math.min(b.maxX, rawX)),
    y: Math.max(b.minY, Math.min(b.maxY, rawY)),
    z: Math.max(b.minZ, Math.min(b.maxZ, rawZ)),
  };
}

export interface CharacterSpellStat {
  id: SpellId;
  icon: string;
  name: string;
  tierRoman: string;
  damage: number;
  manaCost: number;
  cooldownSec: number;
  summary: string;
  unlocked: boolean;
}

export interface CharacterStatsSummary {
  vitals: CharacterStatRow[];
  offense: CharacterStatRow[];
  horde: CharacterStatRow[];
  spells: CharacterSpellStat[];
  hordeShowcaseKinds: UnitKind[];
  activeTalentCount: number;
  lieutenantCount: number;
}

/**
 * Pure deterministic aggregator computing EVERY gameplay stat & animated horde showcase roster
 * for the Character Screen (`C` key / Pause Menu).
 */
export function buildCharacterStatsSummary(
  state: CampaignState,
  runtime?: CharacterRuntimeSnapshot
): CharacterStatsSummary {
  const maxHp = Math.round(runtime?.maxHp ?? Math.max(80, UNIT_STATS.necromancer.maxHp + state.maxHpBonus));
  const curHp = Math.round(runtime?.hp ?? maxHp);
  const maxMana = Math.round(runtime?.maxMana ?? Math.max(40, 100 + state.maxManaBonus));
  const curMana = Math.round(runtime?.mana ?? maxMana);
  const armor = UNIT_STATS.necromancer.armor + (state.armorBonus ?? 0);
  const moveSpeed = +(UNIT_STATS.necromancer.speed * (state.moveSpeedMult ?? 1)).toFixed(2);
  const shieldMax = Math.round(
    runtime?.shieldMaxHp ??
      computeBoneShieldMaxHp(state.maxHpBonus, state.shieldHpBonus ?? 0, state.talents?.talent_shield ?? 0)
  );
  const shieldCur = Math.round(runtime?.shieldHp ?? 0);
  const maxSouls = Math.round(
    runtime?.maxSouls ?? computeMaxSouls(state.skeletonCap, state.soulMeterUpgradeBonus ?? 0)
  );
  const curSouls = Math.round(runtime?.souls ?? maxSouls);
  const spiritRank = state.talents?.talent_spirit_roots ?? 0;
  const raiseCost = computeHordeReplenishSpiritCost(spiritRank);
  const healPerSoul = computeSoulHealPerPoint(state.soulSiphonHeal);
  const manaRegen = +(11 + state.manaRegenBonus).toFixed(1);
  const spellPowerPct = Math.round(state.spellPower * 100);
  const critPct = Math.round((state.critChance ?? 0) * 100);
  const cdrPct = Math.round(Math.max(0, (1 - (state.cooldownMult ?? 1)) * 100));

  const activeTalentCount = Object.values(state.talents ?? {}).reduce((a, b) => a + b, 0);
  const squirrelKingCount = state.squirrelKings?.length ?? 0;
  const zombieKingCount = state.zombieKings?.length ?? 0;
  const lieutenantCount =
    state.dragons.length + state.golems.length + state.apprentices.length + squirrelKingCount + zombieKingCount;

  const vitals: CharacterStatRow[] = [
    { label: 'Life', value: `${curHp} / ${maxHp}`, accent: '#ff7675' },
    { label: 'Bone Shield', value: shieldCur > 0 ? `${shieldCur} / ${shieldMax}` : `Max ${shieldMax}`, accent: '#7be8c4' },
    { label: 'Armor', value: `${armor}`, accent: '#cfd6e2' },
    { label: 'HP Regen', value: `+${state.hpRegen.toFixed(1)} /s`, accent: '#78e08f' },
    { label: 'Soul Heal-First', value: `+${healPerSoul} HP / Soul`, accent: '#62e688' },
    { label: 'Move Speed', value: `${moveSpeed} (${Math.round((state.moveSpeedMult ?? 1) * 100)}%)`, accent: '#9cf0ff' },
  ];

  const offense: CharacterStatRow[] = [
    { label: 'Mana', value: `${curMana} / ${maxMana}`, accent: '#70b8ff' },
    { label: 'Mana Regen', value: `+${manaRegen} /s`, accent: '#70b8ff' },
    { label: 'Spell Power', value: `${spellPowerPct}%`, accent: '#df78ff' },
    { label: 'Crit Chance', value: `${critPct}%`, accent: '#ffd166' },
    { label: 'Cooldown Red.', value: `${cdrPct}%`, accent: '#8af0ff' },
    { label: 'Homing Rank', value: state.homingLevel > 0 ? `Tier ${ROMAN_TIER[state.homingLevel] ?? state.homingLevel}` : 'None', accent: '#78e08f' },
  ];

  const horde: CharacterStatRow[] = [
    { label: 'Skeleton Cap', value: `${runtime?.skeletonCount ?? state.startingSkeletons} / ${state.skeletonCap}`, accent: '#dfd6c3' },
    { label: 'Soul Meter', value: `${curSouls} / ${maxSouls}`, accent: '#6df2cf' },
    { label: 'Raise Cost', value: `${raiseCost} Souls`, accent: '#c094ff' },
    {
      label: 'Lieutenants',
      value: `${lieutenantCount} (🐉${state.dragons.length} 🧟👑${zombieKingCount + squirrelKingCount} 🗿${state.golems.length} 🧙${state.apprentices.length})`,
      accent: '#ffd166',
    },
    { label: 'Stolen Gold', value: `${Math.floor(state.stolenGold)}g`, accent: '#ffd166' },
    { label: 'Talents Invested', value: `${activeTalentCount} pts`, accent: '#ffe07a' },
  ];

  const spells: CharacterSpellStat[] = SPELL_ORDER.map((id) => {
    const def = SPELL_DEFS[id];
    const tier = state.spellLevels[id] ?? 1;
    const spec = getSpellTierSpec(id, tier);
    const cdMult =
      (state.cooldownMult ?? 1) *
      (id === 'magic_missile' ? Math.max(0.65, 1 - (state.talents?.talent_missile ?? 0) * 0.1) : 1);
    return {
      id,
      icon: def.icon,
      name: spec.tierName,
      tierRoman: ROMAN_TIER[tier] ?? 'I',
      damage: getSpellDisplayDamage(id, tier, state.spellPower),
      manaCost: spec.manaCost,
      cooldownSec: +Math.max(0.18, spec.cooldown * cdMult).toFixed(2),
      summary: spec.summary,
      unlocked: state.unlockedSpells.includes(id),
    };
  });

  // Build representative animated horde showcase behind the Necromancer in the graveyard diorama
  const hordeShowcaseKinds: UnitKind[] = [];
  for (const d of state.dragons.slice(0, 2)) {
    hordeShowcaseKinds.push(
      d.element === 'fire' ? 'ally_dragon_fire' : d.element === 'ice' ? 'ally_dragon_ice' : 'ally_dragon_lightning'
    );
  }
  for (let i = 0; i < Math.min(1, squirrelKingCount); i++) {
    hordeShowcaseKinds.push('ally_squirrel_king');
  }
  for (const zk of (state.zombieKings ?? []).slice(0, 2)) {
    hordeShowcaseKinds.push(zk.kind);
  }
  for (const g of state.golems.slice(0, 2)) {
    hordeShowcaseKinds.push(
      g.variant === 'clay' ? 'golem_clay' : g.variant === 'stone' ? 'golem_stone' : 'golem_blood'
    );
  }
  for (const ap of state.apprentices.slice(0, 2)) {
    hordeShowcaseKinds.push(
      ap.element === 'fire' ? 'apprentice_fire' : ap.element === 'ice' ? 'apprentice_ice' : 'apprentice_lightning'
    );
  }
  // Always include iconic skeleton ranks, a Horde Bat & a graveyard skeleton ghost behind the Necromancer!
  const coreRanks: UnitKind[] = [
    'skeleton_brute',
    'skeleton',
    'skeleton_archer',
    'skeleton_healer',
    'ally_bat',
    'skeleton_ghost',
  ];
  for (const k of coreRanks) {
    if (hordeShowcaseKinds.length < 9) hordeShowcaseKinds.push(k);
  }

  return {
    vitals,
    offense,
    horde,
    spells,
    hordeShowcaseKinds,
    activeTalentCount,
    lieutenantCount,
  };
}
