import React, { useEffect, useState } from "react";
import { PhoneIcon } from "./Icons";
import { TopiBand } from "./Pahari";
import { business } from "../business";
import { creditedPhotos } from "../data/photos";

// Shared header and footer. Links are page-relative so they work from
// both the home page and the menu page.
export const navigation = [
  { id: "menu", href: "./menu.html", label: "Menu" },
  { id: "room", href: "./#room", label: "The room" },
  { id: "reviews", href: "./#reviews", label: "Reviews" },
  { id: "find", href: "./#find", label: "Find us" },
];

function Wordmark({ href, size = 44 }) {
  return (
    <a className="wordmark" href={href} aria-label="Cafe Friday home">
      <img className="logo-badge" src="./brand/cafe-friday-logo-192.png" width={size} height={size} alt="" />
      <span className="wordmark-text" aria-hidden="true">
        <span className="wordmark-cafe">Cafe</span>
        <span className="wordmark-friday">Friday</span>
      </span>
    </a>
  );
}

export function SiteHeader({ current, homeHref = "./" }) {
  const [navOpen, setNavOpen] = useState(false);
  useEffect(() => {
    if (!navOpen) return undefined;
    const close = (event) => event.key === "Escape" && setNavOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [navOpen]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header" id="top">
        <Wordmark href={homeHref} />
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={navOpen}
          aria-controls="site-nav"
          aria-label={navOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setNavOpen(!navOpen)}
        >
          <span aria-hidden="true" />
        </button>
        <nav
          id="site-nav"
          className={navOpen ? "site-nav is-open" : "site-nav"}
          aria-label="Main navigation"
          onClick={(event) => event.target.closest("a") && setNavOpen(false)}
        >
          {navigation.map((item) => (
            <a key={item.id} href={item.href} aria-current={current === item.id ? "page" : undefined}>
              {item.label}
            </a>
          ))}
          <a className="header-call" href={business.phoneHref}>
            <PhoneIcon /> Call
          </a>
        </nav>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <TopiBand />
      <div className="container footer-grid">
        <div>
          <img className="footer-logo" src="./brand/cafe-friday-logo-512.png" width="132" height="132" alt="Cafe Friday logo: a Victorian badge reading Cafe Friday, Authentic Taste" />
          <p className="footer-hindi" lang="hi">
            हर दिन शुक्रवार
          </p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {navigation.map((item) => (
            <a key={item.id} href={item.href}>
              {item.label}
            </a>
          ))}
          <a href={business.instagramUrl} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </nav>
        <div className="footer-small">
          <p>{business.address.join(", ")}</p>
          <details className="credits">
            <summary>Photo credits</summary>
            <ul>
              <li>Logo: Cafe Friday, used with permission.</li>
              {creditedPhotos().map((credit) => (
                <li key={credit.id}>
                  <a href={credit.sourceUrl} target="_blank" rel="noreferrer">
                    {credit.title}
                  </a>{" "}
                  by {credit.author},{" "}
                  <a href={credit.licenseUrl} target="_blank" rel="noreferrer">
                    {credit.license}
                  </a>
                  {credit.note ? ` (${credit.note})` : ""}.
                </li>
              ))}
              <li>Illustrations and 3D scenes drawn for this site.</li>
            </ul>
          </details>
        </div>
      </div>
    </footer>
  );
}
