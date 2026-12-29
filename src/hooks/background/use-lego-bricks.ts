"use client";

import { useRef } from "react";
import type { BricksProps } from "@/components/background/lego-types";
import { useLegoAnimation } from "./use-lego-animation";
import { useLegoBrickMeshes } from "./use-lego-brick-meshes";
import { useLegoPointer } from "./use-lego-pointer";
import { useLegoRipples } from "./use-lego-ripples";

export function useLegoBricks({
  config,
  metrics,
  pointerRef,
  containerRef,
  audio,
}: BricksProps) {
  const simTime = useRef(0);
  const meshes = useLegoBrickMeshes(metrics.count);

  useLegoPointer({ containerRef, pointerRef });
  const ripples = useLegoRipples({ containerRef, audio, simTime });
  useLegoAnimation({
    config,
    metrics,
    pointerRef,
    meshes,
    ripples,
    simTime,
    audio,
  });

  return {
    bodyRef: meshes.bodyRef,
    studRef: meshes.studRef,
    bodyGeometry: meshes.bodyGeometry,
    studGeometry: meshes.studGeometry,
    bodyMaterial: meshes.bodyMaterial,
    studMaterial: meshes.studMaterial,
  };
}
