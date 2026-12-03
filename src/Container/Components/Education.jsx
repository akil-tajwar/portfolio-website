import React from "react";
import Reveal from "../Effects/Reveal";
import SectionHead from "../Effects/SectionHead";

const ITEMS = [
  { year: "2020 – 2025", title: "B.Sc in CSE", place: "International Islamic University Chittagong" },
  { year: "2016 – 2018", title: "HSC", place: "Kajem Ali College" },
  { year: "2015 – 2016", title: "SSC", place: "Ispahani Public School & College" },
];

const Education = () => (
  <section id="education" className="section">
    <div className="wrap">
      <div className="lg:w-[48%] space-y-7">
        <SectionHead index="03" label="education" title="The commit history behind the code." />
        <div className="relative pl-7">
          <span className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-brand via-brand/50 to-transparent" />
          <div className="space-y-4">
            {ITEMS.map((it, i) => (
              <Reveal key={it.title} delay={i * 100}>
                <div className="relative glass glass-hover p-5">
                  <span className="absolute -left-[26px] top-6 w-3.5 h-3.5 rounded-full bg-ink border-2 border-brand shadow-[0_0_14px_rgba(139,92,246,.9)]" />
                  <p className="font-mono text-xs text-brand-soft mb-1">{it.year}</p>
                  <h3 className="text-xl font-semibold text-white">{it.title}</h3>
                  <p className="text-[#b4aed6] text-sm mt-0.5">{it.place}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
export default Education;
