import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";
import { ST, VIOLET, prox } from "./config";
import Label from "./Label";
import usePop from "./usePop";

const STEPS = ["commit", "build", "test", "deploy", "live"];
const GAP = 5;
const X0 = -2 * GAP;

// A shipping pipeline: commit -> build -> test -> deploy -> live
function Packets() {
  const ref = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    for (let i = 0; i < 10; i++) {
      const u = (t * 0.16 + i / 10) % 1;
      dummy.position.set(X0 + u * GAP * 4, 0, 1.8);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, 10]} frustumCulled={false}>
      <boxGeometry args={[0.55, 0.32, 0.32]} />
      <meshBasicMaterial color="#ffffff" toneMapped={false} />
    </instancedMesh>
  );
}

export default function PortfolioStation() {
  const pop = usePop(5);
  const [x, y, z] = ST.portfolio;
  const cores = useRef([]);
  const live = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    cores.current.forEach((m, i) => { if (m) { m.rotation.y = t * (0.5 + i * 0.12); m.rotation.x = t * 0.3; } });
    if (live.current) live.current.scale.setScalar(1 + Math.sin(t * 3) * 0.08 + prox(5) * 0.12);
  });
  return (
    <group ref={pop} position={[x, y, z]}>
      <mesh position={[0, 0, 0]}><boxGeometry args={[GAP * 4, 0.05, 0.05]} /><meshBasicMaterial color="#4c1d95" toneMapped={false} /></mesh>
      {STEPS.map((s, i) => (
        <group key={s} position={[X0 + i * GAP, 0, 0]} ref={i === 4 ? live : undefined}>
          <mesh>
            <boxGeometry args={[2.8, 2.8, 2.8]} />
            <meshBasicMaterial color="#0c0a1a" toneMapped={false} />
            <Edges color={i === 4 ? "#e9d5ff" : VIOLET} />
          </mesh>
          <mesh ref={(el) => (cores.current[i] = el)}>
            <octahedronGeometry args={[0.8]} />
            <meshBasicMaterial color={i === 4 ? "#e9d5ff" : "#a78bfa"} wireframe toneMapped={false} />
          </mesh>
          <Label text={s} position={[0, 3, 0]} height={1.1} px={42} border={i === 4 ? "#e9d5ff" : VIOLET} />
        </group>
      ))}
      <Packets />
    </group>
  );
}
