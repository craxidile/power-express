// Guide written 2027-01-02: what a falling grid tariff does to a solar PPA. The prices in the table are made-up
// round numbers to show the arithmetic. They are not Power Express rates and the page says so.
const published = '2027-01-02';
const cta = { th: 'ส่งบิลค่าไฟ รับรายงานประเมินฟรี', en: 'Send your bill, get a free assessment' };
const ph = (project, index, th, en) => ({ project, index, alt: { th, en } });

module.exports = [
  {
    slug: 'guide-solar-ppa-tariff-falls',
    path: 'guides/solar-ppa-if-electricity-tariff-falls',
    kind: 'guide',
    published,
    hero: ph(5, 0, 'แผงโซลาร์เรียงยาวบนหลังคาโรงงานบรรจุภัณฑ์ จังหวัดสมุทรปราการ', 'Solar panels along the roof of a packaging plant in Samut Prakan'),
    text: {
      th: {
        title: 'ถ้าค่าไฟลดลง สัญญา Solar PPA ยังคุ้มไหม',
        description: 'ค่าไฟการไฟฟ้าลดลงแล้ว Solar PPA ยังคุ้มหรือไม่ ขึ้นกับวิธีคิดราคาในสัญญา ดูตัวอย่างเทียบแบบส่วนลดกับแบบราคาคงที่ และคำถามที่ควรถามก่อนเซ็น',
        intro: 'ขึ้นกับวิธีคิดราคาในสัญญา ถ้าเป็นส่วนลดจากค่าไฟการไฟฟ้า ค่าไฟโซลาร์จะลดลงตามและยังถูกกว่า หากสัญญาไม่มีราคาขั้นต่ำ ถ้าเป็นราคาคงที่ ส่วนต่างจะแคบลงเมื่อค่าไฟลด และอาจติดลบได้ถ้าค่าไฟลดลงมาก จึงควรทดสอบทั้งกรณีค่าไฟขึ้นและลงก่อนเซ็น',
        sections: [
          {
            heading: 'ตัวอย่าง: ค่าไฟลดลง ผลประหยัดเปลี่ยนเท่าไร',
            body: ['ตัวเลขนี้สมมติขึ้นเพื่อแสดงวิธีคิด ไม่ใช่อัตราของ Power Express และใช้ราคาไฟที่โซลาร์ทดแทนจริง ไม่ใช่ค่าไฟเฉลี่ยทั้งบิล'],
            table: {
              head: ['ค่าไฟการไฟฟ้า (บาทต่อหน่วย)', 'สัญญาส่วนลด 15%: ประหยัดต่อหน่วย', 'สัญญาราคาคงที่ 3.50 บาท: ประหยัดต่อหน่วย'],
              rows: [
                ['4.50', '0.68 บาท', '1.00 บาท'],
                ['4.00', '0.60 บาท', '0.50 บาท'],
                ['3.40', '0.51 บาท', 'จ่ายแพงกว่า 0.10 บาท'],
              ],
            },
          },
          {
            heading: 'แบบส่วนลดจากค่าไฟการไฟฟ้า',
            body: ['ค่าไฟโซลาร์ขึ้นลงตามค่าไฟการไฟฟ้า โรงงานจึงได้ส่วนลดเสมอ ข้อแลกเปลี่ยนคือเมื่อค่าไฟขึ้น ค่าไฟโซลาร์ก็ขึ้นด้วย ควรถามว่าสัญญามีราคาขั้นต่ำหรือไม่ เพราะราคาขั้นต่ำทำให้ส่วนลดหยุดลดตามเมื่อค่าไฟต่ำกว่าจุดนั้น'],
          },
          {
            heading: 'แบบราคาคงที่หรือปรับขึ้นตามตาราง',
            body: ['วางงบง่ายและได้ประโยชน์มากเมื่อค่าไฟขึ้น แต่โรงงานรับความเสี่ยงเมื่อค่าไฟลง ถ้าราคาปรับขึ้นทุกปี ให้ขอตารางราคาครบทุกปีแล้วเทียบกับค่าไฟหลายกรณี ดู [อัตราค่าไฟใน PPA คิดอย่างไร](guides/how-solar-ppa-electricity-rate-is-set-thailand)'],
          },
          {
            heading: 'ค่าไฟงวดเดียวไม่ควรเป็นตัวตัดสิน',
            body: [
              'กกพ. ทบทวนค่า Ft ทุกสี่เดือน แต่สัญญา PPA ยาวหลายปี ค่าไฟงวดเดียวจึงบอกไม่ได้ว่าสัญญาคุ้มหรือไม่ ขณะนี้ค่าไฟโรงงานงวด ม.ค.-เม.ย. 2570 กำลังคำนวณใหม่ ดู [ค่าไฟโรงงานงวดล่าสุด](guides/factory-electricity-tariff-thailand)',
              'การรอก็มีต้นทุน เพราะระหว่างรอ โรงงานยังซื้อไฟทุกหน่วยจากการไฟฟ้าตามเดิม',
            ],
          },
          {
            heading: 'คำถามที่ควรถามผู้ให้บริการก่อนเซ็น',
            body: [],
            bullets: [
              'ราคาอ้างอิงค่าไฟส่วนใด รวมค่า Ft หรือไม่',
              'มีราคาขั้นต่ำหรือเพดานราคาหรือไม่',
              'ถ้าค่าไฟการไฟฟ้าต่ำกว่าราคาในสัญญา ทำอย่างไร เจรจาใหม่ได้หรือไม่',
              'ต้องซื้อไฟขั้นต่ำเท่าไร',
              'ขอตารางผลประหยัดสามกรณี: ค่าไฟขึ้น คงที่ และลดลง',
            ],
          },
          {
            heading: 'เริ่มจากบิลของโรงงานคุณ',
            body: ['ส่งบิลค่าไฟ 1 ใบเพื่อ [ขอรายงานประเมินฟรี](free-assessment) ภายใน 48 ชั่วโมงทำการ หรืออ่านภาพรวมที่ [Solar PPA สำหรับโรงงาน](solar-ppa)'],
          },
          { heading: 'ข้อสงวน', body: ['เนื้อหานี้เป็นข้อมูลทั่วไป ไม่ใช่คำแนะนำทางกฎหมาย บัญชี หรือการเงิน เขียนเมื่อ 2 มกราคม 2570 เงื่อนไขจริงเป็นไปตามสัญญาแต่ละฉบับ'] },
        ],
        faq: [
          { q: 'ค่าไฟลดลงแล้วยกเลิก PPA ได้ไหม', a: 'ขึ้นกับสัญญา สัญญา PPA มักมีเงื่อนไขและค่าใช้จ่ายเมื่อยกเลิกก่อนกำหนด ควรตรวจข้อนี้ก่อนเซ็น' },
          { q: 'สัญญาแบบไหนเสี่ยงน้อยกว่าเมื่อค่าไฟลด', a: 'แบบส่วนลดจากค่าไฟการไฟฟ้า เพราะราคาลดลงตาม แต่ต้องตรวจว่ามีราคาขั้นต่ำหรือไม่' },
          { q: 'ควรรอให้ค่าไฟนิ่งก่อนทำ PPA ไหม', a: 'ค่า Ft ทบทวนทุกสี่เดือน จึงไม่มีช่วงที่นิ่งถาวร วิธีที่ดีกว่าคือทดสอบสัญญาด้วยค่าไฟหลายกรณี' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'Is a Solar PPA Still Worth It If Electricity Prices Fall?',
        description: 'If the Thai grid tariff falls, does a solar PPA still save money? It depends on how the contract sets the price. See a worked example and what to ask first.',
        intro: 'It depends on how the contract sets the price. If the rate is a discount from the utility tariff, the solar price falls with it and stays cheaper, unless the contract has a floor price. If the rate is fixed, the gap narrows when the tariff falls and can turn negative if it falls far enough. Test the contract with higher and lower tariffs before you sign.',
        sections: [
          {
            heading: 'Example: how savings change when the tariff falls',
            body: ['These are made-up numbers to show the arithmetic, not Power Express rates. They use the price of the grid power that solar replaces, not the average for the whole bill.'],
            table: {
              head: ['Grid price (THB per unit)', '15% discount contract: saving per unit', 'Fixed THB 3.50 contract: saving per unit'],
              rows: [
                ['4.50', 'THB 0.68', 'THB 1.00'],
                ['4.00', 'THB 0.60', 'THB 0.50'],
                ['3.40', 'THB 0.51', 'pays THB 0.10 more'],
              ],
            },
          },
          {
            heading: 'A discount from the utility tariff',
            body: ['The solar price moves with the grid price, so the factory always gets the discount. The trade-off is that the solar price also rises when the tariff rises. Ask whether the contract has a floor price, because below that point the solar price stops falling.'],
          },
          {
            heading: 'A fixed or scheduled rate',
            body: ['This is easy to budget and saves more when the tariff rises, but the factory carries the risk when it falls. If the rate rises each year, ask for the full price table and compare it with several tariff cases. See [how a PPA rate is set](guides/how-solar-ppa-electricity-rate-is-set-thailand).'],
          },
          {
            heading: 'One tariff period should not decide it',
            body: [
              'The ERC reviews the Ft every four months, while a PPA runs for years, so one period cannot tell you whether a contract is worthwhile. The factory tariff for January to April 2027 is being recalculated now. See the [latest factory tariff](guides/factory-electricity-tariff-thailand).',
              'Waiting has a cost too, because the factory keeps buying every unit from the grid in the meantime.',
            ],
          },
          {
            heading: 'What to ask the provider before you sign',
            body: [],
            bullets: [
              'Which part of the tariff is the price linked to, and does it include the Ft?',
              'Is there a floor or a cap on the price?',
              'What happens if the grid price falls below the contract price? Can it be renegotiated?',
              'How much power must we buy as a minimum?',
              'Can you show savings in three cases: tariff up, flat and down?',
            ],
          },
          {
            heading: 'Start with your own bill',
            body: ['Send one electricity bill to [request a free assessment](free-assessment) within 48 business hours, or read the overview of [solar PPA for factories](solar-ppa).'],
          },
          { heading: 'Disclaimer', body: ['This is general information, not legal, accounting or financial advice. Written on 2 January 2027. The actual terms depend on each contract.'] },
        ],
        faq: [
          { q: 'Can I cancel a PPA if electricity prices fall?', a: 'It depends on the contract. PPAs usually set conditions and costs for ending early, so check this clause before you sign.' },
          { q: 'Which type of PPA carries less risk if the tariff falls?', a: 'A discount from the utility tariff, because the solar price falls with it. Check whether there is a floor price.' },
          { q: 'Should I wait for tariffs to settle before signing a PPA?', a: 'The Ft is reviewed every four months, so it never settles for good. It is better to test the contract under several tariff cases.' },
        ],
        cta: cta.en,
      },
    },
  },
];
