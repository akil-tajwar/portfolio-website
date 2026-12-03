import React, { useEffect, useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { scrollToId, lockScroll } from "../../CodeWorld/scroll";
import { NAV } from "../data";

const IDS = NAV.map((n) => n.to.replace("#", "")).filter(Boolean);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#");
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 30);
      let cur = "#";
      for (const id of IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) cur = `#${id}`;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    lockScroll(open);
    return () => lockScroll(false);
  }, [open]);

  const go = (e, to) => { e.preventDefault(); setOpen(false); scrollToId(to); };

  return (
    <header className="fixed top-3 inset-x-0 z-50">
      <nav className={`wrap flex items-center justify-between px-4 py-2.5 rounded-2xl border transition-all duration-300 ${solid || open ? "glass" : "border-transparent"}`}>
        <a href="#" onClick={(e) => go(e, "#")} className="flex items-center gap-2.5 group" aria-label="Home">
          <span className="grid place-items-center w-9 h-9 rounded-lg border border-brand/70 font-mono font-bold text-sm text-white bg-black/60 group-hover:bg-brand/30 transition">AC</span>
          <span className="hidden sm:block font-mono text-sm text-white/90">akil<span className="text-brand-soft">.dev</span></span>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {NAV.map((l) => (
            <li key={l.to}>
              <a href={l.to} onClick={(e) => go(e, l.to)}
                className={`px-3.5 py-2 rounded-lg text-sm transition ${active === l.to ? "text-white bg-brand/25 border border-brand/40" : "text-[#b4aed6] border border-transparent hover:text-white"}`}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" onClick={(e) => go(e, "#contact")} className="hidden lg:inline-flex btn-primary !py-2 !px-4 !text-sm">Let's talk</a>

        <button className="lg:hidden text-2xl text-white p-1" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden wrap glass mt-2 p-3 flex flex-col">
          {NAV.map((l) => (
            <a key={l.to} href={l.to} onClick={(e) => go(e, l.to)}
              className={`px-4 py-3 rounded-lg ${active === l.to ? "bg-brand/20 text-white" : "text-[#b4aed6]"}`}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
export default Navbar;
