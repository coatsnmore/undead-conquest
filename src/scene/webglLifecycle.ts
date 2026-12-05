import * as THREE from 'three';

export interface WebGLContextLossCallbacks {
  onLost?: () => void;
  onRestored?: () => void;
}

export interface DisposableAuxiliaryRenderer {
  dispose: () => void;
  forceContextLoss?: () => void;
  renderLists?: { dispose: () => void };
}

export interface WebGLContextEventTarget {
  addEventListener: (type: string, listener: (ev: Event) => void) => void;
  removeEventListener: (type: string, listener: (ev: Event) => void) => void;
}

/**
 * Marks a Three.js BufferGeometry, Material, or Texture as shared across scenes/units
 * so recursive disposal helpers never dispose module-level singletons.
 */
export function markSharedThreeResource<T extends { userData: Record<string, unknown> }>(
  resource: T
): T {
  resource.userData.shared = true;
  return resource;
}

function isSharedResource(res: { userData?: Record<string, unknown> } | null | undefined): boolean {
  return Boolean(res?.userData?.shared);
}

function disposeMaterialAndOwnedTextures(mat: THREE.Material): void {
  if (isSharedResource(mat)) return;
  const record = mat as unknown as Record<string, unknown>;
  for (const key of ['map', 'emissiveMap', 'alphaMap', 'roughnessMap', 'metalnessMap', 'normalMap']) {
    const tex = record[key];
    if (tex instanceof THREE.Texture && !isSharedResource(tex)) {
      tex.dispose();
    }
  }
  mat.dispose();
}

/**
 * Safely disposes all non-shared geometries, materials, and owned textures under a Three.js Object3D.
 * Any geometry/material/texture tagged with `userData.shared = true` (or passed in `extraShared`) is preserved.
 */
export function disposeObject3DResources(
  root: THREE.Object3D,
  extraShared?: ReadonlySet<unknown>
): void {
  const seenGeos = new Set<THREE.BufferGeometry>();
  const seenMats = new Set<THREE.Material>();

  root.traverse((obj) => {
    const candidate = obj as THREE.Object3D & {
      geometry?: THREE.BufferGeometry;
      material?: THREE.Material | THREE.Material[];
    };

    if (
      candidate.geometry &&
      !seenGeos.has(candidate.geometry) &&
      !isSharedResource(candidate.geometry) &&
      !extraShared?.has(candidate.geometry)
    ) {
      seenGeos.add(candidate.geometry);
      candidate.geometry.dispose();
    }

    const mats = Array.isArray(candidate.material)
      ? candidate.material
      : candidate.material
        ? [candidate.material]
        : [];
    for (const mat of mats) {
      if (!mat || seenMats.has(mat) || isSharedResource(mat) || extraShared?.has(mat)) continue;
      seenMats.add(mat);
      disposeMaterialAndOwnedTextures(mat);
    }
  });
}

/**
 * Fully tears down an auxiliary overlay WebGLRenderer (Pause Menu / Character Screen):
 * 1. Disposes all non-shared geometries, materials, and textures in the overlay scene
 * 2. Disposes Three.js render lists & renderer caches
 * 3. Explicitly calls `renderer.forceContextLoss()` so Chromium immediately releases the WebGL
 *    context slot instead of evicting the oldest context (`ArenaScene`'s main `#game-canvas`!).
 */
export function disposeAuxiliaryRenderer(
  renderer: DisposableAuxiliaryRenderer,
  scene: THREE.Scene,
  extraShared?: ReadonlySet<unknown>
): void {
  disposeObject3DResources(scene, extraShared);
  scene.clear();
  try {
    renderer.renderLists?.dispose();
  } catch {
    // Ignore if already disposed
  }
  try {
    renderer.dispose();
  } catch {
    // Ignore if already disposed
  }
  try {
    renderer.forceContextLoss?.();
  } catch {
    // Some headless/software drivers omit WEBGL_lose_context
  }
}

/**
 * Flags all materials & textures in a scene for GPU re-upload after a `webglcontextrestored` event.
 */
export function markSceneResourcesForContextRestore(
  scene: THREE.Scene,
  extraTextures?: Iterable<THREE.Texture>
): void {
  if (extraTextures) {
    for (const tex of extraTextures) {
      tex.needsUpdate = true;
    }
  }
  scene.traverse((obj) => {
    const candidate = obj as THREE.Object3D & {
      material?: THREE.Material | THREE.Material[];
    };
    const mats = Array.isArray(candidate.material)
      ? candidate.material
      : candidate.material
        ? [candidate.material]
        : [];
    for (const mat of mats) {
      if (!mat) continue;
      const record = mat as unknown as Record<string, unknown>;
      for (const key of ['map', 'emissiveMap', 'alphaMap', 'roughnessMap', 'metalnessMap', 'normalMap']) {
        const tex = record[key];
        if (tex instanceof THREE.Texture) {
          tex.needsUpdate = true;
        }
      }
      mat.needsUpdate = true;
    }
  });
}

/**
 * Attaches spec-compliant `webglcontextlost` (calling `event.preventDefault()` so the browser is
 * allowed to restore the context!) and `webglcontextrestored` handlers to a WebGL canvas.
 */
export function attachWebGLContextRecovery(
  canvas: WebGLContextEventTarget,
  callbacks: WebGLContextLossCallbacks
): () => void {
  const onLost = (ev: Event): void => {
    ev.preventDefault();
    callbacks.onLost?.();
  };
  const onRestored = (): void => {
    callbacks.onRestored?.();
  };
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);
  return () => {
    canvas.removeEventListener('webglcontextlost', onLost);
    canvas.removeEventListener('webglcontextrestored', onRestored);
  };
}
