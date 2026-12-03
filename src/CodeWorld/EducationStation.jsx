import usePop from "./usePop";
import React from "react";
import { ST } from "./config";
import CodePanel from "./CodePanel";

const LOG = [
  "$ git log --oneline --graph",
  "* a1f3c9e (HEAD -> main) B.Sc CSE — IIUC",
  "|   2020 – 2025",
  "* 7be2d41 HSC — Kajem Ali College",
  "|   2016 – 2018",
  "* 2c9d4b8 SSC — Ispahani Public School",
  "|   2015 – 2016",
  "$ git status",
  "> still learning, still shipping_",
];

export default function EducationStation() {
  const pop = usePop(3);
  const [x, y, z] = ST.education;
  return (
    <group ref={pop} position={[x, y, z]}>
      <CodePanel station={3} position={[0, 0, 0]} size={[15, 8.6]} title="git — education" lines={LOG} mode="terminal" fontPx={26} cursor speed={40} glow={0.4} />
    </group>
  );
}
