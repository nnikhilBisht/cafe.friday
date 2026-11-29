import React from "react";
import { DishIllustration, Ornament } from "../components/Illustrations";
import { menuStages } from "../data/menu";
import { business } from "../business";
import { photoFor } from "../data/photos";

export default function Menu() {
  return (
    <section className="menu" id="menu" aria-labelledby="menu-title">
      <div className="container menu-head">
        <Ornament />
        <h2 id="menu-title">Biscoff shakes to tandoori, all vegetarian.</h2>
        <p>
          The kitchen cooks Italian, Chinese, North Indian and Continental, with
          coffee and desserts all day. These are the dishes guests mention most.
        </p>
      </div>
      <div className="menu-stage">
        <div className="menu-stepper" role="group" aria-label="Jump to a part of the menu">
          {menuStages.map((stage, index) => (
            <React.Fragment key={stage.id}>
              {index > 0 && (
                <span className="step-line" aria-hidden="true">
                  <span className="step-fill" />
                </span>
              )}
              <button className="step" type="button" data-step={index}>
                <span className="step-dot" aria-hidden="true" />
                {stage.tab}
              </button>
            </React.Fragment>
          ))}
        </div>
        <div className="menu-track">
          {menuStages.map((stage) => (
            <article
              className="menu-panel"
              key={stage.id}
              style={{ "--panel": stage.colour }}
              aria-labelledby={`dish-${stage.id}`}
            >
              <div className="menu-art">
                <DishIllustration id={stage.id} label={`Illustration: ${stage.dishes.join(", ")}`} />
                {photoFor(`rail-${stage.id}`) && (
                  <figure className="rail-photo" data-depth="1.4">
                    <img
                      src={photoFor(`rail-${stage.id}`).src}
                      srcSet={photoFor(`rail-${stage.id}`).srcSet}
                      sizes="200px"
                      width={photoFor(`rail-${stage.id}`).width}
                      height={photoFor(`rail-${stage.id}`).height}
                      alt={photoFor(`rail-${stage.id}`).alt}
                      loading="lazy"
                    />
                  </figure>
                )}
              </div>
              <div className="menu-copy">
                <h3 id={`dish-${stage.id}`}>{stage.title}</h3>
                <p>{stage.text}</p>
                <ul className="dish-list">
                  {stage.dishes.map((dish) => (
                    <li key={dish}>{dish}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="container menu-more">
        <a className="button button-primary" href="./menu.html">
          See the full menu
        </a>
        <p className="menu-note">
          Questions about a dish? Call <a href={business.phoneHref}>{business.phoneDisplay}</a>.
        </p>
      </div>
    </section>
  );
}
