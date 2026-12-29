"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import type { RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { LegoClickAudio } from "@/components/background/legoClickAudio";
import {
  BAKE_AMBIENT,
  COLOR_EPSILON,
  MAX_RIPPLES,
  MIN_SNAP_CLICK_INTERVAL,
  RIPPLE_BAND_CELLS,
  RIPPLE_LIFE,
  RIPPLE_LIFT_CELLS,
  RIPPLE_SPEED_CELLS,
  RIPPLE_TILT,
} from "@/components/background/lego-constants";
import { quantize, snapToCell } from "@/components/background/lego-grid";
import { resolveBrickColor, writeBrick } from "@/components/background/lego-render";
import type {
  BrickBuffers,
  BrickScratch,
  GridMetrics,
  MutableNumberRef,
  Point,
  PointerState,
  RippleArrays,
} from "@/components/background/lego-types";
import {
  LEGO_PALETTE_SLOTS,
  LEGO_VOXEL_STEPS,
  type LegoBgConfig,
} from "@/types/lego-bg";

export function useLegoAnimation({
  config,
  metrics,
  pointerRef,
  meshes,
  ripples,
  simTime,
  audio,
}: {
  config: LegoBgConfig;
  metrics: GridMetrics;
  pointerRef: RefObject<PointerState>;
  meshes: {
    bodyRef: RefObject<THREE.InstancedMesh | null>;
    studRef: RefObject<THREE.InstancedMesh | null>;
    buffers: BrickBuffers;
    scratch: BrickScratch;
  };
  ripples: RippleArrays;
  simTime: MutableNumberRef;
  audio: LegoClickAudio;
}) {
  const { cols, rows, cellWorld, count, offsetX } = metrics;
  const { bodyRef, studRef, buffers, scratch } = meshes;
  const { rippleX, rippleY, rippleStart, rippleActive } = ripples;

  const palette = useMemo(
    () => config.paletteHexColors.map((hex) => new THREE.Color(hex)),
    [config.paletteHexColors],
  );
  const baseColor = useMemo(
    () => new THREE.Color(config.baseHexColor),
    [config.baseHexColor],
  );

  // The hover is snapped to a brick centre, so a click is due exactly when the
  // snapped brick changes (and once more when the cursor leaves the field).
  const snapped = useMemo<Point>(() => ({ x: 0, y: 0 }), []);
  const lastSnap = useRef<Point>({ x: 0, y: 0 });
  const snapActive = useRef(false);
  const lastSnapClickAt = useRef(0);
  const liftPan = useMemo(() => ({ pan: 0 }), []);

  useLayoutEffect(() => {
    const bodyMesh = bodyRef.current;
    const studMesh = studRef.current;
    if (!bodyMesh || !studMesh) return;

    const { dummy, euler, offset, color: workColor } = scratch;
    const cell = cellWorld;
    const plate = cell * (1 - config.gapRatio);

    for (let i = 0; i < count; i += 1) {
      const row = (i / cols) | 0;
      const col = i - row * cols;
      const bx = offsetX + (col - (cols - 1) * 0.5) * cell;
      const by = ((rows - 1) * 0.5 - row) * cell;

      writeBrick(
        dummy,
        euler,
        offset,
        bodyMesh,
        studMesh,
        i,
        bx,
        by,
        buffers.curLift[i],
        buffers.curRotX[i],
        buffers.curRotY[i],
        cell,
        plate,
      );

      resolveBrickColor(
        workColor,
        config.colorMode,
        config.maxLiftCells > 0
          ? Math.min(buffers.curLift[i] / (config.maxLiftCells * cell), 1)
          : 0,
        palette,
        baseColor,
        (row * 31 + col * 17) % LEGO_PALETTE_SLOTS,
        (row + col) % 2 === 0 ? 1 : 0,
      );
      workColor.multiplyScalar(
        BAKE_AMBIENT +
          (1 - BAKE_AMBIENT) *
            Math.cos(buffers.curRotX[i]) *
            Math.cos(buffers.curRotY[i]),
      );
      buffers.lastR[i] = workColor.r;
      buffers.lastG[i] = workColor.g;
      buffers.lastB[i] = workColor.b;
      bodyMesh.setColorAt(i, workColor);
      studMesh.setColorAt(i, workColor);
    }

    bodyMesh.instanceMatrix.needsUpdate = true;
    studMesh.instanceMatrix.needsUpdate = true;
    if (bodyMesh.instanceColor) bodyMesh.instanceColor.needsUpdate = true;
    if (studMesh.instanceColor) studMesh.instanceColor.needsUpdate = true;
  }, [
    buffers,
    baseColor,
    config.colorMode,
    config.gapRatio,
    config.maxLiftCells,
    metrics,
    palette,
    scratch,
  ]);

  useFrame((state, delta) => {
    const bodyMesh = bodyRef.current;
    const studMesh = studRef.current;
    if (!bodyMesh || !studMesh) return;

    const dt = Math.min(delta, 0.05);
    simTime.current += dt;
    const now = simTime.current;

    const { dummy, euler, offset, color: workColor } = scratch;
    const { curLift, curRotX, curRotY, lastR, lastG, lastB } = buffers;

    const cell = cellWorld;
    const hoverRadius = config.hoverRadiusCells * cell;
    const maxLift = config.maxLiftCells * cell;
    const plate = cell * (1 - config.gapRatio);
    const rippleSpeed = RIPPLE_SPEED_CELLS * cell;
    const rippleBand = RIPPLE_BAND_CELLS * cell;
    const rippleLift = RIPPLE_LIFT_CELLS * cell;

    const halfWidth = state.viewport.width * 0.5;
    const halfHeight = state.viewport.height * 0.5;

    let hasPointer = false;
    let pointerX = 0;
    let pointerY = 0;
    const pointer = pointerRef.current;
    if (pointer?.active) {
      const rawX = pointer.x * halfWidth;
      const rawY = pointer.y * halfHeight;
      // Outside the brick field (the gutters beside the content column) nothing
      // lifts, so hovering a gutter must not drag the edge column up.
      if (
        Math.abs(rawX - offsetX) <= cols * cell * 0.5 &&
        Math.abs(rawY) <= rows * cell * 0.5
      ) {
        snapToCell(snapped, metrics, rawX, rawY);
        pointerX = snapped.x;
        pointerY = snapped.y;
        hasPointer = true;
      }
    }

    const previousSnap = lastSnap.current;
    const wasSnapped = snapActive.current;
    snapActive.current = hasPointer;
    if (hasPointer) {
      const moved =
        !wasSnapped ||
        previousSnap.x !== pointerX ||
        previousSnap.y !== pointerY;
      if (moved) {
        previousSnap.x = pointerX;
        previousSnap.y = pointerY;
        // First brick is always audible; steps are rate-limited so a fast
        // sweep reads as a zip rather than a buzz.
        if (
          !wasSnapped ||
          now - lastSnapClickAt.current > MIN_SNAP_CLICK_INTERVAL
        ) {
          lastSnapClickAt.current = now;
          liftPan.pan = Math.min(0.9, Math.max(-0.9, pointerX / halfWidth));
          audio.play("lift", liftPan);
        }
      }
    }

    for (let slot = 0; slot < MAX_RIPPLES; slot += 1) {
      if (rippleActive[slot] === 1 && now - rippleStart[slot] > RIPPLE_LIFE) {
        rippleActive[slot] = 0;
      }
    }

    const maxTilt = config.maxTilt;
    const smoothing = 1 - Math.exp(-config.smoothing * dt);
    const voxel = config.voxelStepMode;
    const steps = LEGO_VOXEL_STEPS;
    const mode = config.colorMode;
    const liftToColor = maxLift > 0 ? 1 / maxLift : 0;
    let colorDirty = false;

    for (let i = 0; i < count; i += 1) {
      const row = (i / cols) | 0;
      const col = i - row * cols;
      const bx = offsetX + (col - (cols - 1) * 0.5) * cell;
      const by = ((rows - 1) * 0.5 - row) * cell;

      let targetLift = 0;
      let targetRX = 0;
      let targetRY = 0;

      if (hasPointer) {
        const dx = bx - pointerX;
        const dy = by - pointerY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < hoverRadius) {
          const u = dist / hoverRadius;
          const q = 1 - u * u;
          targetLift = Math.sqrt(q) * q * maxLift;

          const nx = dist > 1e-5 ? dx / dist : 0;
          const ny = dist > 1e-5 ? dy / dist : 0;
          const tilt = Math.sin(u * Math.PI) * maxTilt;
          targetRX = -ny * tilt;
          targetRY = nx * tilt;
        }
      }

      for (let slot = 0; slot < MAX_RIPPLES; slot += 1) {
        if (rippleActive[slot] === 0) continue;

        const age = now - rippleStart[slot];
        if (age <= 0 || age > RIPPLE_LIFE) continue;

        const rdx = bx - rippleX[slot];
        const rdy = by - rippleY[slot];
        const rd = Math.sqrt(rdx * rdx + rdy * rdy);
        const bandDist = Math.abs(rd - age * rippleSpeed);
        if (bandDist >= rippleBand) continue;

        const w = 1 - bandDist / rippleBand;
        const e = 1 - age / RIPPLE_LIFE;
        const falloff = w * e * e;
        const nx = rd > 1e-5 ? rdx / rd : 0;
        const ny = rd > 1e-5 ? rdy / rd : 0;

        targetLift += falloff * rippleLift;
        targetRX += -ny * falloff * RIPPLE_TILT;
        targetRY += nx * falloff * RIPPLE_TILT;
      }

      curLift[i] += (targetLift - curLift[i]) * smoothing;
      curRotX[i] += (targetRX - curRotX[i]) * smoothing;
      curRotY[i] += (targetRY - curRotY[i]) * smoothing;

      const lift = voxel
        ? (Math.round((curLift[i] / cell) * steps) / steps) * cell
        : curLift[i];
      const rotX = voxel ? quantize(curRotX[i], steps) : curRotX[i];
      const rotY = voxel ? quantize(curRotY[i], steps) : curRotY[i];

      writeBrick(
        dummy,
        euler,
        offset,
        bodyMesh,
        studMesh,
        i,
        bx,
        by,
        lift,
        rotX,
        rotY,
        cell,
        plate,
      );

      const t = Math.min(Math.max(curLift[i] * liftToColor, 0), 1);
      resolveBrickColor(
        workColor,
        mode,
        t,
        palette,
        baseColor,
        (row * 31 + col * 17) % LEGO_PALETTE_SLOTS,
        (row + col) % 2 === 0 ? 1 : 0,
      );
      // With no scene lights, fold the brick's own tilt into its tone so tilted
      // faces darken instead of reading as flat.
      workColor.multiplyScalar(
        BAKE_AMBIENT + (1 - BAKE_AMBIENT) * Math.cos(rotX) * Math.cos(rotY),
      );

      if (
        Math.abs(workColor.r - lastR[i]) +
          Math.abs(workColor.g - lastG[i]) +
          Math.abs(workColor.b - lastB[i]) >
        COLOR_EPSILON
      ) {
        lastR[i] = workColor.r;
        lastG[i] = workColor.g;
        lastB[i] = workColor.b;
        bodyMesh.setColorAt(i, workColor);
        studMesh.setColorAt(i, workColor);
        colorDirty = true;
      }
    }

    bodyMesh.instanceMatrix.needsUpdate = true;
    studMesh.instanceMatrix.needsUpdate = true;
    if (colorDirty) {
      if (bodyMesh.instanceColor) bodyMesh.instanceColor.needsUpdate = true;
      if (studMesh.instanceColor) studMesh.instanceColor.needsUpdate = true;
    }
  });
}
