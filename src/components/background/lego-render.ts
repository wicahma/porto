import * as THREE from "three";
import { LEGO_BRICK, type LegoColorMode } from "@/types/lego-bg";
import { BAKE_AMBIENT, BAKE_LIGHT, MAX_RIPPLES } from "./lego-constants";
import type {
  BrickBuffers,
  BrickScratch,
  RippleArrays,
} from "./lego-types";

/** Unlit material: colour comes from vertex tones x per-brick instance colour. */
export function createBrickMaterial(): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true });
}

export function bakeNormalTones(geometry: THREE.BufferGeometry): void {
  const normals = geometry.getAttribute("normal");
  const colors = new Float32Array(normals.count * 3);

  for (let i = 0; i < normals.count; i += 1) {
    const lambert = Math.max(
      0,
      normals.getX(i) * BAKE_LIGHT.x +
        normals.getY(i) * BAKE_LIGHT.y +
        normals.getZ(i) * BAKE_LIGHT.z,
    );
    const tone = BAKE_AMBIENT + (1 - BAKE_AMBIENT) * lambert;
    colors[i * 3] = tone;
    colors[i * 3 + 1] = tone;
    colors[i * 3 + 2] = tone;
  }

  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
}

/**
 * Resolves the shared brick colour for one brick. Writes into `out` so the
 * per-frame loop allocates nothing.
 */
export function resolveBrickColor(
  out: THREE.Color,
  mode: LegoColorMode,
  t: number,
  palette: THREE.Color[],
  base: THREE.Color,
  mosaicSlot: number,
  checker: number,
): void {
  const last = palette.length - 1;

  switch (mode) {
    case "elevation": {
      const pos = t * last;
      const low = Math.floor(pos);
      out.copy(palette[low]);
      out.lerp(palette[Math.min(low + 1, last)], pos - low);
      return;
    }
    case "mosaic":
      out.copy(palette[mosaicSlot]);
      return;
    case "checkerboard":
      out.copy(checker === 1 ? base : palette[0]);
      return;
    default:
      out.copy(base).lerp(palette[0], t);
  }
}

/** Writes one brick's body and stud transforms into both instanced meshes. */
export function writeBrick(
  dummy: THREE.Object3D,
  euler: THREE.Euler,
  offset: THREE.Vector3,
  bodyMesh: THREE.InstancedMesh,
  studMesh: THREE.InstancedMesh,
  index: number,
  bx: number,
  by: number,
  lift: number,
  rotX: number,
  rotY: number,
  cell: number,
  plate: number,
): void {
  const bodyHeight = cell * LEGO_BRICK.bodyHeight;
  const studRadius = cell * LEGO_BRICK.studRadius;
  const studHeight = cell * LEGO_BRICK.studHeight;
  const centerZ = lift + bodyHeight / 2;

  dummy.position.set(bx, by, centerZ);
  dummy.rotation.set(rotX, rotY, 0);
  dummy.scale.set(plate, plate, bodyHeight);
  dummy.updateMatrix();
  bodyMesh.setMatrixAt(index, dummy.matrix);

  euler.set(rotX, rotY, 0);
  offset.set(0, 0, bodyHeight / 2 + studHeight / 2).applyEuler(euler);
  dummy.position.set(bx + offset.x, by + offset.y, centerZ + offset.z);
  dummy.scale.set(studRadius, studRadius, studHeight);
  dummy.updateMatrix();
  studMesh.setMatrixAt(index, dummy.matrix);
}

export function createBodyGeometry(): THREE.BoxGeometry {
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  bakeNormalTones(geometry);
  return geometry;
}

export function createStudGeometry(): THREE.CylinderGeometry {
  const geometry = new THREE.CylinderGeometry(
    1,
    1,
    1,
    LEGO_BRICK.studSegments,
    1,
  );
  geometry.rotateX(Math.PI / 2);
  bakeNormalTones(geometry);
  return geometry;
}

export function createBrickBuffers(count: number): BrickBuffers {
  return {
    curLift: new Float32Array(count),
    curRotX: new Float32Array(count),
    curRotY: new Float32Array(count),
    lastR: new Float32Array(count),
    lastG: new Float32Array(count),
    lastB: new Float32Array(count),
  };
}

export function createBrickScratch(): BrickScratch {
  return {
    dummy: new THREE.Object3D(),
    euler: new THREE.Euler(),
    offset: new THREE.Vector3(),
    color: new THREE.Color(),
  };
}

export function createRippleArrays(): RippleArrays {
  return {
    rippleX: new Float32Array(MAX_RIPPLES),
    rippleY: new Float32Array(MAX_RIPPLES),
    rippleStart: new Float32Array(MAX_RIPPLES),
    rippleActive: new Uint8Array(MAX_RIPPLES),
  };
}

