import React from "react";
import { BG } from "./config";
import CameraRig from "./CameraRig";
import Backdrop from "./Backdrop";
import HeroStation from "./HeroStation";
import AboutStation from "./AboutStation";
import SkillsStation from "./SkillsStation";
import EducationStation from "./EducationStation";
import ServicesStation from "./ServicesStation";
import PortfolioStation from "./PortfolioStation";
import ContactStation from "./ContactStation";

export default function CodeWorldScene() {
  return (
    <>
      <color attach="background" args={[BG]} />
      <fogExp2 attach="fog" args={[BG, 0.011]} />
      <CameraRig />
      <Backdrop />
      <HeroStation />
      <AboutStation />
      <SkillsStation />
      <EducationStation />
      <ServicesStation />
      <PortfolioStation />
      <ContactStation />
    </>
  );
}
