# Setup Spreadsheet

Dokumen ini menjelaskan cara menyiapkan spreadsheet sebagai sumber data utama untuk website portfolio ini.

## Template CSV Siap Pakai



Cara pakainya:

1. Buka Google Sheets baru.
2. Rename tab sesuai nama file: `Profile`, `Projects`, `Experiences`, `Achievements`, `Skills`, `Certifications`.
3. Import isi masing-masing CSV ke tab yang sesuai.
4. Ganti data contoh dengan data aslimu.

## Tujuan

Semua konten website diambil dari spreadsheet agar user non-programmer cukup mengubah data di Google Sheets tanpa edit kode.

Project ini mendukung 2 metode:

1. Public CSV URL
2. Google Sheets API

Jika spreadsheet belum terhubung, data section bisa kosong sampai konfigurasi selesai.

## Struktur Sheet Wajib

Buat 6 sheet di dalam satu Google Spreadsheet dengan nama berikut:

1. `Profile`
2. `Projects`
3. `Experiences`
4. `Achievements`
5. `Skills`
6. `Certifications`

Nama sheet harus sama persis karena dipakai oleh util `fetchSheetData()`.

## 1. Sheet `Profile`

Isi hanya 1 baris data utama.

Kolom wajib:

- `name`
- `title`
- `description`
- `email`
- `linkedin`
- `whatsapp`
- `instagram`
- `photo_file`

Kolom opsional:

- `hero_image_file`
- `cv_link`
- `hero_badge`

Contoh CSV:

```csv
name,title,description,email,linkedin,whatsapp,instagram,photo_file,hero_image_file,cv_link,hero_badge
Nama Anda,Product Designer | Frontend Engineer,"Deskripsi singkat profil Anda",email@domain.com,https://linkedin.com/in/username,+62812xxxx,@username,about-card.png,hero-bg.png,https://yourdomain.com/cv.pdf,Portfolio siap edit dari spreadsheet
```

## 2. Sheet `Projects`

Satu baris mewakili satu project.

Kolom wajib:

- `title`
- `description`
- `tech_stack`
- `highlights`
- `image_file`
- `demo_link`
- `github_link`

Format penting:

- `tech_stack` bisa dipisahkan dengan baris baru, koma, titik koma, atau `|`
- `highlights` bisa dipisahkan dengan baris baru, koma, titik koma, atau `|`

Contoh CSV:

```csv
title,description,tech_stack,highlights,image_file,demo_link,github_link
Elevate Portfolio – Personal Branding Template,Modern portfolio dengan desain editorial dan animasi smooth,"React,Tailwind,Firebase","Landing page premium,Responsive layout,Editable via spreadsheet",project-1.png,https://yourproject.com,https://github.com/username/elevate-portfolio
MentorMe Platform,Platform mentoring dengan fitur chat realtime dan learning path,"Flutter,Firebase,Node.js","Realtime chat,Learning path,Progress tracking",project-2.png,https://mentorme.com,https://github.com/username/mentorme
Palmora,Deteksi penyakit sawit berbasis AI + marketplace pupuk,"YOLO,Flutter,Express","AI detection,Marketplace integration,Farmer dashboard",project-3.png,https://palmora.com,https://github.com/username/palmora
```

## 3. Sheet `Experiences`

Satu baris mewakili satu pengalaman.

Kolom wajib:

- `title`
- `role`
- `description`
- `image_file`

Kolom opsional:

- `country_flag`

Format penting:

- `description` bisa diisi beberapa poin dengan pemisah baris baru, koma, titik koma, atau `|`
- `country_flag` pakai kode negara 2 huruf seperti `ID`, `JP`, `TH`, `VN`

Contoh CSV:

```csv
title,role,description,image_file,country_flag
Laboratory Assistant,Universitas Muslim Indonesia,"Assisted in teaching programming,Managed lab systems,Evaluated student practicum",exp-1.png,
International Student Exchange,Kyushu Institute of Technology Japan,"Conducted research on AI system,Presented research progress,Collaborated with international students",exp-2.png,JP
Tourism Intern,Department of Culture and Tourism of South Sulawesi Province,"Guided international tourists,Supported official meetings,Handled event coordination",exp-3.png,ID
```

## 4. Sheet `Achievements`

Satu baris mewakili satu achievement.

Kolom wajib:

- `category`
- `title`
- `description`

Kolom opsional:

- `country_flag`

Format penting:

- `category` harus diisi `conference` atau `competition`

Contoh CSV:

```csv
category,title,description,country_flag
conference,19th International Conference on Ubiquitous Information Management and Communication (IMCOM),Thailand,TH
conference,The 9th International Conference on Electrical Electronics and Information Engineering (ICEEIE 2025),Indonesia,ID
competition,Finalist in the International Innovation Competition,IPITEx Competition Thailand Inventor's Day,TH
competition,3rd Place Astra Motor Business Case Competition 2025,Region-level business case competition,ID
```

## 5. Sheet `Skills`

Satu baris mewakili satu skill.

Kolom wajib:

- `logo_file`
- `name`

Aturan penting:

- Jumlah skill **tidak dibatasi**. Tambahkan baris sebanyak yang dibutuhkan.
- Semua icon skill harus ada di folder `public/assets/skills`.
- Nilai `logo_file` di spreadsheet cukup nama file saja, contoh: `python.png`.
- Untuk menambah skill baru: upload icon baru ke `public/assets/skills`, lalu tambah baris baru di sheet `Skills`.

Contoh CSV:

```csv
logo_file,name
logo-cheattech.jpeg,CheatTech
python.png,Python
javascript.png,JavaScript
figma.png,Figma
docker.png,Docker
nodejs.png,Node.js
```

## 6. Sheet `Certifications`

Satu baris mewakili satu sertifikasi.

Kolom wajib:

- `title`
- `issuer`
- `image_file`

Kolom opsional:

- `credential_link`

Contoh CSV:

```csv
title,issuer,image_file,credential_link
Microsoft Certified Fundamentals,Microsoft,cert-microsoft.png,https://learn.microsoft.com/
NVIDIA Fundamentals of Deep Learning,NVIDIA,cert-nvidia.png,https://learn.nvidia.com/
```

## Aturan Data

- Header kolom sebaiknya ditulis persis seperti contoh.
- Semua gambar harus disimpan di `public/assets` dengan subfolder per sheet:
  - `Profile` → `public/assets/profile`
  - `Projects` → `public/assets/projects`
  - `Experiences` → `public/assets/experiences`
  - `Skills` → `public/assets/skills`
  - `Certifications` → `public/assets/certifications`
- Kolom gambar di spreadsheet diisi nama file saja, contoh `project-1.png` atau `python.png`.
- Untuk hasil paling stabil, gunakan gambar landscape untuk hero dan project.
- Jangan kosongkan kolom penting seperti `title`, `description`, atau `image_file` pada item list.
- Jika satu field berisi banyak item, gunakan separator yang konsisten.

## Opsi A: Pakai Public CSV URL

Ini metode paling mudah untuk user non-teknis.

### Langkah 1

Buat Google Spreadsheet dan isi semua sheet sesuai struktur di atas.

### Langkah 2

Pastikan spreadsheet bisa diakses publik:

1. Klik `Share`
2. Ubah akses menjadi `Anyone with the link`
3. Set minimal ke `Viewer`

### Langkah 3

Gunakan format URL berikut:

```env
SHEET_URL=https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/gviz/tq?tqx=out:csv&sheet={{sheet}}
```

Project akan mengganti `{{sheet}}` otomatis menjadi:

- `Profile`
- `Projects`
- `Experiences`
- `Achievements`
- `Skills`
- `Certifications`

### Langkah 4

Simpan ke `.env.local`:

```env
SHEET_URL=https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/gviz/tq?tqx=out:csv&sheet={{sheet}}
```

## Opsi B: Pakai CSV URL per Sheet

Kalau tiap sheet punya URL berbeda, pakai variable ini:

```env
SHEET_PROFILE_URL=
SHEET_PROJECTS_URL=
SHEET_EXPERIENCES_URL=
SHEET_ACHIEVEMENTS_URL=
SHEET_SKILLS_URL=
SHEET_CERTIFICATIONS_URL=
```

Ini berguna kalau sumber data tidak berasal dari satu template URL yang sama.

## Opsi C: Pakai Google Sheets API

Metode ini lebih cocok kalau ingin setup yang lebih rapi untuk SaaS atau integrasi jangka panjang.

### Langkah 1

Buka Google Cloud Console dan buat project baru.

### Langkah 2

Aktifkan `Google Sheets API`.

### Langkah 3

Buat API key.

### Langkah 4

Ambil Spreadsheet ID dari URL:

```text
https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit#gid=0
```

### Langkah 5

Tambahkan ke `.env.local`:

```env
GOOGLE_SHEETS_ID=your_spreadsheet_id
GOOGLE_SHEETS_API_KEY=your_api_key
```

Catatan:

- Nama range yang dipanggil oleh project mengikuti nama sheet.
- Sheet harus tetap bernama persis sesuai daftar wajib.

## Contoh `.env.local`

Pilih salah satu metode berikut.

### Versi public CSV

```env
SHEET_URL=https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/gviz/tq?tqx=out:csv&sheet={{sheet}}
```

### Versi Google Sheets API

```env
GOOGLE_SHEETS_ID=<SPREADSHEET_ID>
GOOGLE_SHEETS_API_KEY=<API_KEY>
```

## Cara Test

1. Jalankan project:

```bash
npm run dev
```

2. Ubah salah satu data di spreadsheet.
3. Refresh browser.
4. Pastikan perubahan muncul di website.

## Mapping ke Website

- `Profile` dipakai untuk hero, about, dan contact
- `Projects` dipakai untuk slider project
- `Experiences` dipakai untuk grid experience
- `Achievements` dipakai untuk tab conference dan competition
- `Skills` dipakai untuk marquee logo
- `Certifications` dipakai untuk card sertifikat

## Troubleshooting

### Data tidak muncul

- Cek nama sheet apakah sudah sama persis.
- Cek header kolom apakah sesuai.
- Cek apakah file yang disebut di spreadsheet benar-benar ada di subfolder sheet yang sesuai.
- Cek isi `.env.local`.

### Gambar tidak tampil

- Pastikan `image_file`, `photo_file`, `hero_image_file`, atau `logo_file` berisi nama file yang benar.
- Pastikan file ada di subfolder yang benar (`profile`, `projects`, `experiences`, `skills`, `certifications`).

### Achievement tidak masuk tab

- Pastikan `category` hanya berisi `conference` atau `competition`.

### Deskripsi/poin tidak terpecah

- Gunakan separator seperti baris baru, `|`, koma, atau titik koma.

## File Terkait di Project

- [lib/fetchSheet.ts](/home/zidan-bsa/Documents/MyProjects/PROJECT%20PRODUCT%20DIGITAL/WEBSITE%20ELEVATE%20PORTOFOLIO/lib/fetchSheet.ts:1)
- [lib/portfolio.ts](/home/zidan-bsa/Documents/MyProjects/PROJECT%20PRODUCT%20DIGITAL/WEBSITE%20ELEVATE%20PORTOFOLIO/lib/portfolio.ts:1)
- [README.md](/home/zidan-bsa/Documents/MyProjects/PROJECT%20PRODUCT%20DIGITAL/WEBSITE%20ELEVATE%20PORTOFOLIO/README.md:1)
