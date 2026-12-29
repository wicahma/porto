"use client";

import { useGlobCursor } from "@/hooks/ui/use-glob-cursor";
import { cn } from "@/utils/helper/cn";
import { domMax, LazyMotion, m } from "motion/react";
import React from "react";

export const GlobCursor: React.FC = () => {
  const {
    enabled,
    hoverable,
    unhoverable,
    cursor,
    cursorX,
    cursorY,
    width,
    height,
    borderRadius,
    backdropFilter,
    clipPath,
    smoothX,
    smoothY,
  } = useGlobCursor();

  if (!enabled) return null;

  return (
    <LazyMotion features={domMax} strict>
      <style jsx global>{`
        * {
          cursor: none !important;
        }
      `}</style>

      <m.div
        className="fixed inset-0 z-9999 pointer-events-none"
        style={{
          backdropFilter,
          clipPath,
        }}
      />

      <m.div
        className={cn(
          "fixed z-9999 pointer-events-none -translate-x-1/2 -translate-y-1/2",
          hoverable
            ? "border-2 border-neutral-500/50"
            : "bg-white/20 backdrop-blur-xs",
          cursor === "pointer" && !unhoverable
            ? "border border-neutral-50 bg-white/10 backdrop-blur-none"
            : null,
        )}
        style={{
          x: smoothX,
          y: smoothY,
          width,
          height,
          borderRadius,
        }}
      />

      <m.div
        className="fixed z-10000 pointer-events-none -translate-x-1/2 -translate-y-1/2 bg-white rounded-full"
        style={{
          x: cursorX,
          y: cursorY,
          width: 8,
          height: 8,
        }}
      />
    </LazyMotion>
  );
};
