"use client";

import { useWireframeSphere } from "@/hooks/background/use-wireframe-sphere";
import type { WireframeSphereProps } from "./lego-types";

export default function WireframeSphere(props: WireframeSphereProps) {
  const { meshRef } = useWireframeSphere(props);

  return (
    <mesh ref={meshRef} visible={false}>
      <sphereGeometry args={[1, 32, 16]} />
      <meshBasicMaterial
        wireframe
        transparent
        opacity={0.18}
        depthWrite={false}
      />
    </mesh>
  );
}
