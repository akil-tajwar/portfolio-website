import React from "react";
import { TypeAnimation } from "react-type-animation";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import Reveal from "../Effects/Reveal";
import { scrollToId } from "../../CodeWorld/scroll";
import { SOCIALS, downloadResume } from "../data";

const Hero = () => (
  <section id="home" className="section">
    <div className="wrap">
      <div className="lg:w-[52%]">
        <Reveal>
          <p className="eyebrow mb-5 flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-brand animate-pulse" /> hello, world
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.05]">
            Akil Tajwar <span className="gradient-text">Chowdhury</span>
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <div className="mt-5 font-mono text-lg md:text-2xl text-brand-soft min-h-[2.2rem]">
            <span className="text-white/50">&gt; </span>
            <TypeAnimation
              sequence={["Full-Stack Developer", 2200, "ERP Builder", 2200, "React · Next.js · Node.js", 2200, "MySQL · MongoDB · PostgreSQL", 2200]}
              speed={50} repeat={Infinity} cursor
            />
          </div>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-6 text-[#cfc9ea] leading-relaxed max-w-xl text-[1.02rem]">
            I build ERP systems and e-commerce platforms for real business needs — fast React and Next.js
            interfaces on top of clean Node.js APIs and well-designed MySQL and MongoDB databases.
          </p>
        </Reveal>
        <Reveal delay={320}>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="btn-primary" onClick={() => scrollToId("#portfolio")}>View projects <FiArrowRight /></button>
            <button className="btn-ghost" onClick={downloadResume}><FiDownload /> Download CV</button>
          </div>
        </Reveal>
        <Reveal delay={400}>
          <div className="mt-9 flex items-center gap-3">
            {SOCIALS.map(({ name, href, Icon }) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}
                className="grid place-items-center w-10 h-10 rounded-xl border border-white/15 text-white/80 hover:text-white hover:border-brand hover:bg-brand/20 transition">
                <Icon />
              </a>
            ))}
            <span className="ml-3 hidden sm:block font-mono text-xs text-[#6f6a8c]">scroll to explore ↓</span>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
export default Hero;
