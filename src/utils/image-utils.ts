import manifest from '../config/image-manifest.json';

type Entry = { id: string; w: number[] };
const images = manifest as { [url: string]: Entry };

// CMS photos are stored full size in Supabase (several MB each). scripts/optimize-images.py makes
// resized WebP copies in /img/cms and lists them in config/image-manifest.json. This returns the
// smallest copy that is at least `target` CSS pixels wide (times the screen's pixel ratio, capped),
// or the original URL when no copy exists (a new upload before the script is re-run).
export const pickImage = (url: string | undefined | null, target = 960): string => {
  if (!url) return '';
  const entry = images[url];
  if (!entry) return url;
  const dpr = typeof window === 'undefined' ? 1 : Math.min(window.devicePixelRatio || 1, 2);
  const want = target * dpr;
  const w = entry.w.find((x) => x >= want) ?? entry.w[entry.w.length - 1];
  return `/img/cms/${entry.id}-${w}.webp`;
};

// Width to ask for a full-bleed banner on this screen.
export const bannerWidth = () =>
  typeof window === 'undefined' ? 1600 : Math.min(window.innerWidth, 1600);
