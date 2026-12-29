import type {
  NumericConfigKey,
  NumericSlider,
} from "@/components/background/lego-types";

export const HEX_PATTERN = /^#[0-9a-fA-F]{6}$/;

export const NUMERIC_SLIDERS: ReadonlyArray<NumericSlider> = [
  { key: "brickSizePx", label: "brick px", min: 24, max: 80, step: 2, digits: 0 },
  { key: "gapRatio", label: "gap ratio", min: 0.02, max: 0.3, step: 0.01, digits: 2 },
  { key: "hoverRadiusCells", label: "hover radius (cells)", min: 2, max: 16, step: 0.5, digits: 1 },
  { key: "maxLiftCells", label: "lift (cells)", min: 0.5, max: 8, step: 0.5, digits: 1 },
  { key: "maxTilt", label: "max tilt", min: 0, max: 1.2, step: 0.01, digits: 2 },
  { key: "smoothing", label: "smoothing", min: 4, max: 25, step: 1, digits: 0 },
];

export type { NumericConfigKey };
