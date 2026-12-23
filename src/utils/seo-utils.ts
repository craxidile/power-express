import provinces from '../config/provinces.json';

// These helpers mirror scripts/prerender.js so the title and description that
// crawlers read in the prerendered HTML match what the app sets after it loads.

// Cut at a word boundary. Thai has no spaces, so use the browser's word segmenter.
const wordCut = (text: string, limit: number): string => {
  try {
    const Seg = (Intl as any).Segmenter;
    if (Seg) {
      let out = '';
      for (const { segment } of new Seg('th', { granularity: 'word' }).segment(text)) {
        if ((out + segment).length > limit) break;
        out += segment;
      }
      if (out.length >= limit * 0.6) return out;
    }
  } catch (e) {
    // fall through to a plain cut
  }
  return text.slice(0, limit);
};

export const clipText = (value: string, max = 160): string => {
  const t = value
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const sentence = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('。'));
  if (sentence > max * 0.55) return cut.slice(0, sentence + 1);
  return `${wordCut(cut, max - 1).replace(/[\s,;:\-–]+$/, '')}…`;
};

const TITLE_MAX = 62;

export const seoTitle = (title: string, siteName: string): string => {
  const full = `${title} | ${siteName}`;
  if (full.length <= TITLE_MAX) return full;
  if (title.length <= TITLE_MAX) return title;
  const cut = title.slice(0, TITLE_MAX - 1);
  return `${wordCut(cut, TITLE_MAX - 1).replace(/[\s,;:\-–]+$/, '')}…`;
};

type Localized = { th?: string; en?: string } | undefined;

export const provinceOf = (location: Localized, locale: 'th' | 'en') => {
  const text = `${location?.en ?? ''} ${location?.th ?? ''}`;
  const hit = (provinces as string[][]).find(
    ([en, th]) => text.includes(en) || text.includes(th)
  );
  return hit
    ? { name: locale === 'th' ? hit[1] : hit[2], area: hit[3] }
    : { name: '', area: '' };
};

export const projectSeo = (
  project: {
    title: { th: string; en: string };
    location?: Localized;
    capacity?: number | string;
    completion?: number | string;
    excerpt?: { th: string; en: string };
    details?: { th: string; en: string };
  },
  locale: 'th' | 'en'
) => {
  const name = clipText(project.title[locale], 500);
  const { name: prov } = provinceOf(project.location, locale);
  const kw = Number(project.capacity || 0);
  const kwText = kw ? String(Math.round(kw * 100) / 100) : '';
  // A carport project is not a rooftop one, so name it correctly.
  const carport = /carport|คาร์พอร์ต/i.test(name);
  const kindTh = carport ? 'โซลาร์คาร์พอร์ต' : 'โซลาร์รูฟท็อป';
  const kindEn = carport ? 'Solar Carport' : 'Rooftop Solar';
  const title = kwText
    ? locale === 'th'
      ? `${name}: ${kindTh} ${kwText} kW${prov ? ` ${prov}` : ''}`
      : `${name}: ${kwText} kW ${kindEn}${prov ? ` in ${prov}` : ''}`
    : name;
  const lead = kwText
    ? locale === 'th'
      ? `โครงการโซลาร์ ${kwText} kW ของ ${name}${prov ? ` ที่${prov}` : ''} แล้วเสร็จปี ${project.completion}. `
      : `${kwText} kW ${kindEn.toLowerCase()} for ${name}${prov ? ` in ${prov}` : ''}, completed ${project.completion}. `
    : '';
  const body = project.excerpt?.[locale] || project.details?.[locale] || '';
  return { name, prov, kwText, title, description: clipText(lead + body) };
};
