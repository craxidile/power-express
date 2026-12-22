// Articles 8: three buyer-decision guides (choosing a provider, how the PPA rate is set,
// output over time). General educational content: no Power Express rates, savings or
// performance guarantees are stated. Example figures are labelled as hypothetical.
const published = '2026-12-11';
const cta = { th: 'ส่งบิลค่าไฟ รับรายงานประเมินฟรี', en: 'Send your bill, get a free assessment' };
const noteTh = 'เนื้อหานี้เป็นข้อมูลทั่วไป ไม่ใช่คำแนะนำทางกฎหมาย บัญชี หรือภาษี เงื่อนไขจริงขึ้นกับสัญญาและหน้างานของแต่ละแห่ง ควรให้ที่ปรึกษาของท่านตรวจสัญญาก่อนลงนาม';
const noteEn = 'This is general information, not legal, accounting or tax advice. Actual terms depend on each contract and site, so have your adviser review the contract before you sign.';
const ph = (project, index, th, en) => ({ project, index, alt: { th, en } });

module.exports = [
  // 1 -------------------------------------------------------------------------------------
  {
    slug: 'guide-choose-solar-ppa-provider',
    path: 'guides/how-to-choose-a-solar-ppa-provider-in-thailand',
    kind: 'guide',
    published,
    hero: ph(5, 'banner', 'โรงงานบรรจุภัณฑ์ที่สมุทรปราการซึ่งติดโซลาร์รูฟท็อป PPA ขนาด 999.6 kWp', 'A packaging factory in Samut Prakan with a 999.6 kWp rooftop solar PPA'),
    text: {
      th: {
        title: 'เลือกผู้ให้บริการโซลาร์ PPA อย่างไร: 10 คำถามที่โรงงานควรถามก่อนเซ็นสัญญา',
        description: 'เกณฑ์เลือกผู้ให้บริการโซลาร์รูฟท็อป PPA ในไทย: ความมั่นคงทางการเงิน ผลงานจริง การดูแลระบบ การรับประกัน และเอกสารที่ควรขอ พร้อมรายการตรวจสอบ 10 ข้อ',
        intro: 'สัญญา PPA มักยาว 10–25 ปี ผู้ให้บริการที่ท่านเลือกจะอยู่บนหลังคาและบิลค่าไฟของท่านไปอีกนาน จึงควรเลือกจากข้อมูลที่ตรวจสอบได้ ไม่ใช่จากราคาต่อหน่วยเพียงอย่างเดียว หน้านี้สรุป 10 คำถามที่ใช้เทียบผู้ให้บริการได้ทุกราย รวมถึงเรา',
        sections: [
          {
            heading: 'ทำไมราคาต่อหน่วยอย่างเดียวไม่พอ',
            body: [
              'อัตราค่าไฟตามสัญญาที่ต่ำกว่าเล็กน้อยอาจมาพร้อมระบบที่ผลิตไฟได้น้อยกว่าที่คาด การดูแลที่ล่าช้า หรือผู้ให้บริการที่ไม่มีทุนสำรองพอจะซ่อมเมื่อเกิดปัญหา ในสัญญาที่ยาวหลายปี ความน่าเชื่อถือของผู้ให้บริการสำคัญไม่น้อยกว่าราคา',
              'ทุกข้อด้านล่างตรวจสอบได้จากเอกสารหรือการไปดูหน้างานจริง ขอให้ผู้ให้บริการทุกรายตอบเป็นลายลักษณ์อักษร',
            ],
          },
          {
            heading: '10 คำถามที่ควรถาม',
            body: [],
            bullets: [
              '1) บริษัทจดทะเบียนกับกรมพัฒนาธุรกิจการค้าเมื่อใด ทุนจดทะเบียนเท่าไร และมีงบการเงินให้ตรวจสอบหรือไม่ (ตรวจได้ที่ระบบของกรมพัฒนาธุรกิจการค้า)',
              '2) มีโครงการที่ติดตั้งและเดินระบบแล้วกี่แห่ง ขนาดรวมเท่าไร ขอรายชื่อลูกค้าที่ให้ติดต่อสอบถามหรือเข้าเยี่ยมชมได้',
              '3) ใครเป็นเจ้าของระบบระหว่างสัญญา และเมื่อครบสัญญาท่านจะได้อะไร (ซื้อต่อ โอนกรรมสิทธิ์ ต่ออายุ หรือรื้อถอน) ดูรายละเอียดที่ [ครบสัญญา PPA](guides/solar-ppa-end-of-term-buyout-ownership)',
              '4) ใครรับผิดชอบหากหลังคารั่วหรือเสียหายจากการติดตั้ง และมีประกันอะไรบ้าง ดู [ความรับผิดและประกันภัย](guides/solar-ppa-roof-leak-insurance-liability)',
              '5) ใครทำใบอนุญาตและเชื่อมต่อการไฟฟ้า และถ้าใบอนุญาตล่าช้า สัญญาระบุผลอย่างไร ดู [ใบอนุญาตทีละขั้น](guides/rooftop-solar-registration-and-permits-step-by-step)',
              '6) ใช้แผงและอินเวอร์เตอร์ยี่ห้อ รุ่นใด รับประกันกี่ปี และใครเป็นผู้เคลมประกันเมื่อเกิดปัญหา',
              '7) ดูแลระบบอย่างไร มีระบบมอนิเตอร์ออนไลน์ให้ท่านดูผลิตไฟรายวันหรือไม่ ล้างแผงและตรวจระบบบ่อยแค่ไหน ดู [การดูแลระบบ](guides/rooftop-solar-operations-and-maintenance)',
              '8) สูตรคำนวณค่าไฟอยู่ในสัญญาอย่างไร อัตราคงที่หรือปรับขึ้นทุกปี มีขั้นต่ำที่ต้องซื้อหรือไม่ ดู [อัตราค่าไฟ PPA กำหนดอย่างไร](guides/how-solar-ppa-electricity-rate-is-set-thailand)',
              '9) ถ้าต้องเลิกสัญญาก่อนกำหนด หรือโรงงานย้ายหรือขายกิจการ ต้องจ่ายอะไร สัญญาโอนให้เจ้าของใหม่ได้หรือไม่',
              '10) ใครเป็นผู้ติดต่อหลักหลังติดตั้ง และเวลาตอบสนองเมื่อระบบขัดข้องเป็นอย่างไร ระบุไว้ในสัญญาหรือไม่',
            ],
          },
          {
            heading: 'เอกสารที่ควรขอก่อนตัดสินใจ',
            body: [],
            bullets: [
              'หนังสือรับรองบริษัทและงบการเงินล่าสุด',
              'รายการโครงการที่ติดตั้งแล้ว พร้อมขนาดระบบและปีที่เริ่มเดินระบบ',
              'ร่างสัญญา PPA ฉบับเต็ม ไม่ใช่เฉพาะใบเสนอราคา ใช้ร่วมกับ [เช็กลิสต์ 12 ข้อ](guides/solar-ppa-contract-checklist-factories)',
              'รายละเอียดอุปกรณ์ ใบรับประกัน และแผนดูแลระบบ',
              'แบบหรือรายงานประเมินหลังคาและโครงสร้างจากวิศวกร',
            ],
          },
          {
            heading: 'เราตอบ 10 ข้อนี้อย่างไร',
            body: [
              'บริษัท เพาวเวอร์เอ็กซ์เพรส1980 จำกัด จดทะเบียนเลขที่ 0835551004531 ทุนจดทะเบียน 40 ล้านบาท มีประสบการณ์มากกว่า 17 ปี และปัจจุบันมี 23 โครงการที่ติดตั้งแล้ว กำลังติดตั้งรวมประมาณ 8.8 เมกะวัตต์ ดูตัวเลขล่าสุดที่หน้า [ผลงานและผลกระทบ](impact)',
              'ตัวอย่างโครงการที่เปิดเผยได้: [SIFCO ระนอง 1.25 MWp](guides/sifco-ranong-1-25-mwp-rooftop-solar-case-study), [PSP สมุทรสาคร 526 kWp](guides/psp-specialties-samut-sakhon-526-kwp-solar-ppa-case-study) และ [หงส์ไทยบรรจุภัณฑ์ 999.6 kWp ที่ลูกค้ากลับมาขยายเฟส 2](guides/hong-thai-packaging-samut-prakan-solar-ppa-phase-2-case-study) สัญญา PPA ของเรากำหนดให้โอนกรรมสิทธิ์ระบบเต็มจำนวนเมื่อครบสัญญา',
              'เราไม่เผยแพร่อัตราค่าไฟตามสัญญาของลูกค้าแต่ละราย เพราะขึ้นกับหน้างาน แต่ยินดีส่งร่างสัญญาและรายชื่อโครงการให้ตรวจสอบเมื่อท่านขอรายงานประเมิน',
            ],
          },
          { heading: 'ข้อสงวน', body: [noteTh] },
        ],
        faq: [
          { q: 'ควรเทียบผู้ให้บริการ PPA กี่ราย', a: 'อย่างน้อย 2–3 ราย โดยใช้ข้อมูลชุดเดียวกัน คือบิลค่าไฟย้อนหลัง 12 เดือนและข้อมูลหลังคา เพื่อให้ข้อเสนอเทียบกันได้' },
          { q: 'ตรวจสอบบริษัทผู้ให้บริการได้ที่ไหน', a: 'ตรวจข้อมูลจดทะเบียนและงบการเงินได้ที่กรมพัฒนาธุรกิจการค้า และขอรายชื่อโครงการที่ติดตั้งแล้วเพื่อไปเยี่ยมชมหรือสอบถามลูกค้า' },
          { q: 'Power Express มีกี่โครงการ', a: '23 โครงการ กำลังติดตั้งรวมประมาณ 8.8 เมกะวัตต์ ตั้งแต่ประมาณ 50 kW ถึง 1.25 MW และออกแบบได้ทุกขนาด (ข้อมูล ธันวาคม 2569)' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'How to Choose a Solar PPA Provider in Thailand: 10 Questions to Ask Before You Sign',
        description: 'Criteria for choosing a rooftop solar PPA provider in Thailand: financial strength, real track record, maintenance, warranties and the documents to ask for, with a 10-point checklist.',
        intro: 'A PPA usually runs 10 to 25 years, so the provider you pick stays on your roof and your power bill for a long time. Choose on facts you can verify, not on price per kWh alone. This page gives 10 questions that work for comparing any provider, including us.',
        sections: [
          {
            heading: 'Why price per kWh is not enough',
            body: [
              'A slightly lower contract rate can come with a system that produces less than promised, slow maintenance, or a provider without the reserves to fix problems. Over a multi-year contract, the provider’s reliability matters as much as the price.',
              'Every item below can be checked from documents or a site visit. Ask each provider to answer in writing.',
            ],
          },
          {
            heading: 'The 10 questions',
            body: [],
            bullets: [
              '1) When was the company registered, what is its registered capital, and can you see its financial statements? (You can check with the Department of Business Development.)',
              '2) How many projects are installed and operating, and what is the total capacity? Ask for client names you may contact or visit.',
              '3) Who owns the system during the term, and what do you get at the end: buyout, ownership transfer, renewal or removal? See [at the end of a PPA](guides/solar-ppa-end-of-term-buyout-ownership).',
              '4) Who is liable for roof leaks or installation damage, and what insurance is in place? See [roof leak and insurance liability](guides/solar-ppa-roof-leak-insurance-liability).',
              '5) Who handles permits and the utility connection, and what happens under the contract if approvals are late? See [permits step by step](guides/rooftop-solar-registration-and-permits-step-by-step).',
              '6) Which panel and inverter brands and models, what warranty periods, and who files warranty claims?',
              '7) How is the system maintained? Is there an online monitoring portal where you can see daily output? How often are panels cleaned and the system inspected? See [operations and maintenance](guides/rooftop-solar-operations-and-maintenance).',
              '8) How is the electricity charge calculated in the contract: fixed or escalating, and is there a minimum purchase? See [how a PPA rate is set](guides/how-solar-ppa-electricity-rate-is-set-thailand).',
              '9) What do you pay if you exit early, or if the factory moves or is sold, and can the contract be assigned to a new owner?',
              '10) Who is your main contact after installation, and what is the response time for a fault? Is it written into the contract?',
            ],
          },
          {
            heading: 'Documents to ask for before you decide',
            body: [],
            bullets: [
              'Company certificate and the latest financial statements',
              'A list of completed projects with capacity and the year each started operating',
              'The full draft PPA, not just a quotation; review it with the [12-point contract checklist](guides/solar-ppa-contract-checklist-factories)',
              'Equipment details, warranty documents and the maintenance plan',
              'An engineer’s roof and structure assessment',
            ],
          },
          {
            heading: 'How we answer these 10 questions',
            body: [
              'Powerexpress1980 Co., Ltd. is registered under no. 0835551004531 with registered capital of THB 40 million and more than 17 years of experience. We now have 23 projects installed, about 8.8 MW in total. The latest figures are on the [track record and impact](impact) page.',
              'Projects we can discuss publicly: [SIFCO in Ranong, 1.25 MWp](guides/sifco-ranong-1-25-mwp-rooftop-solar-case-study), [PSP in Samut Sakhon, 526 kWp](guides/psp-specialties-samut-sakhon-526-kwp-solar-ppa-case-study) and [Hong Thai Packaging, 999.6 kWp, where the client came back for Phase 2](guides/hong-thai-packaging-samut-prakan-solar-ppa-phase-2-case-study). Our PPA provides for a full transfer of system ownership at the end of the term.',
              'We do not publish individual clients’ contract rates because they depend on the site, but we send the draft contract and project list for you to verify when you request an assessment.',
            ],
          },
          { heading: 'Disclaimer', body: [noteEn] },
        ],
        faq: [
          { q: 'How many PPA providers should I compare?', a: 'At least two or three, using the same inputs (12 months of bills and the roof details) so the offers are comparable.' },
          { q: 'Where can I verify a provider company?', a: 'Registration data and financial statements are available from the Department of Business Development. Also ask for a list of operating projects so you can visit or call clients.' },
          { q: 'How many projects does Power Express have?', a: '23 projects, about 8.8 MW in total, from about 50 kW to 1.25 MW, and we design systems of any size (as of December 2026).' },
        ],
        cta: cta.en,
      },
    },
  },

  // 2 -------------------------------------------------------------------------------------
  {
    slug: 'guide-solar-ppa-rate-how-set',
    path: 'guides/how-solar-ppa-electricity-rate-is-set-thailand',
    kind: 'guide',
    published,
    hero: ph(17, 'banner', 'โรงงานที่สมุทรสาครซึ่งซื้อไฟจากระบบโซลาร์รูฟท็อปตามสัญญา PPA', 'A Samut Sakhon factory buying rooftop solar power under a PPA'),
    text: {
      th: {
        title: 'อัตราค่าไฟตามสัญญา Solar PPA กำหนดอย่างไร: ส่วนลด อัตราคงที่ ปรับขึ้นทุกปี และขั้นต่ำที่ต้องซื้อ',
        description: 'อธิบายวิธีกำหนดอัตราค่าไฟ PPA ของโรงงานในไทย: อ้างอิงอัตราการไฟฟ้า ส่วนลด อัตราคงที่หรือปรับขึ้น ขั้นต่ำที่ต้องซื้อ และวิธีเทียบข้อเสนอต่างผู้ให้บริการ',
        intro: 'คำถามแรกของผู้บริหารโรงงานคือ "PPA คิดค่าไฟหน่วยละเท่าไร" คำตอบไม่มีตัวเลขเดียวที่ใช้ได้ทุกที่ เพราะอัตราขึ้นกับขนาดระบบ ลักษณะการใช้ไฟ และเงื่อนไขสัญญา หน้านี้อธิบายว่าอัตราถูกกำหนดจากอะไร และควรอ่านสูตรในสัญญาอย่างไร',
        sections: [
          {
            heading: 'หลักการ: ท่านจ่ายเฉพาะไฟที่ระบบผลิตและท่านใช้',
            body: [
              'ภายใต้ PPA ผู้ให้บริการลงทุนและเป็นเจ้าของระบบ ท่านจ่ายค่าไฟที่ระบบผลิตตามมิเตอร์ที่ตกลงกัน ในอัตราที่ระบุในสัญญา ส่วนไฟที่ไม่พอใช้ท่านยังซื้อจากการไฟฟ้า (กฟน. หรือ กฟภ.) ตามปกติ จึงเป็นบิลสองส่วน คือค่าไฟจากโซลาร์ตามสัญญา และค่าไฟจากการไฟฟ้าที่เหลือ',
            ],
          },
          {
            heading: 'อัตราตามสัญญาถูกกำหนดจากอะไร',
            body: [],
            bullets: [
              'อัตราค่าไฟของการไฟฟ้าที่โรงงานใช้อยู่ (ประเภทกิจการ แรงดัน และ TOU) ซึ่งเป็นตัวเทียบหลัก ดู [ค่าไฟโรงงาน ก.ย.–ธ.ค. 2569](guides/factory-electricity-tariff-sep-dec-2026) และ [ค่า Ft](guides/ft-electricity-tariff-explained)',
              'ต้นทุนลงทุนของระบบ ซึ่งขึ้นกับขนาด ชนิดหลังคา และงานโครงสร้าง ดู [ต้นทุนต่อ kW](guides/rooftop-solar-cost-per-kw-factory) และ [หลังคาแต่ละแบบ](guides/rooftop-solar-metal-sheet-vs-concrete-roof)',
              'ปริมาณไฟที่ใช้ได้จริงในโรงงานช่วงกลางวัน ถ้าใช้ไฟกลางวันมาก ไฟโซลาร์ถูกใช้หมด ต้นทุนต่อหน่วยจึงต่ำลง',
              'อายุสัญญา ความเสี่ยงที่ผู้ให้บริการรับ และข้อกำหนดเรื่องการรื้อถอนหรือโอนกรรมสิทธิ์เมื่อครบสัญญา',
            ],
          },
          {
            heading: 'รูปแบบอัตราที่พบบ่อย',
            body: [],
            bullets: [
              'อัตราคงที่ตลอดสัญญา: คาดการณ์ง่าย แต่ถ้าค่าไฟการไฟฟ้าลดลง ส่วนต่างก็เล็กลง',
              'อัตราคงที่แล้วปรับขึ้นเป็นเปอร์เซ็นต์ทุกปี: เริ่มต่ำกว่า แต่ต้องดูว่าปีท้าย ๆ ยังต่ำกว่าอัตราการไฟฟ้าหรือไม่',
              'ส่วนลดจากอัตราการไฟฟ้า (เช่น ลดจากอัตราที่อ้างอิง): ส่วนต่างเดินตามค่าไฟ แต่ต้องกำหนดชัดว่าอ้างอิงอัตราใดและปรับเมื่อใด',
              'ขั้นต่ำที่ต้องซื้อ (take-or-pay): ถ้ามี ต้องดูว่าโรงงานใช้ไฟกลางวันเกินขั้นต่ำเสมอหรือไม่ โดยเฉพาะช่วงหยุดยาวหรือลดกำลังผลิต',
            ],
          },
          {
            heading: 'ตัวอย่างสมมติ (เพื่ออธิบายเท่านั้น ไม่ใช่อัตราของ Power Express)',
            body: [
              'สมมติอัตราไฟกลางวันของการไฟฟ้าเฉลี่ย 4.00 บาทต่อหน่วย และผู้ให้บริการเสนออัตรา PPA 3.50 บาทต่อหน่วย คงที่ ถ้าโรงงานใช้ไฟจากโซลาร์ 1,000,000 หน่วยต่อปี ส่วนต่างโดยประมาณคือ 0.50 × 1,000,000 = 500,000 บาทต่อปี แต่ถ้าอัตราการไฟฟ้าเปลี่ยนเป็น 3.60 ส่วนต่างจะเหลือ 0.10 บาทต่อหน่วย นี่คือเหตุผลที่ควรขอตารางอัตรา PPA เทียบอัตราการไฟฟ้ารายปีตลอดอายุสัญญา',
              'ตัวเลขในย่อหน้านี้เป็นสมมติเพื่อแสดงวิธีคิด ตัวเลขจริงของท่านจะอยู่ในรายงานประเมินที่เราจัดทำจากบิลค่าไฟของท่าน',
            ],
          },
          {
            heading: 'วิธีเทียบข้อเสนอจากหลายผู้ให้บริการ',
            body: [],
            bullets: [
              'ขอตารางรายปีตลอดสัญญา: อัตรา PPA, อัตราการไฟฟ้าที่ใช้เทียบ, ปริมาณไฟที่คาดผลิต และส่วนต่างรวม',
              'ถามสมมติฐานปริมาณไฟผลิตและอัตราเสื่อมสภาพของแผง ดู [ผลผลิตของระบบในระยะยาว](guides/rooftop-solar-output-degradation-monitoring-performance)',
              'ดูข้อกำหนดขั้นต่ำและเงื่อนไขเมื่อโรงงานหยุดผลิต',
              'ดูต้นทุนรวมถึงค่าใช้จ่ายซ่อนเร้น เช่น ค่าถอดแผงเมื่อซ่อมหลังคา ดู [เช็กลิสต์สัญญา 12 ข้อ](guides/solar-ppa-contract-checklist-factories)',
              'เทียบกับทางเลือกอื่น เช่น ซื้อเองหรือเช่า ดู [PPA vs ซื้อเอง vs เช่า](guides/ppa-vs-buy-vs-lease)',
            ],
          },
          { heading: 'ข้อสงวน', body: [noteTh] },
        ],
        faq: [
          { q: 'อัตราค่าไฟ PPA ต่ำกว่าค่าไฟการไฟฟ้าเสมอหรือไม่', a: 'เป้าหมายคือให้ต่ำกว่า แต่ไม่ใช่ทุกกรณี ขึ้นกับหน้างานและเงื่อนไขสัญญา จึงควรขอตารางเทียบรายปีตลอดสัญญาก่อนตัดสินใจ' },
          { q: 'PPA ปรับอัตราขึ้นทุกปีหรือไม่', a: 'ขึ้นกับสัญญา บางสัญญาคงที่ บางสัญญาปรับขึ้นเป็นเปอร์เซ็นต์ต่อปี ควรอ่านสูตรปรับอัตราให้ชัดเจน' },
          { q: 'ต้องจ่ายขั้นต่ำหรือไม่ถ้าโรงงานหยุดผลิต', a: 'ขึ้นกับสัญญา บางสัญญามีขั้นต่ำ (take-or-pay) บางสัญญาไม่มี ควรถามและให้ระบุไว้เป็นลายลักษณ์อักษร' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'How Is a Solar PPA Electricity Rate Set in Thailand? Discounts, Fixed vs Escalating Rates and Minimum Purchase',
        description: 'How a factory solar PPA rate is set in Thailand: reference to the utility tariff, discounts, fixed or escalating rates, minimum purchase terms, and how to compare offers.',
        intro: 'The first question factory managers ask is "how much per kWh does a PPA cost?" There is no single number that applies everywhere, because the rate depends on system size, your load profile and the contract terms. This page explains what drives the rate and how to read the formula in the contract.',
        sections: [
          {
            heading: 'The principle: you pay only for the power the system produces and you use',
            body: [
              'Under a PPA the provider funds and owns the system. You pay for the energy it produces, measured at the agreed meter, at the rate in the contract. Any shortfall you still buy from the utility (MEA or PEA) as usual, so your bill has two parts: solar energy under the contract, and the remaining utility energy.',
            ],
          },
          {
            heading: 'What the contract rate is based on',
            body: [],
            bullets: [
              'The utility tariff your factory pays today (customer category, voltage and TOU), which is the main benchmark. See [factory tariff Sep–Dec 2026](guides/factory-electricity-tariff-sep-dec-2026) and the [Ft charge](guides/ft-electricity-tariff-explained).',
              'The cost of building the system, which depends on size, roof type and structural work. See [cost per kW](guides/rooftop-solar-cost-per-kw-factory) and [roof types](guides/rooftop-solar-metal-sheet-vs-concrete-roof).',
              'How much of the solar output your factory can use in the daytime. If daytime load is high, nearly all solar energy is consumed on site, which lowers the cost per unit.',
              'Contract term, the risks the provider carries, and the terms for removal or ownership transfer at the end.',
            ],
          },
          {
            heading: 'Common rate structures',
            body: [],
            bullets: [
              'Fixed for the whole term: easy to forecast, but if the utility tariff falls the gap narrows.',
              'Fixed with an annual percentage escalator: starts lower, but check whether the final years are still below the utility rate.',
              'A discount to the utility tariff: the gap follows the tariff, but the contract must say which tariff is the reference and when it adjusts.',
              'A minimum purchase (take-or-pay): if present, check whether your daytime load always exceeds it, including holidays and slow periods.',
            ],
          },
          {
            heading: 'A hypothetical example (for explanation only, not a Power Express rate)',
            body: [
              'Suppose your average daytime utility rate is THB 4.00 per kWh and a provider offers a fixed PPA rate of THB 3.50. If you use 1,000,000 kWh of solar a year, the gap is roughly 0.50 × 1,000,000 = THB 500,000 a year. If the utility rate later changes to 3.60, the gap shrinks to 0.10 per kWh. This is why you should ask for a year-by-year table of the PPA rate against the utility rate over the whole term.',
              'The numbers in this paragraph are hypothetical, to show the method. Your own figures will be in the assessment report we prepare from your electricity bills.',
            ],
          },
          {
            heading: 'How to compare offers from several providers',
            body: [],
            bullets: [
              'Ask for a year-by-year table over the whole term: PPA rate, the utility rate used for comparison, expected generation and the total gap.',
              'Ask what generation and panel degradation assumptions are used. See [system output over time](guides/rooftop-solar-output-degradation-monitoring-performance).',
              'Check minimum purchase terms and what happens when the factory stops production.',
              'Look for hidden costs, such as who pays to remove panels during roof repairs. See the [12-point contract checklist](guides/solar-ppa-contract-checklist-factories).',
              'Compare with the alternatives, buying or leasing. See [PPA vs buy vs lease](guides/ppa-vs-buy-vs-lease).',
            ],
          },
          { heading: 'Disclaimer', body: [noteEn] },
        ],
        faq: [
          { q: 'Is a PPA rate always lower than the utility tariff?', a: 'The aim is for it to be lower, but not in every case. It depends on the site and the contract, so ask for a year-by-year comparison over the whole term before deciding.' },
          { q: 'Does a PPA rate rise every year?', a: 'It depends on the contract. Some are fixed, others escalate by a percentage each year. Read the adjustment formula carefully.' },
          { q: 'Do I pay a minimum if the factory stops production?', a: 'It depends on the contract. Some PPAs have a minimum (take-or-pay) and some do not. Ask, and have it written down.' },
        ],
        cta: cta.en,
      },
    },
  },

  // 3 -------------------------------------------------------------------------------------
  {
    slug: 'guide-solar-output-degradation-monitoring',
    path: 'guides/rooftop-solar-output-degradation-monitoring-performance',
    kind: 'guide',
    published,
    hero: ph(19, 'banner', 'โรงงานห้องเย็นที่ระนองซึ่งติดโซลาร์รูฟท็อปขนาด 1.25 MWp', 'A cold-storage plant in Ranong with a 1.25 MWp rooftop solar system'),
    text: {
      th: {
        title: 'ระบบโซลาร์รูฟท็อปผลิตไฟได้เท่าไรในระยะยาว: การเสื่อมสภาพของแผง การมอนิเตอร์ และสิ่งที่ PPA ควรระบุ',
        description: 'ผลผลิตโซลาร์รูฟท็อปของโรงงานลดลงตามอายุอย่างไร อัตราเสื่อมสภาพทั่วไปของแผง อายุอินเวอร์เตอร์ ตัวชี้วัดที่ควรติดตาม และสิ่งที่ควรระบุในสัญญา PPA',
        intro: 'แผงโซลาร์ไม่ได้ผลิตไฟเท่าเดิมตลอด 25 ปี ผลผลิตค่อย ๆ ลดลงตามอายุ และขึ้นกับการดูแล ฝุ่น เงา และอุปกรณ์ หน้านี้อธิบายสิ่งที่เกิดขึ้นในระยะยาว และสิ่งที่ท่านควรถามหรือให้ระบุในสัญญา PPA',
        sections: [
          {
            heading: 'ผลผลิตลดลงตามอายุอย่างไร',
            body: [
              'แผงโซลาร์ผลึกซิลิคอนทั่วไปมีการเสื่อมสภาพของกำลังผลิตอย่างช้า ๆ ใบข้อมูลของผู้ผลิตแผงมักระบุการรับประกันกำลังผลิตแบบเชิงเส้นระยะยาว (หลายรุ่นระบุ 25–30 ปี) โดยปีแรกอาจลดลงมากกว่าปีถัดไปเล็กน้อย ซึ่งตัวเลขจริงขึ้นกับรุ่นแผง จึงต้องดูจากใบข้อมูลและใบรับประกันของแผงที่ใช้จริงในโครงการ ไม่ควรใช้ตัวเลขทั่วไปแทน',
              'นอกจากการเสื่อมของแผง ผลผลิตจริงยังขึ้นกับ ความเข้มแสงของแต่ละปี ฝุ่นและคราบสกปรก เงาจากสิ่งก่อสร้างใหม่ อุณหภูมิ และความพร้อมใช้งานของอินเวอร์เตอร์',
            ],
          },
          {
            heading: 'อินเวอร์เตอร์และอุปกรณ์อื่น',
            body: [
              'อินเวอร์เตอร์มักมีอายุสั้นกว่าแผง ผู้ผลิตมักรับประกันหลักสิบปีและมีตัวเลือกขยายการรับประกัน จึงควรถามว่าในสัญญา 15–25 ปี ใครรับผิดชอบค่าเปลี่ยนอินเวอร์เตอร์ และผู้ให้บริการได้ตั้งงบไว้หรือไม่ ใน PPA ที่ผู้ให้บริการเป็นเจ้าของระบบ โดยทั่วไปค่าเปลี่ยนอุปกรณ์เป็นของผู้ให้บริการ แต่ควรยืนยันในสัญญา',
            ],
          },
          {
            heading: 'ตัวชี้วัดที่ควรติดตามผ่านระบบมอนิเตอร์',
            body: [],
            bullets: [
              'พลังงานที่ผลิตรายวัน/รายเดือน (kWh) เทียบกับค่าที่คาดการณ์',
              'Performance Ratio (PR): สัดส่วนที่ระบบผลิตได้จริงเทียบกับที่ควรผลิตได้ตามแสงแดดที่วัดได้ ใช้ดูว่าระบบทำงานปกติหรือไม่',
              'ความพร้อมใช้งานของระบบ (availability): ช่วงเวลาที่อินเวอร์เตอร์ขัดข้องหรือหยุดทำงาน',
              'เหตุขัดข้องและเวลาแก้ไข',
            ],
          },
          {
            heading: 'สิ่งที่ PPA ควรระบุเรื่องผลผลิต',
            body: [],
            bullets: [
              'ผู้ให้บริการมีหน้าที่ดูแลและมีระบบมอนิเตอร์ให้ท่านเข้าถึงข้อมูลได้หรือไม่',
              'ประมาณการผลิตไฟรายปีที่ใช้คำนวณ และสมมติฐานการเสื่อมของแผง',
              'ถ้าระบบหยุดทำงานจากเหตุของผู้ให้บริการ ท่านซื้อไฟจากการไฟฟ้าตามปกติ และไม่ต้องจ่ายค่าไฟโซลาร์ในช่วงนั้น (เพราะจ่ายตามไฟที่ผลิตจริง)',
              'ระยะเวลาตอบสนองและแก้ไขเมื่อระบบขัดข้อง',
              'การรับประกันผลผลิตขั้นต่ำ ถ้ามี และผลที่ตามมาหากต่ำกว่าเกณฑ์',
            ],
          },
          {
            heading: 'ข้อดีของ PPA เรื่องความเสี่ยงด้านผลผลิต',
            body: [
              'เพราะท่านจ่ายตามไฟที่ผลิตจริงตามมิเตอร์ ความเสี่ยงที่ระบบผลิตได้น้อยกว่าคาดจึงตกอยู่กับผู้ให้บริการเป็นหลัก ซึ่งต่างจากการซื้อเองที่ผู้ซื้อรับความเสี่ยงทั้งหมด อ่านเพิ่มที่ [PPA vs ซื้อเอง vs เช่า](guides/ppa-vs-buy-vs-lease) และ [การดูแลระบบ](guides/rooftop-solar-operations-and-maintenance)',
              'ตัวอย่างโครงการ 1.25 MWp ที่ระนอง ดู [กรณีศึกษา SIFCO](guides/sifco-ranong-1-25-mwp-rooftop-solar-case-study)',
            ],
          },
          { heading: 'ข้อสงวน', body: [noteTh, 'ตัวเลขการเสื่อมสภาพและระยะรับประกันขึ้นกับรุ่นอุปกรณ์ ให้ใช้ค่าจากใบข้อมูลผู้ผลิตของโครงการจริง'] },
        ],
        faq: [
          { q: 'แผงโซลาร์เสื่อมสภาพปีละเท่าไร', a: 'ขึ้นกับรุ่นแผง ใบข้อมูลของผู้ผลิตจะระบุการรับประกันกำลังผลิตแบบเชิงเส้นหลายสิบปี ควรดูค่าจากใบรับประกันของแผงที่ใช้จริงในโครงการ' },
          { q: 'ถ้าระบบโซลาร์ขัดข้องต้องจ่ายค่าไฟหรือไม่', a: 'ใน PPA ท่านจ่ายตามไฟที่ผลิตจริงตามมิเตอร์ ช่วงที่ระบบไม่ผลิตท่านซื้อไฟจากการไฟฟ้าตามปกติ ควรยืนยันในสัญญา' },
          { q: 'Performance Ratio คืออะไร', a: 'คือสัดส่วนไฟที่ระบบผลิตได้จริงเทียบกับที่ควรผลิตได้ตามแสงแดดที่วัดได้ ใช้ตรวจว่าระบบทำงานปกติหรือไม่' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'How Much Does a Rooftop Solar System Produce Over Time? Panel Degradation, Monitoring and What a PPA Should Say',
        description: 'How factory rooftop solar output declines with age: typical panel degradation, inverter lifetime, the metrics to track, and what a PPA contract should specify.',
        intro: 'A solar panel does not produce the same amount for 25 years. Output declines slowly with age and depends on maintenance, dust, shading and equipment. This page explains what happens over the long term and what to ask for in a PPA.',
        sections: [
          {
            heading: 'How output declines with age',
            body: [
              'Standard crystalline-silicon panels lose output slowly. Manufacturer datasheets usually state a long-term linear power warranty (many models quote 25 to 30 years), with the first year sometimes dropping a little more than later years. The exact figures depend on the model, so use the datasheet and warranty of the panels actually used on your project rather than a generic number.',
              'Beyond panel degradation, real output also depends on each year’s sunshine, dust and dirt, shade from new buildings, temperature, and inverter availability.',
            ],
          },
          {
            heading: 'Inverters and other equipment',
            body: [
              'Inverters typically have a shorter life than panels. Manufacturers usually warranty them for around ten years, with extensions available, so ask who pays for inverter replacement during a 15 to 25 year contract and whether the provider has budgeted for it. In a PPA where the provider owns the system, replacement is normally the provider’s cost, but confirm it in the contract.',
            ],
          },
          {
            heading: 'Metrics to track through the monitoring portal',
            body: [],
            bullets: [
              'Daily and monthly energy (kWh) against the forecast',
              'Performance Ratio (PR): actual output compared with what the measured sunshine should produce, a check that the system is healthy',
              'Availability: time when an inverter is faulted or offline',
              'Faults and time to repair',
            ],
          },
          {
            heading: 'What a PPA should say about output',
            body: [],
            bullets: [
              'Whether the provider must maintain the system and give you access to a monitoring portal',
              'The annual generation forecast used in the economics, and the panel degradation assumption',
              'That if the system is down because of the provider, you buy utility power as normal and pay no solar charge for that period, because you pay for energy actually produced',
              'Response and repair times for faults',
              'Any minimum output guarantee, and the remedy if output falls below it',
            ],
          },
          {
            heading: 'How a PPA handles production risk',
            body: [
              'Because you pay for energy actually metered, the risk of the system under-producing sits mainly with the provider. When you buy a system yourself, the buyer carries all of it. Read more in [PPA vs buy vs lease](guides/ppa-vs-buy-vs-lease) and [operations and maintenance](guides/rooftop-solar-operations-and-maintenance).',
              'For an example of a 1.25 MWp project, see the [SIFCO case study](guides/sifco-ranong-1-25-mwp-rooftop-solar-case-study).',
            ],
          },
          { heading: 'Disclaimer', body: [noteEn, 'Degradation rates and warranty periods depend on the equipment model; use the manufacturer datasheet for your actual project.'] },
        ],
        faq: [
          { q: 'How much do solar panels degrade each year?', a: 'It depends on the model. Manufacturer datasheets state a linear power warranty over several decades, so check the warranty of the panels actually used on your project.' },
          { q: 'Do I pay if the solar system breaks down?', a: 'Under a PPA you pay for energy actually produced at the meter. While the system is not producing you buy utility power as usual. Confirm this in the contract.' },
          { q: 'What is Performance Ratio?', a: 'The share of energy the system actually produced compared with what it should produce for the measured sunshine. It is used to check that the system is working properly.' },
        ],
        cta: cta.en,
      },
    },
  },
];
