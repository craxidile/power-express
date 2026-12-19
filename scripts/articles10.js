// Articles 10: a guide for small and mid-size factories (roughly 200 kW to 1.5 MW).
// General educational content plus facts from published Power Express projects only:
// no rates, savings or durations are stated.
const published = '2026-12-19';
const cta = { th: 'ส่งบิลค่าไฟ รับรายงานประเมินฟรี', en: 'Send your bill, get a free assessment' };
const noteTh = 'เนื้อหานี้เป็นข้อมูลทั่วไป ไม่ใช่คำแนะนำทางกฎหมาย บัญชี หรือภาษี เงื่อนไขจริงขึ้นกับสัญญาและหน้างานของแต่ละแห่ง ควรให้ที่ปรึกษาของท่านตรวจสัญญาก่อนลงนาม';
const noteEn = 'This is general information, not legal, accounting or tax advice. Actual terms depend on each contract and site, so have your adviser review the contract before you sign.';
const ph = (project, index, th, en) => ({ project, index, alt: { th, en } });

module.exports = [
  {
    slug: 'guide-solar-ppa-small-mid-size-factories',
    path: 'guides/solar-ppa-for-small-and-mid-size-factories-thailand',
    kind: 'guide',
    published,
    hero: ph(17, 'banner', 'ระบบโซลาร์รูฟท็อปบนโรงงานในสมุทรสาคร', 'A rooftop solar system on a factory in Samut Sakhon'),
    text: {
      th: {
        title: 'โซลาร์ PPA สำหรับโรงงานขนาดเล็กและกลางในประเทศไทย (ระบบ 200 kW ถึง 1.5 MW)',
        description: 'โรงงานที่ไม่ใช่รายใหญ่ก็ทำโซลาร์ PPA ได้ แนวทางเลือกขนาดระบบ สิ่งที่ผู้ให้บริการต้องตรวจ และตัวอย่างโครงการจริงของ Power Express ขนาด 200 kW ถึง 1.25 MWp',
        intro: 'ผู้ให้บริการ PPA รายใหญ่จำนวนมากให้ความสำคัญกับโครงการระดับหลาย MW แต่โรงงานส่วนใหญ่ในประเทศไทยมีหลังคาและการใช้ไฟที่เหมาะกับระบบประมาณ 200 kW ถึง 1.5 MW หน้านี้อธิบายว่าโรงงานขนาดนี้ทำ PPA ได้หรือไม่ ต้องเตรียมอะไร และควรถามผู้ให้บริการว่าอย่างไร',
        sections: [
          {
            heading: 'โรงงานขนาดเล็กและกลางทำ PPA ได้หรือไม่',
            body: [
              'ได้ ถ้าโรงงานมีหลังคาที่แข็งแรงพอ ใช้ไฟช่วงกลางวันอย่างสม่ำเสมอ และมีสิทธิ์ใช้หลังคาตลอดอายุสัญญา สิ่งที่ต่างจากโครงการใหญ่คือผู้ให้บริการแต่ละรายมีขนาดโครงการขั้นต่ำและวิธีประเมินความเสี่ยงไม่เหมือนกัน จึงควรขอข้อเสนอจากผู้ให้บริการที่ทำระบบขนาดใกล้เคียงกับของท่านมาแล้วจริง',
            ],
          },
          {
            heading: 'ตัวอย่างโครงการขนาดต่าง ๆ ของ Power Express',
            body: ['ข้อมูลต่อไปนี้มาจากโครงการที่ติดตั้งแล้วและเผยแพร่บนเว็บไซต์นี้'],
            bullets: [
              'Nakhonchaiair กรุงเทพฯ ประมาณ 200 kW: [กรณีศึกษา](guides/nakhonchaiair-bangkok-200-kwp-rooftop-solar-case-study)',
              'P.S.P. Specialties สมุทรสาคร 526 kWp: [กรณีศึกษา](guides/psp-specialties-samut-sakhon-526-kwp-solar-ppa-case-study)',
              'หงส์ไทยบรรจุภัณฑ์ สมุทรปราการ ประมาณ 1 MWp (ขยายเฟส 2): [กรณีศึกษา](guides/hong-thai-packaging-samut-prakan-solar-ppa-phase-2-case-study)',
              'SIFCO ระนอง 1,253.94 kWp: [กรณีศึกษา](guides/sifco-ranong-1-25-mwp-rooftop-solar-case-study)',
            ],
          },
          {
            heading: 'วิธีเลือกขนาดระบบ',
            body: [
              'ขนาดที่เหมาะไม่ได้ขึ้นกับขนาดหลังคาอย่างเดียว ควรดูการใช้ไฟช่วงกลางวัน เพราะระบบที่ใหญ่กว่าการใช้ไฟกลางวันจะมีไฟเหลือที่ใช้ประโยชน์ไม่ได้ อ่านวิธีดูบิลที่ [อ่านบิลค่าไฟโรงงานก่อนติดโซลาร์](guides/how-to-read-your-factory-electricity-bill-for-solar)',
            ],
          },
          {
            heading: 'สิ่งที่ผู้ให้บริการต้องตรวจก่อนเสนอราคา',
            body: [],
            bullets: [
              'ความแข็งแรงและสภาพหลังคา และต้องเสริมโครงสร้างหรือไม่',
              'ระบบไฟฟ้าของโรงงาน หม้อแปลง และจุดเชื่อมต่อ',
              'รูปแบบการใช้ไฟรายวันและรายเดือนจากบิลย้อนหลัง',
              'สิทธิ์ในอาคาร ถ้าเช่าอยู่ ดู [โรงงานเช่าติดโซลาร์ได้ไหม](guides/rooftop-solar-ppa-leased-factory-landlord-consent)',
            ],
          },
          {
            heading: 'คำถามที่ควรถามผู้ให้บริการทุกราย',
            body: [
              'ถามเรื่องอัตราส่วนลดเทียบกับค่าไฟการไฟฟ้า ระยะสัญญา การปรับอัตรา เงื่อนไขการโอนกรรมสิทธิ์เมื่อครบสัญญา ใครรับความเสี่ยงเรื่องผลผลิต และเงื่อนไขเรื่องหลังคาและประกัน ดูรายการเต็มที่ [เลือกผู้ให้บริการ PPA: 10 คำถามก่อนเซ็นสัญญา](guides/how-to-choose-a-solar-ppa-provider-in-thailand)',
            ],
          },
          { heading: 'ข้อสงวน', body: [noteTh, 'หน้านี้ไม่ระบุอัตราค่าไฟหรือยอดประหยัด เพราะขึ้นกับแต่ละโครงการ'] },
        ],
        faq: [
          { q: 'โรงงานเล็กทำ PPA คุ้มหรือไม่', a: 'ขึ้นกับการใช้ไฟกลางวัน สภาพหลังคา และเงื่อนไขในสัญญา เราประเมินให้ฟรีจากบิลค่าไฟของท่าน' },
          { q: 'ระบบขนาดเท่าไรที่เหมาะกับโรงงานขนาดกลาง', a: 'โครงการของเรามีตั้งแต่ประมาณ 50 kW ถึงมากกว่า 1.2 MW โรงงานขนาดกลางมักอยู่ในช่วงประมาณ 200 kW ถึง 1.5 MW ขนาดที่เหมาะต้องดูจากการใช้ไฟกลางวันของท่าน' },
          { q: 'ต้องลงทุนเองหรือไม่', a: 'ภายใต้ PPA ผู้ให้บริการเป็นผู้ลงทุนและดูแลระบบ ท่านจ่ายเฉพาะค่าไฟโซลาร์ตามสัญญา และกรรมสิทธิ์ระบบโอนให้ท่านเมื่อครบสัญญา' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'Solar PPA for small and mid-size factories in Thailand (200 kW to 1.5 MW)',
        description: 'Factories that are not the largest can use a solar PPA too. How to size the system, what a provider must check, and real Power Express projects from 200 kW to 1.25 MWp.',
        intro: 'Many large PPA providers focus on multi-megawatt projects, but most factories in Thailand have roofs and daytime loads suited to systems of roughly 200 kW to 1.5 MW. This page explains whether a factory of that size can use a PPA, what to prepare, and what to ask a provider.',
        sections: [
          {
            heading: 'Can a small or mid-size factory use a PPA?',
            body: [
              'Yes, if the roof is sound, the plant uses power steadily during the day, and you have the right to use the roof for the whole term. What differs from large projects is that providers set different minimum project sizes and assess risk differently, so ask for proposals from providers that have built systems close to your size.',
            ],
          },
          {
            heading: 'Examples of Power Express projects at different sizes',
            body: ['These are completed projects published on this website.'],
            bullets: [
              'Nakhonchaiair, Bangkok, about 200 kW: [case study](guides/nakhonchaiair-bangkok-200-kwp-rooftop-solar-case-study)',
              'P.S.P. Specialties, Samut Sakhon, 526 kWp: [case study](guides/psp-specialties-samut-sakhon-526-kwp-solar-ppa-case-study)',
              'Hong Thai Packaging, Samut Prakan, about 1 MWp (Phase 2 expansion): [case study](guides/hong-thai-packaging-samut-prakan-solar-ppa-phase-2-case-study)',
              'SIFCO, Ranong, 1,253.94 kWp: [case study](guides/sifco-ranong-1-25-mwp-rooftop-solar-case-study)',
            ],
          },
          {
            heading: 'How to size the system',
            body: [
              'The right size depends on more than roof area. Look at your daytime consumption: a system larger than your daytime load produces power you cannot use. See [how to read your factory electricity bill before going solar](guides/how-to-read-your-factory-electricity-bill-for-solar).',
            ],
          },
          {
            heading: 'What a provider must check before quoting',
            body: [],
            bullets: [
              'Roof strength and condition, and whether strengthening is needed',
              'Your electrical system, transformer and connection point',
              'Daily and monthly consumption pattern from past bills',
              'Your rights to the building. If you rent, see [can a leased factory use a PPA](guides/rooftop-solar-ppa-leased-factory-landlord-consent)',
            ],
          },
          {
            heading: 'Questions to ask every provider',
            body: [
              'Ask about the discount against the utility tariff, the contract term, rate escalation, what happens to ownership at the end, who carries performance risk, and the roof and insurance terms. The full list is in [how to choose a PPA provider: 10 questions before you sign](guides/how-to-choose-a-solar-ppa-provider-in-thailand).',
            ],
          },
          { heading: 'Disclaimer', body: [noteEn, 'No electricity rates or savings are stated on this page because they vary by project.'] },
        ],
        faq: [
          { q: 'Is a PPA worthwhile for a small factory?', a: 'It depends on daytime consumption, roof condition and the contract terms. We assess your bill for free.' },
          { q: 'What system size suits a mid-size factory?', a: 'Our projects range from about 50 kW to over 1.2 MW. Mid-size factories often fall in the range of about 200 kW to 1.5 MW. The right size depends on your daytime load.' },
          { q: 'Do I have to invest anything?', a: 'Under a PPA the provider funds and maintains the system. You pay only for the solar electricity at the contract rate, and ownership transfers to you at the end of the term.' },
        ],
        cta: cta.en,
      },
    },
  },
];
