# คู่มือ SEO สำหรับ ClinicHatyai

คู่มือสำหรับทำให้ www.clinichatyai.com ติดอันดับใน Google

---

## สรุปสั้นๆ — ทำตามลำดับนี้

1. Deploy เว็บไซต์ (Cloudflare Pages / Hostinger)
2. ยืนยันเว็บกับ Google Search Console
3. ส่ง sitemap.xml
4. ขอ index หน้าสำคัญ
5. สร้าง Google My Business
6. ทำคอนเทนต์ + Backlinks
7. ติดตามผล + ปรับปรุง

ใช้เวลาประมาณ 3-6 เดือนกว่าจะเห็นผลในอันดับ Google

---

## สิ่งที่เว็บมีอยู่แล้ว ✅

ผมเพิ่มของพื้นฐาน SEO ให้ครบในเว็บแล้ว:

- robots.txt และ sitemap.xml
- Meta title + description ทุกหน้า (พร้อมคีย์เวิร์ดภาษาไทย)
- Open Graph + Twitter Card (แสดงพรีวิวสวยตอนแชร์)
- Canonical URLs (ป้องกันเนื้อหาซ้ำ)
- JSON-LD Organization + WebSite + MedicalClinic (Schema.org)
- Mobile-responsive (สำคัญมากสำหรับ Google Mobile-First Indexing)
- เนื้อหาภาษาไทย + meta แท็กภาษาไทยที่เน้นคำว่า "หาดใหญ่" "สงขลา"
- Structured data ในหน้าคลินิกแต่ละแห่ง (ช่วย AI/Google เข้าใจ)

---

## ขั้นตอนที่ 1 — Google Search Console (สำคัญที่สุด)

หลัง deploy เว็บไปที่ www.clinichatyai.com แล้ว ให้ทำ:

1. เข้า https://search.google.com/search-console
2. เพิ่ม Property แบบ Domain (ป้อน clinichatyai.com)
3. Google จะให้ TXT record ที่ต้องไปเพิ่มใน DNS ของ domain (ที่ Cloudflare หรือ registrar)
4. รอ verify ~10-30 นาที
5. ในหน้า Sitemaps ส่ง https://www.clinichatyai.com/sitemap.xml
6. ในหน้า URL Inspection ใส่ URL หน้าสำคัญทีละหน้า → Request Indexing

เริ่มจากหน้าเหล่านี้:
- หน้าแรก /
- /clinics.html
- /clinics.html?cat=skin (แต่ละหมวด)
- /clinic-detail.html?id=glow-skin (คลินิกสำคัญ)

---

## ขั้นตอนที่ 2 — Google My Business (สำหรับเจ้าของคลินิกแต่ละแห่ง)

นี่คือสิ่งที่จะทำให้คลินิก "ติด" ใน Google Maps และผลค้นหา local

แต่ละคลินิกที่ลงทะเบียนกับเว็บคุณควรสร้าง Google Business Profile ของตัวเอง:

1. เข้า https://business.google.com
2. สร้างโปรไฟล์ธุรกิจ ป้อนชื่อ ที่อยู่ เบอร์ เวลาเปิด
3. เพิ่มหมวดหมู่ (Medical clinic, Dental clinic, ฯลฯ)
4. อัปโหลดรูป
5. ใส่ลิงก์เว็บไซต์ของคลินิก (clinic-detail.html?id=...) ใน profile
6. รอ Google ส่งโปสการ์ดมายืนยันที่อยู่ (~1-2 สัปดาห์)

วิธีนี้จะทำให้คลินิกขึ้นใน Google Maps + Knowledge Panel ของ Google เมื่อมีคนค้นชื่อคลินิก

---

## ขั้นตอนที่ 3 — Local SEO (สำคัญสำหรับธุรกิจในพื้นที่)

เว็บคุณเป็น local business directory — ต้องเน้น local SEO

NAP Consistency (Name, Address, Phone) — ชื่อ ที่อยู่ เบอร์โทร ต้องเหมือนกันเป๊ะทุกแพลตฟอร์ม:
- เว็บไซต์
- Google My Business
- Facebook Page
- Instagram bio
- LINE OA description

หา backlinks/citations จากเว็บไทย local:
- พันทิป (เขียนกระทู้รีวิวคลินิก)
- Wongnai (สำหรับธุรกิจสุขภาพ)
- Hatyai-info.com, songkhlanow.com (เว็บข่าวท้องถิ่น)
- เว็บโรงแรมหาดใหญ่ (ขอเป็น partner)
- หอการค้าจังหวัดสงขลา
- สมาคมแพทย์จังหวัดสงขลา

---

## ขั้นตอนที่ 4 — Content Strategy

Google ชอบเว็บที่มีคอนเทนต์อัปเดตสม่ำเสมอ แนะนำเพิ่ม blog/บทความ:

หัวข้อบทความที่จะติด local SEO ดี:
- "10 คลินิกผิวหนังในหาดใหญ่ที่ดีที่สุด 2569"
- "วิธีเลือกคลินิกทันตกรรมในสงขลา"
- "ราคาฉีดฟิลเลอร์ในหาดใหญ่ 2569 อัปเดต"
- "รีวิว: คลินิกกุมารเวชใกล้ ม.อ. หาดใหญ่"
- "คลินิกใกล้สนามบินหาดใหญ่ เปิด 24 ชม."

แต่ละบทความ:
- ยาว 800-1500 คำ
- มีรูปภาพ + alt text
- ใส่ลิงก์ภายในไปยังหน้าคลินิกที่เกี่ยวข้อง
- อัปเดตอย่างน้อยเดือนละ 2-4 บทความ

หาก scale ไม่ทัน ใช้ ChatGPT/Claude ช่วยเขียน outline แล้วเอาคนตรวจ-ปรับ

---

## ขั้นตอนที่ 5 — Page Speed & Mobile

Google จัดอันดับโดยดูความเร็วและประสบการณ์มือถือ

เครื่องมือเช็ค:
- https://pagespeed.web.dev — Core Web Vitals
- https://search.google.com/test/mobile-friendly — Mobile-Friendly Test
- https://search.google.com/test/rich-results — ทดสอบ Structured Data

สิ่งที่ควรทำเพิ่ม:
- ใส่รูป OG ขนาด 1200×630 px ที่ /og-image.png (ตอนนี้ยังไม่มี ต้องสร้าง)
- ลดขนาดรูป (ใช้ TinyPNG ก่อนอัปโหลด)
- ใช้ format WebP ถ้าเป็นไปได้

---

## ขั้นตอนที่ 6 — Google Analytics 4 (วัดผล)

ติดตั้งเพื่อรู้ว่าคนเข้าเว็บมาจากไหน ดูหน้าอะไร อยู่นานแค่ไหน

1. สมัคร https://analytics.google.com
2. สร้าง Property "ClinicHatyai"
3. ก๊อปโค้ด G-XXXXXXXXXX มา
4. เพิ่มในทุกไฟล์ HTML ตรง `<head>` (บอกผมจะใส่ให้)

---

## ขั้นตอนที่ 7 — Backlinks สร้างชื่อเสียง

Backlinks (เว็บอื่นลิงก์มาที่เรา) คือปัจจัยที่ส่งผลต่ออันดับมากที่สุด

วิธีสร้างชั้นต้น:
- ลงทะเบียนใน Yellow Pages ไทย (yellowpages.co.th)
- แลก partnership กับเว็บโรงพยาบาลในพื้นที่
- เขียน guest post ให้เว็บสุขภาพ
- ทำ Press release เปิดตัวเว็บ ส่งให้สำนักข่าวท้องถิ่น
- ขอให้คลินิกที่ลงทะเบียน ใส่ลิงก์มาที่ profile บนเว็บคุณ จาก:
  - เว็บไซต์คลินิก
  - Facebook Page คลินิก
  - LINE OA description

---

## เครื่องมือฟรีที่ควรใช้

- Google Search Console — ดูคำค้นที่นำคนมาเว็บ + ปัญหา
- Google Analytics 4 — สถิติเข้าชม
- Google PageSpeed Insights — ความเร็ว
- Schema Markup Validator (validator.schema.org) — ทดสอบ JSON-LD
- Google Trends — ดูว่าคนค้นคำไหนเยอะ
- Ubersuggest (ฟรี 3 ครั้ง/วัน) — เช็คคีย์เวิร์ด

---

## คีย์เวิร์ดเป้าหมาย

คำที่เว็บนี้ควรพยายามติดอันดับ:

ระดับหลัก (competition สูง, traffic สูง):
- คลินิกหาดใหญ่
- คลินิกสงขลา
- คลินิกผิวหนัง หาดใหญ่
- ทันตกรรม หาดใหญ่

ระดับ long-tail (competition ต่ำกว่า, conversion สูง):
- คลินิกผิวหนังใกล้มอ. หาดใหญ่
- ทันตกรรมจัดฟัน หาดใหญ่ ราคาเท่าไหร่
- คลินิกกุมารเวช เปิด 24 ชม. หาดใหญ่
- คลินิกฉีดวัคซีน หาดใหญ่

เริ่มเน้น long-tail ก่อน เพราะแข่งง่ายกว่า แล้วค่อยขึ้นไปทำคำหลัก

---

## ตัวชี้วัดความสำเร็จ

ติดตามทุกเดือนใน Search Console:

- Impressions (จำนวนครั้งที่เว็บปรากฏในผล Google)
- Clicks (กี่ครั้งที่คนคลิกเข้าเว็บ)
- CTR (Click-through rate)
- Average Position (อันดับเฉลี่ย)
- Top Queries (คำที่นำคนมาเว็บ)

เป้าหมาย 3 เดือน: ติดหน้า 1-2 ของ "คลินิกหาดใหญ่"
เป้าหมาย 6 เดือน: ติดอันดับ top 5 ของคำสำคัญ 3-5 คำ
เป้าหมาย 1 ปี: domain authority สูงพอที่คลินิกอยากมาลงเอง

---

## สิ่งที่ต้องระวัง

- อย่าใส่คีย์เวิร์ดยัดเยียด (keyword stuffing) — Google จับได้แล้วโดนปรับอันดับลง
- อย่าซื้อ backlinks จากเว็บคุณภาพต่ำ — โดน penalty
- อย่าก๊อปคอนเทนต์จากเว็บอื่น — ถือเป็น duplicate content
- อย่าใช้ hidden text/cloaking
- เปลี่ยน URL แล้วต้องตั้ง 301 redirect

---

มีอะไรไม่เข้าใจในจุดไหน บอกได้เลยครับ ผมช่วยทำต่อหรืออธิบายเพิ่มได้
