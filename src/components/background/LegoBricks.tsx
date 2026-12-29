"use client";

import { useLegoBricks } from "@/hooks/background/use-lego-bricks";
import type { BricksProps } from "./lego-types";

export default function LegoBricks(props: BricksProps) {
  const {
    bodyRef,
    studRef,
    bodyGeometry,
    studGeometry,
    bodyMaterial,
    studMaterial,
  } = useLegoBricks(props);

  return (
    <>
      <instancedMesh
        ref={bodyRef}
        args={[bodyGeometry, bodyMaterial, props.metrics.count]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={studRef}
        args={[studGeometry, studMaterial, props.metrics.count]}
        frustumCulled={false}
      />
    </>
  );
}
