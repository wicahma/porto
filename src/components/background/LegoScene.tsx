"use client";

import { useLegoScene } from "@/hooks/background/use-lego-scene";
import type { SceneProps } from "./lego-types";
import LegoBricks from "./LegoBricks";
import WireframeSphere from "./WireframeSphere";

export default function LegoScene({
  config,
  containerRef,
  content,
  audio,
  onMetrics,
}: SceneProps) {
  const { metrics, pointerRef, hasGrid } = useLegoScene({
    config,
    content,
    onMetrics,
  });

  return (
    <>
      <color attach="background" args={[config.backgroundHexColor]} />
      {hasGrid ? (
        <>
          <LegoBricks
            key={`${metrics.cols}x${metrics.rows}`}
            config={config}
            metrics={metrics}
            pointerRef={pointerRef}
            containerRef={containerRef}
            audio={audio}
          />
          <WireframeSphere
            config={config}
            metrics={metrics}
            pointerRef={pointerRef}
          />
        </>
      ) : null}
    </>
  );
}
