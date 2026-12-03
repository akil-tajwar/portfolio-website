import React, { useEffect, useRef } from "react";

// Soft purple light that follows the cursor (desktop only).
export default function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let x = window.innerWidth / 2, y = window.innerHeight / 2, cx = x, cy = y, raf;
    const move = (e) => { x = e.clientX; y = e.clientY; };
    const tick = () => {
      cx += (x - cx) * 0.12; cy += (y - cy) * 0.12;
      if (ref.current) ref.current.style.transform = `translate(${cx - 260}px, ${cy - 260}px)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} aria-hidden="true" className="fixed top-0 left-0 w-[520px] h-[520px] rounded-full pointer-events-none z-[3] mix-blend-screen hidden lg:block"
    style={{ background: "radial-gradient(circle, rgba(139,92,246,.16) 0%, rgba(139,92,246,0) 65%)" }} />;
}
