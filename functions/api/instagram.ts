// GET /api/instagram — the latest Instagram posts for the homepage, trimmed and cached at the edge.
// Keeps Behold's free-plan request count low: Behold is called at most once per cache period per Cloudflare location.

import { INSTAGRAM_CACHE_SECONDS, INSTAGRAM_FEED_URL, trimBeholdFeed } from '../../src/lib/instagram';

const json = (body: unknown, maxAge: number) =>
  new Response(JSON.stringify(body), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': `public, max-age=${Math.min(maxAge, 3600)}`,
      'X-Content-Type-Options': 'nosniff',
    },
  });

export const onRequestGet: PagesFunction = async ({ request, waitUntil }) => {
  if (!INSTAGRAM_FEED_URL) return json({ posts: [] }, 300);

  const cache = caches.default;
  const cacheKey = new Request(new URL('/api/instagram', request.url).href);
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  let posts: ReturnType<typeof trimBeholdFeed> = [];
  try {
    const upstream = await fetch(INSTAGRAM_FEED_URL, { headers: { Accept: 'application/json' } });
    if (upstream.ok) posts = trimBeholdFeed(await upstream.json());
  } catch {
    posts = [];
  }

  // A failed or empty fetch is cached briefly so a Behold outage doesn't burn through the monthly limit.
  const ttl = posts.length > 0 ? INSTAGRAM_CACHE_SECONDS : 15 * 60;
  const stored = new Response(JSON.stringify({ posts }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': `public, max-age=${ttl}` },
  });
  waitUntil(cache.put(cacheKey, stored));
  return json({ posts }, ttl);
};
