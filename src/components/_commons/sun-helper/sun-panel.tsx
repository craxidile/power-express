import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import calc from '../../../config/calculator.json';
import { Locale } from '../../../models/_commons/localized';
import { track } from '../../../utils/analytics';
import { calculateSavings, Pattern } from '../../../utils/savings';
import LineButton from '../line-button';
import SunFace from './sun-face';

const BILLS = [100000, 300000, 500000, 1000000];
const DISCOUNT = 10; // per cent, the calculator's default what-if
const TARIFF_GUIDE = 'guides/factory-electricity-tariff-thailand';
const ROOF_GUIDE = 'guides/is-my-factory-roof-suitable-for-solar';

type Step =
  | 'menu'
  | 'saveBill'
  | 'savePattern'
  | 'riseBill'
  | 'roofRepair'
  | 'roofShade'
  | 'roofOwner'
  | 'person';

interface Action {
  label: string;
  to: string;
}
interface Message {
  from: 'sun' | 'you';
  text: string;
  note?: string;
  action?: Action;
}
interface Choice {
  label: string;
  pick: () => void;
}

const text = {
  th: {
    name: 'น้องแดด',
    role: 'ผู้ช่วยตอบเบื้องต้น (ไม่ใช่ AI)',
    close: 'ปิด',
    hello:
      'สวัสดี เราชื่อน้องแดด ทำงานบนหลังคาโรงงานทุกวันที่ฟ้าเปิด อยากรู้เรื่องไหน เลือกได้เลย',
    menu: {
      save: 'ประหยัดได้เท่าไร',
      rise: 'Ft ปี 2570 ทำให้บิลเพิ่มเท่าไร',
      roof: 'หลังคาเราเหมาะไหม',
      person: 'คุยกับทีมงาน',
      joke: 'เล่าอะไรสนุก ๆ หน่อย',
    },
    back: 'กลับไปเมนู',
    askBill: 'ค่าไฟต่อเดือนก่อน VAT ประมาณเท่าไร',
    askOldBill: 'บิลปี 2569 ต่อเดือนก่อน VAT ประมาณเท่าไร',
    baht: 'บาท',
    askPattern: 'โรงงานใช้ไฟช่วงไหนมากที่สุด',
    patterns: {
      daytime: 'กลางวันเป็นหลัก',
      '24h': 'ตลอด 24 ชั่วโมง',
      night: 'กลางคืนเป็นหลัก',
    },
    saving: (s: string, k: string, m: string) =>
      `ประหยัดได้ประมาณ ${s} บาทต่อปี ด้วยระบบราว ${k} kWp ใช้หลังคาประมาณ ${m} ตร.ม. และไม่ต้องลงทุนเอง`,
    savingNote: `คิดแบบสมมติว่าอัตรา PPA ต่ำกว่าค่าไฟของการไฟฟ้า ${DISCOUNT}% ไม่ใช่อัตราของ Power Express และไม่ใช่ใบเสนอราคา`,
    openCalc: 'ปรับตัวเลขเองในเครื่องคำนวณ',
    rise: (s: string) =>
      `ค่า Ft งวด ม.ค.-เม.ย. 2570 ทำให้บิลเพิ่มประมาณ ${s} บาทต่อเดือน ถ้าใช้ไฟเท่าเดิม`,
    riseNote:
      'ก่อน VAT สำหรับกิจการขนาดกลางและใหญ่ กิจการขนาดเล็ก (ประเภทที่ 2) ไม่ได้รับผลกระทบ',
    openTariff: 'ดูที่มาของตัวเลข',
    askRepair: 'หลังคาต้องซ่อมใหญ่หรือเปลี่ยนในไม่กี่ปีนี้ไหม',
    askShade: 'มีเงาจากตึก ต้นไม้ หรือถังน้ำบังหลังคาเยอะไหม',
    askOwner: 'โรงงานเป็นเจ้าของอาคารเองหรือเช่า',
    yes: 'ใช่',
    no: 'ไม่',
    unsure: 'ไม่แน่ใจ',
    own: 'เป็นเจ้าของ',
    lease: 'เช่า',
    roofGood:
      'ฟังดูดีมาก ขั้นต่อไปคือให้วิศวกรตรวจว่าโครงสร้างหลังคารับน้ำหนักได้',
    roofPlan: 'ยังมีโอกาส แต่ควรดูเรื่องนี้ก่อน:',
    roofRepair: 'ซ่อมหรือเปลี่ยนหลังคาก่อนติดตั้ง จะได้ไม่ต้องรื้อแผงทีหลัง',
    roofShade: 'ให้วิศวกรวางแผงเลี่ยงจุดที่มีเงา',
    roofLease: 'ขอความยินยอมเจ้าของอาคารให้ครอบคลุมอายุสัญญา PPA',
    roofNote: 'เป็นการคัดกรองเบื้องต้น ต้องสำรวจหน้างานจริงก่อนตัดสินใจ',
    openRoof: 'ดูเช็กลิสต์ 8 ข้อ',
    person:
      'ส่งบิลค่าไฟ 1 ใบทาง LINE หรือแบบฟอร์มได้เลย ทีมงานจะส่งรายงานประเมินฟรีภายใน 48 ชั่วโมงทำการ',
    form: 'กรอกแบบฟอร์มประเมินฟรี',
    jokes: [
      'แสงของเราใช้เวลาราว 8 นาทีเดินทางมาถึงโลก แต่บิลค่าไฟมาถึงคุณตรงเวลาทุกเดือน',
      'เราทำงานมาราว 4,600 ล้านปี ยังไม่เคยลาพักร้อนเลย',
      'เราทำงานหนักที่สุดตอนเที่ยง ตอนที่ทุกคนพักกินข้าว',
      'เราไม่เคยส่งบิลค่าแสง แต่ถ้าวันไหนเมฆเยอะ ขออนุญาตมาสาย',
    ],
  },
  en: {
    name: 'Sunny',
    role: 'Quick answers (not an AI)',
    close: 'Close',
    hello:
      "Hello, I'm Sunny. I work on factory roofs every day the sky is clear. What would you like to know?",
    menu: {
      save: 'How much could I save?',
      rise: 'What does the 2027 Ft rise add?',
      roof: 'Is my roof suitable?',
      person: 'Talk to a person',
      joke: 'Tell me something fun',
    },
    back: 'Back to the menu',
    askBill: 'Roughly how much is your monthly bill, before VAT?',
    askOldBill: 'Roughly how much was your monthly bill in 2026, before VAT?',
    baht: 'THB',
    askPattern: 'When does your factory use the most power?',
    patterns: {
      daytime: 'Mostly daytime',
      '24h': 'Around the clock',
      night: 'Mostly at night',
    },
    saving: (s: string, k: string, m: string) =>
      `You could save about THB ${s} a year with a system of around ${k} kWp. It needs about ${m} m² of roof and no upfront investment.`,
    savingNote: `This assumes a PPA rate ${DISCOUNT}% below your utility tariff. It is a what-if, not a Power Express rate or a quotation.`,
    openCalc: 'Change the figures in the calculator',
    rise: (s: string) =>
      `The January to April 2027 Ft charge adds about THB ${s} a month at the same power use.`,
    riseNote:
      'Before VAT, for medium and large businesses. Small businesses (type 2) are not affected.',
    openTariff: 'See where this figure comes from',
    askRepair:
      'Will the roof need major repair or replacement in the next few years?',
    askShade: 'Do buildings, trees or tanks shade much of the roof?',
    askOwner: 'Do you own the building or lease it?',
    yes: 'Yes',
    no: 'No',
    unsure: 'Not sure',
    own: 'We own it',
    lease: 'We lease it',
    roofGood:
      'That sounds promising. Next, an engineer should check that the structure can carry the load.',
    roofPlan: 'It could still work, but look at this first:',
    roofRepair:
      'Repair or replace the roof before installing, so panels do not have to come off later.',
    roofShade: 'Have an engineer place the panels away from the shade.',
    roofLease: "Get the landlord's consent for the whole PPA term.",
    roofNote: 'This is a first check only. A site survey is needed to be sure.',
    openRoof: 'See the 8-point checklist',
    person:
      'Send one electricity bill on LINE or through the form. The team will send a free assessment within 48 business hours.',
    form: 'Fill in the free assessment form',
    jokes: [
      'My light takes about 8 minutes to reach Earth. Your electricity bill always arrives on time.',
      "I've been working for about 4.6 billion years and still haven't taken a holiday.",
      'I work hardest at noon, just when everyone else goes to lunch.',
      'I never send a bill for sunshine. On cloudy days, I may be a little late for work.',
    ],
  },
};

export interface SunPanelProps {
  locale: Locale;
  onClose: () => void;
}

const SunPanel = ({ locale, onClose }: SunPanelProps) => {
  const t = text[locale];
  const n = (v: number) => v.toLocaleString('en-US');
  const [log, setLog] = useState<Message[]>([{ from: 'sun', text: t.hello }]);
  const [step, setStep] = useState<Step>('menu');
  const [bill, setBill] = useState(BILLS[0]);
  const [band, setBand] = useState('');
  const [roof, setRoof] = useState<string[]>([]);
  const joke = useRef(0);
  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panel.current?.focus();
  }, []);

  // Keep the newest answer and its buttons in view.
  useEffect(() => {
    const el = list.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log, step]);

  const say = (you: string, sun: Omit<Message, 'from'>, next: Step) => {
    setLog((l) => [...l, { from: 'you', text: you }, { from: 'sun', ...sun }]);
    setStep(next);
    panel.current?.focus();
  };
  const start = (topic: keyof typeof t.menu, first: string, next: Step) => {
    track('sun_helper_topic', { topic, locale });
    say(t.menu[topic], { text: first }, next);
  };

  const showSaving = (pattern: Pattern) => {
    const now =
      Date.now() >= Date.parse(calc.newBillsFrom)
        ? calc.bills['2027']
        : calc.bills['2026'];
    const r = calculateSavings({ bill, ...now, pattern, discount: DISCOUNT });
    if (!r) return;
    setBand(r.billBand);
    say(
      t.patterns[pattern],
      {
        text: t.saving(n(r.savingBaht), n(r.kwp), n(r.roofM2)),
        note: t.savingNote,
        action: {
          label: t.openCalc,
          to: `/${locale}/solar-savings-calculator`,
        },
      },
      'person'
    );
  };

  const showRise = (b: number) => {
    const old = calc.bills['2026'];
    const extra = Math.round(((b / old.tariff) * old.ftRise) / 1000) * 1000;
    say(
      `${n(b)} ${t.baht}`,
      {
        text: t.rise(n(extra)),
        note: t.riseNote,
        action: { label: t.openTariff, to: `/${locale}/${TARIFF_GUIDE}` },
      },
      'person'
    );
  };

  const showRoof = (you: string, leased: boolean) => {
    const issues = leased ? [...roof, t.roofLease] : roof;
    say(
      you,
      {
        text: issues.length
          ? [t.roofPlan, ...issues.map((i) => `• ${i}`)].join('\n')
          : t.roofGood,
        note: t.roofNote,
        action: { label: t.openRoof, to: `/${locale}/${ROOF_GUIDE}` },
      },
      'person'
    );
  };

  const yesNo = (issue: string, question: string, next: Step): Choice[] => [
    { label: t.yes, pick: () => answer(t.yes, issue, question, next) },
    { label: t.no, pick: () => answer(t.no, '', question, next) },
    { label: t.unsure, pick: () => answer(t.unsure, issue, question, next) },
  ];
  const answer = (you: string, issue: string, question: string, next: Step) => {
    if (issue) setRoof((l) => [...l, issue]);
    say(you, { text: question }, next);
  };

  const menu: Choice[] = [
    { label: t.menu.save, pick: () => start('save', t.askBill, 'saveBill') },
    { label: t.menu.rise, pick: () => start('rise', t.askOldBill, 'riseBill') },
    {
      label: t.menu.roof,
      pick: () => {
        setRoof([]);
        start('roof', t.askRepair, 'roofRepair');
      },
    },
    { label: t.menu.person, pick: () => start('person', t.person, 'person') },
    {
      label: t.menu.joke,
      pick: () =>
        start('joke', t.jokes[joke.current++ % t.jokes.length], 'menu'),
    },
  ];

  const choices: Record<Step, Choice[]> = {
    menu,
    saveBill: BILLS.map((b) => ({
      label: `${n(b)} ${t.baht}`,
      pick: () => {
        setBill(b);
        say(`${n(b)} ${t.baht}`, { text: t.askPattern }, 'savePattern');
      },
    })),
    savePattern: (Object.keys(t.patterns) as Pattern[]).map((p) => ({
      label: t.patterns[p],
      pick: () => showSaving(p),
    })),
    riseBill: BILLS.map((b) => ({
      label: `${n(b)} ${t.baht}`,
      pick: () => showRise(b),
    })),
    roofRepair: yesNo(t.roofRepair, t.askShade, 'roofShade'),
    roofShade: yesNo(t.roofShade, t.askOwner, 'roofOwner'),
    roofOwner: [
      { label: t.own, pick: () => showRoof(t.own, false) },
      { label: t.lease, pick: () => showRoof(t.lease, true) },
    ],
    person: [],
  };

  const chip =
    'px-3.5 py-2.5 rounded-full border border-green-tag bg-white text-sm font-medium text-green-tag hover:bg-green-a10 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-tag';

  return (
    <div
      ref={panel}
      role="dialog"
      aria-label={t.name}
      tabIndex={-1}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
      className="w-[calc(100vw-24px)] max-w-[360px] h-[min(520px,calc(100svh-180px))] rounded-2xl border border-sep-smoke bg-white shadow-xl overflow-hidden flex flex-col focus:outline-none"
    >
      <div className="px-4 py-3 bg-green-tag text-white flex items-center gap-x-3">
        <SunFace className="w-9 h-9 flex-none" />
        <p className="flex-1 flex flex-col">
          <span className="text-base font-semibold">{t.name}</span>
          <span className="text-xs">{t.role}</span>
        </p>
        <button
          type="button"
          aria-label={t.close}
          onClick={onClose}
          className="w-10 h-10 -mr-2 rounded-full text-2xl leading-none hover:bg-white-a20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          ×
        </button>
      </div>

      <div
        ref={list}
        className="flex-1 overflow-y-auto overscroll-contain p-4 bg-pale flex flex-col gap-y-3"
      >
        <div role="log" className="flex flex-col gap-y-3">
          {log.map((m, i) => (
            <div
              key={i}
              className={`max-w-[88%] px-4 py-3 rounded-2xl text-sm leading-relaxed flex flex-col gap-y-2 ${m.from === 'you' ? 'self-end bg-green-tag text-white' : 'self-start bg-white border border-sep-smoke text-gray-content'}`}
            >
              <span className="whitespace-pre-line">{m.text}</span>
              {m.note && (
                <span className="text-xs text-secondary">{m.note}</span>
              )}
              {m.action && (
                <Link
                  to={m.action.to}
                  onClick={onClose}
                  className="font-medium text-green-tag underline"
                >
                  {m.action.label}
                </Link>
              )}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {choices[step].map((c) => (
            <button
              key={c.label}
              type="button"
              onClick={c.pick}
              className={chip}
            >
              {c.label}
            </button>
          ))}
          {step === 'person' && (
            <>
              <Link
                to={`/${locale}/free-assessment${band ? `?bill=${band}` : ''}`}
                onClick={() => {
                  track('click_assessment_cta', { place: 'sun_helper' });
                  onClose();
                }}
                className="w-full px-4 py-3 rounded-lg bg-cta-primary text-white text-sm font-medium text-center"
              >
                {t.form}
              </Link>
              <LineButton
                place="sun_helper"
                className="w-full px-4 py-3 text-sm"
              />
            </>
          )}
          {step !== 'menu' && (
            <button
              type="button"
              onClick={() => setStep('menu')}
              className={chip}
            >
              {t.back}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SunPanel;
