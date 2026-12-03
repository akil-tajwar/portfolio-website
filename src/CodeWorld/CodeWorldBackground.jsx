import React, { Component, Suspense, lazy, useState } from "react";
import { detectMode } from "./support";

// three.js + GSAP + Lenis are only downloaded when 3D is actually used.
const CodeWorldCanvas = lazy(() => import("./CodeWorldCanvas"));

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(e) { console.warn("[CodeWorld] falling back to static image:", e); this.props.onFail?.(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function CodeWorldBackground() {
  const [mode, setMode] = useState(detectMode);
  const [ready, setReady] = useState(false);
  const fallback = () => setMode("static");
  return (
    <>
      {(mode === "static" || !ready) && <div className="world-fallback" aria-hidden="true" />}
      {mode === "webgl" && (
        <Boundary onFail={fallback}>
          <Suspense fallback={null}>
            <CodeWorldCanvas onFail={fallback} onReady={() => setReady(true)} />
          </Suspense>
        </Boundary>
      )}
      <div className="world-overlay" aria-hidden="true" />
    </>
  );
}
