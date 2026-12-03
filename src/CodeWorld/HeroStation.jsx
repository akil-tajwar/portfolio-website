import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { ST } from "./config";
import HeroBrowser from "./HeroBrowser";
import CodePanel from "./CodePanel";
import usePop from "./usePop";

const JSX_SNIPPET = [
  "export default function Hero() {",
  "  const dev = useDeveloper();",
  "  return (",
  "    <Section id=\"home\">",
  "      <h1>{dev.name}</h1>",
  "    </Section>",
  "  );",
  "}",
];
const TERM = ["$ npm run dev", "> vite ready in 312 ms", "> local: http://localhost:5173", "$ git push origin main"];
const API = [
  "app.get('/api/health', (c) => {",
  "  return c.json({ status: 'ok' });",
  "});",
  "// 200 OK  ·  12ms",
];
const PKG = ['{', '  "name": "akil-portfolio",', '  "scripts": { "dev": "vite" },', '  "type": "module"', '}'];
const SQL = ["SELECT name, role", "FROM employees", "WHERE active = 1", "ORDER BY joined_at DESC;"];

export default function HeroStation() {
  const [x, y, z] = ST.hero;
  const pop = usePop(0);
  const orbit = useRef();
  useFrame(({ clock }) => {
    if (orbit.current) orbit.current.rotation.y = Math.sin(clock.elapsedTime * 0.28) * 0.32;
  });
  return (
    <group ref={pop} position={[x, y, z]}>
      <HeroBrowser position={[5, 0, 0]} size={[16, 10]} />
      {/* panels swing slowly around the browser */}
      <group position={[5, 0, 0]} ref={orbit}>
        <group position={[-5, 0, 0]}>
          <Float speed={1.2} floatIntensity={1.4} rotationIntensity={0.2}>
            <CodePanel position={[-3, 6.6, 3]} rotation={[0, 0.25, 0]} size={[9, 5.2]} title="Hero.jsx" lines={JSX_SNIPPET} fontPx={24} glow={0.25} />
          </Float>
          <Float speed={1.4} floatIntensity={1.2} rotationIntensity={0.2}>
            <CodePanel position={[16.5, 5.5, 3]} rotation={[0, -0.3, 0]} size={[8, 4]} title="terminal" lines={TERM} mode="terminal" fontPx={25} glow={0.25} />
          </Float>
          <Float speed={1.0} floatIntensity={1.4} rotationIntensity={0.2}>
            <CodePanel position={[14.5, -6.2, 4]} rotation={[0, -0.25, 0]} size={[8.5, 4.4]} title="server.ts" lines={API} fontPx={24} glow={0.25} />
          </Float>
          <Float speed={1.3} floatIntensity={1.6} rotationIntensity={0.2}>
            <CodePanel position={[-2.5, -6.8, 5]} rotation={[0, 0.3, 0]} size={[7.5, 4]} title="package.json" lines={PKG} fontPx={24} glow={0.2} />
          </Float>
          <Float speed={0.9} floatIntensity={1.6} rotationIntensity={0.2}>
            <CodePanel position={[21, -0.8, -3]} rotation={[0, -0.5, 0]} size={[7.5, 4]} title="query.sql" lines={SQL} fontPx={24} glow={0.2} />
          </Float>
        </group>
      </group>
    </group>
  );
}
