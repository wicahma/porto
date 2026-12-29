import type { RefObject } from "react";
import type * as THREE from "three";
import type { LegoBgConfig } from "@/types/lego-bg";
import type { LegoClickAudio } from "./legoClickAudio";

export interface Ndc {
  x: number;
  y: number;
}

export interface PointerState extends Ndc {
  active: boolean;
}

export interface GridMetrics {
  cols: number;
  rows: number;
  /** World units per cell. */
  cellWorld: number;
  /** `cols * rows`. */
  count: number;
  /** Horizontal shift of the grid inside the canvas, world units. */
  offsetX: number;
}

/** Measured content column: everything the grid needs from the shell. */
export interface ContentBox {
  /** Inner width of the column (its padding removed), CSS pixels. */
  widthPx: number;
  /** Its centre relative to the canvas centre, CSS pixels. */
  centerOffsetPx: number;
}

/** Sizes the grid is derived from: the canvas and the content column. */
export interface GridLayout {
  /** Canvas size in CSS pixels. */
  widthPx: number;
  heightPx: number;
  /** Content column width; 0 falls back to the canvas width. */
  contentWidthPx: number;
  /** Content column centre relative to the canvas centre, CSS pixels. */
  centerOffsetPx: number;
}

export interface Point {
  x: number;
  y: number;
}

export type NumericConfigKey =
  | "brickSizePx"
  | "gapRatio"
  | "hoverRadiusCells"
  | "maxLiftCells"
  | "maxTilt"
  | "smoothing";

export interface NumericSlider {
  key: NumericConfigKey;
  label: string;
  min: number;
  max: number;
  step: number;
  digits: number;
}

export interface WireframeSphereProps {
  config: LegoBgConfig;
  metrics: GridMetrics;
  pointerRef: RefObject<PointerState>;
}

export interface BricksProps {
  config: LegoBgConfig;
  metrics: GridMetrics;
  pointerRef: RefObject<PointerState>;
  containerRef: RefObject<HTMLDivElement | null>;
  audio: LegoClickAudio;
}

export interface SceneProps {
  config: LegoBgConfig;
  containerRef: RefObject<HTMLDivElement | null>;
  content: ContentBox;
  audio: LegoClickAudio;
  onMetrics: (metrics: GridMetrics | null) => void;
}

export interface HudProps {
  config: LegoBgConfig;
  onChange: (patch: Partial<LegoBgConfig>) => void;
  metrics: GridMetrics | null;
  audio: LegoClickAudio;
}

export interface HexFieldProps {
  label: string;
  value: string;
  onChange: (hex: string) => void;
}

export interface BrickBuffers {
  curLift: Float32Array;
  curRotX: Float32Array;
  curRotY: Float32Array;
  lastR: Float32Array;
  lastG: Float32Array;
  lastB: Float32Array;
}

export interface BrickScratch {
  dummy: THREE.Object3D;
  euler: THREE.Euler;
  offset: THREE.Vector3;
  color: THREE.Color;
}

export interface RippleArrays {
  rippleX: Float32Array;
  rippleY: Float32Array;
  rippleStart: Float32Array;
  rippleActive: Uint8Array;
}

export interface MutableNumberRef {
  current: number;
}
