import usePop from "./usePop";
import React from "react";
import { Float } from "@react-three/drei";
import { ST } from "./config";
import CodePanel from "./CodePanel";
import Label from "./Label";

const LINES = [
  "$ whoami",
  "akil-tajwar-chowdhury",
  "$ cat role.txt",
  "Full-Stack Developer",
  "ERP systems & e-commerce platforms",
  "$ cat stack.txt",
  "React · Next.js · TypeScript",
  "Node · Express · Hono",
  "MySQL · MongoDB",
  "$ cat mindset.txt",
  "Competitive-programming mindset",
  "> ready to build_",
];

export default function AboutStation() {
  const pop = usePop(1);
  const [x, y, z] = ST.about;
  return (
    <group ref={pop} position={[x, y, z]}>
      <CodePanel station={1} size={[14, 9.2]} title="~/akil — zsh" lines={LINES} mode="terminal" fontPx={27} cursor speed={38} glow={0.4} />
      <Float speed={1.3} floatIntensity={1.5}><Label text="Full-Stack" position={[-8.2, 5.2, 1.5]} height={0.95} /></Float>
      <Float speed={1.1} floatIntensity={1.5}><Label text="ERP / HRIS" position={[8.8, 5.6, 1.2]} height={0.95} /></Float>
      <Float speed={1.5} floatIntensity={1.5}><Label text="E-commerce" position={[8.6, -5.4, 1.5]} height={0.95} /></Float>
    </group>
  );
}
