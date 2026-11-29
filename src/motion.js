// Owns scroll-linked motion. Every section reads correctly with none of it:
// reduced motion and narrow screens get the static layout.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { menuStages } from "./data/menu";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = gsap.utils.clamp(0, 1);

let activeLenis = null;

// Scroll to a page position, through Lenis when it is running.
export function scrollToY(y) {
  if (activeLenis) activeLenis.scrollTo(y, { duration: 0.9 });
  else window.scrollTo({ top: y });
}

// Smooth scrolling. In-page links are handled here (not by Lenis's anchors
// option) so the browser's own jump never races the smooth scroll.
// getOffset returns how much fixed chrome sits above a scrolled-to section.
export function smoothScroll(cleanups, getOffset = () => 72) {
  const lenis = new Lenis({ lerp: 0.11 });
  activeLenis = lenis;
  const raf = (time) => lenis.raf(time * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  const onClick = (event) => {
    const link = event.target.closest("a[href*='#']");
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey) return;
    const url = new URL(link.href);
    if (url.pathname !== window.location.pathname || !url.hash) return;
    const target = url.hash === "#top" ? document.body : document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!target) return;
    event.preventDefault();
    const y = url.hash === "#top" ? 0 : target.getBoundingClientRect().top + window.scrollY - getOffset();
    lenis.scrollTo(Math.max(0, y), { duration: 1.1 });
    history.pushState(null, "", url.hash);
  };
  document.addEventListener("click", onClick);

  cleanups.push(() => {
    document.removeEventListener("click", onClick);
    gsap.ticker.remove(raf);
    lenis.destroy();
    activeLenis = null;
  });
  return lenis;
}

function heroIntro() {
  const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });
  timeline
    .from(".hero-title .line > span", { yPercent: 115, duration: 1.2, stagger: 0.12 }, 0.15)
    .from(".hero-lede, .hero-actions, .hero-status", { autoAlpha: 0, y: 24, duration: 0.9, stagger: 0.08 }, 0.6);
  gsap.to(".hero-copy", {
    yPercent: -18,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });
}

function hills() {
  for (const layer of gsap.utils.toArray("[data-hills-speed]")) {
    gsap.to(layer, {
      y: Number(layer.dataset.hillsSpeed) * -260,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
  }
}

// Topi bands weave in from the left once, as they come into view.
export function topiBands() {
  // Bands in a page's opening screen animate with that page's intro instead.
  for (const band of gsap.utils.toArray(".topi-band:not(.menu-hero-band)")) {
    gsap.fromTo(
      band,
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        duration: 1.4,
        ease: "power2.inOut",
        scrollTrigger: { trigger: band, start: "top 96%", once: true },
      },
    );
  }
}

function marquee() {
  const loop = gsap.to(".marquee-track", { xPercent: -50, ease: "none", duration: 45, repeat: -1 });
  ScrollTrigger.create({
    trigger: ".marquee",
    start: "top bottom",
    end: "bottom top",
    onUpdate(self) {
      const boost = Math.min(7, 1 + Math.abs(self.getVelocity()) / 220);
      gsap.to(loop, {
        timeScale: boost * self.direction,
        duration: 0.25,
        overwrite: true,
        onComplete: () => gsap.to(loop, { timeScale: self.direction, duration: 1.4 }),
      });
    },
  });
}

function ornaments() {
  for (const ornament of gsap.utils.toArray(".ornament")) {
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: ornament, start: "top 92%", end: "top 55%", scrub: 0.5 },
    });
    timeline
      .fromTo(ornament.querySelector(".ornament-line"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none" })
      .fromTo(
        ornament.querySelector(".ornament-heart"),
        { scale: 0, transformOrigin: "50% 50%" },
        { scale: 1, ease: "back.out(3)", duration: 0.35 },
        0.6,
      );
  }
}

function roomParallax() {
  for (const layer of gsap.utils.toArray("[data-room-speed]")) {
    const travel = Number(layer.dataset.roomSpeed) * 400;
    if (!travel) continue;
    gsap.fromTo(
      layer,
      { y: -travel },
      {
        y: travel,
        ease: "none",
        scrollTrigger: { trigger: ".room-art-wrap", start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  }
}

function gallery() {
  for (const column of gsap.utils.toArray("[data-gallery-speed]")) {
    const travel = Number(column.dataset.gallerySpeed) * 900;
    gsap.fromTo(
      column,
      { y: -travel / 2 },
      {
        y: travel / 2,
        ease: "none",
        scrollTrigger: { trigger: ".gallery-grid", start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  }
}

function roomPhotos() {
  for (const photo of gsap.utils.toArray("[data-room-photo]")) {
    const up = photo.dataset.roomPhoto === "up";
    gsap.fromTo(
      photo,
      { y: up ? 60 : -20, rotation: up ? -5 : 4 },
      {
        y: up ? -30 : 50,
        rotation: up ? -1 : 2,
        ease: "none",
        scrollTrigger: { trigger: ".room-photos", start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  }
}

function solan() {
  gsap.fromTo(
    ".solan-photo img",
    { yPercent: -12, scale: 1.08 },
    {
      yPercent: 6,
      scale: 1,
      ease: "none",
      scrollTrigger: { trigger: ".solan-photo", start: "top bottom", end: "bottom top", scrub: true },
    },
  );
  gsap.fromTo(
    ".miniature",
    { y: 90, rotation: -4 },
    {
      y: 0,
      rotation: -1.5,
      ease: "none",
      scrollTrigger: { trigger: ".solan-body", start: "top bottom", end: "top 40%", scrub: true },
    },
  );
}

function findRoute(wide) {
  const guide = document.querySelector(".route-guide");
  const line = document.querySelector(".route-line");
  const marker = document.querySelector(".route-marker");
  const art = document.querySelector(".building-art");
  const steps = gsap.utils.toArray(".route-steps li");
  if (!guide || !line || !marker) return;
  const length = guide.getTotalLength();
  // Where each step's landmark sits along the path: street, Chanakya's door, 2nd floor.
  const thresholds = [0, 0.4, 0.66];
  const state = { progress: 0 };
  const draw = () => {
    const p = state.progress;
    const point = guide.getPointAtLength(p * length);
    line.style.strokeDashoffset = String(1 - p);
    marker.setAttribute("transform", `translate(${point.x.toFixed(1)} ${point.y.toFixed(1)})`);
    steps.forEach((step, index) => step.classList.toggle("is-reached", p >= thresholds[index]));
    art.classList.toggle("is-arrived", p > 0.97);
  };
  draw();
  gsap.to(state, {
    progress: 1,
    ease: "none",
    onUpdate: draw,
    // On narrow screens the drawing sits below the steps, so it drives itself.
    scrollTrigger: wide
      ? { trigger: ".route-steps", start: "top 70%", end: "bottom 45%", scrub: 0.6 }
      : { trigger: ".building-art", start: "top 75%", end: "bottom 60%", scrub: 0.6 },
  });
  return () => {
    line.style.removeProperty("stroke-dashoffset");
    marker.setAttribute("transform", "translate(210 200)");
    steps.forEach((step) => step.classList.remove("is-reached"));
    art.classList.remove("is-arrived");
  };
}

// Narrow screens stack the menu; its illustrations get depth from vertical scroll.
function menuStack() {
  for (const panel of gsap.utils.toArray(".menu-panel")) {
    for (const layer of panel.querySelectorAll("[data-depth]")) {
      const travel = Number(layer.dataset.depth) * 36;
      gsap.fromTo(
        layer,
        { y: travel },
        {
          y: -travel,
          ease: "none",
          scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }
  }
}

// The menu pins and slides sideways, one cuisine at a time, while the stage
// colour shifts and the stepper fills in.
function menuRail(lenis) {
  const stage = document.querySelector(".menu-stage");
  const track = stage.querySelector(".menu-track");
  const panels = gsap.utils.toArray(".menu-panel");
  const steps = gsap.utils.toArray(".menu-stepper .step");
  const fills = gsap.utils.toArray(".menu-stepper .step-fill");
  const layers = panels.map((panel) => [...panel.querySelectorAll("[data-depth]")]);
  const colourAt = gsap.utils.interpolate(menuStages.map((item) => item.colour));
  const last = panels.length - 1;
  const distance = () => track.scrollWidth - window.innerWidth;

  const update = (p) => {
    const position = p * last;
    const current = Math.round(position);
    stage.style.setProperty("--stage-colour", colourAt(p));
    fills.forEach((fill, index) => {
      fill.style.transform = `scaleX(${clamp01(position - index).toFixed(3)})`;
    });
    steps.forEach((step, index) => {
      step.classList.toggle("is-reached", index <= current);
      step.classList.toggle("is-current", index === current);
    });
    const middle = window.innerWidth / 2;
    panels.forEach((panel, index) => {
      const bounds = panel.getBoundingClientRect();
      const offset = (bounds.left + bounds.width / 2 - middle) / window.innerWidth;
      panel.style.setProperty("--focus", (1 - Math.min(1, Math.abs(offset) * 1.6)).toFixed(3));
      for (const layer of layers[index])
        layer.style.transform = `translateX(${(-offset * 120 * Number(layer.dataset.depth)).toFixed(1)}px)`;
    });
  };

  const rail = gsap.to(track, {
    x: () => -distance(),
    ease: "none",
    onUpdate() {
      update(this.progress());
    },
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: () => `+=${distance()}`,
      pin: true,
      scrub: 0.7,
      invalidateOnRefresh: true,
      anticipatePin: 1,
    },
  });
  update(0);

  const jump = (event) => {
    const index = Number(event.currentTarget.dataset.step);
    const trigger = rail.scrollTrigger;
    const target = trigger.start + (trigger.end - trigger.start) * (index / last);
    if (lenis) lenis.scrollTo(target, { duration: 1.2 });
    else window.scrollTo({ top: target });
  };
  steps.forEach((step) => step.addEventListener("click", jump));

  return () => {
    steps.forEach((step) => {
      step.removeEventListener("click", jump);
      step.classList.remove("is-reached", "is-current");
    });
    stage.style.removeProperty("--stage-colour");
    panels.forEach((panel) => panel.style.removeProperty("--focus"));
    layers.flat().forEach((layer) => layer.style.removeProperty("transform"));
  };
}

export function startMotion() {
  const media = gsap.matchMedia();
  const root = document.documentElement;
  media.add(
    { motion: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 900px)" },
    ({ conditions }) => {
      if (!conditions.motion) return undefined;
      const cleanups = [];
      root.classList.add("has-motion");
      const lenis = smoothScroll(cleanups);
      heroIntro();
      hills();
      topiBands();
      marquee();
      ornaments();
      roomParallax();
      roomPhotos();
      solan();
      if (conditions.wide) gallery();
      cleanups.push(findRoute(conditions.wide));
      if (conditions.wide) {
        root.classList.add("has-rail");
        cleanups.push(menuRail(lenis));
      } else {
        menuStack();
      }
      // Fonts and images change heights; recalculate trigger positions once they land.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
      return () => {
        root.classList.remove("has-motion", "has-rail");
        for (const cleanup of cleanups) cleanup?.();
      };
    },
  );
  return () => media.revert();
}
