"use client";

import { Canvas } from "@react-three/fiber";
import type { RefObject } from "react";
import {
  CAMERA_PROPS,
  DPR_RANGE,
  GL_PROPS,
} from "./lego-constants";
import LegoScene from "./LegoScene";
import LegoHud from "./LegoHud";
import { useLegoCanvas } from "@/hooks/background/use-lego-canvas";

export default function LegoDisplacementCanvas({
  showControls,
  contentRef,
}: {
  showControls: boolean;
  /** The shell's content column: the brick field spans its inner width. */
  contentRef?: RefObject<HTMLDivElement | null>;
}) {
  const {
    config,
    metrics,
    pageVisible,
    content,
    containerRef,
    audio,
    setMetrics,
    updateConfig,
  } = useLegoCanvas({ contentRef });

  return (
    <>
      <div
        ref={containerRef}
        className="pointer-events-none absolute inset-0 -z-10 w-full h-full overflow-hidden"
        aria-hidden="true"
      >
        <Canvas
          fallback={null}
          orthographic
          // `flat` pins toneMapping to NoToneMapping: the bricks are unlit and
          // every colour comes from the config palette, so the renderer must
          // not bend them (ACES crushes the dark end to ~1/3 its sRGB value).
          flat
          dpr={DPR_RANGE}
          gl={GL_PROPS}
          camera={CAMERA_PROPS}
          frameloop={pageVisible ? "always" : "never"}
        >
          <LegoScene
            config={config}
            containerRef={containerRef}
            content={content}
            audio={audio}
            onMetrics={setMetrics}
          />
        </Canvas>
      </div>
      {showControls ? (
        <LegoHud
          config={config}
          onChange={updateConfig}
          metrics={metrics}
          audio={audio}
        />
      ) : null}
    </>
  );
}
