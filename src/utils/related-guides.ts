import { Guide } from '../config/guides';
import data from '../config/topics.json';

// Mirrored in scripts/prerender.js so crawlers and visitors see the same links.
const related = data.related as { [slug: string]: string[] };
export const industryProjects = data.industryProjects as {
  [slug: string]: number[];
};
export const topics = data.topics;

const hash = (s: string) =>
  Array.from(s).reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

/**
 * Three guides to read next. A guide points to the next ones in its own topic (wrapping
 * round), so every guide is linked from others; other pages use a hand-picked list, or a
 * spread over the first topic when they have none (area pages).
 */
export const relatedGuides = (slug: string, guides: Guide[], n = 3): Guide[] => {
  let slugs = related[slug];
  if (!slugs) {
    const topic = topics.find((t) => t.slugs.includes(slug));
    const pool = topic ? topic.slugs : topics[0].slugs;
    const start = topic ? pool.indexOf(slug) + 1 : hash(slug) % pool.length;
    slugs = [];
    for (let i = 0; i < pool.length && slugs.length < n; i += 1) {
      const s = pool[(start + i) % pool.length];
      if (s !== slug) slugs.push(s);
    }
  }
  return slugs
    .map((s) => guides.find((g) => g.slug === s))
    .filter((g): g is Guide => !!g);
};
