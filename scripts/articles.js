// Long-form guides for the knowledge hub (/th/guides/...). Used by gen-content-pages.js.
// General educational content: no savings percentages, prices or performance promises.
// Regulatory points are written as an overview and tell readers to confirm current rules.
const published = '2026-11-01';
const cta = { th: 'ส่งบิลค่าไฟ รับรายงานประเมินฟรี', en: 'Send your bill, get a free assessment' };
const reviewTh = 'เนื้อหานี้เป็นข้อมูลทั่วไป ไม่ใช่คำแนะนำทางกฎหมาย บัญชี หรือภาษี ควรตรวจสอบข้อกำหนดล่าสุดและปรึกษาผู้เชี่ยวชาญก่อนตัดสินใจ';
const reviewEn = 'This is general information, not legal, accounting or tax advice. Confirm the current rules and consult a specialist before you decide.';

module.exports = [
  ...require('./articles2'),
  ...require('./articles3'),
  ...require('./articles4'),
  ...require('./articles5'),
  ...require('./articles6'),
  ...require('./articles7'),
  ...require('./articles8'),
  ...require('./articles9'),
  ...require('./articles10'),
  ...require('./articles11'),
  ...require('./articles12'),
  ...require('./articles13'),
  ...require('./articles14'),
  ...require('./articles15'),
  {
    slug: 'guide-factory-solar-savings',
    path: 'guides/how-to-estimate-factory-solar-savings',
    kind: 'guide',
    published,
    text: {
      th: {
        title: 'โรงงานประหยัดค่าไฟได้เท่าไรจากโซลาร์รูฟท็อป: วิธีประเมินเบื้องต้น',
        description: 'วิธีประเมินเบื้องต้นว่าโซลาร์รูฟท็อปจะช่วยลดค่าไฟโรงงานได้เท่าไร ตั้งแต่การอ่านบิลค่าไฟ กราฟโหลด พื้นที่หลังคา ไปจนถึงปัจจัยที่ทำให้ผลต่างกัน',
        intro: 'ไม่มีตัวเลขประหยัดที่ใช้ได้กับทุกโรงงาน เพราะผลขึ้นกับการใช้ไฟ หลังคา และเงื่อนไขสัญญา บทความนี้อธิบายวิธีคิดเบื้องต้นที่ผู้ประเมินใช้ เพื่อให้คุณอ่านรายงานประเมินได้เข้าใจ',
        sections: [
          { heading: '1. อ่านบิลค่าไฟให้เป็น', body: ['บิลของโรงงานมักแยกค่าพลังงานไฟฟ้า ค่าความต้องการพลังไฟฟ้า (demand) ค่า Ft และภาษี โซลาร์ช่วยลดปริมาณไฟที่ซื้อจากการไฟฟ้าโดยตรง แต่ผลต่อค่า demand ขึ้นกับรูปแบบการใช้ไฟและควรประเมินแยก'] },
          { heading: '2. ดูกราฟโหลดรายชั่วโมง', body: ['โซลาร์ผลิตไฟช่วงกลางวัน ยิ่งโรงงานใช้ไฟช่วงนั้นมาก ไฟจากโซลาร์ยิ่งถูกใช้ได้เต็ม โรงงานที่ทำงานกลางคืนเป็นหลักจะได้ประโยชน์น้อยลง เว้นแต่มีระบบกักเก็บพลังงาน'] },
          { heading: '3. ประเมินพื้นที่หลังคาและขนาดระบบ', body: ['โดยประมาณ ระบบ 1 กิโลวัตต์พีค (kWp) ใช้พื้นที่หลังคาราว 5 ถึง 7 ตารางเมตร ขึ้นกับแผง การจัดวาง และสิ่งกีดขวาง ขนาดระบบที่เหมาะต้องพอดีกับทั้งพื้นที่และโหลดช่วงกลางวัน เพื่อไม่ให้ผลิตเกินที่ใช้'] },
          { heading: '4. ประเมินปริมาณไฟที่ผลิตได้', body: ['ในประเทศไทย ระบบ 1 kWp ผลิตไฟได้ราวหนึ่งพันกว่ากิโลวัตต์ชั่วโมงต่อปี ตัวเลขจริงขึ้นกับทิศ ความเอียง การบังแสง และสภาพอากาศของพื้นที่ จึงต้องใช้การจำลองเฉพาะหน้างาน'] },
          { heading: '5. เปรียบเทียบกับต้นทุนไฟจากโซลาร์', body: ['เงินที่ประหยัดได้คือส่วนต่างระหว่างค่าไฟที่ไม่ต้องซื้อจากการไฟฟ้า กับต้นทุนไฟจากโซลาร์ ซึ่งในรูปแบบ PPA คืออัตราตามสัญญา และในการซื้อเองคือต้นทุนการลงทุนและบำรุงรักษาเฉลี่ยต่อหน่วย'] },
          { heading: 'ทำไมผลของแต่ละโรงงานจึงต่างกัน', body: [], bullets: ['รูปแบบการใช้ไฟและชั่วโมงทำงาน', 'ขนาดและสภาพหลังคา การบังแสง', 'อัตราค่าไฟของการไฟฟ้าที่โรงงานใช้', 'รูปแบบและอายุสัญญา', 'การเปลี่ยนแปลงอัตราค่าไฟในอนาคต ซึ่งไม่แน่นอน'] },
          { heading: 'ข้อสงวน', body: ['ตัวเลขข้างต้นเป็นหลักการประมาณทั่วไป ไม่ใช่ผลการประหยัดของโรงงานใดโดยเฉพาะ ' + reviewTh] },
        ],
        faq: [
          { q: 'ต้องใช้ข้อมูลอะไรเพื่อประเมินให้แม่นยำ', a: 'บิลค่าไฟย้อนหลังอย่างน้อย 12 เดือน กราฟโหลดถ้ามี ข้อมูลพื้นที่และโครงสร้างหลังคา' },
          { q: 'ประเมินฟรีหรือไม่', a: 'ฟรี ส่งบิลมาที่เราและรับรายงานประเมินภายใน 48 ชั่วโมงทำการ' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'How Much Can a Factory Save with Rooftop Solar? How to Estimate It',
        description: 'A practical method to estimate what rooftop solar could save a factory, from reading the electricity bill and load profile to roof area and why results differ.',
        intro: 'There is no savings figure that holds for every factory, because results depend on consumption, the roof and the contract terms. This guide explains the basic method assessors use so you can read an assessment report with confidence.',
        sections: [
          { heading: '1. Read the electricity bill properly', body: ['A factory bill usually separates the energy charge, the demand charge, the Ft adjustment and tax. Solar directly reduces the energy you buy from the grid; its effect on the demand charge depends on your load pattern and should be assessed separately.'] },
          { heading: '2. Look at the hourly load profile', body: ['Solar produces in daytime. The more your plant uses power then, the more of the solar output is used on site. Plants running mainly at night benefit less unless storage is added.'] },
          { heading: '3. Estimate roof area and system size', body: ['As a rough guide, 1 kWp of panels needs about 5 to 7 square metres of roof, depending on the panels, layout and obstructions. The right size has to fit both the roof and the daytime load, so you do not generate more than you use.'] },
          { heading: '4. Estimate energy produced', body: ['In Thailand, 1 kWp typically produces somewhat over a thousand kWh a year. The real figure depends on orientation, tilt, shading and local weather, so a site-specific simulation is needed.'] },
          { heading: '5. Compare with the cost of solar power', body: ['Savings are the difference between the grid power you no longer buy and the cost of solar power: under a PPA that is the contract rate, and if you buy it is the average cost per unit of investment and maintenance.'] },
          { heading: 'Why results differ between factories', body: [], bullets: ['load pattern and operating hours', 'roof size, condition and shading', 'the utility tariff the factory is on', 'contract type and term', 'future tariff changes, which are uncertain'] },
          { heading: 'Disclaimer', body: ['The figures above are general rules of thumb, not the result for any particular factory. ' + reviewEn] },
        ],
        faq: [
          { q: 'What data is needed for an accurate estimate?', a: 'At least 12 months of electricity bills, the load profile if available, and roof area and structure details.' },
          { q: 'Is the assessment free?', a: 'Yes. Send us your bill and receive a report within 48 business hours.' },
        ],
        cta: cta.en,
      },
    },
  },
  {
    slug: 'guide-cbam-solar',
    path: 'guides/cbam-thai-exporters-rooftop-solar',
    kind: 'guide',
    published,
    text: {
      th: {
        title: 'CBAM สำหรับผู้ส่งออกไทย และโซลาร์รูฟท็อปช่วยลดคาร์บอนอย่างไร',
        description: 'CBAM คืออะไร กระทบผู้ส่งออกไทยอย่างไร และไฟฟ้าจากโซลาร์รูฟท็อปช่วยลดการปล่อยคาร์บอนขอบเขตที่ 2 ของโรงงานได้อย่างไร',
        intro: 'CBAM (กลไกปรับราคาคาร์บอนที่พรมแดนของสหภาพยุโรป) กำหนดให้ผู้นำเข้าสินค้าบางประเภทเข้าสหภาพยุโรปต้องรายงานและรับผิดชอบการปล่อยคาร์บอนที่แฝงอยู่ในสินค้า ผู้ส่งออกไทยที่เกี่ยวข้องจึงถูกลูกค้าขอข้อมูลการปล่อยคาร์บอนมากขึ้น',
        sections: [
          { heading: 'CBAM คืออะไร', body: ['CBAM เป็นมาตรการของสหภาพยุโรปเพื่อไม่ให้สินค้านำเข้าที่ผลิตด้วยการปล่อยคาร์บอนสูงได้เปรียบสินค้าที่ผลิตในยุโรปซึ่งต้องจ่ายต้นทุนคาร์บอน ขอบเขตสินค้าและกำหนดเวลาปรับเปลี่ยนได้ ควรติดตามประกาศล่าสุด'] },
          { heading: 'กระทบผู้ส่งออกไทยอย่างไร', body: ['สินค้ากลุ่มแรกที่อยู่ในขอบเขต ได้แก่ เหล็กและเหล็กกล้า อะลูมิเนียม ซีเมนต์ ปุ๋ย ไฟฟ้า และไฮโดรเจน ผู้ผลิตที่เป็นซัพพลายเออร์ของลูกค้ากลุ่มนี้อาจถูกขอข้อมูลการปล่อยคาร์บอนของสินค้า'] },
          { heading: 'การปล่อยขอบเขตที่ 2 คืออะไร', body: ['คือการปล่อยทางอ้อมจากไฟฟ้าที่โรงงานซื้อมาใช้ การใช้ไฟจากโซลาร์รูฟท็อปแทนไฟจากกริดช่วยลดส่วนนี้ ซึ่งมักเป็นส่วนใหญ่ของการปล่อยของโรงงานที่ใช้ไฟมาก'] },
          { heading: 'โซลาร์รูฟท็อปช่วยได้อย่างไร', body: [], bullets: ['ลดปริมาณไฟจากกริดที่ต้องซื้อ จึงลดการปล่อยขอบเขตที่ 2', 'ให้ข้อมูลปริมาณไฟสะอาดที่ผลิตและใช้จริง ใช้ประกอบรายงานให้ลูกค้า', 'สนับสนุนเป้าหมายด้านพลังงานสะอาดของลูกค้าและแบรนด์ในห่วงโซ่อุปทาน'] },
          { heading: 'สิ่งที่ควรเตรียม', body: [], bullets: ['ข้อมูลการใช้ไฟฟ้ารายเดือนย้อนหลัง', 'ข้อมูลการผลิตของระบบโซลาร์ (ถ้ามี)', 'ที่ปรึกษาด้านการคำนวณคาร์บอน เพราะวิธีคิดตามกฎของ CBAM มีรายละเอียดเฉพาะ'] },
          { heading: 'ข้อสงวน', body: [reviewTh, 'โซลาร์รูฟท็อปลดการปล่อยจากไฟฟ้าได้ แต่ไม่ได้ทำให้โรงงานผ่านข้อกำหนด CBAM โดยอัตโนมัติ'] },
        ],
        faq: [
          { q: 'โรงงานของฉันได้รับผลกระทบจาก CBAM หรือไม่', a: 'ขึ้นกับว่าสินค้าของคุณหรือของลูกค้าอยู่ในขอบเขตหรือไม่ ควรสอบถามลูกค้าและที่ปรึกษาด้านคาร์บอน' },
          { q: 'ไฟจากโซลาร์ช่วยลดคาร์บอนได้เท่าไร', a: 'ขึ้นกับปริมาณไฟที่ใช้แทนไฟจากกริด รายงานประเมินของเราระบุปริมาณไฟที่ผลิตได้โดยประมาณ' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'CBAM for Thai Exporters, and How Rooftop Solar Helps Cut Emissions',
        description: 'What the EU CBAM means for Thai exporters, and how rooftop solar reduces a factory’s Scope 2 emissions.',
        intro: 'The EU Carbon Border Adjustment Mechanism (CBAM) requires importers of certain goods into the EU to report and answer for the carbon embedded in them. Thai exporters in the supply chain are increasingly asked by customers for emissions data.',
        sections: [
          { heading: 'What CBAM is', body: ['CBAM is an EU measure to stop high-emission imports undercutting European producers who pay a carbon cost. Product scope and timelines can change, so follow the latest announcements.'] },
          { heading: 'How it affects Thai exporters', body: ['The first product groups in scope are iron and steel, aluminium, cement, fertilisers, electricity and hydrogen. Manufacturers supplying customers in these sectors may be asked for product-level emissions data.'] },
          { heading: 'What Scope 2 means', body: ['Scope 2 is the indirect emissions from the electricity a factory buys. Using rooftop solar instead of grid power reduces this part, which is often the bulk of emissions for power-hungry plants.'] },
          { heading: 'How rooftop solar helps', body: [], bullets: ['less grid electricity bought, so lower Scope 2 emissions', 'measured data on clean power generated and used, for customer reporting', 'support for the clean-energy targets of customers and brands in your supply chain'] },
          { heading: 'What to prepare', body: [], bullets: ['monthly electricity consumption history', 'solar generation data (if you have a system)', 'a carbon accounting adviser, because CBAM calculation rules have specific details'] },
          { heading: 'Disclaimer', body: [reviewEn, 'Rooftop solar reduces emissions from electricity but does not by itself make a factory CBAM-compliant.'] },
        ],
        faq: [
          { q: 'Is my factory affected by CBAM?', a: 'It depends on whether your products, or your customers’ products, are in scope. Ask your customers and a carbon adviser.' },
          { q: 'How much carbon does solar save?', a: 'It depends on how much grid power the solar replaces. Our assessment gives an approximate annual generation figure.' },
        ],
        cta: cta.en,
      },
    },
  },
];
