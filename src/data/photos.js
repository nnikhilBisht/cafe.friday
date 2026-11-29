// Every photograph on the site, with its credit. Licensed photos carry the
// attribution their licence requires; the cafe's own photos are used with
// the owner's approval.
export const photos = {
  "solan-hills": {
    width: 1920,
    height: 1041,
    src: "./photos/solan-hills-1920.jpg",
    srcSet: "./photos/solan-hills-960.jpg 960w, ./photos/solan-hills-1920.jpg 1920w",
    alt: "Forested ridges of the Solan hills fading into golden haze at sunset",
    credit: {
      title: "The Lovely Solan Hills",
      author: "Mayankgupta954",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Lovely_Solan_Hills.jpg",
      note: "cropped",
    },
  },
  "pahari-miniature": {
    width: 900,
    height: 1233,
    src: "./photos/pahari-miniature-bhadon-900.jpg",
    srcSet: "./photos/pahari-miniature-bhadon-560.jpg 560w, ./photos/pahari-miniature-bhadon-900.jpg 900w",
    alt: "Pahari miniature painting: a royal couple on a marble terrace watching dark monsoon clouds roll over green hills",
    caption: "Royal Lovers Watching Rain Clouds, the month of Bhadon. Pahari kingdoms, about 1790.",
    credit: {
      title: "Royal Lovers Watching Rain Clouds: The Month of Bhadon, from a Barahmasa",
      author: "Unknown artist, Pahari kingdoms, c. 1790. The Cleveland Museum of Art, J. H. Wade Fund 1973.104",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      sourceUrl: "https://clevelandart.org/art/1973.104",
    },
  },
  "solan-dusk": {
    width: 1600,
    height: 733,
    src: "./photos/solan-dusk-1600.jpg",
    srcSet: "./photos/solan-dusk-900.jpg 900w, ./photos/solan-dusk-1600.jpg 1600w",
    alt: "Solan on its hillside at dusk, window lights coming on under a lilac sky",
    credit: {
      title: "Solan city in fog",
      author: "Garconlevis",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Solan_city_in_fog.jpg",
      note: "cropped",
    },
  },
  "exterior-night": {
    width: 1200,
    height: 676,
    src: "./photos/exterior-night-1200.jpg",
    srcSet: "./photos/exterior-night-720.jpg 720w, ./photos/exterior-night-1200.jpg 1200w",
    alt: "The building at night: the lit New Chanakya Bakers and Sweets sign at street level, with Cafe Friday's teal windows and pendant lights on the floors above",
    credit: {
      title: "Cafe Friday Solan, exterior at night (March 2024)",
      author: "Divesh Verma",
      license: "via Google Maps",
      licenseUrl: "https://maps.google.com/?cid=9068265464150994465",
      sourceUrl: "https://maps.google.com/?cid=9068265464150994465",
    },
  },
};


// The cafe's own photos, used with the owner's approval.
const ownerCredit = {"title": "Cafe Friday's own photos on Google Maps", "author": "Cafe Friday", "license": "used with permission", "licenseUrl": "https://www.google.com/maps/contrib/104055850626446196446/photos", "sourceUrl": "https://www.google.com/maps/contrib/104055850626446196446/photos"};
const magicpinCredit = {"title": "Cafe Friday on magicpin (posted from @cafefridaysolan)", "author": "Cafe Friday", "license": "used with permission", "licenseUrl": "https://magicpin.in/Solan/Solan/Restaurant/Cafe-Friday/store/17a2a62/", "sourceUrl": "https://magicpin.in/Solan/Solan/Restaurant/Cafe-Friday/store/17a2a62/"};
const zomatoCredit = {"title": "Cafe Friday on Zomato", "author": "Zomato listing photos", "license": "used with the cafe's permission", "licenseUrl": "https://www.zomato.com/solan/cafe-friday-solan-locality", "sourceUrl": "https://www.zomato.com/solan/cafe-friday-solan-locality"};

export const cafePhotos = {
  "waffle-strawberries": { src: "./photos/cafe/waffle-strawberries-800.jpg", srcSet: "./photos/cafe/waffle-strawberries-480.jpg 480w, ./photos/cafe/waffle-strawberries-800.jpg 800w", width: 800, height: 1774, alt: "Belgian waffle with strawberries, cream and syrup under the Feel the Vibes neon sign", caption: "Waffles with strawberries", credit: ownerCredit },
  "pizza-balcony-sign": { src: "./photos/cafe/pizza-balcony-sign-800.jpg", srcSet: "./photos/cafe/pizza-balcony-sign-480.jpg 480w, ./photos/cafe/pizza-balcony-sign-800.jpg 800w", width: 800, height: 1775, alt: "A pizza on the teal balcony railing under the glowing Cafe Friday sign, with Mall Road lit up below at dusk", caption: "Pizza on the balcony", credit: ownerCredit },
  "dal-mall-road": { src: "./photos/cafe/dal-mall-road-800.jpg", srcSet: "./photos/cafe/dal-mall-road-480.jpg 480w, ./photos/cafe/dal-mall-road-800.jpg 800w", width: 800, height: 1421, alt: "Dal in a blue pottery bowl with papad on the balcony, Mall Road and the hills behind in daylight", caption: "Dal over Mall Road", credit: ownerCredit },
  "noodles": { src: "./photos/cafe/noodles-800.jpg", srcSet: "./photos/cafe/noodles-480.jpg 480w, ./photos/cafe/noodles-800.jpg 800w", width: 800, height: 1774, alt: "A forkful of vegetable noodles lifted over the plate, the neon-lit dining room behind", caption: "Noodles", credit: ownerCredit },
  "caesar-salad-balcony": { src: "./photos/cafe/caesar-salad-balcony-800.jpg", srcSet: "./photos/cafe/caesar-salad-balcony-480.jpg 480w, ./photos/cafe/caesar-salad-balcony-800.jpg 800w", width: 709, height: 1261, alt: "Caesar salad and a blue floral teapot on the balcony at dusk, the Cafe Friday sign glowing behind", caption: "Caesar salad at dusk", credit: ownerCredit },
  "wraps-dips": { src: "./photos/cafe/wraps-dips-800.jpg", srcSet: "./photos/cafe/wraps-dips-480.jpg 480w, ./photos/cafe/wraps-dips-800.jpg 800w", width: 720, height: 1279, alt: "A platter of wraps with dips held up by the teal balcony windows", caption: "Wraps and dips", credit: ownerCredit },
  "beetroot-salad": { src: "./photos/cafe/beetroot-salad-800.jpg", srcSet: "./photos/cafe/beetroot-salad-480.jpg 480w, ./photos/cafe/beetroot-salad-800.jpg 800w", width: 595, height: 1056, alt: "A bowl of pink beetroot salad", caption: "Beetroot salad", credit: ownerCredit },
  "nutella-blueberry-cake": { src: "./photos/cafe/nutella-blueberry-cake-800.jpg", srcSet: "./photos/cafe/nutella-blueberry-cake-480.jpg 480w, ./photos/cafe/nutella-blueberry-cake-800.jpg 800w", width: 800, height: 1729, alt: "Nutella blueberry cake on a dark plate, garnished with flowers, in the dining room", caption: "Nutella blueberry cake", credit: ownerCredit },
  "wrap-nachos": { src: "./photos/cafe/wrap-nachos-800.jpg", srcSet: "./photos/cafe/wrap-nachos-480.jpg 480w, ./photos/cafe/wrap-nachos-800.jpg 800w", width: 800, height: 1774, alt: "A wrap cut open beside nachos on a dark plate, the dining room behind", caption: "Wrap and nachos", credit: ownerCredit },
  "zucchini-fries": { src: "./photos/cafe/zucchini-fries-800.jpg", srcSet: "./photos/cafe/zucchini-fries-480.jpg 480w, ./photos/cafe/zucchini-fries-800.jpg 800w", width: 800, height: 1779, alt: "Zucchini fries with hummus held above the crowds of Mall Road", caption: "Zucchini fries with hummus", credit: ownerCredit },
  "entrance-sign-phone-booth": { src: "./photos/cafe/entrance-sign-phone-booth.jpg", width: 1200, height: 541, alt: "The cafe entrance: a glowing round blue Cafe Friday sign, teal glazed doors and a red British phone booth", credit: magicpinCredit },
  "antique-telephone": { src: "./photos/cafe/antique-telephone.jpg", width: 720, height: 960, alt: "An antique wooden wall telephone with brass bells on a red wall", credit: magicpinCredit },
  "gramophone": { src: "./photos/cafe/gramophone.jpg", width: 720, height: 960, alt: "A brass-horn gramophone on an old wooden crate", credit: magicpinCredit },
  "clock-gramophone-corner": { src: "./photos/cafe/clock-gramophone-corner.jpg", width: 720, height: 960, alt: "A corner with a railway-style clock, framed prints on floral wallpaper and a gramophone", credit: magicpinCredit },
  "hanging-clock": { src: "./photos/cafe/hanging-clock.jpg", width: 720, height: 960, alt: "A hanging station clock over the dining room", credit: magicpinCredit },
  "feel-the-vibes-counter": { src: "./photos/cafe/feel-the-vibes-counter.jpg", width: 959, height: 720, alt: "The teal counter under a wall of flowers and a purple Feel the Vibes neon sign", credit: magicpinCredit },
  "balcony-night-mall-road": { src: "./photos/cafe/balcony-night-mall-road.jpg", width: 720, height: 960, alt: "The teal balcony at night, looking down on the lights of Mall Road", credit: magicpinCredit },
  "balcony-fairy-lights": { src: "./photos/cafe/balcony-fairy-lights.jpg", width: 541, height: 1200, alt: "The balcony walkway strung with fairy lights", credit: magicpinCredit },
  "steamed-momos": { src: "./photos/cafe/steamed-momos.jpg", width: 720, height: 960, alt: "Steamed veg momos with a Cafe Friday flag pick, red chilli chutney and mayo", credit: magicpinCredit },
  "heart-pizza": { src: "./photos/cafe/heart-pizza.jpg", width: 720, height: 960, alt: "A heart-shaped veg pizza with corn, capsicum and olives, and a red mocktail", credit: magicpinCredit },
  "dining-hall": { src: "./photos/cafe/dining-hall.jpg", width: 905, height: 1200, alt: "The dining hall with velvet chairs, a chevron floor, red flowers overhead and a Feel the Vibes neon sign", credit: zomatoCredit },
  "balcony-dusk-sign": { src: "./photos/cafe/balcony-dusk-sign.jpg", width: 573, height: 1020, alt: "A salad and a blue floral teapot on a balcony table at dusk, the lit Cafe Friday sign behind", credit: zomatoCredit },
  "burger-wedges": { src: "./photos/cafe/burger-wedges.jpg", width: 584, height: 778, alt: "A veg burger with potato wedges and dip on a wooden board", credit: zomatoCredit },
  "club-sandwich": { src: "./photos/cafe/club-sandwich.jpg", width: 459, height: 620, alt: "A club sandwich cut into quarters around a pile of potato wedges", credit: zomatoCredit },
};

// Which photo appears where. Slots are referenced by sections and the menu page.
const slots = {
  "hero-left": "pizza-balcony-sign",
  "hero-right": "dal-mall-road",
  "coffee-drinks": "waffle-strawberries",
  desserts: "nutella-blueberry-cake",
  italian: "heart-pizza",
  "momos-asian": "steamed-momos",
  "north-indian": "dal-mall-road",
  "snacks-continental": "caesar-salad-balcony",
  "rail-coffee": "waffle-strawberries",
  "rail-italian": "pizza-balcony-sign",
  "rail-chinese": "noodles",
  "rail-tandoor": "dal-mall-road",
  "rail-continental": "caesar-salad-balcony",
};

export function photoFor(slot) {
  return photos[slot] || cafePhotos[slots[slot] || slot] || null;
}

// Licensed photos are credited one by one; the cafe's own photos once per source.
export const creditedPhotos = () => {
  const own = [ownerCredit, magicpinCredit, zomatoCredit].map((credit, index) => ({ id: `own-${index}`, ...credit }));
  const licensed = Object.entries(photos)
    .filter(([, photo]) => photo.credit)
    .map(([id, photo]) => ({ id, ...photo.credit }));
  return [...own, ...licensed];
};
