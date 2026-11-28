import type { Difficulty, Faction, SkeletonKind, UnitKind } from '../types';

export interface SkeletonBreakdown {
  basic: number;
  archer: number;
  healer: number;
  brute: number;
}

export type RoyalGoldAlert = 'none' | 'mobilized' | 'bounty';

export interface BossDialogueInfo {
  role: string;
  quote: string;
  colorHex: number;
  colorCss: string;
}

/**
 * Enforces a Wide-Pyramid Horde Power & Distribution Hierarchy (left -> right):
 * basic skeleton (66%) >> skeleton_archer (18%) > skeleton_healer (10%) > skeleton_brute (6%)
 * (optional commandRank from Talent Tree nudges elite shares up slightly while preserving the wide pyramid).
 */
export function pickNextSkeletonKind(b: SkeletonBreakdown, commandRank = 0): SkeletonKind {
  const total = b.basic + b.archer + b.healer + b.brute;
  if (b.basic < 3) return 'skeleton';

  const eliteBoost = Math.min(3, Math.max(0, commandRank)) * 0.02;
  const shareBasic = 0.66 - eliteBoost * 2;
  const shareArcher = 0.18 + eliteBoost * 0.7;
  const shareHealer = 0.1 + eliteBoost * 0.65;
  const shareBrute = 0.06 + eliteBoost * 0.65;

  const nextTotal = total + 1;
  const candidates: Array<{ kind: SkeletonKind; deficit: number; allowed: boolean }> = [
    { kind: 'skeleton', deficit: nextTotal * shareBasic - b.basic, allowed: true },
    { kind: 'skeleton_archer', deficit: nextTotal * shareArcher - b.archer, allowed: b.archer < b.basic },
    { kind: 'skeleton_healer', deficit: nextTotal * shareHealer - b.healer, allowed: b.healer < b.archer },
    { kind: 'skeleton_brute', deficit: nextTotal * shareBrute - b.brute, allowed: b.brute < b.healer },
  ];

  let best: SkeletonKind = 'skeleton';
  let bestDeficit = -Infinity;
  for (const c of candidates) {
    if (c.allowed && c.deficit > bestDeficit) {
      bestDeficit = c.deficit;
      best = c.kind;
    }
  }
  return best;
}

/**
 * Combat target validity including:
 * - 3-way Wild Dire Bear Lone-Bear Rule (lone Bear fights both player & enemy)
 * - 3-way Rogue Dragon Intrusion Rule (Rogue Dragon fights both player & enemy, and both fight it!)
 * - Arcane Archmage "Uprising" Betrayal Rule (temporarily corrupted skeletons attack loyal player forces)
 */
export function isValidCombatTarget(
  attacker: {
    id: number;
    kind: UnitKind;
    faction: Faction;
    betrayedTimer?: number;
    isRogueDragon?: boolean;
  },
  candidate: {
    id: number;
    dead: boolean;
    faction: Faction;
    betrayedTimer?: number;
  },
  livingBears: number
): boolean {
  if (candidate.dead || candidate.id === attacker.id) return false;

  // Arcane Uprising: corrupted player skeletons temporarily turn against loyal player forces!
  if ((attacker.betrayedTimer ?? 0) > 0) {
    return candidate.faction === 'player' && (candidate.betrayedTimer ?? 0) <= 0;
  }

  // 3-way Rogue Dragon Intrusion: interrupts the siege and attacks BOTH player and town defenders!
  if (
    attacker.isRogueDragon ||
    (attacker.faction === 'wild' &&
      (attacker.kind === 'dragon_fire' ||
        attacker.kind === 'dragon_ice' ||
        attacker.kind === 'dragon_lightning'))
  ) {
    return candidate.faction === 'player' || candidate.faction === 'enemy';
  }

  if (attacker.kind === 'bear') {
    return livingBears <= 1
      ? candidate.faction === 'player' || candidate.faction === 'enemy'
      : candidate.faction === 'player';
  }
  if (attacker.faction === 'player') return candidate.faction !== 'player';
  return candidate.faction !== 'enemy';
}

export function getRoyalGoldAlert(royalGold: number): RoyalGoldAlert {
  if (royalGold >= 75) return 'bounty';
  if (royalGold >= 50) return 'mobilized';
  return 'none';
}

export function computeUnitScaling(params: {
  faction: Faction;
  difficulty: Difficulty;
  realmLevel: number;
  nodeTier: number | null;
  royalGold: number;
  isCampaign: boolean;
}): { hpMult: number; dmgMult: number } {
  const isHostile = params.faction === 'enemy' || params.faction === 'wild';
  if (!isHostile) return { hpMult: 1, dmgMult: 1 };

  const diffHpMult =
    params.difficulty === 'easy' ? 0.76 : params.difficulty === 'hard' ? 1.32 : 1.0;
  const diffDmgMult =
    params.difficulty === 'easy' ? 0.74 : params.difficulty === 'hard' ? 1.28 : 1.0;
  const perTier =
    params.difficulty === 'easy' ? 0.1 : params.difficulty === 'hard' ? 0.18 : 0.15;
  const realmLvl = Math.max(1, params.realmLevel);
  const tierScale = params.nodeTier !== null ? 1 + params.nodeTier * perTier : 1;
  const realmHpScale =
    1 + (realmLvl - 1) * (params.difficulty === 'easy' ? 0.22 : params.difficulty === 'hard' ? 0.34 : 0.28);
  const realmDmgScale =
    1 + (realmLvl - 1) * (params.difficulty === 'easy' ? 0.14 : params.difficulty === 'hard' ? 0.22 : 0.18);

  const rg = params.isCampaign ? params.royalGold : 0;
  const goldHpMult = params.faction === 'enemy' ? (rg >= 75 ? 1.3 : rg >= 50 ? 1.15 : 1) : 1;
  const goldDmgMult = params.faction === 'enemy' ? (rg >= 75 ? 1.25 : rg >= 50 ? 1.15 : 1) : 1;

  return {
    hpMult: diffHpMult * tierScale * realmHpScale * goldHpMult,
    dmgMult: diffDmgMult * (1 + (tierScale - 1) * 0.65) * realmDmgScale * goldDmgMult,
  };
}

export function getBossDialogue(kind: UnitKind, bossName: string): BossDialogueInfo {
  switch (kind) {
    case 'dragon_fire':
      return {
        role: 'Fire Dragon Boss',
        quote: `"Kneel before ${bossName}, little bone-mage — your legion shall be cinders before dawn!"`,
        colorHex: 0xff6b24,
        colorCss: '#ff8a47',
      };
    case 'dragon_ice':
      return {
        role: 'Ice Dragon Boss',
        quote: `"Centuries of frost sleep beneath my wings. Let your dead bones shatter in eternal winter!"`,
        colorHex: 0x6ec9f0,
        colorCss: '#7ce8ff',
      };
    case 'dragon_lightning':
      return {
        role: 'Storm Dragon Boss',
        quote: `"The sky obeys my voice, necromancer! Come taste the wrath of a thousand storms!"`,
        colorHex: 0xc094ff,
        colorCss: '#cfa6ff',
      };
    case 'king_fire':
      return {
        role: 'Fire Sovereign',
        quote: `"My crown was forged in hellfire! I shall burn every last skeleton back into ash!"`,
        colorHex: 0xff5a24,
        colorCss: '#ff7b47',
      };
    case 'king_ice':
      return {
        role: 'Frost Sovereign',
        quote: `"No grave-born rabble breaches my frozen citadel. Witness the stillness of absolute cold!"`,
        colorHex: 0x6ec9f0,
        colorCss: '#7ce8ff',
      };
    case 'king_lightning':
      return {
        role: 'Storm Sovereign',
        quote: `"You dare challenge the Storm Throne? My thunder will unmake your dark craft!"`,
        colorHex: 0xb78cff,
        colorCss: '#cfa6ff',
      };
    case 'omniking':
      return {
        role: 'Final Boss · Level 10',
        quote: `"Ten realms have burned, yet Fire, Ice, and Storm all bow to ME. Face the Omniking!"`,
        colorHex: 0xffe07a,
        colorCss: '#ffe07a',
      };
    case 'arcane_archmage':
      return {
        role: 'Rare Temple Archmage · Uprising',
        quote: `"Your own dead shall tear you apart, usurper! Rise against your master — UPRISING!"`,
        colorHex: 0xdf58ff,
        colorCss: '#df78ff',
      };
    default:
      return {
        role: 'Town Champion',
        quote: `"This town will not fall to the dead! By steel and oath, ${bossName} ends your march here!"`,
        colorHex: 0xf2c14e,
        colorCss: '#f2c14e',
      };
  }
}
