"use client";

import createGlobe from "cobe";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent, PointerEvent } from "react";
import { GLOBE_LOCATION, GLOBE_OPTIONS } from "@/constants/globe";
import { locationToAngles } from "@/utils/helper/geo";

export function useGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<{ x: number; y: number } | null>(null);
  const pointerInteractionMovement = useRef({ x: 0, y: 0 });
  const [autoRotate, setAutoRotate] = useState(true);

  const focusRef = useRef(
    locationToAngles(GLOBE_LOCATION.lat, GLOBE_LOCATION.lng),
  );
  const isFocusing = useRef(false);
  const currentPhiRef = useRef(0);
  const currentThetaRef = useRef(0);
  const phiRef = useRef(0);
  const currentScaleRef = useRef(1);
  const targetScaleRef = useRef(1);

  useEffect(() => {
    let width = 0;

    const initialPhi = 0;
    const initialTheta = Math.PI / 2;
    currentPhiRef.current = initialPhi;
    currentThetaRef.current = initialTheta;
    phiRef.current = initialPhi;
    const doublePi = Math.PI * 2;

    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth;
      }
    };
    window.addEventListener("resize", onResize);
    onResize();

    if (!canvasRef.current) return;

    const canvas = canvasRef.current;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (canvas) {
        const newScale = Math.max(
          0.8,
          Math.min(3, currentScaleRef.current - e.deltaY * 0.002),
        );
        currentScaleRef.current = newScale;
        targetScaleRef.current = newScale;
        canvas.style.transform = `scale(${newScale})`;
      }
    };
    canvas.addEventListener("wheel", handleWheel, { passive: false });

    const globe = createGlobe(canvas, {
      ...GLOBE_OPTIONS,
      width: width * 2,
      height: width * 2,
      markers: [
        {
          id: "location",
          location: [GLOBE_LOCATION.lat, GLOBE_LOCATION.lng],
          size: 0.05,
        },
      ],
    });

    let lastSize = width * 2;
    let animationId = 0;
    const render = () => {
      if (!pointerInteracting.current) {
        if (isFocusing.current) {
          const [focusPhi, focusTheta] = focusRef.current;
          const distPositive =
            (focusPhi - currentPhiRef.current + doublePi) % doublePi;
          const distNegative =
            (currentPhiRef.current - focusPhi + doublePi) % doublePi;

          if (distPositive < distNegative) {
            currentPhiRef.current += distPositive * 0.03;
          } else {
            currentPhiRef.current -= distNegative * 0.03;
          }
          currentThetaRef.current =
            currentThetaRef.current * 0.97 + focusTheta * 0.03;

          if (Math.abs(focusPhi - currentPhiRef.current) < 0.01) {
            isFocusing.current = false;
            phiRef.current = currentPhiRef.current;
          }

          currentScaleRef.current =
            currentScaleRef.current * 0.97 + targetScaleRef.current * 0.03;
        }
        if (autoRotate) {
          phiRef.current += 0.005;
          currentPhiRef.current = phiRef.current;
        }
      }

      const size = width * 2;
      globe.update({
        phi: currentPhiRef.current + pointerInteractionMovement.current.x,
        theta: currentThetaRef.current + pointerInteractionMovement.current.y,
        ...(size !== lastSize ? { width: size, height: size } : {}),
        markers: [
          {
            id: "location",
            location: [GLOBE_LOCATION.lat, GLOBE_LOCATION.lng],
            size: 0.05,
            color: [1, 1, 1],
          },
        ],
      });
      lastSize = size;

      if (canvas) {
        canvas.style.transform = `scale(${currentScaleRef.current})`;
      }
      animationId = requestAnimationFrame(render);
    };
    render();

    setTimeout(() => {
      if (canvas) {
        canvas.style.opacity = "1";
      }
    });

    return () => {
      cancelAnimationFrame(animationId);
      globe.destroy();
      canvas.removeEventListener("wheel", handleWheel);
      window.removeEventListener("resize", onResize);
    };
  }, [autoRotate]);

  const handleRecenter = () => {
    pointerInteractionMovement.current = { x: 0, y: 0 };
    setAutoRotate(false);
    focusRef.current = locationToAngles(
      GLOBE_LOCATION.lat,
      GLOBE_LOCATION.lng,
    );
    isFocusing.current = true;
    targetScaleRef.current = 2.5;
  };

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    pointerInteracting.current = {
      x: e.clientX - pointerInteractionMovement.current.x,
      y: e.clientY - pointerInteractionMovement.current.y,
    };
    setAutoRotate(true);
    if (canvasRef.current) {
      canvasRef.current.style.cursor = "grabbing";
    }
  };

  const handlePointerUp = () => {
    pointerInteracting.current = null;

    currentPhiRef.current += pointerInteractionMovement.current.x;
    currentThetaRef.current += pointerInteractionMovement.current.y;
    phiRef.current = currentPhiRef.current;
    pointerInteractionMovement.current = { x: 0, y: 0 };
    if (canvasRef.current) {
      canvasRef.current.style.cursor = "grab";
    }
  };

  const handlePointerOut = () => {
    pointerInteracting.current = null;
    currentPhiRef.current += pointerInteractionMovement.current.x;
    currentThetaRef.current += pointerInteractionMovement.current.y;
    phiRef.current = currentPhiRef.current;
    pointerInteractionMovement.current = { x: 0, y: 0 };
    if (canvasRef.current) {
      canvasRef.current.style.cursor = "grab";
    }
  };

  const handleMouseMove = (e: MouseEvent<HTMLCanvasElement>) => {
    if (pointerInteracting.current !== null) {
      const deltaX = e.clientX - pointerInteracting.current.x;
      const deltaY = e.clientY - pointerInteracting.current.y;
      pointerInteractionMovement.current = {
        x: deltaX / 100,
        y: deltaY / 100,
      };
    }
  };

  return {
    canvasRef,
    handleRecenter,
    handlePointerDown,
    handlePointerUp,
    handlePointerOut,
    handleMouseMove,
  };
}
