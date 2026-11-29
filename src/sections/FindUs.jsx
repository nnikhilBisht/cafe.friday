import React from "react";
import { BuildingArt, Ornament } from "../components/Illustrations";
import { CameraIcon, PhoneIcon, PinIcon } from "../components/Icons";
import { business, directionsUrl } from "../business";
import { photoFor } from "../data/photos";

const route = [
  { title: "Head to Mall Road, Solan.", text: "Solan’s main shopping street, in the middle of town." },
  { title: "Find Chanakya.", text: "Look for the New Chanakya Bakers & Sweets sign. Cafe Friday is in the same building, upstairs.", photo: "exterior-night" },
  { title: "Go up to the 2nd floor.", text: "Look for the round blue Cafe Friday sign and the red phone booth at the door.", photo: "entrance-sign-phone-booth" },
];

function StepPhoto({ id }) {
  const photo = photoFor(id);
  if (!photo) return null;
  return (
    <figure className="step-photo">
      <img src={photo.src} srcSet={photo.srcSet} sizes="(min-width: 900px) 520px, 90vw" width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" />
      {photo.credit.author !== "Cafe Friday" && (
        <figcaption>Photo: {photo.credit.author}, {photo.credit.license}</figcaption>
      )}
    </figure>
  );
}

export default function FindUs() {
  return (
    <section className="find" id="find" aria-labelledby="find-title">
      <div className="container">
        <Ornament />
      </div>
      <div className="container find-grid">
        <div className="find-copy">
          <h2 id="find-title">We’re on the 2nd floor, above Chanakya.</h2>
          <ol className="route-steps">
            {route.map((step, index) => (
              <li key={step.title}>
                <span className="route-number" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  {step.photo && <StepPhoto id={step.photo} />}
                </div>
              </li>
            ))}
          </ol>
          <dl className="visit-details">
            <div>
              <dt>Address</dt>
              <dd>
                {business.address.map((lineText) => (
                  <span key={lineText}>{lineText}</span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>Every day, {business.hoursLabel}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={business.phoneHref}>{business.phoneDisplay}</a>
              </dd>
            </div>
          </dl>
          <div className="find-actions">
            <a className="button button-primary" href={directionsUrl} target="_blank" rel="noreferrer">
              <PinIcon /> Get directions
            </a>
            <a className="button button-quiet" href={business.phoneHref}>
              <PhoneIcon /> Call the cafe
            </a>
            <a className="button button-quiet" href={business.instagramUrl} target="_blank" rel="noreferrer">
              <CameraIcon /> Instagram
            </a>
          </div>
          <p className="parking-note">There’s no parking at the cafe itself.</p>
        </div>
        <div className="find-art">
          <BuildingArt />
        </div>
      </div>
    </section>
  );
}
