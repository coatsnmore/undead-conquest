import './style.css';
import {
  buildKingSlayRewards,
  buildNodeRewards,
  createInitialCampaignState,
  enterRegion,
  KING_ELEMENT_META,
} from './campaign/mapGen';
import { InputManager } from './core/input';
import { ArenaScene } from './scene/arenaScene';
import { sound } from './sim/audio';
import { GameEngine } from './sim/engine';
import type { CampaignNode, CampaignState, RegionNode, RewardOption } from './types';
import { HudView } from './ui/hud';
import { OverlayManager } from './ui/overlays';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const floatingLayer = document.getElementById('floating-layer') as HTMLElement;
const hudRoot = document.getElementById('hud-root') as HTMLElement;
const overlayRoot = document.getElementById('overlay-root') as HTMLElement;

const arenaScene = new ArenaScene(canvas);
const inputManager = new InputManager(arenaScene, canvas);

let campaignState: CampaignState = createInitialCampaignState('campaign');

function togglePauseMenu(): void {
  if (!engine.running) return;

  if (overlays.isPauseOpen) {
    // Resume battle
    inputManager.resetAll();
    overlays.hide();
    engine.paused = false;
    return;
  }

  // Only open pause menu during active gameplay (not while on Title / Map / Reward modals)
  if (!overlays.isOpen && !engine.paused) {
    inputManager.resetAll();
    engine.paused = true;
    overlays.showPauseMenu(campaignState, engine.activeNode, sound.musicMuted, sound.muted);
  }
}

inputManager.onPauseToggle = togglePauseMenu;

const hud = new HudView(hudRoot, {
  onSelectSpell: (spell) => engine.setActiveSpell(spell),
  onToggleDebug: () => engine.toggleDebug(),
  onToggleMute: () => {
    sound.toggleMute();
  },
  onToggleMusic: () => {
    sound.unlockAndStartMusic();
    sound.toggleMusic();
  },
  onPause: () => togglePauseMenu(),
  onScanGamepad: () => {
    inputManager.scanGamepads();
    hud.showBanner(inputManager.getDiagnosticsMessage(), 3400);
  },
  onSkipCutscene: () => engine.skipCutscene(),
});

const engine = new GameEngine(arenaScene, inputManager, floatingLayer, {
  onBanner: (text) => hud.showBanner(text),
  onNodeVictory: (node) => handleNodeVictory(node),
  onDefeat: (reason) => {
    inputManager.resetAll();
    sound.setMusicMood('title');
    overlays.showDefeat(reason, campaignState);
  },
});

const overlays = new OverlayManager(overlayRoot, {
  onStartCampaign: (difficulty) => {
    inputManager.resetAll();
    sound.unlockAndStartMusic();
    sound.setMusicMood('title');
    campaignState = createInitialCampaignState('campaign', difficulty);
    overlays.showWorldMap(campaignState);
  },
  onStartSkirmish: () => {
    inputManager.resetAll();
    sound.unlockAndStartMusic();
    campaignState = createInitialCampaignState('skirmish');
    overlays.hide();
    engine.startBattle(campaignState, null);
  },
  onSelectNode: (node) => {
    inputManager.resetAll();
    sound.unlockAndStartMusic();
    if (node.tier > 0) {
      const travelGold = campaignState.difficulty === 'easy' ? 5 : 8;
      campaignState.royalGold = Math.min(95, campaignState.royalGold + travelGold);
    }
    overlays.hide();
    engine.startBattle(campaignState, node);
  },
  onSelectRegion: (region: RegionNode) => {
    inputManager.resetAll();
    enterRegion(campaignState, region);
    overlays.showWorldMap(campaignState);
  },
  onPickReward: (option: RewardOption, isKingReward: boolean) => {
    inputManager.resetAll();
    option.apply(campaignState);
    campaignState.startingSkeletons = Math.min(
      campaignState.skeletonCap,
      Math.max(campaignState.startingSkeletons, Math.ceil(campaignState.skeletonCap * 0.65))
    );
    if (isKingReward) {
      overlays.showRegionMap(campaignState);
    } else {
      overlays.showWorldMap(campaignState);
    }
  },
  onResumePause: () => togglePauseMenu(),
  onToggleMusic: () => {
    sound.unlockAndStartMusic();
    return sound.toggleMusic();
  },
  onToggleMute: () => sound.toggleMute(),
  onReturnTitle: () => {
    inputManager.resetAll();
    sound.setMusicMood('title');
    engine.startBackgroundShowcase();
    overlays.showTitle();
  },
});

function handleNodeVictory(node: CampaignNode | null): void {
  if (!node) return;
  inputManager.resetAll();
  node.cleared = true;
  campaignState.currentNodeId = node.id;
  campaignState.lastClearedTier = node.tier;
  campaignState.conqueredCount++;

  if (node.type === 'castle') {
    campaignState.kingsSlain++;
    const currentRegion = campaignState.regionAtlas.find(
      (r) => r.id === campaignState.currentRegionId
    );
    if (currentRegion) {
      currentRegion.cleared = true;
      const kMeta = KING_ELEMENT_META[currentRegion.element];
      campaignState.conqueredRegions.push(
        `Lvl ${currentRegion.level} ${currentRegion.name} (${kMeta.icon})`
      );
    }

    if (
      node.kingElement === 'omni' ||
      campaignState.realmLevel >= campaignState.maxRealmLevels
    ) {
      overlays.showVictory(campaignState);
      return;
    }

    const kingRewards = buildKingSlayRewards(campaignState);
    overlays.showRewards(node, kingRewards, true);
    return;
  }

  const rewards = buildNodeRewards(node, campaignState);
  overlays.showRewards(node, rewards, false);
}

// Launch roaring fire diorama behind Title Screen
engine.startBackgroundShowcase();
overlays.showTitle();

// Main fixed-clamped animation loop
let lastTime = performance.now();
function loop(now: number): void {
  const dt = (now - lastTime) / 1000;
  lastTime = now;

  if (overlays.isOpen) {
    const padEvent = inputManager.pollMenuGamepad();
    overlays.handleMenuGamepad(padEvent);
  }

  engine.update(dt);
  hud.update(engine.getHudSnapshot());

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
