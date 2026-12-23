import notes from '../config/project-notes.json';
import calculator from '../config/calculator.json';
import impact from '../config/impact.json';

// Extra text for a project page, filled with that project's own size.
// Mirrored in scripts/prerender.js so crawlers and visitors read the same words.
interface Note {
  link: string;
  why: string;
  checks: string[];
  q: string;
  a: string;
}

const all = notes.projects as {
  [id: string]: { path: string; th: Note; en: Note };
};

export const projectNotes = (
  id: number | string,
  capacity: number | string | undefined,
  locale: 'th' | 'en'
) => {
  const hit = all[String(id)];
  const kw = Number(capacity) || 0;
  if (!hit || !kw) return null;
  const n = hit[locale];
  const kwh = kw * calculator.yieldKwhPerKwp;
  const co2 = (kwh * impact.factors.co2KgPerKwh) / 1000;
  const round = (v: number, step: number) =>
    (Math.round(v / step) * step).toLocaleString('en-US');
  const values: { [key: string]: string } = {
    kw: String(Math.round(kw * 100) / 100),
    kwh: round(kwh, 1000),
    co2: round(co2, 1),
    yield: calculator.yieldKwhPerKwp.toLocaleString('en-US'),
    factor: String(impact.factors.co2KgPerKwh),
  };
  const fill = (s: string) =>
    s.replace(/\{(\w+)\}/g, (m, key) => values[key] ?? m);
  const t = notes.text[locale];
  return {
    ...t,
    output: fill(t.output),
    co2: fill(t.co2),
    basis: fill(t.basis),
    path: hit.path,
    link: n.link,
    why: fill(n.why),
    checks: n.checks,
    q: n.q,
    a: fill(n.a),
  };
};
