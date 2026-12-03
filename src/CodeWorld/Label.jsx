import React, { useMemo } from "react";
import { Billboard } from "@react-three/drei";
import { labelTex } from "./textures";

// Camera-facing pill label.  <Label text="React" sub="UI library" position={[0,1,0]} />
export default function Label({ text, sub, position = [0, 0, 0], height = 1.1, px = 44, ...style }) {
  const { tex, aspect } = useMemo(() => labelTex(text, { px, sub, ...style }), [text, sub, px]); // eslint-disable-line
  return (
    <Billboard position={position}>
      <mesh scale={[height * aspect, height, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} />
      </mesh>
    </Billboard>
  );
}
