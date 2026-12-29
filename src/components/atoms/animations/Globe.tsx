"use client";

import { useGlobe } from "@/hooks/ui/use-globe";
import { RotateCcw } from "lucide-react";
import type { CSSProperties } from "react";

export default function Globe() {
  const {
    canvasRef,
    handleRecenter,
    handlePointerDown,
    handlePointerUp,
    handlePointerOut,
    handleMouseMove,
  } = useGlobe();

  return (
    <div className="relative w-full h-full">
      <button
        onClick={handleRecenter}
        className="absolute cursor-pointer top-2 right-2 z-10 p-2 bg-neutral-800 hover:bg-neutral-700 rounded-full transition-colors"
        title="Re-center to your location"
      >
        <RotateCcw size={16} className="text-[var(--pink)]" />
      </button>
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerOut={handlePointerOut}
        onMouseMove={handleMouseMove}
        style={{
          width: "100%",
          height: "100%",
          cursor: "grab",
          opacity: 0,
          transition: "opacity 1s ease",
        }}
      />

      <svg
        className="absolute z-10 pointer-events-none"
        style={{
          positionAnchor: "--cobe-location",
          bottom: "anchor(top)",
          left: "anchor(center)",
          translate: "-50% 0",
          opacity: "var(--cobe-visible-location, 0)",
          transition: "opacity 0.5s",
        } as CSSProperties}
        width="28"
        height="28"
        viewBox="0 0 24 24"
      >
        <path
          d="M12 1.5C7.31 1.5 3.5 5.31 3.5 10c0 6.25 8.5 12.5 8.5 12.5s8.5-6.25 8.5-12.5C20.5 5.31 16.69 1.5 12 1.5z"
          fill="var(--text-hi)"
          stroke="rgba(0,0,0,0.4)"
          strokeWidth="1.4"
        />
        <circle cx="12" cy="9.5" r="3.1" fill="var(--signal)" />
      </svg>
    </div>
  );
}
