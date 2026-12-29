"use client";

import { useEffect, useMemo, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { ORTHO_ZOOM } from "@/components/background/lego-constants";
import { computeGrid } from "@/components/background/lego-grid";
import type {
  ContentBox,
  GridMetrics,
  PointerState,
} from "@/components/background/lego-types";
import type { LegoBgConfig } from "@/types/lego-bg";

export function useLegoScene({
  config,
  content,
  onMetrics,
}: {
  config: LegoBgConfig;
  content: ContentBox;
  onMetrics: (metrics: GridMetrics | null) => void;
}) {
  // Subscribe to primitives only: a page scroll re-measures the container, and
  // an object selector would re-render the scene on every measurement.
  const width = useThree((state) => state.size.width);
  const height = useThree((state) => state.size.height);
  const metrics = useMemo(
    () =>
      computeGrid(
        {
          widthPx: width,
          heightPx: height,
          contentWidthPx: content.widthPx,
          centerOffsetPx: content.centerOffsetPx,
        },
        config.brickSizePx,
        ORTHO_ZOOM,
      ),
    [
      height,
      width,
      config.brickSizePx,
      content.widthPx,
      content.centerOffsetPx,
    ],
  );
  const pointerRef = useRef<PointerState>({ x: 0, y: 0, active: false });

  useEffect(() => {
    onMetrics(metrics.count > 0 ? metrics : null);
  }, [metrics, onMetrics]);

  const hasGrid = metrics.count > 0;

  return { metrics, pointerRef, hasGrid };
}
