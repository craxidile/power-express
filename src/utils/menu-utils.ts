import { MouseEvent } from 'react';

import facts from '../config/company-facts.json';

// Menu rows can carry a "?rand={{random}}" trick that forced a re-scroll when the visitor was
// already on the page. Links stay clean (/th/#contact); the re-scroll is done on click instead.
export const cleanMenuUrl = (url: string) =>
  url.replace(/\?rand=\{\{random}}/g, '').replace(/\{\{random}}/g, '');

export const menuHref = (locale: string, url: string) =>
  `/${locale}/${cleanMenuUrl(url)}`.replace(/\/{2,}/g, '/');

const HEADER_OFFSET = 40;

// If the link points at a section of the page we are already on, scroll there directly.
export const scrollIfSamePage = (
  e: MouseEvent,
  locale: string,
  url: string,
  pathname: string
) => {
  const href = menuHref(locale, url);
  const [path, hash] = href.split('#');
  if (!hash) return;
  if (path.replace(/\/$/, '') !== pathname.replace(/\/$/, '')) return;
  const el = document.getElementById(hash);
  if (!el) return;
  e.preventDefault();
  window.history.replaceState(null, '', `${path}#${hash}`);
  window.scrollTo({
    top: el.getBoundingClientRect().top + window.pageYOffset - HEADER_OFFSET,
  });
};

// The contacts table holds a bare https://www.linkedin.com for LinkedIn. Use the company page.
export const fixContactUrl = (type: string, url: string | null | undefined) => {
  if (type === 'linkedin' && (!url || /^https?:\/\/(www\.)?linkedin\.com\/?$/i.test(url))) {
    return `${facts.linkedinCompany}/`;
  }
  return url ?? '/';
};
