import React from "react";
import { SOCIALS } from "../data";

const Footer = () => (
  <footer className="pb-6">
    <div className="wrap glass px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
      <p className="font-mono text-xs text-[#b4aed6]">© {new Date().getFullYear()} Akil Tajwar Chowdhury · built with React &amp; Three.js</p>
      <div className="flex gap-2">
        {SOCIALS.map(({ name, href, Icon }) => (
          <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className="grid place-items-center w-8 h-8 rounded-lg text-white/70 hover:text-white hover:bg-brand/25 transition"><Icon className="text-sm" /></a>
        ))}
      </div>
    </div>
  </footer>
);
export default Footer;
