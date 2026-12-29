import * as THREE from "three";
import type { ContentBox } from "./lego-types";

/**
 * Pixels per world unit. The camera is orthographic with `zoom = ORTHO_ZOOM`,
 * which makes one world unit exactly this many CSS pixels at every viewport
 * size: a cell of `brickSizePx / ORTHO_ZOOM` world units always draws
 * `brickSizePx` pixels wide, whatever the container height is.
 */
export const ORTHO_ZOOM = 40;

export const MAX_RIPPLES = 6;
export const RIPPLE_LIFE = 1.6;
export const RIPPLE_SPEED_CELLS = 20;
export const RIPPLE_BAND_CELLS = 2.7;
export const RIPPLE_LIFT_CELLS = 2.7;
export const RIPPLE_TILT = 0.35;
export const COLOR_EPSILON = 0.004;

/** Fastest click rate for snapped steps; keeps a sweep from buzzing. */
export const MIN_SNAP_CLICK_INTERVAL = 0.045;

/** Clicks on chrome (links, buttons, form fields, the HUD) must not ripple. */
export const CONTROL_SELECTOR =
  "[data-lego-controls], a, button, input, select, textarea, label";

/**
 * Direction and strength of the *baked* key light. It is baked into vertex
 * colours once per geometry, so the scene needs no light sources at all while
 * the bricks still read as solid (stud tops bright, sides turned away dark).
 */
export const BAKE_LIGHT = new THREE.Vector3(0.35, 0.25, 0.9).normalize();
export const BAKE_AMBIENT = 0.35;

/** Stable identities: a new object per render would rebuild the R3F camera. */
export const CAMERA_PROPS = {
  position: [0, 0, 20] as [number, number, number],
  zoom: ORTHO_ZOOM,
  near: 0.1,
  far: 100,
};

export const GL_PROPS = {
  antialias: true,
  alpha: false,
  powerPreference: "high-performance",
} as const;

export const DPR_RANGE: [number, number] = [1, 1.25];

/** Real gestures: only these may create the audio context. */
export const AUDIO_GESTURE_EVENTS = [
  "pointerdown",
  "pointerup",
  "click",
  "keydown",
  "wheel",
  "touchstart",
] as const;

export const NO_CONTENT: ContentBox = { widthPx: 0, centerOffsetPx: 0 };
