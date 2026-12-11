// Articles 9: three practical buyer guides (reading your bill, leased/tenant factories,
// the steps from enquiry to operation). General educational content only: no Power Express
// rates, savings, or durations are stated.
const published = '2026-12-12';
const cta = { th: 'ส่งบิลค่าไฟ รับรายงานประเมินฟรี', en: 'Send your bill, get a free assessment' };
const noteTh = 'เนื้อหานี้เป็นข้อมูลทั่วไป ไม่ใช่คำแนะนำทางกฎหมาย บัญชี หรือภาษี เงื่อนไขจริงขึ้นกับสัญญาและหน้างานของแต่ละแห่ง ควรให้ที่ปรึกษาของท่านตรวจสัญญาก่อนลงนาม';
const noteEn = 'This is general information, not legal, accounting or tax advice. Actual terms depend on each contract and site, so have your adviser review the contract before you sign.';
const ph = (project, index, th, en) => ({ project, index, alt: { th, en } });

module.exports = [
  // 1 -------------------------------------------------------------------------------------
  {
    slug: 'guide-read-factory-bill-for-solar',
    path: 'guides/how-to-read-your-factory-electricity-bill-for-solar',
    kind: 'guide',
    published,
    hero: ph(11, 'banner', 'ระบบโซลาร์รูฟท็อปบนหลังคาอาคารในกรุงเทพฯ', 'A rooftop solar system on a building in Bangkok'),
    text: {
      th: {
        title: 'อ่านบิลค่าไฟโรงงานอย่างไรก่อนติดโซลาร์: TOU ค่าความต้องการพลังไฟฟ้า และไฟกลางวัน',
        description: 'วิธีอ่านบิลค่าไฟโรงงานเพื่อประเมินโซลาร์รูฟท็อป: อัตรา TOU ค่าความต้องการพลังไฟฟ้า ค่า Ft และข้อมูลที่ควรส่งให้ผู้ประเมิน',
        intro: 'การประเมินโซลาร์ที่ดีเริ่มจากบิลค่าไฟของท่าน ไม่ใช่จากขนาดหลังคาอย่างเดียว บิลบอกว่าท่านใช้ไฟช่วงไหน ใช้เท่าไร และจ่ายในอัตราใด ซึ่งเป็นตัวกำหนดว่าโซลาร์จะคุ้มเพียงใด หน้านี้อธิบายส่วนสำคัญของบิลและข้อมูลที่ควรส่งให้ผู้ประเมิน',
        sections: [
          {
            heading: 'ส่วนของบิลที่สำคัญต่อโซลาร์',
            body: [],
            bullets: [
              'ประเภทผู้ใช้ไฟและอัตรา: โรงงานส่วนใหญ่อยู่ในอัตราตามช่วงเวลาของการใช้ (TOU) ซึ่งแบ่งเป็น On-Peak และ Off-Peak ดูอัตราล่าสุดที่ [ค่าไฟโรงงาน ก.ย.–ธ.ค. 2569](guides/factory-electricity-tariff-sep-dec-2026)',
              'หน่วยที่ใช้ (kWh) แยกตามช่วงเวลา: โซลาร์ผลิตไฟในเวลากลางวัน จึงเทียบกับไฟช่วง On-Peak ที่ใช้ในเวลากลางวันเป็นหลัก',
              'ค่าความต้องการพลังไฟฟ้า (Demand charge, kW): โซลาร์ลดหน่วยไฟที่ซื้อได้ แต่อาจลดค่าความต้องการพลังไฟฟ้าได้ไม่แน่นอน เพราะค่านี้คิดจากช่วงที่ใช้ไฟสูงสุด ซึ่งอาจเกิดตอนแดดน้อย',
              'ค่า Ft และภาษีมูลค่าเพิ่ม: ค่า Ft ปรับเป็นรอบ ดู [อธิบายค่า Ft](guides/ft-electricity-tariff-explained)',
              'ระดับแรงดันที่รับไฟ: มีผลต่ออัตราและรูปแบบการเชื่อมต่อ',
            ],
          },
          {
            heading: 'ทำไมโหลดช่วงกลางวันสำคัญที่สุด',
            body: [
              'ระบบโซลาร์ที่เชื่อมต่อการไฟฟ้าผลิตไฟเฉพาะเวลามีแสง โรงงานที่เดินเครื่องกลางวันเต็มที่จึงใช้ไฟโซลาร์ได้เกือบทั้งหมด ส่วนโรงงานที่ใช้ไฟหลักตอนกลางคืนจะใช้ได้น้อยลง ความต่างนี้มีผลต่อขนาดระบบที่เหมาะสม',
              'ถ้าท่านมีข้อมูลการใช้ไฟรายชั่วโมงหรือรายครึ่งชั่วโมง (Load profile) จากมิเตอร์ ให้ส่งมาด้วย จะทำให้การประเมินแม่นยำกว่าใช้บิลรายเดือนอย่างเดียว',
            ],
          },
          {
            heading: 'ข้อมูลที่ควรเตรียมส่งให้ผู้ประเมิน',
            body: [],
            bullets: [
              'บิลค่าไฟย้อนหลัง 12 เดือน เพื่อให้เห็นฤดูกาลและช่วงที่ใช้ไฟสูง',
              'ที่ตั้ง รูปหลังคา และชนิดของหลังคา (เมทัลชีท คอนกรีต อื่น ๆ) ดู [หลังคาแต่ละแบบ](guides/rooftop-solar-metal-sheet-vs-concrete-roof)',
              'ปีที่ก่อสร้างอาคารและสภาพหลังคา ถ้าทราบ',
              'วันและเวลาทำงานของโรงงาน รวมวันหยุดยาว',
              'แผนขยายโรงงานหรือเปลี่ยนเครื่องจักรในไม่กี่ปีข้างหน้า',
            ],
          },
          {
            heading: 'จากบิลไปสู่รายงานประเมิน',
            body: [
              'เมื่อท่านส่งข้อมูลมา เราจัดทำรายงานประเมินฟรีที่แสดงขนาดระบบที่เหมาะสม ปริมาณไฟที่คาดผลิต และเงื่อนไขที่เสนอ ท่านนำไปเทียบกับข้อเสนออื่นได้ ใช้ร่วมกับ [อัตราค่าไฟ PPA กำหนดอย่างไร](guides/how-solar-ppa-electricity-rate-is-set-thailand) และ [เลือกผู้ให้บริการ PPA](guides/how-to-choose-a-solar-ppa-provider-in-thailand)',
            ],
          },
          { heading: 'ข้อสงวน', body: [noteTh] },
        ],
        faq: [
          { q: 'ต้องใช้บิลย้อนหลังกี่เดือน', a: 'แนะนำ 12 เดือน เพื่อให้เห็นการเปลี่ยนแปลงตามฤดูกาลและช่วงที่ใช้ไฟสูงสุด' },
          { q: 'โซลาร์ช่วยลดค่าความต้องการพลังไฟฟ้า (Demand charge) ได้หรือไม่', a: 'ไม่แน่นอน เพราะค่านี้คิดจากช่วงที่ใช้ไฟสูงสุด ซึ่งอาจตรงกับเวลาที่แดดน้อย โซลาร์ลดหน่วยไฟที่ซื้อได้ชัดเจนกว่า' },
          { q: 'โรงงานที่ใช้ไฟกลางคืนเป็นหลักเหมาะกับโซลาร์หรือไม่', a: 'ใช้ไฟโซลาร์ได้น้อยลง ควรประเมินจากโหลดจริงก่อน ขนาดระบบอาจเล็กลงหรืออาจไม่เหมาะ' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'How to Read Your Factory Electricity Bill Before Going Solar: TOU, Demand Charge and Daytime Load',
        description: 'How to read a factory electricity bill to assess rooftop solar: TOU rates, demand charge, the Ft charge, and the data to send an assessor.',
        intro: 'A good solar assessment starts with your electricity bill, not only the size of your roof. The bill shows when you use power, how much, and at what rate, which decides how well solar will pay off. This page explains the parts of the bill that matter and the data to send an assessor.',
        sections: [
          {
            heading: 'The parts of the bill that matter for solar',
            body: [],
            bullets: [
              'Customer category and tariff: most factories are on a time-of-use (TOU) rate with On-Peak and Off-Peak periods. See the latest rates in [factory tariff Sep–Dec 2026](guides/factory-electricity-tariff-sep-dec-2026).',
              'Energy used (kWh) by period: solar produces in daylight, so the comparison is mainly with daytime On-Peak energy.',
              'Demand charge (kW): solar cuts the energy you buy, but its effect on the demand charge is less certain because that charge is set by your peak, which can occur when sunshine is low.',
              'The Ft charge and VAT: Ft is adjusted in rounds. See the [Ft charge explained](guides/ft-electricity-tariff-explained).',
              'Supply voltage: it affects the tariff and the connection arrangement.',
            ],
          },
          {
            heading: 'Why daytime load matters most',
            body: [
              'A grid-connected solar system produces only when the sun is up. A factory that runs flat out in the daytime can use almost all of the solar energy, while one that works mainly at night uses much less. This difference drives the right system size.',
              'If you have hourly or half-hourly load data (a load profile) from your meter, send it too. It makes the assessment more accurate than monthly bills alone.',
            ],
          },
          {
            heading: 'What to send an assessor',
            body: [],
            bullets: [
              '12 months of electricity bills, to show seasonality and peak months',
              'The site location, roof photos and roof type (metal sheet, concrete, other). See [roof types](guides/rooftop-solar-metal-sheet-vs-concrete-roof).',
              'The year the building was built and the roof condition, if known',
              'Operating days and hours, including long holidays',
              'Any plan to expand the plant or change machinery in the next few years',
            ],
          },
          {
            heading: 'From bill to assessment report',
            body: [
              'Once you send the data, we prepare a free assessment report showing a suitable system size, expected generation and the terms we propose, which you can compare with other offers. Use it with [how a PPA rate is set](guides/how-solar-ppa-electricity-rate-is-set-thailand) and [how to choose a PPA provider](guides/how-to-choose-a-solar-ppa-provider-in-thailand).',
            ],
          },
          { heading: 'Disclaimer', body: [noteEn] },
        ],
        faq: [
          { q: 'How many months of bills do I need?', a: '12 months is best, to show seasonal changes and peak months.' },
          { q: 'Can solar reduce my demand charge?', a: 'Not reliably, because the charge is set by your peak, which may occur when sunshine is low. Solar more clearly reduces the energy (kWh) you buy.' },
          { q: 'Is solar suitable if my factory works mainly at night?', a: 'You would use much less of the solar energy. Assess from your real load first; the system may need to be smaller, or may not suit.' },
        ],
        cta: cta.en,
      },
    },
  },

  // 2 -------------------------------------------------------------------------------------
  {
    slug: 'guide-solar-ppa-leased-factory-landlord',
    path: 'guides/rooftop-solar-ppa-leased-factory-landlord-consent',
    kind: 'guide',
    published,
    hero: ph(1, 'banner', 'โรงงานที่นครปฐมซึ่งติดโซลาร์รูฟท็อป', 'A factory in Nakhon Pathom with a rooftop solar system'),
    text: {
      th: {
        title: 'โรงงานเช่าหรืออยู่ในนิคมฯ ติดโซลาร์ PPA ได้ไหม: ความยินยอมของเจ้าของอาคาร สัญญาเช่า และการย้ายกิจการ',
        description: 'ผู้เช่าโรงงานหรือคลังสินค้าติดโซลาร์รูฟท็อปแบบ PPA ได้หรือไม่ ต้องขอความยินยอมเจ้าของอาคารอย่างไร ระยะสัญญา และเมื่อย้ายหรือขายกิจการ',
        intro: 'หลายโรงงานเช่าอาคารหรือที่ดิน คำถามที่ตามมาคือ ติดโซลาร์บนหลังคาที่ไม่ใช่ของตัวเองได้หรือไม่ คำตอบคือทำได้ในหลายกรณี แต่ต้องจัดเรื่องสิทธิและระยะสัญญาให้ลงตัวก่อน หน้านี้สรุปประเด็นที่ควรตกลงกับเจ้าของอาคาร',
        sections: [
          {
            heading: 'ใครต้องให้ความยินยอม',
            body: [
              'ถ้าท่านเป็นผู้เช่า สิทธิใช้หลังคามักขึ้นกับสัญญาเช่า การติดตั้งอุปกรณ์ถาวรบนหลังคาโดยทั่วไปต้องได้รับความยินยอมจากเจ้าของอาคารเป็นลายลักษณ์อักษร ผู้ให้บริการ PPA ก็มักขอเอกสารนี้ก่อนลงทุน เพราะระบบจะอยู่บนอาคารเป็นเวลาหลายปี',
              'ถ้าอาคารอยู่ในนิคมอุตสาหกรรม ให้ตรวจข้อกำหนดของนิคมเกี่ยวกับการติดตั้งอุปกรณ์และการเชื่อมต่อไฟฟ้าด้วย ดูตัวอย่างพื้นที่ที่เรามีโครงการได้ที่ [พื้นที่บริการ](areas/samut-sakhon)',
            ],
          },
          {
            heading: 'ประเด็นที่ควรตกลงให้ชัด',
            body: [],
            bullets: [
              'ระยะสัญญาเช่าต้องไม่สั้นกว่าสัญญา PPA หรือมีสิทธิต่ออายุ ไม่เช่นนั้นระบบอาจต้องรื้อก่อนครบสัญญา',
              'เจ้าของอาคารยินยอมให้ติดตั้ง เข้าถึงหลังคาเพื่อบำรุงรักษา และยอมรับสิทธิของผู้ให้บริการในระบบ',
              'ใครรับผิดชอบเมื่อต้องซ่อมหลังคา และใครออกค่าถอดและติดตั้งแผงใหม่ ดู [หลังคารั่วและประกันภัย](guides/solar-ppa-roof-leak-insurance-liability)',
              'เมื่อสัญญาเช่าสิ้นสุดหรือเจ้าของอาคารเปลี่ยน สัญญา PPA จะเป็นอย่างไร ระบบจะรื้อหรือโอนให้ใคร',
              'ใครเป็นเจ้าของระบบเมื่อครบสัญญา PPA และผู้เช่าได้สิทธิอะไร ดู [ครบสัญญา PPA](guides/solar-ppa-end-of-term-buyout-ownership)',
            ],
          },
          {
            heading: 'ถ้าต้องย้ายหรือขายกิจการระหว่างสัญญา',
            body: [
              'สัญญาที่ดีควรมีข้อกำหนดเรื่องการโอนสิทธิให้ผู้เช่ารายใหม่หรือเจ้าของใหม่ การเลิกสัญญาก่อนกำหนด และค่าใช้จ่ายที่เกี่ยวข้อง ควรถามผู้ให้บริการทุกรายเรื่องนี้ก่อนลงนาม ใช้ร่วมกับ [เช็กลิสต์สัญญา 12 ข้อ](guides/solar-ppa-contract-checklist-factories)',
            ],
          },
          { heading: 'ข้อสงวน', body: [noteTh] },
        ],
        faq: [
          { q: 'ผู้เช่าโรงงานติดโซลาร์ PPA ได้หรือไม่', a: 'ได้ในหลายกรณี แต่โดยทั่วไปต้องได้รับความยินยอมจากเจ้าของอาคารเป็นลายลักษณ์อักษร และสัญญาเช่าควรยาวพอสมควรเมื่อเทียบกับสัญญา PPA' },
          { q: 'ถ้าสัญญาเช่าสั้นกว่า PPA ทำอย่างไร', a: 'ควรขอต่อสัญญาเช่าหรือให้สัญญา PPA ระบุเรื่องการรื้อถอนหรือโอนสิทธิ ไม่ควรลงนามโดยไม่จัดการเรื่องนี้' },
          { q: 'ใครรับผิดชอบหากเจ้าของอาคารขายอาคาร', a: 'ขึ้นกับสัญญา ควรให้สัญญาเช่าและ PPA ระบุว่าสิทธิต่าง ๆ ผูกพันเจ้าของรายใหม่ด้วย ปรึกษาที่ปรึกษากฎหมายของท่าน' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'Can a Leased Factory or Estate Unit Use a Solar PPA? Landlord Consent, Lease Term and Relocation',
        description: 'Can a tenant of a factory or warehouse use a rooftop solar PPA? How to get landlord consent, align the lease term, and plan for relocation or sale.',
        intro: 'Many factories rent their building or land. The question is whether you can put solar on a roof you do not own. In many cases you can, but rights and contract terms must line up first. This page covers what to agree with the landlord.',
        sections: [
          {
            heading: 'Who has to consent',
            body: [
              'If you are a tenant, your right to use the roof usually depends on the lease. Installing permanent equipment on the roof generally needs the landlord’s written consent. A PPA provider will normally ask for it before investing, because the system will sit on the building for years.',
              'If the building is inside an industrial estate, also check the estate’s rules on equipment installation and electrical connection. For examples of areas where we have projects, see [areas we serve](areas/samut-sakhon).',
            ],
          },
          {
            heading: 'Points to settle clearly',
            body: [],
            bullets: [
              'The lease term must not be shorter than the PPA term, or must carry a renewal right, otherwise the system may have to be removed early.',
              'The landlord consents to installation, access to the roof for maintenance, and the provider’s rights in the system.',
              'Who is responsible when the roof needs repair, and who pays to remove and refit panels. See [roof leaks and insurance](guides/solar-ppa-roof-leak-insurance-liability).',
              'What happens to the PPA if the lease ends or the landlord changes: is the system removed, or transferred to someone?',
              'Who owns the system at the end of the PPA and what the tenant receives. See [at the end of a PPA](guides/solar-ppa-end-of-term-buyout-ownership).',
            ],
          },
          {
            heading: 'If you move or sell the business during the term',
            body: [
              'A good contract covers assignment to a new tenant or owner, early termination and the costs involved. Ask every provider about this before you sign. Use it with the [12-point contract checklist](guides/solar-ppa-contract-checklist-factories).',
            ],
          },
          { heading: 'Disclaimer', body: [noteEn] },
        ],
        faq: [
          { q: 'Can a tenant use a solar PPA?', a: 'In many cases yes, but the landlord’s written consent is generally required, and the lease should be long enough compared with the PPA term.' },
          { q: 'What if my lease is shorter than the PPA?', a: 'Extend the lease or have the PPA cover removal or transfer of rights. Do not sign without dealing with it.' },
          { q: 'What if the landlord sells the building?', a: 'It depends on the contracts. The lease and PPA should say that rights bind a new owner. Ask your legal adviser.' },
        ],
        cta: cta.en,
      },
    },
  },

  // 3 -------------------------------------------------------------------------------------
  {
    slug: 'guide-solar-ppa-process-steps',
    path: 'guides/rooftop-solar-ppa-process-from-enquiry-to-operation',
    kind: 'guide',
    published,
    hero: ph(5, 'banner', 'ทีมงานติดตั้งโซลาร์รูฟท็อปบนหลังคาโรงงาน', 'An installation team fitting rooftop solar on a factory roof'),
    text: {
      th: {
        title: 'ขั้นตอนโซลาร์รูฟท็อป PPA ตั้งแต่ส่งบิลจนเดินระบบ: 8 ขั้นตอนที่โรงงานควรรู้',
        description: 'ขั้นตอนโซลาร์รูฟท็อป PPA สำหรับโรงงานในไทย ตั้งแต่ส่งบิลค่าไฟ ประเมินหลังคา เซ็นสัญญา ขออนุญาต ติดตั้ง จนถึงเดินระบบและดูแลระบบ',
        intro: 'ท่านอาจสงสัยว่าหลังติดต่อมาแล้วจะเกิดอะไรขึ้นบ้าง หน้านี้สรุป 8 ขั้นตอนตั้งแต่ส่งบิลจนระบบเริ่มผลิตไฟ ระยะเวลาแต่ละขั้นขึ้นกับขนาดระบบ สภาพหลังคา และการอนุมัติจากหน่วยงาน จึงไม่ได้ระบุตัวเลขตายตัว',
        sections: [
          {
            heading: '8 ขั้นตอน',
            body: [],
            bullets: [
              '1) ส่งบิลค่าไฟและข้อมูลหลังคา เรานำไปประเมินเบื้องต้นโดยไม่คิดค่าใช้จ่าย ดู [อ่านบิลค่าไฟก่อนติดโซลาร์](guides/how-to-read-your-factory-electricity-bill-for-solar)',
              '2) รับรายงานประเมินและข้อเสนอ ซึ่งมีขนาดระบบ ปริมาณไฟที่คาดผลิต และเงื่อนไขของสัญญา',
              '3) ตรวจหน้างานและโครงสร้างหลังคาโดยวิศวกร ถ้าจำเป็นต้องเสริมโครงสร้างจะแจ้งก่อนตกลง',
              '4) เจรจาและลงนามสัญญา PPA ตรวจร่างสัญญากับที่ปรึกษาของท่าน ดู [เช็กลิสต์สัญญา 12 ข้อ](guides/solar-ppa-contract-checklist-factories)',
              '5) ขออนุญาตและเชื่อมต่อการไฟฟ้า ซึ่งรวมการยื่นเอกสารกับหน่วยงานที่เกี่ยวข้อง ดู [ใบอนุญาตทีละขั้น](guides/rooftop-solar-registration-and-permits-step-by-step)',
              '6) ติดตั้งแผง อินเวอร์เตอร์ และระบบไฟฟ้า ตามแผนความปลอดภัยของโรงงาน',
              '7) ทดสอบระบบและเริ่มเดินระบบเมื่อได้รับอนุญาตจากการไฟฟ้า',
              '8) ดูแลระบบและติดตามผลผลิตตลอดอายุสัญญา ดู [การดูแลระบบ](guides/rooftop-solar-operations-and-maintenance) และ [ผลผลิตในระยะยาว](guides/rooftop-solar-output-degradation-monitoring-performance)',
            ],
          },
          {
            heading: 'สิ่งที่ทำให้แต่ละขั้นนานขึ้นหรือเร็วขึ้น',
            body: [],
            bullets: [
              'ความพร้อมของเอกสารและข้อมูลที่ท่านส่ง',
              'สภาพหลังคาและความจำเป็นต้องเสริมโครงสร้างหรือซ่อมหลังคา',
              'ขนาดระบบ ซึ่งมีผลต่อการอนุมัติและการเชื่อมต่อ',
              'การนัดหมายหยุดไฟเพื่อเชื่อมต่อระบบกับโรงงาน',
            ],
          },
          {
            heading: 'ท่านต้องเตรียมอะไร',
            body: [
              'ผู้ที่ตัดสินใจเรื่องสัญญา ผู้ดูแลอาคารหรือวิศวกรโรงงานที่ประสานหน้างาน และข้อมูลไฟฟ้าของโรงงาน หากอาคารเป็นของผู้อื่น ควรขอความยินยอมจากเจ้าของก่อน ดู [โรงงานเช่าติดโซลาร์ได้ไหม](guides/rooftop-solar-ppa-leased-factory-landlord-consent)',
            ],
          },
          { heading: 'ข้อสงวน', body: [noteTh, 'หน้านี้ไม่ระบุระยะเวลาตายตัว เพราะขึ้นกับแต่ละโครงการ'] },
        ],
        faq: [
          { q: 'ใช้เวลานานเท่าไรจนเริ่มเดินระบบ', a: 'ขึ้นกับขนาดระบบ สภาพหลังคา และเวลาอนุมัติของหน่วยงาน เราจะแจ้งแผนเวลาในข้อเสนอของแต่ละโครงการ' },
          { q: 'การติดตั้งรบกวนการผลิตหรือไม่', a: 'งานบนหลังคามักแยกจากพื้นที่ผลิต แต่การเชื่อมต่อไฟต้องหยุดไฟช่วงสั้น ๆ ซึ่งนัดหมายล่วงหน้าให้ตรงกับแผนของโรงงาน' },
          { q: 'ใครทำเรื่องใบอนุญาต', a: 'ใน PPA ของเรา ผู้ให้บริการดำเนินการเรื่องใบอนุญาตและการเชื่อมต่อ โดยท่านให้ข้อมูลและลงนามเอกสารที่จำเป็น' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'Rooftop Solar PPA Process: 8 Steps From Sending Your Bill to Switching On',
        description: 'The rooftop solar PPA process for Thai factories, from sending your bill and roof assessment to signing, permits, installation, start-up and ongoing operation.',
        intro: 'You may wonder what happens after you get in touch. This page sets out 8 steps from sending your bill to the system producing power. Timing for each depends on system size, roof condition and approvals, so no fixed durations are given.',
        sections: [
          {
            heading: 'The 8 steps',
            body: [],
            bullets: [
              '1) Send your electricity bills and roof details. We run an initial assessment at no charge. See [reading your bill before going solar](guides/how-to-read-your-factory-electricity-bill-for-solar).',
              '2) Receive the assessment report and proposal, with system size, expected generation and the contract terms.',
              '3) An engineer inspects the site and the roof structure. If structural strengthening is needed, you are told before you commit.',
              '4) Negotiate and sign the PPA. Have your adviser review the draft; see the [12-point contract checklist](guides/solar-ppa-contract-checklist-factories).',
              '5) Permits and utility connection, including the filings with the relevant authorities. See [permits step by step](guides/rooftop-solar-registration-and-permits-step-by-step).',
              '6) Installation of panels, inverters and electrical works, following your plant’s safety rules.',
              '7) Testing and start-up once the utility permits operation.',
              '8) Operations and monitoring for the whole term. See [operations and maintenance](guides/rooftop-solar-operations-and-maintenance) and [output over time](guides/rooftop-solar-output-degradation-monitoring-performance).',
            ],
          },
          {
            heading: 'What makes each step longer or shorter',
            body: [],
            bullets: [
              'How complete the documents and data you send are',
              'Roof condition, and whether strengthening or repair is needed',
              'System size, which affects approvals and the connection',
              'Scheduling a short power outage to tie the system into your plant',
            ],
          },
          {
            heading: 'What you need to prepare',
            body: [
              'Someone with authority on the contract, a facility manager or plant engineer to coordinate on site, and your electrical data. If the building belongs to someone else, get the owner’s consent first. See [can a leased factory use a PPA](guides/rooftop-solar-ppa-leased-factory-landlord-consent).',
            ],
          },
          { heading: 'Disclaimer', body: [noteEn, 'No fixed durations are given on this page because they vary by project.'] },
        ],
        faq: [
          { q: 'How long until the system is running?', a: 'It depends on system size, roof condition and approval times. We give a schedule in each project proposal.' },
          { q: 'Does installation disrupt production?', a: 'Roof work is usually separate from production areas, but the electrical tie-in needs a short outage, which is scheduled in advance around your plant’s plan.' },
          { q: 'Who handles the permits?', a: 'Under our PPA the provider handles permits and the utility connection, while you supply information and sign the necessary documents.' },
        ],
        cta: cta.en,
      },
    },
  },
];
