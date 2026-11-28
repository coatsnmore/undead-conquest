import type { TownTheme } from '../types';

export type WorldStructureKind =
  | 'house'
  | 'watchtower'
  | 'mausoleum'
  | 'archway'
  | 'windmill'
  | 'blacksmith'
  | 'chapel'
  | 'well'
  | 'tavern'
  | 'wagon_shed';

export const WORLD_STRUCTURE_KINDS: readonly WorldStructureKind[] = [
  'house',
  'watchtower',
  'mausoleum',
  'archway',
  'windmill',
  'blacksmith',
  'chapel',
  'well',
  'tavern',
  'wagon_shed',
];

export type AmbientNpcKind = 'dog' | 'squirrel' | 'villager' | 'chicken' | 'cat' | 'crow';

export const AMBIENT_NPC_KINDS: readonly AmbientNpcKind[] = [
  'dog',
  'squirrel',
  'villager',
  'chicken',
  'cat',
  'crow',
];

export interface AmbientNpcPlanEntry {
  kind: AmbientNpcKind;
  count: number;
  radiusOffsetMin: number;
  radiusOffsetMax: number;
  moveSpeed: number;
  isAirborne?: boolean;
}

/**
 * Deterministically picks a rich variety of dark-fantasy structures for the outer town skyline
 * so every town displays houses, taverns, windmills, blacksmiths, chapels, wells, wagons & towers.
 */
export function pickOuterStructureKind(index: number): WorldStructureKind {
  const mod = Math.abs(index) % 14;
  switch (mod) {
    case 0:
      return 'watchtower';
    case 1:
      return 'tavern';
    case 2:
      return 'windmill';
    case 3:
      return 'house';
    case 4:
      return 'blacksmith';
    case 5:
      return 'mausoleum';
    case 6:
      return 'well';
    case 7:
      return 'chapel';
    case 8:
      return 'wagon_shed';
    case 9:
      return 'house';
    case 10:
      return 'archway';
    case 11:
      return 'tavern';
    case 12:
      return 'blacksmith';
    default:
      return 'house';
  }
}

/**
 * Theme-aware population plan for purely neutral, non-combat background NPCs & wildlife
 * roaming the outer town perimeter (never interfering with combat targeting or arena clear rules).
 */
export function getAmbientNpcPlanForTheme(theme: TownTheme | 'default'): AmbientNpcPlanEntry[] {
  switch (theme) {
    case 'neutral':
    case 'default':
      return [
        { kind: 'dog', count: 3, radiusOffsetMin: 2.2, radiusOffsetMax: 5.4, moveSpeed: 2.3 },
        { kind: 'squirrel', count: 5, radiusOffsetMin: 2.0, radiusOffsetMax: 6.2, moveSpeed: 2.9 },
        { kind: 'villager', count: 6, radiusOffsetMin: 2.8, radiusOffsetMax: 6.6, moveSpeed: 1.25 },
        { kind: 'chicken', count: 5, radiusOffsetMin: 1.8, radiusOffsetMax: 4.8, moveSpeed: 1.6 },
        { kind: 'cat', count: 2, radiusOffsetMin: 2.6, radiusOffsetMax: 5.8, moveSpeed: 1.8 },
        { kind: 'crow', count: 4, radiusOffsetMin: 1.0, radiusOffsetMax: 9.0, moveSpeed: 3.4, isAirborne: true },
      ];
    case 'forest':
      return [
        { kind: 'squirrel', count: 9, radiusOffsetMin: 1.8, radiusOffsetMax: 6.4, moveSpeed: 3.2 },
        { kind: 'dog', count: 2, radiusOffsetMin: 2.2, radiusOffsetMax: 5.2, moveSpeed: 2.4 },
        { kind: 'villager', count: 3, radiusOffsetMin: 3.0, radiusOffsetMax: 6.2, moveSpeed: 1.2 },
        { kind: 'crow', count: 5, radiusOffsetMin: 0.5, radiusOffsetMax: 8.5, moveSpeed: 3.6, isAirborne: true },
      ];
    case 'mountain':
      return [
        { kind: 'dog', count: 3, radiusOffsetMin: 2.4, radiusOffsetMax: 5.5, moveSpeed: 2.3 },
        { kind: 'squirrel', count: 4, radiusOffsetMin: 2.0, radiusOffsetMax: 5.8, moveSpeed: 2.8 },
        { kind: 'villager', count: 4, radiusOffsetMin: 3.2, radiusOffsetMax: 6.6, moveSpeed: 1.2 },
        { kind: 'crow', count: 4, radiusOffsetMin: 1.0, radiusOffsetMax: 9.0, moveSpeed: 3.8, isAirborne: true },
      ];
    case 'temple':
      return [
        { kind: 'cat', count: 4, radiusOffsetMin: 2.2, radiusOffsetMax: 5.8, moveSpeed: 1.9 },
        { kind: 'squirrel', count: 3, radiusOffsetMin: 2.2, radiusOffsetMax: 6.0, moveSpeed: 2.7 },
        { kind: 'dog', count: 1, radiusOffsetMin: 2.6, radiusOffsetMax: 5.4, moveSpeed: 2.1 },
        { kind: 'villager', count: 4, radiusOffsetMin: 3.0, radiusOffsetMax: 6.5, moveSpeed: 1.1 },
        { kind: 'crow', count: 5, radiusOffsetMin: 1.0, radiusOffsetMax: 9.5, moveSpeed: 3.4, isAirborne: true },
      ];
    case 'ice':
      return [
        { kind: 'dog', count: 3, radiusOffsetMin: 2.4, radiusOffsetMax: 5.6, moveSpeed: 2.4 },
        { kind: 'squirrel', count: 4, radiusOffsetMin: 2.2, radiusOffsetMax: 5.8, moveSpeed: 2.9 },
        { kind: 'villager', count: 3, radiusOffsetMin: 3.0, radiusOffsetMax: 6.4, moveSpeed: 1.15 },
        { kind: 'crow', count: 3, radiusOffsetMin: 1.5, radiusOffsetMax: 9.0, moveSpeed: 3.5, isAirborne: true },
      ];
    case 'fire':
    case 'lightning':
    case 'omni':
    default:
      return [
        { kind: 'dog', count: 2, radiusOffsetMin: 2.8, radiusOffsetMax: 6.2, moveSpeed: 2.4 },
        { kind: 'squirrel', count: 3, radiusOffsetMin: 2.6, radiusOffsetMax: 6.5, moveSpeed: 3.0 },
        { kind: 'cat', count: 2, radiusOffsetMin: 2.8, radiusOffsetMax: 6.2, moveSpeed: 1.9 },
        { kind: 'villager', count: 3, radiusOffsetMin: 3.4, radiusOffsetMax: 7.0, moveSpeed: 1.2 },
        { kind: 'crow', count: 5, radiusOffsetMin: 1.0, radiusOffsetMax: 9.5, moveSpeed: 3.9, isAirborne: true },
      ];
  }
}
