# OpenShore.ai marketing site

Standalone marketing site for **OpenShore**, deployed at **openshore.ai**.

Eleventy (11ty) static build, no framework. Content lives in `src/_data/`
(`site.js` for the site shell, `oscode.js` for all product copy and the
checkout config); templates in `src/_includes/base.njk` and `src/index.njk`;
static assets pass through verbatim from `src/static/`.

This page used to live at `openshore.ai/os-code/`, a subpage of
`openshore-labs/Open-Shore-LLC-Homepage` (now `openshorellc.com`, the Open
Shore, LLC corporate site). It moved here so `openshore.ai` can be a
dedicated, standalone site for the product, at the site's root (`/`). See
`_redirects` and "Runtime and keys" below for what that move touches.

## Layout: OpenShore at the root (2026-11-16)

The founder repositioned the site on 2026-11-16:

- `openshore.ai/` is **OpenShore**, a page for design partners
  (`src/index.njk`, the light frame `ent-layout.njk`), word for word the page
  that sat at `/enterprise/` (founder: a one-to-one replica). `/about/` is OpenShore's
  About page; the old pages under it 301 to `/os-code/`. `/enterprise/` 301s to `/`;
  the platform page, the tour and the promo film keep their addresses.
- Under the Enterprise header sit the tabs (`src/_data/entTabs.js`):
  **Overview** (`/`), **Platform** (the platform page, public since 2026-11-20;
  "Product Tour" until 2026-12-09), **Studio** (`/studio/`, for creators, since
  2026-12-09), **Pricing**, **Security** and **About** (`/about/`, `src/about.njk`;
  `/grow-with-us/` 301s to it). The Worker's old sign-in
  page (unrouted since 2026-11-20) draws the same tabs. About reads its words from
  `src/_data/growWithUs.js`: the mission, the principles from the business
  plan's appendix and the founder's profile and photo
  (`src/static/enterprise/founder.jpg`); an empty section is left off.
- OpenShore has its own **Privacy Policy** (`/privacy/`),
  **Terms of Use** (`/terms/`) and **Support** (`/support/`), on the same
  frame (`src/ent-privacy.njk`, `ent-terms.njk`, `ent-support.njk`), linked
  from its footer. They cover the Enterprise pages and design-partner email,
  not a product. Each claim matches the code: the pages set no cookies (the
  tour's sign-in, and its cookie, went on 2026-11-20), and the two film pages load
  Google Fonts. Change the policy with either. Until 2026-11-16 these
  addresses redirected to the personal product's pages, so App Store
  Connect's privacy and support URLs must name `/os-code/privacy/` and
  `/os-code/support/`.
- `openshore.ai/os-code/` is **OS Code by OpenShore**, the free personal
  coding agent (`src/os-code.njk`, the dark frame `base.njk`), always by its
  full name on the site. Every page of it sits under `/os-code/`: its tabs
  (`/os-code/llm-choice/`, `/os-code/sustainability/`, `/os-code/ethics/`,
  `/os-code/self-hosting/`), its privacy policy (`/os-code/privacy/`), terms
  (`/os-code/terms/`) and support (`/os-code/support/`). They were under
  `/about/` until 2026-11-16 and at the root before that; `/about/...` and
  the old tab addresses 301 here. These are the personal product's own: OpenShore
  will get its own policy and terms. `/oscode/` 301s to `/os-code/`. Stripe's
  return addresses (`/os-code/?checkout=success`) land on this page directly.
- The web app (the OpenShore.ai app in a browser) is at
  **`openshore.ai/os-code/app/`**. Its bundle sits in `src/webapp/` and
  passes through to that folder. Do not edit it here: it is built from
  `openshore.code.ai/app` (`pnpm build:web`, base `/os-code/app/`) and
  committed by that repo's **Publish web app** workflow
  (`.github/workflows/web.yml`). Its service worker is scoped to its folder.
  `/sw.js` at the root retires the worker the app registered there while it
  lived at `/` (2026-11-07 to 2026-11-16).
- `/auth-callback` stays at the root, the address the account backend
  allows: the Worker answers it with the app's page from `/os-code/app/`
  (`worker/appShell.js`), so an emailed sign-in link returns into the app.
- Every page carries one foot line to `/os-code/` (`_includes/sitefoot.njk`).
- `/sign-in/continue/`, `/download/<platform>` and `/os-code/catalog*.json`
  keep their addresses; live clients use them.
- The copy gate (`scripts/check-copy.mjs`) skips the app's `assets/`: that is
  not this site's copy, and the app's own em-dash test holds its source. The
  founder's tagline is the one em dash it lets through, on `/` and the films.

## Design partners, security and the call link (2026-11-18)

- The product is just **OpenShore** (founder, 2026-11-18): no "for
  Enterprise" in titles, labels or copy. On 2026-11-24 the founder took the
  animated "for Enterprise, then for Startups" beat out of both films too:
  their title cards read just "OpenShore" (hand patches, like "The way out").
- **Data Foundations is not an agent** (founder, 2026-11-24). It is the layer
  every agent works from; the tour lists the five agents and names Data
  Foundations beside them, never as a sixth.
- **The pricing row names the agents**: "Each Expert Agent" (capitalized), with the five
  listed, on Pricing and in the program PDF (founder, 2026-11-24).
- The home page carries a **Security and privacy** section
  (`_includes/ent-security.njk`) right after the commission demo, and a
  trust line under the hero buttons. Each card states a rule from the
  product's design; no certifications are claimed.
- The design partner offer sits in the closing section (revised
  2026-11-18): a 90-day pilot with no OpenShore fee, a one-time $5,000
  setup credited against the first year if the partner stays, then a
  founding price of $500 a bot per month locked for two years, or they
  leave. In return: a signed agreement, a sponsor, an owner and a technical
  contact, a dedicated cloud account, past commission statements to test
  against, and a review every two weeks. The Pricing section states the
  list prices up front (since 2026-12-07, founder: no seat taxes. Workspace
  in flat brackets, Starter $0 up to 15 people, Growth $249 for 16 to 50,
  Scale $699 for 51 to 150, contact us above that; $500 an Expert Agent a
  month; AI and storage at cost; Self-Service Setup free or the Dedicated
  2-Week Backend Setup at $5,000 once, waived for the first 5 design
  partners and no longer credited against the first year. Outcome Services
  is off the price list). These match the Design Partner Program doc and the
  business plan; change them together. Spelled out on 2026-11-19 after a
  cold read: the setup is paid at install and is kept if the partner leaves
  at day 90; the founding price is today's list price held for two years
  (not a discount); the technical contact need not be an engineer.

## Home page focus (2026-11-19, settled 2026-11-20)

- The hero: the turning ring of TEAM, AI, AGENTS and APPS with the mark
  surfacing in it (`static/enterprise/orbit.js`), the headline "Grow your
  business, not your headcount." (founder, 2026-11-24, the consensus pick of
  three, after a friend's read took the site for a copilot with a
  self-hosted backend: the hook is the payoff, scaling without hiring the
  executives to build it; before that, briefly, "AI experts that already
  know the job.", and before that "AI agents working alongside your team.",
  "The operating platform for growing startups", then briefly "Operations
  run by AI agents. Your team focused on customers."), then the first
  paragraph, which says what it is: "AI agents built by domain experts to
  work alongside your teams in sales ops, finance, supply chain, and more.
  They share one context across every app you use and run on any AI model.
  All on a private server in your own cloud." (The private cloud added
  2026-11-24, founder: it is a separator, so it belongs in the opening.
  "Your data stays yours." closed it briefly the same day, then came off.) (founder, 2026-11-24: the shared context across every app is
  the point to make, not "works with Slack or Teams", which Connections
  still lists.) The founder's bet: the hook is the agents running
  operations, and the one workspace wins people over once they use it, so
  the hero sells the agents and does not pitch the platform; the demos show
  it. The home page's description, the site's default description and the
  program PDF (`partnerProgram.js`) carry the same idea as a full sentence:
  "OpenShore gives your team AI agents built by domain experts for sales
  ops, finance, supply chain, and more, with one context across every app
  you use, so you grow your business, not your headcount." Keep them in step. No visible subhead.
- On a desktop (900px and wider, with a mouse; founder, 2026-11-24) the ring
  beside the headline is a fifth larger (`--orb-scale` in enterprise.css,
  read by orbit.js) and centred on the headline and paragraph, not the
  button. Both films, the home page's and the platform page's product tour,
  play in their windows as the page opens: muted, on a loop, with only Mute
  and Full screen (`static/enterprise/film-embed.js` loads each film with
  `?embed`, which the film pages handle; the page holds a film while it is
  scrolled out of sight). Phones, tablets and reduced motion keep the
  poster that opens the film full page.
- The status pill in the header reads "Piloting now. Design with us." on
  every page. It stands still (no
  ticker) and is never cut off: on a narrow phone each sentence takes its
  own line.
- The home page plays all five worked examples behind tabs, Sales ops first,
  under "AI agents that run your operations" (2026-11-24). The product tour
  no longer repeats them: its Agents section links to them (`/#bots-h`).
  `ent-demos.njk` takes `demoIds` to choose.
- The setup box keeps the title "No CTO or CIO needed" and names the
  technical contact: whoever holds the cloud and admin accounts today, often
  an operator, not an engineer.
- Why we build it (the Greiner chart) sits on the home page again since
  2026-11-21 (founder), just below Connections (after the bots and
  before Connections until later that day),
  with its copy cut to a few sentences. About now runs Our mission, Growth
  principles, The founder. `charts.js` loads on the home page only. The
  source note ends "The OpenShore paths show where we come in."
- Every why line carries a checked figure: the inventory study is described
  by its size (nearly 370,000 records, 37 stores), and the analytics line
  carries the carriers' 5.9% average 2026 rate rise.
- The setup term: the $5,000 setup is paid when we install, credited against
  the first year if the partner stays, and covers the setup work if they
  leave at day 90. "At our cost" is now "with no OpenShore fee".
- The founder's tenure, on Pricing and About: more than 15 years in
  operations, the last 10 building the revenue operations, planning and AI
  systems behind businesses as large as $200B at Amazon, AWS and Microsoft.
- Support access (founder, 2026-11-18): privacy first, but OpenShore needs
  to maintain and improve each install. By default it sees service telemetry
  (errors, uptime, versions) with no customer content; the term was chosen
  on 2026-11-20 so it never reads as medical data.
  Deeper access is with the customer's permission, limited to that task,
  logged, and revocable; data is never sold or used to train AI models. It
  appears in the Security section, the design partner guardrails, the
  platform page's trust list and the privacy policy. The product
  (openshore.enterprise) must enforce it.
- Applying is by email for now. A three-question form and a Book a call
  link are built and deferred (founder, 2026-11-18) on the
  `site-form-and-calendar` branch.
- The OS Code by OpenShore foot line is off the OpenShore pages.
- `static/enterprise/commission.js` plays each worked example on its own
  clock and runs the tabs where there is more than one; without it every
  panel shows, still and complete.

## Cold-read fixes (2026-11-24)

From a startup founder's recorded first visit:

- **The films have a way out.** On `/enterprise/tour/` and `/enterprise/promo/`
  the cursor used to hide 3 seconds after load and never come back, the only
  control (Play the film) sat bottom centre where screen-share bars cover it,
  and nothing led back. Each film now has a "Back to OpenShore" link top left,
  Escape leaves (to the page that opened it, else the platform page or `/`),
  and the cursor hides only while the film plays and the mouse is still. These
  are hand patches to the exported film pages: if a film is re-exported,
  re-apply them (search for "The way out", and for "Embedded" for the
  desktop window mode).
- **The hero.** On a laptop the turning ring stands to the right of the
  headline (`.ent-hero-top`), so the film shows in the first screen; on a
  phone it stays above. Under the film, a static "Become a design partner"
  button goes to the offer at the foot of Pricing (founder, 2026-11-24).
- **The offer** at the foot of Pricing opens with four short checked lines
  instead of a paragraph, and the CFO line no longer repeats the terms.

Then, the same day (founder):

- **Agents, not bots.** One word everywhere: "agent" (no "bot", no
  "worker"). Each is named for its job in plain words: Sales ops agent (not
  "Sales agent", which reads as a person), Finance agent, Planning agent,
  Supply chain agent, Analytics agent. The two films carry the same words
  (hand patches to their visible text, like "The way out" above: re-apply
  them if a film is re-exported), and the sales example says
  "salesperson", not "rep".
- **Product tour: Any AI model.** "One chat" (shown in the film and the
  home page's demos) gave way to a section on the OpenShore Harness,
  OpenShore's own layer between the model and the team, which makes any
  capable large model work the same way: the same chats, agents and
  approvals. Describe only what the harness does; the founder confirms
  anything new. Each agent is its own harness inside the OpenShore Harness,
  contained and held to OpenShore's standards of quality and security,
  whatever the model (the Agents section); "Built to be trusted" opens with
  any model, no lock-in, and the harnesses lessening each model's
  volatility so agents stay steady (founder, 2026-11-24). The tour's poster (`tour-poster.jpg`) was recaptured from
  the film's title card (at 8 s, 1280 by 720 at 1.5x) so its chips say
  Agents.
- **All five agents on the home page**, behind tabs, Sales ops first (the job
  the pilot starts with). The one-line "More bots" list is gone. In the app
  frame every example shows the same four channels with its own lit.
- **Pricing is the price list alone.** The calculator (`ill-pricing.njk`,
  `pricing.js`) is removed.
- **Free setup for the first 5 design partners** (15 until the founder cut it
  on 2026-11-24), stay or leave; from the 6th, the $5,000 terms above apply. The count lives in
  `src/_data/pilot.js`: raise `taken` when a partner signs. Pages show
  "N of 5 left" only once the first is taken, and drop "free" once all 5
  are. The main button reads "Book a demo" and opens an email to the
  founder with a few lines to fill in (2026-11-24; briefly "Become a design
  partner. Book a demo.", and before that "Apply for a free pilot", linking
  to the offer on Pricing). It sits at the end of the sticky tab row on a
  desktop (760px and wider) and floats at the foot of the screen on a phone
  or tablet, always on screen. A calendar link may join it later.
- **One design partner box** (founder, 2026-11-24): the offer at the foot of
  Pricing (`_includes/ent-partner.njk`) is the only design partner box on
  the site, also at the foot of the home page. The short card it replaced
  is gone.
- **The program as a PDF.** The offer at the foot of Pricing keeps the
  summary (who it is for, four lines, how to apply) and links to
  `/enterprise/openshore-design-partner-program.pdf`, four branded pages:
  the agents, how the pilot runs, you get / we ask / guardrails, the costs
  and the founder. Its words live in `src/_data/partnerProgram.js`;
  `npm run pdf:partners` renders it in the site's own fonts and colours
  (needs Playwright with Chromium). Re-render and commit it whenever the
  program, the prices or `pilot.js` change.

## Phone layout (2026-12-21)

The founder asked for the phone version to be rebuilt to the structure of
stripe.com's phone site, keeping OpenShore's own paper, ink and sea colours,
the mark and the turning ring. The rule for this pass: wording and where
content lives change on every screen; layout changes only below 760px.

- **Its own stylesheet.** `src/static/enterprise/mobile.css` loads below
  760px only (`media` on its link in `ent-layout.njk`), after
  `enterprise.css`, and restyles the same markup. A desktop never reads it.
  Pieces that exist only for the phone carry `.m-only`, which
  `enterprise.css` hides from 760px up.
- **The header stays on screen** with the mark, a button and a menu (the
  button was Book a demo; see The marketplace leads, below). It
  replaces the tab row, the status pill and the floating button and mail
  glyph on a phone (the main ask is still always on screen, the 2026-11-24
  rule). The menu is a `details` element, so it works without scripts;
  `nav.js` closes it on Escape or a tap on a link and holds the page still
  behind it. The frosted bar is a pseudo-element on purpose: a blur on the
  header itself would trap the menu's full-screen panel inside the bar.
- **A section opens with one sentence**: a claim in ink, what backs it in
  grey. The two sit in `.ent-say`, which each of the two layout stylesheets
  draws as one running sentence. The small caps
  label stays above it; a label with no sentence under it is drawn as the
  title.
- **Titles say what the reader gets** (founder: "Why we build it" was a
  weird frame for a title; use Stripe's voice as the standard). Changed on
  every screen: "Why we build it" is "The growth curve", titled "Scale past
  the crises every startup hits."; the examples are "Agents at work" under
  "AI agents that run your operations."; Connections is "Connect the tools
  you already use."; What OpenShore is gains "Your team and expert AI
  agents, working as one."; Platform's One workspace gains "Take work from a
  first chat to a live dashboard.", its three steps are "Spin up a project
  from any chat", "Automate the work that repeats" and "Trace every number
  to its source", "An agent for each corporate function." is "An expert
  agent for every function.", and Built to be trusted gains "Agents propose.
  People approve."; Studio's is "Turn what you know into an agent that does
  the work."
- **The growth chart is back on the home page**, below Connections, on every
  screen (`_includes/ent-growth.njk`). About now opens on the mission, its
  h1.
- **The home page on a phone**, top to bottom: the ring on a wash of the sea,
  the headline with its second half in the sea colour, the
  paragraph, Become a design partner and See the platform, the film, the
  connected apps passing in one line (names from `connections.js`, no
  logos), what OpenShore is, the examples, a dark band with the Security
  page's headline and four of its cards' titles, Connections, the growth
  chart, the offer.
- **The security cards' words live in `src/_data/secPoints.js`**, read by
  the Security page and the home page's band, so the two cannot drift. The
  band adds no claim of its own.
- Security's cards and About's principles lose their boxes on a phone (an
  icon or a number, a title, a line, a hairline between); Pricing's groups
  and Platform's steps become cards.
- Checked at 320, 360, 393, 430, 600 and 740px, with Reduce Motion, and
  with scripts off. OS Code by OpenShore's pages (`/os-code/`, the dark
  frame) are not part of this pass.

## The marketplace leads (2026-12-21)

After a cold read, the founder set the positioning: the hook is the agent
marketplace, and the multiplayer AI workspace is where the agents live. This
replaces the 2026-11-24 bet above (sell the agents, do not pitch the
platform) and the headline with it. On every screen:

- **The headline** is "AI agents built by real experts, working alongside
  your team." (founder, 2026-12-21; it replaced "AI agents built by the
  experts who do the job.", which left open whose job, and then "Expert AI
  agents that work alongside your team.", to say plainly that people build
  them). Experts build their agents and publish its updates; they do not
  manage the work inside a customer's company, so copy does not say
  "managed by". The paragraph under it no longer repeats the headline: it
  names the marketplace, the functions, the multiplayer AI workspace and
  that it is open to design partners. "Grow your business, not your
  headcount." is the title of the closing offer (it replaced "Build the
  future of your business."): the promise, once the reader knows the
  product. It is also the home page's link preview title (`pageOgTitle`,
  read by `og:title`); the browser tab and search title keep the tagline. The marketplace section under it is titled
  "Pick the agents your team needs." so "expert" is not said twice. The
  paragraph under it names the marketplace, the multiplayer AI workspace and
  that it is open now to design partners. "Grow your business, not your
  headcount." stays as the end of the page's description and the site's
  default description, which now open on the marketplace, and so does the
  program PDF (`partnerProgram.js`, December 2026 edition).
- **The marketplace is open to design partners, and the site says only
  that** (founder, 2026-12-21). `_includes/ent-market.njk` shows one card
  for each agent, read from `src/_data/entDemos.js` (`tab`, `icon`, `more`),
  under a tag that says "Open to design partners". A card shows "Built by"
  only when the data names a real person (`by`); none is named yet and none
  is invented. The last card sends an expert to Studio. No prices there.
- **Multiplayer is one word**, and it describes the workspace; it is not the
  headline. The examples are now "Where they work", titled "They work where
  your team works.", and Platform's opening names the multiplayer AI
  workspace. Under the examples sits the first of Platform's own screens (a
  chat between two people and an agent that becomes a project).
- **Trust is said once on the home page**, approval first: "Agents propose.
  People approve.", then the private cloud, then the four titles from
  `secPoints.js` (`lead` puts approval first), drawn as one dark band on
  every screen. The opening paragraph no longer carries the private cloud.
- **One ask**: Become a design partner (`pilot.ask`, to the offer on
  Pricing) is the tab row's button, the floating one and the phone header's
  (as "Join the pilot", so the row fits). Book a demo, the main button from
  2026-11-24, is the second ask: in the phone menu and a link in the offer.
- **The founder is on the home page** (`_includes/ent-founder-note.njk`):
  his photo and the first and last paragraphs of his profile, word for word
  from `growWithUs.js`, above the offer. The growth chart stays last before
  them.
- **The home page, top to bottom**: the opening, the marketplace, where they
  work (the examples and one screen), trust, Connections, the growth curve,
  the founder, the offer. The two What OpenShore is cards are gone; their
  points are the marketplace and workspace sections.
- The menu's page lock clips the root only (a clipped body carried the
  sticky header off screen when the menu opened partway down a page).

## Desktop layout (2026-12-21)

The founder asked for the same rebuild from 760px up, modelled on
stripe.com's desktop site and on the decisions already made for the phone.
No wording changed in this pass; the phone pages are pixel for pixel what
they were.

- **Its own stylesheet.** `src/static/enterprise/desktop.css` loads from
  760px up only (`media` on its link), after `enterprise.css`, and restyles
  the same markup. A phone never reads it. Pieces only a desktop shows carry
  `.d-only`. So there are three sheets: `enterprise.css` for what every
  width shares, `mobile.css` below 760px, `desktop.css` from 760px.
- **One bar at the top.** The mark, the six pages and two buttons sit in one
  frosted row that stays on screen: Book a demo, outlined, and Become a
  design partner, filled. It is still two pieces of markup (`.ent-top` and
  `.ent-tabs`); the tab row is pulled up over the header. Book a demo leaves
  the bar under 1140px and the main button reads "Join the pilot" under
  900px, so the six pages always fit. The status pill ("Piloting now.
  Design with us.") is gone from every screen (founder, 2026-12-21: the
  headline's paragraph already says the marketplace is open to design
  partners), and the floating button and mail glyph are gone
  on a desktop, since the bar never leaves.
- **Two hairlines frame the column**, top to bottom, and each section is cut
  off by one across it. The dark band and the wash behind the ring are the
  only things that run past them to the edge of the window.
- **The home page**: the headline on the left in two tones with the ring on
  a wash of the sea to its right, the film at the full width of the column,
  the connected apps passing in one line, the marketplace as three cards a
  row, the examples in the app window with the rule loop as one wide card,
  the dark band, Connections, then the growth curve, the founder and the
  offer each as two columns (the title on the left).
- **A marketplace card shows one example** on a desktop: the action a person
  approved and the figure that came of it, read from the same agent's
  example in `entDemos.js` (its last `chip` and `stmt`), under the word
  Example. Where the chat's own last figure would not read alone, `card`
  words it for the card from the same example: Planning shows "Trim
  November ads by $12,000" and "Back on plan", not "$0 over plan".
- **Inner pages**: the first title of a page is larger; check lists become
  rows of three or four columns under a rule; Platform's steps put the title
  on the left and its paragraph on the right above a full-width screen;
  Pricing sets group names beside their lines and draws the four workspace
  sizes as cards; the footer is in columns.
- Checked at 760, 800, 900, 1024, 1100, 1280, 1440, 1920 and 2560px, with
  motion on and with Reduce Motion, and with scripts off (the ring is drawn
  by a script, so the opening shows the wash alone).

## Build

```
npm ci
npm run build     # eleventy -> _site, then the em-dash copy gate
npm run serve     # local dev server
```

## Deploy — Cloudflare Pages

Same pattern as the sibling repos: zero repo secrets (GitHub App OAuth, no
deploy key), DNS + TLS + cache live in one pane.

1. Cloudflare → **Workers & Pages → Create → Pages** → connect this repo.
   Build command `npm run build`, output directory `_site`.
2. **Custom domains** → add `openshore.ai` and `www.openshore.ai`; Cloudflare
   auto-creates the proxied DNS records and provisions TLS.
3. Pick a canonical host and 301 the other (redirect rule). SSL/TLS mode
   **Full (strict)**, **Always Use HTTPS** on.
4. **Security headers** via a Cloudflare Transform Rule (response headers):
   `Content-Security-Policy: frame-ancestors 'none'`,
   `X-Content-Type-Options: nosniff`,
   `Strict-Transport-Security: max-age=31536000; includeSubDomains`.
   (Fetchable CSP directives are also set as a `<meta>` in `base.njk`;
   framing/transport directives only work as real headers.)
   Exception (2026-11-25): the two films play in a frame on the home and
   platform pages (`/enterprise/film-embed.js`), so `/enterprise/promo/` and
   `/enterprise/tour/` (with and without the trailing slash) get
   `frame-ancestors 'self'` from a second rule in the same ruleset, with the
   same other two headers. Every other page stays `'none'`. If a film shows its
   poster and never plays, check that rule first.
5. `openshore.ai` (and `www`) must first be **removed as a custom domain from
   the `Open-Shore-LLC-Homepage` Pages project** — a domain can only be
   attached to one Pages project at a time.

## Search freshness: keeping Google, Bing and AI answers current (2026-11-21)

ChatGPT and Gemini answer from search indexes (Bing's, and Google's), not
from a live visit. The live site serves the current build to every crawler:
Cloudflare's AI-crawler blocking is off, robots.txt allows everything, and
Always Online is off. So when they quote old copy, the index is stale, and the
fix is to tell the engines the pages changed:

1. **Sitemap `lastmod`.** `src/static/sitemap.xml` carries a `lastmod` per
   page. When a page's visible copy changes, set its date to that day.
2. **IndexNow (Bing, ChatGPT search, Copilot).** After the deploy is live, run
   `npm run indexnow` (every sitemap URL) or `npm run indexnow -- /pricing/`.
   The key file `src/static/7f5e3fec076f4fe7836c2b18514ab07a.txt` proves
   ownership and must stay in place.
3. **Google (Gemini).** Google ignores IndexNow. In Google Search Console:
   **Sitemaps** → submit `https://openshore.ai/sitemap.xml`, then **URL
   inspection** → `https://openshore.ai/` → **Request indexing** (repeat for
   key pages). Bing Webmaster Tools has the same two steps and can import the
   site from Search Console.

## Download buttons (`/download/<platform>`)

The desktop tiles' Download buttons point at `/download/windows`,
`/download/linux`, `/download/linux-deb`, `/download/mac`, and
`/download/mac-intel` on this site. The static files are always served first;
only those paths (which have no file behind them) run the site's one script,
`worker/index.js` (wired as `main` in `wrangler.jsonc`). It answers with a
302 to the newest openshore-releases release file for that platform, so the
click downloads on the spot. Release file names carry the version and a Mac
build can land after Linux and Windows, so each platform takes the newest
release that actually has its file (`worker/downloads.js`, tested by
`npm test`). The release list is cached for ten minutes; any failure sends
the person to the releases page. An optional `GITHUB_TOKEN` Worker secret
lifts GitHub's anonymous rate limit; the cache makes it unnecessary today.

## Runtime and keys

The page carries a small client runtime (`src/static/openshore-app.js`) for
sign-in and Stripe checkout. It talks to Supabase from the browser using two
**public** values, both kept in one place (`src/_data/oscode.js`, `checkout`):

- `supabaseUrl` - the project's public REST/Auth origin. It is also the single
  source for the CSP `connect-src` in `base.njk`, so the policy can never
  drift from the endpoint the client actually calls.
- `publishableKey` - the Supabase **publishable/anon** key. Public by design:
  row-level security, not key secrecy, protects the data.

This is the same Supabase project (`lzlrlfdffwiypzreoldb`) the OpenShore app
itself talks to (`openshore.code.ai/app`, `VITE_SUPABASE_URL`) and the same
project whose edge functions (`openshore.code.ai/supabase/functions`) own
Stripe checkout/portal and the entitlement writes.

There are no service-role keys, no `STRIPE_SECRET_KEY`, no Cloudflare tokens
in this repo. Every real secret lives only in the Supabase edge-function
secrets. Keep it that way: only public, RLS-guarded values ever ship here.

`src/static/os-code/catalog.json` is the OpenShore model marketplace catalog,
published here by the `Publish model catalog` GitHub Actions workflow in
`openshore.code.ai` (`.github/workflows/catalog.yml`), which the app's
`config.catalog.url` default (`https://openshore.ai/os-code/catalog.json`)
expects at exactly this path. Do not move or rename it without updating both
that workflow and the app's default.

The Stripe checkout/portal edge functions still default their return URLs to
`openshore.ai/os-code/`, which is the OS Code by OpenShore page again
(2026-11-16), so they need no redirect.
