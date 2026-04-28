# AGENT SPECIFICATION
Project Name: Elevate Portfolio - Personal Branding Template
Target: Generate portfolio website berbasis template + spreadsheet (no-code friendly)
Deployment: Vercel
Language: Bahasa Indonesia
Design: HARUS mengikuti referensi UI yang diberikan (pixel-accurate)

---

## 🎯 OBJECTIVE

Buat website portofolio modern yang:
- Identik secara visual dengan desain referensi
- Bisa digunakan non-programmer
- Data dikelola melalui spreadsheet (Google Sheets / CSV)
- Mudah di-deploy ke Vercel
- Reusable sebagai produk SaaS / template jualan

---

## 🧱 TECH STACK

- Framework: Next.js 14 (App Router)
- Styling: Tailwind CSS + custom theme
- Animation: Framer Motion
- Data Source: Google Sheets API / CSV parser
- Hosting: Vercel
- Image: Next/Image
- State: Minimal (React hooks)

---

## 🎨 DESIGN REQUIREMENTS

- Ikuti layout EXACT dari desain:
  - Hero section dengan background image + overlay gradient
  - Typography serif elegan
  - Rounded cards
  - Soft shadow
  - Color palette earthy (beige, olive, cream)

- Gunakan spacing luas dan clean layout
- Mobile-first responsive

---

## 📊 DATA SYSTEM (WAJIB)

Semua data HARUS berasal dari spreadsheet.
Semua kolom gambar di spreadsheet harus berupa nama file, lalu file-nya disimpan di `public/assets`.
Folder gambar dipisah per sheet: `profile`, `projects`, `experiences`, `skills`, `certifications`.

### Struktur Spreadsheet:

#### 1. Profile
- name
- title
- description
- email
- linkedin
- whatsapp
- instagram
- photo_file

#### 2. Projects
- title
- description
- tech_stack
- highlights
- image_file
- demo_link
- github_link

#### 3. Experiences
- title
- role
- description
- image_file

#### 4. Achievements
- category (conference / competition)
- title
- description
- country_flag

#### 5. Skills
- logo_file
- name

#### 6. Certifications
- title
- issuer
- image_file

---

## ⚙️ CORE FEATURES

### 1. HERO SECTION
- Background image fullscreen
- Overlay gradient gelap
- Text center
- Button "Let's Started"

---

### 2. ABOUT SECTION
- 2 column layout
- kiri: text
- kanan: image rounded

---

### 3. PROJECT SECTION (IMPORTANT)

FITUR WAJIB:

#### Auto-slide + Scroll Hybrid
- Horizontal scroll container
- Auto-slide setiap 3 detik
- Pause saat user hover
- Bisa manual scroll (mouse / touch)

#### Behavior:
- Jika project > 5:
  → tampilkan scroll horizontal
- Jika project banyak:
  → tetap smooth scroll

Gunakan:
- `overflow-x-auto`
- `scroll-snap-type`
- Framer Motion auto animation

---

### 4. EXPERIENCE SECTION

- Grid card (2 kolom desktop, 1 mobile)
- Card dengan nomor urut (01, 02, dst)

---

### 5. ACHIEVEMENTS

- Tab switch:
  - Conference
  - Competition
- Filter dari spreadsheet

---

### 6. SKILLS (ANIMATED)

FITUR WAJIB:

#### Logo berjalan (marquee effect)
- Infinite horizontal loop
- Smooth animation
- Tidak patah

Gunakan:
- CSS animation atau Framer Motion

---

### 7. CERTIFICATION

- Card grid
- Image + title + issuer

---

### 8. CONTACT

- Ambil dari spreadsheet
- Clickable links

---

## 🔁 DATA FETCHING

Gunakan:

OPTION 1:
- Google Sheets API (recommended for SaaS)

OPTION 2:
- CSV public URL

Harus ada:
- utility function: `fetchSheetData()`

---

## 🧩 COMPONENT STRUCTURE

- components/
  - Hero.tsx
  - About.tsx
  - Projects.tsx
  - Experience.tsx
  - Achievements.tsx
  - Skills.tsx
  - Certifications.tsx
  - Contact.tsx

- lib/
  - fetchSheet.ts

---

## 🚀 DEPLOYMENT

- Siap deploy ke Vercel
- Gunakan `.env` untuk:
  - SHEET_URL / API KEY

---

## 🧠 NON-PROGRAMMER FRIENDLY SYSTEM

WAJIB:

- User hanya edit Google Sheet
- Tidak perlu coding ulang
- Dokumentasi:
  - Cara edit data
  - Cara deploy

---

## 📦 OUTPUT YANG DIHARAPKAN

- Full Next.js project
- Clean code
- Reusable template
- Mudah dijadikan produk

---

## 🚫 CONSTRAINTS

- Jangan hardcode data
- Jangan ubah desain
- Jangan gunakan styling random
- Harus scalable

---

## 🔥 PRIORITY

1. Design akurat
2. Data dynamic (spreadsheet)
3. Smooth UX
4. Mudah dijual sebagai produk

---

## ✅ SUCCESS METRIC

- Bisa dipakai non-programmer
- Bisa generate portfolio hanya dari spreadsheet
- Siap dijadikan template berbayar
