// openshore.ai's one piece of server code. Everything else is the static
// Eleventy build, served first by Workers Static Assets; only a path with no
// file behind it reaches this script, and it handles one thing:
//
//   /download/<platform>  ->  302 to the newest release file for it
//   /auth-callback        ->  the web app's own page (worker/appShell.js)
//
// The platform page and the product tour are public since 2026-11-20
// (founder). The sign-in they used to sit behind is kept, unrouted, in
// worker/enterpriseAccess.js, should a page ever need it again.
//
// so a "Download" button starts the download right there instead of sending
// the person to GitHub to find the right file (worker/downloads.js has the
// rules). The release list is cached for ten minutes per location, so GitHub
// sees a handful of requests an hour however busy the page is. A second copy
// is kept for a week as the last good answer: GitHub refuses anonymous
// lookups now and then (its rate limit is shared by every site on the same
// Cloudflare addresses), and then that copy answers instead (2026-12-21, a
// Mac button that sometimes landed on the releases page). Only when there is
// no copy at all (GitHub down, no file yet) does the person get the releases
// page, so a button never dead-ends.
//
// Optional: a GITHUB_TOKEN secret (a fine-grained token with no permissions,
// public repos only) lifts GitHub's anonymous rate limit. Not needed at this
// traffic with the cache.
import { PLATFORMS, RELEASES_PAGE, REPO, resolveDownload } from './downloads.js';
import { appShellRequest, isAppRoute } from './appShell.js';

const CACHE_SECONDS = 600;
const LAST_GOOD_SECONDS = 7 * 24 * 3600;

function cached(body, seconds) {
  return new Response(body, {
    headers: { 'content-type': 'application/json', 'cache-control': `public, max-age=${seconds}` },
  });
}

async function releases(env, ctx) {
  const api = `https://api.github.com/repos/${REPO}/releases?per_page=20`;
  const cache = caches.default;
  const key = new Request(api);
  const lastGoodKey = new Request(`${api}&last-good=1`);
  const hit = await cache.match(key);
  if (hit) return hit.json();
  const headers = {
    accept: 'application/vnd.github+json',
    'user-agent': 'openshore.ai-downloads',
  };
  if (env.GITHUB_TOKEN) headers.authorization = `Bearer ${env.GITHUB_TOKEN}`;
  let res;
  try {
    res = await fetch(api, { headers });
  } catch (err) {
    res = undefined;
  }
  const body = res && res.ok ? await res.text() : undefined;
  const list = body && JSON.parse(body);
  if (!Array.isArray(list)) {
    const last = await cache.match(lastGoodKey);
    if (last) return last.json();
    throw new Error(`GitHub answered ${res ? res.status : 'nothing'}`);
  }
  ctx.waitUntil(
    Promise.all([
      cache.put(key, cached(body, CACHE_SECONDS)),
      cache.put(lastGoodKey, cached(body, LAST_GOOD_SECONDS)),
    ]),
  );
  return list;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (isAppRoute(url.pathname)) {
      const shell = await env.ASSETS.fetch(appShellRequest(url));
      const res = new Response(shell.body, shell);
      // The address carries a one-time sign-in code: keep it out of caches and
      // out of any Referer the page might send.
      res.headers.set('cache-control', 'no-store');
      res.headers.set('referrer-policy', 'no-referrer');
      return res;
    }
    const m = /^\/download\/([a-z-]+)\/?$/.exec(url.pathname);
    if (!m || !(m[1] in PLATFORMS)) return env.ASSETS.fetch(request);
    let target = RELEASES_PAGE;
    try {
      target = resolveDownload(await releases(env, ctx), m[1]) || RELEASES_PAGE;
    } catch (err) {
      // Fall through to the releases page; the reason shows in the Worker logs.
      console.error('[download]', m[1], err instanceof Error ? err.message : String(err));
    }
    return new Response(null, {
      status: 302,
      headers: { location: target, 'cache-control': 'no-store' },
    });
  },
};
