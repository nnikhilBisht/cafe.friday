import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import MenuPage from "./pages/MenuPage";
import { startMenuMotion } from "./menuMotion";
import "lenis/dist/lenis.css";
import "./styles.css";
import "./menu.css";

function App() {
  useEffect(startMenuMotion, []);
  return (
    <>
      <SiteHeader current="menu" />
      <MenuPage />
      <SiteFooter />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
