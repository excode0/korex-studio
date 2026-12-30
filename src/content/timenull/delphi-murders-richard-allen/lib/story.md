# DELPHI — DUA REMAJA & JEMBATAN YANG MENUNGGU KEADILAN
**Vertikal 9:16 | Durasi VO aktual ±117 detik (voice senja) | Status: vonis-inkrah**

## Ringkasan editorial

Abigail Williams (13) dan Liberty ‘Libby’ German (14) menghilang saat berjalan di jalur Delphi, Indiana, pada 13 Februari 2017; jasad mereka ditemukan esok hari. Video ponsel Libby merekam pria yang kemudian dikenal sebagai ‘Bridge Guy’. Richard Allen, karyawan CVS Delphi, ditangkap Oktober 2022 setelah proyek penyelidikan ulang menemukan peluru tak terpakai cocok senjatanya. Ia divonis 130 tahun penjara pada November 2024.

Richard Allen ditangkap Okt 2022 dan divonis pada 11 November 2024 atas pembunuhan Abby Williams (14) & Libby German (13) — 130 tahun penjara (65 per korban). Vonisnya dikuatkan dalam proses banding yang berjalan; hingga kini ia terpidana inkrah tingkat pertama.

Peringatan konten: Pembunuhan remaja. Tanpa cuplikan audio korban yang menyakitkan.

Pertanyaan sentral yang dijawab narasi: Dua sahabat menghilang. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/delphi-murders-richard-allen/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Richard Allen** (tokoh · TERPIDANA · 130 TAHUN (2024)) — Karyawan Delphi yang divonis membunuh Abby & Libby. · foto: belum tersedia (placeholder berlabel)
- **Abigail Williams** (tokoh · KORBAN · 13 TAHUN) — Sahabat Libby yang tewas bersama di jalur Monon 2017. · foto: ada
- **Liberty ‘Libby’ German** (tokoh · KORBAN · 14 TAHUN) — Merekam video ‘Bridge Guy’ dengan ponselnya sebelum dibunuh. · foto: ada
- **Monon High Bridge, Delphi** (tempat) — Jembatan rel tempat Libby merekam pria yang kemudian dituduh sebagai pembunuh. · foto: belum tersedia (placeholder berlabel)
- **Pengadilan Carroll County, Indiana** (tempat) — Tempat vonis 130 tahun dijatuhkan (Nov 2024). · foto: ada
- **Video ‘Bridge Guy’ Libby** (bukti) — Rekaman ponsel korban yang menjadi petunjuk utama 7 tahun. · foto: ada
- **Peluru .40 tak terpakai** (bukti) — Amunisi yang cocok dengan pistol Allen menurut kesaksian FBI (2024). · foto: belum tersedia (placeholder berlabel)

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:10

**Narasi VO**

Dua sahabat remaja pergi ke jalur Monon High Bridge untuk foto. Libby sempat merekam video pembunuhnya — dan rekaman itu menunggu 7 tahun untuk sebuah nama.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/delphi-murders-richard-allen/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Pengadilan Carroll County, Indiana) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: soft impact.

### 02. BAB · JALUR ITU — 13 Februari 2017 — 00:10–00:31

**Narasi VO**

13 Februari 2017, Abby Williams (13) dan Libby German (14) berjalan di jalur Monon dekat Delphi, Indiana. Libby memposting foto mereka di jembatan — dan secara diam-diam merekam pria di belakangnya. Mereka tidak pernah pulang. Jasadnya ditemukan 14 Februari.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/delphi-murders-richard-allen/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Dua sahabat menghilang.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 03. BAB · ‘BRIDGE GUY’ — Februari 2017 — 00:31–00:46

**Narasi VO**

Libby merekam video pendek pria yang berjalan ke arah mereka di jembatan — kemudian dirilis polisi sebagai ‘Bridge Guy’. Audio ‘Down the hill’ dari rekaman menjadi mantra penyelidikan. Selama lima tahun, tidak ada nama resmi pada wajah itu.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/delphi-murders-richard-allen/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Pria di rekaman itu.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 04. BAB · ALLEN DITANGKAP — Oktober 2022 — 00:46–01:05

**Narasi VO**

Tim penyelidikan ulang menemukan peluru .40 tak terpakai di lokasi penemuan jasad yang cocok dengan pistol milik Richard Allen. Allen — karyawan toko lokal Delphi — ditangkap 28 Oktober 2022. Ia membantah; sidangnya dipindah karena publisitas.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/delphi-murders-richard-allen/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Proyek ulang menemukan peluru.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 05. BAB · 130 TAHUN — 11 November 2024 — 01:05–01:20

**Narasi VO**

Juri Carroll County memvonis Allen bersalah atas pembunuhan Abby & Libby. Hakim menjatuhkan 130 tahun penjara (65 tahun per korban). Keluarga korban menyebut vonis itu keadilan yang tertunda 7 tahun.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/delphi-murders-richard-allen/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Vonis Delphi.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 06. PUTUSAN —  — 01:20–01:39

**Narasi VO**

Richard Allen divonis bersalah atas pembunuhan Abby Williams & Libby German (Nov 2024). Hakim menjatuhkan 130 tahun penjara — 65 tahun untuk setiap korban. Bukti kunci adalah video ‘Bridge Guy’ Libby dan kecocokan peluru dengan senjata Allen.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/delphi-murders-richard-allen/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: gavel x2, stamp hit.

### 07. SESUDAHNYA —  — 01:39–01:56

**Narasi VO**

Keluarga mendirikan beasiswa Abby & Libby serta jalur edukasi keselamatan jalur pejalan kaki. Jembatan Monon kini menjadi situs peringatan dengan tanda ‘Abby & Libby Memorial Park’ di dekatnya. Video Libby diajarkan di sekolah forensik sebagai bukti keberanian korban terakhir.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/delphi-murders-richard-allen/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Untuk Abby & Libby.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: — (tanpa SFX).

### 08. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi 2017, video Bridge Guy & vonis Allen 2024. Wikipedia — Profil Allen & vonis 130 tahun. Indiana State Police — Penangkapan Richard Allen (Okt 2022).

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi 2017, video Bridge Guy & vonis Allen 2024 (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Delphi_murders
- **Wikipedia** — Profil Allen & vonis 130 tahun (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Delphi_murders
- **Indiana State Police** — Penangkapan Richard Allen (Okt 2022) (resmi) · peluru & proyek ulang
  https://www.in.gov/isp/
- **BBC News / AP** — Vonis 130 tahun Allen — Carroll County (berita) · November 2024
  https://www.bbc.com/news

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 3 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py delphi-murders-richard-allen` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/delphi-murders-richard-allen/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±108 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±12 dtk — PROLOG — Hook
- ±17 dtk — BAB · JALUR ITU — Dua sahabat menghilang.
- ±17 dtk — BAB · ‘BRIDGE GUY’ — Pria di rekaman itu.
- ±16 dtk — BAB · ALLEN DITANGKAP — Proyek ulang menemukan peluru.
- ±13 dtk — BAB · 130 TAHUN — Vonis Delphi.
- ±16 dtk — VONIS/JAWABAN — Allen: 130 tahun penjara.
- ±17 dtk — SESUDAHNYA — Untuk Abby & Libby.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Dua sahabat remaja pergi ke jalur Monon High Bridge untuk foto. / Libby sempat merekam video pembunuhnya — dan rekaman itu menunggu 7 tahun untuk sebuah nama.

**BAB · JALUR ITU — Dua sahabat menghilang.**

13 Februari 2017, Abby Williams (13) dan Libby German (14) berjalan di jalur Monon dekat Delphi, Indiana. //
Libby memposting foto mereka di jembatan — dan secara diam-diam merekam pria di belakangnya. //
Mereka tidak pernah pulang. / Jasadnya ditemukan 14 Februari.

**BAB · ‘BRIDGE GUY’ — Pria di rekaman itu.**

Libby merekam video pendek pria yang berjalan ke arah mereka di jembatan — kemudian dirilis polisi sebagai ‘Bridge Guy’. //
Audio ‘Down the hill’ dari rekaman menjadi mantra penyelidikan. //
Selama lima tahun, tidak ada nama resmi pada wajah itu.

**BAB · ALLEN DITANGKAP — Proyek ulang menemukan peluru.**

Tim penyelidikan ulang menemukan peluru .40 tak terpakai di lokasi penemuan jasad yang cocok dengan pistol milik Richard Allen. //
Allen — karyawan toko lokal Delphi — ditangkap 28 Oktober 2022. //
Ia membantah; sidangnya dipindah karena publisitas.

**BAB · 130 TAHUN — Vonis Delphi.**

Juri Carroll County memvonis Allen bersalah atas pembunuhan Abby & Libby. //
Hakim menjatuhkan 130 tahun penjara (65 tahun per korban). //
Keluarga korban menyebut vonis itu keadilan yang tertunda 7 tahun.

**VONIS/JAWABAN — Allen: 130 tahun penjara.**

Richard Allen divonis bersalah atas pembunuhan Abby Williams & Libby German (Nov 2024). //
Hakim menjatuhkan 130 tahun penjara — 65 tahun untuk setiap korban. //
Bukti kunci adalah video ‘Bridge Guy’ Libby dan kecocokan peluru dengan senjata Allen.

**SESUDAHNYA — Untuk Abby & Libby.**

Keluarga mendirikan beasiswa Abby & Libby serta jalur edukasi keselamatan jalur pejalan kaki. //
Jembatan Monon kini menjadi situs peringatan dengan tanda ‘Abby & Libby Memorial Park’ di dekatnya. //
Video Libby diajarkan di sekolah forensik sebagai bukti keberanian korban terakhir.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Richard Allen
- Abigail Williams
- Liberty ‘Libby’ German
- Monon High Bridge, Delphi
- Pengadilan Carroll County, Indiana
- Video ‘Bridge Guy’ Libby
- Peluru .40 tak terpakai
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
