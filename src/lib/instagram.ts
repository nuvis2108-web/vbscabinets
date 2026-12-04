// Instagram feed for the homepage, served through Behold (behold.so, free plan).
// The free plan allows 1,200 feed requests a month and refreshes once a day, so the site never calls
// Behold from the browser: functions/api/instagram.ts fetches it at most every few hours and caches the result.

/** Behold JSON feed URL, e.g. "https://feeds.behold.so/abc123". Empty = the feed grid stays hidden. */
export const INSTAGRAM_FEED_URL = 'https://feeds.behold.so/bqjefA0v3QyHeChTj3D8';

/** How long the trimmed feed is cached at Cloudflare's edge. 6 hours ≈ 120 Behold requests a month per location. */
export const INSTAGRAM_CACHE_SECONDS = 6 * 60 * 60;

export const INSTAGRAM_MAX_POSTS = 6;

export interface InstagramPost {
  permalink: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  isVideo: boolean;
}

interface BeholdSize {
  mediaUrl?: string;
  width?: number;
  height?: number;
}

interface BeholdPost {
  permalink?: string;
  mediaType?: string;
  mediaUrl?: string | null;
  thumbnailUrl?: string;
  sizes?: { small?: BeholdSize; medium?: BeholdSize; large?: BeholdSize };
  altText?: string;
  prunedCaption?: string;
  caption?: string;
}

/** Keeps only what the page needs: a link, one mid-size image and a short description. */
export function trimBeholdFeed(data: unknown): InstagramPost[] {
  const posts: BeholdPost[] = Array.isArray(data)
    ? data
    : Array.isArray((data as { posts?: unknown })?.posts)
      ? (data as { posts: BeholdPost[] }).posts
      : [];

  return posts
    .map((post) => {
      const size = post.sizes?.medium ?? post.sizes?.small ?? post.sizes?.large;
      const image = size?.mediaUrl ?? post.thumbnailUrl ?? post.mediaUrl ?? '';
      const text = (post.altText || post.prunedCaption || post.caption || '').replace(/\s+/g, ' ').trim();
      return {
        permalink: post.permalink ?? '',
        image,
        width: size?.width ?? 700,
        height: size?.height ?? 700,
        alt: text ? text.slice(0, 140) : 'Recent VBS Closets & Cabinets post on Instagram',
        isVideo: post.mediaType === 'VIDEO',
      };
    })
    .filter((post) => post.permalink.startsWith('https://www.instagram.com/') && post.image.startsWith('https://'))
    .slice(0, INSTAGRAM_MAX_POSTS);
}
