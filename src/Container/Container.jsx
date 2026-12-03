import React from "react";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Skills from "./Components/Skills";
import Education from "./Components/Education";
import Services from "./Components/Services";
import Portfolio from "./Components/Portfolio";
import Contact from "./Components/Contact";

const Container = () => (
  <main>
    <Hero />
    <About />
    <Skills />
    <Education />
    <Services />
    <Portfolio />
    <Contact />
  </main>
);
export default Container;
