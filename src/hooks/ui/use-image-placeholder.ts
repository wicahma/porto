"use client";

import type { CSSProperties } from "react";
import { imageFallbackVars } from "@/utils/helper/image-fallback";

export function useImagePlaceholder(
  label?: string,
  style?: CSSProperties,
): CSSProperties {
  return { ...imageFallbackVars(label ?? "image"), ...style };
}
