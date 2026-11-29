// Motion for the menu page. The page reads completely without it.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { smoothScroll, topiBands } from "./motion";

gsap.registerPlugin(ScrollTrigger);

function cardIntro() {
  gsap
    .timeline({ defaults: { ease: "power3.inOut" } })
    .fromTo(".menu-frame-art .frame-line", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, stagger: 0.06 }, 0)
    .from(".frame-knot", { scale: 0, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.06, ease: "back.out(3)" }, 1)
    .from(".menu-title .line > span", { yPercent: 115, duration: 1.2, ease: "power4.out" }, 0.35)
    .from(".menu-card-logo", { scale: 0.4, rotation: -25, autoAlpha: 0, duration: 1.1, ease: "back.out(1.6)" }, 0.2)
    .from(".menu-card-lede, .menu-card .hero-status", { autoAlpha: 0, y: 16, duration: 0.8, stagger: 0.08, ease: "power3.out" }, 0.75)
    .fromTo(".menu-hero-band", { clipPath: "inset(0 50% 0 50%)" }, { clipPath: "inset(0 0% 0 0%)", duration: 1.4, ease: "power3.out" }, 0.9)
    .from(".menu-photos .photo-card", { autoAlpha: 0, y: 80, rotation: (index) => (index ? 14 : -14), duration: 1.2, stagger: 0.14, ease: "power3.out" }, 0.55);

  for (const card of gsap.utils.toArray(".menu-photos [data-speed]")) {
    gsap.to(card, {
      yPercent: -Number(card.dataset.speed) * 100,
      ease: "none",
      scrollTrigger: { trigger: ".menu-hero", start: "top top", end: "bottom top", scrub: true },
    });
  }
}

// Each category: the lace doily turns, dish layers drift, the photo tilts as it passes.
function categories() {
  for (const section of gsap.utils.toArray(".menu-category")) {
    const scrub = { trigger: section, start: "top bottom", end: "bottom top", scrub: true };
    const doily = section.querySelector('.dish-art [data-depth="0.15"]');
    if (doily) gsap.fromTo(doily, { rotation: -30 }, { rotation: 45, svgOrigin: "160 170", ease: "none", scrollTrigger: scrub });
    for (const layer of section.querySelectorAll('.dish-art [data-depth]:not([data-depth="0.15"])')) {
      const travel = Number(layer.dataset.depth) * 40;
      gsap.fromTo(layer, { y: travel }, { y: -travel, ease: "none", scrollTrigger: scrub });
    }
    const photo = section.querySelector(".category-photo");
    if (photo) gsap.fromTo(photo, { y: 50, rotation: 9 }, { y: -40, rotation: 2, ease: "none", scrollTrigger: scrub });
    gsap.from(section.querySelector(".category-art"), {
      scale: 0.82,
      autoAlpha: 0.2,
      ease: "power2.out",
      scrollTrigger: { trigger: section, start: "top 85%", end: "top 35%", scrub: 0.6 },
    });
  }
}

// Dish rows: dotted leaders run out to the price as rows scroll in. Driven by an
// IntersectionObserver so rows jumped past (chips, reloads) still count as seen.
function dishRows() {
  const root = document.documentElement;
  const reveal = (row) => row.classList.add("is-in");
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          reveal(entry.target);
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -6% 0px" },
  );
  const watch = (rows) => {
    for (const row of rows) {
      if (row.classList.contains("is-in")) continue;
      const index = [...row.parentElement.children].indexOf(row);
      row.style.setProperty("--delay", `${(index % 8) * 0.05}s`);
      io.observe(row);
    }
  };
  root.classList.add("rows-animate");
  watch(document.querySelectorAll(".dish-row"));
  // Search re-renders rows; watch any that appear later.
  const sections = document.querySelector(".menu-sections");
  const mutations = new MutationObserver(() => watch(sections.querySelectorAll(".dish-row:not(.is-in)")));
  mutations.observe(sections, { childList: true, subtree: true });
  return () => {
    io.disconnect();
    mutations.disconnect();
    root.classList.remove("rows-animate");
  };
}

export function startMenuMotion() {
  const media = gsap.matchMedia();
  const root = document.documentElement;
  media.add({ motion: "(prefers-reduced-motion: no-preference)" }, ({ conditions }) => {
    if (!conditions.motion) return undefined;
    const cleanups = [];
    root.classList.add("has-motion");
    // Anchors land just below the header and the sticky category bar.
    const bar = document.querySelector(".category-bar");
    smoothScroll(cleanups, () => 72 + (bar ? bar.offsetHeight : 64) - 1);
    cardIntro();
    categories();
    cleanups.push(dishRows());
    topiBands();
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      root.classList.remove("has-motion");
      for (const cleanup of cleanups) cleanup();
    };
  });
  return () => media.revert();
}
