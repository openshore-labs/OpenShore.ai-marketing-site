// The Design Partner Program in full (founder, 2026-11-24): the details that
// used to fill the foot of Pricing now live in a downloadable PDF, and the
// page keeps the summary. This file is the PDF's source:
// `npm run pdf:partners` renders it to
// src/static/enterprise/openshore-design-partner-program.pdf.
// The terms match the Design Partner Program doc and the business plan;
// change them together, then re-render the PDF. The free-setup offer and its
// count come from pilot.js, so the PDF says what the site says.
import pilot from "./pilot.js";

// Setup has two paths since 2026-12-07 (founder): Self-Service, free, or the
// Dedicated 2-Week Backend Setup at the setup fee, which is no longer credited
// against the first year.
const freeSetup = pilot.open
  ? `Our Dedicated 2-Week Backend Setup at no charge if you are one of the first ${pilot.spots} design partners, whether you stay or leave. After that it is ${pilot.setupFee} once, or set up yourself for free with our support`
  : `Setup your way: our Dedicated 2-Week Backend Setup at ${pilot.setupFee} once, or Self-Service Setup for free, with direct support for your technical team`;

export default {
  title: "Design Partner Program",
  edition: "December 2026",
  for: "For startups of 2 to 300 people that are funded or earning revenue.",
  what: "OpenShore is a marketplace of AI agents built by domain experts for sales ops, finance, supply chain and more. They work alongside your team in one multiplayer AI workspace, so you grow your business, not your headcount.",

  glance: [
    ["90-day pilot", "no monthly fee"],
    pilot.open
      ? ["Complimentary setup", `for the first ${pilot.spots} design partners`]
      : ["Setup your way", `free self-service, or ${pilot.setupFee} dedicated`],
    ["At day 90", "lock today’s price for two years, or walk away"],
    ["In return", "you help us shape it"],
  ],

  agents: [
    ["Sales ops agent", "Catches pay errors, like a deal credited to the wrong salesperson, before commissions go out."],
    ["Finance agent", "Matches every retailer deduction to an agreed promotion, disputes the rest, and drafts your monthly board pack."],
    ["Planning agent", "Flags a budget line the week it runs over, with a fix to keep the quarter on plan."],
    ["Supply chain agent", "Catches stock booked to the wrong warehouse before a best seller runs out."],
    ["Analytics agent", "Explains why a number moved, in a weekly review where every figure links to its source."],
  ],

  timeline: [
    ["Before we start", "A short signed agreement with your success measures and the day-90 decision. We walk your CFO through the numbers."],
    ["Setup", "We set up a dedicated cloud account and your model keys with you. Every agent starts read-only."],
    ["Days 1 to 90", "Agents work on your own data, tested against past numbers you trust. A structured review every two weeks."],
    ["Day 90", "Become a customer with today’s price locked for two years, or walk away. Your data stays in your cloud either way."],
  ],

  youGet: [
    "A 90-day pilot with no monthly OpenShore fee. You pay your own cloud and model bills, at cost",
    "Today’s price of $500 an agent per month, locked for two years, even if our list price goes up",
    freeSetup,
    "A real say in the roadmap: need an agent we don’t have yet? We build it with you",
    "First access to every new agent",
  ],
  weAsk: [
    "A short signed agreement, with your success measures and the day-90 decision, before anything is installed",
    "A sponsor who owns the budget, a named owner and a technical contact: whoever holds your cloud and admin accounts, not necessarily an engineer",
    "A dedicated cloud account for OpenShore, on your keys. We set it up with you",
    "Three months of past commission statements or month-end closes, so we can test against numbers you trust",
    "A structured review every two weeks, plus quick feedback whenever something comes up",
  ],
  guardrails: [
    "Read-only until you approve each workflow",
    "A person on your team signs off on every change",
    "By default we see service telemetry, like errors, uptime and versions, with no customer content. Anything deeper is with your permission, limited to that task, and logged",
    "We never sell your data or use it to train AI models",
    "Turn our access off, or leave, any time. Your data stays in your cloud",
  ],

  // After the pilot: the list prices from Pricing (founder, 2026-12-07: flat
  // workspace brackets, two setup paths, Outcome Services off the list).
  prices: [
    ["Workspace · Starter, up to 15 people", "Full multiplayer chat, BYOK models, app connectors, and self-service setup with technical support.", "$0 a month"],
    ["Workspace · Growth, 16–50 people", "Flat rate for your entire team as you grow.", "$249 a month"],
    ["Workspace · Scale, 51–150 people", "Flat rate with priority support, longer audit log retention with rollback, and custom security controls. Over 150 people, contact us.", "$699 a month"],
    ["Each Expert Agent", "Vetted domain specialists (Sales Ops, Finance, Planning, Supply Chain, Analytics) built by real operators. Locked for two years for design partners.", "$500 a month"],
    ["Your AI and storage", "Your own model API keys and your own Git and cloud storage, billed directly by your provider. We never mark it up.", "At cost"],
    ["Self-Service Setup", "Have a CTO or technical lead? Wire it up yourself, with direct support for your technical team.", "Free"],
    ["Dedicated 2-Week Backend Setup", pilot.open ? `We map your schemas, wire your backend apps and configure your first agents. Waived for our first ${pilot.spots} Design Partners.` : "We map your schemas, wire your backend apps and configure your first agents.", `${pilot.setupFee} one time`],
  ],

  founder: "Built by Jack Bigelow, who spent more than 15 years in operations, the last 10 building the revenue operations, planning and AI systems behind businesses as large as $200B at Amazon, AWS and Microsoft.",
  apply: "To apply, email jack@openshore.ai. Jack reads every message and replies personally.",
};
