import { resolvePlayerCharacterName } from '../core/progression';
import type { CampaignNode, DragonElement, TownTheme, UnitKind } from '../types';

export type DecisionDialogueKind =
  | 'dragon_decision'
  | 'king_decision'
  | 'omniking_decision'
  | 'rival_decision'
  | 'archmage_decision'
  | 'squirrel_decision'
  | 'ogre_decision'
  | 'hill_giant_decision';

export interface DecisionDialogueBeat {
  speaker: string;
  role: string;
  quote: string;
  speakerSide: 'boss' | 'player';
  accentColor: string;
}

export interface DecisionDialogueScript {
  kind: DecisionDialogueKind;
  durationSec: number;
  beatSplitSec: number;
  bossKind: UnitKind;
  townTheme: TownTheme;
  spotlightHex: number;
  beats: readonly [DecisionDialogueBeat, DecisionDialogueBeat];
}

export interface TwoShotCameraFrame {
  camX: number;
  camZ: number;
  zoomFrustum: number;
  separationDist: number;
}

/**
 * Duration sits cleanly in the 5-10s dramatic parley sweet spot (7.4 seconds):
 * Beat 1 (0.0-3.7s): Defeated Boss speaks to the Necromancer.
 * Beat 2 (3.7-7.4s): Necromancer delivers their sovereign judgment before the decision UI opens.
 */
export const DECISION_DIALOGUE_DURATION_SEC = 7.4;
export const DECISION_DIALOGUE_SPLIT_SEC = 3.7;

/**
 * Computes a tight two-shot orthographic camera frame that zooms in cleanly to fit BOTH
 * the Necromancer and the defeated Boss side-by-side inside the viewport.
 */
export function computeTwoShotCameraFrame(
  playerPos: { x: number; z: number },
  bossPos: { x: number; z: number }
): TwoShotCameraFrame {
  const camX = (playerPos.x + bossPos.x) * 0.5;
  const camZ = (playerPos.z + bossPos.z) * 0.5;
  const separationDist = Math.hypot(bossPos.x - playerPos.x, bossPos.z - playerPos.z);
  const zoomFrustum = Math.max(11.4, Math.min(16.8, 9.6 + separationDist * 0.68));
  return {
    camX,
    camZ,
    zoomFrustum: +zoomFrustum.toFixed(2),
    separationDist: +separationDist.toFixed(2),
  };
}

/**
 * Determines whether a conquered node triggers a Boss-Player Decision Dialogue scene
 * (e.g. Dragon Recruit vs. Harvest, King Crown Boon, Omniking Finale, or Special Event Boss).
 */
export function resolveDecisionDialogueKind(
  node: Pick<CampaignNode, 'type' | 'kingElement' | 'specialEvent'> | null
): DecisionDialogueKind | null {
  if (!node) return null;
  if (node.type === 'dragon_lair' || node.specialEvent === 'dragon_intrusion') {
    return 'dragon_decision';
  }
  if (node.type === 'castle') {
    return node.kingElement === 'omni' ? 'omniking_decision' : 'king_decision';
  }
  if (node.specialEvent === 'rival_necromancer') return 'rival_decision';
  if (node.specialEvent === 'arcane_uprising') return 'archmage_decision';
  if (node.specialEvent === 'forest_squirrels') return 'squirrel_decision';
  if (node.specialEvent === 'two_headed_ogre') return 'ogre_decision';
  if (node.specialEvent === 'hill_giant_king') return 'hill_giant_decision';
  return null;
}

export function buildDecisionDialogueScript(params: {
  kind: DecisionDialogueKind;
  bossName: string;
  bossKind: UnitKind;
  townTheme: TownTheme;
  dragonElement?: DragonElement;
  playerName?: string;
}): DecisionDialogueScript {
  const { kind, bossName, bossKind, townTheme, dragonElement, playerName } = params;
  const name = bossName || 'Fallen Sovereign';
  const hero = resolvePlayerCharacterName(playerName);

  if (kind === 'dragon_decision') {
    const el: DragonElement =
      dragonElement ??
      (bossKind === 'dragon_ice' ? 'ice' : bossKind === 'dragon_lightning' ? 'lightning' : 'fire');
    const elWord = el === 'ice' ? 'glacial' : el === 'lightning' ? 'tempest' : 'infernal';
    const accent = el === 'ice' ? '#7ce8ff' : el === 'lightning' ? '#cfa6ff' : '#ff8c42';
    const hex = el === 'ice' ? 0x6ec9f0 : el === 'lightning' ? 0xc094ff : 0xff6b24;

    return {
      kind,
      durationSec: DECISION_DIALOGUE_DURATION_SEC,
      beatSplitSec: DECISION_DIALOGUE_SPLIT_SEC,
      bossKind,
      townTheme,
      spotlightHex: hex,
      beats: [
        {
          speaker: name,
          role: '🐉 Dragon Parley · Fate Awaits',
          quote: `"My wings are broken, ${hero}... Bind my ${elWord} soul to fly beside your horde, or tear out my heart for raw power. Choose!"`,
          speakerSide: 'boss',
          accentColor: accent,
        },
        {
          speaker: hero,
          role: '💀 Sovereign of the Dead · Your Decision',
          quote: `"An ancient ${elWord} wyrm kneeling at my feet... Shall you soar as my Undead Dragon Lieutenant, or fuel my grimoire in ash?"`,
          speakerSide: 'player',
          accentColor: '#78e08f',
        },
      ],
    };
  }

  if (kind === 'omniking_decision') {
    return {
      kind,
      durationSec: DECISION_DIALOGUE_DURATION_SEC,
      beatSplitSec: DECISION_DIALOGUE_SPLIT_SEC,
      bossKind: 'omniking',
      townTheme: 'omni',
      spotlightHex: 0xffe07a,
      beats: [
        {
          speaker: name,
          role: '👑 The Eternal Throne · Final Parley',
          quote: `"Fire, Frost, Storm, and Arcana... even all four bent before ${hero}'s legion. Take the Omnicrown — ten realms now kneel to undeath."`,
          speakerSide: 'boss',
          accentColor: '#ffe07a',
        },
        {
          speaker: hero,
          role: '💀 Eternal Conqueror',
          quote: `"Your throne of gold fades to bone and starlight, Aurelius. Every soul across all ten realms answers to me now."`,
          speakerSide: 'player',
          accentColor: '#78e08f',
        },
      ],
    };
  }

  if (kind === 'king_decision') {
    const accent =
      townTheme === 'ice'
        ? '#7ce8ff'
        : townTheme === 'lightning'
          ? '#cfa6ff'
          : townTheme === 'fire'
            ? '#ff8c42'
            : '#ffd166';
    const hex =
      townTheme === 'ice'
        ? 0x6ec9f0
        : townTheme === 'lightning'
          ? 0xc094ff
          : townTheme === 'fire'
            ? 0xff6b24
            : 0xffd166;
    return {
      kind,
      durationSec: DECISION_DIALOGUE_DURATION_SEC,
      beatSplitSec: DECISION_DIALOGUE_SPLIT_SEC,
      bossKind,
      townTheme,
      spotlightHex: hex,
      beats: [
        {
          speaker: name,
          role: '👑 Dethroned Sovereign · Crown Parley',
          quote: `"My banners lie in ruin and my guard is dust... Claim whichever Sovereign Boon of my crown you deem worthy, ${hero}."`,
          speakerSide: 'boss',
          accentColor: accent,
        },
        {
          speaker: hero,
          role: '💀 Sovereign of the Dead · Choose Your Boon',
          quote: `"Your kingdom falls, yet your magic endures within my grasp. Let your royal boon forge my path to the next realm!"`,
          speakerSide: 'player',
          accentColor: '#78e08f',
        },
      ],
    };
  }

  if (kind === 'rival_decision') {
    return {
      kind,
      durationSec: DECISION_DIALOGUE_DURATION_SEC,
      beatSplitSec: DECISION_DIALOGUE_SPLIT_SEC,
      bossKind: 'rival_necromancer',
      townTheme,
      spotlightHex: 0xff3864,
      beats: [
        {
          speaker: name,
          role: '💀 Fallen Rival · Necrotic Parley',
          quote: `"Impossible... ${hero}'s dead overpowered my crimson legion! My grimoire and phylactery are yours — wield my dark magic well."`,
          speakerSide: 'boss',
          accentColor: '#ff4d6d',
        },
        {
          speaker: hero,
          role: '💀 True Lord of the Dead',
          quote: `"There can be only one Sovereign of the Grave. Your forbidden pages will strengthen my own undead dominion."`,
          speakerSide: 'player',
          accentColor: '#78e08f',
        },
      ],
    };
  }

  if (kind === 'archmage_decision') {
    return {
      kind,
      durationSec: DECISION_DIALOGUE_DURATION_SEC,
      beatSplitSec: DECISION_DIALOGUE_SPLIT_SEC,
      bossKind: 'arcane_archmage',
      townTheme,
      spotlightHex: 0xdf58ff,
      beats: [
        {
          speaker: name,
          role: '👁 Defeated Archmage · Sanctum Parley',
          quote: `"Even my Uprising curse could not break ${hero}'s hold over the grave... Take my Archmage Grimoire from the sanctum vault."`,
          speakerSide: 'boss',
          accentColor: '#df78ff',
        },
        {
          speaker: hero,
          role: '💀 Sovereign of the Dead',
          quote: `"No mortal sigil commands my horde. Your arcane mastery now serves the march of undeath!"`,
          speakerSide: 'player',
          accentColor: '#78e08f',
        },
      ],
    };
  }

  if (kind === 'ogre_decision') {
    return {
      kind: 'ogre_decision',
      durationSec: DECISION_DIALOGUE_DURATION_SEC,
      beatSplitSec: DECISION_DIALOGUE_SPLIT_SEC,
      bossKind: 'two_headed_ogre',
      townTheme,
      spotlightHex: 0xff7c38,
      beats: [
        {
          speaker: name,
          role: '👹 Two-Headed Cyclops Ogre · Goblin Camp Parley',
          quote: `"LEFT HEAD: Ouch, ${hero} strong! — RIGHT HEAD: If you raise us back up, we smash YOUR enemies instead! Choose!"`,
          speakerSide: 'boss',
          accentColor: '#ff9457',
        },
        {
          speaker: hero,
          role: '💀 Sovereign of the Dead',
          quote: `"Two brute skulls and double the fury... Shall I bind you into my horde, or strip this goblin camp to the bone?"`,
          speakerSide: 'player',
          accentColor: '#78e08f',
        },
      ],
    };
  }

  if (kind === 'hill_giant_decision') {
    return {
      kind: 'hill_giant_decision',
      durationSec: DECISION_DIALOGUE_DURATION_SEC,
      beatSplitSec: DECISION_DIALOGUE_SPLIT_SEC,
      bossKind: 'hill_giant_king',
      townTheme,
      spotlightHex: 0xd8be8c,
      beats: [
        {
          speaker: name,
          role: '🏔 Hill Giant King · Mountain Crown Parley',
          quote: `"*CRASH!* My greatclub yields to ${hero}... Bind my giant frame to your legion, and no army shall stand before our sweep!"`,
          speakerSide: 'boss',
          accentColor: '#e2cba0',
        },
        {
          speaker: hero,
          role: '💀 Sovereign of the Dead',
          quote: `"A towering titan of the crags swinging ruin across the battlefield... Decide your fate — serve in undeath, or surrender your mountain spoils."`,
          speakerSide: 'player',
          accentColor: '#78e08f',
        },
      ],
    };
  }

  return {
    kind: 'squirrel_decision',
    durationSec: DECISION_DIALOGUE_DURATION_SEC,
    beatSplitSec: DECISION_DIALOGUE_SPLIT_SEC,
    bossKind: 'squirrel_king',
    townTheme,
    spotlightHex: 0xffd166,
    beats: [
      {
        speaker: name,
        role: '🐿 Crowned Squirrel King · Forest Parley',
        quote: `"*Chitter-chitter!* ${hero}'s bones outlasted the entire canopy swarm! Take our Golden Acorn Hoard, ${hero} — the woods yield!"`,
        speakerSide: 'boss',
        accentColor: '#ffd166',
      },
      {
        speaker: hero,
        role: '💀 Sovereign of the Dead',
        quote: `"Fierce little monarch of the boughs... Your golden spoils will hasten my legion across the frontier."`,
        speakerSide: 'player',
        accentColor: '#78e08f',
      },
    ],
  };
}

export function getActiveDecisionBeat(
  script: DecisionDialogueScript,
  elapsedSec: number
): DecisionDialogueBeat {
  return elapsedSec < script.beatSplitSec ? script.beats[0] : script.beats[1];
}
