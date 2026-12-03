import React, { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";
import { ST, VIOLET } from "./config";
import { makeCanvasTex } from "./textures";
import { drawBrowser } from "./HeroBrowser";
import Label from "./Label";
import usePop from "./usePop";

const N = 7;
const TOP = 5.6, BOT = -5.6; // y of the request path ends (frontend -> database)

// Vertical data flow: Frontend (top) -> API (middle) -> Database (bottom)
function Packets({ response }) {
  const ref = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    for (let i = 0; i < N; i++) {
      const u = (t * 0.2 + i / N) % 1;
      const yy = response ? BOT + (TOP - BOT) * u : TOP - (TOP - BOT) * u;
      dummy.position.set(response ? 1.9 : -1.9, yy, 2);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N]} frustumCulled={false}>
      <boxGeometry args={[0.32, 0.55, 0.32]} />
      <meshBasicMaterial color={response ? "#a78bfa" : "#ffffff"} toneMapped={false} />
    </instancedMesh>
  );
}

function Leds() {
  const ref = useRef();
  const cols = useMemo(() => Array.from({ length: 12 }, () => new THREE.Color()), []);
  const next = useRef(0);
  useLayoutEffect(() => {
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Matrix4().setPosition(-2.3 + (i % 4) * 0.55, [2.2, 0, -2.2][Math.floor(i / 4)], 1.58);
      ref.current.setMatrixAt(i, m); ref.current.setColorAt(i, cols[i].set("#8b5cf6"));
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, [cols]);
  useFrame(({ clock }) => {
    if (clock.elapsedTime < next.current) return;
    next.current = clock.elapsedTime + 0.18;
    for (let i = 0; i < 12; i++) if (Math.random() < 0.3) ref.current.setColorAt(i, cols[i].set(Math.random() < 0.5 ? "#f5f3ff" : Math.random() < 0.5 ? "#8b5cf6" : "#2a2150"));
    ref.current.instanceColor.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, 12]} frustumCulled={false}>
      <boxGeometry args={[0.3, 0.14, 0.05]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

export default function ServicesStation() {
  const pop = usePop(4);
  const [x, y, z] = ST.services;
  const front = useMemo(() => {
    const t = makeCanvasTex(1024, 640);
    drawBrowser(t.ctx, 1024, 640, 1);
    t.tex.needsUpdate = true;
    return t.tex;
  }, []);
  const spin = useRef();
  useFrame(({ clock }) => { if (spin.current) spin.current.rotation.y = Math.sin(clock.elapsedTime * 0.4) * 0.35; });
  return (
    <group ref={pop} position={[x, y, z]}>
      <group ref={spin}>
        {/* frontend */}
        <mesh position={[0, 9.2, 0]} scale={[9.6, 6, 1]}><planeGeometry /><meshBasicMaterial map={front} transparent toneMapped={false} /></mesh>
        <Label text="Frontend" sub="React · Next.js" position={[8.8, 9.2, 0]} height={1.5} />
        {/* api: stacked server racks */}
        {[2.2, 0, -2.2].map((py) => (
          <mesh key={py} position={[0, py, 0]}>
            <boxGeometry args={[6, 1.7, 3]} />
            <meshBasicMaterial color="#0c0a1a" toneMapped={false} />
            <Edges color={VIOLET} />
          </mesh>
        ))}
        <Leds />
        <Label text="API" sub="Node · Express · Hono" position={[8.8, 0, 0]} height={1.5} />
        {/* database: stacked discs */}
        {[2.4, 0, -2.4].map((py) => (
          <group key={py} position={[0, -9.4 + py, 0]}>
            <mesh><cylinderGeometry args={[3.2, 3.2, 1.6, 20]} /><meshBasicMaterial color="#0c0a1a" toneMapped={false} /></mesh>
            <mesh position={[0, 0.8, 0]} rotation-x={Math.PI / 2}><torusGeometry args={[3.2, 0.07, 6, 40]} /><meshBasicMaterial color="#a78bfa" toneMapped={false} /></mesh>
          </group>
        ))}
        <Label text="Database" sub="MySQL · MongoDB · PostgreSQL" position={[9.6, -9.4, 0]} height={1.5} />
        {/* wires + packets */}
        <mesh position={[-1.9, 0, 2]}><boxGeometry args={[0.04, 14, 0.04]} /><meshBasicMaterial color="#4c1d95" toneMapped={false} /></mesh>
        <mesh position={[1.9, 0, 2]}><boxGeometry args={[0.04, 14, 0.04]} /><meshBasicMaterial color="#4c1d95" toneMapped={false} /></mesh>
        <Packets />
        <Packets response />
      </group>
    </group>
  );
}
