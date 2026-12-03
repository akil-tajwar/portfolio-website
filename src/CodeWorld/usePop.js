import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { prox } from "./config";

// Stations ease in (scale 0.82 -> 1) as the camera approaches them.
export default function usePop(i) {
  const ref = useRef();
  useFrame(() => {
    if (!ref.current) return;
    const p = Math.min(1, prox(i) * 1.8);
    ref.current.scale.setScalar(0.82 + 0.18 * p * p * (3 - 2 * p));
  });
  return ref;
}
