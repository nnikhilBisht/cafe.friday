import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import { TopiBand } from "./components/Pahari";
import Hero from "./sections/Hero";
import Marquee from "./sections/Marquee";
import Menu from "./sections/Menu";
import Room from "./sections/Room";
import Reviews from "./sections/Reviews";
import FindUs from "./sections/FindUs";
import Solan from "./sections/Solan";
import Gallery from "./sections/Gallery";
import { startMotion } from "./motion";
import "lenis/dist/lenis.css";
import "./styles.css";

function App() {
  useEffect(startMotion, []);
  return (
    <>
      <SiteHeader homeHref="#top" />
      <main id="main">
        <Hero />
        <TopiBand />
        <Marquee />
        <Gallery />
        <Menu />
        <Room />
        <Reviews />
        <Solan />
        <FindUs />
      </main>
      <SiteFooter />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
