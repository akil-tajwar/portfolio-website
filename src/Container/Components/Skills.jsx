import React from "react";
import { SiVisualstudiocode, SiGithub, SiGit, SiGooglechrome, SiNpm, SiAdobeillustrator, SiAdobephotoshop, SiFigma } from "react-icons/si";
import Reveal from "../Effects/Reveal";
import SectionHead from "../Effects/SectionHead";

const GROUPS = [
  { title: "Frontend", span: true, items: ["HTML5", "CSS3", "JavaScript", "ES6", "TypeScript", "ReactJS", "Next.js", "Tailwind CSS", "Bootstrap", "TanStack Query", "Jotai", "Zod"] },
  { title: "Backend", items: ["NodeJS", "Express", "Hono", "REST APIs"] },
  { title: "Data", items: ["MySQL", "PostgreSQL", "MongoDB", "Drizzle ORM", "Firebase"] },
];
const TOOLS = [
  [SiVisualstudiocode, "VS Code"], [SiGit, "Git"], [SiGithub, "GitHub"], [SiGooglechrome, "Chrome DevTools"],
  [SiNpm, "npm"], [SiFigma, "Figma"], [SiAdobephotoshop, "Photoshop"], [SiAdobeillustrator, "Illustrator"],
];

const Skills = () => (
  <section id="skills" className="section">
    <div className="wrap">
      <div className="lg:w-[52%] space-y-6">
        <SectionHead index="02" label="skills" title="A stack that connects end to end." sub="Every node is something I ship with — frontend, backend and data, wired together." />
        <div className="grid sm:grid-cols-2 gap-3.5">
          {GROUPS.map((g, i) => (
            <Reveal key={g.title} delay={i * 80} className={g.span ? "sm:col-span-2" : ""}>
              <div className="glass p-4 h-full">
                <p className="eyebrow mb-2.5">{g.title}</p>
                <div className="flex flex-wrap gap-1.5">{g.items.map((s) => <span key={s} className="chip">{s}</span>)}</div>
              </div>
            </Reveal>
          ))}
          <Reveal delay={240} className="sm:col-span-2">
            <div className="glass p-4 h-full">
              <p className="eyebrow mb-2.5">Tools</p>
              <div className="flex flex-wrap gap-1.5">
                {TOOLS.map(([Icon, name]) => (
                  <span key={name} title={name} className="grid place-items-center w-9 h-9 rounded-lg bg-brand/10 border border-brand/25 text-brand-lav hover:bg-brand/25 hover:text-white transition"><Icon /></span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);
export default Skills;
