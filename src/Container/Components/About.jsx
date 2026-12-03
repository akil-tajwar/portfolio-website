import React from "react";
import Reveal from "../Effects/Reveal";
import SectionHead from "../Effects/SectionHead";

const START = new Date(2024, 10, 1); // Nov 2024
function experience() {
  const now = new Date();
  let m = (now.getFullYear() - START.getFullYear()) * 12 + (now.getMonth() - START.getMonth());
  if (now.getDate() < START.getDate()) m -= 1;
  return { y: Math.floor(m / 12), m: m % 12 };
}

const LANGUAGES = [
  ["Bengali", "Native"],
  ["English", "Conversational"],
  ["Hindi", "Fluent"],
  ["Spanish", "Very basic"],
];
const FOCUS = ["ERP systems", "E-commerce", "REST APIs", "Databases"];

const About = () => {
  const { y, m } = experience();
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className="lg:w-[56%] space-y-7">
          <SectionHead index="01" label="about" title="Building software that businesses run on." />

          <div className="grid sm:grid-cols-[285px_1fr] gap-7 items-stretch">
            {/* left column: portrait + languages */}
            <div>
              <Reveal delay={80}>
                <div className="relative aspect-[4/5]">
                  <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-brand/40" />
                  <img
                    src="/my photo 2.jpg"
                    alt="Akil Tajwar Chowdhury"
                    className="absolute inset-0 w-full h-full object-cover object-top rounded-2xl border border-brand/60 shadow-[0_0_60px_-14px_rgba(139,92,246,.9)]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 rounded-b-2xl bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass !rounded-xl px-4 py-2 flex items-center gap-3 whitespace-nowrap">
                    <span className="eyebrow !text-[10px]">Experience</span>
                    <span className="font-mono text-white"><b className="text-lg text-brand-soft">{y}</b> yr <b className="text-lg text-brand-soft ml-1">{m}</b> mo</span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="glass p-4 mt-8">
                  <p className="eyebrow mb-1">Languages</p>
                  <ul className="divide-y divide-white/10">
                    {LANGUAGES.map(([lang, level]) => (
                      <li key={lang} className="flex items-center justify-between py-1.5 text-[.88rem]">
                        <span className="text-white">{lang}</span>
                        <span className="font-mono text-xs text-brand-soft">{level}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* right column: details */}
            <Reveal delay={160} className="h-full">
              <div className="glass p-5 md:p-6 h-full flex flex-col">
                <h3 className="text-2xl font-semibold text-white leading-tight">Akil Tajwar Chowdhury</h3>
                <p className="font-mono text-sm text-brand-soft mt-1">Full-Stack Developer</p>

                <div className="mt-4 space-y-3 text-[.92rem] leading-relaxed text-[#cfc9ea]">
                  <p>
                    I build ERP systems and e-commerce platforms for real business needs — from fast React and
                    Next.js interfaces to Node.js APIs and MySQL / MongoDB databases designed for scale.
                  </p>
                  <p>A competitive-programming background shapes how I solve problems and write efficient code.</p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10">
                  <p className="eyebrow mb-2">Focus</p>
                  <div className="flex flex-wrap gap-1.5">{FOCUS.map((f) => <span key={f} className="chip">{f}</span>)}</div>
                </div>

                <div className="mt-auto pt-5">
                  <div className="pt-4 border-t border-white/10">
                    <p className="eyebrow mb-1.5">Education</p>
                    <p className="text-[.9rem] text-white leading-snug">B.Sc Honours in Computer Science &amp; Engineering</p>
                    <p className="text-[.82rem] text-[#b4aed6] mt-0.5">International Islamic University Chittagong</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About;