/**
 * Pure, deterministic 3rd-Person Perspective Camera Rig math for Campaign (`expedition`) mode:
 * - WoW-inspired dynamic zoom-pitch curve (PoE II/D2 high tactical view zoomed out <-> WoW over-the-shoulder zoomed in)
 * - Smart MMB tap (< 6px -> Bone Shield) vs. MMB hold-drag (>= 6px -> 360-degree draggable orbit)
 * - Camera-relative WASD / Left-Stick projection so pushing forward always moves where the camera faces
 * - Optional spring-arm wall pull-in so dungeon corridors never block the player
 */

export const THIRD_PERSON_CAM_CONFIG = {
  fovDeg: 45,
  minDistance: 9.5,
  maxDistance: 34.0,
  defaultDistance: 21.5,
  minPitchRad: 0.42, // ~24 deg over-the-shoulder when zoomed in
  maxPitchRad: 0.96, // ~55 deg PoE II / D2 tactical angle when zoomed out
  minPitchOffsetRad: -0.22,
  maxPitchOffsetRad: 0.24,
  orbitDragThresholdPx: 6,
  yawSensitivity: 0.0068,
  pitchSensitivity: 0.0044,
  doubleClickResetMs: 320,
  defaultYaw: Math.PI * 0.25, // Aligns seamlessly with classic +X/+Z isometric angle at start!
} as const;

export interface ThirdPersonCameraState {
  yaw: number;
  pitchOffset: number;
  distance: number;
}

export interface ThirdPersonCameraPose {
  camX: number;
  camY: number;
  camZ: number;
  lookX: number;
  lookY: number;
  lookZ: number;
  effectivePitch: number;
  effectiveDistance: number;
}

export function createDefaultThirdPersonState(): ThirdPersonCameraState {
  return {
    yaw: THIRD_PERSON_CAM_CONFIG.defaultYaw,
    pitchOffset: 0,
    distance: THIRD_PERSON_CAM_CONFIG.defaultDistance,
  };
}

/**
 * Classifies Middle Mouse Button interaction in 3rd-person Campaign mode:
 * - Quick click (< 6px drag) -> 'bone_shield' (preserves muscle memory without disrupting RMB Teleport!)
 * - Hold & drag (>= 6px drag) -> 'orbit' (smooth 360-degree camera orbit!)
 */
export function resolveMiddleMouseAction(dragDistPx: number): 'bone_shield' | 'orbit' {
  return dragDistPx >= THIRD_PERSON_CAM_CONFIG.orbitDragThresholdPx ? 'orbit' : 'bone_shield';
}

/**
 * Applies a WoW-inspired zoom-pitch curve:
 * - Zooming in lowers camera pitch smoothly toward over-the-shoulder (~24 deg)
 * - Zooming out raises pitch smoothly toward high tactical PoE II / Diablo II view (~55 deg)
 */
export function computeThirdPersonCameraPose(
  targetX: number,
  targetZ: number,
  state: ThirdPersonCameraState,
  springArmCheck?: (x: number, z: number) => boolean
): ThirdPersonCameraPose {
  const dist = Math.max(
    THIRD_PERSON_CAM_CONFIG.minDistance,
    Math.min(THIRD_PERSON_CAM_CONFIG.maxDistance, state.distance)
  );
  const zoomT =
    (dist - THIRD_PERSON_CAM_CONFIG.minDistance) /
    Math.max(0.01, THIRD_PERSON_CAM_CONFIG.maxDistance - THIRD_PERSON_CAM_CONFIG.minDistance);
  const basePitch =
    THIRD_PERSON_CAM_CONFIG.minPitchRad +
    zoomT * (THIRD_PERSON_CAM_CONFIG.maxPitchRad - THIRD_PERSON_CAM_CONFIG.minPitchRad);
  const effectivePitch = Math.max(
    0.3,
    Math.min(1.12, basePitch + state.pitchOffset)
  );

  // Look slightly above feet so over-the-shoulder framing sees down corridors ahead!
  const lookY = 1.45 - zoomT * 0.45;
  let effectiveDistance = dist;

  // Spring-arm pull-in if a dungeon wall obstructs the camera position
  if (springArmCheck) {
    const dirX = Math.sin(state.yaw);
    const dirZ = Math.cos(state.yaw);
    const horizFull = Math.cos(effectivePitch) * dist;
    for (let step = 1; step <= 6; step++) {
      const f = step / 6;
      const sampleX = targetX + dirX * horizFull * f;
      const sampleZ = targetZ + dirZ * horizFull * f;
      if (!springArmCheck(sampleX, sampleZ)) {
        effectiveDistance = Math.max(THIRD_PERSON_CAM_CONFIG.minDistance * 0.72, dist * Math.max(0.35, f - 0.14));
        break;
      }
    }
  }

  const horiz = Math.cos(effectivePitch) * effectiveDistance;
  const vert = Math.sin(effectivePitch) * effectiveDistance;
  const camX = targetX + Math.sin(state.yaw) * horiz;
  const camZ = targetZ + Math.cos(state.yaw) * horiz;
  const camY = lookY + vert;

  return {
    camX,
    camY,
    camZ,
    lookX: targetX,
    lookY,
    lookZ: targetZ,
    effectivePitch,
    effectiveDistance,
  };
}

/**
 * Projects screen-space WASD / Left-Stick input (sx: +right, sy: +down) into world XZ motion
 * relative to live camera yaw (where camera sits at `(+sin(yaw), +cos(yaw))` looking toward player).
 * Note: At `yaw = PI/4`, matches classic isometric 45-degree movement 1:1!
 */
export function projectInputRelativeToYaw(
  sx: number,
  sy: number,
  yaw: number
): { x: number; z: number } {
  // Camera forward vector on XZ plane (from camera toward target): (-sin(yaw), -cos(yaw))
  // Camera right vector on XZ plane (forward x up): (cos(yaw), -sin(yaw))
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  // sy = -1 is UP/Forward ('W'); sx = +1 is Right ('D')
  const fwd = -sy;
  const right = sx;
  return {
    x: right * cosY - fwd * sinY,
    z: -right * sinY - fwd * cosY,
  };
}
