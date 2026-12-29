"use client";

import { useEffect, useMemo } from "react";
import type { RefObject } from "react";
import { pointerToNdc } from "@/components/background/lego-grid";
import type { PointerState } from "@/components/background/lego-types";

export function useLegoPointer({
  containerRef,
  pointerRef,
}: {
  containerRef: RefObject<HTMLDivElement | null>;
  pointerRef: RefObject<PointerState>;
}) {
  const lastClient = useMemo(() => ({ x: 0, y: 0 }), []);

  useEffect(() => {
    const syncFromLastClient = () => {
      const element = containerRef.current;
      const pointer = pointerRef.current;
      if (!element || !pointer) return;
      pointer.active = pointerToNdc(
        pointer,
        element.getBoundingClientRect(),
        lastClient.x,
        lastClient.y,
      );
    };
    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        const pointer = pointerRef.current;
        if (pointer) pointer.active = false;
        return;
      }
      lastClient.x = event.clientX;
      lastClient.y = event.clientY;
      syncFromLastClient();
    };
    const releasePointer = () => {
      const pointer = pointerRef.current;
      if (pointer) pointer.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    // capture:true also catches scroll events from nested scroll containers
    window.addEventListener("scroll", syncFromLastClient, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", syncFromLastClient);
    // pointerleave does not bubble, so it must be bound to the element that
    // receives it when the cursor leaves the viewport.
    document.documentElement.addEventListener("pointerleave", releasePointer);
    window.addEventListener("blur", releasePointer);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", syncFromLastClient, {
        capture: true,
      });
      window.removeEventListener("resize", syncFromLastClient);
      document.documentElement.removeEventListener(
        "pointerleave",
        releasePointer,
      );
      window.removeEventListener("blur", releasePointer);
    };
  }, [containerRef, lastClient, pointerRef]);

  return { lastClient };
}
