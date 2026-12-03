import usePop from "./usePop";
import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ST, VIOLET, prox } from "./config";
import CodePanel from "./CodePanel";

const LINES = [
  "$ node send-message.js",
  "> connecting to inbox...",
  "> status: available",
  "> stack: React · Next.js · Node",
  "> reply: as soon as possible",
  "$ awaiting your message_",
];

export default function ContactStation() {
  const pop = usePop(6);
  const [x, y, z] = ST.contact;
  const r1 = useRef(), r2 = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, p = prox(6);
    if (r1.current) { r1.current.rotation.z = t * 0.15; r1.current.material.opacity = 0.35 + p * 0.5; }
    if (r2.current) { r2.current.rotation.z = -t * 0.22; r2.current.material.opacity = 0.25 + p * 0.45; }
  });
  return (
    <group ref={pop} position={[x, y, z]}>
      <CodePanel station={6} size={[13, 8]} title="contact — node" lines={LINES} mode="terminal" fontPx={27} cursor speed={36} glow={0.5} />
      <mesh ref={r1} position={[0, 0, -2]} rotation-x={0}>
        <torusGeometry args={[9.5, 0.06, 6, 90]} />
        <meshBasicMaterial color={VIOLET} transparent opacity={0.5} toneMapped={false} />
      </mesh>
      <mesh ref={r2} position={[0, 0, -3]}>
        <torusGeometry args={[7.6, 0.05, 6, 90, 4.7]} />
        <meshBasicMaterial color="#e9d5ff" transparent opacity={0.4} toneMapped={false} />
      </mesh>
    </group>
  );
}
