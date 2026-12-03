import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import CodeWorldScene from "./CodeWorldScene";
import { setupScrollCamera } from "./scrollCamera";
import { WAYPOINTS, BG } from "./config";

export default function CodeWorldCanvas({ onFail, onReady }) {
  const [dpr, setDpr] = useState(Math.min(window.devicePixelRatio || 1, 1.5));
  useEffect(() => setupScrollCamera(), []);
  const w0 = WAYPOINTS[0];
  return (
    <Canvas
      flat
      dpr={dpr}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: false, stencil: false }}
      camera={{ fov: w0.fov, near: 0.5, far: 700, position: w0.pos }}
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}
      onCreated={({ gl }) => {
        gl.setClearColor(BG);
        gl.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); onFail?.(); });
        onReady?.();
      }}
    >
      <PerformanceMonitor flipflops={3} onDecline={() => setDpr((d) => Math.max(0.75, d - 0.25))} onFallback={() => setDpr(0.75)} />
      <CodeWorldScene />
    </Canvas>
  );
}
