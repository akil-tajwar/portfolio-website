import React, { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { makeCanvasTex, roundRect, glowTexture, MONO } from "./textures";
import { store, VIOLET } from "./config";

const clamp = (x) => Math.min(1, Math.max(0, x));

// A landing page that builds itself: wireframe -> filled UI.  p = 0..1
export function drawBrowser(ctx, W, H, p) {
  ctx.clearRect(0, 0, W, H);
  const items = [];
  const add = (path, fill, extra) => items.push({ path, fill, extra });
  add(() => roundRect(ctx, 3, 3, W - 6, H - 6, 24), "#08080e");
  add(() => ctx.rect(4, 4, W - 8, 52), "#100f1b", (a) => { [0, 1, 2].forEach((i) => { ctx.beginPath(); ctx.arc(34 + i * 26, 30, 7, 0, 7); ctx.fillStyle = i === 2 ? "#8b5cf6" : "#3a3550"; ctx.globalAlpha = a; ctx.fill(); }); });
  add(() => roundRect(ctx, 150, 16, 470, 28, 14), "#1a1730", (a) => { ctx.globalAlpha = a; ctx.font = `20px ${MONO}`; ctx.fillStyle = "#a78bfa"; ctx.fillText("akil.dev", 176, 37); });
  add(() => roundRect(ctx, 60, 88, 120, 28, 8), "#8b5cf6");
  add(() => { [560, 650, 740].forEach((x) => roundRect(ctx, x, 94, 66, 12, 6)); }, "#cfc7f5");
  add(() => roundRect(ctx, 850, 84, 110, 36, 18), "#8b5cf6");
  add(() => roundRect(ctx, 60, 180, 520, 46, 10), "#f5f3ff");
  add(() => roundRect(ctx, 60, 242, 400, 46, 10), "#a78bfa");
  add(() => { roundRect(ctx, 60, 318, 460, 12, 6); roundRect(ctx, 60, 342, 370, 12, 6); }, "#6f6a8c");
  add(() => { roundRect(ctx, 60, 388, 176, 50, 25); }, "#8b5cf6");
  add(() => { roundRect(ctx, 252, 388, 150, 50, 25); }, "rgba(245,243,255,.12)");
  for (let i = 0; i < 3; i++) {
    const x = 60 + i * 300;
    add(() => roundRect(ctx, x, 470, 270, 130, 16), "#12101f", (a) => {
      ctx.globalAlpha = a;
      ctx.beginPath(); ctx.arc(x + 38, 510, 16, 0, 7); ctx.fillStyle = "#8b5cf6"; ctx.fill();
      roundRect(ctx, x + 24, 546, 180, 10, 5); ctx.fillStyle = "#f5f3ff"; ctx.fill();
      roundRect(ctx, x + 24, 568, 130, 10, 5); ctx.fillStyle = "#6f6a8c"; ctx.fill();
    });
  }
  add(() => roundRect(ctx, 650, 170, 310, 250, 22), "#1b1438", (a) => {
    ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(800, 290, 10, 800, 290, 130);
    g.addColorStop(0, "rgba(167,139,250,.95)"); g.addColorStop(1, "rgba(139,92,246,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(800, 295, 130, 0, 7); ctx.fill();
    ctx.strokeStyle = "rgba(245,243,255,.8)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(800, 295, 70, 0, 7); ctx.stroke();
  });

  const N = items.length;
  items.forEach((it, i) => {
    const l = clamp((p - i * 0.062) / 0.13);
    if (l <= 0) return;
    ctx.save();
    ctx.beginPath(); it.path();
    ctx.lineWidth = 2; ctx.strokeStyle = `rgba(167,139,250,${i === 0 ? 0.9 : 0.55 + (1 - l) * 0.4})`;
    if (l < 1) ctx.setLineDash([8, 6]);
    ctx.stroke(); ctx.setLineDash([]);
    const a = clamp((l - 0.5) / 0.5);
    if (a > 0) { ctx.globalAlpha = a; ctx.fillStyle = it.fill; ctx.beginPath(); it.path(); ctx.fill(); }
    ctx.restore();
    if (it.extra && a > 0) { ctx.save(); it.extra(a); ctx.restore(); }
  });
  if (p < 1) {
    const y = 56 + (H - 60) * p;
    const g = ctx.createLinearGradient(0, y - 40, 0, y);
    g.addColorStop(0, "rgba(139,92,246,0)"); g.addColorStop(1, "rgba(167,139,250,.55)");
    ctx.fillStyle = g; ctx.fillRect(6, y - 40, W - 12, 40);
    ctx.fillStyle = "#e9d5ff"; ctx.fillRect(6, y, W - 12, 3);
  }
  roundRect(ctx, 3, 3, W - 6, H - 6, 24); ctx.lineWidth = 3; ctx.strokeStyle = "rgba(139,92,246,.9)"; ctx.stroke();
  return N;
}

export default function HeroBrowser({ position = [0, 0, 0], size = [16, 10] }) {
  const W = 1024, H = Math.round((W * size[1]) / size[0]);
  const { ctx, tex } = useMemo(() => makeCanvasTex(W, H), [W, H]);
  const S = useRef({ p: 0, t: 0, last: -1, done: false });
  const group = useRef();
  useLayoutEffect(() => { drawBrowser(ctx, W, H, 0); tex.needsUpdate = true; }, [ctx, tex, W, H]);

  useFrame(({ clock }, dt) => {
    const s = S.current, t = clock.elapsedTime;
    if (!s.done) {
      s.t += dt;
      if (s.t > 0.7) {
        s.p = Math.min(1, s.p + dt / 5.2);
        const k = Math.round(s.p * 100);
        if (k !== s.last) { s.last = k; drawBrowser(ctx, W, H, s.p); tex.needsUpdate = true; if (s.p >= 1) s.done = true; }
      }
    }
    if (group.current) {
      group.current.position.y = Math.sin(t * 0.7) * 0.35;
      group.current.rotation.y = -0.2 + store.mouse.x * 0.1;
      group.current.rotation.x = store.mouse.y * 0.05;
    }
  });

  return (
    <group position={position}>
      <group ref={group}>
        <mesh position={[0, 0, -0.1]} scale={[size[0] * 1.5, size[1] * 1.6, 1]}>
          <planeGeometry />
          <meshBasicMaterial map={glowTexture()} color={VIOLET} transparent opacity={0.32} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </mesh>
        <mesh scale={[size[0], size[1], 1]}>
          <planeGeometry />
          <meshBasicMaterial map={tex} transparent toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}
