import React, { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { makeCanvasTex, drawPanel, glowTexture } from "./textures";
import { prox, VIOLET } from "./config";

// A floating code / terminal window.
//  station : scroll-stop index that triggers the typing animation
//            (null = static, drawn once)
export default function CodePanel({
  position = [0, 0, 0], rotation = [0, 0, 0], size = [14, 9], title, lines,
  mode = "editor", fontPx = 26, station = null, speed = 42, cursor = false,
  glow = 0.3, delay = 0.4,
}) {
  const W = 1024, H = Math.round((W * size[1]) / size[0]);
  const { ctx, tex } = useMemo(() => makeCanvasTex(W, H), [W, H]);
  const total = useMemo(() => lines.reduce((a, l) => a + l.length + 1, 0), [lines]);
  const S = useRef({ typed: station == null ? Infinity : 0, last: -1, started: false, wait: delay, bt: 0, blink: true });
  const glowRef = useRef();

  const draw = (chars, cur) => {
    drawPanel(ctx, W, H, { title, lines, chars, cursor: cur, mode, fontPx });
    tex.needsUpdate = true;
  };
  useLayoutEffect(() => { draw(station == null ? Infinity : 0, cursor && station != null); }, [lines, title]); // eslint-disable-line

  useFrame((_, dt) => {
    const s = S.current;
    const p = station == null ? 1 : prox(station);
    if (glowRef.current) glowRef.current.material.opacity = glow * (station == null ? 1 : 0.45 + 0.55 * Math.min(1, p * 1.5));
    if (station == null) return;
    if (!s.started) { if (p > 0.45) s.started = true; else return; }
    if (p < 0.05) return;
    if (s.wait > 0) { s.wait -= dt; return; }
    if (s.typed < total) {
      s.typed = Math.min(total, s.typed + speed * dt);
      const n = Math.floor(s.typed);
      if (n !== s.last) { s.last = n; draw(n, cursor); }
    } else if (cursor) {
      s.bt += dt;
      if (s.bt > 0.55) { s.bt = 0; s.blink = !s.blink; draw(Infinity, s.blink); }
    }
  });

  return (
    <group position={position} rotation={rotation}>
      <mesh ref={glowRef} position={[0, 0, -0.1]} scale={[size[0] * 1.55, size[1] * 1.6, 1]}>
        <planeGeometry />
        <meshBasicMaterial map={glowTexture()} color={VIOLET} transparent opacity={glow} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      <mesh scale={[size[0], size[1], 1]}>
        <planeGeometry />
        <meshBasicMaterial map={tex} transparent toneMapped={false} />
      </mesh>
    </group>
  );
}
