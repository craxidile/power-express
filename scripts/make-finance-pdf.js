// One-page PPA summary for finance teams -> public/downloads/power-express-ppa-one-page-for-finance-{th,en}.pdf
// Needs Chrome. Run after changing company facts or track record: node scripts/make-finance-pdf.js
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');

const root = path.join(__dirname, '..');
const cfg = (n) => require(path.join(root, 'src', 'config', n));
const facts = cfg('company-facts.json');
const extra = cfg('home-extra.json');
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const file = (p) => pathToFileURL(path.join(root, 'public', p)).href;

const t = {
  th: {
    title: 'โซลาร์รูฟท็อป PPA: สรุปหน้าเดียวสำหรับฝ่ายการเงิน',
    lead: 'ผู้ให้บริการลงทุน ติดตั้ง และดูแลระบบบนหลังคาโรงงาน บริษัทของคุณจ่ายเฉพาะค่าไฟโซลาร์ที่ผลิตได้ตามอัตราในสัญญา และรับโอนกรรมสิทธิ์ระบบเมื่อครบสัญญา',
    checks: 'สิ่งที่ฝ่ายการเงินควรตรวจในสัญญา',
    list: ['อัตราค่าไฟต่อหน่วย และวิธีปรับราคาในแต่ละปี', 'ปริมาณรับซื้อขั้นต่ำ และผลหากโรงงานใช้ไฟลดลงหรือหยุดผลิต', 'อายุสัญญา เงื่อนไขซื้อระบบก่อนกำหนด และค่าใช้จ่ายหากยกเลิก', 'ขั้นตอนและค่าใช้จ่ายในการโอนกรรมสิทธิ์เมื่อครบสัญญา', 'ความรับผิดเรื่องหลังคารั่ว ประกันภัย และการดูแลรักษา', 'การบันทึกบัญชีของสัญญา ให้ผู้สอบบัญชีพิจารณาก่อนลงนาม'],
    record: 'ผลงานของ Power Express',
    rec: [['23', 'โครงการที่ติดตั้งแล้ว (เดินระบบ 22)'], ['8.8 MW', 'กำลังติดตั้งรวม'], ['16.9 ล้าน', 'หน่วยไฟฟ้าที่ผลิตแล้ว']],
    asof: 'ข้อมูล ณ 21 ธันวาคม 2569',
    clients: 'ตัวอย่างลูกค้า PPA: สยามชัยอาหารสากล (SIFCO) 1.25 MWp, หงส์ไทยบรรจุภัณฑ์ 999.6 kWp, พี.เอส.พี.สเปเชียลตี้ส์ (บริษัทจดทะเบียนใน SET) 526 kWp',
    company: 'ข้อมูลบริษัท',
    reg: 'เลขทะเบียนนิติบุคคล', cap: 'ทุนจดทะเบียน 40 ล้านบาท', verify: 'ตรวจสอบได้ที่กรมพัฒนาธุรกิจการค้า',
    next: 'ขอตัวเลขจริงของโรงงานคุณ', nextBody: 'ส่งบิลค่าไฟ รับรายงานขนาดระบบ อัตรา และเงินที่ประหยัดได้ ภายใน 48 ชั่วโมงทำการ ไม่มีค่าใช้จ่าย',
    note: 'เอกสารนี้เป็นข้อมูลทั่วไป ไม่ใช่ใบเสนอราคาหรือคำแนะนำทางกฎหมาย บัญชี หรือภาษี',
  },
  en: {
    title: 'Rooftop solar PPA: one page for finance',
    lead: 'The provider funds, installs and maintains a system on your factory roof. Your company pays only for the solar electricity it produces, at the rate in the contract, and takes ownership of the system at the end of the term.',
    checks: 'What finance should check in the contract',
    list: ['The price per unit, and how it changes each year', 'Any minimum purchase, and what happens if the factory uses less power or stops', 'The term, early buyout terms and the cost of ending early', 'Steps and costs of the ownership transfer at the end', 'Who is responsible for roof leaks, insurance and maintenance', 'Accounting treatment: ask your auditor to review the contract before you sign'],
    record: 'Power Express track record',
    rec: [['23', 'projects installed (22 in operation)'], ['8.8 MW', 'total installed capacity'], ['16.9 million', 'kWh generated']],
    asof: 'As of 21 December 2026',
    clients: 'PPA clients include Siamchai International Food (SIFCO), 1.25 MWp; Hong Thai Packaging, 999.6 kWp; and SET-listed P.S.P. Specialties, 526 kWp.',
    company: 'Company details',
    reg: 'Company registration no.', cap: 'Registered capital THB 40 million', verify: 'You can verify this with the Department of Business Development.',
    next: 'Get your factory’s real figures', nextBody: 'Send your electricity bill and get a report with system size, rate and savings within 48 business hours, at no cost.',
    note: 'General information only. Not a quotation, and not legal, accounting or tax advice.',
  },
};

const html = (l) => {
  const x = t[l];
  const h = extra[l];
  return `<!doctype html><html lang="${l}"><meta charset="utf-8"><title>${x.title}</title><style>
@font-face{font-family:Inter;src:url(${file('fonts/inter/Inter-Regular.woff2')});font-weight:400}
@font-face{font-family:Inter;src:url(${file('fonts/inter/Inter-SemiBold.woff2')});font-weight:600}
@font-face{font-family:Noto;src:url(${file('fonts/noto-sans-thai/NotoSansThai.woff2')});font-weight:100 900}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0}
body{width:210mm;height:296mm;padding:13mm 15mm 10mm;font:400 9.6pt/1.5 Inter,Noto,sans-serif;color:#374151;display:flex;flex-direction:column;gap:5.2mm;-webkit-print-color-adjust:exact}
header{display:flex;justify-content:space-between;align-items:center}header img{height:11mm}header span{font-size:8.5pt}
h1{font-size:19pt;line-height:1.25;font-weight:600;color:#111}h2{font-size:11.5pt;font-weight:600;color:#2a5b3c;margin-bottom:2mm}
.lead{font-size:10.6pt}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:1.9mm 3mm;border-bottom:.3mm solid #e5e7eb;vertical-align:top;width:36%}
th:first-child{width:28%;font-weight:400}thead th{font-weight:600;color:#111}.p{background:#eef6f0;color:#1f4a30;font-weight:600}thead .p{background:#2a5b3c;color:#fff}
ol{padding-left:5mm}li{margin-bottom:.9mm}.two{display:grid;grid-template-columns:1.25fr 1fr;gap:9mm}
.rec b{display:block;font-size:16pt;line-height:1.2;color:#c2410c;font-weight:600}.rec div{margin-bottom:2mm}
.cta{background:#192114;color:#fff;padding:4.5mm 6mm;border-radius:3mm;display:flex;justify-content:space-between;gap:8mm;align-items:center}.cta h2{color:#fff;margin:0 0 1mm}.cta p{color:#d1d5db}.cta .r{white-space:nowrap;text-align:right;line-height:1.6}
footer{margin-top:auto;font-size:7.8pt;color:#6b7280}</style>
<body><header><img src="${file('logo-dark.png')}"><span>powerexpress1980.com</span></header>
<div><h1>${x.title}</h1><p class="lead" style="margin-top:2.5mm">${x.lead}</p></div>
<div><h2>${h.compareTitle}</h2><table><thead><tr>${h.compareHead.map((c, i) => `<th class="${i === 1 ? 'p' : ''}">${c}</th>`).join('')}</tr></thead><tbody>${h.compare.map((r) => `<tr><th>${r[0]}</th><td class="p">${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>
<div class="two"><div><h2>${x.checks}</h2><ol>${x.list.map((i) => `<li>${i}</li>`).join('')}</ol></div>
<div class="rec"><h2>${x.record}</h2>${x.rec.map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join('')}<small>${x.asof}</small></div></div>
<p>${x.clients}</p>
<div><h2>${x.company}</h2><p>${facts.legalName[l]}, ${x.reg} ${facts.registrationNo}, ${x.cap}. ${x.verify}<br>${facts.address[l]}</p></div>
<div class="cta"><div><h2>${x.next}</h2><p>${x.nextBody}</p></div><div class="r">${facts.phone}<br>${facts.email}<br>powerexpress1980.com/${l}/free-assessment</div></div>
<footer>${x.note}</footer></body></html>`;
};

for (const l of ['th', 'en']) {
  const tmp = path.join(os.tmpdir(), `pe-finance-${l}.html`);
  fs.writeFileSync(tmp, html(l));
  const out = path.join(root, 'public', 'downloads', `power-express-ppa-one-page-for-finance-${l}.pdf`);
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--no-pdf-header-footer', `--user-data-dir=${path.join(os.tmpdir(), 'pe-pdf-profile')}`, `--print-to-pdf=${out}`, pathToFileURL(tmp).href], { stdio: 'ignore', timeout: 60000 });
  fs.unlinkSync(tmp);
  console.log('wrote', out);
}
