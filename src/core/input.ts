import type { ArenaScene } from '../scene/arenaScene';
import { sound } from '../sim/audio';
import {
  projectInputRelativeToYaw,
  resolveMiddleMouseAction,
  THIRD_PERSON_CAM_CONFIG,
} from '../sim/cameraRig';
import {
  computePinchZoomFrustum,
  detectMobileDevice,
  resolveDirectSpellTrigger,
  resolveSpellNumberKeyIndex,
  routeWheelInput,
  TOUCH_CONTROL_TUNING,
} from './mobileControls';

export interface InputSnapshot {
  moveX: number;
  moveZ: number;
  aimX: number;
  aimZ: number;
  castPrimary: boolean;
  teleportPressed: boolean;
  boneShieldPressed: boolean;
  corpseExplosionPressed: boolean;
  recallHordePressed: boolean;
  cycleSpellDelta: number; // -1, 0, +1
  directSpellIndex: number | null; // 0..3
  directSpellCast: boolean; // true when 1-4 is tapped or held to quick-cast directly
  toggleStancePressed: boolean;
  toggleDebugPressed: boolean;
  skipCutscenePressed: boolean;
  zoomWheelDelta: number;
  zoomPinchTarget: number | null;
  zoomResetPressed: boolean;
  orbitDeltaYaw: number;
  orbitDeltaPitch: number;
  orbitResetPressed: boolean;
  gamepadConnected: boolean;
  gamepadName: string;
  usingGamepad: boolean;
  usingTouch: boolean;
}

export interface MenuGamepadEvent {
  navDelta: number; // -1 prev, +1 next (1D linear menus)
  navX: -1 | 0 | 1; // 2D spatial left/right (D-Pad / Left Stick)
  navY: -1 | 0 | 1; // 2D spatial up/down (D-Pad / Left Stick)
  bumperDelta: -1 | 0 | 1; // LB (-1) / RB (+1) zone jump
  rightStickX: number; // Smooth pan X (-1..1)
  rightStickY: number; // Smooth pan Y (-1..1)
  confirm: boolean;
  cancel: boolean;
  pauseToggle: boolean;
  connected: boolean;
  gamepadName: string;
}

const SQRT2_INV = Math.SQRT1_2;

export type MenuShortcutAction = 'pause' | 'skill_tree' | 'map' | 'character';

export const MENU_SHORTCUT_KEYS = {
  pause: 'Escape',
  skillTree: 'KeyP',
  map: 'KeyM',
  character: 'KeyC',
} as const;

export function resolveMenuShortcutAction(
  code: string,
  mods?: { ctrlKey?: boolean; metaKey?: boolean; altKey?: boolean }
): MenuShortcutAction | null {
  if (code === MENU_SHORTCUT_KEYS.pause) return 'pause';
  if (mods?.ctrlKey || mods?.metaKey || mods?.altKey) return null;
  if (code === MENU_SHORTCUT_KEYS.skillTree) return 'skill_tree';
  if (code === MENU_SHORTCUT_KEYS.map) return 'map';
  if (code === MENU_SHORTCUT_KEYS.character) return 'character';
  return null;
}

/**
 * Unified Web Gamepad API (Primary) + Keyboard/Mouse fallback.
 * - Right Click (RMB) & Right Bumper (RB): Teleport
 * - Middle Mouse Button (MMB), Shift & Left Trigger (LT): Bone Shield
 * - P: Skill Tree · M: Map · C: Character Screen · Escape / Start: Pause Menu
 */
export class InputManager {
  private readonly keys = new Set<string>();
  private mouseClientX = window.innerWidth * 0.55;
  private mouseClientY = window.innerHeight * 0.5;
  private mouseLeftDown = false;
  private mouseMovedRecently = false;

  // One-shot queued triggers
  private teleportQueued = false;
  private shieldQueued = false;
  private explosionQueued = false;
  private recallQueued = false;
  private stanceQueued = false;
  private debugQueued = false;
  private skipQueued = false;
  private cycleDelta = 0;
  private directSpellIndex: number | null = null;
  private heldSpellOrder: number[] = [];
  private zoomWheelDelta = 0;
  private zoomPinchTarget: number | null = null;
  private zoomResetQueued = false;
  private mmbDown = false;
  private mmbStartX = 0;
  private mmbStartY = 0;
  private mmbLastX = 0;
  private mmbLastY = 0;
  private mmbDragged = false;
  private lastMmbClickAt = 0;
  private orbitDeltaYaw = 0;
  private orbitDeltaPitch = 0;
  private orbitResetQueued = false;

  // External menu & telemetry bookmark callbacks (Escape/Start=Pause, P=Skill Tree, M=Map, C=Character, F8=Bookmark)
  public onPauseToggle: (() => void) | null = null;
  public onSkillTreeToggle: (() => void) | null = null;
  public onMapToggle: (() => void) | null = null;
  public onCharacterToggle: (() => void) | null = null;
  public onBookmarkPressed: (() => void) | null = null;

  // Gamepad state & edge-detection
  private activePadIndex: number | null = null;
  private prevButtons: boolean[] = [];
  private prevStickNav = 0;
  private prevMenuDirX: -1 | 0 | 1 = 0;
  private prevMenuDirY: -1 | 0 | 1 = 0;
  private menuNavNextRepeatAt = 0;
  private stickAimOffset = { x: 4.5, z: -4.5 };
  public usingGamepad = false;
  public gamepadConnected = false;
  public gamepadName = '';

  // Touch twin-stick & direct canvas touch state
  private touchMoveX = 0;
  private touchMoveY = 0;
  private touchAimActive = false;
  private touchAimCasting = false;
  private touchCanvasTapDown = false;
  private touchCanvasPointerId: number | null = null;
  private readonly activeTouchPointers = new Map<number, { x: number; y: number }>();
  private pinchStartDist: number | null = null;
  private pinchStartFrustum = 25.5;
  public readonly isMobileDevice = detectMobileDevice();
  public usingTouch = this.isMobileDevice;

  constructor(private readonly scene: ArenaScene, private readonly canvas: HTMLCanvasElement) {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.resetAll);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.resetAll();
    });
    window.addEventListener('mousemove', this.onMouseMove);
    canvas.addEventListener('mousedown', this.onMouseDown);
    window.addEventListener('mousedown', this.onWindowMouseDown);
    window.addEventListener('mouseup', this.onMouseUp);
    canvas.addEventListener('pointerdown', this.onCanvasPointerDown);
    window.addEventListener('pointermove', this.onWindowPointerMove);
    window.addEventListener('pointerup', this.onWindowPointerUp);
    window.addEventListener('pointercancel', this.onWindowPointerUp);
    canvas.addEventListener('auxclick', (e) => {
      if (e.button === 1) e.preventDefault();
    });
    canvas.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      this.mouseLeftDown = false;
    });
    canvas.addEventListener('wheel', this.onWheel, { passive: false });
    window.addEventListener('wheel', this.onWindowCtrlWheel, { passive: false });

    window.addEventListener('gamepadconnected', (e) => {
      this.activePadIndex = e.gamepad.index;
      this.gamepadConnected = true;
      this.gamepadName = this.cleanPadName(e.gamepad.id);
      this.usingGamepad = true;
      this.usingTouch = false;
      this.mouseMovedRecently = false;
    });

    window.addEventListener('gamepaddisconnected', (e) => {
      if (this.activePadIndex === e.gamepad.index) {
        this.activePadIndex = null;
        this.prevButtons = [];
      }
      this.scanGamepads();
    });
  }

  public resetAll = (): void => {
    this.keys.clear();
    this.mouseLeftDown = false;
    this.touchMoveX = 0;
    this.touchMoveY = 0;
    this.touchAimActive = false;
    this.touchAimCasting = false;
    this.touchCanvasTapDown = false;
    this.touchCanvasPointerId = null;
    this.activeTouchPointers.clear();
    this.pinchStartDist = null;
    this.teleportQueued = false;
    this.shieldQueued = false;
    this.explosionQueued = false;
    this.recallQueued = false;
    this.stanceQueued = false;
    this.debugQueued = false;
    this.skipQueued = false;
    this.cycleDelta = 0;
    this.directSpellIndex = null;
    this.heldSpellOrder = [];
    this.zoomWheelDelta = 0;
    this.zoomPinchTarget = null;
    this.zoomResetQueued = false;
    this.mmbDown = false;
    this.mmbDragged = false;
    this.orbitDeltaYaw = 0;
    this.orbitDeltaPitch = 0;
    this.orbitResetQueued = false;
  };

  public setTouchMove(sx: number, sy: number): void {
    sound.unlockAndStartMusic();
    this.touchMoveX = Math.max(-1, Math.min(1, sx));
    this.touchMoveY = Math.max(-1, Math.min(1, sy));
    if (Math.abs(sx) > 0.01 || Math.abs(sy) > 0.01) {
      this.usingTouch = true;
      this.usingGamepad = false;
    }
  }

  public setTouchAim(sx: number, sy: number, active: boolean, casting: boolean): void {
    sound.unlockAndStartMusic();
    this.touchAimActive = active;
    this.touchAimCasting = casting;
    if (active) {
      this.usingTouch = true;
      this.usingGamepad = false;
      this.mouseMovedRecently = false;
      const mag = Math.hypot(sx, sy);
      if (mag > 0.01) {
        const isoAim = this.screenVecToIsoWorld(sx / mag, sy / mag);
        const dist =
          TOUCH_CONTROL_TUNING.aimMinRange +
          Math.min(1, mag) * (TOUCH_CONTROL_TUNING.aimMaxRange - TOUCH_CONTROL_TUNING.aimMinRange);
        this.stickAimOffset.x = isoAim.x * dist;
        this.stickAimOffset.z = isoAim.z * dist;
      }
    }
  }

  public triggerTeleport(): void {
    sound.unlockAndStartMusic();
    this.teleportQueued = true;
  }

  public triggerBoneShield(): void {
    sound.unlockAndStartMusic();
    this.shieldQueued = true;
  }

  public triggerCorpseExplosion(): void {
    sound.unlockAndStartMusic();
    this.explosionQueued = true;
  }

  public triggerRecallHorde(): void {
    sound.unlockAndStartMusic();
    this.recallQueued = true;
  }

  public triggerToggleStance(): void {
    sound.unlockAndStartMusic();
    this.stanceQueued = true;
  }

  public triggerCycleSpell(delta: number): void {
    sound.unlockAndStartMusic();
    this.cycleDelta += delta;
  }

  public triggerSkipCutscene(): void {
    sound.unlockAndStartMusic();
    this.skipQueued = true;
  }

  private onCanvasPointerDown = (e: PointerEvent): void => {
    if (e.pointerType !== 'touch') return;
    sound.unlockAndStartMusic();
    this.activeTouchPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // Two-finger pinch-to-zoom on touch screens / mobile!
    if (this.activeTouchPointers.size >= 2) {
      this.touchCanvasTapDown = false;
      this.touchCanvasPointerId = null;
      const pts = Array.from(this.activeTouchPointers.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (dist >= 12) {
        this.pinchStartDist = dist;
        this.pinchStartFrustum = this.scene.getPlayerZoom();
      }
      return;
    }

    if (!this.isMobileDevice) return;
    this.usingTouch = true;
    this.usingGamepad = false;
    this.touchCanvasPointerId = e.pointerId;
    this.touchCanvasTapDown = true;
    this.mouseClientX = e.clientX;
    this.mouseClientY = e.clientY;
    this.mouseMovedRecently = true;
    this.skipQueued = true;
  };

  private onWindowPointerMove = (e: PointerEvent): void => {
    if (e.pointerType !== 'touch') return;
    if (this.activeTouchPointers.has(e.pointerId)) {
      this.activeTouchPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.activeTouchPointers.size >= 2 && this.pinchStartDist !== null) {
        const pts = Array.from(this.activeTouchPointers.values());
        const curDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (curDist >= 12) {
          this.zoomPinchTarget = computePinchZoomFrustum(
            this.pinchStartFrustum,
            this.pinchStartDist,
            curDist
          );
        }
        return;
      }
    }
    if (e.pointerId !== this.touchCanvasPointerId) return;
    this.mouseClientX = e.clientX;
    this.mouseClientY = e.clientY;
    this.mouseMovedRecently = true;
  };

  private onWindowPointerUp = (e: PointerEvent): void => {
    if (this.activeTouchPointers.has(e.pointerId)) {
      this.activeTouchPointers.delete(e.pointerId);
      if (this.activeTouchPointers.size < 2) {
        this.pinchStartDist = null;
      }
    }
    if (e.pointerId === this.touchCanvasPointerId) {
      this.touchCanvasTapDown = false;
      this.touchCanvasPointerId = null;
    }
  };

  private cleanPadName(id: string): string {
    return id.replace(/\s*\([^)]*Vendor:[^)]*\)/gi, '').trim().slice(0, 34) || 'Gamepad';
  }

  private getValidGamepads(): Gamepad[] {
    if (!navigator.getGamepads) return [];
    const raw = navigator.getGamepads();
    const list: Gamepad[] = [];
    for (let i = 0; i < raw.length; i++) {
      const p = raw[i];
      if (p && p.connected && (p.buttons.length > 0 || p.axes.length > 0)) {
        list.push(p);
      }
    }
    return list;
  }

  private hasActivePadInput(p: Gamepad): boolean {
    for (let i = 0; i < p.buttons.length; i++) {
      const b = p.buttons[i];
      if (b && (b.pressed || b.value > 0.25)) return true;
    }
    for (let i = 0; i < Math.min(4, p.axes.length); i++) {
      if (Math.abs(p.axes[i]) > 0.28) return true;
    }
    return false;
  }

  public scanGamepads(): Gamepad | null {
    const pads = this.getValidGamepads();
    if (pads.length === 0) {
      this.gamepadConnected = false;
      this.gamepadName = '';
      this.activePadIndex = null;
      return null;
    }

    const activeNow = pads.find((p) => this.hasActivePadInput(p));
    if (activeNow) {
      if (this.activePadIndex !== activeNow.index) {
        this.activePadIndex = activeNow.index;
        this.prevButtons = [];
      }
      this.gamepadConnected = true;
      this.gamepadName = this.cleanPadName(activeNow.id);
      return activeNow;
    }

    if (this.activePadIndex !== null) {
      const current = pads.find((p) => p.index === this.activePadIndex);
      if (current) {
        this.gamepadConnected = true;
        this.gamepadName = this.cleanPadName(current.id);
        return current;
      }
    }

    const preferred =
      pads.find((p) => p.mapping === 'standard' && p.buttons.length >= 12 && p.axes.length >= 4) ??
      pads.find((p) => p.buttons.length >= 8) ??
      pads[0];

    this.activePadIndex = preferred.index;
    this.gamepadConnected = true;
    this.gamepadName = this.cleanPadName(preferred.id);
    return preferred;
  }

  public getDiagnosticsMessage(): string {
    if (!navigator.getGamepads) {
      return 'Browser does not support the Web Gamepad API.';
    }
    const pads = this.getValidGamepads();
    if (pads.length === 0) {
      return 'No controller detected yet — wake controller & press A/B/Trigger while focused in this window.';
    }
    const pad = this.scanGamepads()!;
    return `Connected: ${this.cleanPadName(pad.id)} (${pad.mapping || 'raw'} · ${pad.buttons.length} btns, ${pad.axes.length} axes)`;
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    sound.unlockAndStartMusic();
    // Never hijack typing when a text input (e.g. Save Slot Naming dialogue) has focus!
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
      return;
    }
    const code = e.code;

    const menuAction = resolveMenuShortcutAction(code, {
      ctrlKey: e.ctrlKey,
      metaKey: e.metaKey,
      altKey: e.altKey,
    });
    if (menuAction) {
      e.preventDefault();
      if (!e.repeat) {
        if (menuAction === 'pause') this.onPauseToggle?.();
        else if (menuAction === 'skill_tree') this.onSkillTreeToggle?.();
        else if (menuAction === 'map') this.onMapToggle?.();
        else if (menuAction === 'character') this.onCharacterToggle?.();
      }
      return;
    }

    if (code === 'F8') {
      e.preventDefault();
      if (!e.repeat && this.onBookmarkPressed) {
        this.onBookmarkPressed();
      }
      return;
    }

    if (code === 'MetaLeft' || code === 'MetaRight' || code === 'AltLeft' || code === 'AltRight') {
      this.keys.clear();
      this.heldSpellOrder = [];
      return;
    }

    if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) {
      e.preventDefault();
    }

    const wasDown = this.keys.has(code);
    this.keys.add(code);
    this.usingGamepad = false;

    if (wasDown) return;

    if (code === 'Space' || code === 'Enter') this.skipQueued = true;
    if (code === 'ShiftLeft' || code === 'ShiftRight') this.shieldQueued = true;
    if (code === 'Space') this.explosionQueued = true;
    if (code === 'KeyR') this.recallQueued = true;
    if (code === 'Tab' || code === 'KeyG' || code === 'KeyF') this.stanceQueued = true;
    if (code === 'KeyQ') this.cycleDelta -= 1;
    if (code === 'KeyE') this.cycleDelta += 1;
    if (!e.ctrlKey && !e.metaKey && !e.altKey) {
      const spellIdx = resolveSpellNumberKeyIndex(code);
      if (spellIdx !== null) {
        this.directSpellIndex = spellIdx;
        this.heldSpellOrder = this.heldSpellOrder.filter((i) => i !== spellIdx);
        this.heldSpellOrder.push(spellIdx);
      }
    }
    if (code === 'Equal' || code === 'NumpadAdd') this.zoomWheelDelta -= 100;
    if (code === 'Minus' || code === 'NumpadSubtract') this.zoomWheelDelta += 100;
    if (code === 'Digit0' || code === 'Numpad0') this.zoomResetQueued = true;
    if (code === 'KeyH') this.debugQueued = true;
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
    const spellIdx = resolveSpellNumberKeyIndex(e.code);
    if (spellIdx !== null) {
      const digitNum = spellIdx + 1;
      if (!this.keys.has(`Digit${digitNum}`) && !this.keys.has(`Numpad${digitNum}`)) {
        this.heldSpellOrder = this.heldSpellOrder.filter((i) => i !== spellIdx);
      }
    }
  };

  private onMouseMove = (e: MouseEvent): void => {
    if (this.mmbDown && this.scene.cameraMode === 'third_person') {
      const totalDrag = Math.hypot(e.clientX - this.mmbStartX, e.clientY - this.mmbStartY);
      if (resolveMiddleMouseAction(totalDrag) === 'orbit') {
        this.mmbDragged = true;
      }
      if (this.mmbDragged) {
        this.orbitDeltaYaw += (e.clientX - this.mmbLastX) * THIRD_PERSON_CAM_CONFIG.yawSensitivity;
        this.orbitDeltaPitch += (e.clientY - this.mmbLastY) * THIRD_PERSON_CAM_CONFIG.pitchSensitivity;
      }
      this.mmbLastX = e.clientX;
      this.mmbLastY = e.clientY;
    }
    const moved = Math.hypot(e.clientX - this.mouseClientX, e.clientY - this.mouseClientY);
    this.mouseClientX = e.clientX;
    this.mouseClientY = e.clientY;
    if (moved > 8) {
      this.mouseMovedRecently = true;
      this.usingGamepad = false;
    }
  };

  private onWindowMouseDown = (): void => {
    sound.unlockAndStartMusic();
  };

  private onMouseDown = (e: MouseEvent): void => {
    sound.unlockAndStartMusic();
    this.usingGamepad = false;
    this.mouseMovedRecently = true;
    if (e.button === 0) {
      this.mouseLeftDown = true;
      this.skipQueued = true;
    } else if (e.button === 1) {
      e.preventDefault();
      if (this.scene.cameraMode === 'third_person') {
        this.mmbDown = true;
        this.mmbStartX = e.clientX;
        this.mmbStartY = e.clientY;
        this.mmbLastX = e.clientX;
        this.mmbLastY = e.clientY;
        this.mmbDragged = false;
      } else {
        this.shieldQueued = true;
      }
    } else if (e.button === 2) {
      e.preventDefault();
      this.teleportQueued = true;
    }
  };

  private onMouseUp = (e: MouseEvent): void => {
    if (e.button === 0) this.mouseLeftDown = false;
    if (e.button === 1 && this.mmbDown) {
      this.mmbDown = false;
      if (!this.mmbDragged) {
        const now = performance.now();
        if (now - this.lastMmbClickAt <= THIRD_PERSON_CAM_CONFIG.doubleClickResetMs) {
          this.orbitResetQueued = true;
          this.lastMmbClickAt = 0;
        } else {
          this.lastMmbClickAt = now;
          this.shieldQueued = true;
        }
      }
      this.mmbDragged = false;
    }
  };

  private onWheel = (e: WheelEvent): void => {
    const routed = routeWheelInput(e.deltaY, e.ctrlKey);
    if (routed.kind === 'zoom') {
      e.preventDefault();
      this.zoomWheelDelta += routed.deltaY;
    } else if (routed.kind === 'cycle_spell') {
      e.preventDefault();
      this.cycleDelta += routed.delta;
    }
  };

  private onWindowCtrlWheel = (e: WheelEvent): void => {
    // Prevent Ctrl + Scroll Wheel from triggering browser page zoom and still zoom in-game over HUD
    if (e.ctrlKey) {
      e.preventDefault();
      if (e.target !== this.canvas && Math.abs(e.deltaY) > 1) {
        this.zoomWheelDelta += e.deltaY;
      }
    }
  };

  private screenVecToIsoWorld(sx: number, sy: number): { x: number; z: number } {
    if (this.scene.cameraMode === 'third_person') {
      return projectInputRelativeToYaw(sx, sy, this.scene.getCameraYaw());
    }
    return {
      x: (sx + sy) * SQRT2_INV,
      z: (sy - sx) * SQRT2_INV,
    };
  }

  private readPadButtons(pad: Gamepad): boolean[] {
    return pad.buttons.map((b) => Boolean(b && (b.pressed || b.value > 0.25)));
  }

  public pollMenuGamepad(): MenuGamepadEvent {
    const pad = this.scanGamepads();
    if (!pad) {
      this.prevMenuDirX = 0;
      this.prevMenuDirY = 0;
      return {
        navDelta: 0,
        navX: 0,
        navY: 0,
        bumperDelta: 0,
        rightStickX: 0,
        rightStickY: 0,
        confirm: false,
        cancel: false,
        pauseToggle: false,
        connected: false,
        gamepadName: '',
      };
    }

    const cur = this.readPadButtons(pad);
    const justPressed = (idx: number): boolean => Boolean(cur[idx] && !this.prevButtons[idx]);

    let navDelta = 0;
    if (justPressed(12) || justPressed(14) || justPressed(4)) navDelta = -1;
    if (justPressed(13) || justPressed(15) || justPressed(5)) navDelta = 1;

    const bumperDelta: -1 | 0 | 1 = justPressed(4) ? -1 : justPressed(5) ? 1 : 0;

    const lx = pad.axes[0] ?? 0;
    const ly = pad.axes[1] ?? 0;
    const rxRaw = pad.axes[2] ?? 0;
    const ryRaw = pad.axes[3] ?? 0;
    const rightStickX = Math.abs(rxRaw) > 0.18 ? rxRaw : 0;
    const rightStickY = Math.abs(ryRaw) > 0.18 ? ryRaw : 0;

    const stickDir = lx > 0.55 || ly > 0.55 ? 1 : lx < -0.55 || ly < -0.55 ? -1 : 0;
    if (stickDir !== 0 && this.prevStickNav === 0) {
      navDelta = stickDir;
    }
    this.prevStickNav = stickDir;

    // 2D directional navigation (D-Pad + Left Stick) with crisp hold-to-repeat for large spatial trees!
    const rawDirX: -1 | 0 | 1 =
      cur[14] || lx < -0.52 ? -1 : cur[15] || lx > 0.52 ? 1 : 0;
    const rawDirY: -1 | 0 | 1 =
      cur[12] || ly < -0.52 ? -1 : cur[13] || ly > 0.52 ? 1 : 0;

    // Prefer dominant axis when diagonal stick push is mostly horizontal or vertical
    let heldX = rawDirX;
    let heldY = rawDirY;
    if (heldX !== 0 && heldY !== 0 && !cur[12] && !cur[13] && !cur[14] && !cur[15]) {
      if (Math.abs(lx) >= Math.abs(ly) * 1.2) heldY = 0;
      else if (Math.abs(ly) >= Math.abs(lx) * 1.2) heldX = 0;
    }

    const now = performance.now();
    let navX: -1 | 0 | 1 = 0;
    let navY: -1 | 0 | 1 = 0;
    if (heldX !== 0 || heldY !== 0) {
      const changed = heldX !== this.prevMenuDirX || heldY !== this.prevMenuDirY;
      if (changed) {
        navX = heldX;
        navY = heldY;
        this.menuNavNextRepeatAt = now + 310;
      } else if (now >= this.menuNavNextRepeatAt) {
        navX = heldX;
        navY = heldY;
        this.menuNavNextRepeatAt = now + 155;
      }
    }
    this.prevMenuDirX = heldX;
    this.prevMenuDirY = heldY;

    const confirm = justPressed(0); // A
    const cancel = justPressed(1); // B
    const pauseToggle = justPressed(9); // Start

    if (
      navDelta !== 0 ||
      navX !== 0 ||
      navY !== 0 ||
      bumperDelta !== 0 ||
      rightStickX !== 0 ||
      rightStickY !== 0 ||
      confirm ||
      cancel ||
      pauseToggle
    ) {
      sound.unlockAndStartMusic();
      this.usingGamepad = true;
      this.mouseMovedRecently = false;
    }

    this.prevButtons = cur;
    return {
      navDelta,
      navX,
      navY,
      bumperDelta,
      rightStickX,
      rightStickY,
      confirm,
      cancel,
      pauseToggle,
      connected: true,
      gamepadName: this.gamepadName,
    };
  }

  public poll(playerX: number, playerZ: number): InputSnapshot {
    let kRight = 0;
    let kDown = 0;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) kRight += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) kRight -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) kDown += 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) kDown -= 1;

    let screenMoveX = kRight;
    let screenMoveY = kDown;
    const touchMoveMag = Math.hypot(this.touchMoveX, this.touchMoveY);
    if (touchMoveMag > 0.01) {
      screenMoveX = this.touchMoveX;
      screenMoveY = this.touchMoveY;
      // Keep default reticle leading movement direction on touch when right aim stick isn't held
      if (!this.touchAimActive && !this.touchCanvasTapDown && this.usingTouch) {
        const isoLead = this.screenVecToIsoWorld(
          this.touchMoveX / touchMoveMag,
          this.touchMoveY / touchMoveMag
        );
        this.stickAimOffset.x = isoLead.x * 6.4;
        this.stickAimOffset.z = isoLead.z * 6.4;
      }
    }
    let castPrimary = this.mouseLeftDown || this.touchAimCasting || this.touchCanvasTapDown;
    let teleportPressed = this.teleportQueued;
    let boneShieldPressed = this.shieldQueued;
    let corpseExplosionPressed = this.explosionQueued;
    let recallHordePressed = this.recallQueued;
    let toggleStancePressed = this.stanceQueued;
    let cycleSpellDelta = this.cycleDelta;
    const { directSpellIndex, directSpellCast } = resolveDirectSpellTrigger(
      this.directSpellIndex,
      this.heldSpellOrder
    );
    const toggleDebugPressed = this.debugQueued;
    let skipCutscenePressed = this.skipQueued;
    const zoomWheelDelta = this.zoomWheelDelta;
    const zoomPinchTarget = this.zoomPinchTarget;
    const zoomResetPressed = this.zoomResetQueued;
    const orbitDeltaYaw = this.orbitDeltaYaw;
    const orbitDeltaPitch = this.orbitDeltaPitch;
    const orbitResetPressed = this.orbitResetQueued;

    // Reset one-shots
    this.teleportQueued = false;
    this.shieldQueued = false;
    this.explosionQueued = false;
    this.recallQueued = false;
    this.stanceQueued = false;
    this.debugQueued = false;
    this.skipQueued = false;
    this.cycleDelta = 0;
    this.directSpellIndex = null;
    this.heldSpellOrder = [];
    this.zoomWheelDelta = 0;
    this.zoomPinchTarget = null;
    this.zoomResetQueued = false;
    this.orbitDeltaYaw = 0;
    this.orbitDeltaPitch = 0;
    this.orbitResetQueued = false;

    const pad = this.scanGamepads();
    if (pad) {
      const lx = pad.axes[0] ?? 0;
      const ly = pad.axes[1] ?? 0;
      const lMag = Math.hypot(lx, ly);
      if (lMag > 0.16) {
        const scaled = (lMag - 0.16) / 0.84;
        screenMoveX = (lx / lMag) * Math.min(1, scaled);
        screenMoveY = (ly / lMag) * Math.min(1, scaled);
        this.usingGamepad = true;
      }

      const rx = pad.axes[2] ?? 0;
      const ry = pad.axes[3] ?? 0;
      const rMag = Math.hypot(rx, ry);
      if (rMag > 0.18) {
        const isoAim = this.screenVecToIsoWorld(rx / rMag, ry / rMag);
        const dist = 3.5 + Math.min(1, rMag) * 11.5;
        this.stickAimOffset.x = isoAim.x * dist;
        this.stickAimOffset.z = isoAim.z * dist;
        this.usingGamepad = true;
        this.mouseMovedRecently = false;
      } else if (
        this.usingGamepad &&
        lMag > 0.35 &&
        Math.hypot(this.stickAimOffset.x, this.stickAimOffset.z) < 0.5
      ) {
        const isoMove = this.screenVecToIsoWorld(lx / lMag, ly / lMag);
        this.stickAimOffset.x = isoMove.x * 5.5;
        this.stickAimOffset.z = isoMove.z * 5.5;
      }

      const cur = this.readPadButtons(pad);
      const justPressed = (idx: number): boolean => Boolean(cur[idx] && !this.prevButtons[idx]);

      const rtAxis = pad.mapping !== 'standard' && pad.axes.length >= 6 && pad.axes[5] > 0.3;
      const ltAxis = pad.mapping !== 'standard' && pad.axes.length >= 5 && pad.axes[4] > 0.3;

      if (cur[7] || rtAxis) {
        castPrimary = true;
        this.usingGamepad = true;
        this.mouseMovedRecently = false;
      }
      // LT (6): Bone Shield
      if (justPressed(6) || (ltAxis && !this.prevButtons[6])) {
        boneShieldPressed = true;
        this.usingGamepad = true;
      }
      // RB (5): Teleport!
      if (justPressed(5)) {
        teleportPressed = true;
        this.usingGamepad = true;
      }
      // LB (4): Cycle Spells forward; Y (3): Cycle Spells backward
      if (justPressed(4)) {
        cycleSpellDelta += 1;
        this.usingGamepad = true;
      }
      if (justPressed(3)) {
        cycleSpellDelta -= 1;
        this.usingGamepad = true;
      }
      // A (0) or X (2): Corpse Explosion (+ skip cutscene)
      if (justPressed(0) || justPressed(2)) {
        corpseExplosionPressed = true;
        skipCutscenePressed = true;
        this.usingGamepad = true;
      }
      // B (1): Recall Horde
      if (justPressed(1)) {
        recallHordePressed = true;
        this.usingGamepad = true;
      }
      // D-Pad (12..15): Toggle Horde Stance
      if (justPressed(12) || justPressed(13) || justPressed(14) || justPressed(15)) {
        toggleStancePressed = true;
        this.usingGamepad = true;
      }
      // Start (9): Pause Menu
      if (justPressed(9) && this.onPauseToggle) {
        this.prevButtons = cur;
        this.onPauseToggle();
      } else {
        this.prevButtons = cur;
      }
    }

    const moveLen = Math.hypot(screenMoveX, screenMoveY);
    let moveX = 0;
    let moveZ = 0;
    if (moveLen > 0.01) {
      const clamped = Math.min(1, moveLen);
      const iso = this.screenVecToIsoWorld(
        (screenMoveX / moveLen) * clamped,
        (screenMoveY / moveLen) * clamped
      );
      moveX = iso.x;
      moveZ = iso.z;
    }

    let aimX = playerX + this.stickAimOffset.x;
    let aimZ = playerZ + this.stickAimOffset.z;
    const usePointerGroundAim =
      this.touchCanvasTapDown ||
      (!this.usingGamepad && !this.touchAimActive && (!this.usingTouch || this.mouseMovedRecently));
    if (usePointerGroundAim) {
      const groundHit = this.scene.screenToGround(this.mouseClientX, this.mouseClientY);
      if (Number.isFinite(groundHit.x) && Number.isFinite(groundHit.z)) {
        aimX = groundHit.x;
        aimZ = groundHit.z;
      }
    }

    return {
      moveX,
      moveZ,
      aimX,
      aimZ,
      castPrimary,
      teleportPressed,
      boneShieldPressed,
      corpseExplosionPressed,
      recallHordePressed,
      cycleSpellDelta,
      directSpellIndex,
      directSpellCast,
      toggleStancePressed,
      toggleDebugPressed,
      skipCutscenePressed,
      zoomWheelDelta,
      zoomPinchTarget,
      zoomResetPressed,
      orbitDeltaYaw,
      orbitDeltaPitch,
      orbitResetPressed,
      gamepadConnected: this.gamepadConnected,
      gamepadName: this.gamepadName,
      usingGamepad: this.usingGamepad,
      usingTouch: this.usingTouch,
    };
  }
}
