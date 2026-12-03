import React, { useState } from "react";
import { FaExternalLinkAlt } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Reveal from "../Effects/Reveal";
import SectionHead from "../Effects/SectionHead";
import { scrollToId } from "../../CodeWorld/scroll";
import { PROJECTS, PROJECTS_PER_PAGE } from "../data";

const Portfolio = () => {
  const [page, setPage] = useState(1);
  const pages = Math.ceil(PROJECTS.length / PROJECTS_PER_PAGE);
  const visible = PROJECTS.slice((page - 1) * PROJECTS_PER_PAGE, page * PROJECTS_PER_PAGE);

  const goto = (p) => {
    setPage(Math.min(pages, Math.max(1, p)));
    scrollToId("#portfolio");
  };

  return (
    <section id="portfolio" className="section section-top">
      <div className="wrap">
        <SectionHead index="05" label="projects" title="Selected work." />
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 mt-7">
          {visible.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 90}>
              <article className="group glass glass-hover overflow-hidden h-full flex flex-col">
                <div className="relative overflow-hidden border-b border-white/10">
                  <div className="flex items-center gap-1.5 px-3 py-2 bg-[#100f1b] border-b border-white/10">
                    <span className="w-2 h-2 rounded-full bg-[#3a3550]" /><span className="w-2 h-2 rounded-full bg-[#3a3550]" /><span className="w-2 h-2 rounded-full bg-brand" />
                    <span className="ml-2 font-mono text-[10px] text-brand-soft truncate">{p.url}</span>
                  </div>
                  <img src={p.image} alt={p.name} loading="lazy" className="w-full aspect-[16/10] object-cover object-top transition duration-700 group-hover:scale-[1.04]" />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#09080f] to-transparent" />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <h3 className="text-xl font-semibold text-white">{p.name}</h3>
                    <span className="font-mono text-[11px] text-brand-soft border border-brand/30 rounded-md px-2 py-0.5 whitespace-nowrap">{p.tag}</span>
                  </div>
                  <p className="text-sm text-[#b4aed6] leading-relaxed mb-4">{p.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">{p.technologies.map((t) => <span key={t} className="chip !text-[11px] !py-1">{t}</span>)}</div>
                  <a href={p.live_link} target="_blank" rel="noopener noreferrer" className="mt-auto btn-ghost !py-2.5 !text-sm w-fit">Live demo <FaExternalLinkAlt className="text-xs" /></a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* pagination only appears when there are more projects than fit on one page */}
        {pages > 1 && (
          <nav className="mt-8 flex items-center justify-center gap-2" aria-label="Projects pagination">
            <button onClick={() => goto(page - 1)} disabled={page === 1} className="grid place-items-center w-10 h-10 rounded-lg border border-white/15 text-white disabled:opacity-30 hover:border-brand hover:bg-brand/20 transition" aria-label="Previous page"><FiChevronLeft /></button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button key={n} onClick={() => goto(n)} aria-current={n === page}
                className={`w-10 h-10 rounded-lg font-mono text-sm border transition ${n === page ? "bg-brand border-brand text-white shadow-[0_0_20px_-4px_rgba(139,92,246,.9)]" : "border-white/15 text-[#b4aed6] hover:border-brand hover:text-white"}`}>{n}</button>
            ))}
            <button onClick={() => goto(page + 1)} disabled={page === pages} className="grid place-items-center w-10 h-10 rounded-lg border border-white/15 text-white disabled:opacity-30 hover:border-brand hover:bg-brand/20 transition" aria-label="Next page"><FiChevronRight /></button>
          </nav>
        )}
      </div>
    </section>
  );
};
export default Portfolio;
