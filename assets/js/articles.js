/* =========================================================
   ClinicHatyai — บทความ/ข่าวสารตัวอย่าง (Sample articles)
   หมายเหตุ: บทความด้านล่างเป็นเนื้อหาตัวอย่างสำหรับสาธิตเว็บไซต์
   ========================================================= */

/* ---- หมวดหมู่บทความ ---- */
const ARTICLE_CATS = [
  { id: 'tips',  emoji: '💡', color: '#ffab2e', th: 'เคล็ดลับสุขภาพ', en: 'Health Tips' },
  { id: 'news',  emoji: '📰', color: '#468dff', th: 'ข่าวสาร',        en: 'News' },
  { id: 'guide', emoji: '📖', color: '#2bb673', th: 'คู่มือใช้งาน',    en: 'Guides' }
];

/* ---- บทความตั้งต้น ---- */
const ARTICLES = [
  {
    id: 'art-choose-clinic-hatyai',
    slug: 'how-to-choose-clinic-hatyai',
    title: {
      th: 'วิธีเลือกคลินิกในหาดใหญ่ให้ปลอดภัยและคุ้มค่า',
      en: 'How to Choose a Safe and Worthwhile Clinic in Hat Yai'
    },
    excerpt: {
      th: 'เลือกคลินิกผิด เสียทั้งเงินและสุขภาพ บทความนี้รวม 6 ข้อที่ควรเช็คก่อนตัดสินใจเข้ารักษาที่คลินิกในหาดใหญ่',
      en: 'Choosing the wrong clinic costs both money and health. Here are 6 things to check before deciding on a clinic in Hat Yai.'
    },
    body: {
      th: '<p>ในหาดใหญ่มีคลินิกหลายร้อยแห่ง ครอบคลุมตั้งแต่ทันตกรรม ผิวหนัง ไปจนถึงคลินิกเฉพาะทาง การเลือกคลินิกที่เหมาะสมไม่ใช่แค่เรื่องราคา แต่ยังเกี่ยวกับความปลอดภัยและผลการรักษาในระยะยาว บทความนี้สรุปปัจจัยสำคัญที่คนหาดใหญ่ใช้ตัดสินใจเลือกคลินิก</p>'
        + '<h2>1. ตรวจสอบใบประกอบวิชาชีพและการขึ้นทะเบียน</h2>'
        + '<p>คลินิกที่ถูกต้องตามกฎหมายต้องขึ้นทะเบียนกับสำนักงานสาธารณสุขจังหวัด แพทย์ผู้รักษาควรมีใบประกอบวิชาชีพเวชกรรมที่ถูกต้อง สามารถเช็คชื่อแพทย์ผ่านเว็บไซต์แพทยสภาก่อนเข้ารับการรักษา โดยเฉพาะการรักษาที่ต้องใช้หัตถการ เช่น ฉีดฟิลเลอร์ หรือเลเซอร์</p>'
        + '<h2>2. อ่านรีวิวจากผู้ใช้จริง</h2>'
        + '<p>รีวิวจากผู้ใช้ที่ผ่านการยืนยันตัวตนช่วยให้เห็นภาพรวมก่อนตัดสินใจ ควรดูทั้งรีวิวคะแนนสูงและคะแนนต่ำ สังเกตรูปแบบที่คนพูดซ้ำๆ เช่น "หมอใจดี" หรือ "รอนาน" จะสะท้อนภาพคลินิกจริงมากกว่ารีวิวเดี่ยว</p>'
        + '<h2>3. ความสะอาดและมาตรฐานอุปกรณ์</h2>'
        + '<p>หากเป็นไปได้ ลองแวะดูคลินิกก่อนนัดจริง สังเกตความสะอาดของห้องตรวจ การฆ่าเชื้ออุปกรณ์ การจัดเก็บยา และความเป็นระเบียบของพนักงาน คลินิกที่ดูแลรายละเอียดเล็กๆ มักดูแลคนไข้ดีเช่นกัน</p>'
        + '<h2>4. ราคาที่โปร่งใส</h2>'
        + '<p>คลินิกที่น่าเชื่อถือมักแสดงราคาบริการอย่างชัดเจน ก่อนรักษาควรถามราคาทั้งหมดรวมค่ายา ค่าตรวจ ค่าหัตถการ เพื่อหลีกเลี่ยงค่าใช้จ่ายแฝง ระวังคลินิกที่โฆษณาราคาถูกผิดปกติ เพราะอาจมีค่าใช้จ่ายเพิ่มภายหลัง</p>'
        + '<h2>5. ทำเลและการเดินทาง</h2>'
        + '<p>หาดใหญ่มีย่านคลินิกหนาแน่นในหลายโซน เช่น นิพัทธ์อุทิศ คอหงส์ ควนลัง และใจกลางเมือง การเลือกคลินิกที่เดินทางสะดวกสำคัญโดยเฉพาะเมื่อต้องไปต่อเนื่องหลายครั้ง พิจารณาเรื่องที่จอดรถและเวลาเปิด-ปิดที่ตรงกับตารางของคุณ</p>'
        + '<h2>6. การติดต่อกลับและบริการหลังการรักษา</h2>'
        + '<p>คลินิกที่ดีไม่ทิ้งคนไข้หลังออกจากคลินิก สังเกตว่าทางคลินิกมีช่องทาง LINE หรือเบอร์ติดต่อให้สอบถามอาการได้หรือไม่ มีนัดตรวจซ้ำเพื่อติดตามผลหรือไม่ การดูแลต่อเนื่องเป็นสัญญาณของคลินิกที่ใส่ใจ</p>'
        + '<h2>สรุป</h2>'
        + '<p>การเลือกคลินิกในหาดใหญ่ที่ดีต้องดูทั้งความน่าเชื่อถือทางวิชาชีพ รีวิวผู้ใช้ ความสะอาด ความโปร่งใสของราคา ความสะดวกในการเดินทาง และบริการหลังการรักษา ใช้เวลาตัดสินใจให้นานพอก่อนเข้ารับการรักษา เพราะสุขภาพไม่มีโอกาสซ้อม</p>',
      en: '<p>Hat Yai has hundreds of clinics covering dental, dermatology, and many specialties. Choosing the right clinic is not just about price — it is about safety and long-term results. Here is a summary of factors that locals use when deciding.</p>'
        + '<h2>1. Check Professional License and Registration</h2>'
        + '<p>Legitimate clinics must register with the Provincial Public Health Office. Doctors should hold a valid medical license. You can verify a doctor through the Medical Council of Thailand website before any procedure, especially for injectables or laser treatments.</p>'
        + '<h2>2. Read Verified User Reviews</h2>'
        + '<p>Reviews from verified users give you the real picture. Look at both high and low ratings. Look for patterns mentioned repeatedly — these reflect reality more than single reviews.</p>'
        + '<h2>3. Cleanliness and Equipment Standards</h2>'
        + '<p>If possible, visit the clinic before your appointment. Check the cleanliness of examination rooms, equipment sterilization, medication storage, and staff organization.</p>'
        + '<h2>4. Transparent Pricing</h2>'
        + '<p>Trustworthy clinics display service prices clearly. Ask for the full cost including medication and procedure fees. Be cautious of clinics advertising unusually low prices.</p>'
        + '<h2>5. Location and Accessibility</h2>'
        + '<p>Hat Yai has clinic-dense areas like Nipat Uthit, Kho Hong, Khuan Lang, and the city center. Pick a location convenient for follow-up visits.</p>'
        + '<h2>6. Follow-up Care</h2>'
        + '<p>Good clinics do not abandon patients after the visit. Notice whether the clinic provides LINE or phone support for questions, and whether they schedule follow-up appointments.</p>'
        + '<h2>Summary</h2>'
        + '<p>Choosing a good clinic in Hat Yai requires looking at professional credibility, user reviews, cleanliness, pricing transparency, accessibility, and follow-up care. Take your time before committing — health does not get a second chance.</p>'
    },
    category: 'tips',
    tags: { th: ['เลือกคลินิก', 'คลินิกหาดใหญ่', 'สุขภาพ'], en: ['choose clinic', 'hatyai clinic', 'health'] },
    author: 'ทีมงาน ClinicHatyai',
    publishedAt: '2026-05-22',
    featured: true,
    views: 1842,
    seo: {
      focusKeyword: 'เลือกคลินิก หาดใหญ่',
      title: 'วิธีเลือกคลินิกในหาดใหญ่ให้ปลอดภัยและคุ้มค่า — 6 ข้อที่ต้องเช็ค',
      description: 'รวม 6 ข้อสำคัญที่ต้องเช็คก่อนเลือกคลินิกในหาดใหญ่ ตั้งแต่ใบประกอบวิชาชีพ รีวิวผู้ใช้จริง ความสะอาด ไปจนถึงบริการหลังการรักษา',
      keywords: ['เลือกคลินิก', 'คลินิกหาดใหญ่', 'คลินิกสงขลา'],
      tags: ['คลินิกที่ดี หาดใหญ่', 'คู่มือเลือกคลินิก']
    }
  },
  {
    id: 'art-skin-warning-signs',
    slug: 'when-to-see-dermatologist',
    title: {
      th: '5 สัญญาณเตือนที่ควรพบแพทย์ผิวหนังโดยด่วน',
      en: '5 Warning Signs You Should See a Dermatologist Soon'
    },
    excerpt: {
      th: 'อาการบางอย่างบนผิวอาจดูเล็กน้อย แต่จริงๆ เป็นสัญญาณของปัญหาที่ต้องรีบรักษา รวม 5 สัญญาณที่ห้ามมองข้าม',
      en: 'Some skin symptoms may look minor but signal problems requiring urgent care. Here are 5 signs you should not ignore.'
    },
    body: {
      th: '<p>ผิวหนังเป็นอวัยวะที่ใหญ่ที่สุดของร่างกายและสะท้อนสุขภาพภายในได้ดี อาการเล็กน้อยที่เราอาจมองว่าไม่สำคัญ บางครั้งเป็นสัญญาณเตือนของโรคที่ต้องรีบจัดการ บทความนี้รวม 5 อาการที่แพทย์ผิวหนังเตือนว่าควรรีบมาพบแพทย์</p>'
        + '<h2>1. ไฝที่เปลี่ยนรูปร่างหรือสี</h2>'
        + '<p>ไฝที่ขยายขนาด เปลี่ยนสี ขอบไม่เรียบ หรือมีเลือดออกอาจเป็นสัญญาณของมะเร็งผิวหนัง โดยเฉพาะในคนผิวขาว ใช้หลัก ABCDE ในการเช็ค: A (Asymmetry — ไม่สมมาตร), B (Border — ขอบไม่เรียบ), C (Color — หลายสี), D (Diameter — ใหญ่กว่า 6 มม.), E (Evolving — เปลี่ยนแปลง) หากมีข้อใดควรพบแพทย์ทันที</p>'
        + '<h2>2. สิวอักเสบรุนแรงไม่หาย</h2>'
        + '<p>สิวที่มีการอักเสบลึก เป็นซีสต์ หรือเป็นต่อเนื่องเกิน 6-8 สัปดาห์ทั้งที่รักษาเองแล้วไม่ดีขึ้น ควรพบแพทย์ผิวหนังเพื่อรักษาก่อนเกิดรอยแผลเป็นถาวร การปล่อยทิ้งไว้นานอาจส่งผลทั้งทางกายและจิตใจ</p>'
        + '<h2>3. ผื่นคันลามต่อเนื่อง</h2>'
        + '<p>ผื่นที่ลามไปทั่วร่างกาย คันรุนแรงจนรบกวนการนอน หรือมีอาการบวมร่วมด้วยอาจเป็นภูมิแพ้รุนแรง หรือโรคผิวหนังเรื้อรัง เช่น โรคสะเก็ดเงิน ที่ต้องการการวินิจฉัยเฉพาะทาง การซื้อยาทาเองอาจทำให้อาการแย่ลง</p>'
        + '<h2>4. ผมร่วงผิดปกติ</h2>'
        + '<p>ผมร่วงเป็นหย่อมๆ ผมบางลงอย่างรวดเร็ว หรือมีผมร่วงพร้อมหนังศีรษะอักเสบควรพบแพทย์ผิวหนัง สาเหตุอาจมาจากฮอร์โมน ความเครียด การติดเชื้อรา หรือปัญหาภูมิคุ้มกัน การรักษาตั้งแต่เนิ่นๆ ช่วยให้ผมกลับมาได้</p>'
        + '<h2>5. แผลที่ไม่หายเป็นเวลานาน</h2>'
        + '<p>แผลที่ไม่หายเกิน 2-3 สัปดาห์ มีเลือดออกซ้ำ หรือเป็นๆ หายๆ ในจุดเดิม อาจเป็นสัญญาณของมะเร็งผิวหนังหรือปัญหาการไหลเวียนเลือด อย่ารอให้อาการรุนแรงขึ้นก่อนพบแพทย์</p>'
        + '<h2>เมื่อไหร่ควรไปคลินิก</h2>'
        + '<p>หากมีอาการข้างต้น ไม่ต้องรอให้แย่ลง การปรึกษาแพทย์ผิวหนังเร็วช่วยให้รักษาง่ายและประหยัดกว่า ในหาดใหญ่มีคลินิกผิวหนังหลายแห่งที่มีแพทย์เฉพาะทาง สามารถค้นหาและจองคิวได้ผ่าน ClinicHatyai</p>',
      en: '<p>Skin is the largest organ of the body and reflects internal health well. Small symptoms we might dismiss can sometimes signal diseases that need urgent care. Here are 5 symptoms dermatologists warn require attention.</p>'
        + '<h2>1. Moles That Change Shape or Color</h2>'
        + '<p>Moles that grow, change color, have irregular borders, or bleed could signal skin cancer. Use the ABCDE rule: Asymmetry, Border, Color, Diameter (>6mm), Evolving. If any apply, see a doctor immediately.</p>'
        + '<h2>2. Severe Acne That Won\'t Heal</h2>'
        + '<p>Deeply inflamed cystic acne lasting more than 6-8 weeks despite self-treatment should be seen by a dermatologist before permanent scarring occurs.</p>'
        + '<h2>3. Spreading Itchy Rash</h2>'
        + '<p>Rashes that spread across the body, cause severe itching, or come with swelling could be severe allergies or chronic skin disease. Self-medication can worsen conditions.</p>'
        + '<h2>4. Abnormal Hair Loss</h2>'
        + '<p>Patchy hair loss, rapid thinning, or loss with scalp inflammation needs a dermatologist. Causes range from hormones to fungal infections to immune issues.</p>'
        + '<h2>5. Wounds That Don\'t Heal</h2>'
        + '<p>Wounds not healing in 2-3 weeks, with repeated bleeding, or recurring in the same spot could indicate skin cancer or circulation issues.</p>'
        + '<h2>When to Visit a Clinic</h2>'
        + '<p>If you have these symptoms, do not wait. Early dermatology consultation makes treatment easier and cheaper. Hat Yai has many specialty dermatology clinics — search and book through ClinicHatyai.</p>'
    },
    category: 'tips',
    tags: { th: ['แพทย์ผิวหนัง', 'อาการเตือน', 'สุขภาพผิว'], en: ['dermatologist', 'warning signs', 'skin health'] },
    author: 'ทีมงาน ClinicHatyai',
    publishedAt: '2026-05-15',
    featured: false,
    views: 928,
    seo: {
      focusKeyword: 'แพทย์ผิวหนัง หาดใหญ่',
      title: '5 สัญญาณที่ควรพบแพทย์ผิวหนังโดยด่วน — ห้ามมองข้าม',
      description: 'รวม 5 อาการบนผิวที่หากพบควรรีบไปพบแพทย์ผิวหนัง ตั้งแต่ไฝที่เปลี่ยนรูป สิวอักเสบรุนแรง ไปจนถึงแผลที่ไม่หาย',
      keywords: ['สัญญาณเตือนโรคผิวหนัง', 'แพทย์ผิวหนัง หาดใหญ่'],
      tags: ['ผิวหนัง สุขภาพ', 'ตรวจไฝ มะเร็งผิวหนัง']
    }
  },
  {
    id: 'art-guide-using-clinichatyai',
    slug: 'how-to-use-clinichatyai',
    title: {
      th: 'คู่มือใช้งาน ClinicHatyai: ค้นหาคลินิกใกล้คุณใน 3 ขั้นตอน',
      en: 'ClinicHatyai User Guide: Find a Clinic in 3 Easy Steps'
    },
    excerpt: {
      th: 'รวมวิธีใช้เว็บไซต์ ClinicHatyai ตั้งแต่ค้นหาคลินิก เทียบรีวิว ไปจนถึงจองคิวออนไลน์ ใช้ครั้งแรกก็ไม่งง',
      en: 'A complete guide to using ClinicHatyai — from searching clinics to comparing reviews to booking online. Easy for first-time users.'
    },
    body: {
      th: '<p>ClinicHatyai รวบรวมคลินิกในจังหวัดสงขลาและหาดใหญ่ไว้ในที่เดียว ช่วยให้คุณค้นหา เปรียบเทียบ และจองคิวได้ง่ายในเว็บเดียว บทความนี้แนะนำการใช้งานสำหรับผู้ใช้ใหม่</p>'
        + '<h2>ขั้นที่ 1: ค้นหาคลินิกตามที่คุณต้องการ</h2>'
        + '<p>ที่หน้าแรก คุณสามารถค้นหาได้ 2 แบบ คือเลือกจากหมวดหมู่คลินิก เช่น ผิวหนัง ทันตกรรม กระดูกและข้อ หรือพิมพ์อาการที่ต้องการรักษาในช่องค้นหา เช่น "สิว" "ปวดฟัน" ระบบจะจับคู่กับคลินิกที่เหมาะสมให้</p>'
        + '<p>ในหน้าค้นหาสามารถกรองเพิ่มได้ตามพื้นที่ (ใจกลางหาดใหญ่ คอหงส์ บ้านพรุ ฯลฯ) ระดับราคา คะแนนรีวิว และสถานะ "เปิดอยู่ตอนนี้" เพื่อหาคลินิกที่ตรงใจที่สุด</p>'
        + '<h2>ขั้นที่ 2: เปรียบเทียบรีวิวและข้อมูลคลินิก</h2>'
        + '<p>คลิกเข้าไปดูรายละเอียดแต่ละคลินิก คุณจะเห็น:</p>'
        + '<ul><li>คะแนนรีวิวเฉลี่ยและจำนวนรีวิวทั้งหมด</li><li>รีวิวล่าสุดจากผู้ใช้จริงที่ยืนยันอีเมลแล้ว</li><li>บริการที่คลินิกให้ พร้อมแท็กเฉพาะ</li><li>เวลาทำการ 7 วัน พร้อมไฮไลต์วันนี้</li><li>ที่อยู่และแผนที่ Google Maps</li><li>เบอร์โทรและ LINE สำหรับติดต่อโดยตรง</li></ul>'
        + '<p>คลินิกที่มีเครื่องหมายยืนยันตัวตน (✔) ได้รับการตรวจสอบข้อมูลโดยทีมงานแล้ว เพิ่มความมั่นใจในการเลือก</p>'
        + '<h2>ขั้นที่ 3: จองคิวออนไลน์</h2>'
        + '<p>ที่หน้ารายละเอียดคลินิก จะมีกล่องจองคิวที่ฝั่งขวา เพียงเลือกวันที่และเวลา กรอกชื่อกับเบอร์โทร แล้วกด "ยืนยันการจองคิว" ระบบจะเลือกเวลาให้เฉพาะวันที่คลินิกเปิดทำการ ไม่ต้องกังวลว่าจะจองตอนคลินิกปิด</p>'
        + '<p>หลังจองแล้ว คลินิกจะติดต่อกลับเพื่อยืนยันนัด หากต้องการเปลี่ยนแปลงสามารถโทรหรือ LINE ไปหาคลินิกได้โดยตรง</p>'
        + '<h2>ฟีเจอร์เสริมที่ควรรู้</h2>'
        + '<h3>การให้คะแนนและรีวิว</h3>'
        + '<p>หลังเข้ารับการรักษา คุณสามารถเขียนรีวิวให้คนอื่นได้ ต้องเข้าสู่ระบบด้วยอีเมลก่อน เพื่อให้รีวิวน่าเชื่อถือและไม่มีรีวิวปลอม</p>'
        + '<h3>สลับภาษาไทย-อังกฤษ</h3>'
        + '<p>บนแถบเมนูด้านบนมีปุ่มสลับภาษา TH/EN เหมาะสำหรับชาวต่างชาติที่อาศัยหรือมาท่องเที่ยวในหาดใหญ่</p>'
        + '<h3>เปิดดูแผนที่</h3>'
        + '<p>ในหน้าค้นหาคลินิก กดปุ่ม "แผนที่" จะเห็นหมุดคลินิกทั้งหมดบนแผนที่ คลิกหมุดเพื่อดูข้อมูลย่อ ช่วยหาคลินิกใกล้บ้านได้สะดวก</p>'
        + '<h2>หากต้องการความช่วยเหลือ</h2>'
        + '<p>หากมีปัญหาการใช้งานหรือมีข้อเสนอแนะ สามารถติดต่อทีมงานผ่านอีเมล hello@clinichatyai.com เรายินดีรับฟังทุกความคิดเห็นเพื่อพัฒนาเว็บให้ดียิ่งขึ้น</p>',
      en: '<p>ClinicHatyai brings together clinics across Songkhla province and Hat Yai. Search, compare, and book in one place. This guide is for new users.</p>'
        + '<h2>Step 1: Search for Clinics</h2>'
        + '<p>On the homepage you can search two ways: pick a category like Skin or Dental, or type a symptom in the search box like "acne" or "toothache". The system matches you with relevant clinics.</p>'
        + '<p>On the search page you can filter by area, price level, rating, and "open now" status.</p>'
        + '<h2>Step 2: Compare Reviews and Information</h2>'
        + '<p>Click any clinic to see:</p>'
        + '<ul><li>Average rating and total reviews</li><li>Recent reviews from email-verified users</li><li>Services offered with specialty tags</li><li>7-day opening hours with today highlighted</li><li>Address and Google Maps</li><li>Phone and LINE for direct contact</li></ul>'
        + '<p>Clinics with the verified badge (✔) have been checked by our team.</p>'
        + '<h2>Step 3: Book Online</h2>'
        + '<p>On the clinic detail page, the booking widget is on the right. Pick a date and time, enter your name and phone, then click "Confirm booking". The system only shows times when the clinic is open.</p>'
        + '<p>After booking, the clinic will contact you to confirm.</p>'
        + '<h2>Bonus Features</h2>'
        + '<h3>Reviews and Ratings</h3>'
        + '<p>After your visit, you can leave a review. You must sign in with email first to ensure trustworthy reviews without fakes.</p>'
        + '<h3>Switch Language TH/EN</h3>'
        + '<p>The top menu has a language toggle, useful for foreigners living in or visiting Hat Yai.</p>'
        + '<h3>Map View</h3>'
        + '<p>On the clinic search page, click the "Map" button to see all clinic pins on a map.</p>'
        + '<h2>Need Help?</h2>'
        + '<p>For issues or suggestions, contact us at hello@clinichatyai.com</p>'
    },
    category: 'guide',
    tags: { th: ['คู่มือใช้งาน', 'จองคิวออนไลน์', 'ค้นหาคลินิก'], en: ['user guide', 'online booking', 'find clinic'] },
    author: 'ทีมงาน ClinicHatyai',
    publishedAt: '2026-05-10',
    featured: false,
    views: 567,
    seo: {
      focusKeyword: 'จองคิวคลินิก หาดใหญ่',
      title: 'คู่มือใช้งาน ClinicHatyai — ค้นหาและจองคิวคลินิกใน 3 ขั้นตอน',
      description: 'แนะนำวิธีใช้เว็บไซต์ ClinicHatyai ค้นหาคลินิก เทียบรีวิว และจองคิวออนไลน์ในหาดใหญ่ ใช้ครั้งแรกก็ไม่งง',
      keywords: ['จองคิวคลินิก', 'ค้นหาคลินิก', 'ClinicHatyai คู่มือ'],
      tags: ['วิธีใช้เว็บคลินิก', 'จองคิวออนไลน์ หาดใหญ่']
    }
  }
];

/* แนบให้ window เพื่อให้ไฟล์อื่นเรียกใช้ได้ */
window.CH_ARTICLES = { ARTICLES: ARTICLES, ARTICLE_CATS: ARTICLE_CATS };
