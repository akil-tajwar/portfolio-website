import React from "react";
import { LuMonitorSmartphone, LuDatabase, LuServer, LuGauge } from "react-icons/lu";
import Reveal from "../Effects/Reveal";
import SectionHead from "../Effects/SectionHead";

const CARDS = [
  { Icon: LuMonitorSmartphone, title: "Frontend development", text: "Responsive, accessible interfaces in React.js and Next.js that feel great on every screen size and browser." },
  { Icon: LuServer, title: "Backend & APIs", text: "RESTful APIs and server-side logic with Node.js, Express.js and Hono — secure, documented and ready to scale." },
  { Icon: LuDatabase, title: "Database design", text: "Well-structured MySQL, PostgreSQL and MongoDB schemas with Drizzle ORM for reliable, maintainable data layers." },
  { Icon: LuGauge, title: "Performance & UX", text: "Optimised loading, smooth navigation and a polished design so users find what they need — fast." },
];

const Services = () => (
  <section id="services" className="section">
    <div className="wrap">
      <div className="lg:w-[52%] space-y-6">
        <SectionHead index="04" label="services" title="From the browser to the database." sub="Requests flow in, data flows back — I build every layer in between." />
        <div className="grid sm:grid-cols-2 gap-3.5">
          {CARDS.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 80}>
              <div className="glass glass-hover p-5 h-full">
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-brand/15 border border-brand/35 text-brand-lav text-xl mb-3.5"><Icon /></span>
                <h3 className="text-lg font-semibold text-white mb-1.5">{title}</h3>
                <p className="text-sm text-[#b4aed6] leading-relaxed">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);
export default Services;
