import React, { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { mulberry32 } from "./rand";
import { glyphTex } from "./textures";
import { store } from "./config";

const GLYPHS = ["{ }", "</>", "=>", "()", "[]", "&&", "0x", "fn", "::", "//"];

// Dust + a grid floor + floating code glyphs that run through the whole journey.
export default function Backdrop() {
  const pts = useMemo(() => {
    const r = mulberry32(3), n = 2600;
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    const a = new THREE.Color("#a78bfa"), b = new THREE.Color("#f5f3ff"), c = new THREE.Color("#6d28d9");
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (r() - 0.5) * 140;
      pos[i * 3 + 1] = (r() - 0.5) * 60;
      pos[i * 3 + 2] = 40 - r() * 440;
      const k = r(), cc = k < 0.15 ? b : k < 0.6 ? a : c;
      col.set([cc.r, cc.g, cc.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return g;
  }, []);

  const glyphs = useMemo(() => {
    const r = mulberry32(9);
    return Array.from({ length: 70 }, (_, i) => ({
      x: (r() - 0.5) * 90, y: (r() - 0.5) * 36, z: 20 - r() * 400,
      s: 0.8 + r() * 1.2, ph: r() * 6, tex: glyphTex(GLYPHS[i % GLYPHS.length]),
    }));
  }, []);
  const refs = useRef([]);
  const { camera } = useThree();
  const dust = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (dust.current) { dust.current.size = 0.22 + store.flight * 0.4; dust.current.opacity = 0.8 + store.flight * 0.2; }
    glyphs.forEach((g, i) => {
      const m = refs.current[i];
      if (!m) return;
      m.position.y = g.y + Math.sin(t * 0.5 + g.ph) * 0.8;
      m.quaternion.copy(camera.quaternion);
    });
  });

  return (
    <>
      <points geometry={pts}>
        <pointsMaterial ref={dust} size={0.22} sizeAttenuation vertexColors transparent opacity={0.85} depthWrite={false} />
      </points>
      <gridHelper args={[1000, 200, "#4c1d95", "#2a1458"]} position={[0, -16, -170]} />
      {glyphs.map((g, i) => (
        <mesh key={i} ref={(el) => (refs.current[i] = el)} position={[g.x, g.y, g.z]} scale={g.s * 1.6}>
          <planeGeometry />
          <meshBasicMaterial map={g.tex} transparent opacity={0.32} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
    </>
  );
}
