"use client";

import { useEffect, useMemo } from "react";
import type { RefObject } from "react";
import { useThree } from "@react-three/fiber";
import type { LegoClickAudio } from "@/components/background/legoClickAudio";
import { CONTROL_SELECTOR, MAX_RIPPLES } from "@/components/background/lego-constants";
import { pointerToNdc } from "@/components/background/lego-grid";
import { createRippleArrays } from "@/components/background/lego-render";
import type {
  MutableNumberRef,
  Ndc,
} from "@/components/background/lego-types";

export function useLegoRipples({
  containerRef,
  audio,
  simTime,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
  audio: LegoClickAudio;
  simTime: MutableNumberRef;
}) {
  const viewWidth = useThree((state) => state.viewport.width);
  const viewHeight = useThree((state) => state.viewport.height);
  const ripples = useMemo(() => createRippleArrays(), []);
  const ndcScratch = useMemo<Ndc>(() => ({ x: 0, y: 0 }), []);
  const { rippleX, rippleY, rippleStart, rippleActive } = ripples;

  useEffect(() => {
    const startRipple = (event: MouseEvent) => {
      if (event.button !== 0) return;

      const target = event.target;
      if (target instanceof Element && target.closest(CONTROL_SELECTOR)) return;

      const element = containerRef.current;
      if (!element) return;
      if (
        !pointerToNdc(
          ndcScratch,
          element.getBoundingClientRect(),
          event.clientX,
          event.clientY,
        )
      ) {
        return;
      }

      // Oldest slot wins; spent ripples keep their old start, so they come first.
      let slot = 0;
      for (let s = 1; s < MAX_RIPPLES; s += 1) {
        if (rippleStart[s] < rippleStart[slot]) slot = s;
      }

      rippleX[slot] = ndcScratch.x * viewWidth * 0.5;
      rippleY[slot] = ndcScratch.y * viewHeight * 0.5;
      rippleStart[slot] = simTime.current;
      rippleActive[slot] = 1;
      audio.play("tap", {
        pan: Math.min(0.9, Math.max(-0.9, ndcScratch.x)),
      });
    };

    window.addEventListener("click", startRipple);
    return () => window.removeEventListener("click", startRipple);
  }, [
    audio,
    containerRef,
    ndcScratch,
    rippleActive,
    rippleStart,
    rippleX,
    rippleY,
    viewHeight,
    viewWidth,
  ]);

  return { ...ripples, ndcScratch, viewWidth, viewHeight };
}
