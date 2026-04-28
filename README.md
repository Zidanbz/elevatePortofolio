# CheatTech Portfolio Generator

Template portfolio modern berbasis Next.js 14 yang mengikuti referensi visual earthy-elegant dan mengambil semua konten dari spreadsheet agar mudah dipakai non-programmer.

## Fitur

- Layout portfolio modern dengan section: Hero, About, Projects, Experiences, Achievements, Skills, Certifications, Contact.
- Data source fleksibel melalui Google Sheets API atau public CSV URL.
- Projects dengan auto-slide setiap 3 detik, pause saat hover, dan tetap bisa di-scroll manual.
- Achievements dengan tab filter `Conference` dan `Competition`.
- Skills dengan marquee loop horizontal.
- Siap deploy ke Vercel.

## Menjalankan Project

```bash
npm install
npm run dev
```

App akan berjalan di `http://localhost:3000`.

## Konfigurasi Spreadsheet

Salin file `.env.example` menjadi `.env.local`, lalu isi salah satu metode berikut:

### Opsi 1: Public CSV URL

Gunakan satu template URL:

```env
SHEET_URL=https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/gviz/tq?tqx=out:csv&sheet={{sheet}}
```

Atau gunakan URL berbeda untuk tiap sheet:

```env
SHEET_PROFILE_URL=
SHEET_PROJECTS_URL=
SHEET_EXPERIENCES_URL=
SHEET_ACHIEVEMENTS_URL=
SHEET_SKILLS_URL=
SHEET_CERTIFICATIONS_URL=
```

### Opsi 2: Google Sheets API

```env
GOOGLE_SHEETS_ID=
GOOGLE_SHEETS_API_KEY=
```

## Struktur Sheet Wajib

### `Profile`

Kolom:

- `name`
- `title`
- `description`
- `email`
- `linkedin`
- `whatsapp`
- `instagram`
- `photo_file`

Kolom opsional yang sudah didukung template:

- `hero_image_file`
- `cv_link`
- `hero_badge`

### `Projects`

- `title`
- `description`
- `tech_stack`
- `highlights`
- `image_file`
- `demo_link`
- `github_link`

Catatan:

- `tech_stack` dan `highlights` bisa dipisah dengan baris baru, koma, titik koma, atau `|`.

### `Experiences`

- `title`
- `role`
- `description`
- `image_file`
- `country_flag`

Catatan:

- `description` mendukung multi-point dengan pemisah baris baru, koma, titik koma, atau `|`.
- `country_flag` bisa diisi kode negara 2 huruf seperti `ID`, `JP`, `TH`.

### `Achievements`

- `category`
- `title`
- `description`
- `country_flag`

Catatan:

- `category` diisi `conference` atau `competition`.

### `Skills`

- `logo_file`
- `name`

### `Certifications`

- `title`
- `issuer`
- `image_file`
- `credential_link`

## Cara Edit Konten

1. Buka spreadsheet.
2. Ubah data pada sheet yang sesuai.
3. Upload semua gambar ke subfolder yang sesuai di `public/assets`.
4. Isi kolom gambar di spreadsheet dengan nama file saja (contoh: `project-1.png`).
5. Refresh website, data akan ikut berubah tanpa edit kode.

Mapping subfolder:

- `Profile` → `public/assets/profile`
- `Projects` → `public/assets/projects`
- `Experiences` → `public/assets/experiences`
- `Skills` → `public/assets/skills`
- `Certifications` → `public/assets/certifications`

## Deploy ke Vercel

1. Push project ini ke GitHub.
2. Import repository ke Vercel.
3. Tambahkan environment variables yang sama seperti `.env.local`.
4. Deploy.

## Catatan Implementasi

- Semua data website diambil dari spreadsheet yang dikonfigurasi di environment variable.
- Utility utama untuk pengambilan data ada di `lib/fetchSheet.ts`.
