import './style.css';
import {
  buildAbyssalDemonRewards,
  buildDragonChoiceRewards,
  buildEndlessMilestoneRewards,
  buildKingSlayRewards,
  buildNodeRewards,
  buildShopItems,
  createInitialCampaignState,
  enterRegion,
  KING_ELEMENT_META,
  recordShopPurchase,
  rerollShop,
  SHOP_REROLL_COST,
  type ShopItem,
} from './campaign/mapGen';
import { InputManager } from './core/input';
import { subscribeFullscreenChange, toggleAppFullscreen } from './core/mobileControls';
import {
  applyTalentsToCampaignState,
  awardTalentPoints,
  getActiveSlot,
  loadSaveStore,
  needsSaveSlotNaming,
  recordRunCompletion,
  renameSaveSlot,
  resetSaveSlot,
  resolvePlayerCharacterName,
  saveCampaignSnapshot,
  saveStore,
  selectSaveSlot,
  setCharacterName,
  TALENT_DEFS,
  unlockTalentPoint,
} from './core/progression';
import { telemetry } from './core/telemetry';
import { ROYAL_GOLD_ACCRUAL } from './sim/hordeRules';
import { ArenaScene } from './scene/arenaScene';
import { ARCANE_DEMON_PORTAL_TUNING } from './sim/biomeVariants';
import { sound } from './sim/audio';
import { GameEngine } from './sim/engine';
import type {
  CampaignNode,
  CampaignState,
  Difficulty,
  RegionNode,
  RewardOption,
  TalentId,
} from './types';
import { HudView } from './ui/hud';
import { OverlayManager, type TalentReturnTarget } from './ui/overlays';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const floatingLayer = document.getElementById('floating-layer') as HTMLElement;
const hudRoot = document.getElementById('hud-root') as HTMLElement;
const overlayRoot = document.getElementById('overlay-root') as HTMLElement;

const arenaScene = new ArenaScene(canvas);
const inputManager = new InputManager(arenaScene, canvas);

const store = loadSaveStore();
const initialSlot = getActiveSlot(store);
let campaignState: CampaignState = createInitialCampaignState(
  'campaign',
  'standard',
  initialSlot.talents,
  store.activeSlot,
  initialSlot.characterName
);

function getCharacterRuntimeSnapshot() {
  if (!engine.running) return undefined;
  const h = engine.getHudSnapshot();
  return {
    hp: h.hp,
    maxHp: h.maxHp,
    mana: h.mana,
    maxMana: h.maxMana,
    shieldHp: h.shieldHp,
    shieldMaxHp: h.shieldMaxHp,
    souls: h.souls,
    maxSouls: h.maxSouls,
    skeletonCount: h.skeletonCount,
    skeletonBreakdown: h.skeletonBreakdown,
  };
}

function getCampaignMenuCharacterState(): CampaignState {
  const slot = getActiveSlot(store);
  if (slot.savedRun) {
    slot.savedRun.playerName = resolvePlayerCharacterName(slot.characterName);
    return slot.savedRun;
  }
  return createInitialCampaignState('campaign', 'standard', slot.talents, slot.slotIndex, slot.characterName);
}

function resolveCurrentMenuReturnAnchor(): TalentReturnTarget | null {
  if (overlays.isCharacterOpen) return overlays.characterReturnTo;
  if (overlays.isTalentTreeOpen) return overlays.talentReturnTo;
  if (overlays.battleMapReturnTo) return overlays.battleMapReturnTo;
  if (overlays.isPauseOpen) return 'pause';
  if (overlays.activeSceneScreen === 'title') return 'title';
  if (overlays.activeSceneScreen === 'world') return 'world';
  if (overlays.activeSceneScreen === 'region') return 'region';
  if (engine.running && !overlays.isOpen && !engine.paused) return 'battle';
  return null;
}

function closeCharacterScreen(returnTo: TalentReturnTarget): void {
  inputManager.resetAll();
  hud.resetTouchControls();
  const slot = getActiveSlot(store);
  if (returnTo === 'title') {
    overlays.showTitle(store);
  } else if (returnTo === 'world') {
    overlays.showWorldMap(campaignState, slot.talentPoints);
  } else if (returnTo === 'region') {
    overlays.showRegionMap(campaignState, slot.talentPoints);
  } else if (returnTo === 'pause') {
    overlays.showPauseMenu(
      campaignState,
      engine.activeNode,
      sound.musicMuted,
      sound.muted,
      Boolean(slot.savedRun),
      engine.getActiveEnemyKinds(),
      engine.getActiveTownTheme()
    );
  } else {
    overlays.hide();
    if (engine.running) {
      engine.paused = false;
    }
  }
}

function toggleCharacterScreen(): void {
  if (overlays.isCharacterOpen) {
    closeCharacterScreen(overlays.characterReturnTo);
    return;
  }

  const anchor = resolveCurrentMenuReturnAnchor();
  if (!anchor) return;
  inputManager.resetAll();
  hud.resetTouchControls();
  if (anchor === 'battle') {
    engine.paused = true;
  }
  const slot = getActiveSlot(store);
  const stateToShow = anchor === 'title' ? getCampaignMenuCharacterState() : campaignState;
  const runtime = anchor === 'battle' || anchor === 'pause' ? getCharacterRuntimeSnapshot() : undefined;
  overlays.showCharacterScreen(stateToShow, anchor, runtime, slot.label, slot.characterName);
}

function toggleSkillTreeMenu(): void {
  if (overlays.isTalentTreeOpen) {
    closeCharacterScreen(overlays.talentReturnTo);
    return;
  }

  const anchor = resolveCurrentMenuReturnAnchor();
  if (!anchor) return;
  inputManager.resetAll();
  hud.resetTouchControls();
  if (anchor === 'battle') {
    engine.paused = true;
  }
  overlays.showTalentTree(getActiveSlot(store), anchor);
}

function toggleMapMenu(): void {
  if (overlays.battleMapReturnTo) {
    closeCharacterScreen(overlays.battleMapReturnTo);
    return;
  }

  const slot = getActiveSlot(store);
  if (overlays.activeSceneScreen === 'world') {
    inputManager.resetAll();
    overlays.showRegionMap(campaignState, slot.talentPoints);
    return;
  }
  if (overlays.activeSceneScreen === 'region') {
    inputManager.resetAll();
    overlays.showWorldMap(campaignState, slot.talentPoints);
    return;
  }

  const anchor = resolveCurrentMenuReturnAnchor();
  if (!anchor) return;
  inputManager.resetAll();
  hud.resetTouchControls();
  if (anchor === 'battle') {
    engine.paused = true;
    overlays.showWorldMap(campaignState, slot.talentPoints, 'battle');
    return;
  }
  if (anchor === 'pause') {
    overlays.showWorldMap(campaignState, slot.talentPoints, 'pause');
    return;
  }
  if (anchor === 'world') {
    overlays.showWorldMap(campaignState, slot.talentPoints);
    return;
  }
  if (anchor === 'region') {
    overlays.showRegionMap(campaignState, slot.talentPoints);
    return;
  }
  if (anchor === 'title') {
    if (slot.savedRun) {
      campaignState = JSON.parse(JSON.stringify(slot.savedRun)) as CampaignState;
      campaignState.playerName = resolvePlayerCharacterName(slot.characterName);
    }
    overlays.showWorldMap(campaignState, slot.talentPoints);
  }
}

function togglePauseMenu(): void {
  if (overlays.isCharacterOpen) {
    closeCharacterScreen(overlays.characterReturnTo);
    return;
  }
  if (overlays.isTalentTreeOpen) {
    closeCharacterScreen(overlays.talentReturnTo);
    return;
  }
  if (overlays.battleMapReturnTo) {
    closeCharacterScreen(overlays.battleMapReturnTo);
    return;
  }

  if (!engine.running) return;

  if (overlays.isPauseOpen) {
    inputManager.resetAll();
    hud.resetTouchControls();
    overlays.hide();
    engine.paused = false;
    return;
  }

  if (!overlays.isOpen && !engine.paused) {
    inputManager.resetAll();
    hud.resetTouchControls();
    engine.paused = true;
    const slot = getActiveSlot(store);
    overlays.showPauseMenu(
      campaignState,
      engine.activeNode,
      sound.musicMuted,
      sound.muted,
      Boolean(slot.savedRun),
      engine.getActiveEnemyKinds(),
      engine.getActiveTownTheme()
    );
  }
}

inputManager.onPauseToggle = togglePauseMenu;
inputManager.onSkillTreeToggle = toggleSkillTreeMenu;
inputManager.onMapToggle = toggleMapMenu;
inputManager.onCharacterToggle = toggleCharacterScreen;
inputManager.onBookmarkPressed = () => {
  engine.recordTelemetryBookmark();
  hud.showBanner('📌 PLAYTEST BOOKMARK SAVED TO .telemetry/events.jsonl', 2400);
};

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
  onToggleFullscreen: () => {
    void toggleAppFullscreen();
  },
  onPause: () => togglePauseMenu(),
  onScanGamepad: () => {
    inputManager.scanGamepads();
    hud.showBanner(inputManager.getDiagnosticsMessage(), 3400);
  },
  onSkipCutscene: () => engine.skipCutscene(),
  onTouchMove: (sx, sy) => inputManager.setTouchMove(sx, sy),
  onTouchAim: (sx, sy, active, casting) => inputManager.setTouchAim(sx, sy, active, casting),
  onTriggerTeleport: () => inputManager.triggerTeleport(),
  onTriggerBoneShield: () => inputManager.triggerBoneShield(),
  onTriggerCorpseExplosion: () => inputManager.triggerCorpseExplosion(),
  onTriggerRecallHorde: () => inputManager.triggerRecallHorde(),
  onTriggerToggleStance: () => inputManager.triggerToggleStance(),
});

subscribeFullscreenChange((active) => {
  hud.syncFullscreenLabel(active);
  arenaScene.handleResize();
});

window.addEventListener('blur', () => {
  hud.resetTouchControls();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) hud.resetTouchControls();
});

const engine = new GameEngine(arenaScene, inputManager, floatingLayer, {
  onBanner: (text) => hud.showBanner(text),
  onKingSoulPickup: (bossKind, soulLabel) => {
    // Talent Points are strictly rewarded ONLY upon claiming a King's Soul!
    const slot = getActiveSlot(store);
    const awarded = awardTalentPoints(slot, 1);
    saveStore(store);
    if (awarded > 0) {
      telemetry.log('talent_point_earned', {
        source: 'king_soul_pickup',
        bossKind,
        soulLabel,
        totalUnspent: slot.talentPoints,
      });
    }
  },
  onEndlessMilestoneBoon: (floor, bossName, theme) => {
    inputManager.resetAll();
    hud.resetTouchControls();
    engine.paused = true;
    const rewards = buildEndlessMilestoneRewards(campaignState, floor);
    const pseudoNode: CampaignNode = {
      id: `endless_area_${floor}`,
      tier: Math.min(4, floor),
      lane: 0,
      name: `Endless Area ${floor} Cleared`,
      type: 'graveyard',
      townTheme: theme,
      nextIds: [],
      cleared: true,
      bossName,
    };
    overlays.showRewards(pseudoNode, rewards, false, false);
  },
  onAbyssalDemonSlain: (demonName) => {
    inputManager.resetAll();
    hud.resetTouchControls();
    engine.paused = true;
    const rewards = buildAbyssalDemonRewards(campaignState);
    const pseudoNode: CampaignNode = {
      id: 'abyssal_demon_reward',
      tier: 3,
      lane: 1,
      name: `${demonName} Vanquished`,
      type: 'shrine',
      townTheme: 'temple',
      nextIds: [],
      cleared: true,
      bossName: demonName,
    };
    overlays.showRewards(pseudoNode, rewards, false, false);
  },
  onNodeVictory: (node) => handleNodeVictory(node),
  onDefeat: (reason, deathReplay) => {
    inputManager.resetAll();
    hud.resetTouchControls();
    sound.setMusicTheme('default');
    sound.setMusicMood('title');
    const { score } = recordRunCompletion(store, campaignState, 'defeat');
    telemetry.log('run_end', {
      outcome: 'defeat',
      reason,
      killer: deathReplay?.killerLabel ?? null,
      score,
      realmLevel: campaignState.realmLevel,
      kingsSlain: campaignState.kingsSlain,
      totalKills: campaignState.totalKills,
      runTimeSeconds: Math.round(campaignState.runTimeSeconds),
    });
    void telemetry.flush();
    overlays.showDefeat(reason, campaignState, score, deathReplay);
  },
});

let activeShopBoothIdx = 0;

function ensureSlotNamedThen(slotIndex: number, onReady: () => void): void {
  const slot = store.slots[slotIndex] ?? getActiveSlot(store);
  if (!needsSaveSlotNaming(slot)) {
    onReady();
    return;
  }
  inputManager.resetAll();
  overlays.showSaveSlotNamingModal(slot, {
    isCreation: true,
    onConfirm: (cleanName, cleanCharName) => {
      renameSaveSlot(store, slot.slotIndex, cleanName, cleanCharName);
      campaignState.playerName = resolvePlayerCharacterName(getActiveSlot(store).characterName);
      onReady();
    },
    onCancel: () => {
      overlays.showTitle(store);
    },
  });
}

const overlays = new OverlayManager(overlayRoot, {
  onStartCampaign: (difficulty: Difficulty) => {
    const startNow = (): void => {
      inputManager.resetAll();
      sound.unlockAndStartMusic();
      sound.setMusicMood('title');
      const slot = getActiveSlot(store);
      campaignState = createInitialCampaignState(
        'campaign',
        difficulty,
        slot.talents,
        slot.slotIndex,
        slot.characterName
      );
      saveCampaignSnapshot(store, campaignState);
      telemetry.startRun({
        mode: 'campaign',
        difficulty,
        saveSlot: slot.slotIndex,
        talents: slot.talents,
      });
      // Present the Talent Tree at the very beginning of the game so players can spend or bank points!
      overlays.showTalentTree(slot, 'world', undefined, true);
    };
    ensureSlotNamedThen(store.activeSlot, startNow);
  },
  onStartExpedition: (difficulty: Difficulty) => {
    const startExpNow = (): void => {
      inputManager.resetAll();
      sound.unlockAndStartMusic();
      sound.setMusicMood('title');
      const slot = getActiveSlot(store);
      campaignState = createInitialCampaignState(
        'expedition',
        difficulty,
        slot.talents,
        slot.slotIndex,
        slot.characterName
      );
      saveCampaignSnapshot(store, campaignState);
      telemetry.startRun({
        mode: 'expedition',
        difficulty,
        saveSlot: slot.slotIndex,
        talents: slot.talents,
      });
      overlays.showTalentTree(slot, 'world', undefined, true);
    };
    ensureSlotNamedThen(store.activeSlot, startExpNow);
  },
  onResumeSavedRun: () => {
    inputManager.resetAll();
    sound.unlockAndStartMusic();
    sound.setMusicMood('title');
    const slot = getActiveSlot(store);
    if (!slot.savedRun) return;
    campaignState = JSON.parse(JSON.stringify(slot.savedRun)) as CampaignState;
    campaignState.playerName = resolvePlayerCharacterName(slot.characterName);
    telemetry.startRun({
      mode: 'campaign',
      resumed: true,
      difficulty: campaignState.difficulty,
      saveSlot: slot.slotIndex,
      realmLevel: campaignState.realmLevel,
    });
    overlays.showWorldMap(campaignState, slot.talentPoints);
  },
  onStartSkirmish: () => {
    const startSkirmishNow = (): void => {
      inputManager.resetAll();
      sound.unlockAndStartMusic();
      const slot = getActiveSlot(store);
      campaignState = createInitialCampaignState('skirmish', 'standard', slot.talents, slot.slotIndex, slot.characterName);
      telemetry.startRun({ mode: 'skirmish', saveSlot: slot.slotIndex });
      overlays.hide();
      engine.startBattle(campaignState, null);
    };
    ensureSlotNamedThen(store.activeSlot, startSkirmishNow);
  },
  onSelectSaveSlot: (slotIndex: number) => {
    const slot = selectSaveSlot(store, slotIndex);
    engine.startBackgroundShowcase(getCampaignMenuCharacterState());
    if (needsSaveSlotNaming(slot)) {
      ensureSlotNamedThen(slot.slotIndex, () => overlays.showTitle(store));
      return;
    }
    overlays.showTitle(store);
  },
  onRenameSaveSlot: (slotIndex: number, name: string) => {
    renameSaveSlot(store, slotIndex, name);
    overlays.showTitle(store);
  },
  onRequestRenameSlot: (slotIndex: number) => {
    const slot = selectSaveSlot(store, slotIndex);
    inputManager.resetAll();
    overlays.showSaveSlotNamingModal(slot, {
      isCreation: !slot.named,
      onConfirm: (cleanName, cleanCharName) => {
        renameSaveSlot(store, slot.slotIndex, cleanName, cleanCharName);
        campaignState.playerName = resolvePlayerCharacterName(getActiveSlot(store).characterName);
        overlays.showTitle(store);
      },
      onCancel: () => {
        overlays.showTitle(store);
      },
    });
  },
  onDeleteSaveSlot: (slotIndex: number) => {
    resetSaveSlot(store, slotIndex);
    engine.startBackgroundShowcase(getCampaignMenuCharacterState());
    overlays.showTitle(store);
  },
  onOpenTalents: (returnTo: TalentReturnTarget) => {
    inputManager.resetAll();
    overlays.showTalentTree(getActiveSlot(store), returnTo);
  },
  onUnlockTalent: (talentId: TalentId, returnTo: TalentReturnTarget) => {
    const slot = getActiveSlot(store);
    if (!unlockTalentPoint(slot, talentId)) return;
    saveStore(store);
    sound.playCoin();
    telemetry.log('talent_unlock', { talentId, newRank: slot.talents[talentId], remainingPoints: slot.talentPoints });
    if (returnTo !== 'title' && campaignState.mode === 'campaign') {
      // Refresh active run talent modifiers cleanly
      const baseFresh = createInitialCampaignState('campaign', campaignState.difficulty);
      const prevBonusHp = campaignState.maxHpBonus - Math.round(160 * ((campaignState.talents?.talent_regen ?? 0) * 0.1));
      campaignState.maxHpBonus = prevBonusHp;
      void baseFresh;
      applyTalentsToCampaignState(campaignState, slot.talents);
      saveCampaignSnapshot(store, campaignState);
    }
    const isRunStart = returnTo === 'world' && campaignState.conqueredCount === 0;
    overlays.showTalentTree(slot, returnTo, TALENT_DEFS[talentId].name, isRunStart);
  },
  onCloseTalents: (returnTo: TalentReturnTarget) => {
    closeCharacterScreen(returnTo);
  },
  onCloseBattleMap: (returnTo: 'battle' | 'pause') => {
    closeCharacterScreen(returnTo);
  },
  onOpenMusic: () => {
    inputManager.resetAll();
    sound.previewTrack('fire', 'boss');
    overlays.showMusicRoom(sound.getMusicTheme(), sound.getMusicMood(), sound.musicMuted, sound.muted);
  },
  onPreviewMusic: (theme, mood) => {
    sound.previewTrack(theme, mood);
    overlays.showMusicRoom(sound.getMusicTheme(), sound.getMusicMood(), sound.musicMuted, sound.muted);
  },
  onPreviewBossCue: (cue) => {
    if (sound.muted) sound.toggleMute();
    if (cue === 'horn') sound.playBossHorn();
    else if (cue === 'dragon') sound.playDragonIntrusion();
    else if (cue === 'uprising') sound.playUprising();
    else if (cue === 'rival') sound.playRivalNecroArrival();
    else if (cue === 'squirrel') sound.playSquirrelChitter();
    else sound.playAscension();
  },
  onCloseMusic: () => {
    inputManager.resetAll();
    sound.setMusicTheme('default');
    sound.setMusicMood('title');
    overlays.showTitle(store);
  },
  onOpenAudioSettings: (returnTo) => {
    inputManager.resetAll();
    sound.unlockAndStartMusic();
    overlays.showAudioSettings(sound.getAudioSettings(), returnTo);
  },
  onSetMusicVolume: (volume) => {
    sound.unlockAndStartMusic();
    sound.setMusicVolume(volume);
  },
  onSetSfxVolume: (volume) => {
    sound.unlockAndStartMusic();
    sound.setSfxVolume(volume);
  },
  onSetHordeSfxVolume: (volume) => {
    sound.unlockAndStartMusic();
    sound.setHordeSfxVolume(volume);
  },
  onResetAudioSettings: () => sound.resetAudioSettings(),
  onTestAudioSfx: (kind) => {
    sound.unlockAndStartMusic();
    if (kind === 'horde') {
      sound.playHordeSpell('fire', true);
    } else {
      sound.playFirestorm();
    }
  },
  onCloseAudioSettings: (returnTo) => {
    inputManager.resetAll();
    if (returnTo === 'pause') {
      const slot = getActiveSlot(store);
      overlays.showPauseMenu(
        campaignState,
        engine.activeNode,
        sound.musicMuted,
        sound.muted,
        Boolean(slot.savedRun),
        engine.getActiveEnemyKinds(),
        engine.getActiveTownTheme()
      );
    } else if (returnTo === 'music') {
      overlays.showMusicRoom(
        sound.getMusicTheme(),
        sound.getMusicMood(),
        sound.musicMuted,
        sound.muted
      );
    } else {
      overlays.showTitle(store);
    }
  },
  onSelectNode: (node) => {
    inputManager.resetAll();
    sound.unlockAndStartMusic();
    if (node.tier > 0) {
      const travelGold = ROYAL_GOLD_ACCRUAL[campaignState.difficulty].perTravel;
      campaignState.royalGold = Math.min(95, campaignState.royalGold + travelGold);
    }
    saveCampaignSnapshot(store, campaignState);
    overlays.hide();
    engine.teleportToBattle(campaignState, node);
  },
  onSelectRegion: (region: RegionNode) => {
    inputManager.resetAll();
    enterRegion(campaignState, region);
    saveCampaignSnapshot(store, campaignState);
    overlays.showWorldMap(campaignState, getActiveSlot(store).talentPoints);
  },
  onPickReward: (option: RewardOption, isKingReward: boolean) => {
    inputManager.resetAll();
    option.apply(campaignState);
    telemetry.log('reward_pick', { id: option.id, title: option.title, isKingReward });
    if (option.id.startsWith('abyssal_')) {
      if (option.id === 'abyssal_soul_forge') {
        awardTalentPoints(getActiveSlot(store), ARCANE_DEMON_PORTAL_TUNING.soulForgeTalentPoints);
        saveStore(store);
      }
      if (option.id === 'abyssal_riftlord_legion') {
        engine.spawnAbyssalRewardGolem();
      }
      engine.applyLiveCampaignStatsToPlayer();
      overlays.hide();
      engine.paused = false;
      hud.showBanner('🔥 RARE ABYSSAL REWARD CLAIMED — YOU MAY NOW PROCEED!', 4500);
      return;
    }
    if (campaignState.mode === 'skirmish') {
      engine.applyLiveCampaignStatsToPlayer();
      overlays.hide();
      engine.paused = false;
      const nextFloor = (campaignState.endlessFloor ?? 1) + 1;
      hud.showBanner(`🌀 BOON CLAIMED — WALK INTO THE NECROTIC PORTAL TO ENTER AREA ${nextFloor}!`, 4500);
      return;
    }
    campaignState.startingSkeletons = Math.min(
      campaignState.skeletonCap,
      Math.max(campaignState.startingSkeletons, Math.ceil(campaignState.skeletonCap * 0.65))
    );
    saveCampaignSnapshot(store, campaignState);
    const pts = getActiveSlot(store).talentPoints;
    if (isKingReward) {
      overlays.showRegionMap(campaignState, pts);
    } else {
      overlays.showWorldMap(campaignState, pts);
    }
  },
  onOpenShop: (returnTo: 'world' | 'region') => {
    inputManager.resetAll();
    const items = buildShopItems(campaignState);
    activeShopBoothIdx = 0;
    const townCtx = engine.enterShopScene(campaignState, items, activeShopBoothIdx);
    overlays.showShop(campaignState, items, returnTo, townCtx, activeShopBoothIdx);
  },
  onSelectShopBooth: (index: number) => {
    activeShopBoothIdx = index;
    engine.selectShopBooth(index);
  },
  onClickShopCanvas: (clientX: number, clientY: number) => {
    const picked = engine.pickShopBoothAtScreen(clientX, clientY);
    if (picked !== null) {
      activeShopBoothIdx = picked;
      engine.selectShopBooth(picked);
    }
    return picked;
  },
  onBuyShopItem: (item: ShopItem, boothIndex: number, returnTo: 'world' | 'region') => {
    if (campaignState.stolenGold < item.cost || item.disabledReason) return;
    campaignState.stolenGold -= item.cost;
    item.apply(campaignState);
    recordShopPurchase(campaignState, item.id);
    sound.playCoin();
    telemetry.log('shop_buy', { id: item.id, cost: item.cost, goldLeft: Math.round(campaignState.stolenGold) });
    saveCampaignSnapshot(store, campaignState);
    activeShopBoothIdx = boothIndex;
    const nextItems = buildShopItems(campaignState);
    const townCtx = engine.enterShopScene(campaignState, nextItems, activeShopBoothIdx);
    engine.celebrateShopPurchase(activeShopBoothIdx);
    overlays.showShop(campaignState, nextItems, returnTo, townCtx, activeShopBoothIdx, item.title);
  },
  onRerollShop: (selectedIndex: number, returnTo: 'world' | 'region') => {
    if (!rerollShop(campaignState)) return;
    sound.playDonkeyReroll();
    telemetry.log('shop_reroll', {
      cost: SHOP_REROLL_COST,
      goldLeft: Math.round(campaignState.stolenGold),
    });
    saveCampaignSnapshot(store, campaignState);
    const nextItems = buildShopItems(campaignState);
    activeShopBoothIdx = Math.min(selectedIndex, nextItems.length);
    const townCtx = engine.enterShopScene(campaignState, nextItems, activeShopBoothIdx);
    engine.celebrateShopReroll();
    overlays.showShop(
      campaignState,
      nextItems,
      returnTo,
      townCtx,
      activeShopBoothIdx,
      undefined,
      `🫏 Donkey Cart arrived! All ${nextItems.length} shops rerolled & restocked (-${SHOP_REROLL_COST}g)!`
    );
  },
  onCloseShop: (returnTo: 'world' | 'region') => {
    inputManager.resetAll();
    engine.exitShopScene();
    const pts = getActiveSlot(store).talentPoints;
    if (returnTo === 'region') {
      overlays.showRegionMap(campaignState, pts);
    } else {
      overlays.showWorldMap(campaignState, pts);
    }
  },
  onSaveGame: () => {
    saveCampaignSnapshot(store, campaignState);
    sound.playCoin();
  },
  onLoadGame: () => {
    const slot = getActiveSlot(store);
    if (!slot.savedRun) return;
    inputManager.resetAll();
    engine.paused = true;
    sound.setMusicTheme('default');
    sound.setMusicMood('title');
    campaignState = JSON.parse(JSON.stringify(slot.savedRun)) as CampaignState;
    campaignState.playerName = resolvePlayerCharacterName(slot.characterName);
    overlays.showWorldMap(campaignState, slot.talentPoints);
  },
  onOpenCharacter: (returnTo) => {
    inputManager.resetAll();
    hud.resetTouchControls();
    const slot = getActiveSlot(store);
    const stateToShow = returnTo === 'title' ? getCampaignMenuCharacterState() : campaignState;
    const runtime = returnTo === 'battle' || returnTo === 'pause' ? getCharacterRuntimeSnapshot() : undefined;
    overlays.showCharacterScreen(stateToShow, returnTo, runtime, slot.label, slot.characterName);
  },
  onRenameCharacter: (cleanName, returnTo) => {
    const slot = getActiveSlot(store);
    if (!setCharacterName(store, slot.slotIndex, cleanName)) return;
    campaignState.playerName = resolvePlayerCharacterName(slot.characterName);
    if (campaignState.mode === 'campaign' && campaignState.conqueredCount > 0) {
      saveCampaignSnapshot(store, campaignState);
    }
    const stateToShow = returnTo === 'title' ? getCampaignMenuCharacterState() : campaignState;
    const runtime = returnTo === 'battle' || returnTo === 'pause' ? getCharacterRuntimeSnapshot() : undefined;
    overlays.showCharacterScreen(stateToShow, returnTo, runtime, slot.label, slot.characterName);
  },
  onCloseCharacter: (returnTo) => {
    closeCharacterScreen(returnTo);
  },
  onExportTelemetry: () => {
    telemetry.downloadJsonl();
  },
  onResumePause: () => togglePauseMenu(),
  onToggleMusic: () => {
    sound.unlockAndStartMusic();
    return sound.toggleMusic();
  },
  onToggleMute: () => sound.toggleMute(),
  onReturnTitle: () => {
    inputManager.resetAll();
    if (campaignState.mode === 'campaign' && campaignState.conqueredCount > 0) {
      saveCampaignSnapshot(store, campaignState);
    }
    sound.setMusicTheme('default');
    sound.setMusicMood('title');
    engine.startBackgroundShowcase(getCampaignMenuCharacterState());
    overlays.showTitle(store);
  },
});

function handleNodeVictory(node: CampaignNode | null): void {
  if (!node) return;
  inputManager.resetAll();
  hud.resetTouchControls();
  node.cleared = true;
  campaignState.currentNodeId = node.id;
  campaignState.lastClearedTier = node.tier;
  campaignState.conqueredCount++;

  // Award Stolen Gold plunder (Talent Points are rewarded strictly upon King Soul pickup!)
  const townGold =
    node.type === 'castle'
      ? 75
      : node.type === 'treasury'
        ? 50
        : node.type === 'dragon_lair'
          ? 40
          : 25;
  campaignState.stolenGold += townGold;
  saveCampaignSnapshot(store, campaignState);
  sound.setMusicTheme('default');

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
      const { score, bonusTalentPoints } = recordRunCompletion(store, campaignState, 'victory');
      telemetry.log('run_end', {
        outcome: 'victory',
        score,
        bonusTalentPoints,
        realmLevel: campaignState.realmLevel,
        kingsSlain: campaignState.kingsSlain,
        totalKills: campaignState.totalKills,
        runTimeSeconds: Math.round(campaignState.runTimeSeconds),
      });
      void telemetry.flush();
      overlays.showVictory(campaignState, score, 1);
      return;
    }

    const kingRewards = buildKingSlayRewards(campaignState);
    overlays.showRewards(node, kingRewards, true);
    return;
  }

  if (node.type === 'dragon_lair') {
    const dragonChoices = buildDragonChoiceRewards(node, campaignState);
    overlays.showRewards(node, dragonChoices, false, true);
    return;
  }

  const rewards = buildNodeRewards(node, campaignState);
  overlays.showRewards(node, rewards, false);
}

// Launch roaring fire diorama behind Title Screen reflecting the active slot's full horde & Lieutenants!
engine.startBackgroundShowcase(getCampaignMenuCharacterState());
overlays.showTitle(store);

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
  if (engine.isShopSceneActive()) {
    overlays.syncShopBoothAnchors(engine.getShopBoothScreenAnchors());
  }
  hud.update(engine.getHudSnapshot());

  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
