// Post-build step: turns the single-page app shell into real HTML per route so
// search engines and AI crawlers that do not run JavaScript still get the title,
// description, structured data and readable content of every page.
//
// For each route it writes build/<locale>/<path>/index.html (a copy of the built
// index.html with page-specific <head> tags and content inside #root). React replaces
// the content as soon as the app loads. Also writes build/llms.txt and llms-full.txt.
const fs = require('fs');
const path = require('path');

const buildDir = path.join(__dirname, '..', 'build');
const siteUrl = 'https://powerexpress1980.com';
const siteName = 'Power Express';
const legalName = {
  th: 'บริษัท เพาวเวอร์เอ็กซ์เพรส1980 จำกัด',
  en: 'Powerexpress1980 Company Limited',
};
const apiPrefix = 'https://yttnuerixoafmhpdghdm.supabase.co/functions/v1';
const apiKey = 'sb_publishable_zBpJVvLrBXI_-CoV28r75w_hSubLVMx';
const locales = ['th', 'en'];
const ogImageDefault = `${siteUrl}/logo512.png`;
const author = {
  name: { th: 'ภานุวัจน์ ทองร่มโพธิ์', en: 'Panuwat Thongrompo' },
  title: { th: 'ประธานเจ้าหน้าที่บริหาร', en: 'Chief Executive Officer' },
};
const authorLinkedIn = 'https://www.linkedin.com/in/panuwat-thongrompo-18760b15/';
const impact = require('../src/config/impact.json');
const companyFacts = require('../src/config/company-facts.json');
const projectStatus = require('../src/config/project-status.json');
// Installed vs in operation (mirrors src/utils/portfolio.ts). impact.json counts every installed site.
const pendingList = projectStatus.installed || [];
const portfolio = {
  installedSites: impact.sites,
  installedKWp: impact.kWp,
  operatingSites: impact.sites - pendingList.length,
  operatingKWp: impact.kWp - pendingList.reduce((n, e) => n + e.kWp, 0),
};
const isOperatingId = (id) => !pendingList.some((e) => String(e.id) === String(id));
const codText = (cod, l) => {
  const [y, m] = cod.split('-').map(Number);
  const th = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const en = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return l === 'th' ? `ติดตั้งแล้ว เริ่มเดินระบบ ${th[m - 1]} ${y + 543}` : `Installed, commercial operation from ${en[m - 1]} ${y}`;
};

// Live portfolio facts for the impact/press pages and the author box.
const impactFacts = (projects, l) => {
  const kw = portfolio.installedKWp;
  const years = projects.map((p) => Number(p.completion)).filter(Boolean);
  const facts = [
    l === 'th' ? `จำนวนโครงการที่ติดตั้งแล้ว: ${portfolio.installedSites} โครงการ (เดินระบบแล้ว ${portfolio.operatingSites} โครงการ)` : `Projects installed: ${portfolio.installedSites} (${portfolio.operatingSites} in operation)`,
    l === 'th' ? `กำลังติดตั้งรวม: ${(kw / 1000).toFixed(2)} MW (${Math.round(kw).toLocaleString('en-US')} kW)` : `Total installed capacity: ${(kw / 1000).toFixed(2)} MW (${Math.round(kw).toLocaleString('en-US')} kW)`,
  ];
  if (years.length) facts.push(l === 'th' ? `ปีที่เริ่มดำเนินงานโครงการ: ${Math.min(...years)} ถึง ${Math.max(...years)}` : `Projects completed: ${Math.min(...years)} to ${Math.max(...years)}`);
  if (impact.kwh) {
    const f = impact.factors;
    const t = (impact.kwh * f.co2KgPerKwh) / 1000;
    facts.push(l === 'th' ? `ไฟฟ้าที่ผลิตได้สะสม: ${Math.round(impact.kwh).toLocaleString('en-US')} kWh (ข้อมูล ณ ${impact.asof})` : `Cumulative generation: ${Math.round(impact.kwh).toLocaleString('en-US')} kWh (as of ${impact.asof})`);
    facts.push(l === 'th' ? `ก๊าซเรือนกระจกที่หลีกเลี่ยงได้โดยประมาณ: ${Math.round(t).toLocaleString('en-US')} tCO2e (ใช้ค่า ${f.co2KgPerKwh} kgCO2e/kWh ตาม ${f.source})` : `Estimated greenhouse gas avoided: ${Math.round(t).toLocaleString('en-US')} tCO2e (using ${f.co2KgPerKwh} kgCO2e/kWh, ${f.source})`);
  }
  return facts;
};

// The Impact counter's bundled figures, as plain text for search engines and
// no-JS visitors (the live counter itself needs JavaScript).
const homeImpactLine = (l) => {
  const n = (v) => Math.round(v).toLocaleString('en-US');
  const t = (impact.kwh * impact.factors.co2KgPerKwh) / 1000;
  const mw = (portfolio.operatingKWp / 1000).toFixed(2);
  const imw = (portfolio.installedKWp / 1000).toFixed(2);
  return l === 'th'
    ? `ไฟฟ้าสะอาดที่ผลิตแล้ว ${n(impact.kwh)} kWh ลด CO₂ ได้ ${n(t)} ตัน จาก ${portfolio.operatingSites} โครงการที่เปิดดำเนินการแล้ว (COD) รวม ${mw} เมกะวัตต์ ติดตั้งแล้ว ${portfolio.installedSites} โครงการ รวม ${imw} เมกะวัตต์ (ข้อมูล ณ ${impact.asof} อัปเดตทุกวัน)`
    : `Clean electricity generated: ${n(impact.kwh)} kWh, avoiding ${n(t)} tonnes of CO₂, from ${portfolio.operatingSites} sites in operation (COD) totalling ${mw} MW; ${portfolio.installedSites} projects installed, ${imw} MW in total (data as of ${impact.asof}, updated daily).`;
};

const authorLd = (l) => ({
  '@type': 'Person',
  sameAs: [authorLinkedIn],
  url: authorLinkedIn,
  name: author.name[l],
  jobTitle: author.title[l],
  worksFor: { '@id': `${siteUrl}/#organization` },
});

const seoText = require('../src/config/seo-text.json');
const guides = require('../src/config/guides.json');

const ui = {
  th: {
    home: 'หน้าแรก',
    about: 'เกี่ยวกับเรา',
    projects: 'ผลงานและโครงการ',
    activities: 'ข่าวสารและกิจกรรม',
    assessment: 'ประเมินโซลาร์รูฟท็อปฟรี',
    guides: 'คู่มือ',
    capacity: 'กำลังผลิต',
    location: 'สถานที่',
    client: 'ลูกค้า',
    completion: 'ปีที่แล้วเสร็จ',
    contact: 'ติดต่อเรา',
    tel: 'โทร',
    email: 'อีเมล',
    address: 'ที่อยู่',
    faq: 'คำถามที่พบบ่อย',
    assessmentIntro:
      'ส่งบิลค่าไฟของโรงงานหรืออาคาร รับรายงานประเมินขนาดระบบและตัวเลขประหยัดที่เหมาะกับหน้างานฟรี ภายใน 48 ชั่วโมง ไม่มีค่าใช้จ่าย',
    assessmentTitle: 'ประเมินโซลาร์รูฟท็อปฟรี ส่งบิลค่าไฟ รับรายงานใน 48 ชั่วโมง',
    homeIntro:
      'Power Express ให้บริการโซลาร์รูฟท็อปแบบ PPA สำหรับโรงงานและธุรกิจในประเทศไทย ผู้ให้บริการลงทุนติดตั้งและดูแลระบบ ลูกค้าจ่ายเฉพาะค่าไฟที่ใช้จริงตามสัญญา โดยไม่ต้องลงทุนก้อนแรก',
    homeH1: 'โซลาร์รูฟท็อป PPA สำหรับโรงงานและธุรกิจ ลงทุน 0 บาท',
    services: [
      'โซลาร์รูฟท็อป PPA สำหรับโรงงานและอาคารพาณิชย์',
      'ออกแบบ ติดตั้ง และบำรุงรักษาระบบตลอดอายุสัญญา',
      'รายงานประเมินขนาดระบบและตัวเลขประหยัดฟรีภายใน 48 ชั่วโมง',
    ],
  },
  en: {
    home: 'Home',
    about: 'About us',
    projects: 'Projects',
    activities: 'News and activities',
    assessment: 'Free rooftop solar assessment',
    guides: 'Guides',
    capacity: 'Capacity',
    location: 'Location',
    client: 'Client',
    completion: 'Year completed',
    contact: 'Contact us',
    tel: 'Phone',
    email: 'Email',
    address: 'Address',
    faq: 'Frequently asked questions',
    assessmentIntro:
      'Send your factory or building electricity bill and get a free system size and savings estimate tailored to your site within 48 hours, at no cost.',
    assessmentTitle:
      'Free Rooftop Solar Assessment: Send Your Bill, Get a Report in 48 Hours',
    homeIntro:
      'Power Express provides rooftop solar PPA for factories and businesses in Thailand. We invest in, install and maintain the system, and you pay only for the electricity it produces under the contract, with no upfront capital.',
    homeH1: 'Rooftop Solar PPA for Factories and Businesses in Thailand, Zero Investment',
    services: [
      'Rooftop solar PPA for factories and commercial buildings',
      'Design, installation and maintenance for the whole contract term',
      'Free system size and savings assessment within 48 hours',
    ],
  },
};

const esc = (v) =>
  String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const plain = (v) =>
  String(v ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// Provinces where Power Express has projects: [match in location text, Thai name, English name].
const PROVINCES = require('../src/config/provinces.json');
const areaOf = (p) => {
  const text = `${(p.location && (p.location.en || '')) || ''} ${(p.location && (p.location.th || '')) || ''}`;
  const hit = PROVINCES.find(([en, th]) => text.includes(en) || text.includes(th));
  return hit ? hit[3] : '';
};
const provinceOf = (p, l) => {
  const text = `${(p.location && (p.location.en || '')) || ''} ${(p.location && (p.location.th || '')) || ''}`;
  const hit = PROVINCES.find(([en, th]) => text.includes(en) || text.includes(th));
  return hit ? (l === 'th' ? hit[1] : hit[2]) : '';
};

// Cut at a word boundary. Thai has no spaces, so use the word segmenter (same as src/utils/seo-utils.ts).
const wordCut = (text, limit) => {
  try {
    let out = '';
    for (const { segment } of new Intl.Segmenter('th', { granularity: 'word' }).segment(text)) {
      if ((out + segment).length > limit) break;
      out += segment;
    }
    if (out.length >= limit * 0.6) return out;
  } catch (e) {
    // fall through
  }
  return text.slice(0, limit);
};

const clip = (v, max = 160) => {
  const t = plain(v);
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  // prefer ending on a full sentence, then on a word boundary, so snippets do not stop mid-word
  const sentence = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('。'));
  if (sentence > max * 0.55) return cut.slice(0, sentence + 1);
  return `${wordCut(cut, max - 1).replace(/[\s,;:\-–]+$/, '')}…`;
};

// <title> target: about 60 characters including the brand suffix
const TITLE_MAX = 62;
const seoTitle = (title) => {
  const full = `${title} | ${siteName}`;
  if (full.length <= TITLE_MAX) return full;
  if (title.length <= TITLE_MAX) return title;
  const cut = title.slice(0, TITLE_MAX - 1);
  return `${wordCut(cut, TITLE_MAX - 1).replace(/[\s,;:\-–]+$/, '')}…`;
};

// Wording fixes for CMS text (src/config/copy-fixes.json); mirrored in src/utils/text-fixes.ts.
const copyFixes = require('../src/config/copy-fixes.json');
const fixRules = copyFixes.replace.map(([re, to]) => [new RegExp(re, 'g'), to]);
const fixDeep = (v) => {
  if (typeof v === 'string') return fixRules.reduce((acc, [re, to]) => acc.replace(re, to), v);
  if (Array.isArray(v)) return v.map(fixDeep);
  if (v && typeof v === 'object') {
    const out = {};
    for (const k of Object.keys(v)) out[k] = fixDeep(v[k]);
    const ov = typeof v.key === 'string' ? copyFixes.localizations[v.key] : undefined;
    if (ov && out.text && typeof out.text === 'object') out.text = { ...out.text, ...ov };
    return out;
  }
  return v;
};

const get = async (fn) => {
  try {
    const res = await fetch(`${apiPrefix}/${fn}`, { headers: { apiKey } });
    if (!res.ok) throw new Error(String(res.status));
    return fixDeep(await res.json());
  } catch (error) {
    console.warn(`prerender: could not load ${fn} (${error.message})`);
    return [];
  }
};

const loc = (obj, l) => (obj && (obj[l] || obj.th || obj.en)) || '';
const url = (l, p) => `${siteUrl}/${l}${p ? `/${p}` : ''}`;

const buildOrg = (contacts, l) => {
  const find = (type) => contacts.find((c) => c.type === type);
  const tel = find('tel');
  const email = find('email');
  const address = find('address');
  const facebook = find('facebook');
  const linkedin = find('linkedin');
  const sameAs = [facebook && facebook.url, `${companyFacts.linkedinCompany}/`, companyFacts.googleMaps].filter(Boolean);
  const telText = tel ? loc(tel.text, 'en') : '';
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${siteUrl}/#organization`,
    name: legalName.th,
    legalName: legalName[l],
    alternateName: [siteName, legalName.en],
    url: siteUrl,
    logo: `${siteUrl}/logo512.png`,
    image: ogImageDefault,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:30',
      closes: '18:30',
    },
    description: seoText.front[l].description,
    ...(telText && {
      telephone: `+66${telText.replace(/\D/g, '').replace(/^0/, '')}`,
    }),
    ...(email && { email: loc(email.text, 'en') }),
    ...(address && {
      address: {
        '@type': 'PostalAddress',
        streetAddress: loc(address.text, l),
        addressRegion: l === 'th' ? 'กรุงเทพมหานคร' : 'Bangkok',
        postalCode: '10330',
        addressCountry: 'TH',
      },
    }),
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'Thai juristic person registration no.',
      value: companyFacts.registrationNo,
    },
    taxID: companyFacts.registrationNo,
    founder: {
      '@type': 'Person',
      name: companyFacts.ceo[l],
      jobTitle: companyFacts.ceoTitle[l],
      sameAs: [companyFacts.linkedin],
    },
    areaServed: { '@type': 'Country', name: 'Thailand' },
    knowsAbout: [
      'Rooftop solar',
      'Solar PPA',
      'Power purchase agreement',
      'Industrial solar',
      'Factory electricity cost reduction',
    ],
    ...(sameAs.length && { sameAs }),
  };
};

const buildWebsite = (l) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  url: siteUrl,
  name: siteName,
  inLanguage: ['th', 'en'],
  publisher: { '@id': `${siteUrl}/#organization` },
});

const buildService = (l) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${siteUrl}/#service-solar-ppa`,
  name: l === 'th' ? 'โซลาร์รูฟท็อป PPA สำหรับโรงงานและธุรกิจ' : 'Rooftop Solar PPA for Factories and Businesses',
  serviceType: 'Rooftop solar power purchase agreement',
  description: ui[l].homeIntro,
  provider: { '@id': `${siteUrl}/#organization` },
  areaServed: { '@type': 'Country', name: 'Thailand' },
  audience: { '@type': 'BusinessAudience', audienceType: 'Factories and commercial buildings' },
});

const crumbs = (l, items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: it.url,
  })),
});

const nav = (l) => {
  const links = [
    [url(l, ''), ui[l].home],
    [url(l, 'project'), ui[l].projects],
    [url(l, 'solar-ppa'), guides.find((g) => g.slug === 'solar-ppa').text[l].title],
    [url(l, 'solar-rooftop-factory'), guides.find((g) => g.slug === 'factory-rooftop-solar').text[l].title],
    [url(l, 'guides'), l === 'th' ? 'คู่มือและบทความ' : 'Guides'],
    [url(l, 'faq'), guides.find((g) => g.slug === 'faq').text[l].title],
    [url(l, 'activity'), ui[l].activities],
    [url(l, 'about'), ui[l].about],
    [url(l, 'free-assessment'), ui[l].assessment],
    [url(l === 'th' ? 'en' : 'th', ''), l === 'th' ? 'English' : 'ภาษาไทย'],
  ];
  return `<nav><ul>${links.map(([h, t]) => `<li><a href="${h}">${esc(t)}</a></li>`).join('')}</ul></nav>`;
};

const pageExtra = require('../src/config/page-extra.json');

// Project list as a summary line plus a table (project, province, kW, year completed), built
// only from the project table, so search engines and answer engines can quote the portfolio.
const portfolioTable = (projects, l) => {
  const th = l === 'th';
  const rows = projects.map((pr) => ({
    id: pr.id,
    name: plain(loc(pr.title, l)),
    prov: provinceOf(pr, l),
    kw: Number(pr.capacity || 0),
    year: pr.completion,
  }));
  const totalKw = rows.reduce((a, r) => a + r.kw, 0);
  const provs = new Set(rows.map((r) => r.prov).filter(Boolean));
  const years = rows.map((r) => Number(r.year)).filter(Boolean);
  const fmt = (n) => (Math.round(n * 100) / 100).toLocaleString('en-US');
  const summary = th
    ? `โครงการที่เดินระบบแล้ว ${rows.length} โครงการ รวมประมาณ ${fmt(totalKw)} kW ใน ${provs.size} จังหวัด แล้วเสร็จระหว่างปี ${Math.min(...years)}–${Math.max(...years)}`
    : `${rows.length} operating projects, about ${fmt(totalKw)} kW in total, across ${provs.size} provinces, completed ${Math.min(...years)}–${Math.max(...years)}.`;
  const head = th ? ['โครงการ', 'จังหวัด', 'กำลังติดตั้ง (kW)', 'ปีที่แล้วเสร็จ'] : ['Project', 'Province', 'Capacity (kW)', 'Completed'];
  return `<p>${esc(summary)}</p><table><thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows
    .map(
      (r) =>
        `<tr><td><a href="${url(l, `project/${r.id}`)}">${esc(r.name)}</a></td><td>${esc(r.prov)}</td><td>${esc(fmt(r.kw))}</td><td>${esc(r.year)}</td></tr>`
    )
    .join('')}</tbody></table>`;
};


// "How your PPA rate is set" box (src/config/rate-box.json): visible text for crawlers that
// do not run JavaScript, plus a FAQPage entry so answer engines can quote it.
const rateBox = require('../src/config/rate-box.json');
const rateBoxHtml = (l) => {
  const r = rateBox[l];
  return `<section><h2>${esc(r.title)}</h2><p>${esc(r.lead)}</p><ul>${r.points
    .map((x) => `<li>${esc(x)}</li>`)
    .join('')}</ul><p>${esc(r.outro)}</p><p><a href="${url(l, rateBox.guide)}">${esc(r.link)}</a></p></section>`;
};
const rateFaqLd = (l) => {
  const r = rateBox[l];
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: r.title,
        acceptedAnswer: { '@type': 'Answer', text: `${r.lead} ${r.points.join('; ')}. ${r.outro}` },
      },
    ],
  };
};

const extraList = (items, l, ordered = false) => {
  const tag = ordered ? 'ol' : 'ul';
  return `<${tag}>${items
    .map((it) => (Array.isArray(it) ? (it[1] ? `<li><a href="${url(l, it[1])}">${esc(it[0])}</a></li>` : `<li>${esc(it[0])}</li>`) : `<li>${esc(it)}</li>`))
    .join('')}</${tag}>`;
};
const aboutExtra = (l) => {
  const x = pageExtra.about[l];
  const g = pageExtra.glance[l];
  return `<section><h2>${esc(g.title)}</h2><p>${esc(g.text)}</p><p><a href="${url(l, g.link[1])}">${esc(g.link[0])}</a></p></section><section><h2>${esc(x.howTitle)}</h2>${extraList(x.howSteps, l, true)}</section><section><h2>${esc(x.verifyTitle)}</h2>${extraList(x.verify, l)}</section><section><h2>${esc(x.whereTitle)}</h2>${extraList(x.where, l)}</section>`;
};
const assessmentExtra = (l) => {
  const x = pageExtra.assessment[l];
  return [['getTitle', 'get', false], ['needTitle', 'need', false], ['nextTitle', 'next', true], ['readTitle', 'read', false]]
    .map(([t, k, o]) => `<section><h2>${esc(x[t])}</h2>${extraList(x[k], l, o)}</section>`)
    .join('');
};

const companyFactsBlock = (l) => {
  const f = companyFacts;
  const th = l === 'th';
  const mw = (portfolio.installedKWp / 1000).toFixed(1);
  const rows = [
    [th ? 'ชื่อนิติบุคคล' : 'Legal name', f.legalName[l]],
    [th ? 'เลขทะเบียนนิติบุคคล' : 'Registration no.', f.registrationNo],
    [th ? 'ทุนจดทะเบียน' : 'Registered capital', th ? `${f.registeredCapitalMillionBaht} ล้านบาท` : `THB ${f.registeredCapitalMillionBaht} million`],
    [th ? 'ประสบการณ์' : 'Experience', th ? `มากกว่า ${f.experienceYears.replace('+', '')} ปี` : `${f.experienceYears} years`],
    [th ? 'ผู้บริหาร' : 'Leadership', `${f.ceo[l]}, ${f.ceoTitle[l]}`],
    [th ? 'ผลงาน' : 'Track record', th ? `${portfolio.installedSites} โครงการ ติดตั้งรวมประมาณ ${mw} เมกะวัตต์ เดินระบบแล้ว ${portfolio.operatingSites} โครงการ` : `${portfolio.installedSites} projects installed, about ${mw} MW in total; ${portfolio.operatingSites} in operation`],
  ];
  return `<section><h2>${th ? 'ข้อมูลบริษัท' : 'Company facts'}</h2><ul>${rows.map(([k, v]) => `<li>${esc(k)}: ${esc(v)}</li>`).join('')}</ul></section>`;
};

const contactBlock = (contacts, l) => {
  const find = (type) => contacts.find((c) => c.type === type);
  const rows = [];
  const a = find('address');
  const t = find('tel');
  const e = find('email');
  if (a) rows.push(`<li>${ui[l].address}: ${esc(loc(a.text, l))}</li>`);
  if (t) rows.push(`<li>${ui[l].tel}: ${esc(loc(t.text, l))}</li>`);
  if (e) rows.push(`<li>${ui[l].email}: ${esc(loc(e.text, l))}</li>`);
  return `<section><h2>${ui[l].contact}</h2><p>${esc(legalName[l])}</p><ul>${rows.join('')}</ul></section>`;
};

const projectFacts = (p, l) =>
  `<ul><li>${ui[l].capacity}: ${esc(p.capacity)} kW</li><li>${ui[l].location}: ${esc(loc(p.location, l))}</li><li>${ui[l].client}: ${esc(loc(p.client, l))}</li><li>${ui[l].completion}: ${esc(isOperatingId(p.id) ? p.completion : codText((pendingList.find((e) => String(e.id) === String(p.id)) || {}).cod || '', l))}</li></ul>`;

const projectList = (projects, l) =>
  `<ul>${projects
    .map(
      (p) =>
        `<li><a href="${url(l, `project/${p.id}`)}">${esc(plain(loc(p.title, l)))}</a> (${esc(p.capacity)} kW, ${esc(p.completion)})</li>`
    )
    .join('')}</ul>`;

// "[text](path)" -> <a>; the text is escaped first.
const inline = (text, l) =>
  esc(text).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, t, h) => `<a href="${url(l, h)}">${t}</a>`);

const relatedProjects = (g, projects, l) => {
  if (!g.match) return [];
  return projects.filter((p) => {
    const loc = `${(p.location && p.location.th) || ''} ${(p.location && p.location.en) || ''}`;
    return g.match.some((k) => loc.includes(k));
  });
};

// Real project photos used in articles: { project: id, index: number | 'banner', alt: {th,en} }.
const photoSrc = (ph, projects) => {
  const pr = projects.find((x) => Number(x.id) === Number(ph.project));
  if (!pr) return null;
  const i = ph.index;
  return i === undefined || i === 'banner' ? pr.banner || pr.thumbnail : (pr.photos || [])[i] || null;
};

const figureHtml = (ph, projects, l) => {
  const src = photoSrc(ph, projects);
  if (!src) return '';
  const pr = projects.find((x) => Number(x.id) === Number(ph.project));
  return `<figure><img src="${esc(src)}" alt="${esc(ph.alt[l])}" width="1200" loading="lazy"/><figcaption>${esc(ph.alt[l])} · <a href="${url(l, `project/${pr.id}`)}">${esc(plain(loc(pr.title, l)))}</a> (${esc(pr.capacity)} kW)</figcaption></figure>`;
};

const guideImages = (g, projects) =>
  [g.hero, ...g.text.th.sections.map((x) => x.photo)]
    .filter(Boolean)
    .map((ph) => photoSrc(ph, projects))
    .filter(Boolean);

const guideBody = (g, l, projects) => {
  const t = g.text[l];
  const byline =
    g.kind === 'guide' && g.published
      ? `<p>${l === 'th' ? 'โดย' : 'By'} ${esc(author.name[l])}, ${esc(author.title[l])}, ${siteName} · ${g.published}</p>`
      : '';
  const related = relatedProjects(g, projects, l);
  const more = guides.filter((x) => x.slug !== g.slug && x.kind !== 'area').slice(0, 6);
  // area and industry pages link to each other and to the press page (same as the React screen)
  const siblings =
    g.kind === 'area' || g.kind === 'industry'
      ? guides.filter((x) => x.slug !== g.slug && (x.kind === 'area' || x.kind === 'industry' || x.slug === 'press'))
      : [];
  return (
    `<h1>${esc(t.title)}</h1>${byline}${g.hero ? figureHtml(g.hero, projects, l) : ''}<p>${esc(t.intro)}</p>` +
    (g.slug === 'impact' || g.slug === 'press'
      ? `<ul>${impactFacts(projects, l).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>`
      : '') +
    (g.slug === 'guides-hub'
      ? `<ul>${guides
          .filter((x) => x.kind === 'guide' && x.published)
          .map((x) => `<li>${x.hero ? figureHtml(x.hero, projects, l) : ''}<a href="${url(l, x.path)}">${esc(x.text[l].title)}</a><p>${esc(x.text[l].description)}</p></li>`)
          .join('')}</ul>`
      : '') +
    t.sections
      .map(
        (s) =>
          `<section><h2>${esc(s.heading)}</h2>${s.photo ? figureHtml(s.photo, projects, l) : ''}${s.body.map((b) => `<p>${inline(b, l)}</p>`).join('')}${
            s.bullets ? `<ul>${s.bullets.map((b) => `<li>${inline(b, l)}</li>`).join('')}</ul>` : ''
          }</section>`
      )
      .join('') +
    (related.length
      ? `<section><h2>${l === 'th' ? 'โครงการของเราในพื้นที่นี้' : 'Our projects in this area'}</h2>${projectList(related, l)}</section>`
      : '') +
    (t.faq.length
      ? `<section><h2>${ui[l].faq}</h2>${t.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}</section>`
      : '') +
    (g.kind === 'guide' && g.published && projects.length
      ? `<aside><h2>${l === 'th' ? 'เกี่ยวกับผู้เขียน' : 'About the author'}</h2><p>${esc(author.name[l])}, ${esc(author.title[l])}, ${siteName} · <a href="${authorLinkedIn}">LinkedIn</a></p><p>${
          l === 'th'
            ? `ทีมของเราออกแบบ ติดตั้ง และดูแลระบบโซลาร์รูฟท็อปและคาร์พอร์ตสำหรับโรงงานและธุรกิจ ปัจจุบันติดตั้งแล้ว ${portfolio.installedSites} โครงการ กำลังติดตั้งรวมประมาณ ${Math.round(portfolio.installedKWp).toLocaleString('en-US')} kW เนื้อหาในบทความอ้างอิงจากงานจริงหน้างาน`
            : `Our team designs, installs and maintains rooftop and carport solar for factories and businesses. We now have ${portfolio.installedSites} projects installed, with about ${Math.round(portfolio.installedKWp).toLocaleString('en-US')} kW in total. What you read here comes from real site work.`
        }</p></aside>`
      : '') +
    `<p><a href="${url(l, 'free-assessment')}">${esc(t.cta)}</a></p>` +
    (siblings.length
      ? `<nav><h2>${l === 'th' ? 'พื้นที่และอุตสาหกรรมที่เราให้บริการ' : 'Areas and industries we serve'}</h2><ul>${siblings
          .map((x) => `<li><a href="${url(l, x.path)}">${esc(x.text[l].title)}</a></li>`)
          .join('')}</ul></nav>`
      : '') +
    `<section><h2>${l === 'th' ? 'อ่านเพิ่มเติม' : 'Related pages'}</h2><ul>${more
      .map((x) => `<li><a href="${url(l, x.path)}">${esc(x.text[l].title)}</a></li>`)
      .join('')}</ul></section>`
  );
};

const stripHead = (html) =>
  html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta[^>]+name="description"[^>]*>/gi, '')
    .replace(/<meta[^>]+property="og:[^"]*"[^>]*>/gi, '')
    .replace(/<meta[^>]+name="twitter:[^"]*"[^>]*>/gi, '')
    .replace(/<link[^>]+rel="canonical"[^>]*>/gi, '')
    .replace(/<link[^>]+rel="alternate"[^>]*hreflang[^>]*>/gi, '')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '');

const ldScript = (id, data) =>
  `<script type="application/ld+json" id="${id}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

// Largest lazy chunk = the guide screen (it carries guides.json); preload it on guide pages.
const guideChunk = (() => {
  const dir = path.join(__dirname, '..', 'build', 'static', 'js');
  const files = fs.readdirSync(dir).filter((f) => /^\d+\.[0-9a-f]+\.chunk\.js$/.test(f));
  files.sort((a, b) => fs.statSync(path.join(dir, b)).size - fs.statSync(path.join(dir, a)).size);
  return files[0] ? `/static/js/${files[0]}` : null;
})();
// Each route's screen is a lazy chunk (named in App.tsx). Preload it from the HTML so it downloads
// alongside main.js instead of after it runs.
const assetFiles = require('../build/asset-manifest.json').files;
const screenChunkFor = (p) => {
  let name = null;
  if (p === 'about') name = 'about';
  else if (p === 'free-assessment') name = 'assessment';
  else if (p === 'project') name = 'project-list';
  else if (/^project\/\d+$/.test(p)) name = 'project';
  else if (p === 'activity') name = 'activity-list';
  else if (/^activity\/\d+$/.test(p)) name = 'activity';
  return name && assetFiles[`screen-${name}.js`] ? assetFiles[`screen-${name}.js`] : null;
};
const guidePathSet = new Set(require('../src/config/guides.json').map((g) => g.path));
const SR_ONLY = 'position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0';
// Same hero as the React front page (image + headline + button) so the first paint is styled
// and the hero image is part of the HTML; the SEO text follows, visually hidden.
const heroShell = (l, h1, headline, ctaText, ctaHref) =>
  '<section style="position:relative;height:100vh;min-height:100svh;background:#ccc;display:flex;flex-direction:column;justify-content:center;align-items:center;overflow:hidden">' +
  `<img src="/img/hero-1024.webp" srcset="/img/hero-640.webp 640w, /img/hero-1024.webp 1024w, /img/hero-1600.webp 1600w, /img/hero-1707.webp 1707w" sizes="100vw" alt="${esc(pageExtra.hero[l].alt)}" width="1707" height="960" fetchpriority="high" decoding="async" style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover"/>` +
  '<div style="position:absolute;left:0;top:0;width:100%;height:100%;background:rgba(0,0,0,.3)"></div>' +
  `<div style="position:relative;z-index:1;padding:0 24px;text-align:center;color:#fff"><h1 style="margin:0 auto;max-width:1100px;font-size:34px;line-height:1.25;font-weight:400">${esc(h1)}</h1><p style="margin:16px 0 32px;font-size:20px;line-height:1.3;font-weight:400">${esc(headline).replace(/\n/g, '<br/>')}</p>` +
  `<a href="${ctaHref}" style="display:inline-block;background:#ff7a3d;color:#fff;border-radius:999px;padding:12px 28px;text-decoration:none">${esc(ctaText)}</a></div></section>`;
let homeHero = null;
let bootShared = {};
let bootHome = {};
const bootScript = (isHome) =>
  `<script>window.__PE_API__=${JSON.stringify(isHome ? { ...bootShared, ...bootHome } : bootShared).replace(/</g, '\\u003c')}</script>`;
// Inline critical CSS: the prerendered text of inner pages is shown styled (logo bar, readable column,
// headings, lists) from the first paint, so a direct visit never shows a raw browser-default page
// while the app loads, and the text can still be the first thing painted (fast LCP).
const criticalCss =
  '<style id="pe-critical">html,body{margin:0}body{font-family:Inter,"Noto Sans Thai",system-ui,sans-serif;background:#fff;color:#1f2937;-webkit-font-smoothing:antialiased}' +
  '.pe-pre-bar{display:flex;align-items:center;height:72px;padding:0 24px;background:#0f1a12}.pe-pre-bar img{height:44px;width:auto}' +
  'main.pe-pre{max-width:960px;margin:0 auto;padding:40px 24px 80px;line-height:1.7;font-size:17px;overflow-wrap:anywhere}' +
  'main.pe-pre h1{font-size:34px;line-height:1.25;font-weight:600;margin:0 0 20px;color:#111}main.pe-pre h2{font-size:25px;line-height:1.3;font-weight:600;margin:40px 0 12px;color:#111}' +
  'main.pe-pre h3{font-size:19px;line-height:1.35;font-weight:600;margin:24px 0 8px;color:#111}main.pe-pre p{margin:0 0 14px}main.pe-pre ul,main.pe-pre ol{margin:0 0 16px;padding-left:24px}main.pe-pre li{margin:4px 0}' +
  'main.pe-pre a{color:#c2410c}main.pe-pre img{max-width:100%;height:auto}main.pe-pre table{border-collapse:collapse;max-width:100%}main.pe-pre td,main.pe-pre th{border:1px solid #e5e7eb;padding:6px 10px;text-align:left}' +
  '@media (max-width:640px){main.pe-pre{padding-top:28px;font-size:16px}main.pe-pre h1{font-size:28px}main.pe-pre h2{font-size:22px}}</style>';
const preBar = (l) =>
  `<div class="pe-pre-bar"><a href="/${l}"><img src="/logo-light.png" alt="Power Express" width="165" height="44"/></a></div>`;

const renderPage = (template, page, org, website, service, isHome) => {
  const { l, p, title, image, bodyHtml, extraLd, ogType, runtimeLd } = page;
  const description = clip(page.description);
  const fullTitle = seoTitle(title === null ? seoText.front[l].title : title);
  const canonical = url(l, p);
  const head = [
    `<title>${esc(fullTitle)}</title>`,
    `<meta name="description" content="${esc(description)}"/>`,
    `<link rel="canonical" href="${canonical}"/>`,
    `<link rel="alternate" hreflang="th" href="${url('th', p)}"/>`,
    `<link rel="alternate" hreflang="en" href="${url('en', p)}"/>`,
    `<link rel="alternate" hreflang="x-default" href="${url('th', p)}"/>`,
    `<meta property="og:title" content="${esc(fullTitle)}"/>`,
    `<meta property="og:description" content="${esc(description)}"/>`,
    `<meta property="og:type" content="${ogType || 'website'}"/>`,
    `<meta property="og:site_name" content="${siteName}"/>`,
    `<meta property="og:url" content="${canonical}"/>`,
    `<meta property="og:image" content="${esc(image || ogImageDefault)}"/>`,
    `<meta property="og:locale" content="${l === 'th' ? 'th_TH' : 'en_US'}"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    ldScript('ld-organization', org),
    ldScript('ld-website', website),
    bootScript(isHome),
    ...(screenChunkFor(p) ? [`<link rel="preload" as="script" href="${screenChunkFor(p)}"/>`] : []),
    ...(guideChunk && guidePathSet.has(p) ? [`<link rel="preload" as="script" href="${guideChunk}"/>`] : []),
    ...(isHome && homeHero
      ? [
          homeHero.endsWith('media/front/bg-slogan.jpg')
            ? '<link rel="preload" as="image" type="image/webp" href="/img/hero-1024.webp" imagesrcset="/img/hero-640.webp 640w, /img/hero-1024.webp 1024w, /img/hero-1600.webp 1600w, /img/hero-1707.webp 1707w" imagesizes="100vw" fetchpriority="high"/>'
            : `<link rel="preload" as="image" href="${esc(homeHero)}" fetchpriority="high"/>`,
        ]
      : []),
    ...(isHome ? [ldScript('ld-service', service)] : []),
    ...(extraLd || []).map((d, i) => ldScript(`ld-page-${i}`, d)),
    ...(runtimeLd ? [ldScript('seo-json-ld', runtimeLd)] : []),
  ].join('');

  let html = stripHead(template);
  html = html.replace(/<html lang="[^"]*"/i, `<html lang="${l}"`);
  html = html.replace('</head>', `${head}</head>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${
      isHome
        ? `<header style="${SR_ONLY}">${nav(l)}</header><main>${bodyHtml}</main>`
        : `${preBar(l)}<header style="${SR_ONLY}">${nav(l)}</header><main class="pe-pre">${bodyHtml}</main>`
    }</div>`
  );
  html = html.replace('</head>', `${criticalCss}</head>`);
  return html;
};

// Written as <path>.html (not <path>/index.html): Cloudflare Pages serves /th/solar-ppa
// from th/solar-ppa.html with a 200, whereas a folder index would 308 to a trailing slash.
const writePage = (rel, html) => {
  const file = path.join(buildDir, `${rel}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
};

(async () => {
  const templatePath = path.join(buildDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('prerender: build/index.html not found, run the build first');
    process.exit(1);
  }
  const template = fs.readFileSync(templatePath, 'utf8');

  const [projects, activities, contacts, media] = await Promise.all([
    get('list-all-projects'),
    get('list-all-activities'),
    get('list-all-contacts'),
    get('list-all-media'),
  ]);
  const homeKeys = [
    'list-all-benefits',
    'list-all-hero-banners',
    'list-latest-projects',
    'list-latest-activities',
    'list-all-partners',
  ];
  const homeData = await Promise.all(homeKeys.map((k) => get(k)));
  bootShared = {
    'list-all-localizations': await get('list-all-localizations'),
    'list-all-media': media,
    'list-all-contacts': contacts,
  };
  homeKeys.forEach((k, i) => {
    bootHome[k] = homeData[i];
  });
  // The project summary (counts, MW) is now worked out in the browser from the full project list.
  bootHome['list-all-projects'] = projects;
  homeHero = ((media || []).find((x) => x.key === 'front.banner-slogan') || {}).url || null;
  if (!projects.length || !contacts.length) {
    console.error('prerender: API data missing, refusing to write incomplete pages');
    process.exit(1);
  }

  const pages = [];
  for (const l of locales) {
    const t = ui[l];
    const bc = (...extra) =>
      crumbs(l, [{ name: t.home, url: url(l, '') }, ...extra]);

    pages.push({
      l,
      p: '',
      title: null,
      description: seoText.front[l].description,
      bodyHtml:
        (homeHero && homeHero.endsWith('media/front/bg-slogan.jpg')
          ? heroShell(
              l,
              t.homeH1,
              (((bootShared['list-all-localizations'] || []).find((x) => x.key === 'front.cta') || {}).text || {})[l] || t.homeH1,
              t.assessment,
              url(l, 'free-assessment')
            )
          : '') +
        `<div style="${homeHero ? SR_ONLY : ''}">` +
        `${homeHero && homeHero.endsWith('media/front/bg-slogan.jpg') ? '' : `<h1>${esc(t.homeH1)}</h1>`}<p>${esc(t.homeIntro)}</p>` +
        `<p>${esc(homeImpactLine(l))}</p>` +
        `<h2>${esc(pageExtra.glance[l].title)}</h2><p>${esc(pageExtra.glance[l].text)}</p><p><a href="${url(l, pageExtra.glance[l].link[1])}">${esc(pageExtra.glance[l].link[0])}</a></p>` +
        `<ul>${t.services.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` +
        `<p><a href="${url(l, 'free-assessment')}">${esc(t.assessment)}</a></p>` +
        `<section><h2>${t.projects}</h2>${projectList(projects, l)}</section>` +
        ['guide', 'info', 'industry', 'area']
          .map((kind) => {
            const group = guides.filter((g) => g.kind === kind);
            const label = { guide: t.guides, info: l === 'th' ? 'ข้อมูล' : 'Information', industry: l === 'th' ? 'อุตสาหกรรม' : 'Industries', area: l === 'th' ? 'พื้นที่ให้บริการ' : 'Areas we serve' }[kind];
            return `<section><h2>${label}</h2><ul>${group
              .map((g) => `<li><a href="${url(l, g.path)}">${esc(g.text[l].title)}</a></li>`)
              .join('')}</ul></section>`;
          })
          .join('') +
        contactBlock(contacts, l) +
        '</div>',
    });

    pages.push({
      l,
      p: 'about',
      title: seoText.about[l].title,
      description: seoText.about[l].description,
      extraLd: [bc({ name: t.about, url: url(l, 'about') })],
      bodyHtml: `<h1>${esc(seoText.about[l].title)}</h1><p>${esc(seoText.about[l].description)}</p>${companyFactsBlock(l)}${aboutExtra(l)}${contactBlock(contacts, l)}`,
    });

    pages.push({
      l,
      p: 'project',
      title: seoText.projects[l].title,
      description: seoText.projects[l].description,
      extraLd: [
        bc({ name: t.projects, url: url(l, 'project') }),
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: projects.map((pr, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: url(l, `project/${pr.id}`),
            name: loc(pr.title, l),
          })),
        },
      ],
      bodyHtml: `<h1>${esc(seoText.projects[l].title)}</h1><p>${esc(seoText.projects[l].description)}</p>${portfolioTable(projects, l)}`,
    });

    pages.push({
      l,
      p: 'activity',
      title: seoText.activities[l].title,
      description: seoText.activities[l].description,
      extraLd: [bc({ name: t.activities, url: url(l, 'activity') })],
      bodyHtml: `<h1>${esc(seoText.activities[l].title)}</h1><p>${esc(pageExtra.activity[l])}</p>${extraList(pageExtra.activity.links[l], l)}<ul>${activities
        .map((a) => `<li><a href="${url(l, `activity/${a.id}`)}">${esc(loc(a.title, l))}</a></li>`)
        .join('')}</ul>`,
    });

    pages.push({
      l,
      p: 'free-assessment',
      title: t.assessmentTitle,
      description: t.assessmentIntro,
      extraLd: [bc({ name: t.assessment, url: url(l, 'free-assessment') }), rateFaqLd(l)],
      bodyHtml: `<h1>${esc(t.assessmentTitle)}</h1><p>${esc(t.assessmentIntro)}</p><p>${esc(t.tel)}: 082-096-6595</p>${rateBoxHtml(l)}${assessmentExtra(l)}`,
    });

    for (const g of guides) {
      const gt = g.text[l];
      const faq = gt.faq.length
        ? {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: gt.faq.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }
        : null;
      const isArticle = g.kind === 'guide' || g.kind === 'industry';
      pages.push({
        l,
        p: g.path,
        title: gt.title,
        description: gt.description,
        image: guideImages(g, projects)[0],
        ogType: isArticle ? 'article' : 'website',
        runtimeLd: faq,
        extraLd: [
          bc({ name: gt.title, url: url(l, g.path) }),
          isArticle
            ? {
                '@context': 'https://schema.org',
                '@type': 'Article',
                headline: gt.title,
                description: gt.description,
                inLanguage: l,
                mainEntityOfPage: url(l, g.path),
                ...(g.published && { datePublished: g.published, dateModified: g.published }),
                author: g.kind === 'guide' ? authorLd(l) : { '@id': `${siteUrl}/#organization` },
                publisher: { '@id': `${siteUrl}/#organization` },
                image: guideImages(g, projects).length ? guideImages(g, projects) : ogImageDefault,
              }
            : {
                '@context': 'https://schema.org',
                '@type': 'WebPage',
                name: gt.title,
                description: gt.description,
                inLanguage: l,
                url: url(l, g.path),
                isPartOf: { '@id': `${siteUrl}/#website` },
              },
        ],
        bodyHtml: guideBody(g, l, projects),
      });
    }

    for (const pr of projects) {
      const name = plain(loc(pr.title, l));
      const prov = provinceOf(pr, l);
      const kw = Number(pr.capacity || 0);
      const kwText = kw ? String(Math.round(kw * 100) / 100) : '';
      // Descriptive title and description built from the project's own facts.
      const title = kwText
        ? l === 'th'
          ? `${name}: โซลาร์รูฟท็อป ${kwText} kW${prov ? ` ${prov}` : ''}`
          : `${name}: ${kwText} kW Rooftop Solar${prov ? ` in ${prov}` : ''}`
        : name;
      const lead = kwText
        ? l === 'th'
          ? `โครงการโซลาร์ ${kwText} kW ของ ${name}${prov ? ` ที่${prov}` : ''} แล้วเสร็จปี ${pr.completion}. `
          : `${kwText} kW rooftop solar for ${name}${prov ? ` in ${prov}` : ''}, completed ${pr.completion}. `
        : '';
      const desc = clip(lead + (loc(pr.excerpt, l) || loc(pr.details, l)));
      const photos = (pr.photos || []).slice(0, 6);
      const sameProv = projects.filter((x) => x.id !== pr.id && prov && provinceOf(x, l) === prov).slice(0, 5);
      const glance =
        kwText
          ? `<h2>${l === 'th' ? 'ภาพรวมโครงการ' : 'Project at a glance'}</h2><p>${esc(
              l === 'th'
                ? `ระบบโซลาร์ขนาด ${kwText} kW ของ ${name}${prov ? ` ที่${prov}` : ''} แล้วเสร็จในปี ${pr.completion} เป็นหนึ่งใน ${portfolio.installedSites} โครงการที่ Power Express ออกแบบ ติดตั้ง และดูแลระบบ ผลงานทั้งหมดรวมประมาณ ${Math.round(portfolio.installedKWp).toLocaleString('en-US')} kW`
                : `This ${kwText} kW system for ${name}${prov ? ` in ${prov}` : ''} was completed in ${pr.completion}. It is one of ${portfolio.installedSites} projects that Power Express designed, installed and maintains, about ${Math.round(portfolio.installedKWp).toLocaleString('en-US')} kW in total.`
            )}</p>`
          : '';
      const more =
        `<h2>${l === 'th' ? 'อ่านเพิ่มเติม' : 'Related reading'}</h2><ul>` +
        (pageExtra.project.caseStudies[pr.id] ? `<li><a href="${url(l, pageExtra.project.caseStudies[pr.id])}">${esc(pageExtra.project[l].caseStudy)}</a></li>` : '') +
        (areaOf(pr) && guidePathSet.has(`areas/${areaOf(pr)}`) ? `<li><a href="${url(l, `areas/${areaOf(pr)}`)}">${esc(pageExtra.project[l].areaPrefix + prov)}</a></li>` : '') +
        `<li><a href="${url(l, pageExtra.project[l].guide[1])}">${esc(pageExtra.project[l].guide[0])}</a></li>` +
        `<li><a href="${url(l, pageExtra.project[l].faq[1])}">${esc(pageExtra.project[l].faq[0])}</a></li>` +
        sameProv.map((x) => `<li><a href="${url(l, `project/${x.id}`)}">${esc(plain(loc(x.title, l)))} (${esc(x.capacity)} kW)</a></li>`).join('') +
        `</ul>`;
      pages.push({
        l,
        p: `project/${pr.id}`,
        title,
        description: desc,
        image: pr.banner || pr.thumbnail,
        ogType: 'article',
        extraLd: [
          bc(
            { name: t.projects, url: url(l, 'project') },
            { name: title, url: url(l, `project/${pr.id}`) }
          ),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: title,
            description: desc,
            inLanguage: l,
            image: pr.banner || pr.thumbnail,
            datePublished: pr.publishedAt,
            mainEntityOfPage: url(l, `project/${pr.id}`),
            author: { '@id': `${siteUrl}/#organization` },
            publisher: { '@id': `${siteUrl}/#organization` },
          },
        ],
        bodyHtml:
          `<h1>${esc(title)}</h1>${projectFacts(pr, l)}${glance}<p>${esc(plain(loc(pr.details, l) || loc(pr.excerpt, l)))}</p>` +
          photos.map((src) => `<img src="${esc(src)}" alt="${esc(title)}" width="520" loading="lazy"/>`).join('') +
          more +
          `<p><a href="${url(l, 'free-assessment')}">${esc(t.assessment)}</a></p>`,
      });
    }

    for (const a of activities) {
      const title = plain(loc(a.title, l));
      const desc = clip(loc(a.excerpt, l) || loc(a.details, l));
      pages.push({
        l,
        p: `activity/${a.id}`,
        title,
        description: desc,
        image: a.banner || a.thumbnail,
        ogType: 'article',
        extraLd: [
          bc(
            { name: t.activities, url: url(l, 'activity') },
            { name: title, url: url(l, `activity/${a.id}`) }
          ),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: title,
            description: desc,
            inLanguage: l,
            image: a.banner || a.thumbnail,
            datePublished: a.publishedAt,
            mainEntityOfPage: url(l, `activity/${a.id}`),
            author: { '@id': `${siteUrl}/#organization` },
            publisher: { '@id': `${siteUrl}/#organization` },
          },
        ],
        bodyHtml:
          `<h1>${esc(title)}</h1><p>${esc(plain(loc(a.details, l) || loc(a.excerpt, l)))}</p>` +
          (activities.length > 1
            ? `<nav><h2>${l === 'th' ? 'กิจกรรมอื่น ๆ' : 'More activities'}</h2><ul>${activities
                .filter((x) => x.id !== a.id)
                .map((x) => `<li><a href="${url(l, `activity/${x.id}`)}">${esc(plain(loc(x.title, l)))}</a></li>`)
                .join('')}</ul></nav>`
            : ''),
      });
    }
  }

  for (const page of pages) {
    const org = buildOrg(contacts, page.l);
    const html = renderPage(template, page, org, buildWebsite(page.l), buildService(page.l), page.p === '');
    writePage(page.p ? path.join(page.l, page.p) : page.l, html);
  }

  // llms.txt: a plain-language map of the site for AI assistants.
  const lines = [
    `# ${siteName} (${legalName.en})`,
    '',
    `> ${seoText.front.en.description}`,
    '',
    `${legalName.th} / ${legalName.en} provides rooftop solar PPA (power purchase agreement) for factories and businesses in Thailand. The provider invests in, installs and maintains the system; the customer pays only for electricity produced under the contract. Free assessment: send an electricity bill and receive a report within 48 hours. Contact: am@powerexpress1980.com, 082-096-6595, 444 MBK Tower 11th Floor, Phaya Thai Road, Pathum Wan, Bangkok 10330. Pages are available in Thai (/th) and English (/en).`,
    '',
    '## Facts',
    pageExtra.glance.en.text,
    '',
    '## Key pages',
    `- [Home](${url('en', '')}): overview of services`,
    `- [Free rooftop solar assessment](${url('en', 'free-assessment')}): submit a bill for a free assessment`,
    ...guides.map((g) => `- [${g.text.en.title}](${url('en', g.path)}): ${g.text.en.description}`),
    `- [Projects](${url('en', 'project')}): ${portfolio.operatingSites} operating and ${portfolio.installedSites - portfolio.operatingSites} installed rooftop and carport solar projects`,
    `- [About](${url('en', 'about')})`,
    `- [Thai version](${url('th', '')})`,
    '',
    '## Projects',
    ...projects.map(
      (p) =>
        `- [${plain(loc(p.title, 'en'))}](${url('en', `project/${p.id}`)}): ${p.capacity} kW, ${plain(loc(p.location, 'en'))}, completed ${p.completion}`
    ),
    '',
    '## Optional',
    `- [Sitemap](${siteUrl}/sitemap.xml)`,
    '',
  ];
  // The bare SPA shell (served for unknown paths) has no content; give crawlers an h1 (Bing flags it).
  const shell = fs.readFileSync(templatePath, 'utf8');
  if (!/<h1[\s>]/i.test(shell)) {
    fs.writeFileSync(
      templatePath,
      shell.replace(
        '<div id="root"></div>',
        `<div id="root"><h1 style="${SR_ONLY}">Power Express | โซลาร์รูฟท็อป PPA ลงทุน 0 บาท</h1></div>`
      )
    );
  }
  fs.writeFileSync(path.join(buildDir, 'llms.txt'), lines.join('\n'));

  const full = [
    `# ${siteName} (${legalName.en}) - full content`,
    '',
    ...guides.flatMap((g) => {
      const t = g.text.en;
      return [
        `## ${t.title}`,
        t.intro,
        '',
        ...t.sections.flatMap((s) => [`### ${s.heading}`, ...s.body, ...(s.bullets || []).map((b) => `- ${b}`), '']),
        '### FAQ',
        ...t.faq.flatMap((f) => [`**${f.q}**`, f.a, '']),
      ];
    }),
    '## Projects',
    ...projects.flatMap((p) => [
      `### ${plain(loc(p.title, 'en'))}`,
      `Capacity ${p.capacity} kW; location ${plain(loc(p.location, 'en'))}; client ${plain(loc(p.client, 'en'))}; completed ${p.completion}.`,
      plain(loc(p.details, 'en') || loc(p.excerpt, 'en')),
      '',
    ]),
  ];
  fs.writeFileSync(path.join(buildDir, 'llms-full.txt'), full.join('\n'));

  console.log(`prerender: wrote ${pages.length} pages, llms.txt, llms-full.txt`);
})();
