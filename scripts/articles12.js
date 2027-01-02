// Pages rewritten 2026-12-22 for searches that already show the site near page one
// ("rooftop solar regulations in thailand", "solar ppa สำหรับโรงงาน", "private ppa provider",
// "solar lease vs ppa"). They replace the earlier versions that were in articles.js.
// Rules checked 2026-12-22 against: Tilleke & Gibbins, Dentons and National Law Review (building and
// factory law); Bangkok Insight, Thansettakij and MGR reports of the ERC announcement effective
// 4 Apr 2025 (1,000 and 200 kVA thresholds); MGR and Infoquest on the NEPC resolution of 13 Nov 2026;
// Thansettakij 7 and 10 Dec 2026 on Direct PPA timing. Project facts come from the project records.
const published = '2026-11-01';
const updated = '2026-12-24';
const cta = { th: 'ส่งบิลค่าไฟ รับรายงานประเมินฟรี', en: 'Send your bill, get a free assessment' };
const reviewTh = 'เนื้อหานี้เป็นข้อมูลทั่วไป ไม่ใช่คำแนะนำทางกฎหมาย บัญชี หรือภาษี ตรวจสอบล่าสุดเมื่อ 24 ธันวาคม 2569 กฎระเบียบเปลี่ยนได้ ควรยืนยันกับหน่วยงานที่เกี่ยวข้องและที่ปรึกษาก่อนตัดสินใจ';
const reviewEn = 'This is general information, not legal, accounting or tax advice. Last checked on 24 December 2026. Rules change, so confirm with the relevant authorities and an adviser before you decide.';

const providerPhoto = {
  project: 19,
  index: 0,
  alt: {
    th: 'โซลาร์รูฟท็อป PPA บนหลังคาโรงงานอาหารทะเลแช่แข็ง SIFCO จังหวัดระนอง',
    en: 'Rooftop solar under a PPA on the SIFCO frozen seafood plant in Ranong',
  },
};
const provider = {
  th: {
    heading: 'Power Express: ผู้ให้บริการ Private PPA สำหรับโรงงานในไทย',
    photo: providerPhoto,
    body: [
      'บริษัท เพาวเวอร์เอ็กซ์เพรส1980 จำกัด (Power Express) เป็นผู้ให้บริการโซลาร์ PPA สำหรับโรงงานและธุรกิจ เราลงทุน ออกแบบ ติดตั้ง และดูแลระบบ ปัจจุบันติดตั้งโซลาร์แล้ว 23 โครงการ รวมประมาณ 8.8 MW โดยเดินระบบเชิงพาณิชย์แล้ว 22 โครงการ',
      'ดู [โครงการทั้งหมด](project) หรือใช้ [10 คำถามเลือกผู้ให้บริการ PPA](guides/how-to-choose-a-solar-ppa-provider-in-thailand) เทียบเรากับผู้ให้บริการรายอื่น ตัวอย่างโครงการ PPA ที่ตรวจสอบได้:',
    ],
    table: {
      head: ['โรงงาน', 'จังหวัด', 'ขนาด', 'รายละเอียด'],
      rows: [
        ['สยามชัยอาหารสากล (SIFCO) อาหารทะเลแช่แข็ง', 'ระนอง', '1,253.94 kWp', '[กรณีศึกษา SIFCO](guides/sifco-ranong-1-25-mwp-rooftop-solar-case-study)'],
        ['หงส์ไทยบรรจุภัณฑ์', 'สมุทรปราการ', '999.6 kWp', '[กรณีศึกษาหงส์ไทย](guides/hong-thai-packaging-samut-prakan-solar-ppa-phase-2-case-study)'],
        ['พี.เอส.พี.สเปเชียลตี้ส์ (บริษัทจดทะเบียนใน SET)', 'สมุทรสาคร', '526.08 kWp', '[กรณีศึกษา PSP](guides/psp-specialties-samut-sakhon-526-kwp-solar-ppa-case-study)'],
      ],
    },
  },
  en: {
    heading: 'Power Express: a private PPA provider for factories in Thailand',
    photo: providerPhoto,
    body: [
      'Power Express (Powerexpress1980 Co., Ltd.) is a solar PPA provider for factories and businesses in Thailand. We fund, design, install and maintain the system. We have installed 23 solar projects totalling about 8.8 MW, 22 of them in commercial operation.',
      'See [all projects](project), or use our [10 questions for choosing a PPA provider](guides/how-to-choose-a-solar-ppa-provider-in-thailand) to compare us with others. PPA projects you can check:',
    ],
    table: {
      head: ['Factory', 'Province', 'Size', 'Details'],
      rows: [
        ['Siamchai International Food (SIFCO), frozen seafood', 'Ranong', '1,253.94 kWp', '[SIFCO case study](guides/sifco-ranong-1-25-mwp-rooftop-solar-case-study)'],
        ['Hong Thai Packaging', 'Samut Prakan', '999.6 kWp', '[Hong Thai case study](guides/hong-thai-packaging-samut-prakan-solar-ppa-phase-2-case-study)'],
        ['P.S.P. Specialties (SET-listed)', 'Samut Sakhon', '526.08 kWp', '[PSP case study](guides/psp-specialties-samut-sakhon-526-kwp-solar-ppa-case-study)'],
      ],
    },
  },
};

module.exports = [
  // Regulations -------------------------------------------------------------------------------
  {
    slug: 'guide-rooftop-solar-permits',
    path: 'guides/rooftop-solar-permits-overview',
    kind: 'guide',
    published,
    updated: '2027-01-02',
    text: {
      th: {
        title: 'กฎหมายโซลาร์รูฟท็อปโรงงาน 2570: ใบอนุญาตที่ต้องขอ',
        description: 'โซลาร์รูฟท็อปโรงงานไม่ต้องขอ รง.4 และไม่ต้องขออนุญาตดัดแปลงอาคารถ้าน้ำหนักไม่เกิน 20 กก./ตร.ม. แต่ยังต้องขอเชื่อมต่อกับ MEA หรือ PEA',
        intro: 'โซลาร์รูฟท็อปโรงงานในไทยไม่ต้องมีใบอนุญาตโรงงาน (รง.4) และไม่ต้องขออนุญาตดัดแปลงอาคาร หากน้ำหนักติดตั้งรวมไม่เกิน 20 กิโลกรัมต่อตารางเมตร ระบบที่ต่ำกว่า 1,000 kVA ได้รับยกเว้นใบอนุญาตผลิตไฟฟ้า สิ่งที่ยังต้องทำคือขอเชื่อมต่อกับการไฟฟ้า (MEA หรือ PEA) และระบบตั้งแต่ 200 kVA แต่ต่ำกว่า 1,000 kVA ต้องมีใบอนุญาตผลิตพลังงานควบคุม (พค.2)',
        sections: [
          {
            heading: 'สรุปกฎที่ใช้กับโซลาร์รูฟท็อปโรงงาน',
            body: ['ตรวจสอบเมื่อ 2 มกราคม 2570'],
            table: {
              head: ['เรื่อง', 'กฎปัจจุบัน', 'หน่วยงาน'],
              rows: [
                ['ใบอนุญาตโรงงาน (รง.4)', 'ไม่ต้องมีสำหรับโซลาร์บนหลังคาทุกขนาด ตั้งแต่ธันวาคม 2567', 'กรมโรงงานอุตสาหกรรม'],
                ['อนุญาตดัดแปลงอาคาร', 'ไม่ต้องขอ ถ้าน้ำหนักติดตั้งรวมไม่เกิน 20 กก./ตร.ม. ใช้กับอาคารทุกประเภท ตั้งแต่ 19 พฤศจิกายน 2568', 'ท้องถิ่น (กฎกระทรวงฉบับที่ 72)'],
                ['ใบอนุญาตผลิตไฟฟ้า', 'ยกเว้นสำหรับระบบต่ำกว่า 1,000 kVA ต่อแหล่งผลิต แต่ยังต้องแจ้ง', 'กกพ.'],
                ['ใบอนุญาตผลิตพลังงานควบคุม (พค.2)', 'ต้องมีสำหรับระบบตั้งแต่ 200 kVA แต่ต่ำกว่า 1,000 kVA', 'กกพ. โดยขอความเห็นจาก พพ.'],
                ['เชื่อมต่อระบบไฟฟ้า', 'ต้องได้รับความเห็นชอบก่อนเดินระบบขนานกับการไฟฟ้า', 'MEA หรือ PEA'],
              ],
            },
          },
          {
            heading: 'ต้องขออะไรบ้าง แยกตามขนาดระบบ',
            body: ['สำหรับโซลาร์บนหลังคาที่ใช้ไฟในโรงงานและเชื่อมต่อกับการไฟฟ้า ทุกขนาดไม่ต้องขอ รง.4 ขนาดในกฎเป็น kVA ซึ่งไม่เท่ากับ kWp ของแผง ให้ผู้ให้บริการยืนยันขนาดที่ใช้ยื่น'],
            table: {
              head: ['ขนาดระบบ', 'ใบอนุญาตผลิตไฟฟ้า', 'พค.2', 'เชื่อมต่อ MEA หรือ PEA'],
              rows: [
                ['ต่ำกว่า 200 kVA', 'ยกเว้น', 'ไม่ต้องมี', 'ต้องขอ'],
                ['200 ถึงต่ำกว่า 1,000 kVA', 'ยกเว้น แต่ต้องแจ้ง', 'ต้องมี', 'ต้องขอ'],
                ['1,000 kVA ขึ้นไป', 'ต้องขอจาก กกพ.', 'ให้ยืนยันกับ กกพ.', 'ต้องขอ'],
              ],
            },
          },
          {
            heading: 'ใบอนุญาตโรงงาน (รง.4): ไม่ต้องขอสำหรับโซลาร์บนหลังคา',
            body: [
              'ตั้งแต่ธันวาคม 2567 การผลิตไฟฟ้าจากโซลาร์บนหลังคาไม่ถือเป็นโรงงานที่ต้องขอใบอนุญาต ไม่ว่าระบบจะมีขนาดเท่าใด ตามที่ [Dentons](https://www.dentons.com/en/insights/articles/2026/april/7/unlocking-rooftop-solar-in-thailand) สรุปไว้ ส่วนใบอนุญาตโรงงานของกิจการหลักของคุณยังใช้ตามเดิม',
            ],
          },
          {
            heading: 'อนุญาตดัดแปลงอาคาร: ยกเว้นถ้าไม่เกิน 20 กก./ตร.ม.',
            body: [
              'กฎกระทรวงฉบับที่ 72 พ.ศ. 2568 มีผลเมื่อ 19 พฤศจิกายน 2568 การติดแผงบนหลังคาอาคารทุกประเภทไม่ถือเป็นการดัดแปลงอาคาร ถ้าน้ำหนักติดตั้งรวมไม่เกิน 20 กิโลกรัมต่อตารางเมตร และไม่จำกัดพื้นที่ติดตั้งแล้ว ตามสรุปของ [Tilleke & Gibbins](https://www.tilleke.com/insights/thailand-eases-rules-for-solar-rooftop-installations/) กฎใหม่ยังตัดข้อกำหนดเรื่องใบรับรองโครงสร้างจากวิศวกรและการแจ้งท้องถิ่นออกด้วย',
              'แม้กฎหมายไม่บังคับแล้ว เรายังแนะนำให้วิศวกรตรวจหลังคาก่อนติดตั้งทุกครั้ง โดยเฉพาะอาคารเก่า และให้ผู้ให้บริการแสดงการคำนวณน้ำหนักเป็นลายลักษณ์อักษร ดู [หลังคาโรงงานเหมาะกับโซลาร์หรือไม่](guides/is-my-factory-roof-suitable-for-solar)',
              'ข้อยกเว้นนี้ใช้กับแผงบนหลังคาอาคาร ไม่รวมโซลาร์บนพื้นดินหรือโซลาร์ลอยน้ำ ส่วนโครงสร้างใหม่ เช่น โซลาร์คาร์พอร์ต ควรตรวจกับท้องถิ่นแยกต่างหาก',
            ],
          },
          {
            heading: 'กกพ.: เกณฑ์ 200 kVA และ 1,000 kVA',
            body: ['ประกาศของ กกพ. มีผลตั้งแต่ 4 เมษายน 2568 ใช้ทั้งกรณีผลิตใช้เองและขายไฟ ตามรายงานของ [ฐานเศรษฐกิจ](https://www.thansettakij.com/sustainable/net-zero/627764)'],
            bullets: [
              'ต่ำกว่า 200 kVA: ยกเว้นใบอนุญาตผลิตไฟฟ้า และไม่ต้องมี พค.2 ถ้าเชื่อมต่อกับการไฟฟ้า การยื่นคำขอกับการไฟฟ้าถือเป็นการแจ้ง กกพ. แล้ว',
              'ตั้งแต่ 200 kVA แต่ต่ำกว่า 1,000 kVA: ยกเว้นใบอนุญาตผลิตไฟฟ้า แต่เมื่อติดตั้งเสร็จต้องยื่น พค.1 เพื่อขอ พค.2',
              'ตั้งแต่ 1,000 kVA ขึ้นไป: ไม่อยู่ในข้อยกเว้นนี้ ต้องขอใบอนุญาตจาก กกพ.',
            ],
          },
          {
            heading: 'เชื่อมต่อกับ MEA หรือ PEA: ขั้นตอนที่ยังต้องทำ',
            body: [
              'ระบบที่เดินขนานกับการไฟฟ้าต้องยื่นแบบไฟฟ้าและรายการอุปกรณ์ ผ่านการตรวจ และได้รับความเห็นชอบก่อนเดินระบบ โรงงานในกรุงเทพฯ นนทบุรี และสมุทรปราการติดต่อ MEA จังหวัดอื่นติดต่อ PEA',
              'ระบบส่วนใหญ่ออกแบบให้ใช้ไฟหมดในโรงงาน ดู [Net metering กับ Zero export](guides/net-metering-vs-zero-export-factory-solar) และ [ขั้นตอนขออนุญาตทีละขั้น](guides/rooftop-solar-registration-and-permits-step-by-step)',
            ],
          },
          {
            heading: 'โรงงานในนิคมอุตสาหกรรมหรืออาคารเช่า',
            body: [
              'นิคมอาจมีขั้นตอนอนุมัติของตัวเอง ควรถามผู้บริหารนิคมก่อนเริ่มงาน หากเช่าอาคารควรมีหนังสือยินยอมจากเจ้าของอาคาร ดู [PPA ในโรงงานเช่า](guides/rooftop-solar-ppa-leased-factory-landlord-consent)',
            ],
          },
          {
            heading: 'กฎที่อาจเปลี่ยนในปี 2570',
            body: [
              'เมื่อ 13 พฤศจิกายน 2569 คณะกรรมการนโยบายพลังงานแห่งชาติ (กพช.) เห็นชอบแนวทางสำหรับการผลิตไฟฟ้าใช้เองและขายไฟระหว่างเอกชน สำนักงาน กกพ. ระบุว่าจะออกหลักเกณฑ์พร้อมกับ Direct PPA ในช่วงต้นปี 2570 รวมถึงอัตราค่าสำรองไฟฟ้า (backup rate) ซึ่งอาจมีผลต่อโรงงานที่มีโซลาร์ ตามรายงานของ [ฐานเศรษฐกิจ](https://www.thansettakij.com/sustainable/net-zero/675612) เรายังไม่พบการประกาศอัตรา ณ วันที่ตรวจ',
            ],
          },
          {
            heading: 'ใครเป็นผู้ยื่นเอกสารภายใต้ PPA',
            body: ['โดยทั่วไปผู้ให้บริการ PPA เตรียมและยื่นเอกสาร ส่วนโรงงานให้ข้อมูลและหนังสือยินยอม สัญญาควรระบุว่าใครรับความเสี่ยงหากการอนุมัติล่าช้า ดู [คู่มือ Private PPA](guides/private-ppa-complete-guide)'],
          },
          { heading: 'ข้อสงวน', body: [reviewTh.replace('24 ธันวาคม 2569', '2 มกราคม 2570')] },
        ],
        faq: [
          { q: 'ติดโซลาร์รูฟท็อปโรงงานต้องขอ รง.4 หรือไม่', a: 'ไม่ต้อง ตั้งแต่ธันวาคม 2567 โซลาร์บนหลังคาไม่ถือเป็นโรงงานที่ต้องขอใบอนุญาต ไม่ว่าระบบจะมีขนาดเท่าใด' },
          { q: 'ติดโซลาร์บนหลังคาโรงงานต้องขออนุญาตดัดแปลงอาคารหรือไม่', a: 'ไม่ต้อง ถ้าน้ำหนักติดตั้งรวมไม่เกิน 20 กิโลกรัมต่อตารางเมตร ตามกฎกระทรวงฉบับที่ 72 ที่มีผลเมื่อ 19 พฤศจิกายน 2568' },
          { q: 'ระบบขนาดเท่าไรต้องขอใบอนุญาตจาก กกพ.', a: 'ระบบต่ำกว่า 1,000 kVA ได้รับยกเว้นใบอนุญาตผลิตไฟฟ้า แต่ระบบตั้งแต่ 200 kVA แต่ต่ำกว่า 1,000 kVA ยังต้องมีใบอนุญาตผลิตพลังงานควบคุม (พค.2)' },
          { q: 'ใช้เวลานานเท่าไร', a: 'ขึ้นกับขนาดระบบ พื้นที่ และความครบถ้วนของเอกสาร ควรขอแผนเวลาเป็นลายลักษณ์อักษรจากผู้ให้บริการ' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'Rooftop Solar Regulations in Thailand 2027: Factory Guide',
        description: 'Thailand’s rooftop solar rules for factories: no factory licence, no building permit up to 20 kg per sq m, and which systems still need ERC, MEA or PEA approval.',
        intro: 'Rooftop solar regulations in Thailand have eased since 2024. Factory rooftop solar no longer needs a factory licence, and it needs no building modification permit if the installation weighs 20 kg per square metre or less. Systems below 1,000 kVA are exempt from the electricity generation licence. You still need approval from the utility (MEA or PEA) to connect, and systems from 200 kVA to below 1,000 kVA need a controlled energy production licence.',
        sections: [
          {
            heading: 'Thailand’s rooftop solar rules at a glance',
            body: ['Checked on 2 January 2027.'],
            table: {
              head: ['Subject', 'Current rule', 'Authority'],
              rows: [
                ['Factory licence (Ror.Ngor.4)', 'Not needed for rooftop solar of any size, since December 2024', 'Department of Industrial Works'],
                ['Building modification permit', 'Not needed if the installation weighs 20 kg per sq m or less. Applies to every type of building since 19 November 2025', 'Local authority (Ministerial Regulation No. 72)'],
                ['Electricity generation licence', 'Exempt below 1,000 kVA per site, but notification still applies', 'Energy Regulatory Commission (ERC)'],
                ['Controlled energy production licence (Por.Kor.2)', 'Needed from 200 kVA to below 1,000 kVA', 'ERC, with an opinion from the energy department (DEDE)'],
                ['Grid connection', 'Approval needed before running in parallel with the grid', 'MEA or PEA'],
              ],
            },
          },
          {
            heading: 'What you need, by system size',
            body: ['This is for rooftop solar that powers your own factory and connects to the grid. No size needs a factory licence. The rules use kVA, which is not the same as the kWp of the panels, so ask your provider to confirm the figure used in the filing.'],
            table: {
              head: ['System size', 'Generation licence', 'Por.Kor.2', 'MEA or PEA connection'],
              rows: [
                ['Below 200 kVA', 'Exempt', 'Not needed', 'Approval needed'],
                ['200 kVA to below 1,000 kVA', 'Exempt, but must be notified', 'Needed', 'Approval needed'],
                ['1,000 kVA and above', 'ERC licence needed', 'Confirm with the ERC', 'Approval needed'],
              ],
            },
          },
          {
            heading: 'Factory licence: not needed for rooftop solar',
            body: [
              'Since December 2024, generating power from rooftop solar no longer counts as a factory that needs a licence, whatever the system size, as summarised by [Dentons](https://www.dentons.com/en/insights/articles/2026/april/7/unlocking-rooftop-solar-in-thailand). The licence for your main factory business still applies as before.',
            ],
          },
          {
            heading: 'Building permit: exempt up to 20 kg per square metre',
            body: [
              'Ministerial Regulation No. 72 took effect on 19 November 2025. Panels on the roof of any type of building are not a building modification if the total weight of the installation is 20 kg per square metre or less, and there is no longer a limit on area. According to [Tilleke & Gibbins](https://www.tilleke.com/insights/thailand-eases-rules-for-solar-rooftop-installations/), the regulation also removed the engineer’s structural certificate and the notice to the local authority.',
              'The law no longer requires it, but we still recommend an engineer’s roof check every time, above all on older buildings. Ask the provider to show the weight calculation in writing. See [Is your factory roof suitable for solar?](guides/is-my-factory-roof-suitable-for-solar)',
              'The exemption covers panels on building roofs, not ground-mounted or floating solar. Check new structures such as a solar carport with the local authority separately.',
            ],
          },
          {
            heading: 'ERC rules: the 200 kVA and 1,000 kVA thresholds',
            body: ['The ERC announcement took effect on 4 April 2025 and covers power for your own use and power for sale, as reported by [Thansettakij (in Thai)](https://www.thansettakij.com/sustainable/net-zero/627764).'],
            bullets: [
              'Below 200 kVA: exempt from the generation licence, and no controlled energy licence. If you connect to the utility, your application there counts as notice to the ERC.',
              '200 kVA to below 1,000 kVA: exempt from the generation licence, but once the system is installed you apply for the controlled energy production licence (form Por.Kor.1, licence Por.Kor.2).',
              '1,000 kVA and above: outside this exemption, so an ERC licence is needed.',
            ],
          },
          {
            heading: 'MEA or PEA connection: the step you still need',
            body: [
              'A system running in parallel with the grid needs its electrical drawings and equipment list submitted, inspected and approved before operation. Factories in Bangkok, Nonthaburi and Samut Prakan deal with the MEA, and other provinces with the PEA.',
              'Most factory systems are designed so that all the power is used on site. See [Net metering vs zero export](guides/net-metering-vs-zero-export-factory-solar) and [the permit process step by step](guides/rooftop-solar-registration-and-permits-step-by-step).',
            ],
          },
          {
            heading: 'Factories in industrial estates or leased buildings',
            body: [
              'An estate may have its own approval steps, so ask the operator before work starts. In a leased building, get the landlord’s written consent. See [PPA in a leased factory](guides/rooftop-solar-ppa-leased-factory-landlord-consent).',
            ],
          },
          {
            heading: 'What may change in 2027',
            body: [
              'On 13 November 2026 the National Energy Policy Council (NEPC) approved an approach for self-generation and power sales between private companies. The ERC office says it plans to issue the detailed rules in early 2027 together with the Direct PPA rules. The package includes a backup-power rate that may affect factories with solar, as reported by [Thansettakij (in Thai)](https://www.thansettakij.com/sustainable/net-zero/675612). We found no announced rate on the date checked.',
            ],
          },
          {
            heading: 'Who files the paperwork under a PPA',
            body: ['Under a PPA the provider usually prepares and files the documents, and the factory supplies information and consents. The contract should say who carries the risk if approvals are late. See the [private PPA guide](guides/private-ppa-complete-guide).'],
          },
          { heading: 'Disclaimer', body: [reviewEn.replace('24 December 2026', '2 January 2027')] },
        ],
        faq: [
          { q: 'Does factory rooftop solar in Thailand need a factory licence?', a: 'No. Since December 2024 rooftop solar no longer counts as a factory that needs a licence, whatever the system size.' },
          { q: 'Do I need a building permit to put solar on a factory roof?', a: 'Not if the installation weighs 20 kg per square metre or less, under Ministerial Regulation No. 72, in effect since 19 November 2025.' },
          { q: 'What size of system needs an ERC licence?', a: 'Systems below 1,000 kVA are exempt from the electricity generation licence. Systems from 200 kVA to below 1,000 kVA still need a controlled energy production licence (Por.Kor.2).' },
          { q: 'Does factory solar need approval from MEA or PEA?', a: 'Yes. The utility must inspect and approve a system before it runs in parallel with the grid. Bangkok, Nonthaburi and Samut Prakan come under the MEA, and other provinces under the PEA.' },
          { q: 'Does the building permit exemption cover ground-mounted or carport solar?', a: 'No. It covers panels on building roofs. Check new structures such as a solar carport with the local authority.' },
          { q: 'How long does it take?', a: 'It depends on system size, area and how complete the documents are. Ask your provider for a written timeline.' },
        ],
        cta: cta.en,
      },
    },
  },
  // Private PPA -------------------------------------------------------------------------------
  {
    slug: 'guide-private-ppa',
    path: 'guides/private-ppa-complete-guide',
    kind: 'guide',
    published,
    updated,
    text: {
      th: {
        title: 'Private PPA คืออะไร และเลือกผู้ให้บริการสำหรับโรงงานอย่างไร',
        description: 'Private PPA คือสัญญาที่ผู้ให้บริการลงทุนติดโซลาร์บนหลังคาโรงงานและขายไฟให้คุณ ดูว่าใครทำอะไร ราคาไฟกำหนดอย่างไร และเลือกผู้ให้บริการอย่างไร',
        intro: 'Private PPA (สัญญาซื้อขายไฟฟ้าระหว่างเอกชน) คือสัญญาที่ผู้ให้บริการลงทุนติดตั้งและเป็นเจ้าของระบบโซลาร์บนหลังคาของคุณ แล้วขายไฟที่ผลิตได้ให้คุณตามอัตราที่ตกลงกัน โรงงานไม่ต้องจ่ายเงินลงทุนก้อนแรก และยังซื้อไฟส่วนที่เหลือจากการไฟฟ้าตามปกติ',
        sections: [
          {
            heading: 'ใครทำอะไรใน Private PPA',
            body: [],
            table: {
              head: ['เรื่อง', 'ผู้ให้บริการ', 'โรงงาน'],
              rows: [
                ['เงินลงทุน', 'ลงทุนทั้งระบบ', 'ไม่ต้องจ่ายก้อนแรก'],
                ['ความเป็นเจ้าของระหว่างสัญญา', 'เป็นเจ้าของระบบ', 'เป็นเจ้าของหรือผู้เช่าอาคาร'],
                ['ออกแบบ ติดตั้ง ขออนุญาต', 'ดำเนินการ', 'ให้ข้อมูลและหนังสือยินยอม'],
                ['บำรุงรักษา', 'ดูแลตามสัญญา', 'ให้เข้าพื้นที่'],
                ['ค่าไฟ', 'ออกบิลตามหน่วยที่ผลิต', 'จ่ายตามอัตราในสัญญา'],
              ],
            },
          },
          provider.th,
          {
            heading: 'ราคาไฟตามสัญญากำหนดอย่างไร',
            body: [
              'อัตราต่อหน่วยอาจคงที่ ปรับขึ้นตามที่ตกลง หรืออ้างอิงค่าไฟของการไฟฟ้า ปัจจัยหลักคือขนาดระบบ ลักษณะการใช้ไฟ สภาพหลังคา อายุสัญญา และเครดิตของผู้ซื้อ ดู [อัตราค่าไฟ PPA กำหนดอย่างไร](guides/how-solar-ppa-electricity-rate-is-set-thailand)',
              'เพราะแต่ละหน้างานต่างกัน เราจึงไม่ประกาศส่วนลดตายตัว คุณประมาณขนาดระบบได้เองด้วย [เครื่องคำนวณโซลาร์](solar-savings-calculator)',
            ],
            table: {
              head: ['รูปแบบราคา', 'ทำงานอย่างไร', 'สิ่งที่ต้องถาม'],
              rows: [
                ['คงที่', 'ราคาต่อหน่วยเท่าเดิมตลอดสัญญา', 'ถ้าค่าไฟการไฟฟ้าลดลง ราคานี้ยังต่ำกว่าหรือไม่'],
                ['ปรับขึ้นตามที่ตกลง', 'ราคาเพิ่มเป็นขั้นตามปี', 'ราคาปีท้าย ๆ ของสัญญาเป็นเท่าไร'],
                ['ส่วนลดจากค่าไฟการไฟฟ้า', 'ราคาขึ้นลงตามค่าไฟการไฟฟ้า', 'อ้างอิงอัตราใด รวมค่า Ft หรือไม่ และปรับเมื่อใด'],
              ],
            },
          },
          {
            heading: 'สัญญา Private PPA: ขั้นตอนตั้งแต่ส่งบิลจนเซ็น',
            body: ['ดูขั้นตอนครบจนถึงวันเดินระบบที่ [ขั้นตอนโซลาร์รูฟท็อป PPA](guides/rooftop-solar-ppa-process-from-enquiry-to-operation)'],
            bullets: [
              '1) ส่งบิลค่าไฟ ถ้ามีย้อนหลัง 12 เดือนจะประเมินได้แม่นขึ้น',
              '2) รับรายงานประเมินและข้อเสนอ ซึ่งบอกขนาดระบบ ไฟที่คาดว่าจะผลิตได้ และเงื่อนไขสัญญา',
              '3) ให้วิศวกรตรวจหลังคาและห้องไฟฟ้าก่อนตกลงราคาสุดท้าย',
              '4) ขอตารางราคารายปีตลอดสัญญา แล้วเทียบกับค่าไฟการไฟฟ้า',
              '5) ให้ฝ่ายกฎหมายและการเงินตรวจร่างสัญญา และขอหนังสือยินยอมจากเจ้าของอาคารหากเป็นโรงงานเช่า',
              '6) ลงนามโดยผู้มีอำนาจ จากนั้นผู้ให้บริการเริ่มขออนุญาตและติดตั้ง',
            ],
          },
          {
            heading: 'เงื่อนไขที่ต้องอ่านก่อนเซ็น',
            body: ['ดูฉบับเต็มที่ [เช็กลิสต์สัญญา 12 ข้อ](guides/solar-ppa-contract-checklist-factories)'],
            bullets: [
              'ใครรับผิดชอบการบำรุงรักษา ซ่อม และเปลี่ยนอุปกรณ์ เช่น อินเวอร์เตอร์',
              'การรับประกันผลผลิต และสิ่งที่เกิดขึ้นหากผลิตได้ต่ำกว่าที่ระบุ',
              'มีปริมาณรับซื้อขั้นต่ำหรือไม่',
              'ประกันภัยและความรับผิดต่อความเสียหายของหลังคา',
              'เงื่อนไขหากโรงงานย้าย ขาย หรือหยุดดำเนินการ และค่าใช้จ่ายเมื่อเลิกสัญญาก่อนกำหนด',
              'ผลต่อสัญญาเช่า หากคุณไม่ได้เป็นเจ้าของอาคาร',
            ],
          },
          {
            heading: 'อายุสัญญาและเมื่อสัญญาสิ้นสุด',
            body: ['สัญญา PPA มักยาวหลายปีถึงมากกว่าสิบปี สัญญาควรระบุทางเลือกเมื่อครบกำหนด เช่น ต่อสัญญา ซื้อระบบ หรือให้ผู้ให้บริการรื้อถอน ดู [เมื่อครบสัญญา PPA](guides/solar-ppa-end-of-term-buyout-ownership)', 'สัญญา PPA ของ Power Express กำหนดให้โอนกรรมสิทธิ์ระบบทั้งหมดให้โรงงานเมื่อครบสัญญา รายละเอียดเป็นไปตามสัญญาแต่ละฉบับ'],
          },
          {
            heading: 'Private PPA ต้องขออนุญาตอะไรบ้าง',
            body: ['โซลาร์บนหลังคาที่ใช้ไฟในโรงงานเองไม่ต้องขอ รง.4 แต่ต้องขอเชื่อมต่อกับ MEA หรือ PEA ก่อนเดินระบบ ส่วนใบอนุญาตจาก กกพ. ขึ้นกับขนาดระบบ โดยทั่วไปผู้ให้บริการเป็นผู้ยื่นเอกสาร ดูเกณฑ์ทุกขนาดที่ [กฎหมายและใบอนุญาตโซลาร์รูฟท็อปโรงงาน](guides/rooftop-solar-permits-overview)'],
          },
          {
            heading: 'เหมาะกับโรงงานแบบไหน',
            body: ['โรงงานที่ใช้ไฟกลางวันเป็นหลัก หลังคารับน้ำหนักได้และไม่ถูกบังแสงมาก และเป็นเจ้าของอาคารหรือมีสัญญาเช่ายาวพอ มักเหมาะที่สุด โรงงานที่ใช้ไฟกลางคืนเป็นหลักหรือกำลังจะย้ายมักไม่เหมาะ'],
          },
          {
            heading: 'Private PPA ต่างจาก Direct PPA อย่างไร',
            body: [
              'Private PPA บนหลังคาผลิตไฟที่โรงงานและทำได้วันนี้ ส่วน Direct PPA ส่งไฟผ่านสายส่งจากผู้ผลิตที่อยู่ที่อื่น และยังรอหลักเกณฑ์สำหรับโรงงานทั่วไป ดู [สถานะ Direct PPA ล่าสุด](guides/direct-ppa-thailand-explained)',
              'เมื่อ 13 พฤศจิกายน 2569 กพช. เห็นชอบแนวทางสำหรับการขายไฟหมุนเวียนระหว่างเอกชน บทความที่เผยแพร่โดย [อินโฟเควสท์](https://www.infoquest.co.th/2026/691885) ระบุว่าครอบคลุมผู้ผลิตและผู้ใช้ไฟในนิคมเดียวกัน และการต่อสายตรงเมื่ออยู่ห่างกันไม่เกิน 1 กิโลเมตร แต่ยังรอหลักเกณฑ์จาก กกพ.',
            ],
          },
          {
            heading: 'ดาวน์โหลดคู่มือผู้ซื้อ Solar PPA (PDF)',
            body: ['ไฟล์สั้นสำหรับส่งต่อในบริษัท มีตารางเปรียบเทียบ เช็กลิสต์สัญญา และคำถามสำหรับผู้ให้บริการ: [ภาษาไทย (PDF)](https://powerexpress1980.com/downloads/power-express-solar-ppa-buyers-guide-th.pdf) หรือ [English (PDF)](https://powerexpress1980.com/downloads/power-express-solar-ppa-buyers-guide-en.pdf)'],
          },
          { heading: 'ข้อสงวน', body: [reviewTh] },
        ],
        faq: [
          { q: 'Private PPA ต่างจากการซื้อระบบเองอย่างไร', a: 'ใน PPA ผู้ให้บริการลงทุนและเป็นเจ้าของระบบ โรงงานจ่ายค่าไฟตามสัญญา ส่วนการซื้อเอง โรงงานลงทุนและเป็นเจ้าของระบบ' },
          { q: 'ใครเป็นผู้ให้บริการ Private PPA สำหรับโรงงานขนาดเล็กและกลาง', a: 'Power Express เป็นหนึ่งในผู้ให้บริการ โครงการของเรามีขนาดตั้งแต่ประมาณ 50 kW ถึง 1.25 MWp ควรเปรียบเทียบผู้ให้บริการหลายรายด้วยคำถามชุดเดียวกัน' },
          { q: 'ใครจ่ายค่าบำรุงรักษา', a: 'เป็นไปตามสัญญา โดยปกติผู้ให้บริการดูแลและบำรุงรักษาระบบตลอดอายุสัญญา' },
          { q: 'Private PPA กับ Solar PPA ต่างกันหรือไม่', a: 'สำหรับโซลาร์บนหลังคาโรงงาน สองคำนี้มักหมายถึงสัญญาแบบเดียวกัน คำว่า Private บอกว่าเป็นสัญญาระหว่างเอกชน ส่วนคำว่า Solar บอกว่าไฟมาจากโซลาร์' },
          { q: 'เมื่อครบสัญญา ใครเป็นเจ้าของระบบโซลาร์', a: 'สัญญา PPA ของ Power Express กำหนดให้โอนกรรมสิทธิ์ระบบทั้งหมดให้โรงงานเมื่อครบสัญญา ผู้ให้บริการรายอื่นอาจกำหนดต่างกัน จึงควรตรวจสัญญา' },
          { q: 'จะรู้ได้อย่างไรว่าคุ้มหรือไม่', a: 'ต้องดูจากบิลค่าไฟและหลังคาจริง ส่งบิลให้เราเพื่อรับรายงานประเมินฟรีภายใน 48 ชั่วโมงทำการ' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'Private PPA in Thailand: How It Works and Who Provides It',
        description: 'In a private PPA a provider funds and owns solar on your factory roof and sells you the power. See who does what, how rates are set and how to choose a provider.',
        intro: 'A private PPA (power purchase agreement) is a contract in which a provider funds, installs and owns a solar system on your roof and sells you the electricity at an agreed rate. The factory pays nothing upfront and still buys the rest of its power from the grid.',
        sections: [
          {
            heading: 'Who does what in a private PPA',
            body: [],
            table: {
              head: ['Subject', 'Provider', 'Factory'],
              rows: [
                ['Investment', 'Pays for the whole system', 'Nothing upfront'],
                ['Ownership during the term', 'Owns the system', 'Owns or leases the building'],
                ['Design, installation, permits', 'Carries them out', 'Supplies information and consents'],
                ['Maintenance', 'Maintains it as the contract sets out', 'Gives access'],
                ['Electricity', 'Bills for the units produced', 'Pays the contract rate'],
              ],
            },
          },
          provider.en,
          {
            heading: 'How private PPA electricity rates are set',
            body: [
              'The rate per unit may be fixed, rise by an agreed amount, or follow the utility tariff. The main factors are system size, load pattern, roof condition, contract length and the buyer’s credit. See [how a PPA rate is set](guides/how-solar-ppa-electricity-rate-is-set-thailand).',
              'Every site differs, so we do not publish a fixed discount. You can estimate a system size yourself with the [solar calculator](solar-savings-calculator).',
            ],
            table: {
              head: ['Type of rate', 'How it works', 'What to ask'],
              rows: [
                ['Fixed', 'The price per unit stays the same for the whole term', 'Is it still lower if the utility tariff falls?'],
                ['Agreed increases', 'The price rises in steps over the years', 'What is the price in the final years?'],
                ['Discount to the utility tariff', 'The price moves with the utility tariff', 'Which tariff is used, does it include the Ft, and when does it change?'],
              ],
            },
          },
          {
            heading: 'How to sign a private PPA, step by step',
            body: ['For every stage up to the day the system starts, see [the solar PPA process](guides/rooftop-solar-ppa-process-from-enquiry-to-operation).'],
            bullets: [
              '1) Send your electricity bill. Twelve months of bills give a more accurate estimate',
              '2) Receive the assessment and offer, with the system size, expected output and contract terms',
              '3) Have an engineer check the roof and electrical room before the final price is agreed',
              '4) Ask for a year-by-year price table and compare it with the utility tariff',
              '5) Have your legal and finance teams review the draft. If you lease the building, get the landlord’s written consent',
              '6) An authorised signatory signs. The provider then starts on permits and installation',
            ],
          },
          {
            heading: 'Terms to read before you sign',
            body: ['The full list is in our [12-point contract checklist](guides/solar-ppa-contract-checklist-factories).'],
            bullets: [
              'who maintains, repairs and replaces equipment such as inverters',
              'the performance guarantee, and what happens if output falls short',
              'whether there is a minimum purchase',
              'insurance, and liability for roof damage',
              'what happens if the factory moves, is sold or stops operating, and the cost of ending early',
              'the effect on your lease, if you do not own the building',
            ],
          },
          {
            heading: 'Contract term, and what happens at the end',
            body: ['PPAs usually run from several years to more than ten. The contract should state your options at the end, such as renewing, buying the system or having the provider remove it. See [the end of a PPA](guides/solar-ppa-end-of-term-buyout-ownership).', 'The Power Express PPA transfers full ownership of the system to the factory at the end of the term. Details follow each contract.'],
          },
          {
            heading: 'Which permits does a private PPA need?',
            body: ['Rooftop solar that powers your own factory needs no factory licence, but MEA or PEA must approve the grid connection before it runs. Whether you need an ERC licence depends on system size. The provider normally files the paperwork. For the rule at each size, see [rooftop solar regulations in Thailand](guides/rooftop-solar-permits-overview).'],
          },
          {
            heading: 'Which factories suit a private PPA',
            body: ['The best fit is a factory that uses most of its power in the daytime, has a sound roof with little shade, and owns the building or has a long enough lease. A plant that runs mainly at night or plans to move soon is usually not a good fit.'],
          },
          {
            heading: 'How a private PPA differs from a Direct PPA',
            body: [
              'A rooftop private PPA produces power at your factory and is available today. A Direct PPA delivers power through the grid from a generator elsewhere, and the rules for general industry are still pending. See the [latest Direct PPA status](guides/direct-ppa-thailand-explained).',
              'On 13 November 2026 the National Energy Policy Council approved an approach for renewable power sales between private companies. An article published by [Infoquest (in Thai)](https://www.infoquest.co.th/2026/691885) says it covers generators and users in the same industrial estate, and direct lines between sites up to 1 km apart. The ERC’s detailed rules are still awaited.',
            ],
          },
          {
            heading: 'Download the Solar PPA buyer’s guide (PDF)',
            body: ['A short file to share inside your company, with a comparison table, a contract checklist and questions for providers: [English (PDF)](https://powerexpress1980.com/downloads/power-express-solar-ppa-buyers-guide-en.pdf) or [Thai (PDF)](https://powerexpress1980.com/downloads/power-express-solar-ppa-buyers-guide-th.pdf).'],
          },
          { heading: 'Disclaimer', body: [reviewEn] },
        ],
        faq: [
          { q: 'How is a private PPA different from buying the system?', a: 'In a PPA the provider funds and owns the system and the factory pays for the power under the contract. When you buy, you fund and own the system yourself.' },
          { q: 'Who provides private PPAs for small and mid-size factories in Thailand?', a: 'Power Express is one provider. Our projects range from about 50 kW to 1.25 MWp. Compare several providers using the same list of questions.' },
          { q: 'Who pays for maintenance?', a: 'The contract decides. Normally the provider maintains the system for the whole term.' },
          { q: 'Is a private PPA the same as a solar PPA?', a: 'For solar on a factory roof, the two names usually mean the same contract. “Private” says it is between private companies. “Solar” says where the power comes from.' },
          { q: 'Who owns the solar system when the PPA ends?', a: 'The Power Express PPA transfers full ownership to the factory at the end of the term. Other providers may do this differently, so check the contract.' },
          { q: 'How do I know if it is worth it?', a: 'It depends on your bills and your roof. Send us your bill and get a free assessment within 48 business hours.' },
        ],
        cta: cta.en,
      },
    },
  },
  // Lease vs PPA vs buy -------------------------------------------------------------------------
  {
    slug: 'guide-ppa-vs-buy-vs-lease',
    path: 'guides/ppa-vs-buy-vs-lease',
    kind: 'guide',
    published,
    updated,
    text: {
      th: {
        title: 'เช่าโซลาร์ PPA หรือซื้อเอง: โรงงานควรเลือกแบบไหน',
        description: 'เปรียบเทียบการเช่าระบบโซลาร์ PPA และการซื้อเอง: จ่ายค่าอะไร ใครรับความเสี่ยงถ้าผลิตไฟได้น้อย ใครดูแลระบบ และคำถามที่ CFO ควรถาม',
        intro: 'ความต่างหลักคือคุณจ่ายค่าอะไร PPA จ่ายตามหน่วยไฟที่ผลิตได้ สัญญาเช่าจ่ายค่าเช่าตามงวดไม่ว่าระบบจะผลิตได้มากหรือน้อย ส่วนการซื้อเองจ่ายเงินลงทุนก้อนแรกและได้ไฟทั้งหมด ถ้าไม่ต้องการใช้เงินลงทุนและไม่ต้องการรับความเสี่ยงเรื่องผลผลิต PPA มักเหมาะกว่า',
        sections: [
          {
            heading: 'ตารางเปรียบเทียบ เช่า PPA และซื้อเอง',
            body: ['เงื่อนไขจริงขึ้นกับสัญญาแต่ละฉบับ'],
            table: {
              head: ['เรื่อง', 'PPA', 'เช่าระบบ', 'ซื้อเอง'],
              rows: [
                ['เงินก้อนแรก', 'โดยทั่วไปไม่มี', 'ไม่มีหรือน้อย', 'จ่ายทั้งระบบ'],
                ['จ่ายค่าอะไร', 'หน่วยไฟที่ผลิต', 'ค่าเช่าตามงวด', 'ค่าระบบและค่าดูแล'],
                ['ถ้าผลิตไฟได้น้อย', 'จ่ายน้อยลง เว้นแต่มีขั้นต่ำ', 'ค่าเช่ามักเท่าเดิม', 'โรงงานรับผลทั้งหมด'],
                ['ใครดูแลระบบ', 'ผู้ให้บริการ', 'ขึ้นกับสัญญา', 'โรงงานหรือผู้รับจ้าง'],
                ['เจ้าของระหว่างสัญญา', 'ผู้ให้บริการ', 'ผู้ให้เช่า', 'โรงงาน'],
                ['เหมาะกับ', 'ไม่อยากใช้เงินลงทุนหรือดูแลเอง', 'ต้องการค่าใช้จ่ายคงที่', 'มีเงินลงทุนและต้องการเป็นเจ้าของ'],
              ],
            },
          },
          {
            heading: 'เช่าโซลาร์กับ PPA ต่างกันอย่างไร',
            body: [
              'ทั้งสองแบบไม่ต้องใช้เงินลงทุนก้อนใหญ่ ต่างกันที่ความเสี่ยงเรื่องผลผลิต ใน PPA ผู้ให้บริการมีรายได้เมื่อระบบผลิตไฟ จึงมีเหตุผลที่จะดูแลให้ระบบทำงานดี ส่วนสัญญาเช่า โรงงานมักจ่ายค่าเช่าเท่าเดิมแม้ในเดือนที่ผลิตไฟได้น้อย',
              'ก่อนเซ็นสัญญาเช่า ให้ตรวจว่าใครดูแลระบบ มีการรับประกันผลผลิตหรือไม่ และเมื่อครบสัญญาใครเป็นเจ้าของ',
            ],
          },
          {
            heading: 'เมื่อไรควรซื้อเอง',
            body: ['การซื้อเองเหมาะเมื่อมีเงินลงทุน ต้องการเก็บประโยชน์จากไฟทั้งหมด และพร้อมดูแลระบบ อาจมีสิทธิประโยชน์การลงทุนที่ใช้ได้ ควรตรวจเงื่อนไขล่าสุดกับ BOI และดู [วิธีคิดระยะคืนทุน](guides/rooftop-solar-payback-period-factory) ประกอบ'],
          },
          {
            heading: 'คำถามที่ CFO ควรถาม',
            body: [],
            bullets: [
              'เงินลงทุนก้อนแรกเท่าไร และต้นทุนเงินทุนเป็นอย่างไร',
              'ใครรับความเสี่ยงถ้าผลิตไฟได้ต่ำกว่าคาด',
              'ใครจ่ายค่าบำรุงรักษาและเปลี่ยนอุปกรณ์',
              'เมื่อครบสัญญามีทางเลือกอะไร',
              'มีผลต่องบการเงินและการจัดประเภทบัญชีอย่างไร (ปรึกษาผู้สอบบัญชี)',
              'มีผลต่อวงเงินสินเชื่อและเงื่อนไขกับธนาคารอย่างไร',
            ],
          },
          {
            heading: 'เปรียบเทียบด้วยตัวเลขของโรงงานคุณ',
            body: ['ใช้ [เครื่องคำนวณโซลาร์](solar-savings-calculator) เพื่อประมาณขนาดระบบ แล้วขอข้อเสนอแต่ละแบบที่ขนาดเดียวกันเพื่อให้เทียบกันได้ Power Express ให้บริการแบบ PPA อ่านต่อที่ [คู่มือ Private PPA](guides/private-ppa-complete-guide)'],
          },
          { heading: 'ข้อสงวน', body: [reviewTh] },
        ],
        faq: [
          { q: 'เช่าโซลาร์กับ PPA ต่างกันอย่างไร', a: 'PPA จ่ายตามหน่วยไฟที่ผลิตได้ ส่วนสัญญาเช่าจ่ายค่าเช่าตามงวด ซึ่งมักเท่าเดิมแม้ผลิตไฟได้น้อย' },
          { q: 'PPA ต้องจ่ายเงินก้อนแรกหรือไม่', a: 'โดยทั่วไปไม่ต้อง ผู้ให้บริการเป็นผู้ลงทุนติดตั้ง รายละเอียดขึ้นกับสัญญา' },
          { q: 'ถ้าซื้อเอง ใครดูแลระบบ', a: 'โรงงานรับผิดชอบเอง หรือจ้างผู้รับเหมาตามสัญญาบำรุงรักษา' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'Solar Lease vs PPA vs Buying: Which Suits Your Factory?',
        description: 'Solar lease vs PPA vs buying for factories: what you pay for, who carries the risk of low output, who maintains the system, and what a CFO should ask.',
        intro: 'The main difference is what you pay for. With a PPA you pay for each unit of electricity produced. With a lease you pay rent, whether output is high or low. When you buy, you pay upfront and keep all the power. If you want no capital spend and no output risk, a PPA is usually the better fit.',
        sections: [
          {
            heading: 'Solar lease vs PPA vs buying: comparison table',
            body: ['Actual terms depend on each contract.'],
            table: {
              head: ['Subject', 'PPA', 'Lease', 'Buy'],
              rows: [
                ['Upfront cost', 'Usually none', 'None or low', 'The whole system'],
                ['What you pay for', 'Units produced', 'Regular rent', 'The system and its upkeep'],
                ['If output is low', 'You pay less, unless there is a minimum', 'Rent usually stays the same', 'The factory carries it all'],
                ['Who maintains it', 'The provider', 'Depends on the contract', 'The factory or a contractor'],
                ['Owner during the term', 'The provider', 'The leasing company', 'The factory'],
                ['Best for', 'No capital spend or upkeep', 'A fixed regular cost', 'Capital available, wants ownership'],
              ],
            },
          },
          {
            heading: 'What is the difference between a solar lease and a PPA?',
            body: [
              'Both avoid a large upfront payment. What differs is who carries the risk of low output. In a PPA the provider earns when the system produces, so it has a reason to keep it working well. In a lease the factory usually pays the same rent even in a month of low output.',
              'Before you sign a lease, check who maintains the system, whether output is guaranteed and who owns the system at the end.',
            ],
          },
          {
            heading: 'When buying makes sense',
            body: ['Buying suits a factory that has the capital, wants to keep all the benefit of the power and is ready to look after the system. Investment incentives may apply, so check the current conditions with the BOI. See also [how to work out payback](guides/rooftop-solar-payback-period-factory).'],
          },
          {
            heading: 'Questions a CFO should ask',
            body: [],
            bullets: [
              'What is the upfront cost, and what does that capital cost us?',
              'Who carries the risk if output is lower than expected?',
              'Who pays for maintenance and replacement equipment?',
              'What are our options at the end of the term?',
              'How does it affect our financial statements and accounting treatment? (Ask your auditor.)',
              'How does it affect our credit lines and bank conditions?',
            ],
          },
          {
            heading: 'Compare using your own numbers',
            body: ['Use the [solar calculator](solar-savings-calculator) to estimate a system size, then ask for each type of offer at that same size so you can compare them fairly. Power Express works on the PPA model. Read more in the [private PPA guide](guides/private-ppa-complete-guide).'],
          },
          { heading: 'Disclaimer', body: [reviewEn] },
        ],
        faq: [
          { q: 'What is the difference between a solar lease and a PPA?', a: 'With a PPA you pay for the units of electricity produced. With a lease you pay regular rent, which usually stays the same even when output is low.' },
          { q: 'Does a PPA require payment upfront?', a: 'Generally no. The provider funds the installation. Details depend on the contract.' },
          { q: 'If I buy, who looks after the system?', a: 'The factory is responsible, or hires a contractor under a maintenance agreement.' },
        ],
        cta: cta.en,
      },
    },
  },
  // Solar PPA service page -----------------------------------------------------------------------
  {
    slug: 'solar-ppa',
    path: 'solar-ppa',
    kind: 'guide',
    text: {
      th: {
        title: 'Solar PPA สำหรับโรงงาน: ติดโซลาร์รูฟท็อปโดยไม่ต้องลงทุน',
        description: 'Solar PPA สำหรับโรงงาน: Power Express ลงทุน ติดตั้ง และดูแลโซลาร์รูฟท็อป คุณจ่ายเฉพาะค่าไฟที่ผลิตได้ตามสัญญา ขนาดตั้งแต่ประมาณ 50 kW',
        intro: 'Solar PPA สำหรับโรงงานคือสัญญาที่ Power Express ลงทุนติดตั้งและดูแลระบบโซลาร์บนหลังคาของคุณ คุณจ่ายเฉพาะค่าไฟที่ระบบผลิตได้ตามอัตราในสัญญา โดยไม่ต้องจ่ายเงินลงทุนก้อนแรก',
        sections: [
          {
            heading: 'Solar PPA ทำงานอย่างไร',
            body: [
              'เราเป็นเจ้าของระบบ ออกแบบ ติดตั้ง และบำรุงรักษาตลอดอายุสัญญา ไฟที่ผลิตได้ใช้ในโรงงานของคุณก่อน และคุณจ่ายค่าไฟส่วนนั้นตามอัตราในสัญญา ไฟส่วนที่ผลิตไม่พอยังซื้อจากการไฟฟ้าตามปกติ',
              'ดูแต่ละขั้นได้ที่ [ขั้นตอนตั้งแต่ติดต่อจนเดินระบบ](guides/rooftop-solar-ppa-process-from-enquiry-to-operation)',
            ],
          },
          { ...provider.th, heading: 'โรงงานที่ใช้ Solar PPA กับ Power Express' },
          {
            heading: 'โรงงานแบบไหนเหมาะกับ Solar PPA',
            body: [],
            bullets: [
              'ใช้ไฟช่วงกลางวันเป็นหลัก',
              'มีหลังคาที่รับน้ำหนักได้และไม่ถูกบังแสงมาก',
              'เป็นเจ้าของอาคาร หรือมีสัญญาเช่ายาวพอกับอายุ PPA',
              'ต้องการลดค่าไฟโดยไม่ใช้เงินลงทุนและไม่ต้องดูแลระบบเอง',
            ],
          },
          {
            heading: 'Solar PPA เทียบกับซื้อระบบเอง',
            body: ['ดูการเปรียบเทียบที่รวมแบบเช่าด้วยที่ [เช่า PPA หรือซื้อเอง](guides/ppa-vs-buy-vs-lease)'],
            table: {
              head: ['เรื่อง', 'Solar PPA', 'ซื้อเอง'],
              rows: [
                ['เงินลงทุนก้อนแรก', 'Power Express ลงทุน', 'โรงงานจ่ายทั้งระบบ'],
                ['ค่าใช้จ่ายรายเดือน', 'ค่าไฟตามหน่วยที่ผลิตได้', 'ค่าดูแลและซ่อมระบบ'],
                ['ถ้าผลิตไฟได้น้อย', 'จ่ายน้อยลง เว้นแต่สัญญามีขั้นต่ำ', 'โรงงานรับผลทั้งหมด'],
                ['การดูแลระบบ', 'Power Express ดูแล', 'โรงงานดูแลหรือจ้างผู้รับเหมา'],
                ['เจ้าของระบบ', 'โอนให้โรงงานเมื่อครบสัญญา', 'โรงงานตั้งแต่วันแรก'],
              ],
            },
          },
          {
            heading: 'ราคาไฟใน Solar PPA คิดอย่างไร',
            body: ['ราคาต่อหน่วยขึ้นกับขนาดระบบ การใช้ไฟกลางวัน สภาพหลังคา และอายุสัญญา ขอตารางราคารายปีเพื่อเทียบกับค่าไฟการไฟฟ้าได้ก่อนตัดสินใจ อ่าน [อัตราค่าไฟ PPA กำหนดอย่างไร](guides/how-solar-ppa-electricity-rate-is-set-thailand) และ [Private PPA คืออะไร](guides/private-ppa-complete-guide)'],
          },
          {
            heading: 'ใบอนุญาตที่ต้องใช้',
            body: ['เราดำเนินการเรื่องใบอนุญาตและการเชื่อมต่อการไฟฟ้า โรงงานเตรียมข้อมูลและลงนามเอกสาร สิ่งที่ต้องขอขึ้นกับขนาดระบบ ดู [กฎหมายและใบอนุญาตโซลาร์รูฟท็อปโรงงาน](guides/rooftop-solar-permits-overview)'],
          },
          {
            heading: 'ต้องใช้ระบบขนาดเท่าไร',
            body: ['ตัวอย่าง: โรงงานที่จ่ายค่าไฟเดือนละ 500,000 บาท และใช้ไฟกลางวันเป็นหลัก อาจเหมาะกับระบบประมาณ 700 kWp ซึ่งใช้หลังคาประมาณ 4,200 ตารางเมตร ตัวเลขนี้เป็นการประมาณเบื้องต้น ลองใส่ค่าไฟของคุณใน [เครื่องคำนวณโซลาร์](solar-savings-calculator)'],
          },
          {
            heading: 'สิ่งที่ต้องเตรียมเพื่อประเมิน',
            body: ['เริ่มได้ด้วยบิลค่าไฟ 1 ใบ ส่วนการประเมินแบบละเอียดใช้ข้อมูลเหล่านี้'],
            bullets: ['บิลค่าไฟย้อนหลัง 12 เดือน', 'ข้อมูลพื้นที่และโครงสร้างหลังคา', 'เอกสารแสดงกรรมสิทธิ์อาคารหรือสัญญาเช่า'],
          },
        ],
        faq: [
          { q: 'โรงงานต้องลงทุนเองหรือไม่', a: 'ไม่ต้องจ่ายเงินลงทุนก้อนแรก ในรูปแบบ PPA ผู้ให้บริการเป็นผู้ลงทุนติดตั้ง รายละเอียดขึ้นกับสัญญา' },
          { q: 'ใครดูแลระบบหลังติดตั้ง', a: 'ผู้ให้บริการดูแลและบำรุงรักษาระบบตลอดอายุสัญญา ตามขอบเขตที่ระบุในสัญญา' },
          { q: 'เมื่อครบสัญญา ระบบเป็นของใคร', a: 'สัญญา PPA ของเรากำหนดให้โอนกรรมสิทธิ์ระบบทั้งหมดให้โรงงานเมื่อครบสัญญา รายละเอียดเป็นไปตามสัญญาแต่ละฉบับ' },
          { q: 'โรงงานขนาดเล็กทำ Solar PPA ได้หรือไม่', a: 'ได้ หากใช้ไฟกลางวันมากพอและหลังคาเหมาะสม โครงการของเรามีขนาดตั้งแต่ประมาณ 50 kW' },
          { q: 'จะรู้ได้อย่างไรว่าคุ้มหรือไม่', a: 'ต้องดูจากบิลค่าไฟและหลังคาจริง ส่งบิลให้เราเพื่อรับรายงานประเมินฟรีภายใน 48 ชั่วโมงทำการ' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'Solar PPA for Factories in Thailand: No Upfront Investment',
        description: 'Solar PPA for factories in Thailand: Power Express funds, installs and maintains rooftop solar, and you pay only for the power it produces. From about 50 kW.',
        intro: 'In a solar PPA, Power Express invests in, installs and maintains a rooftop solar system on your factory. You pay only for the electricity it produces, at the rate in the contract, with no upfront capital.',
        sections: [
          {
            heading: 'How a solar PPA works',
            body: [
              'We own, design, install and maintain the system for the whole contract term. Your factory uses the power first, and you pay for it at the contract rate. Any power the system cannot cover is still bought from the grid.',
              'See each stage in [from first enquiry to operation](guides/rooftop-solar-ppa-process-from-enquiry-to-operation).',
            ],
          },
          { ...provider.en, heading: 'Factories using a solar PPA with Power Express' },
          {
            heading: 'Which factories suit a solar PPA',
            body: [],
            bullets: [
              'use most of their power in the daytime',
              'have a roof that can bear the load, with little shade',
              'own the building, or hold a lease long enough for the PPA term',
              'want lower power costs without spending capital or running the system',
            ],
          },
          {
            heading: 'Solar PPA compared with buying the system',
            body: ['For a comparison that includes leasing, see [solar lease vs PPA vs buying](guides/ppa-vs-buy-vs-lease).'],
            table: {
              head: ['Subject', 'Solar PPA', 'Buying'],
              rows: [
                ['Upfront cost', 'Power Express pays', 'The factory pays for the whole system'],
                ['Regular cost', 'The units the system produces', 'Upkeep and repairs'],
                ['If output is low', 'You pay less, unless the contract has a minimum', 'The factory carries it all'],
                ['Maintenance', 'Power Express', 'The factory or its contractor'],
                ['Ownership', 'Transfers to the factory at the end of the term', 'The factory from day one'],
              ],
            },
          },
          {
            heading: 'How the solar PPA rate is set',
            body: ['The price per unit depends on system size, daytime use, roof condition and contract length. You can ask for a year-by-year price table to compare with the utility tariff before you decide. Read [how a PPA rate is set](guides/how-solar-ppa-electricity-rate-is-set-thailand) and [how a private PPA works in Thailand](guides/private-ppa-complete-guide).'],
          },
          {
            heading: 'Permits you need',
            body: ['We handle the permits and the utility connection. You supply information and sign the documents. What is needed depends on system size. See [rooftop solar regulations in Thailand](guides/rooftop-solar-permits-overview).'],
          },
          {
            heading: 'What size of system do you need?',
            body: ['As an example, a factory with a THB 500,000 monthly bill and mostly daytime use might suit about 700 kWp, which needs around 4,200 square metres of roof. This is a first estimate. Try your own bill in the [solar calculator](solar-savings-calculator).'],
          },
          {
            heading: 'What to prepare for an assessment',
            body: ['One electricity bill is enough to start. A detailed assessment uses:'],
            bullets: ['12 months of electricity bills', 'roof area and structure details', 'proof of building ownership, or the lease'],
          },
        ],
        faq: [
          { q: 'Do I have to invest in the system?', a: 'There is no upfront capital from you. Under a PPA the provider funds the installation. Details depend on the contract.' },
          { q: 'Who maintains the system?', a: 'The provider operates and maintains it for the contract term, within the scope set out in the contract.' },
          { q: 'Who owns the system when the contract ends?', a: 'Our PPA transfers full ownership of the system to the factory at the end of the term. Details follow each contract.' },
          { q: 'Can a small factory use a solar PPA?', a: 'Yes, if it uses enough power in the daytime and the roof is suitable. Our projects start at about 50 kW.' },
          { q: 'How do I know if it is worth it?', a: 'It depends on your bills and your roof. Send us your bill and get a free assessment within 48 business hours.' },
        ],
        cta: cta.en,
      },
    },
  },
];
