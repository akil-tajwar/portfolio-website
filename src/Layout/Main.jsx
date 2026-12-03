import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Container/Components/Navbar";
import Footer from "../Container/Components/Footer";
import CodeWorldBackground from "../CodeWorld/CodeWorldBackground";
import CursorGlow from "../Container/Effects/CursorGlow";

const Main = () => (
  <div>
    {/* fixed 3D world (z-0) + readability overlay (z-1) */}
    <CodeWorldBackground />
    <CursorGlow />
    {/* all page content scrolls above it (z-2) */}
    <div className="relative z-[2]">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  </div>
);
export default Main;
