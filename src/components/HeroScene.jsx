import React, { useEffect, useRef, useState } from "react";
import { CupFallback } from "./Illustrations";

// Loads the WebGL still life after first paint; falls back to line art.
export default function HeroScene() {
  const canvasRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const hero = canvas.closest(".hero");
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scene;
    let cancelled = false;

    import("../three/cafeScene.js")
      .then(({ createCafeScene }) => {
        if (cancelled) return;
        scene = createCafeScene(canvas, {
          reducedMotion: query.matches,
          getProgress() {
            const bounds = hero.getBoundingClientRect();
            return Math.min(1, Math.max(0, -bounds.top / bounds.height));
          },
        });
        canvas.classList.add("is-ready");
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    const onPreference = () => scene?.setReducedMotion(query.matches);
    query.addEventListener("change", onPreference);
    return () => {
      cancelled = true;
      query.removeEventListener("change", onPreference);
      scene?.dispose();
    };
  }, []);

  if (failed) return <CupFallback />;
  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
