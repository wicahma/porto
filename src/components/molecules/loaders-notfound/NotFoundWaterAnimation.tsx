"use client";

import { useNotFoundWaterAnimation } from "@/hooks/ui/use-not-found-water-animation";

export default function NotFoundWaterAnimation() {
  const { canvasRef } = useNotFoundWaterAnimation();
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "none" }}
    />
  );
}
