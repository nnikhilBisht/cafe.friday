import React from "react";
import { photoFor } from "../data/photos";

// The town around the cafe: a real Solan photograph, and the same hills as a
// Pahari painter saw them two centuries ago.
export default function Solan() {
  const hills = photoFor("solan-hills");
  const miniature = photoFor("pahari-miniature");
  return (
    <section className="solan" aria-labelledby="solan-title">
      <div className="solan-photo">
        <img src={hills.src} srcSet={hills.srcSet} sizes="100vw" width={hills.width} height={hills.height} alt={hills.alt} loading="lazy" />
        <p className="photo-credit">
          Photo: {hills.credit.author}, {hills.credit.license}
        </p>
      </div>
      <div className="container solan-body">
        <figure className="miniature">
          <div className="miniature-frame">
            <img src={miniature.src} srcSet={miniature.srcSet} sizes="(min-width: 900px) 360px, 70vw" width={miniature.width} height={miniature.height} alt={miniature.alt} loading="lazy" />
          </div>
          <figcaption>{miniature.caption}</figcaption>
        </figure>
        <div className="solan-copy">
          <h2 id="solan-title">Up in the hills of Solan.</h2>
          <p>
            Solan sits in the lower Himalaya between Chandigarh and Shimla, its
            ridges thick with pine and deodar. Cafe Friday is in the middle of
            town, two floors above Mall Road.
          </p>
          <p>
            The hills have been painted for centuries. Pahari artists of the
            1790s set their love stories under the same monsoon skies.
          </p>
        </div>
      </div>
    </section>
  );
}
