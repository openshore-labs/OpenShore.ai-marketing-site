// The free-setup offer for design partners (founder, 2026-11-24; cut from 15
// to 5 on 2026-11-24): the first 5 design partners get the Dedicated 2-Week
// Backend Setup at no charge, stay or leave. Since 2026-12-07 (founder) setup
// has two paths for everyone else: Self-Service, free, or Dedicated at the
// $5,000 fee below, paid once and no longer credited against the first year.
//
// When a design partner signs, raise `taken` by one, run
// `npm run pdf:partners` (the program PDF reads these terms), and redeploy. The pages
// show how many free spots are left only once the first one is taken
// (founder: "show spots left after the first one"). Once all are taken, the
// pages show the two paid and free setup paths.
import site from "./site.js";

const spots = 5;
const taken = 0;

// Book a demo opens an email to the founder (2026-11-24), with a few lines
// to fill in.
const subject = "OpenShore demo";
const body = [
  "Hi Jack,",
  "",
  "We'd like to book a demo of OpenShore and hear about the design partner program.",
  "",
  "Company:",
  "Team size:",
  "The first job we'd hand an agent:",
  "",
].join("\n");

export default {
  spots,
  taken,
  left: Math.max(0, spots - taken),
  open: taken < spots,
  showCount: taken >= 1 && taken < spots,
  setupFee: "$5,000",
  // The one ask (founder, 2026-12-21, after a cold read found two asks
  // competing): Become a design partner, to the offer at the foot of Pricing.
  // It is the header's button on a phone (the short form there, so the row
  // fits), the tab row's on a desktop, the floating one on a tablet and the
  // home page's own.
  ask: "Become a design partner",
  askShort: "Join the pilot",
  askHref: "/pricing/#design-partners",
  // The second ask: Book a demo, an email to the founder. The main button
  // from 2026-11-24 to 2026-12-21; now in the phone menu and the offer.
  // Before that "Become a design partner. Book a demo.", and "Apply for a
  // free pilot".
  button: "Book a demo",
  buttonHref: `mailto:${site.enterpriseContact}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
};
