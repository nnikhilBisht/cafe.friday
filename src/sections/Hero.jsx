import React, { useEffect, useState } from "react";
import HeroScene from "../components/HeroScene";
import { HillsBand } from "../components/Pahari";
import { directionsUrl, openStatus } from "../business";

export default function Hero() {
  const [status, setStatus] = useState(null);
  useEffect(() => {
    const update = () => setStatus(openStatus());
    update();
    const timer = window.setInterval(update, 60000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <HillsBand />
      <HeroScene />
      <div className="hero-copy container">
        <h1 className="hero-title" id="hero-title">
          <span className="line">
            <span>Friday,</span>
          </span>
          <span className="line">
            <span>every day.</span>
          </span>
        </h1>
        <p className="hero-lede">
          A 100% vegetarian cafe two floors above Mall Road, Solan. Coffee and
          Biscoff shakes, pizza and pasta, momos, tandoori and continental plates.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="./menu.html">
            See the menu
          </a>
          <a className="button button-quiet" href={directionsUrl} target="_blank" rel="noreferrer">
            Get directions
          </a>
        </div>
        <p className={status?.open ? "hero-status is-open" : "hero-status"}>
          <span className="status-dot" aria-hidden="true" />
          {status ? status.label : "Open every day, 10:30 am to 10:30 pm"}
        </p>
      </div>
    </section>
  );
}
