# NATALEE HOLLOWAY — MALAM TERAKHIR DI ARUBA
**Vertikal 9:16 | Durasi VO aktual ±129 detik (voice senja) | Status: berjalan**

## Ringkasan editorial

Natalee Holloway (18), pelajar Alabama, menghilang pada dini hari 30 Mei 2005 setelah festival di Aruba bersama Joran van der Sloot dan dua pemuda Aruba. Pencarian besar-besaran tidak menemukan jasad. Van der Sloot divonis 28 tahun di Peru atas pembunuhan Stephany Flores (2010). Pada 2023, dalam sidang ekstradisi di AS, ia mengaku membunuh Holloway — pengakuan itu bukan vonis pengadilan.

Hilang sejak 2005 tanpa jasad ditemukan resmi; tahun 2023 Joran van der Sloot mengakukan pembunuhan Holloway dalam deal ekstradisi AS (pengakuan di ruang sidang federal Alabama, bukan vonis pembunuhan Holloway). Van der Sloot divonis 28 tahun di Peru (2010) atas pembunuhan Stephany Flores — perkara terpisah. Status resmi Holloway: hilang, diduga tewas; tidak ada vonis pembunuhan atas dirinya di pengadilan mana pun.

Peringatan konten: Hilangnya remaja perempuan; pengakuan pembunuhan tanpa detail metode.

Pertanyaan sentral yang dijawab narasi: Naik mobil yang salah. (dibuka secara bertahap per bab; klaim yang belum terbukti selalu ditulis sebagai klaim).

## Konsep visual

Standar dossier korex: footage asli peristiwa sebagai plate utama bila berkasnya sudah ditaruh
pemilik proyek di `public/footage/natalee-holloway/`; sebelum itu, foto arsip nyata berlisensi dari aset
manifest (plate berpadding frame + sudut emas, kredit di layar) atau ilustrasi penjelas berlabel.
Ilustrasi SVG/HTML hanya menjelaskan hubungan, lokasi, tanggal, dan bukti — tidak pernah
merekonstruksi kejadian yang tidak terekam, dan tidak ada wajah/tindakan yang dikarang.

## Tokoh, tempat, dan bukti (dari manifest)

- **Natalee Holloway** (tokoh · KORBAN · MENGHILANG 2005) — Pelajar 18 tahun asal Alabama yang hilang di Aruba. · foto: ada
- **Joran van der Sloot** (tokoh · TERSANGKA HOLLOWAY · TERPIDANA PERU (FLORES)) — Divonis 28 tahun atas pembunuhan Stephany Flores; mengaku Holloway 2023 (bukan vonis). · foto: ada
- **Oranjestad, Aruba** (tempat) — Kota tempat Holloway terakhir terlihat bersama van der Sloot. · foto: ada
- **Pengadilan Federal Alabama** (tempat) — Tempat pengakuan van der Sloot (2023) dalam proses ekstradisinya. · foto: belum tersedia (placeholder berlabel)
- **Pengakuan 2023 di sidang AS** (bukti) — Pernyataan van der Sloot mengaku membunuh Holloway (bukan putusan). · foto: ada
- **Vonis Peru 28 tahun (Flores)** (bukti) — Putusan atas pembunuhan Stephany Flores — perkara berbeda. · foto: ada

## Naskah dan arahan visual

### 01. PROLOG — HOOK — 00:00–00:08

**Narasi VO**

Pelajar 18 tahun itu naik mobil bersama tiga pemuda asing di Aruba. Fajar datang — Natalee tidak pernah kembali.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/natalee-holloway/prolog.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Hook dibuka dengan foto arsip konteks (Oranjestad, Aruba) lalu kalimat terakhir sebagai tipografi emas besar dan strip tanggal perjalanan cerita.
- Objective direktur: Menegakkan pertanyaan pembuka cerita.
- Aksi: Panggung malam perlahan mendekat (slow push)

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · HookScene (premium)` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: soft impact.

### 02. BAB · MALAM ITU — 30 Mei 2005 · dini hari — 00:08–00:25

**Narasi VO**

Dini hari 30 Mei 2005, Natalee Holloway (18) terlihat naik mobil bersama Joran van der Sloot dan dua pemuda Aruba. Ia tidak pernah kembali ke hotelnya di Oranjestad. Pencarian terbesar dalam sejarah Aruba dimulai esok harinya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/natalee-holloway/bab-1.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Naik mobil yang salah.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi cinematic-wide, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 03. BAB · TIGA DITANGKAP — Juni 2005 — 00:25–00:38

**Narasi VO**

Tiga pemuda ditangkap dan diinterogasi berbulan-bulan. Van der Sloot akhirnya dibebaskan 2007 karena bukti dianggap kurang oleh pengadilan Aruba. Tidak ada jasad yang ditemukan hingga hari ini.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/natalee-holloway/bab-2.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Lalu dibebaskan.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi close-up, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 04. BAB · LIMA TAHUN KEMUDIAN — 31 Mei 2010 — 00:38–00:56

**Narasi VO**

31 Mei 2010 — lima tahun sesudah Holloway hilang — Stephany Flores ditemukan tewas di kamar hotel Lima. Lima hari kemudian van der Sloot ditangkap di Chili. Ia mengaku membunuh Flores setelah ia membuka laptopnya — pengakuan yang menjadi dasar vonis.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/natalee-holloway/bab-3.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Peru: Flores dibunuh.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · TimelineScene (tanggal besar + timeline)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 05. BAB · 28 TAHUN — Januari 2012 — 00:56–01:10

**Narasi VO**

Pengadilan Lima menjatuhkan 28 tahun penjara kepada van der Sloot atas Flores. Ia tetap membantah soal Holloway selama bertahun-tahun dalam penjara. Hukum Peru menutup perkara Flores — bukan Holloway.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/natalee-holloway/bab-4.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: Vonis Peru.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PhotoPanelScene (foto+panel)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: paper slide.

### 06. BAB · MENGAKU (BUKAN VONIS) — Oktober 2023 — 01:10–01:30

**Narasi VO**

Di sidang federal Alabama terkait pemerasan keluarga Holloway, van der Sloot mengakui membunuh Natalee. Jaksa AS menyebut pengakuan itu dalam proses ekstradisi & penjara AS — bukan dakwaan pembunuhan Holloway. Status resmi Holloway tetap hilang/diduga tewas tanpa vonis pembunuhan atas dirinya.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/natalee-holloway/bab-5.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Foto arsip berlisensi dari aset manifest yang relevan dengan bab ini (plate berpadding + kredit di layar), atau panel ilustrasi berlabel ILUSTRASI bila foto tidak tersedia.
- Objective direktur: ‘Saya membunuh Natalee’.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · DocumentScene (dokumen)` (komposisi split-evidence, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: tick.

### 07. PUTUSAN —  — 01:30–01:50

**Narasi VO**

Joran van der Sloot divonis 28 tahun di Peru (2010) atas pembunuhan Stephany Flores. Pada 2023 ia mengaku membunuh Natalee Holloway di sidang AS — pengakuan, bukan vonis atas kasus Holloway. Tidak ada pengadilan mana pun yang menjatuhkan vonis pembunuhan atas Holloway hingga kini.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/natalee-holloway/vonis.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Kartu amar sebagai visualisasi ringkasan berlabel, stempel PUTUSAN, dan strip alur peristiwa → putusan → sesudahnya.
- Objective direktur: Menyampaikan putusan pengadilan sesuai atribusi putusannya.
- Aksi: Tipografi vonis besar dengan stempel PUTUSAN

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumVerdictScene` (komposisi typography, kamera static).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: gavel x2, stamp hit.

### 08. SESUDAHNYA —  — 01:50–02:08

**Narasi VO**

Keluarga Holloway menerima pengakuan 2023 sebagai jawaban, meski bukan putusan pengadilan. Van der Sloot menjalani hukuman Peru lalu penjara AS dalam perkara ekstradisi/peras terpisah. Nama Natalee hidup dalam undang-undang pencarian orang hilang di AS dan Aruba.

**Arahan visual**

FOOTAGE ASLI (placeholder disiapkan):
- Slot: `public/footage/natalee-holloway/sesudahnya.mp4` — pemilik proyek menaruh footage asli peristiwa bab ini di sana, lalu `npm run footage:check`. Jangan mengisi dengan stok generik atau rekonstruksi yang diklaim asli.

FOTO ARSIP & ILUSTRASI:
- Plate foto/footage di atas, judul, lalu baris-baris sesudahnya sebagai panel bernomor.
- Objective direktur: Aruba yang menunggu.
- Aksi: Adegan generik beranimasi mengikuti progres narasi; foto nyata tampil full-screen saat disebut

REMOTION:
- Implementasi: `src/remotion/premium/scenes.tsx · PremiumAftermathScene` (komposisi fullbleed-doc, kamera slow-push).
- Audio: VO utama; backsound mood `uneasy-piano`; SFX bab ini: — (tanpa SFX).

### 09. SUMBER & RISET (bab terakhir, wajib)

**Narasi VO**

Wikipedia — Kronologi hilang 2005 & pencarian Aruba. Wikipedia — Profil van der Sloot, vonis Flores & pengakuan 2023. AP News — Pengakuan van der Sloot di sidang Alabama (2023).

**Arahan visual**

Daftar sumber bacaan sebagai penutup — tidak bisa dilewati. Pembaca diarahkan membaca sebelum membagikan.

## Sumber dan riset

- **Wikipedia** — Kronologi hilang 2005 & pencarian Aruba (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Natalee_Holloway
- **Wikipedia** — Profil van der Sloot, vonis Flores & pengakuan 2023 (ensiklopedia) · [judul langsung belum terverifikasi — URL pencarian Wikipedia]
  https://en.wikipedia.org/wiki/Joran_van_der_Sloot
- **AP News** — Pengakuan van der Sloot di sidang Alabama (2023) (berita) · pengakuan bukan vonis Holloway
  https://apnews.com/
- **BBC News** — Vonis 28 tahun Peru atas pembunuhan Flores (berita) · Lima 2010–2012
  https://www.bbc.com/news

## Catatan produksi

- Folder ini dibangun/dilengkapi 22 Des 2026 dari data manifest+chapters yang sudah terkurasi;
  tidak ada klaim atau sumber baru yang dikarang dalam proses pelengkapan ini.
- 1 aset belum punya foto berlisensi — tampil sebagai placeholder berlabel ILUSTRASI
  sampai foto arsip berlisensi ditambahkan (jalankan `python scripts/download-wiki-photos.py natalee-holloway` bila Wikimedia tidak membatasi).
- Footage asli: 404-slot system — lihat `footage.manifest.json` dan `public/footage/natalee-holloway/README.txt`.
- Status hukum dapat berubah — verifikasi ke putusan resmi sebelum publikasi.

## Panduan Rekam VO (auto — mengikuti README channel timenull)

- Tempo patokan channel: **±135 kata/menit** (tenang). Total estimasi naskah ini **±121 detik** (di luar bab SUMBER).
- Tanda jeda: `/` = jeda singkat, `//` = jeda dramatis/antar-beat. Penanda HANYA di dokumen ini — jangan dibaca keras, dan jangan masuk ke teks caption.
- Durasi frame di kode bersifat parametrik dari `chapters.json`; sesuaikan setelah VO final tersedia.

Estimasi durasi per beat:
- ±8 dtk — PROLOG — Hook
- ±16 dtk — BAB · MALAM ITU — Naik mobil yang salah.
- ±12 dtk — BAB · TIGA DITANGKAP — Lalu dibebaskan.
- ±18 dtk — BAB · LIMA TAHUN KEMUDIAN — Peru: Flores dibunuh.
- ±13 dtk — BAB · 28 TAHUN — Vonis Peru.
- ±18 dtk — BAB · MENGAKU (BUKAN VONIS) — ‘Saya membunuh Natalee’.
- ±20 dtk — VONIS/JAWABAN — Divonis membunuh Flores. Holloway: mengaku, belum divonis.
- ±16 dtk — SESUDAHNYA — Aruba yang menunggu.

Naskah bertanda jeda (salin untuk rekam):
**PROLOG — Hook**

Pelajar 18 tahun itu naik mobil bersama tiga pemuda asing di Aruba. / Fajar datang — Natalee tidak pernah kembali.

**BAB · MALAM ITU — Naik mobil yang salah.**

Dini hari 30 Mei 2005, Natalee Holloway (18) terlihat naik mobil bersama Joran van der Sloot dan dua pemuda Aruba. //
Ia tidak pernah kembali ke hotelnya di Oranjestad. //
Pencarian terbesar dalam sejarah Aruba dimulai esok harinya.

**BAB · TIGA DITANGKAP — Lalu dibebaskan.**

Tiga pemuda ditangkap dan diinterogasi berbulan-bulan. //
Van der Sloot akhirnya dibebaskan 2007 karena bukti dianggap kurang oleh pengadilan Aruba. //
Tidak ada jasad yang ditemukan hingga hari ini.

**BAB · LIMA TAHUN KEMUDIAN — Peru: Flores dibunuh.**

31 Mei 2010 — lima tahun sesudah Holloway hilang — Stephany Flores ditemukan tewas di kamar hotel Lima. //
Lima hari kemudian van der Sloot ditangkap di Chili. //
Ia mengaku membunuh Flores setelah ia membuka laptopnya — pengakuan yang menjadi dasar vonis.

**BAB · 28 TAHUN — Vonis Peru.**

Pengadilan Lima menjatuhkan 28 tahun penjara kepada van der Sloot atas Flores. //
Ia tetap membantah soal Holloway selama bertahun-tahun dalam penjara. //
Hukum Peru menutup perkara Flores — bukan Holloway.

**BAB · MENGAKU (BUKAN VONIS) — ‘Saya membunuh Natalee’.**

Di sidang federal Alabama terkait pemerasan keluarga Holloway, van der Sloot mengakui membunuh Natalee. //
Jaksa AS menyebut pengakuan itu dalam proses ekstradisi & penjara AS — bukan dakwaan pembunuhan Holloway. //
Status resmi Holloway tetap hilang/diduga tewas tanpa vonis pembunuhan atas dirinya.

**VONIS/JAWABAN — Divonis membunuh Flores. Holloway: mengaku, belum divonis.**

Joran van der Sloot divonis 28 tahun di Peru (2010) atas pembunuhan Stephany Flores. //
Pada 2023 ia mengaku membunuh Natalee Holloway di sidang AS — pengakuan, bukan vonis atas kasus Holloway. //
Tidak ada pengadilan mana pun yang menjatuhkan vonis pembunuhan atas Holloway hingga kini.

**SESUDAHNYA — Aruba yang menunggu.**

Keluarga Holloway menerima pengakuan 2023 sebagai jawaban, meski bukan putusan pengadilan. //
Van der Sloot menjalani hukuman Peru lalu penjara AS dalam perkara ekstradisi/peras terpisah. //
Nama Natalee hidup dalam undang-undang pencarian orang hilang di AS dan Aruba.

Panduan pelafalan (baca sebagai catatan, bukan teks caption):
- Natalee Holloway
- Joran van der Sloot
- Oranjestad, Aruba
- Pengadilan Federal Alabama
- Pengakuan 2023 di sidang AS
- Vonis Peru 28 tahun (Flores)
- AS
- Angka besar dibaca penuh dalam bahasa Indonesia; singkatan huruf dibaca per huruf.
