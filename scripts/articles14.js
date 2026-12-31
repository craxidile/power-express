// Three guides written for the people who sign off a factory solar PPA besides the owner: the CFO,
// the safety officer and the plant manager. Written 2026-12-31.
// Checked 2026-12-31:
// - IFRS 16 (2026 text on ifrs.org): para 9, B9, B21 (output is an economic benefit), B24-B29 (who directs use),
//   27-28 and 38(b) (payments that vary with output are outside the lease liability). TFRS 16 is the Thai version.
// - Ministerial Regulation on work at height B.E. 2564 (Royal Gazette vol. 138 part 15 A, 2 March 2021):
//   clauses 1, 2, 4, 9, 11, 15, 16, 17 read in full.
// - Rapid shutdown: KMUTT abstract only (80 V in 30 s, 200 kW and above, enforcement postponed to July 2026).
//   The EIT standard itself was not available, so the page tells readers to confirm the current status.
// No savings figures and nothing about our own contract terms.
const published = '2026-12-31';
const cta = { th: 'ส่งบิลค่าไฟ รับรายงานประเมินฟรี', en: 'Send your bill, get a free assessment' };
const reviewTh = 'เนื้อหานี้เป็นข้อมูลทั่วไป ไม่ใช่คำแนะนำทางกฎหมาย บัญชี หรือภาษี ตรวจสอบล่าสุดเมื่อ 31 ธันวาคม 2569';
const reviewEn = 'This is general information, not legal, accounting or tax advice. Last checked on 31 December 2026.';
const ph = (project, index, th, en) => ({ project, index, alt: { th, en } });
const IFRS16 = 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ifrs16.html';
const HEIGHT = 'https://www.shecu.chula.ac.th/data/boards/591/%E0%B8%81%E0%B8%8E%E0%B8%81%E0%B8%A3%E0%B8%B0%E0%B8%97%E0%B8%A3%E0%B8%A7%E0%B8%87%20%E0%B8%95%E0%B8%81%E0%B8%88%E0%B8%B2%E0%B8%81%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B8%AA%E0%B8%B9%E0%B8%87%202564.PDF';
const KMUTT = 'https://kirim.kmutt.ac.th/converis/portal/detail/Publication/1505021298?lang=en_GB';

module.exports = [
  {
    slug: 'guide-solar-ppa-cfo-accounting',
    path: 'guides/solar-ppa-accounting-tfrs-16-cfo-questions',
    kind: 'guide',
    published,
    hero: ph(16, 'banner', 'โซลาร์รูฟท็อปบนโรงงานผลิตภัณฑ์กระดาษแปรรูป กรุงเทพมหานคร', 'Rooftop solar on a processed-paper products plant in Bangkok'),
    text: {
      th: {
        title: 'Solar PPA ลงบัญชีอย่างไร: คำถามที่ CFO ควรถามก่อนเซ็น',
        description: 'Solar PPA เป็นหนี้สินในงบหรือไม่ TFRS 16 ดูที่อะไร ค่าไฟตามหน่วยกับยอดขั้นต่ำต่างกันอย่างไร พร้อมรายการเอกสารสำหรับผู้สอบบัญชีและคณะกรรมการ',
        intro: 'Solar PPA หลายสัญญาไม่เข้าข่ายสัญญาเช่า ถ้าผู้ให้บริการเป็นผู้ออกแบบ เดินระบบ และดูแลระบบเอง ส่วนโรงงานจ่ายเฉพาะค่าไฟตามหน่วยที่ใช้ แต่คำตอบขึ้นกับข้อความในสัญญา ไม่ใช่ชื่อสัญญา CFO จึงควรให้ผู้สอบบัญชีอ่านร่างสัญญาก่อนลงนาม หน้านี้สรุปว่าผู้สอบบัญชีจะดูอะไร และควรเตรียมอะไรให้คณะกรรมการ',
        sections: [
          {
            heading: 'คำถามแรก: สัญญานี้มีสัญญาเช่าอยู่ข้างในหรือไม่',
            body: [
              `มาตรฐาน TFRS 16 ของไทยอ้างอิงจาก [IFRS 16](${IFRS16}) ซึ่งถือว่าสัญญามีการเช่า เมื่อผู้ใช้มีสิทธิควบคุมสินทรัพย์ที่ระบุตัวได้ในช่วงเวลาหนึ่ง การควบคุมต้องมีครบสองข้อ คือได้ประโยชน์เกือบทั้งหมดจากสินทรัพย์ และมีสิทธิสั่งการว่าจะใช้สินทรัพย์นั้นอย่างไร (ย่อหน้า 9 และ B9)`,
              'โซลาร์บนหลังคาโรงงานมักผ่านข้อแรก เพราะโรงงานรับไฟเกือบทั้งหมดที่ระบบผลิตได้ ประเด็นจึงมักอยู่ที่ข้อที่สอง',
            ],
          },
          {
            heading: 'ใครเป็นผู้สั่งการใช้ระบบโซลาร์',
            body: ['แผงโซลาร์ผลิตไฟตามแดด การตัดสินใจส่วนใหญ่จึงถูกกำหนดไว้ตั้งแต่ตอนออกแบบ ในกรณีแบบนี้มาตรฐานให้ดูว่าใครเป็นผู้เดินระบบ และใครเป็นผู้ออกแบบ (ย่อหน้า B24 ถึง B29)'],
            table: {
              head: ['ลักษณะในสัญญา', 'แนวโน้มของผลการพิจารณา'],
              rows: [
                ['ผู้ให้บริการออกแบบ เดินระบบ และบำรุงรักษา โรงงานซื้อไฟอย่างเดียว', 'มักไม่เข้าข่ายสัญญาเช่า'],
                ['โรงงานเป็นผู้ออกแบบระบบ หรือกำหนดวิธีใช้ไว้ล่วงหน้าผ่านการออกแบบ', 'มีโอกาสเข้าข่ายสัญญาเช่ามากขึ้น'],
                ['โรงงานเป็นผู้เดินระบบเองตลอดสัญญา โดยผู้ให้บริการเปลี่ยนคำสั่งไม่ได้', 'มีโอกาสเข้าข่ายสัญญาเช่ามากขึ้น'],
              ],
            },
          },
          {
            heading: 'จ่ายตามหน่วยกับจ่ายขั้นต่ำ ให้ผลต่างกัน',
            body: [
              'ถึงสัญญาจะเข้าข่ายสัญญาเช่า ค่าไฟที่ขึ้นลงตามหน่วยที่ผลิตหรือใช้จริงล้วน ๆ จะไม่ถูกรวมในหนี้สินตามสัญญาเช่า เพราะไม่ได้ผันแปรตามดัชนีหรืออัตรา แต่รับรู้เป็นค่าใช้จ่ายเมื่อเกิดขึ้น (ย่อหน้า 27, 28 และ 38)',
              'แต่ถ้าสัญญามียอดรับซื้อขั้นต่ำ หรือค่าบริการคงที่ที่ต้องจ่ายไม่ว่าจะใช้ไฟหรือไม่ การพิจารณาจะเปลี่ยนไป ควรชี้ข้อนี้ให้ผู้สอบบัญชีเห็นตั้งแต่แรก',
            ],
          },
          {
            heading: 'ข้อสัญญาที่ควรทำเครื่องหมายไว้ให้ผู้สอบบัญชี',
            body: [],
            bullets: [
              'ยอดรับซื้อขั้นต่ำ ค่าบริการคงที่ หรือค่าปรับเมื่อใช้ไฟน้อยกว่าที่ตกลง',
              'วิธีปรับอัตราค่าไฟระหว่างสัญญา ดู [อัตราค่าไฟ PPA กำหนดอย่างไร](guides/how-solar-ppa-electricity-rate-is-set-thailand)',
              'สิทธิซื้อระบบก่อนกำหนดและการโอนกรรมสิทธิ์เมื่อครบสัญญา ดู [ครบสัญญา PPA](guides/solar-ppa-end-of-term-buyout-ownership)',
              'ค่าเลิกสัญญาก่อนกำหนด และภาระรื้อถอนหรือซ่อมหลังคา',
              'ใครเป็นเจ้าของคาร์บอนเครดิตหรือใบรับรองพลังงานหมุนเวียน (REC) ถ้ามี',
              'ข้อจำกัดในสัญญาเงินกู้ของโรงงาน เช่น การให้สิทธิใช้หลังคาหรือการจำนองอาคาร',
            ],
          },
          {
            heading: 'สิ่งที่ควรอยู่ในเอกสารเสนอคณะกรรมการ',
            photo: ph(16, 8, 'หลังคาโรงงานผลิตภัณฑ์กระดาษในกรุงเทพมหานครที่ติดโซลาร์', 'A Bangkok paper-products plant roof with solar'),
            body: ['เอกสารหนึ่งถึงสองหน้าที่ตอบคำถามเหล่านี้ ช่วยให้อนุมัติได้เร็วขึ้น'],
            bullets: [
              'เทียบสามทางเลือก: PPA ซื้อเอง และไม่ทำอะไร ดู [PPA เทียบกับซื้อเองและเช่า](guides/ppa-vs-buy-vs-lease)',
              'ค่าไฟที่คาดว่าจะลดได้ พร้อมสมมติฐานเรื่องค่า Ft และปริมาณไฟที่ใช้กลางวัน',
              'กรณีเลวร้าย: ค่าไฟการไฟฟ้าลดลง กำลังผลิตลดลง หรือย้ายโรงงาน',
              'ความเห็นเบื้องต้นของผู้สอบบัญชีเรื่องสัญญาเช่า',
              'ฐานะการเงินของผู้ให้บริการ เพราะสัญญายาวหลายปี ดู [10 คำถามก่อนเลือกผู้ให้บริการ](guides/how-to-choose-a-solar-ppa-provider-in-thailand)',
            ],
          },
          { heading: 'ข้อสงวน', body: [reviewTh, 'การบันทึกบัญชีขึ้นกับข้อความในสัญญาและมาตรฐานที่กิจการของคุณใช้ กิจการที่ใช้มาตรฐานสำหรับกิจการที่ไม่มีส่วนได้เสียสาธารณะ (NPAEs) ควรถามผู้สอบบัญชีว่าต้องพิจารณาอย่างไร'] },
        ],
        faq: [
          { q: 'Solar PPA เป็นหนี้สินในงบการเงินหรือไม่', a: 'หลายสัญญาไม่เป็น ถ้าผู้ให้บริการออกแบบและเดินระบบเอง และโรงงานจ่ายตามหน่วยที่ใช้จริงเท่านั้น แต่ต้องดูข้อความในสัญญา โดยเฉพาะยอดรับซื้อขั้นต่ำ และให้ผู้สอบบัญชียืนยัน' },
          { q: 'ค่าไฟจาก PPA บันทึกเป็นอะไร', a: 'ถ้าสัญญาไม่เข้าข่ายสัญญาเช่า โดยทั่วไปบันทึกเป็นค่าไฟฟ้าตามหน่วยที่ใช้ในแต่ละงวด' },
          { q: 'ควรให้ผู้สอบบัญชีดูสัญญาเมื่อไร', a: 'ตั้งแต่ได้ร่างสัญญาฉบับแรก เพราะข้อความเรื่องยอดขั้นต่ำและสิทธิซื้อระบบยังแก้ได้ก่อนลงนาม' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'Solar PPA Accounting: What a CFO Should Ask Before Signing',
        description: 'Does a solar PPA go on the balance sheet? What TFRS 16 looks at, why per-unit charges and minimum purchases differ, and what to give your auditor and board.',
        intro: 'Many solar PPAs are not leases, provided the supplier designs, runs and maintains the system and the factory pays only for the units it uses. The answer depends on the wording of the contract, not its name, so a CFO should have the auditor read the draft before signing. This page covers what the auditor will look at and what the board will want to see.',
        sections: [
          {
            heading: 'The first question: is there a lease inside the contract?',
            body: [
              `Thailand's TFRS 16 is based on [IFRS 16](${IFRS16}). A contract contains a lease when the customer controls an identified asset for a period of time. Control needs two things: substantially all the economic benefits from the asset, and the right to direct how it is used (paragraphs 9 and B9).`,
              'Solar on a factory roof usually meets the first test, because the factory takes nearly all the power produced. The answer therefore tends to turn on the second.',
            ],
          },
          {
            heading: 'Who directs the use of a solar system?',
            body: ['Panels produce when the sun shines, so most decisions are fixed at the design stage. In that case the standard asks who operates the system and who designed it (paragraphs B24 to B29).'],
            table: {
              head: ['What the contract says', 'Where the assessment tends to go'],
              rows: [
                ['The supplier designs, operates and maintains; the factory only buys power', 'Usually not a lease'],
                ['The factory designed the system in a way that fixes how it will be used', 'More likely to be a lease'],
                ['The factory operates the system for the whole term and the supplier cannot change its instructions', 'More likely to be a lease'],
              ],
            },
          },
          {
            heading: 'Paying per unit and paying a minimum are not the same',
            body: [
              'Even if the contract does contain a lease, charges that vary purely with the units produced or used stay out of the lease liability, because they do not depend on an index or a rate. They are expensed as they arise (paragraphs 27, 28 and 38).',
              'A minimum purchase, or a fixed fee owed whether or not you use the power, changes the analysis. Point it out to the auditor at the start.',
            ],
          },
          {
            heading: 'Clauses to flag for your auditor',
            body: [],
            bullets: [
              'Minimum purchase, fixed fees, or a penalty for using less than agreed',
              'How the rate changes during the term. See [how a PPA rate is set](guides/how-solar-ppa-electricity-rate-is-set-thailand)',
              'Early buyout rights and transfer of ownership at the end. See [at the end of a PPA](guides/solar-ppa-end-of-term-buyout-ownership)',
              'Early termination charges, and any duty to remove the system or repair the roof',
              'Who owns carbon credits or renewable energy certificates (RECs), if any',
              'Limits in your own loan agreements, such as granting rights over the roof or a mortgage on the building',
            ],
          },
          {
            heading: 'What to put in the board paper',
            photo: ph(16, 8, 'หลังคาโรงงานผลิตภัณฑ์กระดาษในกรุงเทพมหานครที่ติดโซลาร์', 'A Bangkok paper-products plant roof with solar'),
            body: ['One or two pages that answer these points make approval quicker.'],
            bullets: [
              'Three options side by side: PPA, buying the system, and doing nothing. See [PPA vs buying vs leasing](guides/ppa-vs-buy-vs-lease)',
              'The expected cut in the power bill, with the assumptions on Ft and daytime use',
              'The bad cases: a lower utility tariff, lower production, or moving the factory',
              'The auditor’s first view on the lease question',
              'The supplier’s financial position, since the contract runs for years. See [10 questions for choosing a provider](guides/how-to-choose-a-solar-ppa-provider-in-thailand)',
            ],
          },
          { heading: 'Disclaimer', body: [reviewEn, 'The accounting depends on your contract and on the standards your company applies. If you report under the Thai standard for non-publicly accountable entities (NPAEs), ask your auditor how it treats this.'] },
        ],
        faq: [
          { q: 'Is a solar PPA a liability on the balance sheet?', a: 'Often not, if the supplier designs and runs the system and the factory pays only for units used. It depends on the wording, especially any minimum purchase, so have your auditor confirm.' },
          { q: 'How are PPA payments recorded?', a: 'If the contract is not a lease, they are generally recorded as electricity expense for the units used in each period.' },
          { q: 'When should the auditor see the contract?', a: 'As soon as you have the first draft. Wording on minimum purchase and buyout rights can still be changed before you sign.' },
        ],
        cta: cta.en,
      },
    },
  },
  {
    slug: 'guide-solar-installation-safety',
    path: 'guides/rooftop-solar-installation-safety-factory',
    kind: 'guide',
    published,
    hero: ph(22, 'banner', 'โซลาร์รูฟท็อปบนหลังคาเมทัลชีทสีน้ำเงินของโรงงานผลิตอาหารสัตว์ จังหวัดราชบุรี', 'Rooftop solar on the blue metal-sheet roof of a feed mill in Ratchaburi'),
    text: {
      th: {
        title: 'ความปลอดภัยงานติดตั้งโซลาร์บนหลังคาโรงงาน: เช็กลิสต์สำหรับ จป.',
        description: 'เช็กลิสต์ จป. และผู้จัดการโรงงานก่อนให้ผู้รับเหมาขึ้นหลังคา กฎหมายทำงานบนที่สูง 2564 เขตอันตราย งานตัดต่อไฟ และ Rapid Shutdown สำหรับนักดับเพลิง',
        intro: 'ก่อนให้ผู้รับเหมาขึ้นหลังคา จป. ควรได้เอกสารสี่ชุด: แผนงานบนที่สูง แผนยกของและเขตอันตราย แผนตัดต่อไฟฟ้า และแผนผังหยุดระบบฉุกเฉิน หน้านี้สรุปว่ากฎหมายไทยกำหนดอะไรไว้ และควรถามผู้ติดตั้งข้อไหน โดยที่โรงงานยังเดินงานได้ตามปกติ',
        sections: [
          {
            heading: 'กฎหมายทำงานบนที่สูงกำหนดอะไร',
            photo: ph(22, 0, 'หลังคาเมทัลชีทสีน้ำเงินของโรงงานผลิตอาหารสัตว์ ติดแผงโซลาร์เรียงตามแนวหลังคา', 'The blue metal-sheet roof of a feed mill with panels laid along the roof planes'),
            body: [`[กฎกระทรวงเรื่องอันตรายจากการตกจากที่สูงและที่ลาดชัน พ.ศ. 2564](${HEIGHT}) นับการทำงานสูงจากพื้นตั้งแต่ 2 เมตรที่อาจพลัดตกได้เป็นงานบนที่สูง หน้าที่ตามกฎหมายอยู่ที่นายจ้างของคนงาน ข้อที่เกี่ยวกับหลังคาโรงงานมากที่สุดคือ`],
            table: {
              head: ['เรื่อง', 'สิ่งที่กำหนด', 'ข้อ'],
              rows: [
                ['แผนงาน', 'มีข้อบังคับและขั้นตอนทำงานเป็นเอกสาร ระบุอันตราย อบรมคนงานก่อนเริ่ม และเก็บสำเนาให้ตรวจได้', '2'],
                ['จุดยึดเชือกนิรภัย', 'ต้องยึดกับส่วนของอาคารหรือโครงสร้างที่มั่นคงแข็งแรง', '4'],
                ['สูงตั้งแต่ 4 เมตร', 'มีราวกั้น ตาข่าย หรืออุปกรณ์อื่นที่เหมาะสม และใช้เข็มขัดกับเชือกนิรภัยตลอดเวลาที่ทำงาน', '9'],
                ['สภาพอากาศ', 'ห้ามทำงานบนที่สูงกลางแจ้งขณะมีพายุ ลมแรง ฝนตก หรือฟ้าคะนอง ยกเว้นเหตุจำเป็นด้านความปลอดภัย', '11'],
                ['หลังคาลาดเกิน 15 องศา', 'มีนั่งร้าน เข็มขัดและเชือกนิรภัย หรือมาตรการกันตกอื่นที่เหมาะสม ถ้าลาดเกิน 30 องศา ต้องใช้เข็มขัดและเชือกนิรภัยร่วมด้วย', '15'],
                ['ของตกจากที่สูง', 'กำหนดเขตอันตราย ติดป้ายเตือน และควบคุมจนงานเสร็จ', '17'],
              ],
            },
          },
          {
            heading: 'เช็กลิสต์ก่อนวันเริ่มงาน',
            body: [],
            bullets: [
              'รายชื่อคนงาน หลักฐานการอบรม และผู้ควบคุมงานที่อยู่หน้างานทุกวัน',
              'แผนผังหลังคาที่ระบุแผ่นโปร่งแสง จุดผุ และทางเดินที่รับน้ำหนักได้ แผ่นโปร่งแสงเป็นจุดที่ต้องกั้นหรือปิดให้ชัด',
              'จุดยึดเชือกนิรภัยที่วิศวกรรับรอง',
              'ตำแหน่งเครน เส้นทางยกแผง และเขตห้ามเข้าใต้พื้นที่ยก',
              'ใบอนุญาตทำงานที่เกิดความร้อน ถ้ามีการตัดหรือเชื่อม และข้อห้ามพิเศษของโรงงาน เช่น พื้นที่ฝุ่นหรือไอระเหยไวไฟ',
              'เบอร์ติดต่อฉุกเฉินและวิธีนำผู้บาดเจ็บลงจากหลังคา',
            ],
          },
          {
            heading: 'ทำอย่างไรให้สายการผลิตไม่ต้องหยุด',
            body: ['งานยึดราง วางแผง และเดินสายส่วนใหญ่ทำได้ขณะโรงงานเดินเครื่อง ช่วงที่ต้องดับไฟคือตอนเชื่อมระบบเข้ากับตู้ไฟหลัก ควรนัดในวันหยุดหรือช่วงซ่อมบำรุงที่มีอยู่แล้ว ดูลำดับงานทั้งหมดที่ [ขั้นตอน PPA 8 ขั้น](guides/rooftop-solar-ppa-process-from-enquiry-to-operation)'],
            bullets: [
              'ตกลงวันดับไฟ เวลาที่ใช้ และแผนสำรองเป็นลายลักษณ์อักษร',
              'ใช้การล็อกและติดป้าย (Lockout/Tagout) ก่อนทำงานที่ตู้ไฟ',
              'กันเศษโลหะจากการเจาะไม่ให้ตกลงในพื้นที่ผลิต โดยเฉพาะโรงงานอาหารและยา',
            ],
          },
          {
            heading: 'Rapid Shutdown: ทำไมนักดับเพลิงถึงสนใจ',
            body: [
              'ตราบใดที่มีแดด สายไฟกระแสตรงระหว่างแผงกับอินเวอร์เตอร์อาจยังมีแรงดันสูง แม้ตัดไฟของอาคารแล้ว ระบบ Rapid Shutdown มีไว้ลดแรงดันนี้ให้เร็วเมื่อเกิดเหตุ',
              `[บทความวิชาการของ มจธ.](${KMUTT}) สรุปว่ามาตรฐาน วสท. ปี 2565 ให้ลดแรงดันภายในขอบเขตแผงเหลือไม่เกิน 80 โวลต์ภายใน 30 วินาที สำหรับระบบตั้งแต่ 200 กิโลวัตต์ และระบุว่าการบังคับใช้ถูกเลื่อนไปเดือนกรกฎาคม 2569 เรายังไม่พบประกาศทางการที่ยืนยันสถานะล่าสุด จึงควรให้ผู้ติดตั้งแสดงข้อกำหนดที่ใช้กับโครงการของคุณเป็นเอกสาร`,
            ],
          },
          {
            heading: 'สิ่งที่ต้องได้ในวันส่งมอบ',
            body: [],
            bullets: [
              'แผนผังตำแหน่งแผง แนวสายกระแสตรง อินเวอร์เตอร์ และจุดหยุดระบบฉุกเฉิน ติดไว้ที่ทางเข้าหลักและตู้ไฟ',
              'การสาธิตวิธีหยุดระบบให้ทีมฉุกเฉินของโรงงาน',
              'ทางเดินบนหลังคาสำหรับซ่อมบำรุงและดับเพลิงที่ไม่ถูกแผงบัง',
              'ผลทดสอบระบบไฟฟ้าและแผนตรวจจุดต่อสายตามรอบ ดู [การดูแลระบบหลังติดตั้ง](guides/rooftop-solar-operations-and-maintenance)',
              'แจ้งบริษัทประกันของโรงงาน ดู [หลังคารั่วและประกันภัย](guides/solar-ppa-roof-leak-insurance-liability)',
            ],
          },
          { heading: 'ข้อสงวน', body: [reviewTh, 'หน้านี้สรุปเฉพาะบางข้อของกฎหมาย ให้ใช้ฉบับเต็มในราชกิจจานุเบกษา ข้อกำหนดของนิคมฯ และระเบียบความปลอดภัยของโรงงานเป็นหลัก'] },
        ],
        faq: [
          { q: 'ติดตั้งโซลาร์ต้องหยุดโรงงานหรือไม่', a: 'งานส่วนใหญ่บนหลังคาทำได้ขณะโรงงานเดินเครื่อง ช่วงที่ต้องดับไฟคือตอนเชื่อมระบบเข้าตู้ไฟหลัก ซึ่งนัดในวันหยุดได้' },
          { q: 'ฝนตกยังติดตั้งบนหลังคาได้หรือไม่', a: 'ไม่ได้ กฎกระทรวง พ.ศ. 2564 ข้อ 11 ห้ามให้ลูกจ้างทำงานบนที่สูงกลางแจ้งขณะฝนตก ลมแรง พายุ หรือฟ้าคะนอง ยกเว้นเหตุจำเป็นด้านความปลอดภัย' },
          { q: 'ถ้าไฟไหม้ ตัดไฟอาคารแล้วแผงโซลาร์ยังมีไฟหรือไม่', a: 'สายกระแสตรงจากแผงอาจยังมีแรงดันตราบที่มีแดด จึงต้องมีจุดหยุดระบบฉุกเฉินและแผนผังให้ทีมดับเพลิงเห็นชัด' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'Rooftop Solar Installation Safety: A Factory Checklist',
        description: 'What a safety officer should check before contractors go on the roof: Thai work-at-height rules, danger zones, electrical tie-in and rapid shutdown.',
        intro: 'Before contractors go on the roof, a safety officer should have four documents: a work-at-height plan, a lifting and danger-zone plan, an electrical tie-in plan and an emergency shutdown drawing. This page covers what Thai law requires and what to ask the installer, while the factory keeps running.',
        sections: [
          {
            heading: 'What the work-at-height law requires',
            photo: ph(22, 0, 'หลังคาเมทัลชีทสีน้ำเงินของโรงงานผลิตอาหารสัตว์ ติดแผงโซลาร์เรียงตามแนวหลังคา', 'The blue metal-sheet roof of a feed mill with panels laid along the roof planes'),
            body: [`The [2021 Ministerial Regulation on falls from height and slopes](${HEIGHT}) (in Thai) treats work 2 metres or more above the ground or floor, where a worker could fall, as work at height. The legal duties sit with the workers' employer. These clauses matter most on a factory roof:`],
            table: {
              head: ['Topic', 'What is required', 'Clause'],
              rows: [
                ['Work plan', 'Written rules and procedures that identify hazards, worker briefing before the job, and copies kept for inspection', '2'],
                ['Lifeline anchors', 'Fixed to a part of the building or another structure that is strong and stable', '4'],
                ['4 metres and above', 'Guardrails, nets or other suitable protection, plus safety belt and lifeline worn the whole time', '9'],
                ['Weather', 'No outdoor work at height in storms, strong wind, rain or lightning, except where needed for safety', '11'],
                ['Roofs steeper than 15 degrees', 'Scaffolding, belt and lifeline, or another suitable way to prevent falls. Above 30 degrees, belt and lifeline are needed as well', '15'],
                ['Falling objects', 'Marked danger zone, warning signs and control until the work is finished', '17'],
              ],
            },
          },
          {
            heading: 'Checklist before the first day',
            body: [],
            bullets: [
              'Names of workers, proof of training, and a supervisor on site every day',
              'A roof plan showing skylights, corroded areas and walkways that can take the load. Skylight sheets need a clear barrier or cover',
              'Lifeline anchor points confirmed by an engineer',
              'Crane position, the route for lifting panels, and a no-entry zone below',
              'A hot-work permit for any cutting or welding, and your own site rules, such as areas with dust or flammable vapour',
              'Emergency contacts and a way to bring an injured person down',
            ],
          },
          {
            heading: 'How to keep production running',
            body: ['Most of the work, such as fixing rails, laying panels and running cable, can be done while the plant is running. Power has to go off when the system is tied into the main switchboard, so book that for a holiday or an existing maintenance stop. For the full sequence, see [the 8 steps of a PPA](guides/rooftop-solar-ppa-process-from-enquiry-to-operation).'],
            bullets: [
              'Agree the outage date, duration and fallback plan in writing',
              'Use lockout and tagout before anyone works at the switchboard',
              'Keep drilling swarf out of production areas, above all in food and pharmaceutical plants',
            ],
          },
          {
            heading: 'Rapid shutdown: why firefighters care',
            body: [
              'While there is daylight, the DC cables between the panels and the inverter can stay at high voltage even after the building supply is cut. Rapid shutdown is there to bring that voltage down quickly in an emergency.',
              `[A paper from KMUTT](${KMUTT}) says the 2022 Engineering Institute of Thailand standard calls for 80 volts or less inside the array boundary within 30 seconds, for systems of 200 kW and above, and that enforcement was postponed to July 2026. We have not found an official notice confirming the current status, so ask the installer to show you, in writing, which requirement applies to your project.`,
            ],
          },
          {
            heading: 'What to receive at handover',
            body: [],
            bullets: [
              'A drawing of the panels, DC cable routes, inverters and emergency shutdown points, posted at the main entrance and the switchboard',
              'A demonstration of the shutdown for your emergency team',
              'Roof walkways for maintenance and firefighting that panels do not block',
              'Electrical test results and a schedule for checking connections. See [operations and maintenance](guides/rooftop-solar-operations-and-maintenance)',
              'Notice to your own insurer. See [roof leaks and insurance](guides/solar-ppa-roof-leak-insurance-liability)',
            ],
          },
          { heading: 'Disclaimer', body: [reviewEn, 'This page covers only some clauses. Rely on the full text in the Royal Gazette, your industrial estate’s requirements and your own site safety rules.'] },
        ],
        faq: [
          { q: 'Does the factory have to stop for a solar installation?', a: 'Most of the roof work can be done while the plant runs. Power has to go off when the system is tied into the main switchboard, which can be booked for a holiday.' },
          { q: 'Can installers work on the roof in the rain?', a: 'No. Clause 11 of the 2021 regulation bars employers from having staff work outdoors at height in rain, strong wind, storms or lightning, except where needed for safety.' },
          { q: 'In a fire, are the panels still live after the building supply is cut?', a: 'The DC cables from the panels can stay live while there is daylight, so firefighters need a clear emergency shutdown point and drawing.' },
        ],
        cta: cta.en,
      },
    },
  },
  {
    slug: 'guide-solar-outage-shutdown',
    path: 'guides/rooftop-solar-power-outage-factory-shutdown',
    kind: 'guide',
    published,
    hero: ph(19, 0, 'ระบบโซลาร์รูฟท็อปบนหลังคาโรงงานอาหารทะเลแช่แข็ง มองจากด้านบน', 'A rooftop solar system on a frozen seafood plant, seen from above'),
    text: {
      th: {
        title: 'ไฟดับ โรงงานหยุดยาว หรือลดกำลังผลิต โซลาร์รูฟท็อปเป็นอย่างไร',
        description: 'ไฟดับแล้วโซลาร์ยังจ่ายไฟไหม โรงงานหยุดยาวหรือลดกะต้องจ่ายค่าไฟ PPA หรือไม่ คำตอบสำหรับผู้จัดการโรงงาน และข้อสัญญาที่ควรถามก่อนเซ็น',
        intro: 'เมื่อไฟการไฟฟ้าดับ ระบบโซลาร์แบบต่อกับสายส่งทั่วไปจะหยุดจ่ายไฟไปด้วย เพื่อความปลอดภัย และเมื่อโรงงานหยุดหรือลดกำลังผลิต ไฟที่ผลิตได้จะเหลือใช้ ส่วนคุณต้องจ่ายหรือไม่นั้นขึ้นกับสัญญา PPA หน้านี้ตอบทีละสถานการณ์ที่ผู้จัดการโรงงานเจอจริง',
        sections: [
          {
            heading: 'สรุปแต่ละสถานการณ์',
            body: [],
            table: {
              head: ['สถานการณ์', 'ระบบโซลาร์', 'สิ่งที่ควรดูในสัญญา'],
              rows: [
                ['ไฟการไฟฟ้าดับ', 'หยุดจ่ายไฟเอง และกลับมาเมื่อไฟปกติ', 'ใครตรวจระบบหลังไฟกลับมา'],
                ['วันหยุดยาว', 'ผลิตได้แต่ไฟเหลือ มักถูกลดกำลังผลิตถ้าขายไฟคืนไม่ได้', 'คิดเงินตามไฟที่ใช้หรือไฟที่ผลิต'],
                ['ลดกะหรือลดกำลังผลิต', 'ใช้ไฟโซลาร์ได้น้อยลงในบางช่วง', 'มียอดรับซื้อขั้นต่ำหรือไม่'],
                ['เมฆมากหรือฝนตก', 'ผลิตน้อยลง โรงงานซื้อไฟการไฟฟ้ามาแทนโดยอัตโนมัติ', 'รับประกันผลผลิตรายปีหรือไม่'],
                ['ซ่อมหลังคาหรือต่อเติม', 'ต้องหยุดหรือถอดแผงบางส่วน', 'ใครจ่ายค่าถอดและติดกลับ'],
              ],
            },
          },
          {
            heading: 'ไฟดับแล้วทำไมโซลาร์ต้องหยุดด้วย',
            body: [
              'อินเวอร์เตอร์แบบต่อกับสายส่งจะหยุดเองเมื่อไม่พบแรงดันจากการไฟฟ้า ถ้าไม่หยุด ไฟอาจย้อนเข้าสายส่งขณะที่ช่างกำลังซ่อม ระบบโซลาร์อย่างเดียวจึงไม่ใช่ไฟสำรอง',
              'ถ้าต้องการไฟระหว่างไฟดับ ต้องออกแบบเพิ่ม เช่น แบตเตอรี่กับอุปกรณ์แยกระบบ หรือให้ทำงานร่วมกับเครื่องปั่นไฟ ดู [แบตเตอรี่กักเก็บพลังงานสำหรับโรงงาน](guides/solar-battery-storage-for-factories)',
            ],
          },
          {
            heading: 'ถ้าโรงงานมีเครื่องปั่นไฟ',
            photo: ph(19, 1, 'แผงโซลาร์เรียงบนหลังคากว้างของโรงงานอาหารทะเลแช่แข็ง จังหวัดระนอง', 'Panels laid out on the wide roof of a frozen seafood factory in Ranong'),
            body: ['แจ้งผู้ออกแบบตั้งแต่ต้น เพราะถ้าโซลาร์จ่ายไฟขณะเครื่องปั่นไฟทำงาน โหลดของเครื่องปั่นไฟอาจต่ำเกินไปหรือเกิดไฟย้อนกลับ ผู้ออกแบบต้องเลือกว่าจะให้โซลาร์หยุดในช่วงนั้น หรือติดตัวควบคุมให้ทำงานร่วมกัน'],
          },
          {
            heading: 'โรงงานหยุดยาวหรือลดกำลังผลิต',
            body: [
              'ไฟโซลาร์มีค่าที่สุดเมื่อใช้เองในโรงงาน วันที่โหลดต่ำ ไฟส่วนเกินมักถูกจำกัดไม่ให้ไหลออก ดูเหตุผลที่ [Net Metering กับ Zero Export](guides/net-metering-vs-zero-export-factory-solar) การเลือกขนาดระบบจึงควรดูวันทำงานและวันหยุดทั้งปี ไม่ใช่เฉพาะเดือนที่ใช้ไฟสูงสุด',
              'แจ้งแผนลดกะ ย้ายเครื่องจักร หรือเพิ่มไลน์ผลิตให้ผู้ประเมินรู้ก่อน เพื่อไม่ให้ระบบใหญ่หรือเล็กเกินไป',
            ],
          },
          {
            heading: 'หกคำถามที่ควรถามก่อนเซ็น PPA',
            body: [],
            bullets: [
              'คิดเงินจากไฟที่ผลิตได้ หรือเฉพาะไฟที่โรงงานใช้จริง',
              'มียอดรับซื้อขั้นต่ำหรือไม่ และยกเว้นเหตุสุดวิสัยอะไรบ้าง',
              'ถ้าโรงงานหยุดเกินกี่วันจึงต้องแจ้ง และมีผลอย่างไรกับค่าไฟ',
              'ถ้าระบบเสีย ผู้ให้บริการเข้าหน้างานภายในกี่ชั่วโมง',
              'มีระบบติดตามที่โรงงานเปิดดูเองได้หรือไม่ ดู [การติดตามผลผลิต](guides/rooftop-solar-output-degradation-monitoring-performance)',
              'ถ้าหยุดกิจการหรือย้ายโรงงาน ทำอย่างไรกับสัญญา ดู [ครบสัญญา PPA และการย้ายโรงงาน](guides/solar-ppa-end-of-term-buyout-ownership)',
            ],
          },
          { heading: 'ข้อสงวน', body: [reviewTh, 'การทำงานของระบบขึ้นกับการออกแบบและอุปกรณ์ที่ใช้ เงื่อนไขการคิดเงินขึ้นกับสัญญาแต่ละฉบับ หน้านี้ไม่ได้อธิบายสัญญาของผู้ให้บริการรายใด'] },
        ],
        faq: [
          { q: 'ไฟดับแล้วโซลาร์รูฟท็อปยังใช้ได้หรือไม่', a: 'โดยทั่วไปใช้ไม่ได้ ระบบที่ต่อกับสายส่งจะหยุดเองเมื่อไฟการไฟฟ้าดับ ถ้าต้องการไฟสำรองต้องออกแบบให้มีแบตเตอรี่หรือระบบแยกเพิ่ม' },
          { q: 'โรงงานหยุดยาวต้องจ่ายค่าไฟ PPA หรือไม่', a: 'ขึ้นกับสัญญา บางสัญญาคิดเฉพาะไฟที่ใช้จริง บางสัญญามียอดรับซื้อขั้นต่ำ ควรถามและให้ระบุไว้ชัดก่อนเซ็น' },
          { q: 'วันที่เมฆมาก เครื่องจักรจะสะดุดหรือไม่', a: 'ปกติไม่สะดุด เพราะโรงงานยังต่อกับการไฟฟ้า ไฟส่วนที่ขาดจะมาจากการไฟฟ้าโดยอัตโนมัติ' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'What Happens to Factory Solar in a Power Cut or Shutdown?',
        description: 'Does rooftop solar work in a power cut? Do you pay a PPA when the factory closes or cuts shifts? Answers for plant managers, and clauses to check first.',
        intro: 'When the utility supply fails, a standard grid-connected solar system stops too, for safety. When the factory closes or slows down, some of the solar power has nowhere to go, and whether you pay for it depends on your PPA. This page takes the situations a plant manager meets one by one.',
        sections: [
          {
            heading: 'Each situation at a glance',
            body: [],
            table: {
              head: ['Situation', 'What the solar system does', 'What to check in the contract'],
              rows: [
                ['Utility power cut', 'Stops by itself and restarts when supply returns', 'Who checks the system afterwards'],
                ['Long holiday', 'Can produce, but there is surplus. Output is usually limited if you cannot sell it', 'Whether you pay for power used or power produced'],
                ['Fewer shifts or lower production', 'Less of the solar power is used at some hours', 'Whether there is a minimum purchase'],
                ['Heavy cloud or rain', 'Produces less, and utility power fills the gap automatically', 'Whether yearly output is guaranteed'],
                ['Roof repair or extension', 'Part of the system must stop or be removed', 'Who pays to take panels off and refit them'],
              ],
            },
          },
          {
            heading: 'Why solar stops in a power cut',
            body: [
              'A grid-connected inverter shuts down when it no longer sees the utility voltage. Otherwise it could feed the line while a crew is repairing it. Solar alone is therefore not a backup supply.',
              'Power during an outage has to be designed in, for example with a battery and equipment that isolates the plant from the grid, or by working alongside a generator. See [battery storage for factories](guides/solar-battery-storage-for-factories).',
            ],
          },
          {
            heading: 'If you have a generator',
            photo: ph(19, 1, 'แผงโซลาร์เรียงบนหลังคากว้างของโรงงานอาหารทะเลแช่แข็ง จังหวัดระนอง', 'Panels laid out on the wide roof of a frozen seafood factory in Ranong'),
            body: ['Tell the designer early. If solar feeds the plant while the generator is running, the generator can be left with too little load or see power flowing back into it. The designer must either keep solar off during that time or fit a controller so the two work together.'],
          },
          {
            heading: 'Long shutdowns and lower production',
            body: [
              'Solar power is worth most when the factory uses it. On low-load days the surplus is usually held back from the grid, for the reasons in [net metering vs zero export](guides/net-metering-vs-zero-export-factory-solar). Size the system on working days and holidays across the whole year, not on the busiest month.',
              'Tell the assessor about any plan to cut shifts, move machines or add a line, so the system ends up neither too large nor too small.',
            ],
          },
          {
            heading: 'Six questions to ask before signing a PPA',
            body: [],
            bullets: [
              'Do we pay for power produced, or only for power the factory uses?',
              'Is there a minimum purchase, and which force majeure events are excluded?',
              'After how many days of shutdown must we notify you, and what does it do to the charge?',
              'If the system fails, how many hours until someone is on site?',
              'Can we see the monitoring ourselves? See [monitoring output](guides/rooftop-solar-output-degradation-monitoring-performance)',
              'What happens if we close or move? See [end of term and moving factory](guides/solar-ppa-end-of-term-buyout-ownership)',
            ],
          },
          { heading: 'Disclaimer', body: [reviewEn, 'How a system behaves depends on its design and equipment, and charges depend on each contract. This page does not describe any one provider’s terms.'] },
        ],
        faq: [
          { q: 'Does rooftop solar work in a power cut?', a: 'Generally no. A grid-connected system stops when the utility supply fails. Backup power needs a battery or an isolated system designed in.' },
          { q: 'Do we pay the PPA when the factory is closed?', a: 'It depends on the contract. Some charge only for power used, others have a minimum purchase. Ask, and have it written clearly before you sign.' },
          { q: 'Will machines trip on a cloudy day?', a: 'Not normally. The factory stays connected to the utility, which supplies the difference automatically.' },
        ],
        cta: cta.en,
      },
    },
  },
];
