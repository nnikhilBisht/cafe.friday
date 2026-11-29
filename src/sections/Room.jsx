import React from "react";
import { Ornament, RoomScene } from "../components/Illustrations";
import { business } from "../business";
import { photoFor } from "../data/photos";

const roomPhotos = ["antique-telephone", "dining-hall", "gramophone", "feel-the-vibes-counter", "clock-gramophone-corner", "balcony-night-mall-road"];

const facts = [
  "100% vegetarian",
  "Wi-Fi",
  "Outdoor seating",
  "Card payments",
  "Takeaway and delivery",
  "Table booking",
  "No alcohol served",
];

export default function Room() {
  return (
    <section className="room" id="room" aria-labelledby="room-title">
      <div className="room-art-wrap">
        <RoomScene />
      </div>
      <div className="container room-body">
        <Ornament />
        <div className="room-grid">
          <div>
            <h2 id="room-title">A Victorian room above Mall Road.</h2>
            <p>
              Teal panelling and floral wallpaper, velvet chairs on a chevron
              floor, a red phone booth by the door, an antique wall telephone
              and a gramophone. Guests call it Victorian and say every corner
              is worth a photo.
            </p>
            <p className="art-note">
              The drawing is an artist’s take; the photos below are the real
              room. More on Instagram at{" "}
              <a href={business.instagramUrl} target="_blank" rel="noreferrer">
                {business.instagramHandle}
              </a>
              .
            </p>
          </div>
          <ul className="facts" aria-label="At the cafe">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="room-photos" role="list" aria-label="Photos of the room">
        {roomPhotos.map((slug, index) => {
          const photo = photoFor(slug);
          return (
            <figure className="room-photo" role="listitem" key={slug} data-room-photo={index % 2 ? "down" : "up"}>
              <img src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" />
            </figure>
          );
        })}
      </div>
    </section>
  );
}
