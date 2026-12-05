/**
 * Pure & browser-safe Mobile, Touch Twin-Stick, Camera Frustum, and Cross-Browser Fullscreen helpers.
 * Keeps math deterministic and unit-testable in Node while supporting iOS Safari, Android Chrome,
 * tablets, touch laptops, and desktop browsers cleanly.
 */

export interface VirtualStickResult {
  /** Normalized screen-space X vector in [-1, 1] after radial deadzone */
  dx: number;
  /** Normalized screen-space Y vector in [-1, 1] after radial deadzone */
  dy: number;
  /** Effective normalized magnitude in [0, 1] after deadzone */
  mag: number;
  /** Clamped visual thumb knob offset X in CSS pixels */
  knobX: number;
  /** Clamped visual thumb knob offset Y in CSS pixels */
  knobY: number;
  /** True when displacement exceeds the deadzone */
  active: boolean;
}

export const TOUCH_CONTROL_TUNING = {
  moveStickRadiusPx: 54,
  aimStickRadiusPx: 54,
  deadzoneRatio: 0.14,
  aimCastThreshold: 0.18,
  aimMinRange: 3.8,
  aimMaxRange: 14.2,
} as const;

export const CAMERA_ZOOM_CONFIG = {
  defaultFrustum: 25.5,
  minFrustum: 14.5,
  maxFrustum: 38.0,
  wheelStep: 2.2,
} as const;

export function clampCameraZoomFrustum(frustum: number): number {
  if (!Number.isFinite(frustum)) return CAMERA_ZOOM_CONFIG.defaultFrustum;
  return +Math.max(
    CAMERA_ZOOM_CONFIG.minFrustum,
    Math.min(CAMERA_ZOOM_CONFIG.maxFrustum, frustum)
  ).toFixed(2);
}

/**
 * Pure mouse scroll-wheel / trackpad zoom helper:
 * - deltaY < 0 (scroll up) zooms IN on the player (smaller frustum).
 * - deltaY > 0 (scroll down) zooms OUT for a wider arena view (larger frustum).
 */
export function computeWheelZoomFrustum(currentFrustum: number, wheelDeltaY: number): number {
  if (!Number.isFinite(wheelDeltaY) || Math.abs(wheelDeltaY) < 0.01) {
    return clampCameraZoomFrustum(currentFrustum);
  }
  const notches = Math.min(1.8, Math.max(0.45, Math.abs(wheelDeltaY) / 100));
  const delta = Math.sign(wheelDeltaY) * notches * CAMERA_ZOOM_CONFIG.wheelStep;
  return clampCameraZoomFrustum(currentFrustum + delta);
}

export type WheelInputRoute =
  | { kind: 'zoom'; deltaY: number }
  | { kind: 'cycle_spell'; delta: -1 | 1 }
  | { kind: 'none' };

/**
 * Pure mouse-wheel router:
 * - Ctrl + Scroll Wheel -> Camera Zoom in/out on the player (suppresses browser page zoom).
 * - Plain Scroll Wheel  -> Cycle active spells forward/backward.
 */
export function routeWheelInput(deltaY: number, ctrlKey: boolean): WheelInputRoute {
  if (!Number.isFinite(deltaY)) return { kind: 'none' };
  if (ctrlKey) {
    return Math.abs(deltaY) > 1 ? { kind: 'zoom', deltaY } : { kind: 'none' };
  }
  return Math.abs(deltaY) > 4
    ? { kind: 'cycle_spell', delta: deltaY > 0 ? 1 : -1 }
    : { kind: 'none' };
}

export interface DirectSpellTrigger {
  directSpellIndex: number | null;
  directSpellCast: boolean;
}

/**
 * Maps top-row `Digit1`–`Digit4` and `Numpad1`–`Numpad4` keyboard codes to the 4 spell slots (`0..3`).
 */
export function resolveSpellNumberKeyIndex(code: string): number | null {
  switch (code) {
    case 'Digit1':
    case 'Numpad1':
      return 0;
    case 'Digit2':
    case 'Numpad2':
      return 1;
    case 'Digit3':
    case 'Numpad3':
      return 2;
    case 'Digit4':
    case 'Numpad4':
      return 3;
    default:
      return null;
  }
}

/**
 * Pure direct spell trigger resolver for keyboard `1–4` quick-casting:
 * - A fresh tap (`queuedIndex`) selects and immediately casts that spell even if released before the frame ticks.
 * - Holding one or more spell keys continuously casts the most recently pressed held key (`heldOrder` tail).
 */
export function resolveDirectSpellTrigger(
  queuedIndex: number | null,
  heldOrder: readonly number[]
): DirectSpellTrigger {
  if (queuedIndex !== null && queuedIndex >= 0 && queuedIndex <= 3) {
    return { directSpellIndex: queuedIndex, directSpellCast: true };
  }
  for (let i = heldOrder.length - 1; i >= 0; i--) {
    const idx = heldOrder[i];
    if (idx >= 0 && idx <= 3) {
      return { directSpellIndex: idx, directSpellCast: true };
    }
  }
  return { directSpellIndex: null, directSpellCast: false };
}

/**
 * Pure two-finger mobile pinch-to-zoom helper:
 * - Spreading fingers apart (currentDist > startDist) zooms IN (smaller frustum).
 * - Pinching fingers together (currentDist < startDist) zooms OUT (larger frustum).
 */
export function computePinchZoomFrustum(
  startFrustum: number,
  startPinchDist: number,
  currentPinchDist: number
): number {
  if (
    !Number.isFinite(startPinchDist) ||
    !Number.isFinite(currentPinchDist) ||
    startPinchDist < 12 ||
    currentPinchDist < 12
  ) {
    return clampCameraZoomFrustum(startFrustum);
  }
  const ratio = startPinchDist / currentPinchDist;
  return clampCameraZoomFrustum(startFrustum * ratio);
}

/**
 * Pure virtual joystick math: clamps knob offset within maxRadius, applies a smooth radial
 * deadzone, and outputs a unit-clamped normalized direction vector (dx, dy) with mag in [0, 1].
 */
export function computeVirtualStickVector(
  originX: number,
  originY: number,
  curX: number,
  curY: number,
  maxRadius: number = TOUCH_CONTROL_TUNING.moveStickRadiusPx,
  deadzoneRatio: number = TOUCH_CONTROL_TUNING.deadzoneRatio
): VirtualStickResult {
  const safeMax = Math.max(1, maxRadius);
  const rawX = curX - originX;
  const rawY = curY - originY;
  const dist = Math.hypot(rawX, rawY);

  if (dist < 0.0001) {
    return { dx: 0, dy: 0, mag: 0, knobX: 0, knobY: 0, active: false };
  }

  const clampedDist = Math.min(safeMax, dist);
  const nx = rawX / dist;
  const ny = rawY / dist;
  const knobX = nx * clampedDist;
  const knobY = ny * clampedDist;
  const rawRatio = clampedDist / safeMax;

  if (rawRatio <= deadzoneRatio) {
    return { dx: 0, dy: 0, mag: 0, knobX, knobY, active: false };
  }

  const mag = Math.min(1, (rawRatio - deadzoneRatio) / Math.max(0.01, 1 - deadzoneRatio));
  return {
    dx: nx * mag,
    dy: ny * mag,
    mag,
    knobX,
    knobY,
    active: true,
  };
}

/**
 * Widens the orthographic camera frustum slightly on narrow / portrait mobile screens so the
 * player retains clear horizontal visibility of incoming waves, while leaving desktop 16:9 untouched.
 */
export function computeResponsiveFrustum(
  viewportWidth: number,
  viewportHeight: number,
  baseFrustum: number
): number {
  const w = Math.max(1, viewportWidth);
  const h = Math.max(1, viewportHeight);
  const aspect = w / h;
  if (aspect >= 1.18) {
    return baseFrustum;
  }
  // Smoothly widen vertical frustum on portrait / square screens (capped at 1.48x)
  const scale = Math.min(1.48, Math.max(1, 1.18 / Math.max(0.56, aspect)));
  return +(baseFrustum * scale).toFixed(2);
}

export interface MobileDeviceSignals {
  userAgent: string;
  maxTouchPoints: number;
  coarsePointer: boolean;
  hoverNone: boolean;
  userAgentDataMobile?: boolean;
}

const MOBILE_UA_RE = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i;

/**
 * Pure, deterministic mobile-device classifier.
 * Returns true ONLY for genuine mobile devices (phones & tablets, including iPadOS),
 * and returns false for desktop PCs and Windows/Mac touchscreen laptops with fine mouse pointers.
 */
export function isMobileDeviceSignals(s: MobileDeviceSignals): boolean {
  if (s.userAgentDataMobile === true) return true;
  if (MOBILE_UA_RE.test(s.userAgent)) return true;
  // Modern iPadOS reports a Macintosh UA with multi-touch support
  if (/Macintosh/i.test(s.userAgent) && s.maxTouchPoints > 1) return true;
  // Generic touch-only mobile/tablet without hover-capable mouse
  if (s.coarsePointer && s.hoverNone && s.maxTouchPoints > 0) return true;
  return false;
}

/**
 * Detects whether the current browser is running on a mobile phone or tablet
 * (excludes desktop PCs and touchscreen laptops so touch controls only appear on mobile).
 */
export function detectMobileDevice(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { userAgentData?: { mobile?: boolean } };
  const coarsePointer =
    typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
  const hoverNone =
    typeof window.matchMedia === 'function' && window.matchMedia('(hover: none)').matches;
  return isMobileDeviceSignals({
    userAgent: nav.userAgent ?? '',
    maxTouchPoints: nav.maxTouchPoints ?? 0,
    coarsePointer,
    hoverNone,
    userAgentDataMobile: nav.userAgentData?.mobile,
  });
}

/**
 * @deprecated Prefer detectMobileDevice() so desktop touchscreen laptops don't show mobile overlays.
 */
export function detectTouchDevice(): boolean {
  return detectMobileDevice();
}

interface VendorFullscreenDocument extends Document {
  webkitFullscreenElement?: Element | null;
  msFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
  msExitFullscreen?: () => Promise<void> | void;
  webkitFullscreenEnabled?: boolean;
}

interface VendorFullscreenElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
  msRequestFullscreen?: () => Promise<void> | void;
}

let pseudoFullscreenActive = false;

export function isFullscreenActive(): boolean {
  if (typeof document === 'undefined') return false;
  const doc = document as VendorFullscreenDocument;
  return Boolean(
    doc.fullscreenElement ||
      doc.webkitFullscreenElement ||
      doc.msFullscreenElement ||
      pseudoFullscreenActive
  );
}

export function isNativeFullscreenSupported(): boolean {
  if (typeof document === 'undefined') return false;
  const el = document.documentElement as VendorFullscreenElement;
  return Boolean(
    el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen
  );
}

function lockEscapeKeyForFullscreen(): void {
  const nav = navigator as Navigator & {
    keyboard?: { lock?: (keys: string[]) => Promise<void>; unlock?: () => void };
  };
  if (nav.keyboard?.lock) {
    nav.keyboard.lock(['Escape']).catch(() => {});
  }
}

function unlockEscapeKeyForFullscreen(): void {
  const nav = navigator as Navigator & {
    keyboard?: { lock?: (keys: string[]) => Promise<void>; unlock?: () => void };
  };
  if (nav.keyboard?.unlock) {
    try {
      nav.keyboard.unlock();
    } catch {
      // Ignore if keyboard lock wasn't active
    }
  }
}

function tryLockLandscapeOnMobile(): void {
  if (!detectMobileDevice()) return;
  const orient = (
    screen as Screen & { orientation?: { lock?: (mode: string) => Promise<void> } }
  )?.orientation;
  if (orient?.lock) {
    orient.lock('landscape').catch(() => {});
  }
}

function tryUnlockOrientation(): void {
  const orient = (
    screen as Screen & { orientation?: { unlock?: () => void } }
  )?.orientation;
  if (orient?.unlock) {
    try {
      orient.unlock();
    } catch {
      // Ignore when orientation lock is unsupported
    }
  }
}

/**
 * Cross-browser & mobile-safe Fullscreen toggle.
 * - Uses standard Fullscreen API + WebKit/MS fallbacks.
 * - Locks Escape on desktop (so Esc opens Pause) and requests landscape orientation on phones.
 * - Falls back cleanly to mobile viewport-expanded pseudo-fullscreen on browsers like iPhone Safari
 *   where the native Fullscreen API is unavailable.
 */
export async function toggleAppFullscreen(): Promise<boolean> {
  if (typeof document === 'undefined') return false;
  const doc = document as VendorFullscreenDocument;
  const el = document.documentElement as VendorFullscreenElement;

  const nativeActive = Boolean(
    doc.fullscreenElement || doc.webkitFullscreenElement || doc.msFullscreenElement
  );

  if (nativeActive || pseudoFullscreenActive) {
    unlockEscapeKeyForFullscreen();
    tryUnlockOrientation();
    pseudoFullscreenActive = false;
    document.body.classList.remove('pseudo-fullscreen');
    try {
      if (doc.fullscreenElement && doc.exitFullscreen) {
        await doc.exitFullscreen();
      } else if (doc.webkitFullscreenElement && doc.webkitExitFullscreen) {
        await doc.webkitExitFullscreen();
      } else if (doc.msFullscreenElement && doc.msExitFullscreen) {
        await doc.msExitFullscreen();
      }
    } catch {
      // Ignore exit rejection
    }
    window.dispatchEvent(new Event('app-fullscreen-change'));
    return false;
  }

  // Enter fullscreen (native first, mobile pseudo-fullscreen fallback if rejected/unsupported)
  try {
    if (el.requestFullscreen) {
      await el.requestFullscreen({ navigationUI: 'hide' } as FullscreenOptions);
      lockEscapeKeyForFullscreen();
      tryLockLandscapeOnMobile();
      window.dispatchEvent(new Event('app-fullscreen-change'));
      return true;
    }
    if (el.webkitRequestFullscreen) {
      await el.webkitRequestFullscreen();
      tryLockLandscapeOnMobile();
      window.dispatchEvent(new Event('app-fullscreen-change'));
      return true;
    }
    if (el.msRequestFullscreen) {
      await el.msRequestFullscreen();
      window.dispatchEvent(new Event('app-fullscreen-change'));
      return true;
    }
  } catch {
    // Fall through to mobile pseudo-fullscreen fallback (e.g. iOS Safari or restricted iframe)
  }

  pseudoFullscreenActive = true;
  document.body.classList.add('pseudo-fullscreen');
  window.scrollTo(0, 1);
  window.dispatchEvent(new Event('app-fullscreen-change'));
  return true;
}

export function subscribeFullscreenChange(listener: (active: boolean) => void): () => void {
  if (typeof document === 'undefined') return () => {};
  const handler = (): void => {
    const nativeActive = Boolean(
      document.fullscreenElement ||
        (document as VendorFullscreenDocument).webkitFullscreenElement ||
        (document as VendorFullscreenDocument).msFullscreenElement
    );
    if (!nativeActive) {
      unlockEscapeKeyForFullscreen();
      tryUnlockOrientation();
    }
    listener(isFullscreenActive());
  };
  document.addEventListener('fullscreenchange', handler);
  document.addEventListener('webkitfullscreenchange', handler);
  window.addEventListener('app-fullscreen-change', handler);
  return () => {
    document.removeEventListener('fullscreenchange', handler);
    document.removeEventListener('webkitfullscreenchange', handler);
    window.removeEventListener('app-fullscreen-change', handler);
  };
}
