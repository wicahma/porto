"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { snapToCell } from "@/components/background/lego-grid";
import type {
  Point,
  WireframeSphereProps,
} from "@/components/background/lego-types";

export function useWireframeSphere({
  config,
  metrics,
  pointerRef,
}: WireframeSphereProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const snapped = useMemo<Point>(() => ({ x: 0, y: 0 }), []);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const pointer = pointerRef.current;
    mesh.visible = config.showWireframeSphere && pointer?.active === true;
    if (!pointer) return;

    const radius = config.hoverRadiusCells * metrics.cellWorld;
    snapToCell(
      snapped,
      metrics,
      pointer.x * state.viewport.width * 0.5,
      pointer.y * state.viewport.height * 0.5,
    );
    mesh.scale.setScalar(radius);
    mesh.position.set(
      snapped.x,
      snapped.y,
      config.maxLiftCells * metrics.cellWorld * 0.35 - radius,
    );
  });

  return { meshRef };
}
