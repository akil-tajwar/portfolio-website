import usePop from "./usePop";
import React, { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ST, VIOLET, prox } from "./config";
import Label from "./Label";

// [name, group]  group: f=frontend b=backend d=data
// Order matters: frontend first → top, backend → equator, data → bottom.
const NODE_DEFS = [
  // Frontend
  ["HTML5", "f"], ["CSS3", "f"], ["JavaScript", "f"], ["ES6", "f"],
  ["Tailwind CSS", "f"], ["Bootstrap", "f"], ["TypeScript", "f"], ["React", "f"],
  ["Next.js", "f"], ["TanStack Query", "f"], ["Jotai", "f"], ["Zod", "f"],
  // Backend
  ["Node.js", "b"], ["Express", "b"], ["Hono", "b"], ["REST APIs", "b"],
  // Data
  ["Drizzle ORM", "d"], ["MongoDB", "d"], ["MySQL", "d"], ["PostgreSQL", "d"], ["Firebase", "d"],
];

const SPHERE_R = 12;

// Perfect sphere distribution via Fibonacci (golden-angle) sphere.
function buildNodes() {
  const GOLDEN = Math.PI * (3 - Math.sqrt(5));
  const n = NODE_DEFS.length;

  return NODE_DEFS.map(([name, group], i) => {
    const y = 1 - (i / (n - 1)) * 2;
    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = GOLDEN * i;

    const x = Math.cos(theta) * radiusAtY * SPHERE_R;
    const z = Math.sin(theta) * radiusAtY * SPHERE_R;
    const yy = y * SPHERE_R;

    return [name, x, yy, z, group];
  });
}

const NODES = buildNodes();

// Connect each node to its K nearest neighbors (deduplicated).
// K=3 → ~40-50 unique edges, full-looking sphere without being a hairball.
const K_NEIGHBORS = 3;
const EDGES = (() => {
  const set = new Set();
  const out = [];
  NODES.forEach((a, i) => {
    const nearest = NODES
      .map((b, j) => ({ j, d: Math.hypot(a[1] - b[1], a[2] - b[2], a[3] - b[3]) }))
      .filter((o) => o.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, K_NEIGHBORS);

    nearest.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (set.has(key)) return;
      set.add(key);
      out.push(i < j ? [a[0], NODES[j][0]] : [NODES[j][0], a[0]]);
    });
  });
  return out;
})();

const TINT = { f: "#a78bfa", b: "#c084fc", d: "#8b5cf6" };
const idx = Object.fromEntries(NODES.map((n, i) => [n[0], i]));

const ico = new THREE.IcosahedronGeometry(1, 0);

export default function SkillsStation() {
  const pop = usePop(2);
  const [x, y, z] = ST.skills;
  const root = useRef(), pulses = useRef();

  const edges = useMemo(() => EDGES.map(([a, b]) => [NODES[idx[a]], NODES[idx[b]]]), []);

  const lineGeo = useMemo(() => {
    const arr = [];
    edges.forEach(([a, b]) => arr.push(a[1], a[2], a[3], b[1], b[2], b[3]));
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
    return g;
  }, [edges]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const speeds = useMemo(() => edges.map((_, i) => 0.18 + ((i * 37) % 10) / 60), [edges]);

  useLayoutEffect(() => { pulses.current.instanceMatrix.setUsage(THREE.DynamicDrawUsage); }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;

    // Slow earth-like continuous spin
    if (root.current) {
      root.current.rotation.y = t * 0.08;
    }

    // Edge pulses travel along connections
    edges.forEach(([a, b], i) => {
      const u = (t * speeds[i] + i * 0.37) % 1;
      dummy.position.set(
        a[1] + (b[1] - a[1]) * u,
        a[2] + (b[2] - a[2]) * u,
        a[3] + (b[3] - a[3]) * u
      );
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      pulses.current.setMatrixAt(i, dummy.matrix);
    });
    pulses.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={pop} position={[x, y, z]}>
      <group ref={root}>
        {/* Subtle wireframe globe shell */}
        <mesh>
          <sphereGeometry args={[SPHERE_R * 1.02, 24, 16]} />
          <meshBasicMaterial
            color={VIOLET}
            wireframe
            transparent
            opacity={0.08}
            toneMapped={false}
          />
        </mesh>

        {/* Edge connections — nearest-neighbor mesh */}
        <lineSegments geometry={lineGeo}>
          <lineBasicMaterial color={VIOLET} transparent opacity={0.35} toneMapped={false} />
        </lineSegments>

        {/* Travelling pulses */}
        <instancedMesh ref={pulses} args={[undefined, undefined, edges.length]} frustumCulled={false}>
          <sphereGeometry args={[0.16, 8, 8]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </instancedMesh>

        {/* Skill nodes */}
        {NODES.map(([name, nx, ny, nz, g]) => {
          const big = ["React", "Node.js", "REST APIs", "TypeScript", "Next.js", "MongoDB", "MySQL"].includes(name);
          const r = big ? 1.1 : 0.8;
          return (
            <group key={name} position={[nx, ny, nz]}>
              <mesh geometry={ico} scale={r}>
                <meshBasicMaterial color="#120a26" toneMapped={false} />
              </mesh>
              <mesh geometry={ico} scale={r * 1.04}>
                <meshBasicMaterial color={TINT[g]} wireframe toneMapped={false} />
              </mesh>
              <Label text={name} position={[0, r + 1.0, 0]} height={1.05} px={40} border={TINT[g]} />
            </group>
          );
        })}
      </group>
    </group>
  );
}