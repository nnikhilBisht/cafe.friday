import React from "react";
import { Ornament } from "../components/Illustrations";
import { photoFor } from "../data/photos";

// The cafe's own photos, in three columns that drift at different speeds.
const columns = [
  { speed: "-0.08", photos: ["pizza-balcony-sign", "noodles", "beetroot-salad"] },
  { speed: "0.06", photos: ["dal-mall-road", "waffle-strawberries", "wraps-dips"] },
  { speed: "-0.12", photos: ["caesar-salad-balcony", "nutella-blueberry-cake", "wrap-nachos"] },
];

export default function Gallery() {
  return (
    <section className="gallery" aria-labelledby="gallery-title">
      <div className="container gallery-head">
        <Ornament />
        <h2 id="gallery-title">Dinner two floors above Mall Road.</h2>
        <p>
          The balcony looks straight down on the Mall, and the sign glows over
          it after dark. These are the cafe’s own photos, taken right here.
        </p>
      </div>
      <div className="container gallery-grid">
        {columns.map((column) => (
          <div className="gallery-col" data-gallery-speed={column.speed} key={column.speed}>
            {column.photos.map((slug) => {
              const photo = photoFor(slug);
              return (
                <figure className="gallery-card" key={slug}>
                  <img
                    src={photo.src}
                    srcSet={photo.srcSet}
                    sizes="(min-width: 900px) 30vw, 50vw"
                    width={photo.width}
                    height={photo.height}
                    alt={photo.alt}
                    loading="lazy"
                  />
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
