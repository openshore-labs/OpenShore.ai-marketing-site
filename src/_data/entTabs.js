// The tabs under the OpenShore header (founder, 2026-11-16).
// Platform is the platform page (worker/enterpriseAccess.js gated it until
// 2026-11-20); the sign-in page the Worker draws carries the same tabs, so
// keep the two in step.
export default [
  // Tab names (founder, 2026-11-19): "Overview" and "About" say what is
  // behind them; "Solutions" and "Grow with Us" did not. About moved to
  // /about/ on 2026-11-23 (founder), so the tab and its address agree.
  { label: "Overview", href: "/" },
  // "Product Tour" is now "Platform", at the same address, and Studio sits
  // right of it (founder, 2026-12-09): the page for creators who turn their
  // expertise into agents for OpenShore.
  { label: "Platform", href: "/enterprise/platform/" },
  { label: "Studio", href: "/studio/" },
  // Pricing and Security get their own tabs (founder, 2026-11-19: reorganize
  // the site by proven UI research). Business buyers name pricing as the
  // information they need most and look for it in the main navigation, and
  // the security review is its own audience; both sections moved off the
  // home page, unchanged, so the home keeps to what OpenShore is and does.
  { label: "Pricing", href: "/pricing/" },
  { label: "Security", href: "/security/" },
  { label: "About", href: "/about/" },
];
