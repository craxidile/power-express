// Electricity tariff pages, rewritten 2026-12-22 for the Jan-Apr 2027 period. When the ERC announces
// the next period, update both pages here AND src/config/calculator.json.
// Checked 2026-12-22: ERC news release 3532 (headline rates), MEA notice (Ft by customer type), The Nation
// (NEPC 13 Nov / ERC 27 Nov 2026), Thairath 13 Aug 2026 (3.95 -> 3.86 after a cut to HOME rates only, base
// tariff 3.78 -> 3.69), Kaohoon 18 Dec 2026 (3.88 / 3.95 / 3.86 averages for the three 2026 periods).
// 2026-12-24: NEPC ordered the ERC on 23 Dec 2026 to recalculate Jan-Apr 2027 (Krungthep Turakij, Thai Post). The
// 103.34 satang / THB 4.73 figures are the 27 Nov announcement: replace them everywhere when the ERC announces new ones.
// 2027-01-02: searched again, still no new rate from the ERC.
// Ft change for factories: 103.34 - 16.23 = 87.11 satang a unit. VAT is not included anywhere here.
const published = '2026-11-01';
const updated = '2027-01-02';
const cta = { th: 'ส่งบิลค่าไฟ รับรายงานประเมินฟรี', en: 'Send your bill, get a free assessment' };
const reviewTh = 'เนื้อหานี้เป็นข้อมูลทั่วไป ไม่ใช่คำแนะนำทางกฎหมาย บัญชี หรือภาษี ตรวจสอบล่าสุดเมื่อ 2 มกราคม 2570 หน้านี้ไม่ใช่ประกาศของหน่วยงานรัฐ ให้ใช้ประกาศของ กกพ. และบิลจริงของคุณเป็นหลัก';
const reviewEn = 'This is general information, not legal, accounting or tax advice. Last checked on 2 January 2027. This page is not an official notice, so rely on the ERC announcement and your own bill.';
const ph = (project, index, th, en) => ({ project, index, alt: { th, en } });
const ERC = 'https://www.erc.or.th/th/news-release/3532';
const MEA = 'https://www.mea.or.th/public-relations/corporate-news-activities/announcement/mea-ft-electricity-tariff-jan-apr-2570';
const NATION = 'https://www.nationthailand.com/business/economy/40074088';
const THAIRATH = 'https://www.thairath.co.th/news/governmentpolicy/2952578';

module.exports = [
  {
    slug: 'guide-tariff-update-2026',
    path: 'guides/factory-electricity-tariff-thailand',
    kind: 'guide',
    published,
    updated,
    hero: ph(16, 3, 'โซลาร์รูฟท็อปบนโรงงานผลิตภัณฑ์กระดาษแปรรูป กรุงเทพมหานคร ที่ช่วยลดไฟที่ซื้อจากการไฟฟ้า', 'Rooftop solar on a processed-paper plant in Bangkok that cuts power bought from the utility'),
    text: {
      th: {
        title: 'ค่าไฟโรงงาน ม.ค.-เม.ย. 2570: กกพ. กำลังคำนวณ Ft ใหม่',
        description: 'ค่าไฟโรงงานงวด ม.ค.-เม.ย. 2570 อยู่ระหว่างคำนวณใหม่ อัตราที่ประกาศไว้เดิมคือค่า Ft 103.34 สตางค์ ค่าไฟเฉลี่ย 4.73 บาทต่อหน่วย ดูผลต่อบิลโรงงาน',
        intro: 'ค่าไฟโรงงานงวดมกราคมถึงเมษายน 2570 กำลังถูกคำนวณใหม่ เมื่อ 23 ธันวาคม 2569 กพช. ให้ กกพ. ทบทวนอัตราที่ประกาศไว้ ซึ่งขึ้นค่า Ft ของโรงงานขนาดกลางและใหญ่จาก 16.23 เป็น 103.34 สตางค์ต่อหน่วย และทำให้ค่าไฟเฉลี่ยอยู่ที่ 4.73 บาทต่อหน่วยก่อน VAT คาดว่าอัตราใหม่จะประกาศภายในครึ่งแรกของเดือนมกราคม 2570',
        sections: [
          {
            heading: 'ล่าสุด: กพช. ให้คำนวณค่าไฟอุตสาหกรรมใหม่',
            body: [
              'การประชุมเมื่อ 23 ธันวาคม 2569 มีมติให้ กกพ. คำนวณค่า Ft งวด ม.ค.-เม.ย. 2570 ใหม่ด้วยราคาพลังงานปัจจุบัน หลังภาคอุตสาหกรรมกังวลเรื่องต้นทุน [กรุงเทพธุรกิจ](https://www.bangkokbiznews.com/economics/1265965) รายงานว่าอัตรามีแนวโน้มลดลงจาก 4.73 บาทต่อหน่วย และ [ไทยโพสต์](https://www.thaipost.net/economy-news/1133971/) รายงานว่าจะชัดเจนก่อนออกบิลเดือนมกราคม',
              'ณ วันที่ 2 มกราคม 2570 เรายังไม่พบตัวเลขใหม่จาก กกพ. ตัวเลขด้านล่างคืออัตราเดิมที่ประกาศเมื่อ 27 พฤศจิกายน ใช้เป็นกรณีสูงสำหรับวางงบไปก่อนได้',
              'ไม่ต้องรออัตราใหม่ก็รู้ได้ว่าโซลาร์ช่วยโรงงานคุณได้แค่ไหน [ส่งบิลค่าไฟ 1 ใบ รับรายงานประเมินฟรี](free-assessment)',
            ],
          },
          {
            heading: 'ค่า Ft และค่าไฟเฉลี่ย ม.ค.-เม.ย. 2570 ตามประกาศเดิม',
            body: [`กกพ. อนุมัติค่า Ft แบบสองอัตราเมื่อ 27 พฤศจิกายน 2569 ตาม [ข่าวของ กกพ.](${ERC}) และ [ประกาศของ MEA](${MEA}) ตัวเลขทั้งหมดยังไม่รวม VAT`],
            table: {
              head: ['ผู้ใช้ไฟ', 'ค่า Ft ก.ย.-ธ.ค. 2569', 'ค่า Ft ม.ค.-เม.ย. 2570', 'ค่าไฟเฉลี่ย ม.ค.-เม.ย. 2570'],
              rows: [
                ['โรงงาน กิจการขนาดกลางและใหญ่ และผู้ใช้ไฟประเภทอื่น', '16.23 สตางค์', '103.34 สตางค์', '4.73 บาทต่อหน่วย'],
                ['บ้าน กิจการขนาดเล็ก (ประเภทที่ 2) และสูบน้ำเพื่อการเกษตร', '16.23 สตางค์', '16.23 สตางค์', '3.86 บาทต่อหน่วย'],
              ],
            },
          },
          {
            heading: 'บิลค่าไฟโรงงานจะเพิ่มเท่าไร',
            body: ['คำนวณจากค่า Ft ที่เพิ่ม 0.8711 บาทต่อหน่วย โดยใช้ไฟเท่าเดิมและยังไม่รวม VAT จำนวนหน่วยที่ใช้ดูได้จากบิลของคุณ', 'ถ้าไม่ทราบจำนวนหน่วย ใช้ [เครื่องคำนวณ](solar-savings-calculator) ประมาณจากค่าไฟต่อเดือนได้'],
            table: {
              head: ['ใช้ไฟต่อเดือน', 'จ่ายเพิ่มต่อเดือน', 'จ่ายเพิ่มรวม 4 เดือน'],
              rows: [
                ['50,000 หน่วย', 'ประมาณ 43,600 บาท', 'ประมาณ 174,000 บาท'],
                ['100,000 หน่วย', 'ประมาณ 87,100 บาท', 'ประมาณ 348,000 บาท'],
                ['500,000 หน่วย', 'ประมาณ 436,000 บาท', 'ประมาณ 1.74 ล้านบาท'],
              ],
            },
          },
          {
            heading: 'ทำไมโรงงานจ่ายมากกว่าบ้าน',
            photo: ph(16, 8, 'หลังคาโรงงานผลิตภัณฑ์กระดาษในกรุงเทพมหานครที่ติดโซลาร์', 'A Bangkok paper-products plant roof with solar'),
            body: [`เมื่อ 13 พฤศจิกายน 2569 กพช. มีมติจัดสรรก๊าซจากอ่าวไทยซึ่งราคาถูกกว่าให้ผลิตไฟสำหรับบ้าน กิจการขนาดเล็ก และเกษตรกรก่อน ผู้ใช้ไฟกลุ่มอื่นจึงรับต้นทุนเชื้อเพลิงส่วนที่แพงกว่า ตามรายงานของ [The Nation](${NATION})`],
          },
          {
            heading: 'โซลาร์รูฟท็อปช่วยได้แค่ไหน',
            body: [
              'ไฟโซลาร์ทุกหน่วยที่ใช้ในโรงงานคือหน่วยที่ไม่ต้องซื้อจากการไฟฟ้า จึงไม่ต้องจ่ายทั้งค่าพลังงานและค่า Ft ของหน่วยนั้น เมื่อค่า Ft ขึ้น ไฟโซลาร์แต่ละหน่วยจึงมีค่ามากขึ้น',
              'โซลาร์ไม่ได้ลดทั้งบิล ค่าความต้องการพลังไฟฟ้าและไฟที่ใช้ตอนกลางคืนยังต้องจ่ายตามเดิม ดู [วิธีอ่านบิลโรงงาน](guides/how-to-read-your-factory-electricity-bill-for-solar)',
              'ใน [Private PPA](guides/private-ppa-complete-guide) ผู้ให้บริการลงทุนให้ และคุณจ่ายตามอัตราในสัญญา ถ้าสัญญาอ้างอิงค่าไฟของการไฟฟ้า ให้ตรวจว่าอัตราจะปรับตามค่า Ft อย่างไร ดู [ถ้าค่าไฟลดลง PPA ยังคุ้มไหม](guides/solar-ppa-if-electricity-tariff-falls)',
            ],
          },
          {
            heading: 'โรงงานควรทำอะไรตอนนี้',
            body: [],
            bullets: [
              'ดูจำนวนหน่วยในบิล แล้วคูณ 0.8711 เพื่อประมาณค่าใช้จ่ายที่เพิ่มในงบปี 2570',
              'ตรวจประเภทผู้ใช้ไฟในบิล ประเภทที่ 2 ยังใช้ค่า Ft อัตราเดิม',
              'ลดการใช้ไฟช่วงพีคและอุดจุดสูญเสีย ดู [7 วิธีลดค่าไฟโรงงาน](guides/7-ways-to-reduce-factory-electricity-cost)',
              'ประมาณขนาดโซลาร์ด้วย [เครื่องคำนวณ](solar-savings-calculator) หรือ [ส่งบิลเพื่อรับการประเมินฟรี](free-assessment)',
            ],
          },
          {
            heading: 'ค่าไฟเฉลี่ยย้อนหลัง ปี 2569',
            body: [`ค่าเฉลี่ยก่อน VAT งวด ก.ย.-ธ.ค. 2569 ประกาศไว้ที่ 3.95 บาท แล้วลดเป็น 3.86 บาทเพราะ กกพ. ปรับลดอัตราของบ้านอยู่อาศัย ไม่ใช่อัตราของโรงงาน ตามรายงานของ [ไทยรัฐ](${THAIRATH})`],
            table: {
              head: ['งวด', 'ค่าไฟเฉลี่ย (บาทต่อหน่วย)'],
              rows: [
                ['ม.ค.-เม.ย. 2569', '3.88'],
                ['พ.ค.-ส.ค. 2569', '3.95'],
                ['ก.ย.-ธ.ค. 2569', '3.86'],
                ['ม.ค.-เม.ย. 2570', '4.73 สำหรับโรงงานและกิจการขนาดกลางขึ้นไป (ประกาศเดิม กำลังคำนวณใหม่)'],
              ],
            },
          },
          { heading: 'ข้อสงวน', body: [reviewTh, 'ค่าไฟเฉลี่ยเป็นค่าเฉลี่ยของผู้ใช้ไฟทั้งกลุ่ม ค่าไฟจริงของโรงงานขึ้นกับประเภทผู้ใช้ไฟ แรงดัน และช่วงเวลาที่ใช้ไฟ'] },
        ],
        faq: [
          { q: 'ค่า Ft โรงงานงวด ม.ค.-เม.ย. 2570 เท่าไร', a: 'อัตราที่ประกาศเมื่อ 27 พฤศจิกายน 2569 คือ 103.34 สตางค์ต่อหน่วยก่อน VAT เพิ่มจาก 16.23 สตางค์ แต่ กพช. ให้ กกพ. คำนวณใหม่เมื่อ 23 ธันวาคม 2569 คาดว่าจะประกาศภายในครึ่งแรกของเดือนมกราคม 2570' },
          { q: 'ค่าไฟโรงงานขึ้นกี่บาทต่อหน่วย', a: 'ตามประกาศเดิม ค่า Ft เพิ่ม 0.8711 บาทต่อหน่วยก่อน VAT โรงงานที่ใช้ไฟเดือนละ 100,000 หน่วยจะจ่ายเพิ่มประมาณ 87,000 บาทต่อเดือน ตัวเลขนี้อาจเปลี่ยนเมื่อ กกพ. ประกาศอัตราใหม่' },
          { q: 'งวด พ.ค.-ส.ค. 2570 ค่าไฟจะเป็นเท่าไร', a: 'ณ วันที่ 2 มกราคม 2570 เรายังไม่พบการประกาศ กกพ. ทบทวนค่า Ft ทุกสี่เดือน' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'Thailand Factory Electricity Tariff 2027: Ft Under Review',
        description: 'Thailand’s factory tariff for Jan-Apr 2027 is being recalculated. The rate first announced: Ft of 103.34 satang and an average of THB 4.73 a unit. See the effect.',
        intro: 'Thailand’s factory electricity tariff for January to April 2027 is being recalculated. On 23 December 2026 the National Energy Policy Council told the regulator (ERC) to review the announced rate, which raised the Ft charge for medium and large factories from 16.23 to 103.34 satang per unit and put their average at THB 4.73 per unit before VAT. A new rate is expected in the first half of January 2027.',
        sections: [
          {
            heading: 'Latest: the industrial tariff is being recalculated',
            body: [
              'At its meeting on 23 December 2026 the council told the ERC to recalculate the Ft for January to April 2027 using current energy prices, after industry raised concerns about cost. [Krungthep Turakij](https://www.bangkokbiznews.com/economics/1265965) reports that the rate is likely to come down from THB 4.73 per unit, and [Thai Post](https://www.thaipost.net/economy-news/1133971/) reports that it should be clear before January bills go out (both in Thai).',
              'We had found no new figure from the ERC by 2 January 2027. The figures below are the rate announced on 27 November. You can use them as the high case in your budget for now.',
              'You do not need to wait for the new rate to see what solar could do for your factory. [Send one bill for a free assessment](free-assessment).',
            ],
          },
          {
            heading: 'Ft and average tariff for January to April 2027, as first announced',
            body: [`The Energy Regulatory Commission (ERC) approved two Ft rates on 27 November 2026, according to the [ERC news release](${ERC}) and the [MEA notice](${MEA}) (both in Thai). All figures are before VAT.`],
            table: {
              head: ['Customer', 'Ft, Sep-Dec 2026', 'Ft, Jan-Apr 2027', 'Average tariff, Jan-Apr 2027'],
              rows: [
                ['Factories, medium and large businesses, and other users', '16.23 satang', '103.34 satang', 'THB 4.73 per unit'],
                ['Homes, small businesses (type 2) and farm water pumping', '16.23 satang', '16.23 satang', 'THB 3.86 per unit'],
              ],
            },
          },
          {
            heading: 'How much more a factory will pay',
            body: ['This uses the Ft increase of THB 0.8711 per unit, with the same power use and before VAT. The number of units is on your bill.', 'If you do not know your units, the [calculator](solar-savings-calculator) can estimate them from your monthly bill.'],
            table: {
              head: ['Monthly use', 'Extra each month', 'Extra over 4 months'],
              rows: [
                ['50,000 units', 'about THB 43,600', 'about THB 174,000'],
                ['100,000 units', 'about THB 87,100', 'about THB 348,000'],
                ['500,000 units', 'about THB 436,000', 'about THB 1.74 million'],
              ],
            },
          },
          {
            heading: 'Why factories pay more than homes',
            photo: ph(16, 8, 'หลังคาโรงงานผลิตภัณฑ์กระดาษในกรุงเทพมหานครที่ติดโซลาร์', 'A Bangkok paper-products plant roof with solar'),
            body: [`On 13 November 2026 the National Energy Policy Council decided that cheaper gas from the Gulf of Thailand goes first to power for homes, small businesses and farm pumping. Other users carry more of the costlier fuel, as reported by [The Nation](${NATION}).`],
          },
          {
            heading: 'How much rooftop solar can help',
            body: [
              'Every unit of solar power used in the factory is a unit you do not buy from the grid, so you avoid both its energy charge and its Ft. When the Ft rises, each unit of solar is worth more.',
              'Solar does not cut the whole bill. Demand charges and night-time power still have to be paid. See [how to read a factory bill](guides/how-to-read-your-factory-electricity-bill-for-solar).',
              'In a [private PPA](guides/private-ppa-complete-guide) the provider funds the system and you pay the contract rate. If the contract follows the utility tariff, check how the rate moves with the Ft. See [is a PPA still worth it if prices fall?](guides/solar-ppa-if-electricity-tariff-falls)',
            ],
          },
          {
            heading: 'What factories should do now',
            body: [],
            bullets: [
              'Take the units on your bill and multiply by 0.8711 to estimate the extra cost in your 2027 budget',
              'Check the customer type on your bill. Type 2 stays on the old Ft rate',
              'Cut peak use and losses. See [7 ways to reduce factory electricity cost](guides/7-ways-to-reduce-factory-electricity-cost)',
              'Estimate a solar size with the [calculator](solar-savings-calculator), or [send your bill for a free assessment](free-assessment)',
            ],
          },
          {
            heading: 'Average tariffs in 2026',
            body: [`Averages before VAT. The September to December average was first set at THB 3.95. It fell to 3.86 because the ERC cut the rates for homes, not for factories, as reported by [Thairath (in Thai)](${THAIRATH}).`],
            table: {
              head: ['Period', 'Average tariff (THB per unit)'],
              rows: [
                ['Jan-Apr 2026', '3.88'],
                ['May-Aug 2026', '3.95'],
                ['Sep-Dec 2026', '3.86'],
                ['Jan-Apr 2027', '4.73 for factories and medium or large businesses (first announced, under review)'],
              ],
            },
          },
          { heading: 'Disclaimer', body: [reviewEn, 'The average tariff covers a whole group of users. Your own cost depends on customer type, voltage and when you use power.'] },
        ],
        faq: [
          { q: 'What is the Ft charge for factories in January to April 2027?', a: 'The rate announced on 27 November 2026 is 103.34 satang per unit before VAT, up from 16.23. On 23 December 2026 the ERC was told to recalculate it, and a new rate is expected in the first half of January 2027.' },
          { q: 'How much does electricity rise for Thai factories in 2027?', a: 'Under the rate first announced, the Ft adds THB 0.8711 per unit before VAT, or about THB 87,000 a month for a factory using 100,000 units. This may change when the ERC announces the new rate.' },
          { q: 'What will the tariff be for May to August 2027?', a: 'We had found no announcement by 2 January 2027. The ERC reviews the Ft every four months.' },
        ],
        cta: cta.en,
      },
    },
  },
  {
    slug: 'guide-ft-explainer',
    path: 'guides/ft-electricity-tariff-explained',
    kind: 'guide',
    published,
    updated,
    text: {
      th: {
        title: 'ค่า Ft มกราคม 2570 ของโรงงาน และค่า Ft คืออะไร',
        description: 'ค่า Ft มกราคม 2570 ของโรงงานกำลังคำนวณใหม่ ประกาศเดิมคือ 103.34 สตางค์ต่อหน่วย ดูอัตราล่าสุด วิธีคิดค่า Ft ในบิล และผลต่อโรงงาน',
        intro: 'ค่า Ft (ค่าไฟฟ้าผันแปรอัตโนมัติ) คือส่วนของค่าไฟที่ขึ้นลงตามต้นทุนเชื้อเพลิงและค่าซื้อไฟ กกพ. ทบทวนทุกสี่เดือน งวดมกราคมถึงเมษายน 2570 ประกาศไว้ที่ 103.34 สตางค์ต่อหน่วยสำหรับโรงงานขนาดกลางและใหญ่ และ 16.23 สตางค์สำหรับบ้านและกิจการขนาดเล็ก (ก่อน VAT) แต่ กกพ. กำลังคำนวณใหม่',
        sections: [
          {
            heading: 'ค่า Ft คืออะไร',
            body: ['อัตราค่าไฟฟ้าประกอบด้วยค่าไฟฟ้าฐานและค่า Ft ซึ่งปรับตามต้นทุนที่เปลี่ยนไป เช่น ราคาเชื้อเพลิงและค่าซื้อไฟฟ้า ค่า Ft จึงเป็นเหตุให้ค่าไฟต่อหน่วยขึ้นลงตามช่วงเวลา'],
          },
          {
            heading: 'ค่า Ft ล่าสุดของโรงงาน',
            body: [`ตาม [ประกาศของ MEA](${MEA}) ก่อน VAT ดูรายละเอียดที่ [ค่าไฟโรงงานงวดล่าสุด](guides/factory-electricity-tariff-thailand)`],
            table: {
              head: ['งวด', 'โรงงานขนาดกลางและใหญ่', 'บ้านและกิจการขนาดเล็ก'],
              rows: [
                ['ก.ย.-ธ.ค. 2569', '16.23 สตางค์', '16.23 สตางค์'],
                ['ม.ค.-เม.ย. 2570 (ประกาศเดิม กำลังคำนวณใหม่)', '103.34 สตางค์', '16.23 สตางค์'],
              ],
            },
          },
          {
            heading: 'วิธีคิดค่า Ft ในบิล',
            body: ['ค่า Ft = จำนวนหน่วยที่ใช้ × อัตรา Ft ตัวอย่าง: โรงงานใช้ไฟ 100,000 หน่วยต่อเดือน ค่า Ft งวด ม.ค.-เม.ย. 2570 ตามอัตราที่ประกาศเดิมคือ 100,000 × 1.0334 = 103,340 บาท จากเดิม 16,230 บาท เพิ่มขึ้น 87,110 บาทต่อเดือนก่อน VAT'],
          },
          {
            heading: 'ใครกำหนดและปรับเมื่อไร',
            body: ['คณะกรรมการกำกับกิจการพลังงาน (กกพ.) พิจารณาค่า Ft โดยทั่วไปทุกสี่เดือน คือช่วงมกราคมถึงเมษายน พฤษภาคมถึงสิงหาคม และกันยายนถึงธันวาคม'],
          },
          {
            heading: 'บิลของโรงงานอ่านอย่างไร',
            body: ['บิลของโรงงานมักแสดงค่าพลังงานไฟฟ้า ค่าความต้องการพลังไฟฟ้า ค่า Ft และภาษีมูลค่าเพิ่ม ควรดูค่าไฟต่อหน่วยเฉลี่ยจริงย้อนหลังหลายเดือน ไม่ใช่เดือนเดียว ดู [วิธีอ่านบิลค่าไฟโรงงาน](guides/how-to-read-your-factory-electricity-bill-for-solar)'],
          },
          {
            heading: 'ค่า Ft มีผลต่อโซลาร์อย่างไร',
            body: ['ไฟโซลาร์ที่ใช้ในโรงงานคือหน่วยที่ไม่ต้องซื้อจากการไฟฟ้า จึงไม่ต้องจ่ายค่า Ft ของหน่วยนั้น เมื่อค่า Ft ขึ้น ผลประหยัดจากโซลาร์ก็มากขึ้น และเมื่อค่า Ft ลง ผลประหยัดก็ลดลง ดู [ถ้าค่าไฟลดลง PPA ยังคุ้มไหม](guides/solar-ppa-if-electricity-tariff-falls)', 'ใน PPA อัตราค่าไฟจากโซลาร์เป็นไปตามสัญญา ส่วนไฟที่ยังซื้อจากการไฟฟ้ายังขึ้นลงตามค่า Ft ลองประมาณด้วย [เครื่องคำนวณโซลาร์](solar-savings-calculator)'],
          },
          {
            heading: 'โรงงานควรทำอะไร',
            body: [],
            bullets: ['[ส่งบิลค่าไฟ 1 ใบ รับรายงานประเมินโซลาร์ฟรี](free-assessment)', 'เก็บบิลย้อนหลังอย่างน้อย 12 เดือนเพื่อดูแนวโน้ม', 'ประเมินผลโซลาร์ด้วยหลายสมมติฐานของค่าไฟ ไม่ใช่ค่าเดียว', 'ติดตามประกาศ กกพ. เมื่อมีการปรับอัตรา'],
          },
          { heading: 'ข้อสงวน', body: [reviewTh] },
        ],
        faq: [
          { q: 'ค่า Ft งวด ม.ค.-เม.ย. 2570 เท่าไร', a: 'อัตราที่ประกาศเมื่อ 27 พฤศจิกายน 2569 คือ 103.34 สตางค์ต่อหน่วยสำหรับโรงงานขนาดกลางและใหญ่ และ 16.23 สตางค์สำหรับบ้าน กิจการขนาดเล็ก และสูบน้ำเพื่อการเกษตร (ก่อน VAT) กกพ. กำลังคำนวณใหม่ตามมติ กพช. เมื่อ 23 ธันวาคม 2569' },
          { q: 'ค่า Ft ปรับบ่อยแค่ไหน', a: 'โดยทั่วไปทบทวนทุกสี่เดือน ตรวจสอบประกาศล่าสุดจาก กกพ.' },
          { q: 'ติดโซลาร์แล้วค่า Ft หายไปหรือไม่', a: 'ไม่ ค่า Ft ยังมีผลกับไฟส่วนที่ซื้อจากการไฟฟ้า โซลาร์ลดปริมาณไฟที่ต้องซื้อ' },
        ],
        cta: cta.th,
      },
      en: {
        title: 'What Is the Ft Charge, and Why Do Factory Power Bills Change?',
        description: 'The Ft charge is the part of a Thai power bill that moves with fuel costs. The factory rate for Jan-Apr 2027 is being recalculated. See how it works on your bill.',
        intro: 'The Ft charge (automatic tariff adjustment) is the part of a Thai electricity bill that moves with fuel and power-purchase costs. The regulator reviews it every four months. For January to April 2027 it was set at 103.34 satang per unit for medium and large factories and 16.23 satang for homes and small businesses (before VAT), but the ERC is now recalculating it.',
        sections: [
          {
            heading: 'What Ft is',
            body: ['The electricity rate has a base tariff plus the Ft, which adjusts for changing costs such as fuel and power purchase costs. Ft is why the per-unit price rises and falls over time.'],
          },
          {
            heading: 'The latest Ft rate for factories',
            body: [`From the [MEA notice (in Thai)](${MEA}), before VAT. See the [latest factory tariff](guides/factory-electricity-tariff-thailand) for details.`],
            table: {
              head: ['Period', 'Medium and large factories', 'Homes and small businesses'],
              rows: [
                ['Sep-Dec 2026', '16.23 satang', '16.23 satang'],
                ['Jan-Apr 2027 (first announced, under review)', '103.34 satang', '16.23 satang'],
              ],
            },
          },
          {
            heading: 'How to work out the Ft on your bill',
            body: ['Ft charge = units used × Ft rate. For example, at the rate first announced for January to April 2027, a factory using 100,000 units a month pays 100,000 × 1.0334 = THB 103,340 in Ft. It paid THB 16,230 before, so the increase is THB 87,110 a month before VAT.'],
          },
          {
            heading: 'Who sets it, and when',
            body: ['The Energy Regulatory Commission (ERC) reviews Ft, generally every four months: January to April, May to August, and September to December.'],
          },
          {
            heading: 'Reading a factory bill',
            body: ['A factory bill typically shows the energy charge, the demand charge, the Ft and VAT. Look at the real average cost per unit over several months, not one month. See [how to read a factory bill](guides/how-to-read-your-factory-electricity-bill-for-solar).'],
          },
          {
            heading: 'How Ft affects solar',
            body: ['Solar power used in the factory is power you do not buy from the grid, so you pay no Ft on it. When the Ft rises, solar saves more. When it falls, solar saves less. See [what happens to a PPA if prices fall](guides/solar-ppa-if-electricity-tariff-falls).', 'Under a PPA the solar rate is set by the contract, while the grid power you still buy keeps moving with the Ft. Try the [solar calculator](solar-savings-calculator).'],
          },
          {
            heading: 'What a factory should do',
            body: [],
            bullets: ['[send one bill for a free solar assessment](free-assessment)', 'keep at least 12 months of bills to see the trend', 'test the solar case under several tariff assumptions, not one', 'follow ERC announcements when rates change'],
          },
          { heading: 'Disclaimer', body: [reviewEn] },
        ],
        faq: [
          { q: 'What is the Ft rate for January to April 2027?', a: 'The rates announced on 27 November 2026 are 103.34 satang per unit for medium and large factories, and 16.23 satang for homes, small businesses and farm water pumping (before VAT). The ERC is recalculating them after a council decision on 23 December 2026.' },
          { q: 'How often does Ft change?', a: 'It is generally reviewed every four months. Check the latest ERC announcement.' },
          { q: 'Does solar remove the Ft charge?', a: 'No. Ft still applies to the power you buy from the grid; solar reduces how much you buy.' },
        ],
        cta: cta.en,
      },
    },
  },
];
