"use client";

import { useEffect, useMemo, useRef } from "react";
import type * as THREE from "three";
import {
  createBodyGeometry,
  createBrickBuffers,
  createBrickMaterial,
  createBrickScratch,
  createStudGeometry,
} from "@/components/background/lego-render";

export function useLegoBrickMeshes(count: number) {
  const bodyRef = useRef<THREE.InstancedMesh>(null);
  const studRef = useRef<THREE.InstancedMesh>(null);

  const bodyGeometry = useMemo(() => createBodyGeometry(), []);
  const studGeometry = useMemo(() => createStudGeometry(), []);
  const bodyMaterial = useMemo(() => createBrickMaterial(), []);
  const studMaterial = useMemo(() => createBrickMaterial(), []);

  // Only per-brick simulation state lives here: base positions follow from the
  // grid index every frame, so a cell-size change never resets the sim.
  const buffers = useMemo(() => createBrickBuffers(count), [count]);
  const scratch = useMemo(() => createBrickScratch(), []);

  useEffect(
    () => () => {
      bodyGeometry.dispose();
      studGeometry.dispose();
      bodyMaterial.dispose();
      studMaterial.dispose();
    },
    [bodyGeometry, studGeometry, bodyMaterial, studMaterial],
  );

  return {
    bodyRef,
    studRef,
    bodyGeometry,
    studGeometry,
    bodyMaterial,
    studMaterial,
    buffers,
    scratch,
  };
}
