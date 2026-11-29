import React from "react";
import { HillHouse, deodarForest } from "./Pahari";

// Shared line-art language: milk-coloured strokes, tinted fills, brass and rose
// accents. Layers marked data-depth drift at different speeds while scrolling.
const line = {
  stroke: "#fbf3ea",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const tint = "rgba(251, 243, 234, 0.14)";
const brass = "#d9ae5b";
const rose = "#f4b3c2";
const heart = "#ef3434";

// A lace doily edge: the Victorian table setting under every dish.
function doilyPath(cx, cy, radius, count, bump) {
  let path = "";
  for (let i = 0; i < count; i += 1) {
    const a0 = (i / count) * Math.PI * 2;
    const a1 = ((i + 1) / count) * Math.PI * 2;
    const am = (a0 + a1) / 2;
    const p0 = [cx + radius * Math.cos(a0), cy + radius * Math.sin(a0)];
    const p1 = [cx + radius * Math.cos(a1), cy + radius * Math.sin(a1)];
    const c = [cx + (radius + bump) * Math.cos(am), cy + (radius + bump) * Math.sin(am)];
    path += `${i === 0 ? `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)}` : ""}Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`;
  }
  return `${path}Z`;
}

function Doily() {
  return (
    <g data-depth="0.15">
      <path d={doilyPath(160, 170, 128, 28, 14)} fill="rgba(251, 243, 234, 0.08)" stroke={brass} strokeWidth="2" />
      <circle cx="160" cy="170" r="104" fill="none" stroke={brass} strokeWidth="1.5" strokeDasharray="2 7" strokeLinecap="round" />
      <path d={doilyPath(160, 170, 80, 18, 8)} fill="none" stroke="rgba(217, 174, 91, 0.6)" strokeWidth="1.5" />
    </g>
  );
}

function HeartMark({ x, y, size = 1, fill = heart }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${size})`}
      d="M0 6C-3-1-12 0-10 7c1 4 6 8 10 11 4-3 9-7 10-11 2-7-7-8-10-1z"
      fill={fill}
    />
  );
}

function CoffeeArt() {
  return (
    <>
      <Doily />
      <g data-depth="0.45">
        <ellipse cx="150" cy="232" rx="84" ry="18" fill={tint} {...line} />
        <path d="M86 150h128c-2 52-26 82-64 82s-62-30-64-82z" fill="#fbf3ea" fillOpacity="0.92" {...line} />
        <path d="M212 166c26-6 34 26 6 34" fill="none" {...line} strokeWidth="6" stroke="#fbf3ea" />
        <ellipse cx="150" cy="150" rx="64" ry="13" fill="#7a4528" {...line} />
        <HeartMark x={150} y={142} size={0.75} fill="#f6e4cc" />
        <path d="M92 184h116" stroke={rose} strokeWidth="5" />
        <path d="M95 194h110" stroke={brass} strokeWidth="1.5" />
        <path className="art-steam" d="M132 128c-10-14 10-20 0-36M154 124c-10-14 10-20 0-36M176 128c-10-14 10-20 0-36" fill="none" {...line} strokeOpacity="0.7" />
      </g>
      <g data-depth="0.9">
        <path d="M232 120h46l-6 128h-34z" fill="rgba(251, 243, 234, 0.18)" {...line} />
        <path d="M236 150h38l-4 94h-30z" fill="#c58a50" />
        <path d="M228 120c2-16 14-24 27-24s25 8 27 24z" fill="#fff4e6" {...line} />
        <path d="M262 98l20-44" stroke={heart} strokeWidth="6" strokeLinecap="round" />
        <rect x="240" y="80" width="24" height="18" rx="3" transform="rotate(-20 252 89)" fill="#b8733a" />
        <path d="M30 256l70-30 18 38z" fill="#dc9d50" {...line} />
        <path d="M52 250l52-22M64 262l40-18M66 236l12 28M86 228l12 28" stroke="#9a5f26" strokeWidth="2" />
        <circle cx="96" cy="222" r="15" fill={rose} {...line} />
      </g>
    </>
  );
}

function ItalianArt() {
  const slices = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2;
    return `M160 160L${(160 + 92 * Math.cos(a)).toFixed(1)} ${(160 + 92 * Math.sin(a)).toFixed(1)}`;
  }).join("");
  return (
    <>
      <Doily />
      <g data-depth="0.45">
        <circle cx="160" cy="160" r="100" fill="#c98a45" {...line} />
        <circle cx="160" cy="160" r="86" fill="#f2c14e" />
        <path d={slices} stroke="#c98a45" strokeWidth="2.5" />
        {[
          [130, 120], [190, 130], [120, 180], [175, 195], [205, 165], [150, 150], [145, 215],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="11" fill="#d2452f" />
        ))}
        {[
          [160, 110], [118, 150], [196, 196], [210, 135], [138, 200],
        ].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x - 7} ${y}q7-9 14 0`} stroke="#3f8f4a" strokeWidth="5" strokeLinecap="round" fill="none" />
        ))}
        {[
          [178, 145], [128, 210], [100, 160],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="none" stroke="#2b1d1a" strokeWidth="3" />
        ))}
      </g>
      <g data-depth="0.9">
        <path d="M196 236h104c0 30-22 48-52 48s-52-18-52-48z" fill="#fbf3ea" fillOpacity="0.92" {...line} />
        <ellipse cx="248" cy="236" rx="52" ry="10" fill="#f6e2b4" {...line} />
        <path d="M218 234c8-8 14 6 22-2s14 6 22-2 12 4 18-2" stroke="#d9b56a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M286 200l-24 40M292 204l-24 40" fill="none" {...line} stroke={brass} strokeWidth="3" />
        <path d="M24 250c4-14 22-22 44-18l30 6c10 2 12 16 2 20l-30 10c-22 6-42-2-46-18z" fill="#e4b064" {...line} />
        <path d="M40 248c10-6 26-6 46 0" stroke="#3f8f4a" strokeWidth="3" strokeDasharray="3 6" strokeLinecap="round" fill="none" />
      </g>
    </>
  );
}

function MomoArt() {
  const momo = (x, y, s) => (
    <g transform={`translate(${x} ${y}) scale(${s})`} key={`${x}-${y}`}>
      <path d="M-30 10c0-22 14-40 30-44 16 4 30 22 30 44 0 8-14 12-30 12s-30-4-30-12z" fill="#f6ecdc" {...line} />
      <path d="M0-34c-6 10-10 22-10 38M0-34c6 10 10 22 10 38M0-34v40M-6-30c-12 8-18 20-20 34M6-30c12 8 18 20 20 34" stroke="#cdbfa8" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <>
      <Doily />
      <g data-depth="0.45">
        <ellipse cx="160" cy="196" rx="110" ry="34" fill="#c9a26a" {...line} />
        <path d="M50 196v34c0 18 50 34 110 34s110-16 110-34v-34" fill="#b38a54" {...line} />
        <path d="M60 220c30 14 170 14 200 0M60 238c30 14 170 14 200 0" stroke="#8d6a3c" strokeWidth="2" fill="none" />
        <ellipse cx="160" cy="194" rx="96" ry="26" fill="#e9d6b0" />
        {momo(118, 178, 1)}
        {momo(200, 178, 1)}
        {momo(160, 192, 1.1)}
        <path className="art-steam" d="M120 120c-10-14 10-20 0-36M160 112c-10-14 10-20 0-36M200 120c-10-14 10-20 0-36" fill="none" {...line} strokeOpacity="0.7" />
      </g>
      <g data-depth="0.9">
        <path d="M222 262h82c0 24-18 40-41 40s-41-16-41-40z" fill="#fbf3ea" fillOpacity="0.92" {...line} />
        <ellipse cx="263" cy="262" rx="41" ry="9" fill="#d98a3a" {...line} />
        <circle cx="252" cy="261" r="3" fill="#3f8f4a" />
        <circle cx="272" cy="263" r="3" fill="#3f8f4a" />
        <path d="M24 300l84-56M34 306l84-56" stroke={brass} strokeWidth="5" strokeLinecap="round" />
        <circle cx="60" cy="268" r="18" fill="#c9302c" {...line} />
      </g>
    </>
  );
}

function TandoorArt() {
  return (
    <>
      <Doily />
      <g data-depth="0.45">
        <path d="M94 150c-10 0-14 14-4 18l4 2c-2 46 26 74 66 74s68-28 66-74l4-2c10-4 6-18-4-18z" fill="#b8733a" {...line} />
        <ellipse cx="160" cy="152" rx="66" ry="14" fill="#d2622a" {...line} />
        <path d="M100 196c40 12 80 12 120 0" stroke={brass} strokeWidth="3" fill="none" />
        <path d="M108 210c34 10 70 10 104 0" stroke={brass} strokeWidth="1.5" strokeDasharray="2 6" strokeLinecap="round" fill="none" />
        <path d="M142 146c4 6 12 6 16 0M164 150c4 6 12 6 16 0" stroke="#fbf3ea" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path className="art-steam" d="M132 128c-10-14 10-20 0-36M160 120c-10-14 10-20 0-36M188 128c-10-14 10-20 0-36" fill="none" {...line} strokeOpacity="0.7" />
      </g>
      <g data-depth="0.9">
        <path d="M20 292L300 214" stroke={brass} strokeWidth="4" strokeLinecap="round" />
        {[
          [70, 278, "#e08a3c"], [112, 266, "#d2452f"], [154, 254, "#f3d9a6"], [196, 243, "#e08a3c"], [238, 231, "#3f8f4a"],
        ].map(([x, y, colour]) => (
          <rect key={x} x={x - 16} y={y - 16} width="32" height="32" rx="7" transform={`rotate(-15 ${x} ${y})`} fill={colour} {...line} />
        ))}
        <circle cx="290" cy="270" r="22" fill="#fbf3ea" fillOpacity="0.92" {...line} />
        <circle cx="290" cy="268" r="15" fill="#5a9a4a" />
        <path d="M30 228c10-12 30-12 40 0-10 4-30 4-40 0z" fill="#f2d24e" {...line} />
      </g>
    </>
  );
}

function ContinentalArt() {
  return (
    <>
      <Doily />
      <g data-depth="0.45">
        <path d="M70 160h180c0 50-40 84-90 84s-90-34-90-84z" fill="#fbf3ea" fillOpacity="0.92" {...line} />
        <ellipse cx="160" cy="160" rx="90" ry="20" fill="#e9d29a" {...line} />
        {Array.from({ length: 34 }, (_, i) => {
          const x = 90 + ((i * 37) % 140);
          const y = 150 + ((i * 13) % 20);
          return <circle key={i} cx={x} cy={y} r="2.4" fill="#c79a4a" />;
        })}
        <path d="M110 150c6-22 30-24 36-4-12 8-26 10-36 4z" fill="#5a9a4a" {...line} strokeWidth="2" />
        <path d="M170 154c8-20 32-18 34 2-12 6-24 6-34-2z" fill="#79b06a" {...line} strokeWidth="2" />
        <circle cx="150" cy="160" r="8" fill="#d2452f" />
        <circle cx="196" cy="150" r="7" fill="#d2452f" />
        <circle cx="128" cy="166" r="6" fill="#f2d24e" />
      </g>
      <g data-depth="0.9">
        <path d="M240 300l-26-80h76l-26 80z" fill={rose} {...line} />
        {[222, 234, 246, 258, 270, 282].map((x, i) => (
          <rect key={x} x={x - 4} y={186 - (i % 3) * 10} width="9" height="46" rx="2" transform={`rotate(${(i - 2.5) * 4} ${x} 220)`} fill="#f2c14e" {...line} strokeWidth="2" />
        ))}
        <path d="M216 232h72" stroke="#fbf3ea" strokeWidth="2.5" />
        <HeartMark x={252} y={252} size={1} />
        <path d="M36 284c0-26 20-40 44-40s44 14 44 40z" fill="#79b06a" {...line} />
        <path d="M58 266c8-6 16-6 22 0M82 258c8-6 16-6 22 0" stroke="#fbf3ea" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    </>
  );
}

function DrinksArt() {
  return (
    <>
      <Doily />
      <g data-depth="0.45">
        <path d="M112 96h76l-10 150h-56z" fill="rgba(251, 243, 234, 0.18)" {...line} />
        <path d="M116 130h68l-8 112h-52z" fill="#f08a4b" />
        <path d="M116 130h68l-2 26h-64z" fill="#f7b267" />
        <circle cx="134" cy="182" r="7" fill="#fbf3ea" fillOpacity="0.5" />
        <circle cx="160" cy="206" r="5" fill="#fbf3ea" fillOpacity="0.5" />
        <circle cx="150" cy="160" r="4" fill="#fbf3ea" fillOpacity="0.5" />
        <path d="M168 96l26-52" stroke={heart} strokeWidth="6" strokeLinecap="round" />
        <circle cx="188" cy="104" r="22" fill="#f2d24e" {...line} />
        <path d="M188 84v40M168 104h40M174 90l28 28M202 90l-28 28" stroke="#e0b52e" strokeWidth="2" />
        <path d="M120 98c4-14 14-18 22-12-4 10-12 14-22 12z" fill="#5a9a4a" />
      </g>
      <g data-depth="0.9">
        <path d="M214 160h56l-6 100h-44z" fill="rgba(251, 243, 234, 0.18)" {...line} />
        <path d="M218 186h48l-5 70h-38z" fill="#7a4528" />
        <path d="M210 160c4-18 18-26 32-26s28 8 32 26z" fill="#fff4e6" {...line} />
        <path d="M228 150c8-6 20-6 28 0" stroke="#b8733a" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M60 256h56l-4 26H64z" fill="#fbf3ea" fillOpacity="0.92" {...line} />
        <path d="M70 250c0-12 6-18 18-18s18 6 18 18" fill="none" {...line} />
        <path d="M80 244c-4-8 4-12 0-20M96 244c-4-8 4-12 0-20" fill="none" {...line} strokeOpacity="0.7" />
      </g>
    </>
  );
}

function DessertArt() {
  return (
    <>
      <Doily />
      <g data-depth="0.45">
        <ellipse cx="160" cy="236" rx="96" ry="16" fill="#fbf3ea" fillOpacity="0.92" {...line} />
        <path d="M84 206h152v22H84z" fill="#d18f45" {...line} />
        <path d="M92 184h136v22H92z" fill="#dc9d50" {...line} />
        <path d="M108 184v44M128 184v44M148 184v44M168 184v44M188 184v44M208 184v44M92 206h136" stroke="#9a5f26" strokeWidth="2" />
        <circle cx="132" cy="164" r="26" fill={rose} {...line} />
        <circle cx="180" cy="168" r="22" fill="#fbefd9" {...line} />
        <path d="M110 186c10 8 20-4 30 6s20-6 30 2 20-4 28 4" stroke="#6b3a1e" strokeWidth="5" strokeLinecap="round" fill="none" />
        <circle cx="156" cy="138" r="9" fill={heart} />
        <path d="M156 129c2-8 8-12 14-12" stroke="#5a9a4a" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
      <g data-depth="0.9">
        <path d="M232 250l40-20 30 14-40 22z" fill="#5a3020" {...line} />
        <path d="M232 250v22l30 16v-22zM262 266v22l40-22v-22z" fill="#6b3a24" {...line} />
        <path d="M244 240c8-4 18-2 22 4" stroke="#fbf3ea" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M30 270c10-24 46-24 56 0z" fill="#f2c14e" {...line} />
        <path d="M40 270h36l-18 30z" fill="#d9a35a" {...line} />
      </g>
    </>
  );
}

function SandwichArt() {
  return (
    <>
      <Doily />
      <g data-depth="0.45">
        <path d="M84 222l76-84 76 84z" fill="#f3dcae" {...line} />
        <path d="M92 214l68-74 68 74" fill="none" stroke="#c98a45" strokeWidth="6" />
        <path d="M98 226h124" stroke="#5a9a4a" strokeWidth="8" strokeLinecap="round" />
        <path d="M100 236h120" stroke="#d2452f" strokeWidth="7" strokeLinecap="round" />
        <path d="M100 246h120" stroke="#f2c14e" strokeWidth="6" strokeLinecap="round" />
        <path d="M84 252h152l-6 10H90z" fill="#f3dcae" {...line} />
        <path d="M160 126v-26" stroke={brass} strokeWidth="3" />
        <circle cx="160" cy="96" r="6" fill={heart} />
      </g>
      <g data-depth="0.9">
        <path d="M222 236c0-26 20-40 44-40s44 14 44 40z" fill="#e0a860" {...line} />
        <path d="M236 214h2M252 206h2M270 204h2M286 212h2" stroke="#fbf3ea" strokeWidth="3" strokeLinecap="round" />
        <path d="M220 242h92" stroke="#5a9a4a" strokeWidth="7" strokeLinecap="round" />
        <path d="M222 252h88" stroke="#8a4a2a" strokeWidth="10" strokeLinecap="round" />
        <path d="M222 264h88c0 10-8 16-20 16h-48c-12 0-20-6-20-16z" fill="#e0a860" {...line} />
        <path d="M28 290l18-60h40l18 60z" fill={rose} {...line} />
        {[42, 54, 66, 78].map((x, i) => (
          <rect key={x} x={x} y={208 - (i % 2) * 8} width="8" height="40" rx="2" fill="#f2c14e" {...line} strokeWidth="2" />
        ))}
      </g>
    </>
  );
}

function NoodleArt() {
  return (
    <>
      <Doily />
      <g data-depth="0.45">
        <path d="M74 168h172c0 50-38 82-86 82s-86-32-86-82z" fill="#fbf3ea" fillOpacity="0.92" {...line} />
        <ellipse cx="160" cy="168" rx="86" ry="18" fill="#e9c27a" {...line} />
        <path d="M96 166c12-12 22 8 34-4s22 8 34-4 22 8 34-4 18 6 26 0" stroke="#c9993f" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M104 172c12-10 22 6 34-4s22 6 34-4 22 6 34-4" stroke="#c9993f" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="128" cy="162" r="6" fill="#d2452f" />
        <circle cx="186" cy="160" r="6" fill="#3f8f4a" />
        <path d="M150 156l10-6 10 6" stroke="#f2d24e" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M196 80l-50 96M214 84l-58 92" stroke={brass} strokeWidth="5" strokeLinecap="round" />
        <path className="art-steam" d="M110 136c-10-14 10-20 0-36M134 130c-10-14 10-20 0-36" fill="none" {...line} strokeOpacity="0.7" />
      </g>
      <g data-depth="0.9">
        <path d="M232 276h68c0 18-14 28-34 28s-34-10-34-28z" fill="#fbf3ea" fillOpacity="0.92" {...line} />
        <ellipse cx="266" cy="276" rx="34" ry="8" fill="#8a3a2a" {...line} />
        <path d="M24 280c10-30 50-30 60 0z" fill="#f6ecdc" {...line} />
        <path d="M54 250c-4 10-6 20-6 30M54 250c4 10 6 20 6 30" stroke="#cdbfa8" strokeWidth="2" fill="none" />
      </g>
    </>
  );
}

function BreadArt() {
  return (
    <>
      <Doily />
      <g data-depth="0.45">
        <path d="M70 196c0 34 40 56 90 56s90-22 90-56z" fill="#b38a54" {...line} />
        <path d="M80 210c40 14 120 14 160 0M86 226c40 12 108 12 148 0" stroke="#8d6a3c" strokeWidth="2" fill="none" />
        <path d="M92 196c-6-40 30-70 66-60 40 10 60 34 54 60z" fill="#efc98a" {...line} />
        <circle cx="120" cy="164" r="7" fill="#c98a45" />
        <circle cx="152" cy="150" r="9" fill="#c98a45" />
        <circle cx="178" cy="172" r="6" fill="#c98a45" />
        <circle cx="140" cy="182" r="5" fill="#c98a45" />
        <path d="M110 150c4 4 4 8 0 12M196 160c4 4 4 8 0 12" stroke="#3f8f4a" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
      <g data-depth="0.9">
        <rect x="226" y="242" width="54" height="34" rx="6" fill="#f2d24e" {...line} />
        <path d="M236 250c10-6 24-6 34 0" stroke="#fbf3ea" strokeWidth="2" fill="none" />
        <circle cx="62" cy="272" r="24" fill="#fbf3ea" fillOpacity="0.92" {...line} />
        <circle cx="62" cy="270" r="16" fill="#5a9a4a" />
      </g>
    </>
  );
}

function RiceArt() {
  return (
    <>
      <Doily />
      <g data-depth="0.45">
        <path d="M86 164c-8 0-12 12-4 16 0 40 34 66 78 66s78-26 78-66c8-4 4-16-4-16z" fill="#8a4a2a" {...line} />
        <path d="M96 168c0-30 30-46 64-46s64 16 64 46z" fill="#f6e2b4" {...line} />
        {Array.from({ length: 22 }, (_, i) => (
          <path key={i} d={`M${100 + ((i * 29) % 116)} ${140 + ((i * 13) % 24)}l6 -3`} stroke="#d9b56a" strokeWidth="3" strokeLinecap="round" />
        ))}
        <circle cx="140" cy="150" r="5" fill="#e0952e" />
        <circle cx="178" cy="146" r="5" fill="#3f8f4a" />
        <path d="M100 196c40 12 80 12 120 0" stroke={brass} strokeWidth="3" fill="none" />
        <path className="art-steam" d="M134 112c-10-14 10-20 0-36M160 104c-10-14 10-20 0-36M186 112c-10-14 10-20 0-36" fill="none" {...line} strokeOpacity="0.7" />
      </g>
      <g data-depth="0.9">
        <path d="M226 262h76c0 22-16 36-38 36s-38-14-38-36z" fill="#fbf3ea" fillOpacity="0.92" {...line} />
        <ellipse cx="264" cy="262" rx="38" ry="8" fill="#fbf7ee" {...line} />
        <path d="M252 260l8-3M270 262l6 2" stroke="#3f8f4a" strokeWidth="3" strokeLinecap="round" />
        <path d="M34 286c6-14 22-20 36-14 8 4 10 16 0 20l-24 6c-10 2-16-4-12-12z" fill="#f2d24e" {...line} />
      </g>
    </>
  );
}

function SnackArt() {
  return (
    <>
      <Doily />
      <g data-depth="0.45">
        <path d="M100 250l-18-100h156l-18 100z" fill={rose} {...line} />
        {[104, 122, 140, 158, 176, 194, 212].map((x, i) => (
          <rect key={x} x={x - 5} y={96 - (i % 3) * 12} width="12" height="64" rx="3" transform={`rotate(${(i - 3) * 5} ${x} 150)`} fill="#f2c14e" {...line} strokeWidth="2" />
        ))}
        <path d="M86 160h148" stroke="#fbf3ea" strokeWidth="3" />
        <HeartMark x={160} y={196} size={1.4} />
      </g>
      <g data-depth="0.9">
        <circle cx="266" cy="262" r="30" fill="#fbf3ea" fillOpacity="0.92" {...line} />
        <circle cx="266" cy="260" r="21" fill="#d2452f" />
        <circle cx="62" cy="266" r="28" fill="#fbf3ea" fillOpacity="0.92" {...line} />
        <circle cx="62" cy="264" r="19" fill="#fff4e6" />
        <path d="M54 258l8 4 6-6" stroke="#3f8f4a" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </>
  );
}

const dishArt = {
  coffee: CoffeeArt,
  italian: ItalianArt,
  chinese: MomoArt,
  tandoor: TandoorArt,
  continental: ContinentalArt,
  drinks: DrinksArt,
  dessert: DessertArt,
  sandwich: SandwichArt,
  noodles: NoodleArt,
  breads: BreadArt,
  rice: RiceArt,
  snacks: SnackArt,
};

export function DishIllustration({ id, label }) {
  const Art = dishArt[id];
  return (
    <svg className="dish-art" viewBox="0 0 320 320" role="img" aria-label={label}>
      <Art />
    </svg>
  );
}

// Victorian scrollwork divider. motion.js draws the stroke on as it scrolls in.
export function Ornament({ className = "" }) {
  return (
    <div className={`ornament ${className}`} aria-hidden="true">
      <svg viewBox="0 0 640 48" preserveAspectRatio="xMidYMid meet">
        <path
          className="ornament-line"
          pathLength="1"
          d="M8 24H232c18 0 22-16 10-20s-22 10-12 18c12 10 34 4 46-10 8-9 22-6 24 6M632 24H408c-18 0-22-16-10-20s22 10 12 18c-12 10-34 4-46-10-8-9-22-6-24 6"
        />
        <path className="ornament-heart" d="M320 20c-4-10-18-8-16 2 1 6 9 12 16 18 7-6 15-12 16-18 2-10-12-12-16-2z" />
      </svg>
    </div>
  );
}

function Chandelier() {
  const arms = [-1, -0.5, 0.5, 1];
  return (
    <g>
      <path d="M800 -220v340" stroke={brass} strokeWidth="4" />
      <ellipse cx="800" cy="176" rx="34" ry="44" fill="#3a1f3f" stroke={brass} strokeWidth="4" />
      <path d="M770 176h60" stroke={brass} strokeWidth="3" />
      {arms.map((side) => {
        const x = 800 + side * 170;
        return (
          <g key={side}>
            <path
              d={`M800 190c${side * 40} 40 ${side * 110} 40 ${side * 170} -6`}
              fill="none"
              stroke={brass}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <rect x={x - 7} y="150" width="14" height="34" rx="3" fill="#fbf3ea" />
            <ellipse cx={x} cy="138" rx="8" ry="14" fill="#ffd27a" />
            <circle className="flame-glow" cx={x} cy="140" r="44" fill="url(#glow)" />
            <path d={`M${x} 196v26`} stroke={rose} strokeWidth="2" />
            <path d={`M${x - 6} 222l6 14 6-14-6-6z`} fill={rose} />
          </g>
        );
      })}
      <rect x="793" y="104" width="14" height="40" rx="3" fill="#fbf3ea" />
      <ellipse cx="800" cy="92" rx="9" ry="16" fill="#ffd27a" />
      <circle className="flame-glow" cx="800" cy="96" r="56" fill="url(#glow)" />
      <path d="M800 220v46" stroke={rose} strokeWidth="2" />
      <path d="M792 266l8 20 8-20-8-8z" fill={rose} />
    </g>
  );
}

function Chair({ x, flip }) {
  return (
    <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>
      <path
        d="M0 1000V760c0-60 10-120 60-120s60 40 46 80l-20 70"
        fill="none"
        stroke="#1d0f1d"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path d="M-10 800h150" stroke="#1d0f1d" strokeWidth="18" strokeLinecap="round" />
      <path d="M120 800v200M30 800l-14 200" stroke="#1d0f1d" strokeWidth="12" strokeLinecap="round" />
      <path d="M22 700c10-30 40-40 56-20" fill="none" stroke={brass} strokeWidth="3" />
    </g>
  );
}

// The room, as guests describe it: Victorian touches, warm light, hills outside.
export function RoomScene() {
  const deodars = deodarForest(26, { from: 520, to: 1100, base: 650, minHeight: 46, maxHeight: 84, seed: 5 });
  const farDeodars = deodarForest(14, { from: 180, to: 520, base: 640, minHeight: 34, maxHeight: 60, seed: 9 });
  const eastDeodars = deodarForest(14, { from: 1100, to: 1420, base: 650, minHeight: 34, maxHeight: 64, seed: 13 });
  const lights = Array.from({ length: 26 }, (_, i) => [
    560 + ((i * 97) % 480),
    590 + ((i * 41) % 90),
  ]);
  return (
    <svg className="room-art" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a Victorian cafe room with arched windows looking out at the Solan hills at dusk, a brass chandelier, and a table set for two">
      <defs>
        <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d2b5a" />
          <stop offset="0.55" stopColor="#b86e86" />
          <stop offset="1" stopColor="#f2b88a" />
        </linearGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#ffd27a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
        <pattern id="damask" width="90" height="120" patternUnits="userSpaceOnUse">
          <path
            d="M45 14c-14 14-14 30 0 44 14-14 14-30 0-44zM45 58c-20 4-30 18-26 34 14-2 24-14 26-34zm0 0c20 4 30 18 26 34-14-2-24-14-26-34zM45 92v18M0 60c6-6 14-6 20 0-6 6-14 6-20 0zm70 0c6-6 14-6 20 0-6 6-14 6-20 0z"
            fill="#45264a"
          />
        </pattern>
      </defs>

      <g data-room-speed="-0.12">
        <rect x="0" y="-80" width="1600" height="1160" fill="url(#dusk)" />
        <circle cx="820" cy="420" r="70" fill="#ffe1b0" opacity="0.85" />
        <path d="M0 600c160-120 320-150 520-90s360-130 560-80 340 90 520 40v600H0z" fill="#8a5d8a" />
        <path d="M0 660c200-60 380-40 560 0s380-90 580-50 300 60 460 20v500H0z" fill="#5f4170" />
        <path d={farDeodars} fill="#4a3460" />
        <path d={eastDeodars} fill="#4a3460" />
        <HillHouse x={735} y={628} scale={0.9} />
        <HillHouse x={905} y={612} scale={0.7} />
        <HillHouse x={355} y={630} scale={0.7} />
        <HillHouse x={1260} y={640} scale={0.75} />
        <path d={deodars} fill="#3b2a4c" />
        <path d="M0 720c240-30 520-10 800-30s540 10 800 30v400H0z" fill="#3b2a4c" />
        {lights.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y + 60} r="3" fill="#ffd27a" />
        ))}
      </g>

      <g data-room-speed="0">
        <path
          fillRule="evenodd"
          fill="#3a1f3f"
          d="M-40-40H1640V1040H-40zM600 760V400a200 200 0 0 1 400 0v360zM230 700V400a120 120 0 0 1 240 0v300zM1130 700V400a120 120 0 0 1 240 0v300z"
        />
        <path
          fillRule="evenodd"
          fill="url(#damask)"
          d="M-40-40H1640V780H-40zM600 760V400a200 200 0 0 1 400 0v360zM230 700V400a120 120 0 0 1 240 0v300zM1130 700V400a120 120 0 0 1 240 0v300z"
        />
        <g fill="none" stroke={brass} strokeWidth="6">
          <path d="M600 760V400a200 200 0 0 1 400 0v360z" />
          <path d="M230 700V400a120 120 0 0 1 240 0v300z" />
          <path d="M1130 700V400a120 120 0 0 1 240 0v300z" />
        </g>
        <g stroke="#fbf3ea" strokeWidth="5" fill="none" opacity="0.85">
          <path d="M800 200v560M600 480h400M700 760V300M900 760V300" />
          <path d="M350 280v420M230 500h240M1250 280v420M1130 500h240" />
          <path d="M800 400l-120-150M800 400l120-150M800 400V200" strokeWidth="3" />
        </g>
        <rect x="560" y="760" width="480" height="20" rx="4" fill={brass} />
        <rect x="200" y="700" width="300" height="16" rx="4" fill={brass} />
        <rect x="1100" y="700" width="300" height="16" rx="4" fill={brass} />
        <rect x="-40" y="780" width="1680" height="300" fill="#2b1630" />
        <path d="M-40 790H1640" stroke={brass} strokeWidth="4" />
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={-10 + i * 190} y="820" width="150" height="150" rx="6" fill="none" stroke="#45264a" strokeWidth="4" />
        ))}
        <ellipse cx="100" cy="420" rx="56" ry="76" fill="#2b1630" stroke={brass} strokeWidth="8" />
        <ellipse cx="100" cy="420" rx="40" ry="58" fill="#5f4170" opacity="0.6" />
        <ellipse cx="1500" cy="420" rx="56" ry="76" fill="#2b1630" stroke={brass} strokeWidth="8" />
        <ellipse cx="1500" cy="420" rx="40" ry="58" fill="#5f4170" opacity="0.6" />
      </g>

      <g data-room-speed="0.18">
        <Chandelier />
      </g>

      <g data-room-speed="-0.28">
        <path d="M120 1000V880c0-30 20-40 40-40h40c20 0 40 10 40 40v120" fill="#6b3c4a" stroke={brass} strokeWidth="4" />
        {[-60, -30, 0, 30, 60].map((angle) => (
          <path
            key={angle}
            transform={`rotate(${angle} 180 840)`}
            d="M180 840c-30-60-20-140 0-200 20 60 30 140 0 200z"
            fill="#3f7a4f"
          />
        ))}
        <Chair x={520} />
        <Chair x={1080} flip />
        <ellipse cx="800" cy="800" rx="220" ry="40" fill="#fbf3ea" />
        <path d="M600 806c40 60 360 60 400 0l-30 60c-40 30-300 30-340 0z" fill="#efdccb" />
        <path d="M790 840h20v160h-20z" fill="#1d0f1d" />
        <path d="M720 1000c20-30 140-30 160 0" fill="#1d0f1d" />
        <path d="M720 788h56c0 18-12 26-28 26s-28-8-28-26z" fill="#fbf3ea" stroke={brass} strokeWidth="3" />
        <path d="M776 794c16-4 18 14 4 16" fill="none" stroke="#fbf3ea" strokeWidth="5" />
        <path d="M730 774c-6-10 6-14 0-24M752 774c-6-10 6-14 0-24" fill="none" stroke="#fbf3ea" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <path d="M840 796h80M880 796v-60M846 736h68" stroke={brass} strokeWidth="5" strokeLinecap="round" />
        <path d="M856 736c0-30 48-30 48 0z" fill={rose} />
        <circle cx="880" cy="700" r="8" fill={heart} />
      </g>
    </svg>
  );
}

// Street-to-second-floor cross-section for the "find us" route.
export function BuildingArt() {
  return (
    <svg className="building-art" viewBox="0 0 420 560" role="img" aria-label="Illustration of the route: along Mall Road to the Chanakya building, then up to Cafe Friday on the 2nd floor">
      <defs>
        <linearGradient id="evening" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d2b5a" />
          <stop offset="1" stopColor="#b86e86" />
        </linearGradient>
      </defs>
      <rect width="420" height="560" rx="24" fill="url(#evening)" />
      <path d="M0 300c80-60 150-70 230-30s130-20 190-10v300H0z" fill="#5f4170" />
      <path d={deodarForest(9, { from: 8, to: 412, base: 312, minHeight: 36, maxHeight: 64, seed: 4 })} fill="#4f3762" />
      <path d="M0 360c100-30 220-20 420 0v200H0z" fill="#3b2a4c" />

      <g className="floor floor-2" data-floor="2">
        <rect x="80" y="120" width="260" height="130" fill="#5c2f52" stroke={brass} strokeWidth="3" />
        {[110, 180, 250].map((x) => (
          <g key={x}>
            <path d={`M${x} 230v-56a30 30 0 0 1 60 0v56z`} fill="#ffcf8a" className="lit-window" />
            <path d={`M${x + 30} 230v-86M${x} 196h60`} stroke="#5c2f52" strokeWidth="3" />
          </g>
        ))}
        <rect x="140" y="128" width="140" height="22" rx="11" fill="#fbf3ea" />
        <text x="210" y="144" textAnchor="middle" className="sign-text">Cafe Friday</text>
        <HeartMark x={278} y={133} size={0.55} />
      </g>
      <g className="floor floor-1" data-floor="1">
        <rect x="80" y="250" width="260" height="120" fill="#4a2a44" stroke="#6b4766" strokeWidth="2" />
        {[100, 160, 220, 280].map((x) => (
          <rect key={x} x={x} y="278" width="40" height="60" rx="3" fill="#6b4766" />
        ))}
      </g>
      <g className="floor floor-0" data-floor="0">
        <rect x="80" y="370" width="260" height="120" fill="#3d2238" stroke="#6b4766" strokeWidth="2" />
        <path d="M80 370h260l-10 30H90z" fill={brass} />
        <path d="M100 370v30M130 370v30M160 370v30M190 370v30M220 370v30M250 370v30M280 370v30M310 370v30" stroke="#b8893c" strokeWidth="6" />
        <text x="96" y="446" className="landmark-text">Chanakya</text>
        <rect x="186" y="440" width="48" height="50" fill="#2b1630" />
      </g>
      <path d="M70 120h280M66 112h288" stroke={brass} strokeWidth="5" strokeLinecap="round" />

      <rect x="0" y="490" width="420" height="70" fill="#2b1630" />
      <path d="M0 524h420" stroke="#fbf3ea" strokeWidth="3" strokeDasharray="16 14" opacity="0.5" />
      <text x="24" y="550" className="road-text">Mall Road</text>

      <path className="route-line" pathLength="1" d="M20 510H210V200" fill="none" stroke={rose} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path id="route" className="route-guide" d="M20 510H210V200" fill="none" stroke="none" />
      <g className="route-marker" transform="translate(210 200)">
        <circle r="16" fill={heart} opacity="0.25" />
        <HeartMark x={0} y={-9} size={0.85} />
      </g>
    </svg>
  );
}

// Shown when WebGL is unavailable, so the hero keeps its centrepiece.
export function CupFallback() {
  return (
    <svg className="cup-fallback" viewBox="0 0 320 320" aria-hidden="true">
      <CoffeeArt />
    </svg>
  );
}
