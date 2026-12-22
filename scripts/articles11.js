// Articles 11: the savings calculator page. The interactive part is
// src/components/screens/screen-guide/savings-calculator.tsx; the assumptions below must match
// src/config/calculator.json. The discount is always the reader's own what-if, never our rate.
const published = '2026-12-22';
const ph = (project, index, th, en) => ({ project, index, alt: { th, en } });

module.exports = [
  {
    slug: 'solar-savings-calculator',
    path: 'solar-savings-calculator',
    kind: 'guide',
    published,
    hero: ph(5, 'banner', 'โซลาร์รูฟท็อปบนโรงงานหงส์ไทยบรรจุภัณฑ์', 'Rooftop solar on the Hong Thai Packaging factory'),
    text: {
      th: {
        title: 'คำนวณโซลาร์โรงงาน: ขนาดระบบและค่าไฟที่ประหยัดได้',
        description: 'กรอกค่าไฟต่อเดือน ดูขนาดโซลาร์รูฟท็อป พื้นที่หลังคา ไฟที่ผลิตได้ต่อปี และเงินที่ประหยัดได้โดยประมาณภายใต้สัญญา PPA พร้อมวิธีคำนวณแบบเปิดเผย',
        intro: 'กรอกค่าไฟต่อเดือนของโรงงาน แล้วดูขนาดระบบโซลาร์ พื้นที่หลังคาที่ต้องใช้ และเงินที่ประหยัดได้โดยประมาณ ตัวอย่างเช่น ค่าไฟ 500,000 บาทต่อเดือน ใช้ไฟกลางวันเป็นหลัก เหมาะกับระบบประมาณ 680 kWp ใช้หลังคาราว 4,080 ตารางเมตร ผลิตไฟได้ประมาณ 850,000 หน่วยต่อปี',
        sections: [
          {
            heading: 'เราคำนวณอย่างไร',
            body: ['ทุกสมมติฐานอยู่ตรงนี้ คุณนำไปตรวจกับที่ปรึกษาหรือผู้ให้บริการรายอื่นได้'],
            bullets: [
              'ไฟที่ใช้ต่อปี = ค่าไฟต่อเดือน ÷ ค่าไฟเฉลี่ยต่อหน่วย × 12',
              'ค่าไฟเฉลี่ยเริ่มต้น 3.95 บาทต่อหน่วย (ก่อน VAT) เป็นค่าเฉลี่ยงวด ก.ย.-ธ.ค. 2569 แก้เป็นตัวเลขของคุณได้',
              'สัดส่วนไฟที่ใช้ช่วงแดดออก: กลางวันเป็นหลัก 70% ตลอด 24 ชั่วโมง 40% กลางคืนเป็นหลัก 20%',
              'ออกแบบระบบให้ผลิตประมาณ 80% ของไฟที่ใช้ช่วงกลางวัน เพื่อให้ไฟเกือบทั้งหมดถูกใช้ในโรงงาน',
              'ไฟที่ผลิตได้ 1,250 หน่วยต่อ kWp ต่อปี คิดจากผลผลิตเฉลี่ยต่อวันช่วงล่าสุดของระบบที่ Power Express เดินเครื่องอยู่ แล้วคูณเป็นรายปี ค่าจริงต่างกันตามหน้างานและฤดูกาล',
              'พื้นที่หลังคา 6 ตารางเมตรต่อ kWp',
              'คาร์บอนที่ลดได้ 0.4999 กก. CO₂ ต่อหน่วย (EGAT 2023)',
            ],
          },
          {
            heading: 'ตัวอย่าง: ค่าไฟ 500,000 บาทต่อเดือน',
            body: ['โรงงานที่ใช้ไฟกลางวันเป็นหลัก ค่าไฟเฉลี่ย 3.95 บาทต่อหน่วย ใช้ไฟประมาณ 1.52 ล้านหน่วยต่อปี ส่วนลด 10% ด้านล่างเป็นค่าสมมติเพื่ออธิบายเท่านั้น ไม่ใช่อัตราของ Power Express'],
            bullets: [
              'ขนาดระบบประมาณ 680 kWp บนหลังคาราว 4,080 ตารางเมตร',
              'ผลิตไฟได้ประมาณ 850,000 หน่วยต่อปี หรือ 56% ของไฟที่ใช้ทั้งหมด',
              'ถ้าอัตรา PPA ต่ำกว่าค่าไฟเดิม 10% จะประหยัดประมาณ 336,000 บาทต่อปี โดยไม่ต้องลงทุนก้อนแรก',
              'ลดการปล่อยคาร์บอนประมาณ 425 ตันต่อปี',
            ],
          },
          {
            heading: 'สิ่งที่ตัวเลขนี้ยังไม่ได้รวม',
            body: ['เครื่องคำนวณนี้ช่วยให้เห็นภาพ แต่ตัวเลขที่ใช้ตัดสินใจต้องมาจากบิลและหลังคาจริง'],
            bullets: [
              'ค่าความต้องการพลังไฟฟ้า (Demand Charge) ซึ่งโซลาร์อาจไม่ช่วยลด และทำให้ค่าเฉลี่ยต่อหน่วยในบิลสูงกว่าค่าพลังงานที่ลดได้จริง',
              'อัตรา TOU ที่ค่าไฟกลางวันและกลางคืนต่างกัน อ่านต่อที่ [วิธีอ่านบิลค่าไฟโรงงาน](guides/how-to-read-your-factory-electricity-bill-for-solar)',
              'เงา ทิศ และสภาพหลังคา ดู [เช็กลิสต์หลังคา 8 ข้อ](guides/is-my-factory-roof-suitable-for-solar)',
              'การเปลี่ยนแปลงของค่าไฟในอนาคต และเงื่อนไขปรับราคาในสัญญา',
            ],
          },
          {
            heading: 'ส่งต่อให้ฝ่ายการเงิน',
            body: ['สรุป PPA หน้าเดียวสำหรับ CFO: เปรียบเทียบกับการซื้อเอง สิ่งที่ต้องตรวจในสัญญา และข้อมูลบริษัท [ดาวน์โหลด PDF ภาษาไทย](https://powerexpress1980.com/downloads/power-express-ppa-one-page-for-finance-th.pdf) หรือ [ภาษาอังกฤษ](https://powerexpress1980.com/downloads/power-express-ppa-one-page-for-finance-en.pdf)'],
          },
        ],
        faq: [
          { q: 'ค่าไฟ 500,000 บาทต่อเดือน ควรติดโซลาร์กี่ kW', a: 'ถ้าใช้ไฟกลางวันเป็นหลัก ประมาณ 680 kWp ถ้าเดินเครื่องตลอด 24 ชั่วโมง ประมาณ 390 kWp ขนาดจริงขึ้นกับโหลดและหลังคา' },
          { q: 'โซลาร์ 1 kWp ใช้พื้นที่หลังคาเท่าไร', a: 'โดยทั่วไป 5 ถึง 7 ตารางเมตร เครื่องคำนวณนี้ใช้ 6 ตารางเมตร' },
          { q: 'ส่วนลดในเครื่องคำนวณคืออัตราของ Power Express หรือไม่', a: 'ไม่ใช่ เป็นค่าสมมติที่คุณเลือกเอง อัตราจริงขึ้นกับค่าไฟเดิม ขนาดระบบ หลังคา และอายุสัญญา และจะอยู่ในรายงานประเมินฟรี' },
        ],
        cta: 'ส่งบิลค่าไฟ รับรายงานประเมินฟรี',
      },
      en: {
        title: 'Solar Savings Calculator for Factories in Thailand',
        description: 'Enter your monthly electricity bill to see a rough rooftop solar size, roof area, yearly output and saving under a PPA, with every assumption shown.',
        intro: 'Enter your factory’s monthly electricity bill to see a rough solar system size, the roof area it needs and what a PPA could save. For example, a daytime factory with a THB 500,000 monthly bill suits about 680 kWp on roughly 4,080 m² of roof, producing about 850,000 kWh a year.',
        sections: [
          {
            heading: 'How we work it out',
            body: ['Every assumption is listed here, so you can check it with your adviser or another provider.'],
            bullets: [
              'Yearly use = monthly bill ÷ average price per unit × 12',
              'The starting price of THB 3.95 per unit (before VAT) is the national average for Sep-Dec 2026. Change it to match your bill',
              'Share of power used while the sun is up: 70% for daytime sites, 40% for 24-hour sites, 20% for night-time sites',
              'The system is sized to about 80% of daytime use, so nearly all of its power is used on site',
              'Output of 1,250 kWh per kWp a year: the recent average daily output of the systems Power Express operates, multiplied to a full year. Actual output varies by site and season',
              'Roof area of 6 m² per kWp',
              'Carbon avoided of 0.4999 kg CO₂ per kWh (EGAT 2023)',
            ],
          },
          {
            heading: 'Example: a THB 500,000 monthly bill',
            body: ['A mostly daytime factory paying THB 3.95 per unit uses about 1.52 million kWh a year. The 10% discount below is hypothetical, for explanation only. It is not a Power Express rate.'],
            bullets: [
              'System size of about 680 kWp on roughly 4,080 m² of roof',
              'About 850,000 kWh a year, or 56% of total use',
              'If the PPA rate were 10% below the utility tariff, a saving of about THB 336,000 a year with no upfront investment',
              'About 425 tonnes of CO₂ avoided a year',
            ],
          },
          {
            heading: 'What this estimate leaves out',
            body: ['The calculator gives you a feel for the size. A decision needs figures from your real bill and roof.'],
            bullets: [
              'Demand charges, which solar may not reduce, and which make the average price on your bill higher than the energy cost you actually avoid',
              'TOU tariffs, where day and night prices differ. See [how to read a factory bill](guides/how-to-read-your-factory-electricity-bill-for-solar)',
              'Shading, direction and roof condition. See the [8-point roof checklist](guides/is-my-factory-roof-suitable-for-solar)',
              'Future tariff changes and any price adjustment in the contract',
            ],
          },
          {
            heading: 'Pass it to your finance team',
            body: ['A one-page PPA summary for the CFO: how it compares with buying, what to check in the contract, and our company details. [Download the English PDF](https://powerexpress1980.com/downloads/power-express-ppa-one-page-for-finance-en.pdf) or the [Thai version](https://powerexpress1980.com/downloads/power-express-ppa-one-page-for-finance-th.pdf).'],
          },
        ],
        faq: [
          { q: 'What size of solar suits a THB 500,000 monthly bill?', a: 'About 680 kWp for a mostly daytime factory, or about 390 kWp for one running around the clock. The real size depends on your load and roof.' },
          { q: 'How much roof does 1 kWp of solar need?', a: 'Usually 5 to 7 square metres. This calculator uses 6.' },
          { q: 'Is the discount in the calculator Power Express’s rate?', a: 'No. It is a what-if you choose. Your actual rate depends on your tariff, system size, roof and contract term, and is given in the free assessment report.' },
        ],
        cta: 'Send your bill, get a free assessment',
      },
    },
  },
];
