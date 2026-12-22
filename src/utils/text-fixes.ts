import axios from 'axios';

import fixes from '../config/copy-fixes.json';

// Wording fixes for CMS text (see config/copy-fixes.json). Mirrored in scripts/prerender.js.
const rules = (fixes.replace as string[][]).map(
  ([pattern, to]) => [new RegExp(pattern, 'g'), to] as [RegExp, string]
);
const overrides = fixes.localizations as {
  [key: string]: { th?: string; en?: string };
};

const projectOverrides = fixes.projects as {
  [id: string]: { [field: string]: { th?: string; en?: string } };
};

export const fixText = (s: string) =>
  rules.reduce((acc, [re, to]) => acc.replace(re, to), s);

const fixDeep = (v: unknown): unknown => {
  if (typeof v === 'string') return fixText(v);
  if (Array.isArray(v)) return v.map(fixDeep);
  if (v && typeof v === 'object') {
    const o = v as { [k: string]: unknown };
    const out: { [k: string]: unknown } = {};
    for (const k of Object.keys(o)) out[k] = fixDeep(o[k]);
    const ov = typeof o.key === 'string' ? overrides[o.key] : undefined;
    if (ov && out.text && typeof out.text === 'object') {
      out.text = { ...(out.text as object), ...ov };
    }
    // project rows are recognised by having both an id and a capacity
    const pj =
      o.capacity !== undefined ? projectOverrides[String(o.id)] : undefined;
    if (pj) {
      for (const f of Object.keys(pj)) {
        out[f] = { ...(out[f] as object), ...pj[f] };
      }
    }
    return out;
  }
  return v;
};

export const installTextFixes = () => {
  axios.interceptors.response.use((res) => {
    if ((res.config.url || '').includes('/functions/v1/')) {
      res.data = fixDeep(res.data);
    }
    return res;
  });
};
