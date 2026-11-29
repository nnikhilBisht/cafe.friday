import React, { useId } from "react";

// Pahari motifs drawn for Cafe Friday: a band after the woven border of a
// Himachali topi, deodar forest, and slate-roofed hill houses.

const palette = {
  plum: "#3a1f3f",
  deep: "#1d0f1d",
  brass: "#d9ae5b",
  rose: "#f4b3c2",
  heart: "#ef3434",
  jade: "#2f7a64",
  saffron: "#e0952e",
  milk: "#fbf3ea",
};

export function TopiBand({ className = "" }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={`topi-band ${className}`} aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <pattern id={`topi-${id}`} width="96" height="28" patternUnits="userSpaceOnUse">
          <rect width="96" height="28" fill={palette.plum} />
          <rect width="96" height="3" fill={palette.brass} />
          <rect y="25" width="96" height="3" fill={palette.brass} />
          <rect y="5" width="96" height="1.5" fill={palette.rose} />
          <rect y="21.5" width="96" height="1.5" fill={palette.rose} />
          <path d="M24 7.5l6.5 6.5-6.5 6.5-6.5-6.5z" fill={palette.heart} />
          <path d="M24 10.5l3.5 3.5-3.5 3.5-3.5-3.5z" fill={palette.brass} />
          <path d="M72 7.5l6.5 6.5-6.5 6.5-6.5-6.5z" fill={palette.jade} />
          <path d="M72 10.5l3.5 3.5-3.5 3.5-3.5-3.5z" fill={palette.saffron} />
          <path d="M41 9.5l6 4.5-6 4.5zM55 9.5l-6 4.5 6 4.5z" fill={palette.saffron} />
          <path d="M89 9.5l6 4.5-6 4.5zM7 9.5l-6 4.5 6 4.5z" fill={palette.rose} />
          <rect x="47" y="12.5" width="2" height="3" fill={palette.milk} />
          <rect x="-1" y="12.5" width="2" height="3" fill={palette.milk} />
          <rect x="95" y="12.5" width="2" height="3" fill={palette.milk} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#topi-${id})`} />
    </svg>
  );
}

// One deodar: tiers of drooping boughs narrowing to a spire.
export function deodarPath(x, base, height) {
  const tiers = 6;
  const tierHeight = height / (tiers + 1);
  let path = `M${x - 1.5} ${base}h3v${-tierHeight}h-3z`;
  for (let i = 0; i < tiers; i += 1) {
    const y = base - tierHeight * (i + 0.7);
    const half = height * 0.26 * (1 - i / (tiers + 0.5));
    path += `M${(x - half).toFixed(1)} ${y.toFixed(1)}q${(half * 0.55).toFixed(1)} ${(-tierHeight * 0.7).toFixed(1)} ${half.toFixed(1)} ${(-tierHeight * 1.6).toFixed(1)}q${(half * 0.45).toFixed(1)} ${(tierHeight * 0.9).toFixed(1)} ${half.toFixed(1)} ${(tierHeight * 1.6).toFixed(1)}q${(-half).toFixed(1)} ${(-tierHeight * 0.35).toFixed(1)} ${(-half * 2).toFixed(1)} 0z`;
  }
  return `${path}M${x} ${(base - height).toFixed(1)}l-2.5 ${tierHeight.toFixed(1)}h5z`;
}

export function deodarForest(count, { from, to, base, minHeight, maxHeight, seed = 1, wobble = 14 }) {
  let path = "";
  for (let i = 0; i < count; i += 1) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const jitter = ((i * 37 + seed * 11) % 17) - 8;
    const x = from + (to - from) * t + jitter;
    const height = minHeight + ((i * 53 + seed * 7) % 100) / 100 * (maxHeight - minHeight);
    const y = base + (((i * 29 + seed * 5) % wobble) - wobble / 2);
    path += deodarPath(x, y, height);
  }
  return path;
}

// A Kath-Kuni house: stone-and-timber walls, steep slate roof, one lit window.
export function HillHouse({ x, y, scale = 1, lit = true }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-26 0V-30h52V0z" fill="#4d3346" />
      <path d="M-26-8h52M-26-16h52M-26-24h52" stroke="#6e4d62" strokeWidth="2" />
      <path d="M-34-28L0-50 34-28z" fill="#5b6b82" />
      <path d="M-34-28L0-50 34-28" fill="none" stroke="#8494ab" strokeWidth="2" />
      <path d="M-22-30h44" stroke="#3a2a38" strokeWidth="3" />
      <rect x="-6" y="-22" width="12" height="12" rx="1" fill={lit ? "#ffd27a" : "#3a2a38"} />
    </g>
  );
}

// Layered ridges for the bottom of the hero. Layers drift at different speeds.
export function HillsBand() {
  return (
    <svg className="hills-band" viewBox="0 0 1600 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g data-hills-speed="0.12">
        <path d="M0 170c140-60 260-90 400-50s240-80 400-70 260 90 420 60 260-60 380-40v290H0z" fill="#4a2f58" opacity="0.65" />
        <path d={deodarForest(16, { from: 980, to: 1560, base: 170, minHeight: 34, maxHeight: 58, seed: 3 })} fill="#432a50" opacity="0.8" />
      </g>
      <g data-hills-speed="0.22">
        <path d="M0 240c180-50 330-60 520-20s320-70 520-50 360 70 560 30v210H0z" fill="#3b2448" />
        <path d={deodarForest(22, { from: 20, to: 760, base: 238, minHeight: 40, maxHeight: 76, seed: 7 })} fill="#331e40" />
        <HillHouse x={880} y={236} scale={0.7} />
        <HillHouse x={1290} y={214} scale={0.55} />
        <HillHouse x={1180} y={222} scale={0.5} lit={false} />
      </g>
      <g data-hills-speed="0.34">
        <path d="M0 300c220-30 420-40 640-10s420-30 620-20 240 20 340 10v80H0z" fill="#2b1630" />
        <path d={deodarForest(10, { from: 1160, to: 1590, base: 304, minHeight: 60, maxHeight: 110, seed: 11, wobble: 8 })} fill="#2b1630" />
      </g>
    </svg>
  );
}
