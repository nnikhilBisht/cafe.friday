// Sourced from the cafe's public listings (Google, Justdial, Restaurant Guru), November 2026.
// Ask the owner to confirm hours, phone and rating before launch.
export const business = {
  name: "Cafe Friday",
  phoneDisplay: "+91 82199 72611",
  phoneHref: "tel:+918219972611",
  address: ["2nd floor, above Chanakya", "Mall Road, Solan", "Himachal Pradesh 173212"],
  opens: { hour: 10, minute: 30 },
  closes: { hour: 22, minute: 30 },
  hoursLabel: "10:30 am to 10:30 pm",
  instagramHandle: "@cafefridaysolan",
  instagramUrl: "https://www.instagram.com/cafefridaysolan/",
  googleRating: "4.6",
  googleReviews: "over a thousand",
};

export const mapsUrl = "https://maps.google.com/?cid=9068265464150994465";
export const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=30.9094246%2C77.1005803";

// Opening status in Solan's time zone, whatever the visitor's clock says.
export function openStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const hour = Number(parts.find((part) => part.type === "hour").value);
  const minute = Number(parts.find((part) => part.type === "minute").value);
  const current = hour * 60 + minute;
  const opens = business.opens.hour * 60 + business.opens.minute;
  const closes = business.closes.hour * 60 + business.closes.minute;
  if (current >= opens && current < closes)
    return { open: true, label: "Open now, until 10:30 pm" };
  return { open: false, label: "Closed now, opens 10:30 am" };
}
