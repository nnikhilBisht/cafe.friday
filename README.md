# Cafe Friday

A two-page React website (home and full menu) for Cafe Friday, a 100% vegetarian cafe on the 2nd floor above Chanakya, Mall Road, Solan, Himachal Pradesh.

Source repository: [nnikhilBisht/cafe.friday](https://github.com/nnikhilBisht/cafe.friday).
Live website: [cafe-friday.vercel.app](https://cafe-friday.vercel.app).

## Run

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

For a production build, run `npm run build` and preview it with `npm run preview`. Deployable files are written to `dist/`. The relative Vite base works on Vercel, Netlify or a GitHub Pages project path.

## Deployment and submission

Hosted on Vercel as `cafe-friday` under `nnikhil080706-9305`. To redeploy after signing in to that account, run `npx vercel@68.0.0 deploy --prod --yes --archive=tgz`. Automatic GitHub deployments are not connected; the Vercel account needs a GitHub login connection first.

`docs/Cafe_Friday_WD_FinalProject.pdf` contains the college write-up, wireframe, live website link, and GitHub link. Its editable source is `docs/Cafe_Friday_WD_FinalProject.html`. The roll number is intentionally omitted; rename the PDF with the required roll-number filename before submission.

## What moves, and where

- **Hero (`src/three/cafeScene.js`)**: a Three.js still life built entirely in code: a porcelain cup with latte-art heart and steam, plus waffle, momos, pizza, Biscoff shake, beans and leaves. It follows the pointer, and the pieces fly apart as the hero scrolls away. Loaded lazily after first paint; falls back to line art without WebGL.
- **Menu rail (`menuRail` in `src/motion.js`)**: on screens 900px and wider, the menu pins and slides sideways through five cuisines. The stage colour shifts and the stepper fills as you go. The stepper buttons jump to each cuisine.
- **Marquee**: dish names drift and speed up with scroll velocity.
- **Ornaments**: the Victorian dividers draw themselves on as they scroll in.
- **Room (`RoomScene`)**: an illustrated parallax scene with hills, windows, a chandelier and a table, each layer moving at a different speed.
- **Find us (`findRoute`)**: a heart walks Mall Road and climbs to the 2nd floor as you scroll through the directions.

Smooth scrolling uses Lenis; scroll timing uses GSAP ScrollTrigger. With `prefers-reduced-motion: reduce`, none of this runs: the hero renders one still frame, the menu stacks, and the route shows complete.

## Menu page (`menu.html`)

221 dishes in seven cuisine groups. An ornate frame draws on around the cafe's logo, the background washes to each cuisine's colour as it scrolls past, the cuisine illustration stays pinned beside its dishes, dotted leaders run out to each price, and a sticky bar has cuisine chips and dish search.

Menu data lives in `src/data/fullMenu.js`, generated from public sources on 29 Nov 2026: the cafe's printed dine-in menu as shown on District (mid-2026) for momos, pizza, soups, North Indian mains, breads, sides and breakfast; and its live Zomato menu for everything else (Zomato prices can be higher than dine-in). The page says this in plain words. **Ask the owner to confirm prices before launch**; edit the file directly when they change.

## Files

- `src/main.jsx`, `src/menu.jsx`: entries for the home and menu pages.
- `src/components/SiteChrome.jsx`: shared header, footer and photo credits.
- `src/pages/MenuPage.jsx`, `src/menu.css`, `src/menuMotion.js`: the menu page.
- `src/components/Pahari.jsx`: topi-band pattern, deodar forests, slate-roofed houses.
- `src/data/photos.js`: every photograph with its credit and licence.
- `public/brand/`: the cafe's logo badge and favicon (from its magicpin listing).
- `src/sections/`: Hero, Marquee, Menu, Room, Reviews, FindUs.
- `src/components/Illustrations.jsx`: all SVG illustrations (dishes, room, building, ornament).
- `src/data/menu.js`, `src/data/reviews.js`: menu stages and guest review excerpts.
- `src/business.js`: address, phone, hours, map links, and the open-now check (Asia/Kolkata time).
- `src/styles.css`: tokens, layout, responsive and reduced-motion states.

## Content provenance

Details come from the cafe's public listings (Google Maps, Justdial, Restaurant Guru, EazyDiner), November 2026. Confirm these with the owner before launch:

- Phone +91 82199 72611, hours 10:30 am to 10:30 pm daily, Google rating 4.6 from over a thousand reviews.
- Home-page highlights use dishes named in guest reviews and listings. The full menu includes source-labelled prices in `src/data/fullMenu.js`; confirm these with the owner when they change.
- Review quotes are verbatim excerpts from public Google reviews, credited by first name and initial.
- Features (Wi-Fi, outdoor seating, card payments, takeaway, delivery, booking) come from Restaurant Guru.
- Photos: the cafe's own photos come from its Google Maps owner account (contributor 104055850626446196446), its magicpin listing (posted from @cafefridaysolan) and Zomato, used with the owner's approval. Solan hills and dusk photos are CC BY-SA from Wikimedia Commons; the Pahari miniature is CC0 from the Cleveland Museum of Art; the building at night is a guest photo from Google Maps (Divesh Verma). All are credited in the footer.
- Not used on purpose: Restaurant Guru copies (they carry a sticker watermark), about 18 AI-generated "vintage" images on the cafe's Instagram, and a non-vegetarian chicken photo wrongly listed on the cafe's Zomato page (worth reporting).
