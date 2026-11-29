import React from "react";
import { Ornament } from "../components/Illustrations";
import { reviews } from "../data/reviews";
import { business, mapsUrl } from "../business";

function ReviewRow({ items, reverse }) {
  // The list renders twice so the drift can loop; the copy is hidden from assistive tech.
  return (
    <div className={reverse ? "review-row is-reverse" : "review-row"}>
      <div className="review-track">
        {[0, 1].map((copy) => (
          <ul className="review-list" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
            {items.map((review) => (
              <li className="review-card" key={review.quote}>
                <figure>
                  <blockquote>
                    <p>{review.quote}</p>
                  </blockquote>
                  <figcaption>{review.name}, Google review</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="container reviews-head">
        <Ornament />
        <h2 id="reviews-title">
          Rated {business.googleRating} on Google by {business.googleReviews} guests.
        </h2>
        <a className="text-link" href={mapsUrl} target="_blank" rel="noreferrer">
          Read the reviews on Google
        </a>
      </div>
      <ReviewRow items={reviews.slice(0, 4)} />
      <ReviewRow items={reviews.slice(4)} reverse />
    </section>
  );
}
