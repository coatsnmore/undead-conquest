/**
 * Pure timing & animation curves for:
 * 1. Brief, punchy zoom-in Boss Death scenes (~1.05s) on every boss defeat.
 * 2. Dramatic 2.65s slow-motion Player Death scene that dissolves the Necromancer into
 *    rising spectral particles and leaves the live battlefield running behind the Game Over menu.
 */

export const BOSS_DEATH_SCENE_CONFIG = {
  durationSec: 1.05,
  zoomFrustum: 12.6,
  timeScaleStart: 0.24,
  timeScaleEnd: 0.58,
  burstProgress: 0.68,
} as const;

export const PLAYER_DEATH_SCENE_CONFIG = {
  durationSec: 2.65,
  zoomFrustum: 11.6,
  timeScale: 0.22,
  fadeStartProgress: 0.38,
  fadeEndProgress: 0.94,
} as const;

export interface BossDeathSceneSample {
  progress: number;
  done: boolean;
  timeScale: number;
  shudderAmp: number;
  liftY: number;
  scaleCollapse: number;
  shouldBurst: boolean;
}

export interface PlayerDeathSceneSample {
  progress: number;
  done: boolean;
  timeScale: number;
  kneelPitch: number;
  bodyOpacity: number;
  fadeActive: boolean;
  particleIntensity: number;
}

export function evaluateBossDeathScene(elapsedSec: number): BossDeathSceneSample {
  const dur = BOSS_DEATH_SCENE_CONFIG.durationSec;
  const progress = Math.max(0, Math.min(1, elapsedSec / dur));
  const done = elapsedSec >= dur;
  const timeScale =
    BOSS_DEATH_SCENE_CONFIG.timeScaleStart +
    (BOSS_DEATH_SCENE_CONFIG.timeScaleEnd - BOSS_DEATH_SCENE_CONFIG.timeScaleStart) * progress;
  const shudderAmp = progress < BOSS_DEATH_SCENE_CONFIG.burstProgress ? 0.16 * (1 - progress * 0.4) : 0.04;
  const liftY =
    progress < BOSS_DEATH_SCENE_CONFIG.burstProgress
      ? Math.sin((progress / BOSS_DEATH_SCENE_CONFIG.burstProgress) * Math.PI * 0.5) * 0.65
      : 0.65 * Math.max(0, 1 - (progress - BOSS_DEATH_SCENE_CONFIG.burstProgress) * 3.2);
  const scaleCollapse =
    progress < BOSS_DEATH_SCENE_CONFIG.burstProgress
      ? 1 + 0.08 * Math.sin(progress * 26)
      : Math.max(0.02, 1 - (progress - BOSS_DEATH_SCENE_CONFIG.burstProgress) / (1 - BOSS_DEATH_SCENE_CONFIG.burstProgress));

  return {
    progress,
    done,
    timeScale,
    shudderAmp,
    liftY,
    scaleCollapse,
    shouldBurst: progress >= BOSS_DEATH_SCENE_CONFIG.burstProgress,
  };
}

export function evaluatePlayerDeathScene(elapsedSec: number): PlayerDeathSceneSample {
  const dur = PLAYER_DEATH_SCENE_CONFIG.durationSec;
  const progress = Math.max(0, Math.min(1, elapsedSec / dur));
  const done = elapsedSec >= dur;
  const fadeStart = PLAYER_DEATH_SCENE_CONFIG.fadeStartProgress;
  const fadeEnd = PLAYER_DEATH_SCENE_CONFIG.fadeEndProgress;

  // First ~1s: dramatic slow-mo stagger/kneel; remaining ~1.65s: smooth dissolve into rising particles
  const kneelProgress = Math.min(1, progress / fadeStart);
  const kneelPitch = kneelProgress * 0.52;

  let bodyOpacity = 1;
  let fadeActive = false;
  if (progress >= fadeStart) {
    fadeActive = true;
    const fadeT = Math.max(0, Math.min(1, (progress - fadeStart) / Math.max(0.001, fadeEnd - fadeStart)));
    bodyOpacity = Math.max(0, 1 - fadeT * fadeT * (3 - 2 * fadeT)); // smoothstep 1 -> 0
  }

  const particleIntensity = fadeActive
    ? 1.0 + 0.8 * Math.sin(Math.min(1, (progress - fadeStart) / (1 - fadeStart)) * Math.PI)
    : 0.35 + kneelProgress * 0.45;

  return {
    progress,
    done,
    timeScale: PLAYER_DEATH_SCENE_CONFIG.timeScale,
    kneelPitch,
    bodyOpacity,
    fadeActive,
    particleIntensity,
  };
}
