import React from "react";
import { HeartIcon } from "../components/Icons";
import { marqueeDishes } from "../data/menu";

// Decorative: every dish here is also listed in the menu section.
export default function Marquee() {
  const items = [...marqueeDishes, ...marqueeDishes];
  return (
    <div className="marquee" aria-hidden="true">
      <ul className="marquee-track">
        {items.map((dish, index) => (
          <li key={index}>
            {dish}
            <HeartIcon />
          </li>
        ))}
      </ul>
    </div>
  );
}
