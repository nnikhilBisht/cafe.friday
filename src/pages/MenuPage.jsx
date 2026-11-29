import React, { useEffect, useMemo, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DishIllustration } from "../components/Illustrations";
import { TopiBand } from "../components/Pahari";
import { HeartIcon, PhoneIcon } from "../components/Icons";
import { business, directionsUrl, openStatus } from "../business";
import { menuCategories, menuMeta } from "../data/fullMenu";
import { photoFor } from "../data/photos";
import { scrollToY } from "../motion";

function VegMark() {
  return (
    <svg className="veg-mark" viewBox="0 0 20 20" aria-hidden="true">
      <rect x="1.5" y="1.5" width="17" height="17" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="10" cy="10" r="4.6" fill="currentColor" />
    </svg>
  );
}

// The menu card frame: brass rules with Pahari-style corner knots, drawn on at load.
function MenuFrame() {
  const corner = "M0 60V18C0 8 8 0 18 0h42M10 60V24c0-8 6-14 14-14h36";
  const knot = "M22 22l8-8 8 8-8 8z";
  return (
    <svg className="menu-frame-art" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
      <rect className="frame-line" pathLength="1" x="24" y="24" width="952" height="512" rx="18" />
      <rect className="frame-line frame-inner" pathLength="1" x="40" y="40" width="920" height="480" rx="10" />
      {[
        "translate(24 24)",
        "translate(976 24) scale(-1 1)",
        "translate(24 536) scale(1 -1)",
        "translate(976 536) scale(-1 -1)",
      ].map((transform) => (
        <g key={transform} transform={transform} className="frame-corner">
          <path className="frame-line" pathLength="1" d={corner} />
          <path className="frame-knot" d={knot} />
        </g>
      ))}
    </svg>
  );
}

function PriceText({ price }) {
  if (!price) return "Ask";
  if (price.startsWith("from ")) {
    return (
      <>
        <small>from</small> {price.slice(5)}
      </>
    );
  }
  return price;
}

const dishCount = menuCategories.reduce(
  (count, group) => count + group.sections.reduce((sum, section) => sum + section.items.length, 0),
  0,
);

export default function MenuPage() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(menuCategories[0]?.id);
  const [status, setStatus] = useState(null);
  const barRef = useRef(null);
  const indicatorRef = useRef(null);
  const pageRef = useRef(null);

  useEffect(() => {
    const update = () => setStatus(openStatus());
    update();
    const timer = window.setInterval(update, 60000);
    return () => window.clearInterval(timer);
  }, []);

  const term = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      menuCategories
        .map((group) => ({
          ...group,
          sections: group.sections
            .map((section) => ({
              ...section,
              items: term
                ? section.items.filter((item) =>
                    `${item.name} ${item.description || ""} ${section.title} ${group.title}`.toLowerCase().includes(term),
                  )
                : section.items,
            }))
            .filter((section) => section.items.length),
        }))
        .filter((group) => group.sections.length),
    [term],
  );
  const matches = visible.reduce(
    (count, group) => count + group.sections.reduce((sum, section) => sum + section.items.length, 0),
    0,
  );

  // Typing a search brings the results into view if the visitor is further down.
  useEffect(() => {
    if (!term) return;
    const bar = barRef.current;
    if (!bar) return;
    const top = bar.parentElement.querySelector(".menu-price-lead").getBoundingClientRect().top + window.scrollY;
    if (window.scrollY > top - 140) scrollToY(top - 140);
  }, [term]);

  // Scrollspy: the category crossing the middle of the screen sets the colour wash and the bar.
  useEffect(() => {
    const sections = [...document.querySelectorAll(".menu-category")];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    ScrollTrigger.refresh();
    return () => observer.disconnect();
  }, [visible]);

  useEffect(() => {
    const category = menuCategories.find((item) => item.id === active);
    if (category) pageRef.current?.style.setProperty("--wash", category.colour);
    const chip = barRef.current?.querySelector(`[data-chip="${active}"]`);
    const indicator = indicatorRef.current;
    if (!chip || !indicator) return;
    indicator.style.width = `${chip.offsetWidth}px`;
    indicator.style.transform = `translateX(${chip.offsetLeft}px)`;
    const rail = chip.parentElement;
    const target = chip.offsetLeft - rail.clientWidth / 2 + chip.offsetWidth / 2;
    rail.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
  }, [active, visible]);

  return (
    <main id="main" className="menu-page" ref={pageRef}>
      <section className="menu-hero" aria-labelledby="menu-page-title">
        <div className="menu-photos" aria-hidden="true">
          {["hero-left", "hero-right"].map((slot) => {
            const photo = photoFor(slot);
            return photo ? (
              <figure className={`photo-card photo-${slot}`} key={slot} data-speed={slot === "hero-left" ? "0.18" : "0.3"}>
                <img src={photo.src} alt="" loading="eager" />
              </figure>
            ) : null;
          })}
        </div>
        <div className="menu-card container">
          <MenuFrame />
          <div className="menu-card-body">
            <img className="menu-card-logo" src="./brand/cafe-friday-logo-512.png" width="128" height="128" alt="Cafe Friday, Authentic Taste" />
            <h1 id="menu-page-title" className="menu-title">
              <span className="line">
                <span>The menu</span>
              </span>
            </h1>
            <p className="menu-card-lede">
              <VegMark /> {dishCount} dishes, every one vegetarian. Coffee and
              shakes, waffles, pizza and pasta, momos, tandoor, North Indian,
              breakfast and continental.
            </p>
            <p className={status?.open ? "hero-status is-open" : "hero-status"}>
              <span className="status-dot" aria-hidden="true" />
              {status ? status.label : `Open every day, ${business.hoursLabel}`}
            </p>
          </div>
        </div>
        <TopiBand className="menu-hero-band" />
      </section>

      <div className="category-bar" ref={barRef}>
        <div className="category-bar-inner">
          <nav className="category-rail" aria-label="Menu categories">
            <span className="chip-indicator" ref={indicatorRef} aria-hidden="true" />
            {visible.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                data-chip={category.id}
                className={active === category.id ? "chip is-active" : "chip"}
                aria-current={active === category.id ? "true" : undefined}
              >
                {category.title}
              </a>
            ))}
          </nav>
          <label className="menu-search">
            <span className="visually-hidden">Search the menu</span>
            <input
              type="search"
              placeholder="Search dishes"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>
      </div>

      <p className="visually-hidden" role="status">
        {term ? `${matches} dishes match “${query.trim()}”` : ""}
      </p>

      <p className="container menu-price-lead">
        Prices in ₹. Dine-in prices from the printed menu where we have it, otherwise from Zomato.{" "}
        <a href="#menu-close-title">How prices work</a>
      </p>

      <div className="menu-sections">
        {visible.length === 0 && (
          <div className="menu-empty container">
            <p>No dishes match “{query.trim()}”.</p>
            <button type="button" className="button button-quiet" onClick={() => setQuery("")}>
              Clear search
            </button>
          </div>
        )}
        {visible.map((category) => {
          const photo = photoFor(category.id);
          return (
            <section
              className="menu-category"
              id={category.id}
              key={category.id}
              style={{ "--cat": category.colour }}
              aria-labelledby={`${category.id}-title`}
            >
              <div className="container category-grid">
                <div className="category-side">
                  <div className="category-art">
                    <DishIllustration id={category.art} label={`Illustration for ${category.title}`} />
                    {photo && (
                      <figure className="photo-card category-photo">
                        <img src={photo.src} alt={photo.alt} loading="lazy" />
                      </figure>
                    )}
                  </div>
                  <h2 id={`${category.id}-title`}>{category.title}</h2>
                  {category.note && <p className="category-note">{category.note}</p>}
                </div>
                <div className="dish-sections">
                  {category.sections.map((section) => (
                    <div className="dish-section" key={section.title}>
                      {category.sections.length > 1 && <h3 className="dish-section-title">{section.title}</h3>}
                      <ul className="dish-rows">
                        {section.items.map((item) => (
                          <li className="dish-row" key={item.name}>
                            <div className="dish-line">
                              <span className="dish-name">
                                {item.name}
                                {item.favourite && (
                                  <span className="favourite" title="Guests mention this one in reviews">
                                    <HeartIcon />
                                    <span className="visually-hidden">, a guest favourite</span>
                                  </span>
                                )}
                              </span>
                              <span className="dish-leader" aria-hidden="true" />
                              <span className={item.price ? "dish-price" : "dish-price is-ask"}>
                                {item.was && (
                                  <s className="dish-was">
                                    <span className="visually-hidden">was </span>
                                    {item.was}
                                  </s>
                                )}
                                <PriceText price={item.price} />
                              </span>
                            </div>
                            {item.variants && (
                              <ul className="dish-variants" aria-label={`${item.name} options`}>
                                {item.variants.map((variant) => (
                                  <li key={variant.label}>
                                    {variant.label} <span>{variant.price}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                            {(item.description || item.note) && (
                              <p className="dish-description">
                                {item.description}
                                {item.description && item.note ? " " : ""}
                                {item.note && <span className="dish-note">{item.note}</span>}
                              </p>
                            )}
                          </li>
                        ))}
                      </ul>
                      {section.note && <p className="dish-section-note">{section.note}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="menu-close container" aria-labelledby="menu-close-title">
        <TopiBand />
        <h2 id="menu-close-title">Hungry yet? We’re two floors up.</h2>
        <p className="menu-legend">
          <HeartIcon /> marks dishes guests mention in their reviews.
        </p>
        {menuMeta.priceNote && <p className="menu-price-note">{menuMeta.priceNote}</p>}
        <div className="hero-actions">
          <a className="button button-primary" href={directionsUrl} target="_blank" rel="noreferrer">
            Get directions
          </a>
          <a className="button button-quiet" href={business.phoneHref}>
            <PhoneIcon /> Call to book a table
          </a>
        </div>
      </section>
    </main>
  );
}
