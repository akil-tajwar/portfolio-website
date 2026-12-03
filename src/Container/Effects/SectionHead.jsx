import React from "react";
import Reveal from "./Reveal";

export default function SectionHead({ index, label, title, sub, center = false }) {
  return (
    <Reveal className={center ? "text-center" : ""}>
      <p className="eyebrow mb-3">{`// ${index} — ${label}`}</p>
      <h2 className="text-3xl md:text-4xl lg:text-[2.6rem] leading-tight font-bold tracking-tight gradient-text">{title}</h2>
      {sub && <p className="mt-4 text-[#b4aed6] max-w-xl leading-relaxed">{sub}</p>}
    </Reveal>
  );
}
