/* =========================================================
   ClinicHatyai — ข้อมูลตัวอย่าง (Sample data)
   หมายเหตุ: ข้อมูลคลินิกด้านล่างเป็นตัวอย่างสำหรับสาธิตเว็บไซต์
   ========================================================= */

/* ---- หมวดหมู่คลินิก ---- */
const CATEGORIES = [
  { id: 'skin',    emoji: '🌸', color: 'var(--c-skin)',    th: 'ผิวหนัง & ความงาม', en: 'Skin & Aesthetic' },
  { id: 'dental',  emoji: '🦷', color: 'var(--c-dental)',  th: 'ทันตกรรม',          en: 'Dental' },
  { id: 'general', emoji: '🩺', color: 'var(--c-general)', th: 'คลินิกเวชกรรมทั่วไป', en: 'General Practice' },
  { id: 'ortho',   emoji: '🦴', color: 'var(--c-ortho)',   th: 'กระดูกและข้อ',      en: 'Orthopedic' },
  { id: 'kids',    emoji: '🧸', color: 'var(--c-kids)',    th: 'กุมารเวช (เด็ก)',   en: 'Pediatric' },
  { id: 'eye',     emoji: '👁️', color: 'var(--c-eye)',     th: 'จักษุ (ตา)',        en: 'Eye Care' },
  { id: 'obgyn',   emoji: '🤰', color: 'var(--c-obgyn)',   th: 'สูตินรีเวช',        en: 'Women & OB-GYN' },
  { id: 'ent',     emoji: '👂', color: 'var(--c-ent)',     th: 'หู คอ จมูก',        en: 'ENT' },
  { id: 'physio',  emoji: '🧘', color: 'var(--c-physio)',  th: 'กายภาพบำบัด',       en: 'Physiotherapy' },
  { id: 'thai',    emoji: '🌿', color: 'var(--c-thai)',    th: 'แพทย์แผนไทย',       en: 'Thai Medicine' },
  { id: 'mind',    emoji: '🧠', color: 'var(--c-mind)',    th: 'สุขภาพจิต',         en: 'Mental Health' },
  { id: 'lab',     emoji: '🔬', color: 'var(--c-lab)',     th: 'แล็บ & ตรวจสุขภาพ', en: 'Lab & Checkup' }
];

/* ---- พื้นที่ในจังหวัดสงขลา ---- */
const AREAS = [
  { id: 'center',   th: 'ใจกลางหาดใหญ่', en: 'Hatyai City Center' },
  { id: 'nipat',    th: 'นิพัทธ์อุทิศ',   en: 'Nipat Uthit' },
  { id: 'khohong',  th: 'คอหงส์',         en: 'Kho Hong' },
  { id: 'khuanlang',th: 'ควนลัง',         en: 'Khuan Lang' },
  { id: 'banphru',  th: 'บ้านพรุ',        en: 'Ban Phru' },
  { id: 'klongrian',th: 'คลองเรียน',      en: 'Khlong Rian' }
];

/* ---- เวลาเปิด-ปิด (index 0 = จันทร์ ... 6 = อาทิตย์) ---- */
const HRS = {
  weekday6to8:  [['09:00','20:00'],['09:00','20:00'],['09:00','20:00'],['09:00','20:00'],['09:00','20:00'],['09:00','18:00'],null],
  daily10to8:   [['10:00','20:00'],['10:00','20:00'],['10:00','20:00'],['10:00','20:00'],['10:00','20:00'],['10:00','20:00'],['10:00','18:00']],
  clinic9to7:   [['09:00','19:00'],['09:00','19:00'],['09:00','19:00'],['09:00','19:00'],['09:00','19:00'],['09:00','17:00'],['09:00','12:00']],
  evening:      [['16:00','21:00'],['16:00','21:00'],['16:00','21:00'],['16:00','21:00'],['16:00','21:00'],['10:00','21:00'],['10:00','19:00']],
  labEarly:     [['07:00','17:00'],['07:00','17:00'],['07:00','17:00'],['07:00','17:00'],['07:00','17:00'],['07:00','15:00'],['07:00','12:00']]
};

/* ---- รายการคลินิก (ข้อมูลตัวอย่าง) ---- */
const CLINICS = [
  {
    id: 'glow-skin',
    name: { th: 'เดอะ กลอว์ สกิน คลินิก', en: 'The Glow Skin Clinic' },
    category: 'skin', area: 'center',
    rating: 4.9, reviews: 412, price: 3,
    verified: true, promoted: true, adRank: 1,
    seo: {
      focusKeyword: 'คลินิกผิวหนัง หาดใหญ่',
      title: 'เดอะ กลอว์ สกิน คลินิก — คลินิกผิวหนัง หาดใหญ่ โดยแพทย์เฉพาะทาง',
      description: 'คลินิกผิวหนังและความงามครบวงจรในหาดใหญ่ ดูแลสิว เลเซอร์ ฟิลเลอร์ โดยแพทย์เฉพาะทางผิวหนัง จองคิวออนไลน์ได้ทันที',
      keywords: ['รักษาสิว หาดใหญ่', 'เลเซอร์หน้าใส', 'ฉีดฟิลเลอร์ หาดใหญ่'],
      tags: ['คลินิกความงามหาดใหญ่', 'ดูแลผิวหน้า หาดใหญ่']
    },
    lat: 7.0079, lng: 100.4731,
    phone: '074-000-101', line: '@glowskin',
    address: { th: '88 ถนนนิพัทธ์อุทิศ 3 ต.หาดใหญ่ อ.หาดใหญ่ จ.สงขลา 90110',
               en: '88 Nipat Uthit 3 Rd, Hat Yai, Songkhla 90110' },
    hours: HRS.daily10to8,
    tags: { th: ['เลเซอร์', 'ดูแลสิว', 'ฉีดฟิลเลอร์'], en: ['Laser', 'Acne Care', 'Filler'] },
    about: { th: 'คลินิกผิวหนังและความงามครบวงจร ดูแลโดยแพทย์เฉพาะทางผิวหนัง พร้อมเทคโนโลยีเลเซอร์รุ่นใหม่ บรรยากาศผ่อนคลายใจกลางเมืองหาดใหญ่',
             en: 'A full-service skin and aesthetic clinic led by board-certified dermatologists, featuring the latest laser technology in a relaxing setting in central Hat Yai.' },
    services: {
      th: ['ปรึกษาปัญหาผิวกับแพทย์', 'รักษาสิว & รอยสิว', 'เลเซอร์หน้าใส', 'ฉีดฟิลเลอร์ & โบทอกซ์', 'ทรีตเมนต์ลดริ้วรอย', 'กำจัดขนถาวร'],
      en: ['Dermatologist consultation', 'Acne & scar treatment', 'Brightening laser', 'Filler & Botox', 'Anti-wrinkle treatment', 'Permanent hair removal']
    },
    reviewsList: [
      { name: 'ปนัดดา ส.', rating: 5, date: '2026-05-10', th: 'หมอใจดีมาก อธิบายละเอียด รักษาสิวหายจริง บรรยากาศร้านสวยสะอาด', en: 'The doctor was very kind and thorough. My acne genuinely cleared up. Beautiful, clean clinic.' },
      { name: 'Jirayu T.', rating: 5, date: '2026-04-22', th: 'จองคิวผ่านเว็บง่ายมาก ไม่ต้องรอนาน ประทับใจครับ', en: 'Booking through the website was so easy and there was barely any wait. Impressed.' },
      { name: 'โปรโมชั่นสุดคุ้ม', rating: 5, date: '2026-05-18', th: 'ลดราคา 70% สนใจทักไลน์ @beautypromo รับส่วนลดด่วน คลิกเลย!!', en: 'Get 70% off — add LINE @beautypromo for a special discount, click now!!' }
    ]
  },
  {
    id: 'smile-plus',
    name: { th: 'สไมล์ พลัส ทันตกรรม', en: 'Smile Plus Dental' },
    category: 'dental', area: 'nipat',
    rating: 4.8, reviews: 326, price: 2,
    verified: true, promoted: true, adRank: 1,
    lat: 7.0094, lng: 100.4708,
    phone: '074-000-202', line: '@smileplus',
    address: { th: '120 ถนนเสน่หานุสรณ์ ต.หาดใหญ่ อ.หาดใหญ่ จ.สงขลา 90110',
               en: '120 Sanehanusorn Rd, Hat Yai, Songkhla 90110' },
    hours: HRS.weekday6to8,
    tags: { th: ['จัดฟัน', 'ขูดหินปูน', 'รากฟันเทียม'], en: ['Braces', 'Scaling', 'Implants'] },
    about: { th: 'คลินิกทันตกรรมทันสมัย ให้บริการครบทุกช่วงวัย ทีมทันตแพทย์เฉพาะทาง เครื่องมือปลอดเชื้อมาตรฐาน พร้อมระบบผ่อนค่าจัดฟัน',
             en: 'A modern dental clinic for all ages with specialist dentists, fully sterilized equipment, and flexible braces payment plans.' },
    services: {
      th: ['ตรวจสุขภาพฟัน', 'ขูดหินปูน & ขัดฟัน', 'อุดฟัน & ถอนฟัน', 'จัดฟันโลหะ & ใส', 'รากฟันเทียม', 'ฟอกสีฟัน'],
      en: ['Dental check-up', 'Scaling & polishing', 'Filling & extraction', 'Metal & clear braces', 'Dental implants', 'Teeth whitening']
    },
    reviewsList: [
      { name: 'กิตติพงษ์ ว.', rating: 5, date: '2026-05-05', th: 'จัดฟันที่นี่มา 1 ปี หมอดูแลดีมาก นัดตรงเวลา ราคาคุ้ม', en: 'Been doing braces here for a year. The dentist is great, appointments on time, good value.' },
      { name: 'Nutcha P.', rating: 4, date: '2026-03-18', th: 'ขูดหินปูนละเอียดดี แต่วันเสาร์คนเยอะหน่อย แนะนำให้จองล่วงหน้า', en: 'Thorough scaling, but Saturdays are busy — book ahead.' }
    ]
  },
  {
    id: 'hatyai-care',
    name: { th: 'หาดใหญ่ แคร์ คลินิกเวชกรรม', en: 'Hatyai Care Medical Clinic' },
    category: 'general', area: 'khohong',
    rating: 4.7, reviews: 289, price: 1,
    verified: true, promoted: false,
    lat: 7.0191, lng: 100.5004,
    phone: '074-000-303', line: '@hatyaicare',
    address: { th: '45 ถนนกาญจนวนิช ต.คอหงส์ อ.หาดใหญ่ จ.สงขลา 90110',
               en: '45 Kanchanawanit Rd, Kho Hong, Hat Yai, Songkhla 90110' },
    hours: HRS.clinic9to7,
    tags: { th: ['ตรวจทั่วไป', 'ทำแผล', 'วัคซีน'], en: ['General check', 'Wound care', 'Vaccines'] },
    about: { th: 'คลินิกเวชกรรมใกล้บ้าน ดูแลอาการเจ็บป่วยทั่วไป โดยแพทย์ผู้มีประสบการณ์ ราคาเป็นกันเอง เหมาะกับครอบครัวและนักศึกษา',
             en: 'A friendly neighbourhood medical clinic for everyday illnesses, run by experienced doctors at affordable prices — ideal for families and students.' },
    services: {
      th: ['ตรวจรักษาโรคทั่วไป', 'ทำแผล & เย็บแผล', 'ฉีดวัคซีนผู้ใหญ่', 'ใบรับรองแพทย์', 'ตรวจสุขภาพเบื้องต้น', 'ให้น้ำเกลือ'],
      en: ['General illness treatment', 'Wound care & suturing', 'Adult vaccinations', 'Medical certificates', 'Basic health screening', 'IV fluids']
    },
    reviewsList: [
      { name: 'อารยา ค.', rating: 5, date: '2026-05-12', th: 'หมอใจเย็น ตรวจละเอียด ราคาไม่แพง เป็นคลินิกประจำของครอบครัวเลย', en: 'Patient doctor, thorough exam, not expensive. Our family clinic now.' },
      { name: 'Somchai R.', rating: 4, date: '2026-04-02', th: 'สะดวก ใกล้มอ. ขอใบรับรองแพทย์ได้เร็วดี', en: 'Convenient, near the university. Quick to get a medical certificate.' }
    ]
  },
  {
    id: 'bonewell',
    name: { th: 'โบนเวลล์ คลินิกกระดูกและข้อ', en: 'BoneWell Orthopedic Clinic' },
    category: 'ortho', area: 'khuanlang',
    rating: 4.6, reviews: 154, price: 2,
    verified: true, promoted: false,
    lat: 6.9712, lng: 100.4158,
    phone: '074-000-404', line: '@bonewell',
    address: { th: '210 ถนนสนามบินพาณิชย์ ต.ควนลัง อ.หาดใหญ่ จ.สงขลา 90110',
               en: '210 Sanambin Phanit Rd, Khuan Lang, Hat Yai, Songkhla 90110' },
    hours: HRS.clinic9to7,
    tags: { th: ['ปวดข้อ', 'เอกซเรย์', 'เวชศาสตร์ฟื้นฟู'], en: ['Joint pain', 'X-ray', 'Rehab'] },
    about: { th: 'คลินิกเฉพาะทางกระดูกและข้อ ดูแลอาการปวดหลัง ปวดเข่า ข้อเสื่อม และการบาดเจ็บจากการเล่นกีฬา มีบริการเอกซเรย์ในคลินิก',
             en: 'A specialist orthopedic clinic for back pain, knee pain, joint degeneration and sports injuries, with on-site X-ray service.' },
    services: {
      th: ['ตรวจวินิจฉัยกระดูก & ข้อ', 'เอกซเรย์ในคลินิก', 'ฉีดยาข้อเข่า', 'รักษาอาการปวดหลัง', 'ดูแลการบาดเจ็บจากกีฬา', 'เฝือก & อุปกรณ์พยุง'],
      en: ['Bone & joint diagnosis', 'On-site X-ray', 'Knee injection', 'Back pain treatment', 'Sports injury care', 'Casts & braces']
    },
    reviewsList: [
      { name: 'วิชัย ต.', rating: 5, date: '2026-04-28', th: 'ปวดเข่ามานาน มาที่นี่หมออธิบายดี รักษาตรงจุด ดีขึ้นมาก', en: 'Long-term knee pain — the doctor explained well and treated the right spot. Much better.' },
      { name: 'Praewa S.', rating: 4, date: '2026-02-14', th: 'มีเอกซเรย์ในที่เดียวสะดวกดี รอคิวนิดหน่อยช่วงเย็น', en: 'On-site X-ray is convenient. A short wait in the evenings.' },
      { name: 'ผิดหวังมาก', rating: 1, date: '2026-05-19', th: 'แย่มากกกกกกกกก', en: 'soooooo bad' }
    ]
  },
  {
    id: 'little-star',
    name: { th: 'ลิตเติ้ล สตาร์ คลินิกเด็ก', en: 'Little Star Children\'s Clinic' },
    category: 'kids', area: 'khohong',
    rating: 4.9, reviews: 233, price: 2,
    verified: true, promoted: true, adRank: 1,
    lat: 7.0168, lng: 100.4958,
    phone: '074-000-505', line: '@littlestar',
    address: { th: '17 ซอยปุณณกัณฑ์ ต.คอหงส์ อ.หาดใหญ่ จ.สงขลา 90110',
               en: '17 Soi Punnakan, Kho Hong, Hat Yai, Songkhla 90110' },
    hours: HRS.evening,
    tags: { th: ['วัคซีนเด็ก', 'พัฒนาการ', 'ตรวจสุขภาพเด็ก'], en: ['Child vaccines', 'Development', 'Well-child'] },
    about: { th: 'คลินิกกุมารเวชโดยกุมารแพทย์เฉพาะทาง บรรยากาศเป็นมิตรกับเด็ก มีมุมเล่นและของเล่น เปิดถึงค่ำเพื่อความสะดวกของผู้ปกครอง',
             en: 'A pediatric clinic with specialist pediatricians and a child-friendly atmosphere with a play corner — open late for parents\' convenience.' },
    services: {
      th: ['ตรวจสุขภาพเด็ก', 'ฉีดวัคซีนตามวัย', 'ประเมินพัฒนาการ', 'รักษาไข้หวัด & ภูมิแพ้', 'ให้คำปรึกษาโภชนาการ', 'ตรวจก่อนเข้าเรียน'],
      en: ['Well-child check-up', 'Age-appropriate vaccines', 'Development assessment', 'Cold & allergy treatment', 'Nutrition counselling', 'Pre-school screening']
    },
    reviewsList: [
      { name: 'มนัสนันท์ พ.', rating: 5, date: '2026-05-15', th: 'หมอเด็กใจดีมาก ลูกไม่กลัวเลย มีของเล่นให้รอ ประทับใจสุดๆ', en: 'The pediatrician is so kind, my child wasn\'t scared at all. Toys while waiting. Loved it.' },
      { name: 'Kanokwan L.', rating: 5, date: '2026-03-30', th: 'เปิดถึงค่ำดีมากสำหรับคนทำงาน พาลูกมาฉีดวัคซีนสะดวก', en: 'Open late is great for working parents. Easy to bring my child for vaccines.' }
    ]
  },
  {
    id: 'visual-eye',
    name: { th: 'วิช่วล อาย เซ็นเตอร์', en: 'Visual Eye Center' },
    category: 'eye', area: 'center',
    rating: 4.7, reviews: 178, price: 2,
    verified: true, promoted: false,
    lat: 7.0102, lng: 100.4756,
    phone: '074-000-606', line: '@visualeye',
    address: { th: '9 ถนนประชาธิปัตย์ ต.หาดใหญ่ อ.หาดใหญ่ จ.สงขลา 90110',
               en: '9 Prachathipat Rd, Hat Yai, Songkhla 90110' },
    hours: HRS.daily10to8,
    tags: { th: ['วัดสายตา', 'ตาแห้ง', 'ต้อกระจก'], en: ['Eye exam', 'Dry eye', 'Cataract'] },
    about: { th: 'ศูนย์ดูแลสุขภาพตาครบวงจร ตรวจวัดสายตาด้วยเครื่องมือดิจิทัล ดูแลอาการตาแห้ง ต้อ และโรคตาทั่วไปโดยจักษุแพทย์',
             en: 'A complete eye-care center with digital vision testing, treating dry eye, cataracts and common eye conditions with ophthalmologists.' },
    services: {
      th: ['ตรวจวัดสายตาดิจิทัล', 'ตรวจคัดกรองต้อหิน & ต้อกระจก', 'รักษาอาการตาแห้ง', 'ตรวจจอประสาทตา', 'ตัดแว่น & คอนแทคเลนส์', 'ตรวจตาเด็ก'],
      en: ['Digital vision test', 'Glaucoma & cataract screening', 'Dry eye treatment', 'Retina examination', 'Glasses & contact lenses', 'Children\'s eye exam']
    },
    reviewsList: [
      { name: 'ธีรเดช อ.', rating: 5, date: '2026-04-19', th: 'เครื่องมือทันสมัย ตรวจละเอียด ตัดแว่นได้ในที่เดียว', en: 'Modern equipment, thorough exam, and you can get glasses in one place.' },
      { name: 'Suda M.', rating: 4, date: '2026-01-27', th: 'หมอใจดี อธิบายเรื่องตาแห้งเข้าใจง่าย', en: 'Kind doctor, explained dry eye in an easy-to-understand way.' }
    ]
  },
  {
    id: 'promise-women',
    name: { th: 'พรอมิส คลินิกสูตินรีเวช', en: 'Promise Women\'s Clinic' },
    category: 'obgyn', area: 'center',
    rating: 4.8, reviews: 201, price: 2,
    verified: true, promoted: false,
    lat: 7.0051, lng: 100.4789,
    phone: '074-000-707', line: '@promisewomen',
    address: { th: '64 ถนนศุภสารรังสรรค์ ต.หาดใหญ่ อ.หาดใหญ่ จ.สงขลา 90110',
               en: '64 Supasarnrangsan Rd, Hat Yai, Songkhla 90110' },
    hours: HRS.clinic9to7,
    tags: { th: ['ฝากครรภ์', 'ตรวจภายใน', 'อัลตราซาวด์'], en: ['Antenatal', 'Pap smear', 'Ultrasound'] },
    about: { th: 'คลินิกสูตินรีเวชดูแลสุขภาพผู้หญิงทุกช่วงวัย ตั้งแต่ตรวจภายใน ฝากครรภ์ ไปจนถึงวางแผนครอบครัว ด้วยความเป็นส่วนตัวและอบอุ่น',
             en: 'An OB-GYN clinic caring for women of all ages — from gynecological exams and antenatal care to family planning — with privacy and warmth.' },
    services: {
      th: ['ตรวจภายใน & คัดกรองมะเร็งปากมดลูก', 'ฝากครรภ์ & อัลตราซาวด์', 'วางแผนครอบครัว', 'ตรวจฮอร์โมน', 'ฉีดวัคซีน HPV', 'ปรึกษาวัยทอง'],
      en: ['Pelvic exam & Pap smear', 'Antenatal care & ultrasound', 'Family planning', 'Hormone testing', 'HPV vaccination', 'Menopause counselling']
    },
    reviewsList: [
      { name: 'ชนิกานต์ ร.', rating: 5, date: '2026-05-08', th: 'คุณหมอผู้หญิง พูดจาดี ทำให้รู้สึกสบายใจ ฝากครรภ์ที่นี่ตลอด', en: 'A female doctor who is kind and puts you at ease. Doing all my antenatal care here.' },
      { name: ' Orawan K.', rating: 5, date: '2026-03-11', th: 'เป็นส่วนตัวดี ไม่ต้องรอนาน นัดผ่านไลน์สะดวก', en: 'Very private, short wait, easy to book via LINE.' }
    ]
  },
  {
    id: 'clear-ent',
    name: { th: 'เคลียร์ หู คอ จมูก คลินิก', en: 'Clear ENT Clinic' },
    category: 'ent', area: 'nipat',
    rating: 4.5, reviews: 96, price: 2,
    verified: false, promoted: false,
    lat: 7.0107, lng: 100.4699,
    phone: '074-000-808', line: '@clearent',
    address: { th: '33 ถนนนิพัทธ์อุทิศ 1 ต.หาดใหญ่ อ.หาดใหญ่ จ.สงขลา 90110',
               en: '33 Nipat Uthit 1 Rd, Hat Yai, Songkhla 90110' },
    hours: HRS.evening,
    tags: { th: ['ภูมิแพ้', 'ไซนัส', 'ส่องกล้อง'], en: ['Allergy', 'Sinus', 'Endoscopy'] },
    about: { th: 'คลินิกเฉพาะทางหู คอ จมูก ดูแลอาการภูมิแพ้ ไซนัสอักเสบ น้ำมูกเรื้อรัง และปัญหาการได้ยิน โดยแพทย์เฉพาะทาง',
             en: 'An ENT specialist clinic treating allergies, sinusitis, chronic congestion and hearing problems with specialist doctors.' },
    services: {
      th: ['ตรวจรักษาภูมิแพ้จมูก', 'รักษาไซนัสอักเสบ', 'ส่องกล้องโพรงจมูก', 'ตรวจการได้ยิน', 'ล้างจมูก & พ่นยา', 'รักษาอาการเวียนศีรษะ'],
      en: ['Nasal allergy treatment', 'Sinusitis treatment', 'Nasal endoscopy', 'Hearing test', 'Nasal irrigation & nebulizer', 'Vertigo treatment']
    },
    reviewsList: [
      { name: 'พิชญา น.', rating: 5, date: '2026-04-09', th: 'ภูมิแพ้เรื้อรังดีขึ้นมากหลังมารักษาที่นี่ หมอละเอียด', en: 'My chronic allergies improved a lot after coming here. Thorough doctor.' },
      { name: 'Tanan W.', rating: 4, date: '2026-02-25', th: 'รักษาดี แต่ที่จอดรถน้อยไปนิด', en: 'Good treatment, but parking is a bit limited.' },
      { name: 'คลินิกแนะนำ', rating: 5, date: '2026-05-17', th: 'บริการดีมาก สนใจโปรโมชั่นโทร 0891234567 ปรึกษาฟรีทุกวัน', en: 'Great service! For promotions call 0891234567, free consultation every day.' }
    ]
  },
  {
    id: 'rehabpro',
    name: { th: 'รีแฮบ โปร กายภาพบำบัด', en: 'RehabPro Physiotherapy' },
    category: 'physio', area: 'khohong',
    rating: 4.8, reviews: 142, price: 2,
    verified: true, promoted: false,
    lat: 7.0205, lng: 100.4986,
    phone: '074-000-909', line: '@rehabpro',
    address: { th: '5 ถนนปุณณกัณฑ์ ต.คอหงส์ อ.หาดใหญ่ จ.สงขลา 90110',
               en: '5 Punnakan Rd, Kho Hong, Hat Yai, Songkhla 90110' },
    hours: HRS.clinic9to7,
    tags: { th: ['ออฟฟิศซินโดรม', 'ฟื้นฟูกล้ามเนื้อ', 'ดึงหลัง'], en: ['Office syndrome', 'Muscle rehab', 'Traction'] },
    about: { th: 'คลินิกกายภาพบำบัดโดยนักกายภาพวิชาชีพ ดูแลออฟฟิศซินโดรม อาการปวดคอบ่าไหล่ และการฟื้นฟูหลังบาดเจ็บ ด้วยโปรแกรมเฉพาะบุคคล',
             en: 'A physiotherapy clinic with licensed physiotherapists treating office syndrome, neck and shoulder pain, and post-injury rehab with personalized programs.' },
    services: {
      th: ['ประเมินอาการโดยนักกายภาพ', 'รักษาออฟฟิศซินโดรม', 'อัลตราซาวด์บำบัด', 'ดึงหลัง & ดึงคอ', 'ฟื้นฟูหลังผ่าตัด', 'โปรแกรมออกกำลังกายเฉพาะบุคคล'],
      en: ['Physiotherapist assessment', 'Office syndrome treatment', 'Ultrasound therapy', 'Back & neck traction', 'Post-surgery rehab', 'Personalized exercise program']
    },
    reviewsList: [
      { name: 'ศุภชัย ม.', rating: 5, date: '2026-05-02', th: 'ปวดคอบ่าจากทำงานคอม มารักษา 5 ครั้งดีขึ้นเยอะมาก', en: 'Neck and shoulder pain from computer work — 5 sessions and much better.' },
      { name: 'Benjamas P.', rating: 5, date: '2026-03-22', th: 'นักกายภาพใส่ใจ สอนท่าออกกำลังกายให้ทำเองที่บ้านด้วย', en: 'Attentive physiotherapist who also taught me home exercises.' }
    ]
  },
  {
    id: 'baan-sukjai',
    name: { th: 'บ้านสุขใจ แพทย์แผนไทย', en: 'Baan Sukjai Thai Medicine' },
    category: 'thai', area: 'banphru',
    rating: 4.6, reviews: 88, price: 1,
    verified: false, promoted: false,
    lat: 6.9211, lng: 100.4712,
    phone: '074-001-010', line: '@baansukjai',
    address: { th: '78 ถนนเพชรเกษม ต.บ้านพรุ อ.หาดใหญ่ จ.สงขลา 90250',
               en: '78 Phetkasem Rd, Ban Phru, Hat Yai, Songkhla 90250' },
    hours: HRS.daily10to8,
    tags: { th: ['นวดแผนไทย', 'ประคบสมุนไพร', 'นวดรักษา'], en: ['Thai massage', 'Herbal compress', 'Therapeutic'] },
    about: { th: 'คลินิกแพทย์แผนไทยประยุกต์ ให้บริการนวดรักษา ประคบสมุนไพร และดูแลสุขภาพแบบองค์รวม โดยแพทย์แผนไทยที่ได้รับใบประกอบวิชาชีพ',
             en: 'An applied Thai-medicine clinic offering therapeutic massage, herbal compress and holistic care from licensed Thai-medicine practitioners.' },
    services: {
      th: ['นวดรักษาอาการปวด', 'ประคบสมุนไพรร้อน', 'นวดผ่อนคลาย', 'อบสมุนไพร', 'จ่ายยาสมุนไพร', 'ดูแลสุขภาพแม่หลังคลอด'],
      en: ['Therapeutic pain massage', 'Hot herbal compress', 'Relaxation massage', 'Herbal steam', 'Herbal medicine', 'Postpartum mother care']
    },
    reviewsList: [
      { name: 'จันทิมา ส.', rating: 5, date: '2026-04-14', th: 'นวดรักษาอาการปวดหลังได้ดีมาก หมอนวดมือดี บรรยากาศสงบ', en: 'Therapeutic massage really helped my back pain. Skilled therapist, peaceful atmosphere.' },
      { name: 'Niran T.', rating: 4, date: '2026-02-08', th: 'ราคาเป็นกันเอง ประคบสมุนไพรสบายตัวดี', en: 'Friendly prices, the herbal compress was very soothing.' }
    ]
  },
  {
    id: 'mindful',
    name: { th: 'มายด์ฟูล คลินิกสุขภาพจิต', en: 'Mindful Mental Health Clinic' },
    category: 'mind', area: 'center',
    rating: 4.9, reviews: 117, price: 3,
    verified: true, promoted: true, adRank: 1,
    lat: 7.0066, lng: 100.4743,
    phone: '074-001-111', line: '@mindfulclinic',
    address: { th: '12 ถนนธรรมนูญวิถี ต.หาดใหญ่ อ.หาดใหญ่ จ.สงขลา 90110',
               en: '12 Thamnoonvithi Rd, Hat Yai, Songkhla 90110' },
    hours: HRS.evening,
    tags: { th: ['ปรึกษาความเครียด', 'นอนไม่หลับ', 'จิตบำบัด'], en: ['Stress', 'Insomnia', 'Therapy'] },
    about: { th: 'คลินิกสุขภาพจิตที่เป็นมิตรและเป็นส่วนตัว ให้คำปรึกษาด้านความเครียด ความวิตกกังวล และการนอน โดยจิตแพทย์และนักจิตวิทยา',
             en: 'A friendly, private mental-health clinic offering counselling for stress, anxiety and sleep, with psychiatrists and psychologists.' },
    services: {
      th: ['ปรึกษาจิตแพทย์', 'ประเมินความเครียด & ภาวะซึมเศร้า', 'ดูแลปัญหาการนอน', 'จิตบำบัดรายบุคคล', 'ปรึกษาวัยรุ่น & ครอบครัว', 'ปรึกษาออนไลน์'],
      en: ['Psychiatrist consultation', 'Stress & depression assessment', 'Sleep problem care', 'Individual psychotherapy', 'Teen & family counselling', 'Online consultation']
    },
    reviewsList: [
      { name: 'รัตติกาล จ.', rating: 5, date: '2026-05-16', th: 'รู้สึกปลอดภัยที่จะเล่า หมอรับฟังดีมาก ช่วยเรื่องความเครียดได้จริง', en: 'I felt safe to open up. The doctor listened well and really helped with my stress.' },
      { name: 'Apinya S.', rating: 5, date: '2026-04-05', th: 'มีปรึกษาออนไลน์ด้วย สะดวกมากสำหรับคนไม่สะดวกเดินทาง', en: 'They offer online consultations — very convenient if you can\'t travel.' }
    ]
  },
  {
    id: 'healthcheck-lab',
    name: { th: 'เฮลท์เช็ค แล็บ', en: 'HealthCheck Lab' },
    category: 'lab', area: 'klongrian',
    rating: 4.7, reviews: 264, price: 1,
    verified: true, promoted: false,
    lat: 6.9992, lng: 100.4662,
    phone: '074-001-212', line: '@healthchecklab',
    address: { th: '150 ถนนคลองเรียน 1 ต.หาดใหญ่ อ.หาดใหญ่ จ.สงขลา 90110',
               en: '150 Khlong Rian 1 Rd, Hat Yai, Songkhla 90110' },
    hours: HRS.labEarly,
    tags: { th: ['ตรวจเลือด', 'แพ็กเกจสุขภาพ', 'ผลออนไลน์'], en: ['Blood test', 'Checkup package', 'Online results'] },
    about: { th: 'ศูนย์แล็บและตรวจสุขภาพ ผลตรวจแม่นยำ รวดเร็ว มีแพ็กเกจตรวจสุขภาพหลากหลาย เปิดเช้าตั้งแต่ 7 โมง รับผลผ่านระบบออนไลน์',
             en: 'A lab and health-checkup center with accurate, fast results and varied checkup packages — open from 7 AM with online result delivery.' },
    services: {
      th: ['ตรวจสุขภาพประจำปี', 'ตรวจเลือด & ปัสสาวะ', 'ตรวจเบาหวาน & ไขมัน', 'แพ็กเกจตรวจก่อนแต่งงาน', 'ตรวจคัดกรองมะเร็ง', 'รับผลตรวจออนไลน์'],
      en: ['Annual health check', 'Blood & urine tests', 'Diabetes & cholesterol test', 'Pre-marriage package', 'Cancer screening', 'Online results']
    },
    reviewsList: [
      { name: 'ดวงใจ ภ.', rating: 5, date: '2026-05-11', th: 'เปิดเช้า มาเจาะเลือดก่อนไปทำงานได้ ผลออกไว ดูในแอปได้', en: 'Opens early so I can get blood drawn before work. Fast results, viewable in the app.' },
      { name: 'Wirat C.', rating: 4, date: '2026-03-03', th: 'แพ็กเกจตรวจสุขภาพคุ้มค่า เจ้าหน้าที่บริการดี', en: 'Good-value checkup package, friendly staff.' }
    ]
  },
  {
    id: 'aura-derma',
    name: { th: 'ออร่า เดอร์มา คลินิก', en: 'Aura Derma Clinic' },
    category: 'skin', area: 'klongrian',
    rating: 4.7, reviews: 198, price: 2,
    verified: true, promoted: false, adRank: 2,
    lat: 6.9969, lng: 100.4686,
    phone: '074-001-313', line: '@auraderma',
    address: { th: '99 ถนนคลองเรียน 2 ต.หาดใหญ่ อ.หาดใหญ่ จ.สงขลา 90110',
               en: '99 Khlong Rian 2 Rd, Hat Yai, Songkhla 90110' },
    hours: HRS.daily10to8,
    tags: { th: ['รักษาสิว', 'หน้าใส', 'ดูแลผิว'], en: ['Acne', 'Brightening', 'Skincare'] },
    about: { th: 'คลินิกผิวพรรณราคาเข้าถึงง่าย เน้นการรักษาสิวและฟื้นฟูผิวหน้าด้วยโปรแกรมที่ออกแบบเฉพาะบุคคล โดยทีมแพทย์ผิวหนัง',
             en: 'An accessible skin clinic focused on acne treatment and facial rejuvenation with personalized programs from a dermatology team.' },
    services: {
      th: ['ปรึกษาปัญหาผิว', 'โปรแกรมรักษาสิว', 'ทรีตเมนต์หน้าใส', 'เลเซอร์รอยดำ', 'ดูแลผิวแพ้ง่าย', 'มาส์กหน้าทางการแพทย์'],
      en: ['Skin consultation', 'Acne treatment program', 'Brightening treatment', 'Dark-spot laser', 'Sensitive skin care', 'Medical facial mask']
    },
    reviewsList: [
      { name: 'กมลชนก ด.', rating: 5, date: '2026-04-26', th: 'ราคาไม่แพง รักษาสิวเห็นผล พนักงานน่ารัก', en: 'Affordable, visible acne results, lovely staff.' },
      { name: 'Pim N.', rating: 4, date: '2026-02-19', th: 'หน้าใสขึ้นจริง แต่ต้องจองคิวล่วงหน้าหน่อย', en: 'My skin really brightened — just book ahead.' }
    ]
  },
  {
    id: 'dental-home',
    name: { th: 'เดนทัล โฮม หาดใหญ่', en: 'Dental Home Hatyai' },
    category: 'dental', area: 'khuanlang',
    rating: 4.6, reviews: 145, price: 2,
    verified: true, promoted: false, adRank: 2,
    lat: 6.9668, lng: 100.4205,
    phone: '074-001-414', line: '@dentalhome',
    address: { th: '24 ถนนควนลัง-คลองหวะ ต.ควนลัง อ.หาดใหญ่ จ.สงขลา 90110',
               en: '24 Khuan Lang-Khlong Wa Rd, Khuan Lang, Hat Yai, Songkhla 90110' },
    hours: HRS.weekday6to8,
    tags: { th: ['ทันตกรรมครอบครัว', 'อุดฟัน', 'ฟันเด็ก'], en: ['Family dental', 'Filling', 'Kids dental'] },
    about: { th: 'คลินิกทันตกรรมอบอุ่นแบบครอบครัว ดูแลฟันทุกคนในบ้าน ตั้งแต่เด็กเล็กถึงผู้สูงอายุ บรรยากาศสบาย ไม่น่ากลัว',
             en: 'A warm, family-style dental clinic caring for everyone\'s teeth from toddlers to seniors, in a comfortable, friendly setting.' },
    services: {
      th: ['ตรวจ & ทำความสะอาดฟัน', 'อุดฟัน & ถอนฟัน', 'ทันตกรรมเด็ก', 'เคลือบฟลูออไรด์', 'ฟันปลอม', 'รักษารากฟัน'],
      en: ['Check-up & cleaning', 'Filling & extraction', 'Children\'s dentistry', 'Fluoride coating', 'Dentures', 'Root canal treatment']
    },
    reviewsList: [
      { name: 'สุนิสา ก.', rating: 5, date: '2026-04-30', th: 'พาลูกมาทำฟัน หมอใจเย็นมาก ลูกไม่งอแง', en: 'Brought my kids for dental work — very patient dentist, no fuss.' },
      { name: 'Adisak P.', rating: 4, date: '2026-01-15', th: 'ใกล้บ้าน ราคาสมเหตุสมผล นัดง่าย', en: 'Close to home, reasonable prices, easy to book.' }
    ]
  },
  {
    id: 'nearhome',
    name: { th: 'ใกล้บ้าน คลินิกเวชกรรม', en: 'NearHome Family Clinic' },
    category: 'general', area: 'banphru',
    rating: 4.5, reviews: 73, price: 1,
    verified: false, promoted: false,
    lat: 6.9266, lng: 100.4689,
    phone: '074-001-515', line: '@nearhomeclinic',
    address: { th: '56 ถนนกาญจนวนิช ต.บ้านพรุ อ.หาดใหญ่ จ.สงขลา 90250',
               en: '56 Kanchanawanit Rd, Ban Phru, Hat Yai, Songkhla 90250' },
    hours: HRS.clinic9to7,
    tags: { th: ['ตรวจทั่วไป', 'ราคาประหยัด', 'ใกล้บ้าน'], en: ['General', 'Budget-friendly', 'Neighbourhood'] },
    about: { th: 'คลินิกเวชกรรมในย่านบ้านพรุ ดูแลอาการป่วยทั่วไปด้วยความใส่ใจ ราคาประหยัด เหมาะสำหรับคนในชุมชน',
             en: 'A neighbourhood medical clinic in Ban Phru, caring for everyday illnesses with attention and budget-friendly prices for the local community.' },
    services: {
      th: ['ตรวจรักษาโรคทั่วไป', 'ทำแผล', 'ฉีดยา & ให้น้ำเกลือ', 'ใบรับรองแพทย์', 'ตรวจความดัน & เบาหวานเบื้องต้น', 'ให้คำปรึกษาสุขภาพ'],
      en: ['General illness treatment', 'Wound care', 'Injections & IV fluids', 'Medical certificates', 'Basic BP & diabetes check', 'Health advice']
    },
    reviewsList: [
      { name: 'ประไพ ท.', rating: 5, date: '2026-04-12', th: 'หมอเป็นกันเอง ราคาถูก คนแถวบ้านมากันเยอะ', en: 'Friendly doctor, cheap prices, popular with the neighbourhood.' },
      { name: 'Chai S.', rating: 4, date: '2026-02-01', th: 'สะดวกดี ไม่ต้องเข้าเมือง รักษาอาการทั่วไปได้ดี', en: 'Convenient — no need to go into town. Good for everyday illnesses.' }
    ]
  }
];

/* ---- ป้ายระดับราคา ---- */
const PRICE_LABEL = { 1: '฿', 2: '฿฿', 3: '฿฿฿' };

/* แนบให้ window เพื่อให้ไฟล์อื่นเรียกใช้ได้ */
window.CH_DATA = { CATEGORIES, AREAS, CLINICS, PRICE_LABEL };
