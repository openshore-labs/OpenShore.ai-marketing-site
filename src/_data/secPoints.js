// The Security page's cards (_includes/ent-security.njk), kept here since
// 2026-12-21 so the home page's trust section (_includes/ent-trust-band.njk)
// shows the same titles and icons and the two cannot drift. Every line
// states how the product is built (the never-break rules and the
// architecture in openshore.enterprise). Copy never claims more than that
// design: no certification, no dates. Change a card in the same piece of
// work as the rule it states.
//
//   icon   the inside of a 24 by 24 svg, drawn with a stroke
//   band   true for the four the home page's band shows
//   lead   true for the one the home page shows first (approval, 2026-12-21)
export default [
  {
    icon: '<path d="M7 18h10.5a4 4 0 0 0 .4-8A6 6 0 0 0 6.3 9.2 4.4 4.4 0 0 0 7 18z" />',
    title: "Runs in your own cloud",
    body: "Every company gets its own OpenShore server, in its own cloud account. Your chats, files and records stay there, not in ours.",
    band: true,
  },
  {
    icon: '<circle cx="8" cy="15" r="4" /><path d="M11 12l8.5-8.5M16 7l2.5 2.5M13.5 9.5l2 2" />',
    title: "Your models, your keys",
    body: "Agents run on the model providers you choose, with keys kept in your own secret store. Switch providers whenever you like.",
    band: true,
  },
  {
    icon: '<circle cx="12" cy="12" r="9" /><path d="M7.8 12.3l2.8 2.8 5.6-5.8" />',
    title: "A person approves every change",
    body: "Agents propose and people decide. Anything that changes pay needs your revenue owner’s sign-off first.",
    band: true,
    lead: true,
  },
  {
    icon: '<rect x="5" y="3.5" width="14" height="17" rx="2.5" /><path d="M8.5 8.5h7m-7 3.5h7m-7 3.5h4" />',
    title: "Every action is logged",
    body: "An append-only audit log records what ran, which model it used, who approved it and what changed, including anything our team does.",
    band: true,
  },
  {
    icon: '<rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />',
    title: "Your sign-in, your permissions",
    body: "People sign in through your identity provider, like Google Workspace, Microsoft Entra ID or Okta, and the server enforces who sees what. No one sees another person’s pay or quota.",
  },
];
