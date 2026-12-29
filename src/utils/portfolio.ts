import status from '../config/project-status.json';

// One place that decides what counts as "installed" and what counts as "in operation".
// Projects are in operation unless listed under `installed` in project-status.json.
// Mirrored in scripts/prerender.js (plain Node cannot import this file).

export interface InstalledEntry {
  id: number;
  cod: string; // YYYY-MM
  kWp: number;
}

export const installedEntries: InstalledEntry[] = status.installed;

// The current month (YYYY-MM) in Bangkok. A listed project counts as operating from its COD month.
const monthNow = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 7);

export const isOperating = (id: number | string, month = monthNow()) =>
  !installedEntries.some((e) => String(e.id) === String(id) && e.cod > month);

export interface Portfolio {
  operatingSites: number;
  operatingKWp: number;
  installedSites: number;
  installedKWp: number;
}

// From a project list (capacity in kW). Entries in project-status.json that are not in the
// list yet are added to the installed totals using their own kWp.
export const portfolioFromProjects = (
  projects: { id: number | string; capacity: number | string }[]
): Portfolio => {
  let operatingSites = 0;
  let operatingKWp = 0;
  let installedSites = 0;
  let installedKWp = 0;
  const seen = new Set<string>();
  for (const p of projects) {
    seen.add(String(p.id));
    const kw = Number(p.capacity) || 0;
    installedSites += 1;
    installedKWp += kw;
    if (isOperating(p.id)) {
      operatingSites += 1;
      operatingKWp += kw;
    }
  }
  for (const e of installedEntries) {
    if (seen.has(String(e.id))) continue;
    installedSites += 1;
    installedKWp += e.kWp;
  }
  return { operatingSites, operatingKWp, installedSites, installedKWp };
};

// From the dashboard feed (impact.json: sites, kWp), which counts only sites past their COD date
// on the day it was built (`feedDate`). Listed projects the feed does not hold yet are added to the
// installed totals, and to the operating totals too once their COD month has arrived.
export const portfolioFromImpact = (
  sites: number,
  kWp: number,
  feedDate: string,
  month = monthNow()
): Portfolio => {
  const missing = installedEntries.filter((e) => e.cod > feedDate.slice(0, 7));
  const started = missing.filter((e) => e.cod <= month);
  const sum = (list: InstalledEntry[]) => list.reduce((n, e) => n + e.kWp, 0);
  return {
    operatingSites: sites + started.length,
    operatingKWp: kWp + sum(started),
    installedSites: sites + missing.length,
    installedKWp: kWp + sum(missing),
  };
};

export const codLabel = (cod: string, locale: 'th' | 'en') => {
  const [y, m] = cod.split('-').map(Number);
  const th = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const en = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return locale === 'th'
    ? `ติดตั้งแล้ว เริ่มเดินระบบ ${th[m - 1]} ${y + 543}`
    : `Installed, commercial operation from ${en[m - 1]} ${y}`;
};
