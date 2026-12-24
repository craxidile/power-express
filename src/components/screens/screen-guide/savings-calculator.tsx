import { ReactNode, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import calc from '../../../config/calculator.json';
import { Locale } from '../../../models/_commons/localized';
import { track } from '../../../utils/analytics';
import { calculateSavings, Pattern } from '../../../utils/savings';
import LineButton from '../../_commons/line-button';

const text = {
  th: {
    title: 'คำนวณเบื้องต้น',
    bill: 'ค่าไฟต่อเดือน ก่อน VAT (บาท)',
    tariff: 'ค่าไฟเฉลี่ยต่อหน่วย (บาท)',
    tariffHint: 'ค่าเฉลี่ยของงวดที่เลือก แก้เป็นตัวเลขในบิลของคุณได้',
    period: 'บิลที่ใช้คำนวณ',
    periods: { '2026': 'บิลปี 2569', '2027': 'บิลตั้งแต่ ม.ค. 2570' },
    rise: 'ตามอัตรา ม.ค. 2570 ที่ประกาศเดิม (กำลังทบทวน) ค่า Ft ทำให้บิลเพิ่มประมาณ',
    riseUnit: 'บาทต่อเดือน',
    riseNote:
      'ถ้าใช้ไฟเท่าเดิม ก่อน VAT สำหรับกิจการขนาดกลางและใหญ่ ไม่รวมกิจการขนาดเล็ก (ประเภทที่ 2)',
    riseLink: 'ดูที่มาของตัวเลข',
    pattern: 'ช่วงเวลาที่ใช้ไฟ',
    patterns: {
      daytime: 'กลางวันเป็นหลัก',
      '24h': 'ตลอด 24 ชั่วโมง',
      night: 'กลางคืนเป็นหลัก',
    },
    roof: 'พื้นที่หลังคาที่ใช้ได้ (ตร.ม.) ถ้าทราบ',
    discount: 'ถ้าอัตรา PPA ต่ำกว่าค่าไฟของการไฟฟ้า',
    result: 'ผลประมาณการ',
    size: 'ขนาดระบบ',
    output: 'ไฟโซลาร์ต่อปี',
    area: 'พื้นที่หลังคา',
    share: 'สัดส่วนต่อไฟที่ใช้ทั้งหมด',
    saving: 'ประหยัดประมาณต่อปี',
    invest: 'เงินลงทุนก้อนแรก',
    co2: 'ลด CO₂ ต่อปี',
    baht: 'บาท',
    kwh: 'หน่วย (kWh)',
    m2: 'ตร.ม.',
    ton: 'ตัน',
    limited: 'ขนาดถูกจำกัดด้วยพื้นที่หลังคาที่ระบุ',
    empty: 'กรอกค่าไฟต่อเดือนเพื่อดูผล',
    note: 'ตัวเลขนี้เป็นการประมาณเบื้องต้น ไม่ใช่ใบเสนอราคา ส่วนลดเป็นค่าสมมติที่คุณเลือกเอง ไม่ใช่อัตราของ Power Express อัตราจริงอยู่ในรายงานประเมินฟรี',
    cta: 'ขอตัวเลขจริงจากบิลของคุณ',
  },
  en: {
    title: 'Quick estimate',
    bill: 'Monthly bill before VAT (THB)',
    tariff: 'Average price per unit (THB)',
    tariffHint:
      'Average for the period you chose. Replace it with the figure on your bill.',
    period: 'Which bill are you using?',
    periods: { '2026': 'A 2026 bill', '2027': 'January 2027 or later' },
    rise: 'At the January 2027 rate first announced (now under review), the Ft charge adds about',
    riseUnit: 'THB a month',
    riseNote:
      'At the same power use, before VAT, for medium and large businesses. Small businesses (type 2) are not affected.',
    riseLink: 'See where this figure comes from',
    pattern: 'When you use power',
    patterns: {
      daytime: 'Mostly daytime',
      '24h': 'Around the clock',
      night: 'Mostly at night',
    },
    roof: 'Usable roof area (m²), if known',
    discount: 'If the PPA rate is below your tariff by',
    result: 'Estimate',
    size: 'System size',
    output: 'Solar power a year',
    area: 'Roof area needed',
    share: 'Share of your total use',
    saving: 'Estimated saving a year',
    invest: 'Upfront investment',
    co2: 'CO₂ avoided a year',
    baht: 'THB',
    kwh: 'kWh',
    m2: 'm²',
    ton: 'tonnes',
    limited: 'Size is limited by the roof area you entered',
    empty: 'Enter your monthly bill to see the result',
    note: 'This is a rough estimate, not a quotation. The discount is a what-if you choose, not a Power Express rate. Your actual rate is in the free assessment report.',
    cta: 'Get real figures from your bill',
  },
};

const input =
  'w-full box-border h-12 px-4 rounded-lg border border-sep-gray bg-white text-base text-gray-dark focus:outline-none focus:border-green-tag';

const Field = (p: { label: string; hint?: string; children: ReactNode }) => (
  <label className="flex flex-col gap-y-1.5">
    <span className="text-sm font-medium text-gray-content">{p.label}</span>
    {p.children}
    {p.hint && <span className="text-xs text-secondary">{p.hint}</span>}
  </label>
);

type Period = keyof typeof calc.bills;

const digits = (v: string) => v.replace(/[^\d]/g, '').slice(0, 9);
const grouped = (v: string) => (v ? Number(v).toLocaleString('en-US') : '');

const SavingsCalculator = ({ locale }: { locale: Locale }) => {
  const t = text[locale];
  const [bill, setBill] = useState('500000');
  const [period, setPeriod] = useState<Period>(
    Date.now() >= Date.parse(calc.newBillsFrom) ? '2027' : '2026'
  );
  const [tariff, setTariff] = useState(String(calc.bills[period].tariff));
  const [pattern, setPattern] = useState<Pattern>('daytime');
  const [roof, setRoof] = useState('');
  const [discount, setDiscount] = useState(10);
  const used = useRef(false);

  const touch = () => {
    if (used.current) return;
    used.current = true;
    track('use_calculator', { locale });
  };

  const r = calculateSavings({
    bill: Number(bill),
    tariff: Number(tariff),
    ftRise: calc.bills[period].ftRise,
    pattern,
    roofM2: Number(roof),
    discount,
  });
  const n = (v: number) => v.toLocaleString('en-US');
  const row = (label: string, value: string) => (
    <div className="py-3 border-t border-sep-smoke flex justify-between items-baseline gap-x-4">
      <dt className="text-sm text-gray-content">{label}</dt>
      <dd className="text-base font-semibold text-title-dark text-right">
        {value}
      </dd>
    </div>
  );

  return (
    <section
      aria-labelledby="calc-title"
      onChange={touch}
      className="rounded-2xl border border-sep-smoke overflow-hidden grid grid-cols-1 md:grid-cols-2"
    >
      <div className="p-6 lg:p-8 bg-pale flex flex-col gap-y-5">
        <h2 id="calc-title" className="text-2xl font-semibold text-title-dark">
          {t.title}
        </h2>
        <Field label={t.bill}>
          <input
            className={`${input} text-lg font-semibold`}
            inputMode="numeric"
            value={grouped(bill)}
            onChange={(e) => setBill(digits(e.target.value))}
          />
        </Field>
        <Field label={t.period}>
          <select
            className={input}
            value={period}
            onChange={(e) => {
              const p = e.target.value as Period;
              setPeriod(p);
              setTariff(String(calc.bills[p].tariff));
            }}
          >
            {(['2026', '2027'] as Period[]).map((k) => (
              <option key={k} value={k}>
                {t.periods[k]}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t.pattern}>
          <select
            className={input}
            value={pattern}
            onChange={(e) => setPattern(e.target.value as Pattern)}
          >
            {(Object.keys(t.patterns) as Pattern[]).map((k) => (
              <option key={k} value={k}>
                {t.patterns[k]}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t.tariff} hint={t.tariffHint}>
          <input
            className={input}
            type="number"
            min="1"
            max="15"
            step="0.01"
            inputMode="decimal"
            value={tariff}
            onChange={(e) => setTariff(e.target.value)}
          />
        </Field>
        <Field label={t.roof}>
          <input
            className={input}
            inputMode="numeric"
            value={grouped(roof)}
            onChange={(e) => setRoof(digits(e.target.value))}
          />
        </Field>
        <fieldset className="flex flex-col gap-y-1.5">
          <legend className="mb-1.5 text-sm font-medium text-gray-content">
            {t.discount}
          </legend>
          <div className="grid grid-cols-4 gap-2">
            {calc.discounts.map((d) => (
              <label
                key={d}
                className={`relative h-12 rounded-lg border flex items-center justify-center text-base font-medium cursor-pointer focus-within:ring-2 focus-within:ring-green-tag ${discount === d ? 'bg-green-tag border-green-tag text-white' : 'bg-white border-sep-gray text-gray-content'}`}
              >
                <input
                  type="radio"
                  name="discount"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  checked={discount === d}
                  onChange={() => setDiscount(d)}
                />
                {d}%
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div
        className="p-6 lg:p-8 bg-white flex flex-col gap-y-5"
        aria-live="polite"
      >
        <h3 className="text-base font-medium text-gray-content">{t.result}</h3>
        {r ? (
          <>
            {r.extraFtMonthly > 0 && (
              <div className="rounded-lg bg-orange-50 p-4 flex flex-col gap-y-1">
                <span className="text-sm text-gray-content">{t.rise}</span>
                <span className="text-2xl font-semibold text-cta-primary">
                  {n(r.extraFtMonthly)} {t.riseUnit}
                </span>
                <span className="text-xs text-secondary">
                  {t.riseNote}{' '}
                  <Link
                    to={`/${locale}/guides/factory-electricity-tariff-thailand`}
                    className="underline"
                  >
                    {t.riseLink}
                  </Link>
                </span>
              </div>
            )}
            <p className="flex flex-col gap-y-1">
              <span className="text-sm text-gray-content">{t.saving}</span>
              <span className="text-4hxl font-semibold leading-none text-green-tag">
                {n(r.savingBaht)} {t.baht}
              </span>
            </p>
            <dl className="border-b border-sep-smoke">
              {row(t.invest, `0 ${t.baht}`)}
              {row(t.size, `${n(r.kwp)} kWp`)}
              {row(t.output, `${n(r.outputKwh)} ${t.kwh}`)}
              {row(t.share, `${r.shareOfUse}%`)}
              {row(t.area, `${n(r.roofM2)} ${t.m2}`)}
              {row(t.co2, `${n(r.co2Tonnes)} ${t.ton}`)}
            </dl>
            {r.roofLimited && (
              <p className="text-sm text-cta-primary">{t.limited}</p>
            )}
          </>
        ) : (
          <p className="text-base text-gray-content">{t.empty}</p>
        )}
        <Link
          to={`/${locale}/free-assessment${r ? `?bill=${r.billBand}` : ''}`}
          onClick={() => track('click_assessment_cta', { place: 'calculator' })}
          className="px-6 py-4 rounded-lg bg-cta-primary text-white text-base font-medium text-center"
        >
          {t.cta}
        </Link>
        <LineButton place="calculator" className="px-6 py-3.5" />
        <p className="text-xs text-secondary">{t.note}</p>
      </div>
    </section>
  );
};

export default SavingsCalculator;
